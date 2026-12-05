import { expect, test, type Page } from '@playwright/test'

const accounts = {
  scada: {
    email: 'admin@sswh.io',
    dashboard: '/scada/dashboard',
  },
  facilities: {
    email: 'lead@sswh.io',
    dashboard: '/facilities/dashboard',
  },
  tenant: {
    email: 'resident@sswh.io',
    dashboard: '/tenant/dashboard',
  },
}

const scadaRoutes = [
  ['/dashboard', '/scada/dashboard'],
  ['/scada', '/scada/dashboard'],
  ['/scada/dashboard', '/scada/dashboard'],
  ['/live-operations', '/live-operations'],
  ['/process-flow', '/process-flow'],
  ['/monitoring', '/monitoring'],
  ['/water-quality', '/water-quality'],
  ['/consumption', '/consumption'],
  ['/collection', '/collection'],
  ['/wastewater', '/wastewater'],
  ['/tanks', '/tanks'],
  ['/devices', '/devices'],
  ['/leak-detection', '/leak-detection'],
  ['/drinking-water', '/drinking-water'],
  ['/ai-insights', '/ai-insights'],
  ['/alerts', '/alerts'],
  ['/reports', '/reports'],
  ['/recharge', '/recharge'],
  ['/users', '/users'],
  ['/settings', '/settings'],
  ['/storage', '/tanks'],
  ['/sensors', '/monitoring'],
  ['/wastewater-reuse', '/wastewater'],
  ['/analytics', '/consumption'],
  ['/predictive-modeling', '/ai-insights'],
  ['/compliance', '/reports'],
  ['/utility-ledger', '/recharge'],
  ['/admin/access-control', '/users'],
  ['/admin/calibration', '/settings'],
  ['/admin/devices', '/devices'],
  ['/admin/settings', '/settings'],
  ['/admin/audit-log', '/reports'],
  ['/app', '/scada/dashboard'],
  ['/unmatched-route', '/scada/dashboard'],
] as const

const roleDashboardRoutes = [
  {
    role: 'facilities' as const,
    routes: [
      ['/facilities', '/facilities/dashboard'],
      ['/facilities/dashboard', '/facilities/dashboard'],
    ],
  },
  {
    role: 'tenant' as const,
    routes: [
      ['/tenant', '/tenant/dashboard'],
      ['/tenant/dashboard', '/tenant/dashboard'],
    ],
  },
] as const

async function signInAs(page: Page, email: string, dashboard: string) {
  await page.goto('/login')
  await page.getByLabel('Work or Residential Email').fill(email)
  await page.getByRole('textbox', { name: 'Password' }).fill('password123')
  await page.getByRole('button', { name: 'Sign In' }).click()
  await expect(page).toHaveURL(new RegExp(`${dashboard.replaceAll('/', '\\/')}$`))
}

async function visitRoutes(page: Page, routes: readonly (readonly [string, string])[]) {
  const pageErrors: Error[] = []
  page.on('pageerror', (error) => pageErrors.push(error))

  for (const [path, expectedPath] of routes) {
    await page.goto(path)
    await expect(page).toHaveURL(
      new RegExp(`${expectedPath.replaceAll('/', '\\/')}$`),
    )
    await expect(page.locator('#root')).not.toBeEmpty()
  }

  expect(pageErrors).toEqual([])
}

test('public landing and authentication routes render', async ({ page }) => {
  for (const path of [
    '/',
    '/login',
    '/register',
    '/forgot-password',
    '/reset-password',
  ]) {
    await page.goto(path)
    await expect(page.locator('#root')).not.toBeEmpty()
  }
})

test('SCADA account can visit its dashboard and every operational route', async ({
  page,
}) => {
  test.setTimeout(60_000)
  await signInAs(page, accounts.scada.email, accounts.scada.dashboard)
  await visitRoutes(page, scadaRoutes)
})

for (const { role, routes } of roleDashboardRoutes) {
  test(`${role} account can visit its dashboard routes`, async ({ page }) => {
    await signInAs(page, accounts[role].email, accounts[role].dashboard)
    await visitRoutes(page, routes)
  })
}
