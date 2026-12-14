/**
 * Replace the template's 404 page with one in the cloned site's own design.
 *
 * Next.js exports out/404.html from the FFC template (FFC header and footer,
 * "Awaiting information" placeholders). GitHub Pages serves that file for any
 * missing URL, so a visitor who mistypes an address on this site lands on a
 * page that looks like another organization's.
 *
 * The new page reuses the clone's home page as the shell, with the live site's
 * own 404 wording. 404.html is served at whatever depth the missing URL had,
 * so the clone's document-relative links are pinned with a <base> tag that
 * names the deploy's base path (NEXT_PUBLIC_BASE_PATH: "/<repo>" on the
 * github.io preview, "" on the custom domain).
 *
 *   node scripts/ffc-site-404.mjs [outDir]       (default: out)
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { clearCurrentMenu, contentRegion } from './ffc-wrap-policy-pages.mjs'

export const NOT_FOUND_MARKER = 'ffc-site-404'

export function build404(shellHtml, basePath = '') {
  const shell = String(shellHtml)
  const region = contentRegion(shell)
  if (!region) return null
  const base = `${String(basePath).replace(/\/+$/, '')}/`
  const block =
    `<div id="${NOT_FOUND_MARKER}" style="max-width:860px;margin:80px auto;padding:0 20px;` +
    `text-align:center;line-height:1.7"><h1>Page Not Found</h1>` +
    `<p>Oops! The page you’re looking for doesn’t exist. Let’s get you back on track.</p>` +
    `<p><a class="et_pb_button" href="./">Back Home</a></p></div>`
  let out = clearCurrentMenu(shell.slice(0, region[0]) + block + shell.slice(region[1]))
  out = out.replace(/<title[^>]*>[\s\S]*?<\/title>/i, () => '<title>Page not found</title>')
  out = out.replace(/<link\b[^>]*rel=["']canonical["'][^>]*>/gi, '')
  out = out.replace(
    /<meta\b[^>]*(?:property|name)=["'](?:og|twitter):(?:url|title|description)["'][^>]*>/gi,
    ''
  )
  out = out.replace(/<meta\b[^>]*name=["']description["'][^>]*>/gi, '')
  // <base> must come before any relative URL in <head>.
  out = out.replace(/<head(\s[^>]*)?>/i, (m) => `${m}<base href="${base}">`)
  out = out.replace(/<head(\s[^>]*)?>/i, (m) => `${m}<meta name="robots" content="noindex">`)
  return out
}

export function writeSite404(outDir, basePath = process.env.NEXT_PUBLIC_BASE_PATH || '') {
  const shellPath = join(outDir, 'index.html')
  if (!existsSync(shellPath)) return []
  const page = build404(readFileSync(shellPath, 'utf8'), basePath)
  if (!page) return []
  const written = []
  for (const rel of ['404.html', join('404', 'index.html')]) {
    const p = join(outDir, rel)
    if (!existsSync(p)) continue
    writeFileSync(p, page)
    written.push(rel)
  }
  return written
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const done = writeSite404(resolve(process.argv[2] || 'out'))
  console.log(
    `[ffc-site-404] ${done.length ? done.join(', ') : 'nothing'} replaced with the site's own 404`
  )
}
