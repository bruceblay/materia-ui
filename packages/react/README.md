# @bruceblay/materia-ui

[![Live Docs](https://img.shields.io/badge/docs-materia--ui.com-0000b0?style=flat-square)](https://materia-ui.com)
[![npm version](https://img.shields.io/npm/v/@bruceblay/materia-ui?style=flat-square&color=38c8e8)](https://www.npmjs.com/package/@bruceblay/materia-ui)
[![License: MIT](https://img.shields.io/badge/license-MIT-5ce46c?style=flat-square)](./LICENSE)

![materia-ui banner](https://materia-ui.com/og.png)

A React 19 UI component library recreating the 1997 PlayStation *Final Fantasy VII* menu system. Built with 45 shadcn-style components, accessible keyboard navigation via `@ui-sdk/react`, bundled pixel fonts and sprites, 6 classic FF7 window themes, and zero-config Web Audio menu sound effects.

**[Explore the Live Docs & Interactive Playground at materia-ui.com](https://materia-ui.com)**

## Highlights

- **45 shadcn-style components**: Familiar APIs (`Dialog`, `Drawer`, `DataTable`, `Calendar`, `Chart`, `Combobox`, `Command`, `Tabs`, `Toast`, `Resizable`, and more) skinned with pixel-accurate 1997 FF7 craft.
- **Accessible by default**: Keyboard navigation, focus trapping, ARIA roles, and popover positioning powered by `@ui-sdk/react` and `@ui-sdk/core`.
- **Bundled fonts & sprites**: Ships with `Reactor7`, `Silkscreen`, `Press Start 2P`, and pixel-extracted hand cursor, Materia orb, and slider thumb sprites out of the box.
- **Bundled FF7 menu SFX**: Wrap your app in `<SoundProvider defaultEnabled>` for instant polyphonic cursor, confirm, cancel, toggle, modal, toast, and save sound effects.
- **6 classic FF7 Window Color themes**: Switch between Classic Blue, Mako Green, Shinra Crimson, Midgar Purple, Midnight Dark, and Gold Saucer, or pass custom 4-corner RGB colors to any `<Window>`.

## Screenshots

### Vertical FF7 Gauge Charts
![materia-ui Chart component](https://materia-ui.com/screenshots/docs-chart.png)

### Sortable & Paginated Data Tables
![materia-ui Data Table component](https://materia-ui.com/screenshots/docs-data-table.png)

### HP, MP, EXP, Limit & ATB Gauges
![materia-ui Progress gauges](https://materia-ui.com/screenshots/docs-progress.png)

## Install

```bash
npm install @bruceblay/materia-ui
```

## Quick Start

Import the stylesheet once at your app entry point, then render components anywhere:

```tsx
import '@bruceblay/materia-ui/styles.css'
import {
  SoundProvider,
  Window,
  Button,
  Command,
  CommandItem,
} from '@bruceblay/materia-ui'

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

## Included Components (45)

- **Layout & Surfaces**: `Window`, `Card`, `Separator`, `ResizablePanelGroup`, `Tabs`, `Accordion`, `Collapsible`
- **Overlays & Menus**: `Dialog`, `AlertDialog`, `Drawer` (`Sheet`), `Popover`, `HoverCard`, `Tooltip`, `DropdownMenu`, `ContextMenu`, `Menubar`, `NavigationMenu`, `Command`
- **Forms & Inputs**: `Button`, `ButtonGroup`, `Input`, `InputGroup`, `InputOTP`, `Textarea`, `Checkbox`, `RadioGroup`, `Select`, `Combobox`, `Switch`, `Slider`, `Toggle`, `ToggleGroup`, `Calendar`, `DatePicker`, `Field`, `Label`
- **Data & Feedback**: `Alert`, `Badge`, `Avatar`, `Breadcrumb`, `Pagination`, `Progress`, `Gauge`, `Chart`, `Table`, `DataTable`, `Skeleton`, `Spinner`, `Toaster` (`createToaster`)

## Window Color Themes

Set `data-mako-theme` on `<html>` to switch between 6 classic *Config -> Window Color* presets (or pass custom 4-corner hex values via `<Window corners={{ tl, tr, bl, br }}>`):

- Classic Blue *(default)*
- `data-mako-theme="mako"`
- `data-mako-theme="crimson"`
- `data-mako-theme="amethyst"`
- `data-mako-theme="midnight"`
- `data-mako-theme="gold"`

## Sound Effects

Wrap your app in `<SoundProvider defaultEnabled>` for zero-config Web Audio playback across interactive components. Use `useSound()` to toggle audio or trigger sounds (`cursor`, `confirm`, `cancel`, `modalOpen`, `toggleOn`, `toggleOff`, `toast`, `error`, `save`) imperatively.

## Links

- **Docs & Playground**: [https://materia-ui.com](https://materia-ui.com)
- **GitHub**: [https://github.com/bruceblay/materia-ui](https://github.com/bruceblay/materia-ui)
- **Standalone CSS**: [@bruceblay/materia-ui-css](https://www.npmjs.com/package/@bruceblay/materia-ui-css)

## Disclaimer

This is an unofficial, non-commercial fan project. *Final Fantasy VII* is a trademark of Square Enix Holdings Co., Ltd. Not affiliated with or endorsed by Square Enix.

## License

MIT
