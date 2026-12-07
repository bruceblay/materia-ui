# materia-ui

A 1997 PlayStation *Final Fantasy VII* UI component library for React 19 and CSS — featuring 45 shadcn-style components, accessible keyboard interactions (`@ui-sdk/react`), 6 classic FF7 Window Color themes, and bundled Web Audio menu sound effects.

**Docs & Live Playground:** https://materia-ui.com

## Packages

- [`@bruceblay/materia-ui`](./packages/react) — React 19 components, hooks, and bundled FF7 SFX
- [`@bruceblay/materia-ui-css`](./packages/css) — Framework-free FF7 CSS, tokens, fonts, and sprites
- [`apps/playground`](./apps/playground) — Interactive documentation site built with `@bruceblay/materia-ui`

## Quick Start

```bash
npm install @bruceblay/materia-ui
```

```tsx
import '@bruceblay/materia-ui/styles.css'
import { SoundProvider, Window, Button } from '@bruceblay/materia-ui'

export function App() {
  return (
    <SoundProvider defaultEnabled>
      <Window>
        <Button>New Game</Button>
      </Window>
    </SoundProvider>
  )
}
```

## Development

```bash
pnpm install
pnpm build
pnpm test
pnpm dev
```

## Disclaimer

Unofficial fan-made library. *Final Fantasy VII* is a trademark of Square Enix Holdings Co., Ltd.

## License

MIT
