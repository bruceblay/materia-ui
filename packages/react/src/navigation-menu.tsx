import * as React from 'react'
import { playSound } from './sound'

interface NavContextValue {
  openId: string | null
  setOpenId: (id: string | null) => void
}

const NavContext = React.createContext<NavContextValue>({
  openId: null,
  setOpenId: () => {},
})

export function NavigationMenu({
  'aria-label': ariaLabel = 'Main navigation',
  className,
  children,
}: {
  'aria-label'?: string
  className?: string
  children: React.ReactNode
}) {
  const [openId, setOpenId] = React.useState<string | null>(null)
  const navRef = React.useRef<HTMLElement>(null)

  React.useEffect(() => {
    if (!openId) return
    const onPointerDown = (e: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenId(null)
      }
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        playSound('cancel')
        setOpenId(null)
      }
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [openId])

  return (
    <NavContext.Provider value={{ openId, setOpenId }}>
      <nav
        ref={navRef}
        aria-label={ariaLabel}
        className={['mako-window', 'mako-navmenu', className]
          .filter(Boolean)
          .join(' ')}
      >
        {children}
      </nav>
    </NavContext.Provider>
  )
}

const ItemIdContext = React.createContext<string>('')

export function NavigationMenuItem({
  value,
  className,
  children,
}: {
  value: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <ItemIdContext.Provider value={value}>
      <div
        className={['mako-navmenu-item', className].filter(Boolean).join(' ')}
      >
        {children}
      </div>
    </ItemIdContext.Provider>
  )
}

export function NavigationMenuTrigger({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  const { openId, setOpenId } = React.useContext(NavContext)
  const itemId = React.useContext(ItemIdContext)
  const isOpen = openId === itemId

  return (
    <button
      type="button"
      aria-expanded={isOpen}
      data-open={isOpen ? '' : undefined}
      className={['mako-navmenu-trigger', className].filter(Boolean).join(' ')}
      onClick={() => {
        playSound(isOpen ? 'cancel' : 'confirm')
        setOpenId(isOpen ? null : itemId)
      }}
    >
      <span>{children}</span>
      <svg
        viewBox="0 0 9 6"
        width="12"
        height="8"
        shapeRendering="crispEdges"
        aria-hidden="true"
        style={{
          color: 'var(--mako-ink-label)',
          filter: 'drop-shadow(2px 2px 0 #000)',
          transform: isOpen ? 'rotate(180deg)' : undefined,
        }}
      >
        <rect x="0" y="0" width="9" height="1" fill="currentColor" />
        <rect x="1" y="1" width="7" height="1" fill="currentColor" />
        <rect x="2" y="2" width="5" height="1" fill="currentColor" />
        <rect x="3" y="3" width="3" height="1" fill="currentColor" />
        <rect x="4" y="4" width="1" height="1" fill="currentColor" />
      </svg>
    </button>
  )
}

export function NavigationMenuContent({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  const { openId } = React.useContext(NavContext)
  const itemId = React.useContext(ItemIdContext)
  if (openId !== itemId) return null

  return (
    <div
      className={['mako-window', 'mako-navmenu-panel', className]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </div>
  )
}

export function NavigationMenuLink({
  className,
  onClick,
  ...rest
}: React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  const { setOpenId } = React.useContext(NavContext)
  return (
    <a
      className={['mako-navmenu-link', className].filter(Boolean).join(' ')}
      onClick={(e) => {
        playSound('confirm')
        onClick?.(e)
        setOpenId(null)
      }}
      {...rest}
    />
  )
}
