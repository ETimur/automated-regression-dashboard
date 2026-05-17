import { test } from '@playwright/test';

import { BasePage } from '../../src/pages/BasePage';

test.describe('public home page @regression @smoke', () => {
  test('loads the configured base URL', async ({ page }) => {
    const home = new BasePage(page);

    await home.goto('/');
    await home.expectTitleContains(/Example Domain/i);
  });
});
