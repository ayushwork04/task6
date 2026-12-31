import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { test } from 'node:test'

const files = readdirSync('src', { recursive: true })
  .filter((name) => /\.jsx?$/.test(name))
  .map((name) => ({ name, code: readFileSync(join('src', name), 'utf8') }))

test('editable identities are literal and unique', () => {
  const seen = new Map()
  for (const { name, code } of files) {
    assert.doesNotMatch(code, /data-(editable|section-id|page-id)=\{/, `${name} computes an identity`)
    for (const [, id] of code.matchAll(/data-editable="([^"]+)"/g)) {
      assert.match(id, /^[\w-]+$/)
      assert.ok(!seen.has(id), `${id} is used in ${seen.get(id)} and ${name}`)
      seen.set(id, name)
    }
    if (/data-editable="/.test(code)) assert.match(code, /data-section-id="/, `${name} has no section`)
    if (/data-editable="home-/.test(code)) assert.match(code, /data-page-id="home"/, `${name} has no page`)
  }
  assert.ok(seen.size > 80, `only ${seen.size} targets found`)
})

test('components take every colour from the palette', () => {
  for (const { name, code } of files) {
    assert.doesNotMatch(code, /#[0-9a-f]{6}\b|\b(rgb|hsl)a?\(/i, `${name} hardcodes a colour`)
  }
  const css = readFileSync('src/styles/components.css', 'utf8').replaceAll('#000', '')
  assert.doesNotMatch(css, /#[0-9a-f]{3,8}\b|url\(|!important/i)
})
