import { readFile } from 'node:fs/promises'
import { chromium } from '@playwright/test'

const preview = new URL(process.argv[2] || 'http://127.0.0.1:8788/cortes/')
const live = new URL('https://cortesdesignworks.com/')
const evidence = new URL('../cortes/evidence/', import.meta.url)
const inventory = JSON.parse(await readFile(new URL('routes.json', evidence), 'utf8'))
const attachments = JSON.parse(await readFile(new URL('attachments.json', evidence), 'utf8'))
const results = {}

for (const [side, root] of Object.entries({ baseline: live, preview })) {
  const browser = await chromium.launch({ args: ['--single-process', '--in-process-gpu'] })
  try {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 900 },
      serviceWorkers: 'block',
    })
    page.setDefaultTimeout(15000)
    page.setDefaultNavigationTimeout(45000)
    const blocked = []
    const result = { blocked, policyViolations: [], searches: {}, aliases: [] }
    results[side] = result
    await page.exposeFunction('recordCortesPolicyViolation', (directive, uri) => {
      result.policyViolations.push([directive, uri])
    })
    await page.addInitScript(() => {
      document.addEventListener('securitypolicyviolation', (event) =>
        window.recordCortesPolicyViolation(event.effectiveDirective, event.blockedURI)
      )
    })
    await page.route('**/*', async (route) => {
      const req = route.request()
      const url = new URL(req.url())
      if (
        req.method() !== 'GET' ||
        (side === 'preview' &&
          url.origin !== preview.origin &&
          url.hostname !== 'secure.gravatar.com')
      ) {
        blocked.push([req.method(), url.host, url.pathname])
        await route.abort()
      } else await route.continue()
    })
    await page.goto(new URL('services/', root).href)
    await page.mouse.move(70, 70)
    const accordion = page.locator('.et_pb_accordion_item').nth(1)
    await accordion.locator('.et_pb_toggle_title').click()
    await accordion.locator('.et_pb_toggle_content').waitFor({ state: 'visible' })
    result.openedAccordion = await accordion.locator('.et_pb_toggle_title').innerText()
    const accept = page.locator('#branda-cookie-notice .ub-cn-set-cookie')
    await accept.click()
    await accept.waitFor({ state: 'hidden' })
    result.cookieNoticeDismissed = true
    await page.reload()
    await page.mouse.move(90, 90)
    result.noticeHiddenAfterReload = !(await accept.isVisible())
    await page.locator('.et_pb_menu__search-button').click()
    const search = page.locator('input.et_pb_menu__search-input')
    await search.fill('office')
    await search.press('Enter')
    await page.getByRole('heading', { name: 'Results for "office"' }).waitFor()
    for (const query of ['office', 'hello', 'sample', 'zxqxyz']) {
      if (query !== 'office') await page.goto(new URL('?s=' + query, root).href)
      await page.getByRole('heading', { name: `Results for "${query}"` }).waitFor()
      result.searches[query] = await page.locator('article h2 a').allTextContents()
    }
    if (side === 'preview') {
      for (const { path, resolved } of inventory.filter((row) => row.path.startsWith('/?'))) {
        await page.goto(new URL(path.slice(1), root).href, { waitUntil: 'commit' })
        const expected = new URL(resolved.slice(1), root)
        await page.waitForURL((url) => url.pathname === expected.pathname, {
          waitUntil: 'domcontentloaded',
        })
        result.aliases.push([path, new URL(page.url()).pathname, await page.title()])
      }
      for (const item of attachments) {
        const url = new URL('?attachment_id=' + item.id, root)
        const img = new URL(new URL(item.source_url).pathname.slice(1), root)
        await page.goto(url.href, { waitUntil: 'commit' })
        await page.waitForURL(img.href)
        result.aliases.push([url.search, img.pathname, await page.locator('img').count()])
      }
    }
  } catch (e) {
    results[side].error = e.message
    process.exitCode = 1
  } finally {
    await browser.close()
  }
}
console.log(JSON.stringify(results, null, 2))
if (JSON.stringify(results.preview.searches) !== JSON.stringify(results.baseline.searches))
  process.exitCode = 1
if (
  results.preview.policyViolations.length ||
  results.preview.blocked.length ||
  !results.preview.noticeHiddenAfterReload
) {
  process.exitCode = 1
}
