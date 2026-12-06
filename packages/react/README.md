# @materia-ui/react

Fan-made React 19 UI component library with the look and feel of late-90s JRPG menus (Final Fantasy VII style). Accessible keyboard-first behaviour powered by [`@ui-sdk/react`](https://ui-sdk.dev).

> **Disclaimer:** Fan-made open-source project inspired by 1997 JRPG UI aesthetics. Not affiliated with or endorsed by Square Enix. All assets are original CSS/SVG and open-licensed fonts (`M PLUS 1p`, SIL OFL 1.1).

## Install

```bash
npm install @materia-ui/react
```

## Usage

```tsx
import '@materia-ui/react/styles.css'
import { Window, CommandList, CommandItem, Gauge, MateriaSlots } from '@materia-ui/react'

export function Menu() {
  return (
    <Window>
      <CommandList aria-label="Main Menu" onValueChange={(cmd) => console.log(cmd)}>
        <CommandItem value="item">Item</CommandItem>
        <CommandItem value="magic">Magic</CommandItem>
        <CommandItem value="materia">Materia</CommandItem>
        <CommandItem value="save" disabled>Save</CommandItem>
      </CommandList>
    </Window>
  )
}
```

## Components

- `Window`, `Cursor`, `Banner`
- `Button`
- `CommandList`, `CommandItem` (vertical, horizontal, or multi-column grid with roving arrow-key focus)
- `Gauge` (`hp`, `mp`, `exp`, `limit`, `atb`)
- `MateriaOrb`, `MateriaSlots`, `MateriaStars`
- `Dialog`, `DialogTrigger`, `DialogContent`, `DialogTitle`, `DialogDescription`, `DialogClose`, `DialogBox` (typewriter)
- `Tabs`, `TabsList`, `Tab`, `TabsPanel`
- `Slider`, `Switch`
- `CharacterCard`, `StatTable`, `Counter`
