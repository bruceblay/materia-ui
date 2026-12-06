# materia-ui

A fan-made UI library (pure CSS + React 19 components) recreating the look and feel of late-90s PlayStation JRPG menus (Final Fantasy VII style).

> **Disclaimer:** Not affiliated with or endorsed by Square Enix. All assets are original CSS/SVG and open-licensed fonts (`M PLUS 1p`, SIL OFL 1.1).

## Workspace Layout

- `packages/css` (`@materia-ui/css`) — Design tokens, bundled `M PLUS 1p` font, and pure CSS components.
- `packages/react` (`@materia-ui/react`) — Keyboard-first React 19 components built on `@ui-sdk/react` and `@materia-ui/css`.
- `apps/playground` — Interactive Vite playground with Party, Item, Magic, Materia, Status, Battle HUD, and live 4-corner Window Color Config screens.
- `taste/ff7/index.html` — Measured design-system canvas generated with the `extract-taste` skill.

## Commands

```bash
pnpm install
pnpm build       # Build @materia-ui/css and @materia-ui/react
pnpm test        # Run CSS check + React Vitest suite
pnpm typecheck   # Type-check all packages and playground
pnpm dev         # Start the interactive playground
```
