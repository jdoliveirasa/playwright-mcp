const { test, expect } = require('@playwright/test');

test('loads the sample application', async ({ page }) => {
  await page.goto('/vanilla-js-web-app-example/');

  await expect(page).toHaveTitle('TDD Frontend Example');
  await expect(page.getByPlaceholder('Image Title')).toBeVisible();
  await expect(page.locator('#card-list article')).toHaveCount(3);
  await expect(page.getByText('AI Alien')).toBeVisible();
});