/**
 * E2E tests for keyboard navigation
 */

import { test, expect } from '@playwright/test';

test.describe('Keyboard Navigation', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForSelector('.seating-map');
  });

  test('should navigate seats with arrow keys', async ({ page }) => {
    // Focus on the map
    await page.locator('.seating-map').focus();

    // Press arrow right to move to next seat
    await page.keyboard.press('ArrowRight');

    // Check that a seat is focused (has focused class or focus outline)
    const focusedSeat = page.locator('circle.seat--focused, circle:focus-visible');
    await expect(focusedSeat.first()).toBeVisible();
  });

  test('should select seat with Enter key', async ({ page }) => {
    // Focus on the map
    await page.locator('.seating-map').focus();

    // Navigate to a seat
    await page.keyboard.press('ArrowRight');

    // Select with Enter
    await page.keyboard.press('Enter');

    // Check that seat is selected
    await expect(page.locator('.selection-summary__item')).toHaveCount(1);
  });

  test('should select seat with Space key', async ({ page }) => {
    // Focus on the map
    await page.locator('.seating-map').focus();

    // Navigate to a seat
    await page.keyboard.press('ArrowRight');

    // Select with Space
    await page.keyboard.press('Space');

    // Check that seat is selected
    await expect(page.locator('.selection-summary__item')).toHaveCount(1);
  });

  test('should navigate with Tab key', async ({ page }) => {
    // Tab through interactive elements
    await page.keyboard.press('Tab');

    // Check that focus moved to an interactive element
    const focusedElement = page.locator(':focus');
    await expect(focusedElement).toBeVisible();
  });
});

