/**
 * Downloads HTML + PNG references from public/stitch/manifest.json using curl -fsSL -L
 * (follow redirects). Run: bun scripts/download-stitch.mjs  or  make download-stitch
 */
import { readFileSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { execSync } from 'node:child_process'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = join(__dirname, '..')
const manifestPath = join(root, 'public/stitch/manifest.json')
const outDir = join(root, 'public/stitch')

const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'))
mkdirSync(outDir, { recursive: true })

for (const s of manifest.screens) {
  if (!s.htmlUrl || !s.pngUrl) continue
  const htmlPath = join(outDir, `${s.slug}.html`)
  const pngPath = join(outDir, `${s.slug}.png`)
  console.error(`Fetching ${s.slug}…`)
  execSync(
    `curl -fsSL -L -o "${htmlPath}" ${JSON.stringify(s.htmlUrl)}`,
    { stdio: 'inherit' },
  )
  execSync(
    `curl -fsSL -L -o "${pngPath}" ${JSON.stringify(s.pngUrl)}`,
    { stdio: 'inherit' },
  )
}
console.error('Done.')
