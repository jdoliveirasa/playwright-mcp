import { expect, test } from '@playwright/test';

test.describe('image form', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/vanilla-js-web-app-example/');
  });

  test('submits the form and appends a new card to the list', async ({ page }) => {
    const cards = page.locator('#card-list article');
    const initialCount = await cards.count();
    const imageTitle = `Playwright Card ${Date.now()}`;

    await page.getByRole('textbox', { name: 'Image Title' }).fill(imageTitle);
    await page
      .getByRole('textbox', { name: 'Image URL' })
      .fill('https://erickwendel.github.io/vanilla-js-web-app-example/img/ai-alien.jpeg');
    await page.getByRole('button', { name: 'Submit Form' }).click();

    await expect(cards).toHaveCount(initialCount + 1);
    await expect(page.getByRole('heading', { name: imageTitle })).toBeVisible();
  });

  test('shows validation messages when submitting an empty form', async ({ page }) => {
    const cards = page.locator('#card-list article');
    const initialCount = await cards.count();

    await page.getByRole('button', { name: 'Submit Form' }).click();

    await expect(page.getByText('Please type a title for the image.')).toBeVisible();
    await expect(page.getByText('Please type a valid URL')).toBeVisible();
    await expect(cards).toHaveCount(initialCount);
  });

  test('prevents adding a new card when the image URL is invalid', async ({ page }) => {
    const cards = page.locator('#card-list article');
    const initialCount = await cards.count();
    const imageTitle = `Invalid URL Card ${Date.now()}`;

    await page.getByRole('textbox', { name: 'Image Title' }).fill(imageTitle);
    await page.getByRole('textbox', { name: 'Image URL' }).fill('not-a-valid-url');
    await page.getByRole('button', { name: 'Submit Form' }).click();

    await expect(page.getByText('Please type a valid URL')).toBeVisible();
    await expect(cards).toHaveCount(initialCount);
    await expect(page.getByRole('heading', { name: imageTitle })).toHaveCount(0);
  });
});