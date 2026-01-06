/**
 * Reusable seat-related utility functions
 * DRY Principle: Extract common seat operations
 */

import type {
  Venue,
  Seat,
  Section,
  Row,
  SeatStatus,
  SeatWithLocation,
  SelectedSeat,
} from '../types/venue';
import { PRICE_TIER_MAP, SEAT_STATUS_COLORS } from '../constants';

/**
 * Get price from price tier
 */
export function getSeatPrice(priceTier: number): number {
  return PRICE_TIER_MAP[priceTier] ?? 0;
}

/**
 * Calculate subtotal for selected seats
 */
export function calculateSubtotal(seats: SelectedSeat[]): number {
  return seats.reduce((total, selectedSeat) => {
    return total + getSeatPrice(selectedSeat.seat.priceTier);
  }, 0);
}

/**
 * Find seat by ID with section and row context
 */
export function findSeatById(
  venue: Venue,
  seatId: string,
): SeatWithLocation | null {
  for (const section of venue.sections) {
    for (const row of section.rows) {
      const seat = row.seats.find((s) => s.id === seatId);
      if (seat) {
        return { seat, section, row };
      }
    }
  }
  return null;
}

/**
 * Format seat display name
 */
export function getSeatDisplayName(
  seat: Seat,
  section: Section,
  row: Row,
): string {
  return `${section.label} - Row ${row.index} - Seat ${seat.id}`;
}

/**
 * Check if seat can be selected
 */
export function isSeatSelectable(status: SeatStatus): boolean {
  return status === 'available';
}

/**
 * Get seat color based on status and state
 */
export function getSeatColor(
  status: SeatStatus,
  isSelected: boolean,
  isFocused: boolean,
): string {
  if (isSelected) {
    return SEAT_STATUS_COLORS.selected;
  }
  if (isFocused) {
    return SEAT_STATUS_COLORS.focused;
  }
  return SEAT_STATUS_COLORS[status] ?? SEAT_STATUS_COLORS.available;
}

/**
 * Flatten all seats with location context for keyboard navigation
 */
export function flattenSeats(venue: Venue): SeatWithLocation[] {
  const result: SeatWithLocation[] = [];
  for (const section of venue.sections) {
    for (const row of section.rows) {
      for (const seat of row.seats) {
        result.push({ seat, section, row });
      }
    }
  }
  return result;
}

