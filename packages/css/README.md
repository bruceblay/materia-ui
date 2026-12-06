# @materia-ui/css

Fan-made, framework-free CSS library that recreates the look and feel of late-90s JRPG menus (Final Fantasy VII style): four-corner royal-blue gradients, metallic silver double-bevels, cyan stat labels with hard drop shadows, pixel-art gloved hand cursor, HP/MP/EXP/Limit/ATB gauges, and Materia orbs & linked slots.

> **Disclaimer:** Fan-made open-source project inspired by 1997 JRPG UI aesthetics. Not affiliated with or endorsed by Square Enix. All assets are original CSS/SVG and open-licensed fonts (`M PLUS 1p`, SIL OFL 1.1).

## Install

```bash
npm install @materia-ui/css
```

## Usage

```js
import '@materia-ui/css'
```

```html
<div class="mako-window">
  <span class="mako-label">HP</span>
  <span class="mako-num">2345/2345</span>
</div>
```

Customize the four window corners (just like Config → Window Color) via CSS variables:

```css
:root {
  --mako-win-tl: #006858;
  --mako-win-tr: #004848;
  --mako-win-bl: #002c34;
  --mako-win-br: #001218;
}
```
