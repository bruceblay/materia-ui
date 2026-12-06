import { readFileSync, writeFileSync, mkdirSync, cpSync, existsSync, rmSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { transform } from 'lightningcss'

const __dirname = dirname(fileURLToPath(import.meta.url))
const srcDir = resolve(__dirname, 'src')
const distDir = resolve(__dirname, 'dist')
const fontsDir = resolve(__dirname, 'fonts')
const spritesDir = resolve(__dirname, 'sprites')

function pngDataUri(filename) {
  const b64 = readFileSync(resolve(spritesDir, filename)).toString('base64')
  return `url("data:image/png;base64,${b64}")`
}

const replacements = {
  '/*__HAND_URI__*/': pngDataUri('hand.png'),
  '/*__ORB_MAGIC_URI__*/': pngDataUri('orb-magic.png'),
  '/*__ORB_SUPPORT_URI__*/': pngDataUri('orb-support.png'),
  '/*__ORB_COMMAND_URI__*/': pngDataUri('orb-command.png'),
  '/*__ORB_INDEPENDENT_URI__*/': pngDataUri('orb-independent.png'),
  '/*__ORB_SUMMON_URI__*/': pngDataUri('orb-summon.png'),
  '/*__SLOT_SINGLE_URI__*/': pngDataUri('slot-single.png'),
  '/*__SLOT_LINKED_URI__*/': pngDataUri('slot-linked.png'),
  '/*__SLIDER_THUMB_URI__*/': pngDataUri('slider-thumb.png'),
}

let tokensRaw = readFileSync(resolve(srcDir, 'tokens.css'), 'utf8')
for (const [placeholder, uri] of Object.entries(replacements)) {
  tokensRaw = tokensRaw.replaceAll(placeholder, uri)
}

const baseRaw = readFileSync(resolve(srcDir, 'base.css'), 'utf8')
const componentsRaw = readFileSync(resolve(srcDir, 'components.css'), 'utf8')

const combined = `${tokensRaw}\n${baseRaw}\n${componentsRaw}`

const parsedFull = transform({
  filename: 'mako.css',
  code: Buffer.from(combined),
  minify: false,
})

const parsedMin = transform({
  filename: 'mako.min.css',
  code: Buffer.from(combined),
  minify: true,
})

const parsedTokens = transform({
  filename: 'tokens.css',
  code: Buffer.from(tokensRaw),
  minify: false,
})

if (process.argv.includes('--check')) {
  console.log(
    `CSS check OK: mako.css ${(parsedFull.code.length / 1024).toFixed(1)} kB, mako.min.css ${(parsedMin.code.length / 1024).toFixed(1)} kB`,
  )
  process.exit(0)
}

if (existsSync(distDir)) {
  rmSync(distDir, { recursive: true, force: true })
}
mkdirSync(distDir, { recursive: true })
writeFileSync(resolve(distDir, 'mako.css'), parsedFull.code)
writeFileSync(resolve(distDir, 'mako.min.css'), parsedMin.code)
writeFileSync(resolve(distDir, 'tokens.css'), parsedTokens.code)

if (existsSync(fontsDir)) {
  cpSync(fontsDir, resolve(distDir, 'fonts'), { recursive: true })
}

console.log(
  `Built @mako-ui/css: mako.css (${(parsedFull.code.length / 1024).toFixed(1)} kB), mako.min.css (${(parsedMin.code.length / 1024).toFixed(1)} kB)`,
)
