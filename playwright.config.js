import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  workers: process.env.CI ? 2 : undefined,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: 'http://127.0.0.1:4173',
    trace: 'retain-on-failure',
  },
  projects: [
    ...['light', 'dark'].flatMap(colorScheme => [
      { name: `desktop-${colorScheme}`, use: { ...devices['Desktop Chrome'], colorScheme } },
      { name: `tablet-${colorScheme}`, use: { ...devices['Desktop Chrome'], viewport: { width: 768, height: 1024 }, colorScheme } },
      { name: `mobile-${colorScheme}`, use: { ...devices['Pixel 5'], viewport: { width: 320, height: 740 }, colorScheme } }
    ])
  ],
  webServer: {
    command: 'npm run preview -- --host 127.0.0.1 --port 4173 --strictPort',
    url: 'http://127.0.0.1:4173',
    reuseExistingServer: !process.env.CI
  }
})
