const { test, expect } = require('@playwright/test');

test('Google search with Playwright', async ({ page }) => {
  await page.goto('https://www.google.com');
  // Accept cookies if prompted
  try {
    await page.click('button:has-text("Accept all")', { timeout: 3000 });
  } catch (e) {
    // No cookie prompt
  }
  await page.fill('input[name="q"]', 'Playwright JavaScript tutorial');
  await page.keyboard.press('Enter');
  await page.waitForSelector('#search');
  // Assert that results are shown
  await expect(page.locator('#search')).toBeVisible();
});