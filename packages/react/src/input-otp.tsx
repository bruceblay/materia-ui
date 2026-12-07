import * as React from 'react'
import {
  OTPInput as UiOTPInput,
  OTPInputGroup as UiOTPInputGroup,
  OTPInputSeparator as UiOTPInputSeparator,
  OTPInputSlot as UiOTPInputSlot,
} from '@ui-sdk/react/otp-input'
import { playSound } from './sound'

export interface InputOTPProps {
  maxLength?: number
  value?: string
  defaultValue?: string
  pattern?: 'digits' | 'alphanumeric' | RegExp
  onValueChange?: (value: string) => void
  onComplete?: (value: string) => void
  disabled?: boolean
  'aria-label'?: string
  className?: string
  children: React.ReactNode
}

export function InputOTP({
  maxLength = 6,
  value,
  defaultValue,
  pattern,
  onValueChange,
  onComplete,
  disabled,
  'aria-label': ariaLabel,
  className,
  children,
}: InputOTPProps) {
  return (
    <UiOTPInput
      maxLength={maxLength}
      value={value}
      defaultValue={value === undefined ? defaultValue : undefined}
      pattern={pattern}
      onValueChange={(next: string) => {
        playSound(next.length === maxLength ? 'save' : 'cursor')
        onValueChange?.(next)
        if (next.length === maxLength) onComplete?.(next)
      }}
      disabled={disabled}
      aria-label={ariaLabel}
      className={['mako-otp', className].filter(Boolean).join(' ')}
    >
      {children}
    </UiOTPInput>
  )
}

export function InputOTPGroup({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return (
    <UiOTPInputGroup
      className={['mako-otp-group', className].filter(Boolean).join(' ')}
    >
      {children}
    </UiOTPInputGroup>
  )
}

export function InputOTPSlot({
  index,
  className,
}: {
  index: number
  className?: string
}) {
  return (
    <UiOTPInputSlot
      index={index}
      className={['mako-otp-slot', className].filter(Boolean).join(' ')}
    />
  )
}

export function InputOTPSeparator({
  children = '-',
  className,
}: {
  children?: React.ReactNode
  className?: string
}) {
  return (
    <UiOTPInputSeparator
      className={['mako-otp-sep', className].filter(Boolean).join(' ')}
    >
      {children}
    </UiOTPInputSeparator>
  )
}
