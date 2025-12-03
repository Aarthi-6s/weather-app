import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from 'playwright/test';

Given('I open the weather page', async function () {
  await this.page.goto('http://localhost:4200/weather');
});

Then('I should see the map', async function () {
  const map = this.page.locator('#map');
  await expect(map).toBeVisible();
});

Then('I should see the weather panel', async function () {
  const panel = this.page.locator('.panel-container');
  await expect(panel).toBeVisible();
});


Given('I open the home page', async function () {
  await this.page.goto('http://localhost:4200');
});

When('I open the menu', async function () {
  await this.page.click('button:has-text("Menu")');
});

When('I click Favorites', async function () {
  await this.page.getByTestId('menu-favorites').click();
});

Then('I should be on the favorites page', async function () {
  await expect(this.page).toHaveURL(/.*favorites/);
});
