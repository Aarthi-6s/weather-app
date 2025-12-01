// tests/weather.spec.ts
import { test, expect } from '@playwright/test';

test('Weather page should load map and weather panel', async ({ page }) => {
  await page.goto('http://localhost:4200/weather');

  // Map should be visible
  const map = page.locator('#map');
  await expect(map).toBeVisible();

  // Weather panel container should exist
  const panel = page.locator('.panel-container');
  await expect(panel).toBeVisible();
});

test('Can open favorites page from menu', async ({ page }) => {
  await page.goto('http://localhost:4200');

  // Open drawer menu
  await page.click('button:has-text("Menu")');

  // Click Favorites
  await page.getByTestId('menu-favorites').click();


  await expect(page).toHaveURL(/.*favorites/);
  await expect(page.locator('h2')).toHaveText('Favorites');
});
