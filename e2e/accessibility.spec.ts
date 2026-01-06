/**
 * E2E tests for accessibility
 */

import { test, expect } from '@playwright/test';

test.describe('Accessibility', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForSelector('.seating-map');
  });

  test('should have aria-labels on seats', async ({ page }) => {
    const seats = page.locator('circle[role="button"]');
    const count = await seats.count();

    for (let i = 0; i < Math.min(5, count); i++) {
      const seat = seats.nth(i);
      await expect(seat).toHaveAttribute('aria-label');
    }
  });

  test('should have role="button" on interactive seats', async ({ page }) => {
    const seats = page.locator('circle[role="button"]');
    await expect(seats.first()).toBeVisible();
  });

  test('should have focus indicators', async ({ page }) => {
    // Focus on a seat
    await page.locator('.seating-map').focus();
    await page.keyboard.press('ArrowRight');

    // Check for focus outline
    const focusedSeat = page.locator('circle:focus-visible, circle.seat--focused');
    await expect(focusedSeat.first()).toBeVisible();
  });

  test('should be keyboard navigable', async ({ page }) => {
    // Focus on map
    await page.locator('.seating-map').focus();

    // Navigate with arrow keys
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('ArrowLeft');
    await page.keyboard.press('ArrowUp');

    // Should have moved focus
    const focusedSeat = page.locator('circle:focus-visible, circle.seat--focused');
    await expect(focusedSeat.first()).toBeVisible();
  });

  test('should have proper tab order', async ({ page }) => {
    // Tab through elements
    await page.keyboard.press('Tab');

    // Check that focus moved
    const focusedElement = page.locator(':focus');
    await expect(focusedElement).toBeVisible();
  });
});

