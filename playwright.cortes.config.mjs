import { defineConfig } from '@playwright/test'

export default defineConfig({
  timeout: 180_000,
  testDir: './tests',
  testMatch: 'cortes.spec.mjs',
  use: {
    baseURL: 'http://127.0.0.1:3000',
    serviceWorkers: 'block',
    launchOptions:
      process.platform === 'darwin' ? { args: ['--single-process', '--in-process-gpu'] } : {},
  },
  webServer: {
    command: 'pnpm run preview',
    url: 'http://127.0.0.1:3000',
  },
})
