import { expect, test } from '@playwright/test'
import { readFileSync } from 'node:fs'

const routes = JSON.parse(readFileSync(new URL('../cortes/evidence/routes.json', import.meta.url)))

test('public pages and the dashboard destination work on the static host', async ({
  page,
  baseURL,
}) => {
  const unexpected = []
  await page.route('**/*', async (route) => {
    const url = new URL(route.request().url())
    if (url.origin === new URL(baseURL).origin || url.hostname === 'secure.gravatar.com') {
      return route.continue()
    }
    unexpected.push(url.origin + url.pathname)
    await route.abort()
  })
  for (const { path, title, status } of routes) {
    if (status !== 200 || path.includes('?')) continue
    await test.step(path, async () => {
      const response = await page.goto(path)
      expect.soft(response.status(), path).toBe(status)
      expect.soft(await page.title(), path).toBe(title)
      if (path === '/sample-page/') {
        const dashboard = page.getByRole('link', { name: 'your dashboard', exact: true })
        const destination = await dashboard.evaluate((link) => link.href)
        expect.soft((await page.request.get(destination)).ok(), destination).toBe(true)
      }
    })
  }
  expect(unexpected).toEqual([])
})
