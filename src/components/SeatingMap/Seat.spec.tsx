/**
 * Playwright component test for Seat component
 */

import { test, expect } from '@playwright/experimental-ct-react';
import { Seat } from './Seat';
import type { Seat as SeatType, Section, Row } from '../../types/venue';

const mockSeat: SeatType = {
  id: 'A-1-01',
  col: 1,
  x: 50,
  y: 40,
  priceTier: 1,
  status: 'available',
};

const mockSection: Section = {
  id: 'A',
  label: 'Section A',
  transform: { x: 0, y: 0, scale: 1 },
  rows: [],
};

const mockRow: Row = {
  index: 1,
  seats: [],
};

test('Seat renders correctly', async ({ mount }) => {
  const component = await mount(
    <svg width="200" height="200">
      <Seat
        seat={mockSeat}
        section={mockSection}
        row={mockRow}
        isSelected={false}
        isFocused={false}
        onClick={() => {}}
        onFocus={() => {}}
        onKeyDown={() => {}}
      />
    </svg>,
  );

  const circle = component.locator('circle');
  await expect(circle).toBeVisible();
  await expect(circle).toHaveAttribute('cx', '50');
  await expect(circle).toHaveAttribute('cy', '40');
});

test('Seat has correct aria-label', async ({ mount }) => {
  const component = await mount(
    <svg width="200" height="200">
      <Seat
        seat={mockSeat}
        section={mockSection}
        row={mockRow}
        isSelected={false}
        isFocused={false}
        onClick={() => {}}
        onFocus={() => {}}
        onKeyDown={() => {}}
      />
    </svg>,
  );

  const circle = component.locator('circle');
  await expect(circle).toHaveAttribute('aria-label', /Section A - Row 1 - Seat A-1-01/);
});

test('Seat is clickable when available', async ({ mount }) => {
  let clicked = false;
  const component = await mount(
    <svg width="200" height="200">
      <Seat
        seat={mockSeat}
        section={mockSection}
        row={mockRow}
        isSelected={false}
        isFocused={false}
        onClick={() => {
          clicked = true;
        }}
        onFocus={() => {}}
        onKeyDown={() => {}}
      />
    </svg>,
  );

  await component.locator('circle').click();
  expect(clicked).toBe(true);
});

test('Seat shows selected state', async ({ mount }) => {
  const component = await mount(
    <svg width="200" height="200">
      <Seat
        seat={mockSeat}
        section={mockSection}
        row={mockRow}
        isSelected={true}
        isFocused={false}
        onClick={() => {}}
        onFocus={() => {}}
        onKeyDown={() => {}}
      />
    </svg>,
  );

  const circle = component.locator('circle');
  await expect(circle).toHaveClass(/seat--selected/);
});

test('Seat shows focused state', async ({ mount }) => {
  const component = await mount(
    <svg width="200" height="200">
      <Seat
        seat={mockSeat}
        section={mockSection}
        row={mockRow}
        isSelected={false}
        isFocused={true}
        onClick={() => {}}
        onFocus={() => {}}
        onKeyDown={() => {}}
      />
    </svg>,
  );

  const circle = component.locator('circle');
  await expect(circle).toHaveClass(/seat--focused/);
});

test('Seat is not clickable when reserved', async ({ mount }) => {
  const reservedSeat = { ...mockSeat, status: 'reserved' as const };
  let clicked = false;

  const component = await mount(
    <svg width="200" height="200">
      <Seat
        seat={reservedSeat}
        section={mockSection}
        row={mockRow}
        isSelected={false}
        isFocused={false}
        onClick={() => {
          clicked = true;
        }}
        onFocus={() => {}}
        onKeyDown={() => {}}
      />
    </svg>,
  );

  // Use force: true to click even if disabled, but verify the handler wasn't called
  await component.locator('circle').click({ force: true });
  expect(clicked).toBe(false);
});

