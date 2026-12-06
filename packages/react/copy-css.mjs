import { cpSync, existsSync, mkdirSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const cssDist = resolve(__dirname, '../css/dist')
const outDist = resolve(__dirname, 'dist')

mkdirSync(outDist, { recursive: true })
cpSync(resolve(cssDist, 'mako.css'), resolve(outDist, 'mako.css'))
if (existsSync(resolve(cssDist, 'fonts'))) {
  cpSync(resolve(cssDist, 'fonts'), resolve(outDist, 'fonts'), { recursive: true })
}
