import { Before, After } from '@cucumber/cucumber';

Before(async function () {
  await this.init();
});

After(async function () {
  if (this.browser) {
    await this.browser.close();
  }
});
