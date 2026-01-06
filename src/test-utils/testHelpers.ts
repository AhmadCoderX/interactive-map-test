/**
 * Reusable test utilities and fixtures
 * DRY Principle: Shared test helpers
 */

import type { Venue, Seat, Section, Row, SeatStatus } from '../types/venue';

/**
 * Create mock venue data for tests
 */
export function createMockVenue(options?: {
  sectionsCount?: number;
  rowsPerSection?: number;
  seatsPerRow?: number;
}): Venue {
  const {
    sectionsCount = 2,
    rowsPerSection = 2,
    seatsPerRow = 5,
  } = options ?? {};

  const sections: Section[] = [];

  for (let s = 0; s < sectionsCount; s++) {
    const sectionId = String.fromCharCode(65 + s); // A, B, C, etc.
    const rows: Row[] = [];

    for (let r = 1; r <= rowsPerSection; r++) {
      const seats: Seat[] = [];

      for (let c = 1; c <= seatsPerRow; c++) {
        seats.push({
          id: `${sectionId}-${r}-${String(c).padStart(2, '0')}`,
          col: c,
          x: 50 + (c - 1) * 30,
          y: 40 + (r - 1) * 30,
          priceTier: Math.floor(Math.random() * 3) + 1,
          status: 'available' as SeatStatus,
        });
      }

      rows.push({
        index: r,
        seats,
      });
    }

    sections.push({
      id: sectionId,
      label: `Section ${sectionId}`,
      transform: {
        x: s * 300,
        y: 0,
        scale: 1,
      },
      rows,
    });
  }

  return {
    venueId: 'test-venue',
    name: 'Test Venue',
    map: {
      width: 1024,
      height: 768,
    },
    sections,
  };
}

/**
 * Create mock seat
 */
export function createMockSeat(
  id: string,
  options?: Partial<Seat>,
): Seat {
  return {
    id,
    col: 1,
    x: 50,
    y: 40,
    priceTier: 1,
    status: 'available',
    ...options,
  };
}

/**
 * Wait for seat to render (helper for async rendering)
 */
export async function waitForSeatToRender(
  seatId: string,
  container?: HTMLElement,
): Promise<HTMLElement> {
  const { findByRole, within } = await import('@testing-library/react');
  if (container) {
    return within(container).findByRole('button', { name: new RegExp(seatId) });
  }
  return findByRole(document.body, 'button', { name: new RegExp(seatId) });
}

