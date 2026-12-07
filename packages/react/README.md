# @bruceblay/materia-ui

A React 19 UI component library inspired by the 1997 PlayStation *Final Fantasy VII* menu system — with 45 shadcn-style components, accessible keyboard navigation via `@ui-sdk/react`, bundled pixel fonts & sprites, 4-corner FF7 window themes, and opt-in authentic menu SFX.

## Install

```bash
npm install @bruceblay/materia-ui
```

## Quick Start

Import the stylesheet once at your app entry point, then use components anywhere:

```tsx
import '@bruceblay/materia-ui/styles.css'
import { SoundProvider, Window, Button, Command, CommandItem } from '@bruceblay/materia-ui'

export function App() {
  return (
    <SoundProvider defaultEnabled>
      <Window>
        <Command aria-label="Main Menu" defaultValue="item">
          <CommandItem value="item">Item</CommandItem>
          <CommandItem value="magic">Magic</CommandItem>
          <CommandItem value="materia">Materia</CommandItem>
          <CommandItem value="equip">Equip</CommandItem>
        </Command>
        <Button onClick={() => console.log('Confirmed!')}>Continue</Button>
      </Window>
    </SoundProvider>
  )
}
```

## Window Color Themes

Switch between 6 FF7 *Config → Window Color* presets by setting `data-mako-theme` on `<html>` (or pass custom 4-corner hex colors directly via `<Window corners={{ tl, tr, bl, br }}>`):

- Classic Blue *(default)*
- `data-mako-theme="mako"`
- `data-mako-theme="crimson"`
- `data-mako-theme="amethyst"`
- `data-mako-theme="midnight"`
- `data-mako-theme="gold"`

## Sound Effects

Wrap your app in `<SoundProvider defaultEnabled>` for zero-config Web Audio playback across menus, buttons, dialogs, drawers, toggles, sliders, tabs, and toasts. Use `useSound()` to toggle audio or trigger sounds (`cursor`, `confirm`, `cancel`, `modalOpen`, `toggleOn`, `toggleOff`, `toast`, `error`, `save`) imperatively.

## Disclaimer

This is an unofficial, non-commercial fan project. *Final Fantasy VII* is a trademark of Square Enix Holdings Co., Ltd. Not affiliated with or endorsed by Square Enix.

## License

MIT
