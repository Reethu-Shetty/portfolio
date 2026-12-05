// Bundles with esbuild, compiles Tailwind, pre-renders the page into dist/index.html.
import * as esbuild from 'esbuild'
import { compile } from 'tailwindcss'
import { createRequire } from 'node:module'
import { createServer } from 'node:http'
import { readFile, writeFile, mkdir, rm, cp, readdir } from 'node:fs/promises'
import { existsSync, readFileSync, watch } from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const require = createRequire(import.meta.url)
const p = (...a) => path.join(root, ...a)

function env(name) {
  if (process.env[name]) return process.env[name]
  if (!existsSync(p('.env'))) return ''
  const line = readFileSync(p('.env'), 'utf8').split('\n').find((l) => l.startsWith(name + '='))
  return line ? line.slice(name.length + 1).trim() : ''
}

async function files(dir) {
  const out = []
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const f = path.join(dir, e.name)
    if (e.isDirectory()) out.push(...(await files(f)))
    else out.push(f)
  }
  return out
}

async function css() {
  const compiler = await compile(await readFile(p('src/styles.css'), 'utf8'), {
    base: p('src'),
    loadStylesheet: async (id) => {
      const file = require.resolve(id === 'tailwindcss' ? 'tailwindcss/index.css' : id)
      return { path: file, base: path.dirname(file), content: await readFile(file, 'utf8') }
    },
  })
  const candidates = new Set()
  for (const f of await files(p('src'))) {
    if (!/\.tsx?$/.test(f)) continue
    for (const t of (await readFile(f, 'utf8')).split(/[\s"'`{}]+/)) if (t) candidates.add(t)
  }
  return compiler.build([...candidates])
}

async function build() {
  await rm(p('dist'), { recursive: true, force: true })
  await mkdir(p('dist/assets'), { recursive: true })
  await cp(p('public'), p('dist'), { recursive: true })
  const define = {
    'process.env.NODE_ENV': '"production"',
    __FORM_KEY__: JSON.stringify(env('WEB3FORMS_KEY')),
  }
  await esbuild.build({
    entryPoints: [p('src/main.tsx')], bundle: true, minify: true, format: 'esm',
    jsx: 'automatic', define, outfile: p('dist/assets/app.js'),
  })
  const ssr = p('node_modules/.cache/ssr.mjs')
  await esbuild.build({
    entryPoints: [p('src/ssr.tsx')], bundle: true, platform: 'node', format: 'esm',
    jsx: 'automatic', define, outfile: ssr,
    banner: { js: "import{createRequire}from'node:module';const require=createRequire(import.meta.url);" },
  })
  const { render } = await import(pathToFileURL(ssr).href + '?t=' + Date.now())
  await writeFile(p('dist/assets/app.css'), await css())
  const html = await readFile(p('index.html'), 'utf8')
  await writeFile(p('dist/index.html'), html.replace('<!--app-->', () => render()))
  console.log('Built dist/')
}

await build()

if (process.argv.includes('--serve')) {
  const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.pdf': 'application/pdf', '.svg': 'image/svg+xml', '.ttf': 'font/ttf', '.png': 'image/png', '.jpg': 'image/jpeg' }
  createServer(async (req, res) => {
    const url = new URL(req.url, 'http://x').pathname
    const file = path.join(p('dist'), path.normalize(url === '/' ? '/index.html' : url))
    try {
      const body = await readFile(file)
      res.writeHead(200, { 'content-type': types[path.extname(file)] ?? 'application/octet-stream' })
      res.end(body)
    } catch {
      res.writeHead(404).end('Not found')
    }
  }).listen(5173, () => console.log('http://localhost:5173 (refresh after saving)'))
  let timer
  const rebuild = () => { clearTimeout(timer); timer = setTimeout(() => build().catch(console.error), 200) }
  for (const d of ['src', 'public']) watch(p(d), { recursive: true }, rebuild)
  watch(p('index.html'), rebuild)
}
