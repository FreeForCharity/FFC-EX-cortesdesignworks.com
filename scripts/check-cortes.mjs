import { createHash } from 'node:crypto'
import { readdir, readFile } from 'node:fs/promises'

const base = new URL(process.argv[2] || 'http://127.0.0.1:8788/')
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
  const html = await response.text()
  const legacyEndpoints = [
    ...new Set(html.match(/(?:wp-comments-post\.php|wp-admin\/|wp-json\/)/gi) || []),
  ]
  const matches = html.includes(`<title>${title}</title>`)
  routes.push({ path, status: response.status, matchesTitle: matches, legacyEndpoints })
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
for (const row of await inventory('full-page/preview-desktop.json')) {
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
const output = new URL('../out/', import.meta.url)
const references = []
for (const file of (await readdir(output, { recursive: true })).sort()) {
  if (!/\.(?:html|css|js|xml|txt)$/i.test(file)) continue
  const body = await readFile(new URL(file, output), 'utf8')
  const tokens = [
    ...new Set(
      body.match(
        /(?:cortesdesignworks\.com|b3959862\.assetcdn\.net|wp-admin\/|wp-json\/|wp-comments-post\.php|xmlrpc\.php)/gi
      ) || []
    ),
  ]
  if (tokens.length) references.push({ file, tokens })
}
console.log(JSON.stringify({ routes, links, attachments, assets, references }, null, 2))
if (
  links.some((link) => link.status >= 400 || link.fragmentFound === false) ||
  attachments.some((item) => item.status !== 200 || !item.matches) ||
  assets.some((a) => a.status !== 200 || a.expected !== a.served) ||
  routes.some((r) => r.status !== 200 || !r.matchesTitle || r.legacyEndpoints.length)
) {
  process.exitCode = 1
}
