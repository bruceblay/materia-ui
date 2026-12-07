import * as React from 'react'
import { Textarea as UiTextarea } from '@ui-sdk/react/textarea'

export interface TextareaProps
  extends Omit<
    React.TextareaHTMLAttributes<HTMLTextAreaElement>,
    'value' | 'defaultValue' | 'onSubmit'
  > {
  value?: string
  defaultValue?: string
}

export function Textarea({ className, ...rest }: TextareaProps) {
  return (
    <UiTextarea
      className={['mako-textarea', className].filter(Boolean).join(' ')}
      {...rest}
    />
  )
}
