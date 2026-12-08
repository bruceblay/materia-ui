import * as React from 'react'
import {
  Slider as UiSlider,
  SliderControl as UiSliderControl,
  SliderIndicator as UiSliderIndicator,
  SliderThumb as UiSliderThumb,
  SliderTrack as UiSliderTrack,
} from '@ui-sdk/react/slider'
import { Switch as UiSwitch } from '@ui-sdk/react/switch'
import { playSound } from './sound'

export interface SliderProps {
  value?: number
  defaultValue?: number
  min?: number
  max?: number
  step?: number
  disabled?: boolean
  /** Accessible name for the slider thumb. */
  'aria-label': string
  /** Left endpoint label (e.g. 'Fast'). */
  minLabel?: React.ReactNode
  /** Right endpoint label (e.g. 'Slow'). */
  maxLabel?: React.ReactNode
  onValueChange?: (value: number) => void
  className?: string
}

export function Slider({
  value,
  defaultValue = 50,
  min = 0,
  max = 100,
  step = 1,
  disabled,
  'aria-label': ariaLabel,
  minLabel,
  maxLabel,
  onValueChange,
  className,
}: SliderProps) {
  return (
    <UiSlider
      value={value}
      defaultValue={value === undefined ? defaultValue : undefined}
      min={min}
      max={max}
      step={step}
      disabled={disabled}
      onValueChange={(next) => {
        const num = Array.isArray(next) ? next[0] : next
        if (typeof num === 'number') {
          playSound('cursor')
          onValueChange?.(num)
        }
      }}
      className={['mako-slider', className].filter(Boolean).join(' ')}
    >
      {minLabel && <span>{minLabel}</span>}
      <UiSliderControl className="mako-slider-control">
        <UiSliderTrack className="mako-slider-track">
          <UiSliderIndicator className="mako-slider-indicator" />
          <UiSliderThumb aria-label={ariaLabel} className="mako-slider-thumb" />
        </UiSliderTrack>
      </UiSliderControl>
      {maxLabel && <span>{maxLabel}</span>}
    </UiSlider>
  )
}

export interface SwitchProps {
  checked?: boolean
  defaultChecked?: boolean
  disabled?: boolean
  'aria-label': string
  /** Label shown when unchecked (e.g. 'Mono' or 'Initial'). */
  offLabel?: React.ReactNode
  /** Label shown when checked (e.g. 'Stereo' or 'Memory'). */
  onLabel?: React.ReactNode
  /** Play toggle sound automatically (default: true). Pass false to silence. */
  sound?: boolean
  onCheckedChange?: (checked: boolean) => void
  className?: string
}

export function Switch({
  checked,
  defaultChecked = false,
  disabled,
  'aria-label': ariaLabel,
  offLabel = 'Off',
  onLabel = 'On',
  sound = true,
  onCheckedChange,
  className,
}: SwitchProps) {
  return (
    <UiSwitch
      checked={checked}
      defaultChecked={checked === undefined ? defaultChecked : undefined}
      disabled={disabled}
      aria-label={ariaLabel}
      onCheckedChange={(next) => {
        if (sound) playSound(next ? 'toggleOn' : 'toggleOff')
        onCheckedChange?.(next)
      }}
      className={['mako-switch', className].filter(Boolean).join(' ')}
    >
      <span className="mako-switch-option mako-switch-option--off">{offLabel}</span>
      <span className="mako-switch-option mako-switch-option--on">{onLabel}</span>
    </UiSwitch>
  )
}
