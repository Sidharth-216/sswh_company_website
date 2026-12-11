import { expect, test, type Page } from '@playwright/test'

interface ScrollMeasurement {
  duration: number
  initialY: number
  finalY: number
}

async function observeNextScrollSettle(page: Page): Promise<void> {
  await page.evaluate(() => {
    const root = document.documentElement
    const state = {
      initialY: window.scrollY,
      lastY: window.scrollY,
      startedAt: null as number | null,
      lastMovementAt: 0,
      finalY: window.scrollY,
    }

    delete root.dataset.scrollSettle
    const handleScroll = () => {
      const now = performance.now()
      const currentY = window.scrollY
      if (Math.abs(currentY - state.lastY) > 0.5) {
        state.startedAt ??= now
        state.lastMovementAt = now
        state.finalY = currentY
      }
      state.lastY = currentY
    }
    window.addEventListener('scroll', handleScroll, { passive: true })

    const finishWhenSettled = () => {
      if (
        state.startedAt !== null &&
        performance.now() - state.lastMovementAt >= 100
      ) {
        root.dataset.scrollSettle = JSON.stringify({
          duration: performance.now() - state.startedAt,
          initialY: state.initialY,
          finalY: state.finalY,
        })
        window.removeEventListener('scroll', handleScroll)
        return
      }
      requestAnimationFrame(finishWhenSettled)
    }
    requestAnimationFrame(finishWhenSettled)
  })
}

async function getScrollSettleMeasurement(
  page: Page,
): Promise<ScrollMeasurement> {
  await expect
    .poll(
      () =>
        page.evaluate(() =>
          document.documentElement.dataset.scrollSettle ?? null,
        ),
      { timeout: 5000 },
    )
    .not.toBeNull()
  return page.evaluate(
    () =>
      JSON.parse(
        document.documentElement.dataset.scrollSettle!,
      ) as ScrollMeasurement,
  )
}

test('deep links land on the requested journey panels', async ({ page }) => {
  test.setTimeout(60_000)
  for (const [anchor, index] of [
    ['stage-1', '1'],
    ['stage-5', '5'],
    ['iot', '11'],
  ]) {
    await page.goto(`/#${anchor}`)
    await expect(page.getByTestId('journey-viewport')).toHaveAttribute(
      'data-active-stage',
      index,
      { timeout: 15_000 },
    )
    await expect(page.getByTestId('scene-canvas')).toHaveAttribute(
      'data-focus',
      ['building', 'sources', 'raw-tank', 'filters', 'pumping', 'distribution', 'household', 'wastewater', 'treatment', 'reuse', 'building', 'iot'][Number(index)],
    )
    await expect(page.getByTestId('stage-panel')).toHaveAttribute(
      'data-stage',
      anchor,
    )
    const dashboard = page.getByTestId('iot-sensor-dashboard')
    if (index === '11') {
      await expect(dashboard).toBeVisible()
      await expect(dashboard.getByText('150 ppm')).toBeVisible()
      await expect(dashboard.getByRole('link', { name: /scada portal/i })).toHaveAttribute(
        'href',
        'https://sswh-dashboard.vercel.app/',
      )
    } else {
      await expect(dashboard).toHaveCount(0)
    }
  }
})

test('static fallback keeps the story navigable without WebGL', async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(HTMLCanvasElement.prototype, 'getContext', {
      value: () => null,
    })
  })
  await page.goto('/')

  await expect(page.getByTestId('scene-static-fallback')).toBeVisible()
  await page.locator('#hero-explore-system-btn').click()
  await expect(page.getByTestId('stage-panel')).toHaveAttribute(
    'data-stage',
    'stage-1',
  )
})

test('opening uses the existing logo, landscape backdrop, and centered actions', async ({
  page,
}) => {
  await page.goto('/#home')

  const hero = page.locator('.landing-hero--standalone')
  await expect(hero).toBeVisible({ timeout: 15_000 })
  await expect(hero.locator('.landing-hero__backdrop')).toHaveCSS(
    'background-image',
    /sswh-light-hero/,
  )
  await expect(hero.locator('.landing-hero__logo')).toBeVisible()

  const actions = await hero.locator('.landing-hero__actions').boundingBox()
  expect(actions).not.toBeNull()
  if (!actions) throw new Error('Hero actions did not render')
  const viewportWidth = await page.evaluate(() => window.innerWidth)
  expect(actions.x + actions.width / 2).toBeCloseTo(viewportWidth / 2, 0)

  await page.evaluate(() => {
    const system = document.getElementById('system')
    if (system) {
      const top = system.getBoundingClientRect().top + window.scrollY
      window.scrollTo(0, top)
    }
  })
  const introBackdrop = page.locator('.sswh-journey__intro-backdrop')
  const journeyViewport = page.getByTestId('journey-viewport')
  const getIntroOpacity = () =>
    introBackdrop.evaluate((element) =>
      Number.parseFloat(getComputedStyle(element).opacity),
    )
  await expect(introBackdrop).toHaveCSS('background-image', /sswh-light-hero/)
  expect(await getIntroOpacity()).toBeGreaterThan(0.99)

  await page.evaluate(() => window.scrollBy(0, window.innerHeight * 0.4))
  await expect(journeyViewport).toHaveAttribute('data-active-stage', '1')
  await expect.poll(getIntroOpacity).toBeLessThan(0.99)
  const partiallyRevealedOpacity = await getIntroOpacity()
  expect(partiallyRevealedOpacity).toBeGreaterThan(0)

  await page.evaluate(() => window.scrollBy(0, window.innerHeight * 0.4))
  await expect(journeyViewport).toHaveAttribute('data-active-stage', '1')
  await expect
    .poll(getIntroOpacity, { timeout: 5000 })
    .toBeLessThan(partiallyRevealedOpacity)
})

test('scrolling during journey loading preserves the first focused stage', async ({
  page,
}) => {
  let releaseJourneyImport: (() => void) | undefined
  const journeyImportGate = new Promise<void>((resolve) => {
    releaseJourneyImport = resolve
  })
  await page.route('**/src/experience/LandingJourney.tsx**', async (route) => {
    await journeyImportGate
    await route.continue()
  })

  await page.goto('/#home', { waitUntil: 'domcontentloaded' })
  await expect(page.getByRole('img', { name: 'SSWH company logo' })).toBeVisible()
  await expect
    .poll(() => Boolean(releaseJourneyImport))
    .toBe(true)
  await page.evaluate(() => {
    const poster = document.querySelector('[aria-label="SSWH water journey"]')
    const top = poster
      ? poster.getBoundingClientRect().top + window.scrollY
      : window.innerHeight * 2.5
    window.scrollTo(0, top + window.innerHeight * 0.45)
  })
  const scrolledBeforeJourneyLoaded = await page.evaluate(
    () => window.scrollY > 0,
  )
  expect(scrolledBeforeJourneyLoaded).toBe(true)
  releaseJourneyImport?.()

  const journeyViewport = page.locator('.sswh-journey__viewport')
  await expect(journeyViewport).toHaveAttribute(
    'data-active-stage',
    '1',
    { timeout: 15_000 },
  )
  await expect(page.locator('.sswh-scene')).toHaveAttribute(
    'data-focus',
    'sources',
  )
})

test('the first scroll inside the system section focuses the matching building stage', async ({
  page,
}) => {
  await page.goto('/')
  const viewport = page.getByTestId('journey-viewport')
  const scene = page.locator('.sswh-scene')
  await expect(viewport).toHaveAttribute('data-active-stage', '0', {
    timeout: 15_000,
  })

  await page.locator('#system').scrollIntoViewIfNeeded()
  await page.evaluate(() => {
    const system = document.getElementById('system')
    if (system) {
      const top = system.getBoundingClientRect().top + window.scrollY
      window.scrollTo(0, top + window.innerHeight * 0.12)
    }
  })

  await expect(viewport).toHaveAttribute('data-active-stage', '1')
  await expect(scene).toHaveAttribute('data-focus', 'sources')
})

test('stage text animates in and respects reduced-motion preference', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/#stage-5')
  await expect(page.getByTestId('journey-viewport')).toHaveAttribute(
    'data-active-stage',
    '5',
    { timeout: 15_000 },
  )

  const title = page.getByTestId('stage-panel').locator('h2')
  await expect(title).toHaveCSS('animation-name', 'sswhStageTextEnter')

  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(title).toHaveCSS('animation-name', 'none')
})

test('sections below the journey reveal on scroll and stay visible with reduced motion', async ({
  page,
}) => {
  const howItWorks = page.locator('#how-it-works')
  await page.goto('/')
  await howItWorks.scrollIntoViewIfNeeded()
  await expect(howItWorks).toHaveAttribute('data-scroll-revealed', 'true')

  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.reload()
  await expect(page.locator('#how-it-works')).toHaveAttribute(
    'data-scroll-revealed',
    'true',
  )
  await expect(page.locator('#how-it-works')).toHaveCSS('opacity', '1')
})

test('mobile journey panels leave the scene focus visible above them', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/#stage-3')

  const scene = await page.locator('.sswh-scene').boundingBox()
  const panel = await page.getByTestId('stage-panel').boundingBox()
  expect(scene).not.toBeNull()
  expect(panel).not.toBeNull()
  if (!scene || !panel) throw new Error('Journey scene or stage panel did not render')

  expect(panel.y).toBeGreaterThan(844 * 0.5)
  expect(panel.y).toBeGreaterThanOrEqual(scene.y + scene.height - 1)
})

test('landing page uses Newsreader + Plus Jakarta Sans typography, rounded navbar, interactive team carousel, and updated contact email', async ({
  page,
}) => {
  test.setTimeout(90_000)
  const consoleErrors: string[] = []
  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      const text = msg.text()
      if (!text.includes('ERR_INTERNET_DISCONNECTED')) {
        consoleErrors.push(text)
      }
    }
  })
  page.on('pageerror', (err) => consoleErrors.push(err.message))

  for (const viewport of [
    { width: 320, height: 640 },
    { width: 375, height: 812 },
    { width: 768, height: 1024 },
    { width: 1440, height: 900 },
  ]) {
    await page.setViewportSize(viewport)
    await page.goto('/#home')
    await expect(page.getByTestId('journey-viewport')).toHaveAttribute(
      'data-active-stage',
      '0',
      { timeout: 15_000 },
    )

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    )
    expect(overflow, `Horizontal overflow at ${viewport.width}px`).toBe(false)

    const navLogin = page.locator('.sswh-nav__actions a.sswh-nav__login')
    await expect(navLogin).toBeVisible()
    await expect(navLogin).toHaveAttribute(
      'href',
      'https://sswh-dashboard.vercel.app/',
    )
  }

  await page.setViewportSize({ width: 1440, height: 900 })
  await page.locator('.sswh-nav__links').getByRole('button', { name: 'Team' }).click()
  await expect
    .poll(() =>
      page.evaluate(() => {
        const mentors = document.getElementById('mentors')
        if (!mentors) return false
        const top = mentors.getBoundingClientRect().top
        return top >= -10 && top <= window.innerHeight * 0.35
      }),
    )
    .toBe(true)
  const titleFont = await page
    .locator('.landing-hero__title')
    .evaluate((el) => getComputedStyle(el).fontFamily)
  expect(titleFont).toMatch(/Newsreader/i)

  const navFont = await page
    .locator('.sswh-nav__links button')
    .first()
    .evaluate((el) => getComputedStyle(el).fontFamily)
  expect(navFont).toMatch(/Plus Jakarta Sans/i)

  const navRadius = await page
    .locator('.sswh-nav__bar')
    .evaluate((el) => Number.parseFloat(getComputedStyle(el).borderTopLeftRadius))
  expect(navRadius).toBeGreaterThanOrEqual(16)

  // Scroll through sections so all sections, images, and cards are in view
  for (const selector of [
    '#home',
    '#water-problem',
    '#about-sswh',
    '#system',
    '#how-it-works',
    '#features',
    '#impact',
    '#mentors',
    '#team',
    '#cta',
    '#contact',
  ]) {
    await page.locator(selector).scrollIntoViewIfNeeded()
    await expect(page.locator(selector)).toBeVisible()
  }

  const brokenImages = await page.evaluate(() =>
    Array.from(document.querySelectorAll('img'))
      .filter((img) => !img.complete || img.naturalWidth === 0)
      .map((img) => img.alt || img.src),
  )
  expect(brokenImages).toEqual([])

  await expect(page.locator('a[href="mailto:contact@sswh.io"]')).toHaveCount(0)
  await expect(page.locator('a[href="mailto:sswh.pvt.ltd@gmail.com"]')).toHaveCount(2)
  await expect(page.locator('#cta').getByRole('link', { name: /scada portal/i })).toHaveAttribute(
    'href',
    'https://sswh-dashboard.vercel.app/',
  )

  const visibleText = await page.evaluate(() => document.body.innerText)
  expect(visibleText).not.toMatch(/\b(DEMO|PROTOTYPE|SYSTEM SIMULATION|DEVELOPMENT DEMO|SCROLL TO FOLLOW THE WATER)\b/i)
  expect(consoleErrors).toEqual([])
})

test('team carousel pauses on hover with cursor drag and mobile drawer redirects to 3D section', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/#home')
  await expect(page.getByTestId('journey-viewport')).toHaveAttribute('data-active-stage', '0', {
    timeout: 15_000,
  })

  const teamCarousel = page.getByTestId('team-carousel')
  const teamTrack = page.getByTestId('team-marquee-track')
  await page.evaluate(() => {
    document
      .querySelector('[data-testid="team-carousel"]')
      ?.scrollIntoView({ block: 'center', behavior: 'instant' })
  })
  const carouselBox = await teamCarousel.boundingBox()
  if (!carouselBox) throw new Error('Team carousel did not render')
  await page.mouse.move(carouselBox.x + carouselBox.width / 2, carouselBox.y + carouselBox.height / 2)
  await expect(teamCarousel).toHaveAttribute('data-paused', 'true')
  const transformPaused = await teamTrack.evaluate((el) => el.style.transform)
  await page.mouse.down()
  await page.mouse.move(carouselBox.x + carouselBox.width / 2 - 120, carouselBox.y + carouselBox.height / 2, {
    steps: 5,
  })
  await page.mouse.up()
  const transformDragged = await teamTrack.evaluate((el) => el.style.transform)
  expect(transformDragged).not.toBe(transformPaused)

  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto('/#home')
  await expect(page.getByTestId('journey-viewport')).toHaveAttribute('data-active-stage', '0', {
    timeout: 15_000,
  })
  await page.locator('.sswh-nav__mobile-toggle').click()
  const mobileSheet = page.locator('#sswh-mobile-nav')
  await expect(mobileSheet).toBeVisible()
  await expect(mobileSheet.locator('.sswh-nav__stage-list')).toHaveCount(0)
  await mobileSheet.getByRole('button', { name: /explore the 3d system/i }).click()
  await expect(page.getByTestId('journey-viewport')).toHaveAttribute('data-active-stage', '1')
})

test('the scene starts below the fixed navigation on desktop and mobile', async ({
  page,
}) => {
  for (const viewport of [
    { width: 1440, height: 900 },
    { width: 390, height: 844 },
  ]) {
    await page.setViewportSize(viewport)
    await page.goto('/#stage-1')

    const navigation = await page.locator('.sswh-nav__bar').boundingBox()
    const scene = await page.locator('.sswh-scene').boundingBox()
    expect(navigation).not.toBeNull()
    expect(scene).not.toBeNull()
    if (!navigation || !scene) {
      throw new Error('Navigation or scene did not render')
    }

    expect(scene.y).toBeGreaterThanOrEqual(navigation.y + navigation.height - 1)
  }
})

test('stage jumps settle within 1.2 seconds and visit every scene in order', async ({
  page,
}) => {
  test.setTimeout(45_000)
  await page.addInitScript(() => {
    Object.defineProperty(HTMLCanvasElement.prototype, 'getContext', {
      value: () => null,
    })
  })
  await page.goto('/')
  await expect(page.getByTestId('journey-viewport')).toHaveAttribute(
    'data-active-stage',
    '0',
    { timeout: 15_000 },
  )
  await page.locator('#hero-explore-system-btn').click()
  await expect(page.getByTestId('journey-viewport')).toHaveAttribute(
    'data-active-stage',
    '1',
  )

  const stageButtons = page.getByRole('navigation', {
    name: 'Water journey stages',
  })
  for (const [label, expectedStage, shouldMeasure] of [
    ['Stage 02: Reservoirs & Catchment Manifolds', '2', false],
    ['Stage 03: Filtration', '3', false],
    ['Stage 04: Pumping and overhead storage', '4', false],
    ['Stage 05: Purification and distribution', '5', true],
    ['Stage 06: Household use', '6', false],
    ['Stage 07: Wastewater collection', '7', false],
    ['Stage 08: Secondary treatment', '8', false],
    ['Stage 09: Reuse', '9', false],
    ['Stage 11: IoT monitoring', '11', true],
  ]) {
    await observeNextScrollSettle(page)
    await stageButtons.getByRole('button', { name: label }).click()
    await expect(page.getByTestId('journey-viewport')).toHaveAttribute(
      'data-active-stage',
      expectedStage,
      { timeout: 1200 },
    )
    const measurement = await getScrollSettleMeasurement(page)
    if (shouldMeasure) {
      expect(
        measurement.duration,
        `Scroll did not settle: ${JSON.stringify(measurement)}`,
      ).toBeLessThan(1200)
    }
  }

  await expect(page.getByTestId('journey-viewport')).toHaveAttribute(
    'data-stage-change-count',
    '12',
  )
})
