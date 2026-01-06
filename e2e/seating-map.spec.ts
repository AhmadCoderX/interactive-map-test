/**
 * E2E tests for seating map functionality
 */

import { test, expect } from '@playwright/test';

test.describe('Seating Map', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should load and display venue data', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Metropolis Arena');
    await expect(page.locator('.seating-map')).toBeVisible();
  });

  test('should select seats via mouse click', async ({ page }) => {
    // Wait for map to load
    await page.waitForSelector('.seating-map');

    // Click on an available seat
    const seat = page.locator('circle[aria-label*="A-1-01"]').first();
    await seat.click();

    // Check that seat is selected
    await expect(page.locator('.selection-summary__item')).toHaveCount(1);
  });

  test('should select up to 8 seats', async ({ page }) => {
    await page.waitForSelector('.seating-map');

    // Select 8 seats
    const availableSeats = page.locator('circle[aria-label*="available"]');
    const count = await availableSeats.count();

    for (let i = 0; i < Math.min(8, count); i++) {
      await availableSeats.nth(i).click();
    }

    // Check that 8 seats are selected
    await expect(page.locator('.selection-summary__item')).toHaveCount(
      Math.min(8, count),
    );

    // Check that limit message appears if 8 seats selected
    if (count >= 8) {
      await expect(page.locator('.selection-summary__limit')).toBeVisible();
    }
  });

  test('should display seat details on click', async ({ page }) => {
    await page.waitForSelector('.seating-map');

    const seat = page.locator('circle[aria-label*="A-1-01"]').first();
    await seat.click();

    // Check that seat details are displayed
    await expect(page.locator('.seat-details')).toBeVisible();
    await expect(page.locator('.seat-details__item')).toHaveCount(7); // 7 detail items
  });

  test('should remove selected seat', async ({ page }) => {
    await page.waitForSelector('.seating-map');

    // Select a seat
    const seat = page.locator('circle[aria-label*="A-1-01"]').first();
    await seat.click();

    // Verify it's selected
    await expect(page.locator('.selection-summary__item')).toHaveCount(1);

    // Remove it
    await page.locator('.selection-summary__remove').click();

    // Verify it's removed
    await expect(page.locator('.selection-summary__empty')).toBeVisible();
  });

  test('should calculate subtotal correctly', async ({ page }) => {
    await page.waitForSelector('.seating-map');

    // Select seats with different price tiers
    const seats = [
      page.locator('circle[aria-label*="A-1-01"]').first(), // Tier 1 = $50
      page.locator('circle[aria-label*="B-1-01"]').first(), // Tier 2 = $75
    ];

    for (const seat of seats) {
      await seat.click();
    }

    // Check subtotal (should be $125)
    await expect(page.locator('.selection-summary__subtotal-value')).toContainText(
      '$125',
    );
  });
});

