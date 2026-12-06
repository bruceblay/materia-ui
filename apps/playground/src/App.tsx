import * as React from 'react'
import type { WindowCorners } from '@materia-ui/react'
import { DOCS } from './registry'
import './docs.css'

const THEME_PRESETS: Record<
  string,
  { label: string; dot: string; corners: WindowCorners }
> = {
  classic: {
    label: 'Classic Blue',
    dot: '#0000b0',
    corners: ['#0000b0', '#000080', '#000050', '#000020'],
  },
  mako: {
    label: 'Mako',
    dot: '#006858',
    corners: ['#006858', '#004848', '#002c34', '#001218'],
  },
  crimson: {
    label: 'Crimson',
    dot: '#880c24',
    corners: ['#880c24', '#5c081c', '#360412', '#160208'],
  },
  violet: {
    label: 'Violet',
    dot: '#541498',
    corners: ['#541498', '#380e74', '#22084c', '#0e0424'],
  },
}

export function App() {
  const initialId = (() => {
    const p = new URLSearchParams(window.location.search).get('c')
    return DOCS.some((d) => d.id === p) ? p! : 'button'
  })()

  const [activeId, setActiveId] = React.useState(initialId)
  const [tab, setTab] = React.useState<'preview' | 'code'>('preview')
  const [themeKey, setThemeKey] = React.useState('classic')

  React.useEffect(() => {
    const corners = THEME_PRESETS[themeKey].corners
    const root = document.documentElement
    root.style.setProperty('--mako-win-tl', corners[0])
    root.style.setProperty('--mako-win-tr', corners[1])
    root.style.setProperty('--mako-win-bl', corners[2])
    root.style.setProperty('--mako-win-br', corners[3])
  }, [themeKey])

  const entry = DOCS.find((d) => d.id === activeId) ?? DOCS[0]
  const components = DOCS.filter((d) => d.category === 'components')
  const demos = DOCS.filter((d) => d.category === 'demos')

  const selectEntry = (id: string) => {
    setActiveId(id)
    setTab('preview')
    const url = new URL(window.location.href)
    url.searchParams.set('c', id)
    window.history.replaceState(null, '', url)
  }

  return (
    <div className="docs-shell">
      <header className="docs-header">
        <div className="docs-brand">
          <span>materia-ui</span>
          <span className="docs-brand-pill">{components.length} components · ui-sdk</span>
        </div>
        <div className="docs-themes" role="group" aria-label="Window color theme">
          {Object.entries(THEME_PRESETS).map(([k, t]) => (
            <button
              key={k}
              type="button"
              className="docs-theme-btn"
              data-active={themeKey === k}
              onClick={() => setThemeKey(k)}
            >
              <span className="docs-theme-dot" style={{ background: t.dot }} />
              {t.label}
            </button>
          ))}
        </div>
      </header>

      <div className="docs-body">
        <aside className="docs-sidebar" aria-label="Component navigation">
          <div className="docs-nav-group">
            <div className="docs-nav-heading">Components</div>
            {components.map((item) => (
              <button
                key={item.id}
                type="button"
                className="docs-nav-item"
                data-active={item.id === entry.id}
                onClick={() => selectEntry(item.id)}
              >
                {item.name}
              </button>
            ))}
          </div>
          <div className="docs-nav-group">
            <div className="docs-nav-heading">Full Screen Demos</div>
            {demos.map((item) => (
              <button
                key={item.id}
                type="button"
                className="docs-nav-item"
                data-active={item.id === entry.id}
                onClick={() => selectEntry(item.id)}
              >
                {item.name}
              </button>
            ))}
          </div>
        </aside>

        <main className="docs-main">
          <h1 className="docs-title">{entry.name}</h1>
          <p className="docs-desc">{entry.description}</p>

          <div className="docs-tabs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'preview'}
              className="docs-tab"
              data-active={tab === 'preview'}
              onClick={() => setTab('preview')}
            >
              Preview
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'code'}
              className="docs-tab"
              data-active={tab === 'code'}
              onClick={() => setTab('code')}
            >
              Code
            </button>
          </div>

          {tab === 'preview' ? (
            <div className="docs-stage">
              <entry.Preview />
            </div>
          ) : (
            <pre className="docs-code">
              <code>{entry.code}</code>
            </pre>
          )}

          <div className="docs-install">
            <div className="docs-section-label">Installation</div>
            <pre className="docs-code">
              <code>npm install @materia-ui/react</code>
            </pre>
          </div>
        </main>
      </div>
    </div>
  )
}
