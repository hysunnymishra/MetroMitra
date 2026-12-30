import assert from 'node:assert/strict'
import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { dirname, join, resolve, relative, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import {catalog as places} from '../dist/catalog.mjs'
import { stations } from '../dist/core.mjs'
import { points } from '../dist/local.mjs'

const root = fileURLToPath(new URL('../', import.meta.url))
function* markdown(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (['.git', 'node_modules', '.netlify'].includes(entry.name)) continue
    const path = join(dir, entry.name)
    if (entry.isDirectory()) yield* markdown(path)
    else if (entry.isFile() && path.endsWith('.md')) yield path
  }
}

let links = 0
for (const file of markdown(root)) {
  const content = readFileSync(file, 'utf8').replace(/```[^]*?```/g, '')
  for (const [, href] of content.matchAll(/\]\(([^)\s]+)\)/g)) {
    if (/^(?:[a-z]+:|#)/i.test(href)) continue
    const path = resolve(dirname(file), decodeURIComponent(href.split(/[?#]/)[0]))
    const target = relative(root, path)
    assert(target !== '..' && !target.startsWith('..' + sep) && existsSync(path),
      relative(root, file) + ' has a broken local link to ' + href)
    links++
  }
}

const readme = readFileSync(join(root, 'README.md'), 'utf8')
for (const [label, count] of [
  ['station choices', stations.length],
  ['curated places', places.length],
  ['mapped listings', points.size]
]) {
  const expected = count.toLocaleString('en-US') + ' ' + label
  assert(readme.includes(expected), 'README coverage should include ' + expected)
}
const preview = readFileSync(join(root, 'docs/images/discover.jpg'))
assert.equal(preview.readUInt16BE(0), 0xffd8, 'Expected a JPEG preview')
console.log(links, 'local documentation links, coverage figures and preview checked')
