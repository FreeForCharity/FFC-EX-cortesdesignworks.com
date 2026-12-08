import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { createHash } from 'node:crypto'
import { chromium } from '@playwright/test'

const base = new URL(process.argv[2] || 'http://127.0.0.1:8788/')
const source = new URL('https://cortesdesignworks.com/')
const output = new URL('../cortes/evidence/full-page/', import.meta.url)
await mkdir(output, { recursive: true })
const inventory = JSON.parse(await readFile(new URL('../routes.json', output), 'utf8'))
const pages = inventory.filter((row) => row.status === 200 && !row.path.includes('?'))
const widths = { desktop: [1440, 900], tablet: [768, 1024], mobile: [390, 844] }
const digest = (text) => createHash('sha256').update(text).digest('hex')

for (const [device, [width, height]] of Object.entries(widths)) {
  if (process.argv[5] && device !== process.argv[5]) continue
  for (const side of ['baseline', 'preview'].filter(
    (name) => !process.argv[3] || process.argv[3] === 'both' || process.argv[3] === name
  )) {
    const browser = await chromium.launch({
      executablePath: process.env.CHROMIUM_PATH,
      args: ['--single-process', '--in-process-gpu'],
    })
    try {
      const context = await browser.newContext({
        viewport: { width, height },
        serviceWorkers: 'block',
      })
      const root = side === 'preview' ? base : source
      const report = new URL(`${side}-${device}.json`, output)
      const results = process.argv[4] ? JSON.parse(await readFile(report, 'utf8')) : []
      for (const { path } of pages.filter(
        (row) => !process.argv[4] || row.path === process.argv[4]
      )) {
        const page = await context.newPage()
        const record = { path, blocked: [], failures: [], errors: [], hosts: [] }
        const hosts = new Set()
        await page.route('**/*', async (route) => {
          const request = route.request()
          const url = new URL(request.url())
          hosts.add(url.host)
          if (
            !['GET', 'HEAD'].includes(request.method()) ||
            (side === 'preview' &&
              ((url.origin !== base.origin && url.hostname !== 'secure.gravatar.com') ||
                /\/(?:wp-admin|wp-json)\/|wp-comments-post\.php/.test(url.pathname)))
          ) {
            record.blocked.push(request.method() + ' ' + url.origin + url.pathname)
            await route.abort()
          } else await route.continue()
        })
        page.on('response', (r) => {
          if (r.status() >= 400) record.failures.push([r.status(), new URL(r.url()).pathname])
        })
        page.on('pageerror', (e) => record.errors.push(e.message))
        page.on('requestfailed', (r) => {
          record.failures.push([r.failure()?.errorText, new URL(r.url()).pathname])
        })
        page.on('console', (msg) => {
          if (msg.type() === 'error') record.errors.push(msg.text().slice(0, 400))
        })
        try {
          const response = await page.goto(new URL(path.slice(1), root).href, {
            waitUntil: 'domcontentloaded',
            timeout: 60000,
          })
          record.status = response?.status()
          await page.mouse.move(60, 80)
          await page.waitForLoadState('load', { timeout: 30000 })
          await page.evaluate(() => document.fonts.ready)
          record.title = await page.title()
          record.visibleText = digest(
            (await page.locator('body').innerText()).replace(/\s+/g, ' ').trim()
          )
          record.forms = await page
            .locator('form')
            .evaluateAll((forms) =>
              forms.map((form) => [form.method, new URL(form.action).pathname])
            )
          record.links = await page
            .locator('a[href]')
            .evaluateAll((links) => [...new Set(links.map((link) => link.getAttribute('href')))])
          const slug = path.split('/').filter(Boolean).join('-') || 'home'
          const file = new URL(`${side}-${device}-${slug}.jpg`, output)
          await page.evaluate(async () => {
            for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight) {
              window.scrollTo({ top: y, behavior: 'instant' })
              await new Promise(requestAnimationFrame)
            }
            window.scrollTo({ top: 0, behavior: 'instant' })
            await Promise.all([...document.images].map((image) => image.decode().catch(() => {})))
            await document.fonts.ready
          })
          await writeFile(
            file,
            await page.screenshot({
              fullPage: true,
              type: 'jpeg',
              quality: 82,
              animations: 'disabled',
              timeout: 45000,
            })
          )
          if (path === '/' && device !== 'desktop') {
            const toggle = page.locator('.mobile_menu_bar').first()
            if (await toggle.isVisible()) {
              await toggle.click({ timeout: 20000 })
              await page.locator('.et_mobile_menu:visible').first().waitFor({ timeout: 20000 })
              await writeFile(
                new URL(`${side}-${device}-menu.png`, output),
                await page.screenshot()
              )
              record.mobileMenuOpened = true
            }
          }
          if (path === '/') {
            const nav =
              device === 'desktop' ? page : page.locator('.et_mobile_menu:visible').first()
            const link = nav.getByRole('link', { name: 'Services', exact: true }).first()
            if (await link.isVisible()) {
              await link.click({ timeout: 10000 })
              record.servicesClick = new URL(page.url()).pathname
            }
          }
        } catch (e) {
          record.errors.push(e.message.slice(0, 600))
        }
        record.hosts = [...hosts].sort()
        const existing = results.findIndex((row) => row.path === path)
        if (existing < 0) results.push(record)
        else results[existing] = record
        if (
          side === 'preview' &&
          (record.status !== 200 ||
            record.blocked.length ||
            record.failures.length ||
            record.errors.length)
        ) {
          process.exitCode = 1
        }
        await page.close()
        await writeFile(report, JSON.stringify(results, null, 2) + '\n')
      }
    } finally {
      await browser.close()
    }
  }
}
