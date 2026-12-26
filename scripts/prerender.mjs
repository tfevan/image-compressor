import { readFile, rm, writeFile } from 'node:fs/promises'

const { render } = await import('../dist-ssr/entry-server.js')
const template = await readFile('dist/index.html', 'utf8')
const placeholder = '<div id="app"></div>'

if (!template.includes(placeholder)) throw new Error('Prerender placeholder not found')

const html = await render()

await writeFile(
  'dist/index.html',
  template.replace(placeholder, () => `<div id="app">${html}</div>`),
)
await rm('dist-ssr', { recursive: true })
