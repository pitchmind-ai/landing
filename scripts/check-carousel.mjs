// run as a playwright callback against `make preview-check`.
async function checkCarousel(page, baseUrl = 'http://127.0.0.1:4191') {
  const results = []
  await page.goto(baseUrl)
  const gallery = page.getByRole('region', { name: 'Deeper than data. screenshots', exact: true })
  const image = gallery.getByRole('img')

  await page.clock.install()
  const original = await image.getAttribute('src')
  await page.clock.fastForward(12000)
  if (await image.getAttribute('src') !== original) throw new Error('screenshots advance without user input')
  results.push('screenshots remain still while being read')

  await gallery.getByRole('button', { name: 'Next', exact: true }).click()
  if (await image.getAttribute('src') !== '/screenshots/image2.png') throw new Error('next does not select the second screenshot')
  results.push('next selects the following screenshot')

  await gallery.getByRole('button', { name: 'Previous', exact: true }).click()
  await gallery.getByRole('button', { name: 'Previous', exact: true }).click()
  if (await image.getAttribute('src') !== '/screenshots/implicit intelligence 2.png') throw new Error('previous does not wrap to the last screenshot')
  results.push('previous wraps to the last screenshot')

  const second = gallery.getByRole('button', { name: 'Show screenshot 2 of 4', exact: true })
  await second.focus()
  await second.press('Enter')
  if (await second.getAttribute('aria-pressed') !== 'true'
      || await image.getAttribute('src') !== '/screenshots/image2.png') throw new Error('keyboard selection does not update the selected screenshot')
  results.push('screenshot selection works with the keyboard')

  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.clock.fastForward(12000)
  if (await image.getAttribute('src') !== '/screenshots/image2.png') throw new Error('screenshot moves with reduced motion enabled')
  results.push('reduced motion leaves the chosen screenshot still')

  await page.setViewportSize({ width: 375, height: 812 })
  const fits = await gallery.evaluate(element => {
    const bounds = element.getBoundingClientRect()
    return bounds.left >= 0 && bounds.right <= window.innerWidth
  })
  if (!fits) throw new Error('screenshot gallery overflows the mobile viewport')
  const undersized = await gallery.getByRole('button').evaluateAll(buttons => buttons.some(button => {
    const bounds = button.getBoundingClientRect()
    return bounds.width < 24 || bounds.height < 24
  }))
  if (undersized) throw new Error('screenshot controls are smaller than 24 pixels')
  const frame = await gallery.locator('.rotating-img-container').boundingBox()
  if (!frame || frame.height > frame.width) throw new Error('screenshot frame stays taller than the mobile viewport width')
  results.push('gallery and controls fit the mobile viewport')
  await page.clock.resume()
  return results
}
