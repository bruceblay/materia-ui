import * as React from 'react'
import { Analytics } from '@vercel/analytics/react'
import {
  Badge,
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Button,
  Command,
  CommandItem,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerTitle,
  Input,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  SoundProvider,
  Switch,
  Tab,
  Tabs,
  TabsList,
  TabsPanel,
  Toaster,
  Window,
  createToaster,
  useSound,
} from '@bruceblay/materia-ui'
import { DOCS } from './registry'
import { CodeBlock } from './code-block'
import {
  THEME_PRESETS,
  WindowColorDialog,
  rgbToHex,
  type CornerColors,
} from './window-color-dialog'
import './docs.css'

const GITHUB_URL = 'https://github.com/bruceblay/materia-ui'
const STORAGE_KEY = 'materia-ui:window-corners'

function loadSavedCorners(): { themeId: string; corners: CornerColors } {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as CornerColors
      if (parsed?.tl && parsed?.tr && parsed?.bl && parsed?.br) {
        const matched = THEME_PRESETS.find(
          (p) =>
            rgbToHex(p.corners.tl) === rgbToHex(parsed.tl) &&
            rgbToHex(p.corners.tr) === rgbToHex(parsed.tr) &&
            rgbToHex(p.corners.bl) === rgbToHex(parsed.bl) &&
            rgbToHex(p.corners.br) === rgbToHex(parsed.br),
        )
        return { themeId: matched ? matched.id : 'custom', corners: parsed }
      }
    }
  } catch {
    // Ignore storage errors
  }
  return { themeId: 'classic', corners: THEME_PRESETS[0].corners }
}

const docsToaster = createToaster<string>()

// Lazily buffered BGM element (preload='none' so initial font/CSS load is never delayed).
const sharedBgm: HTMLAudioElement | null =
  typeof Audio !== 'undefined'
    ? (() => {
        const a = new Audio('/bgm.mp3')
        a.loop = true
        a.preload = 'none'
        a.volume = 0.24
        return a
      })()
    : null

function DocsShell() {
  const { enabled: sfxEnabled, setEnabled: setSfxEnabled, play } = useSound()

  const components = React.useMemo(
    () => DOCS.filter((d) => d.category === 'components'),
    [],
  )

  const initialId = (() => {
    const p = new URLSearchParams(window.location.search).get('c')
    return components.some((d) => d.id === p) ? p! : (components[0]?.id ?? 'button')
  })()

  const [activeId, setActiveId] = React.useState(initialId)
  const [tab, setTab] = React.useState<'preview' | 'code'>('preview')
  const initialColors = React.useMemo(() => loadSavedCorners(), [])
  const [theme, setTheme] = React.useState<string>(initialColors.themeId)
  const [corners, setCorners] = React.useState<CornerColors>(initialColors.corners)
  const [colorOpen, setColorOpen] = React.useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false)
  const [bgmEnabled, setBgmEnabled] = React.useState(false)
  const [searchOpen, setSearchOpen] = React.useState(false)
  const [searchQuery, setSearchQuery] = React.useState('')

  React.useEffect(() => {
    return () => {
      sharedBgm?.pause()
    }
  }, [])

  const toggleSfx = (next: boolean) => {
    setSfxEnabled(next)
    if (next) play('confirm')
  }

  const toggleBgm = (next: boolean) => {
    setBgmEnabled(next)
    if (!sharedBgm) return
    if (next) {
      sharedBgm.volume = 0.24
      sharedBgm.play().catch(() => setBgmEnabled(false))
    } else {
      sharedBgm.pause()
    }
  }

  const activeIndex = Math.max(
    0,
    components.findIndex((d) => d.id === activeId),
  )
  const entry = components[activeIndex] ?? components[0]
  const prevEntry = activeIndex > 0 ? components[activeIndex - 1] : null
  const nextEntry =
    activeIndex < components.length - 1 ? components[activeIndex + 1] : null

  // Apply 4-corner FF7 Window Color variables live on <html>
  React.useEffect(() => {
    const root = document.documentElement
    delete root.dataset.makoTheme
    root.style.setProperty('--mako-win-tl', rgbToHex(corners.tl))
    root.style.setProperty('--mako-win-tr', rgbToHex(corners.tr))
    root.style.setProperty('--mako-win-bl', rgbToHex(corners.bl))
    root.style.setProperty('--mako-win-br', rgbToHex(corners.br))
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(corners))
    } catch {
      // Ignore storage errors
    }
  }, [corners])

  const selectThemePreset = (nextId: string) => {
    if (nextId === 'custom') {
      setColorOpen(true)
      return
    }
    const preset = THEME_PRESETS.find((p) => p.id === nextId)
    if (preset) {
      setTheme(preset.id)
      setCorners(preset.corners)
    }
  }

  // Global Cmd/Ctrl+K shortcut for documentation search
  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearchOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const selectEntry = React.useCallback(
    (id: string) => {
      play('confirm')
      setActiveId(id)
      setTab('preview')
      const url = new URL(window.location.href)
      url.searchParams.set('c', id)
      window.history.replaceState(null, '', url)
    },
    [play],
  )

  const filteredDocs = React.useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return components
    return components.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q),
    )
  }, [components, searchQuery])

  const copyText = (text: string, label: string) => {
    navigator.clipboard?.writeText(text).catch(() => {})
    docsToaster(label, { description: 'Copied to clipboard.' })
  }

  return (
    <div className="docs-shell">
      <Window compact role="banner" className="docs-header">
        <div className="docs-brand">
          <Button
            className="docs-mobile-only docs-menu-btn"
            aria-label="Open navigation menu"
            onClick={() => setMobileMenuOpen(true)}
          >
            <svg
              viewBox="0 0 12 10"
              width="14"
              height="12"
              shapeRendering="crispEdges"
              aria-hidden="true"
              style={{ filter: 'drop-shadow(2px 2px 0 #000)', flexShrink: 0 }}
            >
              <rect x="0" y="0" width="12" height="2" fill="currentColor" />
              <rect x="0" y="4" width="12" height="2" fill="currentColor" />
              <rect x="0" y="8" width="12" height="2" fill="currentColor" />
            </svg>
            <span>Menu</span>
          </Button>
          <span className="docs-brand-name">materia-ui</span>
          <Badge variant="cyan" className="docs-desktop-only">
            {components.length} components
          </Badge>
        </div>

        {/* Mobile quick actions (single compact row) */}
        <div className="docs-mobile-only docs-mobile-actions">
          <Button
            className="docs-mobile-search-btn"
            aria-label="Search documentation"
            onClick={() => {
              setSearchQuery('')
              setSearchOpen(true)
            }}
          >
            <svg
              viewBox="0 0 14 14"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
              style={{ filter: 'drop-shadow(2px 2px 0 #000)', flexShrink: 0 }}
            >
              <circle cx="6" cy="6" r="4" />
              <line x1="9.2" y1="9.2" x2="13" y2="13" />
            </svg>
          </Button>
          <button
            type="button"
            className="mako-window docs-color-swatch"
            aria-label="Customize 4 corner window colors"
            title="Customize 4-corner Window Color"
            onClick={() => setColorOpen(true)}
          />
        </div>

        {/* Desktop full header controls */}
        <div className="docs-header-controls docs-desktop-only">
          <Button
            className="docs-search-btn"
            onClick={() => {
              setSearchQuery('')
              setSearchOpen(true)
            }}
          >
            <span>Search docs...</span>
            <span className="docs-kbd-hint">⌘K</span>
          </Button>

          <div className="docs-theme-cluster">
            <Select
              value={theme}
              onValueChange={(next) => {
                if (next) selectThemePreset(next)
              }}
            >
              <SelectTrigger aria-label="Window color theme" className="docs-theme-select">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {THEME_PRESETS.map((t) => (
                  <SelectItem key={t.id} value={t.id}>
                    {t.label}
                  </SelectItem>
                ))}
                <SelectItem value="custom">Custom Corners...</SelectItem>
              </SelectContent>
            </Select>

            <button
              type="button"
              className="mako-window docs-color-swatch"
              aria-label="Customize 4 corner window colors"
              title="Customize 4-corner Window Color (FF7 Config)"
              onClick={() => setColorOpen(true)}
            />
          </div>

          <div className="docs-audio-group" role="group" aria-label="Audio controls">
            <div className="docs-audio-item">
              <span className="docs-audio-label">Music</span>
              <Switch
                aria-label="Music"
                offLabel="Off"
                onLabel="On"
                checked={bgmEnabled}
                onCheckedChange={toggleBgm}
              />
            </div>
            <div className="docs-audio-item">
              <span className="docs-audio-label">SFX</span>
              <Switch
                aria-label="Sound effects"
                offLabel="Off"
                onLabel="On"
                sound={false}
                checked={sfxEnabled}
                onCheckedChange={toggleSfx}
              />
            </div>
          </div>

          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
            className="mako-button docs-github-link"
            aria-label="materia-ui on GitHub"
          >
            <svg
              viewBox="0 0 16 16"
              width="16"
              height="16"
              fill="currentColor"
              aria-hidden="true"
              style={{ filter: 'drop-shadow(2px 2px 0 #000)', flexShrink: 0 }}
            >
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
            </svg>
            <span>GitHub</span>
          </a>
        </div>
      </Window>

      <div className="docs-body">
        <Window role="complementary" className="docs-sidebar" aria-label="Component navigation">
          <div className="docs-nav-heading">Components</div>
          <nav className="docs-nav-list">
            {components.map((item) => {
              const isActive = item.id === entry.id
              return (
                <button
                  key={item.id}
                  type="button"
                  className="docs-nav-item"
                  data-active={isActive ? 'true' : undefined}
                  onMouseEnter={() => play('cursor')}
                  onClick={() => selectEntry(item.id)}
                >
                  {item.name}
                </button>
              )
            })}
          </nav>
        </Window>

        <main className="docs-main">
          <Window className="docs-intro-window">
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink
                    href="#docs"
                    onClick={(e) => {
                      e.preventDefault()
                      selectEntry(components[0].id)
                    }}
                  >
                    Docs
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbLink
                    href="#components"
                    onClick={(e) => {
                      e.preventDefault()
                      setSearchOpen(true)
                    }}
                  >
                    Components
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>{entry.name}</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>

            <h1 className="docs-title">{entry.name}</h1>
            <p className="docs-desc">{entry.description}</p>
          </Window>

          <Tabs
            value={tab}
            onValueChange={(next) => {
              if (next === 'preview' || next === 'code') setTab(next)
            }}
            className="docs-tabs-wrap"
          >
            <TabsList aria-label="Component view">
              <Tab value="preview">Preview</Tab>
              <Tab value="code">Code</Tab>
            </TabsList>

            <TabsPanel value="preview" className="docs-stage-panel">
              <div className="docs-stage">
                <entry.Preview />
              </div>
            </TabsPanel>

            <TabsPanel value="code" className="docs-code-panel">
              <CodeBlock
                code={entry.code}
                filename={`${entry.id}.tsx`}
                onCopy={() => copyText(entry.code, `${entry.name} code`)}
              />
            </TabsPanel>
          </Tabs>

          <Window compact className="docs-install-window">
            <div className="docs-section-label">Installation</div>
            <CodeBlock
              code="npm install @bruceblay/materia-ui"
              filename="terminal"
              showLineNumbers={false}
              onCopy={() =>
                copyText('npm install @bruceblay/materia-ui', 'Install command')
              }
            />
          </Window>

          <div className="docs-pager">
            <div>
              {prevEntry && (
                <Button onClick={() => selectEntry(prevEntry.id)}>
                  ‹ {prevEntry.name}
                </Button>
              )}
            </div>
            <div>
              {nextEntry && (
                <Button onClick={() => selectEntry(nextEntry.id)}>
                  {nextEntry.name} ›
                </Button>
              )}
            </div>
          </div>
        </main>
      </div>

      {/* Search Documentation Dialog (Cmd+K) */}
      <Dialog open={searchOpen} onOpenChange={setSearchOpen}>
        <DialogContent style={{ width: 'min(480px, 92vw)' }}>
          <DialogTitle>Search Documentation</DialogTitle>
          <DialogDescription className="mako-muted">
            Jump to any materia-ui component.
          </DialogDescription>
          <Input
            autoFocus
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Type a component name..."
            aria-label="Search components"
          />
          <div className="docs-search-results">
            {filteredDocs.length > 0 ? (
              <Command
                aria-label="Search results"
                onValueChange={(val) => {
                  if (val) {
                    selectEntry(val)
                    setSearchOpen(false)
                  }
                }}
              >
                {filteredDocs.map((item) => (
                  <CommandItem key={item.id} value={item.id}>
                    {item.name}
                  </CommandItem>
                ))}
              </Command>
            ) : (
              <div className="mako-muted" style={{ padding: '8px 0' }}>
                No matching components.
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* Mobile Navigation Drawer */}
      <Drawer
        side="left"
        open={mobileMenuOpen}
        onOpenChange={setMobileMenuOpen}
      >
        <DrawerContent frameless className="docs-mobile-drawer">
          <Window compact className="docs-mobile-drawer-head">
            <div className="docs-mobile-drawer-top">
              <DrawerTitle>materia-ui</DrawerTitle>
              <DrawerClose>Close</DrawerClose>
            </div>

            <div className="docs-mobile-drawer-settings">
              <div className="docs-mobile-setting-row">
                <span className="docs-audio-label">Theme</span>
                <Select
                  value={theme}
                  onValueChange={(next) => {
                    if (next) {
                      if (next === 'custom') setMobileMenuOpen(false)
                      selectThemePreset(next)
                    }
                  }}
                >
                  <SelectTrigger
                    aria-label="Window color theme"
                    className="docs-mobile-theme-select"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {THEME_PRESETS.map((t) => (
                      <SelectItem key={t.id} value={t.id}>
                        {t.label}
                      </SelectItem>
                    ))}
                    <SelectItem value="custom">Custom Corners...</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="docs-mobile-audio-row">
                <div className="docs-audio-item">
                  <span className="docs-audio-label">Music</span>
                  <Switch
                    aria-label="Music"
                    offLabel="Off"
                    onLabel="On"
                    checked={bgmEnabled}
                    onCheckedChange={toggleBgm}
                  />
                </div>
                <div className="docs-audio-item">
                  <span className="docs-audio-label">SFX</span>
                  <Switch
                    aria-label="Sound effects"
                    offLabel="Off"
                    onLabel="On"
                    sound={false}
                    checked={sfxEnabled}
                    onCheckedChange={toggleSfx}
                  />
                </div>
              </div>

              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noreferrer"
                className="mako-button docs-mobile-github"
              >
                GitHub Repo
              </a>
            </div>
          </Window>

          <Window className="docs-mobile-drawer-body">
            <div className="docs-nav-heading">Components</div>
            <nav className="docs-nav-list">
              {components.map((item) => {
                const isActive = item.id === entry.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    className="docs-nav-item"
                    data-active={isActive ? 'true' : undefined}
                    onClick={() => {
                      selectEntry(item.id)
                      setMobileMenuOpen(false)
                    }}
                  >
                    {item.name}
                  </button>
                )
              })}
            </nav>
          </Window>
        </DrawerContent>
      </Drawer>

      <WindowColorDialog
        open={colorOpen}
        onOpenChange={setColorOpen}
        corners={corners}
        onChangeCorners={(next) => {
          setTheme('custom')
          setCorners(next)
        }}
        onReset={() => {
          setTheme('classic')
          setCorners(THEME_PRESETS[0].corners)
        }}
        onCopyCss={(css) => copyText(css, 'Window Color CSS')}
      />

      <Toaster toaster={docsToaster} />
    </div>
  )
}

export function App() {
  return (
    <SoundProvider defaultEnabled>
      <DocsShell />
      <Analytics />
    </SoundProvider>
  )
}
