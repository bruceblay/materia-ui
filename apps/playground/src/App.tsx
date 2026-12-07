import * as React from 'react'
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
import './docs.css'

const GITHUB_URL = 'https://github.com/bruceblay/materia-ui'

const THEMES = [
  { id: 'classic', label: 'Classic Blue' },
  { id: 'mako', label: 'Mako Green' },
  { id: 'crimson', label: 'Shinra Crimson' },
  { id: 'amethyst', label: 'Midgar Purple' },
  { id: 'midnight', label: 'Midnight Dark' },
  { id: 'gold', label: 'Gold Saucer' },
] as const

const docsToaster = createToaster<string>()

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
  const [theme, setTheme] = React.useState<string>('classic')
  const [bgmEnabled, setBgmEnabled] = React.useState(true)
  const bgmRef = React.useRef<HTMLAudioElement | null>(null)
  const bgmEnabledRef = React.useRef(true)
  const [searchOpen, setSearchOpen] = React.useState(false)
  const [searchQuery, setSearchQuery] = React.useState('')

  const startBgm = React.useCallback((): Promise<boolean> => {
    if (!bgmEnabledRef.current) return Promise.resolve(false)
    if (!bgmRef.current) {
      const audio = new Audio('/bgm.mp3')
      audio.loop = true
      audio.preload = 'auto'
      audio.volume = 0.05
      bgmRef.current = audio
    }
    const audio = bgmRef.current
    if (!audio.paused) return Promise.resolve(true)
    return audio
      .play()
      .then(() => {
        // Gentle ~700ms fade-in to 0.24 so menu SFX stay crisp on top
        const target = 0.24
        const step = 0.025
        const id = window.setInterval(() => {
          if (!bgmEnabledRef.current || audio.paused) {
            window.clearInterval(id)
            return
          }
          if (audio.volume + step >= target) {
            audio.volume = target
            window.clearInterval(id)
          } else {
            audio.volume = Math.min(target, audio.volume + step)
          }
        }, 70)
        return true
      })
      .catch(() => false)
  }, [])

  React.useEffect(() => {
    const removeUnlock = () => {
      window.removeEventListener('click', unlock, true)
      window.removeEventListener('pointerdown', unlock, true)
      window.removeEventListener('keydown', unlock, true)
    }

    const unlock = (e: Event) => {
      if (!bgmEnabledRef.current) {
        removeUnlock()
        return
      }
      const target = e.target
      if (
        target instanceof Element &&
        target.closest('[aria-label="Music"]')
      ) {
        return
      }
      startBgm().then((started) => {
        if (started) removeUnlock()
      })
    }

    startBgm().then((started) => {
      if (!started) {
        window.addEventListener('click', unlock, true)
        window.addEventListener('pointerdown', unlock, true)
        window.addEventListener('keydown', unlock, true)
      }
    })

    return () => {
      removeUnlock()
      bgmRef.current?.pause()
    }
  }, [startBgm])

  const toggleBgm = (next: boolean) => {
    bgmEnabledRef.current = next
    setBgmEnabled(next)
    if (next) {
      startBgm()
    } else {
      bgmRef.current?.pause()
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

  // Apply selected FF7 Window Color theme on <html>
  React.useEffect(() => {
    if (theme === 'classic') {
      delete document.documentElement.dataset.makoTheme
    } else {
      document.documentElement.dataset.makoTheme = theme
    }
  }, [theme])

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
          <span className="docs-brand-name">materia-ui</span>
          <Badge variant="cyan">{components.length} components</Badge>
        </div>

        <div className="docs-header-controls">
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

          <Select
            value={theme}
            onValueChange={(next) => {
              if (next) setTheme(next)
            }}
          >
            <SelectTrigger aria-label="Window color theme" className="docs-theme-select">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {THEMES.map((t) => (
                <SelectItem key={t.id} value={t.id}>
                  {t.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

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
                checked={sfxEnabled}
                onCheckedChange={setSfxEnabled}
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

      <Toaster toaster={docsToaster} />
    </div>
  )
}

export function App() {
  return (
    <SoundProvider defaultEnabled>
      <DocsShell />
    </SoundProvider>
  )
}
