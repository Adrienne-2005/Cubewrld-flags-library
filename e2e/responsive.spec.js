import { test, expect } from '@playwright/test';

const viewports = [
  { width: 320, columns: 2 },
  { width: 768, columns: 3 },
  { width: 1024, columns: 4 },
  { width: 1280, columns: 5 },
  { width: 1536, columns: 6 }
];

for (const { width, columns } of viewports) {
  test(`displays ${columns} columns at ${width}px`, async ({ page }) => {
    await page.setViewportSize({width,height: 900});
    await page.goto('/');
    await expect(page.getByRole('article')).toHaveCount(columns * 5);

    const grid = page.getByRole('article').first().locator('..');
    const actualColumns = await grid.evaluate(element =>
      getComputedStyle(element).gridTemplateColumns.split(' ').length
    );

    expect(actualColumns).toBe(columns);
    const hasOverflow = await page.evaluate(() =>
      document.documentElement.scrollWidth > window.innerWidth
    );

    expect(hasOverflow).toBe(false);
  });
}