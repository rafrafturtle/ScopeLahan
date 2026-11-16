import assert from 'node:assert/strict'
import { after, before, test } from 'node:test'
import { createServer } from 'vite'

let server
let renderRoute
before(async () => {
  server = await createServer({ server: { middlewareMode: true, watch: null, hmr: false } })
  ;({ renderRoute } = await server.ssrLoadModule('/tests/render.tsx'))
})
after(async () => { await server?.close() })

test('all routes render one main heading and every internal action resolves', () => {
  const pending = new Set(['/', '/materi', '/penyelidikan', '/tentang'])
  const visited = new Set()
  for (const path of pending) {
    const html = renderRoute(path)
    assert.equal((html.match(/<h1\b/g) ?? []).length, 1, path)
    assert.ok(!html.includes('Sepertinya kita'), `Broken destination: ${path}`)
    assert.match(html, /<main\b/, path)
    for (const match of html.matchAll(/<a\b[^>]*href="(\/[^"#]*)"/g)) pending.add(match[1])
    visited.add(path)
    assert.ok(visited.size < 20, 'Unexpected navigation loop')
  }
  assert.equal(visited.size, 7, 'Four main pages and three material detail routes')
})

test('unknown paths and unknown materials provide a usable recovery route', () => {
  for (const path of ['/halaman-tidak-ada', '/materi/tidak-dikenal', '/materi/a/b']) {
    const html = renderRoute(path)
    assert.match(html, /404/)
    assert.match(html, /Kembali ke beranda/)
    assert.match(html, /href="\/"/)
    assert.equal((html.match(/<h1\b/g) ?? []).length, 1)
  }
})
