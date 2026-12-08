import { createHash } from 'node:crypto'
import { readFile } from 'node:fs/promises'

const base = new URL(process.argv[2] || 'http://127.0.0.1:8788/cortes/')
const evidence = new URL('../cortes/evidence/', import.meta.url)
const inventory = async (name) => JSON.parse(await readFile(new URL(name, evidence), 'utf8'))
const assets = []
for (const { source, file, sha256 } of await inventory('assets.json')) {
  const response = await fetch(new URL(file, base))
  const served = createHash('sha256')
    .update(Buffer.from(await response.arrayBuffer()))
    .digest('hex')
  assets.push({ source, file, status: response.status, expected: sha256, served })
}
const routes = []
for (const { path, title, status } of await inventory('routes.json')) {
  if (path.includes('?') || status !== 200) continue
  const response = await fetch(new URL(path.slice(1), base))
  const matches = (await response.text()).includes(`<title>${title}</title>`)
  routes.push({ path, status: response.status, matchesTitle: matches })
}
const attachments = []
for (const item of await inventory('attachments.json')) {
  const path = new URL(item.link).pathname
  const response = await fetch(new URL(path.slice(1), base))
  const html = await response.text()
  const refresh = html.match(/http-equiv="refresh" content="0;url=([^"]+)"/)
  const target = refresh ? new URL(refresh[1], response.url).pathname : null
  const expected = new URL(new URL(item.source_url).pathname.slice(1), base).pathname
  attachments.push({ path, status: response.status, target, matches: target === expected })
}
const links = []
const destinations = new Set()
for (const row of await inventory('browser/preview-desktop.json')) {
  const url = new URL(row.path.slice(1), base)
  for (const href of row.links || []) {
    if (href && href !== '#') destinations.add(new URL(href, url).href)
  }
}
for (const destination of destinations) {
  const url = new URL(destination)
  if (url.protocol === 'mailto:') {
    links.push({ destination, method: 'inspected' })
    continue
  }
  if (url.origin !== base.origin && !['wordpress.org', 'gravatar.com'].includes(url.hostname)) {
    throw new Error('Unexpected external link ' + destination)
  }
  const response = await fetch(url, { method: 'GET' })
  const body = await response.text()
  links.push({
    destination,
    status: response.status,
    ...(url.hash && { fragmentFound: body.includes(`id="${url.hash.slice(1)}"`) }),
  })
}
console.log(JSON.stringify({ routes, links, attachments, assets }, null, 2))
if (
  links.some((link) => link.status >= 400 || link.fragmentFound === false) ||
  attachments.some((item) => item.status !== 200 || !item.matches) ||
  assets.some((a) => a.status !== 200 || a.expected !== a.served) ||
  routes.some((r) => r.status !== 200 || !r.matchesTitle)
) {
  process.exitCode = 1
}
