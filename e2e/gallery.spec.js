import { test, expect } from '@playwright/test';

test.describe('CubeWrld gallery', () => {
  test('loads the flag gallery', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/cubewrld/i);
    await expect(page.getByRole('searchbox')).toBeVisible();
    await expect(page.getByRole('article').first()).toBeVisible();
  });

  test('searches for a country', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('searchbox').fill('Philippines');
    await expect(page.getByRole('article')).toHaveCount(1);
    await expect(page.getByRole('heading', { name: 'Philippines' })).toBeVisible();
  });

  test('changes the flag ratio', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('searchbox').fill('Philippines');
    await page.getByRole('button', {name: 'Square', exact: true}).click();
    await expect(page.getByRole('img', { name: 'Flag of Philippines' })).toHaveAttribute('width', '600');
  });
});