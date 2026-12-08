import * as React from 'react'
import { SOUND_MP3_BASE64, type SoundName } from './sound-data'

export type { SoundName }

export interface SoundContextValue {
  enabled: boolean
  setEnabled: (enabled: boolean) => void
  volume: number
  setVolume: (volume: number) => void
  play: (sound: SoundName) => void
}

export interface SoundProviderProps {
  /** Controlled enabled state. */
  enabled?: boolean
  /** Uncontrolled initial enabled state (default: true). */
  defaultEnabled?: boolean
  onEnabledChange?: (enabled: boolean) => void
  /** Master volume from 0 to 1 (default: 0.38). */
  volume?: number
  /** Play FF7 cursor blip automatically on hover/focus of interactive Materia UI items (default: true). */
  autoCursorSound?: boolean
  children: React.ReactNode
}

const NOOP_CONTEXT: SoundContextValue = {
  enabled: false,
  setEnabled: () => {},
  volume: 0.38,
  setVolume: () => {},
  play: () => {},
}

const SoundContext = React.createContext<SoundContextValue>(NOOP_CONTEXT)

// Singleton Web Audio engine shared across the app for 0ms polyphonic playback.
let sharedCtx: AudioContext | null = null
const bufferCache = new Map<SoundName, AudioBuffer>()
const pendingDecodes = new Map<SoundName, Promise<AudioBuffer | null>>()

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null
  const Ctor =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext
  if (!Ctor) return null
  if (!sharedCtx) {
    try {
      sharedCtx = new Ctor()
    } catch {
      return null
    }
  }
  if (sharedCtx.state === 'suspended') {
    sharedCtx.resume().catch(() => {})
  }
  return sharedCtx
}

function base64ToArrayBuffer(b64: string): ArrayBuffer {
  const binary = atob(b64)
  const bytes = new Uint8Array(binary.length)
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i)
  }
  return bytes.buffer
}

function loadBuffer(
  ctx: AudioContext,
  name: SoundName,
): Promise<AudioBuffer | null> {
  const cached = bufferCache.get(name)
  if (cached) return Promise.resolve(cached)

  const inflight = pendingDecodes.get(name)
  if (inflight) return inflight

  const promise = new Promise<AudioBuffer | null>((resolve) => {
    try {
      const ab = base64ToArrayBuffer(SOUND_MP3_BASE64[name])
      ctx
        .decodeAudioData(ab)
        .then((decoded) => {
          bufferCache.set(name, decoded)
          pendingDecodes.delete(name)
          resolve(decoded)
        })
        .catch(() => {
          pendingDecodes.delete(name)
          resolve(null)
        })
    } catch {
      pendingDecodes.delete(name)
      resolve(null)
    }
  })
  pendingDecodes.set(name, promise)
  return promise
}

// Module-level active player reference so imperative helpers (e.g. createToaster) can trigger sounds too.
let activePlay: ((sound: SoundName) => void) | null = null

/** Imperatively play a sound using the active SoundProvider (safe no-op if disabled or unmounted). */
export function playSound(sound: SoundName): void {
  activePlay?.(sound)
}

const CURSOR_SELECTOR = [
  '.mako-command-item:not([data-disabled]):not([aria-disabled="true"])',
  '.mako-menu-item:not([data-disabled]):not([aria-disabled="true"])',
  '.mako-select-item:not([data-disabled]):not([aria-disabled="true"])',
  '.mako-combobox-item:not([data-disabled]):not([aria-disabled="true"])',
  '.mako-tabs-tab:not(:disabled)',
  '.mako-menubar-trigger:not(:disabled)',
  '.mako-accordion-trigger:not(:disabled)',
  '.mako-collapsible-trigger:not(:disabled)',
  '.mako-pagination-btn:not(:disabled):not([data-disabled])',
  '.mako-calendar-day:not(:disabled)',
  '.mako-calendar-nav:not(:disabled)',
  '.mako-navmenu-trigger:not(:disabled)',
  '.mako-navmenu-link',
  '.mako-radio:not([data-disabled])',
  '.mako-button:not(:disabled)',
].join(', ')

export function SoundProvider({
  enabled: controlledEnabled,
  defaultEnabled = true,
  onEnabledChange,
  volume: initialVolume = 0.38,
  autoCursorSound = true,
  children,
}: SoundProviderProps) {
  const [uncontrolledEnabled, setUncontrolledEnabled] =
    React.useState(defaultEnabled)
  const [volume, setVolume] = React.useState(initialVolume)
  const enabled = controlledEnabled ?? uncontrolledEnabled

  const setEnabled = React.useCallback(
    (next: boolean) => {
      enabledRef.current = next
      if (controlledEnabled === undefined) setUncontrolledEnabled(next)
      onEnabledChange?.(next)
    },
    [controlledEnabled, onEnabledChange],
  )

  const enabledRef = React.useRef(enabled)
  const volumeRef = React.useRef(volume)
  enabledRef.current = enabled
  volumeRef.current = volume

  const lastPlayedAt = React.useRef<Partial<Record<SoundName, number>>>({})
  const lastActionAt = React.useRef<number>(0)
  const lastConfirmAt = React.useRef<number>(0)

  const play = React.useCallback((sound: SoundName) => {
    if (!enabledRef.current) return
    const now = performance.now()

    // 1. Suppress cursor blips for 180ms after any non-cursor action sound
    //    (prevents programmatic focus-trap / focus-restore / popup-under-pointer double sounds).
    if (sound === 'cursor' && now - lastActionAt.current < 180) return

    // 2. Suppress cancel for 150ms after a confirm/save/toggle action
    //    (prevents menu/dialog/date-picker close from playing cancel right after selecting an item).
    if (sound === 'cancel' && now - lastConfirmAt.current < 150) return

    const minGap = sound === 'cursor' ? 45 : 35
    if (now - (lastPlayedAt.current[sound] ?? 0) < minGap) return
    lastPlayedAt.current[sound] = now

    if (sound !== 'cursor') {
      lastActionAt.current = now
    }
    if (
      sound === 'confirm' ||
      sound === 'save' ||
      sound === 'toggleOn' ||
      sound === 'toggleOff'
    ) {
      lastConfirmAt.current = now
    }

    const ctx = getAudioContext()
    if (!ctx) return

    // Never queue hover cursor blips into a suspended AudioContext
    // (otherwise Chrome/Safari fires all queued blips at once on first click at 10x volume).
    if (ctx.state !== 'running' && sound === 'cursor') return

    const playBuffer = (buf: AudioBuffer) => {
      if (ctx.state !== 'running') return
      try {
        const src = ctx.createBufferSource()
        const gain = ctx.createGain()
        gain.gain.value = Math.max(0, Math.min(1, volumeRef.current))
        src.buffer = buf
        src.connect(gain)
        gain.connect(ctx.destination)
        src.start(0)
      } catch {
        // Ignore playback errors
      }
    }

    const trigger = () => {
      const cached = bufferCache.get(sound)
      if (cached) {
        playBuffer(cached)
      } else {
        loadBuffer(ctx, sound).then((buf) => {
          if (buf && enabledRef.current) playBuffer(buf)
        })
      }
    }

    if (ctx.state === 'suspended') {
      ctx
        .resume()
        .then(() => {
          if (enabledRef.current) trigger()
        })
        .catch(() => {})
    } else {
      trigger()
    }
  }, [])

  // Pre-decode all 9 MP3 buffers immediately on mount so playback is 0ms instant once unlocked,
  // and resume AudioContext on the first user gesture.
  React.useEffect(() => {
    if (!enabled) return
    const ctx = getAudioContext()
    if (ctx) {
      ;(Object.keys(SOUND_MP3_BASE64) as SoundName[]).forEach((name) => {
        loadBuffer(ctx, name)
      })
    }

    const unlock = () => {
      const c = getAudioContext()
      if (!c) return
      c.resume()
        .then(() => {
          if (c.state === 'running') {
            window.removeEventListener('click', unlock, true)
            window.removeEventListener('pointerdown', unlock, true)
            window.removeEventListener('keydown', unlock, true)
          }
        })
        .catch(() => {})
    }
    window.addEventListener('click', unlock, true)
    window.addEventListener('pointerdown', unlock, true)
    window.addEventListener('keydown', unlock, true)
    return () => {
      window.removeEventListener('click', unlock, true)
      window.removeEventListener('pointerdown', unlock, true)
      window.removeEventListener('keydown', unlock, true)
    }
  }, [enabled])

  // Register imperative player for non-React helpers (e.g. createToaster).
  React.useEffect(() => {
    activePlay = play
    return () => {
      if (activePlay === play) activePlay = null
    }
  }, [play])

  // Automatic cursor blip on hover/focus of interactive FF7 items.
  React.useEffect(() => {
    if (!enabled || !autoCursorSound) return
    let lastTarget: Element | null = null

    const handlePointerOver = (e: Event) => {
      // Ignore synthetic pointerover fired on touchscreens right before tap (prevents double SFX on mobile).
      if (typeof PointerEvent !== 'undefined' && e instanceof PointerEvent && e.pointerType !== 'mouse') {
        return
      }
      const target = e.target
      if (!(target instanceof Element)) return
      const match = target.closest(CURSOR_SELECTOR)
      if (!match || match === lastTarget) return
      lastTarget = match
      play('cursor')
    }

    const handleFocusIn = (e: Event) => {
      const target = e.target
      if (!(target instanceof Element)) return
      const match = target.closest(CURSOR_SELECTOR)
      if (!match || match === lastTarget) return
      // Only play cursor blip on genuine keyboard focus, never on mouse click or programmatic focus traps.
      try {
        if (!match.matches(':focus-visible')) return
      } catch {
        return
      }
      lastTarget = match
      play('cursor')
    }

    const handleLeave = (e: Event) => {
      const target = e.target
      if (!(target instanceof Element)) return
      if (lastTarget && target === lastTarget) {
        lastTarget = null
      }
    }

    document.addEventListener('pointerover', handlePointerOver, true)
    document.addEventListener('focusin', handleFocusIn, true)
    document.addEventListener('pointerout', handleLeave, true)
    return () => {
      document.removeEventListener('pointerover', handlePointerOver, true)
      document.removeEventListener('focusin', handleFocusIn, true)
      document.removeEventListener('pointerout', handleLeave, true)
    }
  }, [enabled, autoCursorSound, play])

  const value = React.useMemo<SoundContextValue>(
    () => ({ enabled, setEnabled, volume, setVolume, play }),
    [enabled, setEnabled, volume, play],
  )

  return <SoundContext.Provider value={value}>{children}</SoundContext.Provider>
}

export function useSound(): SoundContextValue {
  return React.useContext(SoundContext)
}
