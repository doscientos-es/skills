import { test } from 'node:test'
import assert from 'node:assert/strict'
import { validateUpdates } from './validate.mjs'

const entry = { id: 'release-one', date: '2026-12-28', category: 'feature', title: 'Novedades', description: 'Una explicación.' }
test('valid editorial entry and empty feed', () => {
  assert.doesNotThrow(() => validateUpdates([entry], '.'))
  assert.doesNotThrow(() => validateUpdates([], '.'))
})
test('rejects duplicate IDs, invalid calendar dates, HTML and draft/private data', () => {
  for (const entries of [[entry, entry], [{ ...entry, date: '2026-02-30' }], [{ ...entry, title: '<script>' }], [{ ...entry, draft: true }], [{ ...entry, pr: 123 }]]) {
    assert.throws(() => validateUpdates(entries, '.'))
  }
})
test('restricts images to real local approved assets', () => {
  for (const src of ['https://example.com/image.png', '/novedades/../a.png', '/novedades/missing.webp']) {
    assert.throws(() => validateUpdates([{ ...entry, image: { src, alt: 'Captura' } }], '.'))
  }
})
