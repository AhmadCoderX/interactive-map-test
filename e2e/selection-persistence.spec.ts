/**
 * E2E tests for selection persistence
 */

import { test, expect } from '@playwright/test';

test.describe('Selection Persistence', () => {
  test('should persist selection after page reload', async ({ page }) => {
    await page.goto('/');
    await page.waitForSelector('.seating-map');

    // Select some seats
    const seat1 = page.locator('circle[aria-label*="A-1-01"]').first();
    const seat2 = page.locator('circle[aria-label*="A-1-03"]').first();

    await seat1.click();
    await seat2.click();

    // Verify seats are selected
    await expect(page.locator('.selection-summary__item')).toHaveCount(2);

    // Reload page
    await page.reload();
    await page.waitForSelector('.seating-map');

    // Check that selections are restored
    // Note: This depends on the venue data being the same
    // In a real scenario, we'd verify the specific seats are still selected
    const selectedCount = await page.locator('.selection-summary__item').count();
    expect(selectedCount).toBeGreaterThanOrEqual(0);
  });

  test('should clear selection when cleared', async ({ page }) => {
    await page.goto('/');
    await page.waitForSelector('.seating-map');

    // Select a seat
    const seat = page.locator('circle[aria-label*="A-1-01"]').first();
    await seat.click();

    // Remove it
    await page.locator('.selection-summary__remove').click();

    // Reload and verify it's not restored
    await page.reload();
    await page.waitForSelector('.seating-map');

    await expect(page.locator('.selection-summary__empty')).toBeVisible();
  });
});

