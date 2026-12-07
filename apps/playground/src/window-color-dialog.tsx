import * as React from 'react'
import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  Slider,
  Window,
  useSound,
} from '@bruceblay/materia-ui'

export type CornerKey = 'tl' | 'tr' | 'bl' | 'br'

export interface RgbColor {
  r: number
  g: number
  b: number
}

export type CornerColors = Record<CornerKey, RgbColor>

export interface ThemePreset {
  id: string
  label: string
  corners: CornerColors
}

export const THEME_PRESETS: readonly ThemePreset[] = [
  {
    id: 'classic',
    label: 'Classic Blue',
    corners: {
      tl: { r: 0, g: 0, b: 176 },
      tr: { r: 0, g: 0, b: 128 },
      bl: { r: 0, g: 0, b: 80 },
      br: { r: 0, g: 0, b: 32 },
    },
  },
  {
    id: 'mako',
    label: 'Mako Green',
    corners: {
      tl: { r: 0, g: 116, b: 88 },
      tr: { r: 0, g: 84, b: 66 },
      bl: { r: 0, g: 52, b: 40 },
      br: { r: 0, g: 24, b: 18 },
    },
  },
  {
    id: 'crimson',
    label: 'Shinra Crimson',
    corners: {
      tl: { r: 148, g: 22, b: 40 },
      tr: { r: 110, g: 16, b: 32 },
      bl: { r: 68, g: 8, b: 20 },
      br: { r: 32, g: 4, b: 10 },
    },
  },
  {
    id: 'amethyst',
    label: 'Midgar Purple',
    corners: {
      tl: { r: 92, g: 28, b: 148 },
      tr: { r: 66, g: 18, b: 112 },
      bl: { r: 40, g: 10, b: 72 },
      br: { r: 18, g: 4, b: 36 },
    },
  },
  {
    id: 'midnight',
    label: 'Midnight Dark',
    corners: {
      tl: { r: 36, g: 38, b: 54 },
      tr: { r: 24, g: 26, b: 38 },
      bl: { r: 16, g: 18, b: 28 },
      br: { r: 6, g: 7, b: 12 },
    },
  },
  {
    id: 'gold',
    label: 'Gold Saucer',
    corners: {
      tl: { r: 138, g: 100, b: 16 },
      tr: { r: 104, g: 74, b: 12 },
      bl: { r: 64, g: 44, b: 6 },
      br: { r: 30, g: 20, b: 2 },
    },
  },
] as const

export function rgbToHex({ r, g, b }: RgbColor): string {
  const hex = (n: number) =>
    Math.max(0, Math.min(255, Math.round(n)))
      .toString(16)
      .padStart(2, '0')
  return `#${hex(r)}${hex(g)}${hex(b)}`
}

export function cornersToCss(corners: CornerColors): string {
  return `:root {\n  --mako-win-tl: ${rgbToHex(corners.tl)};\n  --mako-win-tr: ${rgbToHex(corners.tr)};\n  --mako-win-bl: ${rgbToHex(corners.bl)};\n  --mako-win-br: ${rgbToHex(corners.br)};\n}`
}

const CORNER_LABELS: Record<CornerKey, string> = {
  tl: 'Top-Left',
  tr: 'Top-Right',
  bl: 'Bottom-Left',
  br: 'Bottom-Right',
}

export interface WindowColorDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  corners: CornerColors
  onChangeCorners: (next: CornerColors) => void
  onReset: () => void
  onCopyCss: (css: string) => void
}

export function WindowColorDialog({
  open,
  onOpenChange,
  corners,
  onChangeCorners,
  onReset,
  onCopyCss,
}: WindowColorDialogProps) {
  const [activeCorner, setActiveCorner] = React.useState<CornerKey>('tl')
  const { play } = useSound()
  const current = corners[activeCorner]

  const updateChannel = (channel: keyof RgbColor, val: number) => {
    onChangeCorners({
      ...corners,
      [activeCorner]: {
        ...current,
        [channel]: val,
      },
    })
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent style={{ width: 'min(500px, 92vw)' }}>
        <DialogTitle>Window Color</DialogTitle>
        <DialogDescription className="mako-muted">
          Select a corner of the window, then adjust its R / G / B values.
        </DialogDescription>

        <div className="docs-color-editor">
          {/* Interactive 4-corner FF7 Window Preview */}
          <div className="docs-color-preview-wrap">
            <Window
              className="docs-color-preview"
              corners={[
                rgbToHex(corners.tl),
                rgbToHex(corners.tr),
                rgbToHex(corners.bl),
                rgbToHex(corners.br),
              ]}
            >
              {(['tl', 'tr', 'bl', 'br'] as const).map((key) => {
                const isActive = activeCorner === key
                return (
                  <button
                    key={key}
                    type="button"
                    className={`docs-corner-btn docs-corner-btn--${key}`}
                    data-active={isActive ? 'true' : undefined}
                    aria-pressed={isActive}
                    aria-label={`Edit ${CORNER_LABELS[key]} corner`}
                    onClick={() => {
                      play('cursor')
                      setActiveCorner(key)
                    }}
                  >
                    <span
                      className="docs-corner-dot"
                      style={{ background: rgbToHex(corners[key]) }}
                    />
                  </button>
                )
              })}
              <span className="docs-color-preview-label">
                {CORNER_LABELS[activeCorner]}
              </span>
            </Window>
          </div>

          {/* Classic FF7 R / G / B 0..255 Sliders */}
          <div className="docs-rgb-sliders">
            <div className="docs-rgb-row">
              <span className="docs-rgb-label" style={{ color: '#ff5c6c' }}>
                R
              </span>
              <Slider
                aria-label={`${CORNER_LABELS[activeCorner]} Red`}
                min={0}
                max={255}
                value={current.r}
                onValueChange={(v) => updateChannel('r', v)}
              />
              <span className="mako-num docs-rgb-val">{current.r}</span>
            </div>

            <div className="docs-rgb-row">
              <span className="docs-rgb-label" style={{ color: '#5ce46c' }}>
                G
              </span>
              <Slider
                aria-label={`${CORNER_LABELS[activeCorner]} Green`}
                min={0}
                max={255}
                value={current.g}
                onValueChange={(v) => updateChannel('g', v)}
              />
              <span className="mako-num docs-rgb-val">{current.g}</span>
            </div>

            <div className="docs-rgb-row">
              <span className="docs-rgb-label" style={{ color: '#60a0ff' }}>
                B
              </span>
              <Slider
                aria-label={`${CORNER_LABELS[activeCorner]} Blue`}
                min={0}
                max={255}
                value={current.b}
                onValueChange={(v) => updateChannel('b', v)}
              />
              <span className="mako-num docs-rgb-val">{current.b}</span>
            </div>
          </div>

          <div className="docs-color-actions">
            <Button onClick={onReset}>Reset</Button>
            <Button
              sound={false}
              onClick={() => onCopyCss(cornersToCss(corners))}
            >
              Copy CSS
            </Button>
            <DialogClose>Done</DialogClose>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
