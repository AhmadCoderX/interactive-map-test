/**
 * Playwright component test for SelectionSummary component
 */

import { test, expect } from '@playwright/experimental-ct-react';
import { SelectionSummary } from './SelectionSummary';
import type { SelectedSeat } from '../../types/venue';

const createMockSelectedSeat = (id: string, priceTier: number = 1): SelectedSeat => ({
  seat: {
    id,
    col: 1,
    x: 50,
    y: 40,
    priceTier,
    status: 'available',
  },
  section: {
    id: 'A',
    label: 'Section A',
    transform: { x: 0, y: 0, scale: 1 },
    rows: [],
  },
  row: {
    index: 1,
    seats: [],
  },
  selectedAt: Date.now(),
});

test('SelectionSummary shows empty state', async ({ mount }) => {
  const component = await mount(
    <SelectionSummary selectedSeats={[]} onRemoveSeat={() => {}} />,
  );

  await expect(component.locator('.selection-summary__empty')).toBeVisible();
  await expect(component.locator('.selection-summary__empty')).toHaveText(
    'No seats selected',
  );
});

test('SelectionSummary displays selected seats', async ({ mount }) => {
  const selectedSeats = [
    createMockSelectedSeat('A-1-01', 1),
    createMockSelectedSeat('A-1-02', 2),
  ];

  const component = await mount(
    <SelectionSummary selectedSeats={selectedSeats} onRemoveSeat={() => {}} />,
  );

  await expect(component.locator('.selection-summary__list')).toBeVisible();
  const items = component.locator('.selection-summary__item');
  await expect(items).toHaveCount(2);
});

test('SelectionSummary calculates subtotal correctly', async ({ mount }) => {
  const selectedSeats = [
    createMockSelectedSeat('A-1-01', 1), // $50
    createMockSelectedSeat('A-1-02', 2), // $75
  ];

  const component = await mount(
    <SelectionSummary selectedSeats={selectedSeats} onRemoveSeat={() => {}} />,
  );

  await expect(component.locator('.selection-summary__subtotal-value')).toHaveText(
    '$125',
  );
});

test('SelectionSummary shows selection limit when max reached', async ({ mount }) => {
  const selectedSeats = Array.from({ length: 8 }, (_, i) =>
    createMockSelectedSeat(`A-1-${String(i + 1).padStart(2, '0')}`),
  );

  const component = await mount(
    <SelectionSummary selectedSeats={selectedSeats} onRemoveSeat={() => {}} />,
  );

  await expect(component.locator('.selection-summary__limit')).toBeVisible();
  await expect(component.locator('.selection-summary__limit')).toHaveText(
    /Maximum 8 seats selected/,
  );
});

test('SelectionSummary calls onRemoveSeat when remove button clicked', async ({
  mount,
}) => {
  const selectedSeats = [createMockSelectedSeat('A-1-01')];
  let removedSeatId: string | null = null;

  const component = await mount(
    <SelectionSummary
      selectedSeats={selectedSeats}
      onRemoveSeat={(id) => {
        removedSeatId = id;
      }}
    />,
  );

  await component.locator('.selection-summary__remove').click();
  expect(removedSeatId).toBe('A-1-01');
});

