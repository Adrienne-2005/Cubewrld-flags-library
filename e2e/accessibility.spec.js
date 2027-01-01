import { test, expect } from '@playwright/test';

test.describe('CubeWrld accessibility', () => {
  test('supports keyboard interaction with the menu', async ({ page }) => {
    await page.goto('/');
    const menu = page.getByRole('button', {
      name: /open menu/i
    });

    await menu.focus();
    await page.keyboard.press('Enter');
    await expect(menu).toHaveAttribute('aria-expanded', 'true');
    await expect(page.getByRole('button', { name: /close menu/i })).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(menu).toHaveAttribute('aria-expanded', 'false');
    await expect(menu).toBeFocused();
  });

  test('provides accessible flag images', async ({ page }) => {
    await page.goto('/');
    const images = page.getByRole('article').locator('img');

    for (const image of await images.all()) {
      await expect(image).toHaveAttribute('alt', /^Flag of .+/);
    }
  });

  test('supports keyboard input in search', async ({ page }) => {
    await page.goto('/');
    await page.setViewportSize({ width: 390, height: 844 });
    const search = page.getByRole('searchbox');

    await search.focus();
    await page.keyboard.type('Philippines');
    await expect(page.getByRole('article')).toHaveCount(1);
    await expect(page.getByRole('heading', { name: 'Philippines' })).toBeVisible();
  });

  test('keeps keyboard focus inside the drawer', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: /open menu/i }).click();
    const drawer = page.locator('#menu-drawer');
    const closeButton = page.getByRole('button', { name: /close menu/i });

    await expect(closeButton).toBeFocused();
    await page.keyboard.press('Shift+Tab');
    await expect(closeButton).not.toBeFocused();
    await expect(drawer.locator(':focus')).toHaveCount(1);
    await page.keyboard.press('Tab');
    await expect(closeButton).toBeFocused();
  });
});