// Original SVG assets for @mako-ui/css (not extracted from any game).
// 1. 9-slice cylindrical metallic silver window frame (PSX 3D bevel tube).
// 2. Shaded 3D-style white silk gloved pointing hand cursor.

export function borderFrameSvg() {
  // 24x24 SVG with a 6px cylindrical metallic tube border and rounded corners.
  // Sliced at 7px in CSS border-image (without 'fill', so the 4-corner gradient shows inside).
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24">
  <defs>
    <linearGradient id="t" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#141418"/>
      <stop offset="22%" stop-color="#7c7e86"/>
      <stop offset="48%" stop-color="#f2f2f6"/>
      <stop offset="72%" stop-color="#a2a4b2"/>
      <stop offset="100%" stop-color="#2c2e54"/>
    </linearGradient>
    <linearGradient id="b" x1="0" y1="1" x2="0" y2="0">
      <stop offset="0%" stop-color="#101014"/>
      <stop offset="22%" stop-color="#6c6e78"/>
      <stop offset="48%" stop-color="#e8e8ee"/>
      <stop offset="72%" stop-color="#8c8e9e"/>
      <stop offset="100%" stop-color="#242648"/>
    </linearGradient>
  </defs>
  <!-- Outer dark keyline -->
  <rect x="0.5" y="0.5" width="23" height="23" rx="4.5" fill="none" stroke="#121218" stroke-width="1"/>
  <!-- Outer metallic bevel -->
  <rect x="1.5" y="1.5" width="21" height="21" rx="3.8" fill="none" stroke="#8a8c96" stroke-width="1"/>
  <!-- Bright cylindrical silver ridge -->
  <rect x="2.5" y="2.5" width="19" height="19" rx="3" fill="none" stroke="#f0f0f5" stroke-width="1.4"/>
  <!-- Inner silver falloff -->
  <rect x="3.7" y="3.7" width="16.6" height="16.6" rx="2.2" fill="none" stroke="#9698aa" stroke-width="1"/>
  <!-- Inner dark blue-grey recess -->
  <rect x="4.7" y="4.7" width="14.6" height="14.6" rx="1.4" fill="none" stroke="#363862" stroke-width="1"/>
  <!-- Innermost shadow rim -->
  <rect x="5.5" y="5.5" width="13" height="13" rx="0.8" fill="none" stroke="#161844" stroke-width="0.8"/>
</svg>`
}

export function handCursorSvg() {
  // Shaded 3D-style PSX white glove pointing right (36x22).
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 22" width="36" height="22">
  <defs>
    <radialGradient id="palm" cx="46%" cy="38%" r="58%">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="45%" stop-color="#ececf2"/>
      <stop offset="78%" stop-color="#a8aab6"/>
      <stop offset="100%" stop-color="#5a5c68"/>
    </radialGradient>
    <linearGradient id="finger" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="55%" stop-color="#e4e4ec"/>
      <stop offset="100%" stop-color="#8a8c98"/>
    </linearGradient>
    <linearGradient id="curl" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#dcdee6"/>
      <stop offset="55%" stop-color="#9e9faa"/>
      <stop offset="100%" stop-color="#525460"/>
    </linearGradient>
    <linearGradient id="cuff" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#c8cad4"/>
      <stop offset="50%" stop-color="#888a96"/>
      <stop offset="100%" stop-color="#444652"/>
    </linearGradient>
  </defs>
  <!-- Wrist cuff -->
  <path d="M1.5 6.5 L6.5 6.5 L6.5 16.5 L1.5 16.5 C0.8 14 0.8 9 1.5 6.5 Z" fill="url(#cuff)" stroke="#0c0c12" stroke-width="1.4" stroke-linejoin="round"/>
  <!-- Curled lower fingers (ring & pinky) -->
  <rect x="16" y="13.5" width="9" height="4.2" rx="2.1" fill="url(#curl)" stroke="#0c0c12" stroke-width="1.3"/>
  <rect x="17" y="9.8" width="10.5" height="4.4" rx="2.2" fill="url(#curl)" stroke="#0c0c12" stroke-width="1.3"/>
  <!-- Main palm & thumb -->
  <path d="M5.5 6.8 C7.5 3.6, 12.5 2.2, 16.5 3.4 C18.5 4, 20 5.5, 20.5 6.2 L32.5 6.2 C34.4 6.2, 35 7.4, 35 8.5 C35 9.8, 34 10.7, 32.3 10.7 L20.8 10.7 C20.4 14.8, 17.8 18.8, 12.2 18.8 C8.5 18.8, 6.2 17.2, 5.5 15.2 Z" fill="url(#palm)" stroke="#0c0c12" stroke-width="1.4" stroke-linejoin="round"/>
  <!-- Bright index finger highlight overlay -->
  <path d="M19.5 6.9 L32.3 6.9 C33.5 6.9, 34.1 7.6, 34.1 8.4 C34.1 9.3, 33.4 9.9, 32.2 9.9 L19.5 9.9 Z" fill="url(#finger)"/>
  <!-- Subtle glove knuckle creases -->
  <path d="M9.5 8.5 C10.8 11.2, 11 13.8, 10 16" fill="none" stroke="#8a8c9a" stroke-width="1" stroke-linecap="round" opacity="0.65"/>
  <path d="M13 8.2 C14.2 10.8, 14.3 13.4, 13.4 15.6" fill="none" stroke="#8a8c9a" stroke-width="1" stroke-linecap="round" opacity="0.55"/>
  <!-- Thumb crease -->
  <path d="M10.5 5.4 C13.2 4.6, 16.5 5.2, 18.5 6.8" fill="none" stroke="#7c7e8c" stroke-width="1" stroke-linecap="round" opacity="0.7"/>
</svg>`
}

export function toDataUri(svg) {
  return `url("data:image/svg+xml,${encodeURIComponent(svg.replace(/\s+/g, ' ').trim())}")`
}
