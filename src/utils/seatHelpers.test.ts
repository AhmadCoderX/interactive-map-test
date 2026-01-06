/**
 * Unit tests for seat helper utilities
 */

import { describe, it, expect } from 'vitest';
import {
  getSeatPrice,
  calculateSubtotal,
  findSeatById,
  getSeatDisplayName,
  isSeatSelectable,
  getSeatColor,
  flattenSeats,
} from './seatHelpers';
import type { Venue, Seat, Section, Row, SelectedSeat } from '../types/venue';

describe('seatHelpers', () => {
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

  const mockSeat: Seat = {
    id: 'A-1-01',
    col: 1,
    x: 50,
    y: 40,
    priceTier: 1,
    status: 'available',
  };

  const mockVenue: Venue = {
    venueId: 'test',
    name: 'Test Venue',
    map: { width: 1024, height: 768 },
    sections: [
      {
        ...mockSection,
        rows: [
          {
            ...mockRow,
            seats: [mockSeat],
          },
        ],
      },
    ],
  };

  describe('getSeatPrice', () => {
    it('should return correct price for tier 1', () => {
      expect(getSeatPrice(1)).toBe(50);
    });

    it('should return correct price for tier 2', () => {
      expect(getSeatPrice(2)).toBe(75);
    });

    it('should return 0 for unknown tier', () => {
      expect(getSeatPrice(999)).toBe(0);
    });
  });

  describe('calculateSubtotal', () => {
    it('should calculate subtotal correctly', () => {
      const selectedSeats: SelectedSeat[] = [
        {
          seat: { ...mockSeat, priceTier: 1 },
          section: mockSection,
          row: mockRow,
          selectedAt: Date.now(),
        },
        {
          seat: { ...mockSeat, id: 'A-1-02', priceTier: 2 },
          section: mockSection,
          row: mockRow,
          selectedAt: Date.now(),
        },
      ];
      expect(calculateSubtotal(selectedSeats)).toBe(125); // 50 + 75
    });

    it('should return 0 for empty array', () => {
      expect(calculateSubtotal([])).toBe(0);
    });
  });

  describe('findSeatById', () => {
    it('should find seat with location context', () => {
      const result = findSeatById(mockVenue, 'A-1-01');
      expect(result).not.toBeNull();
      expect(result?.seat.id).toBe('A-1-01');
      expect(result?.section.id).toBe('A');
      expect(result?.row.index).toBe(1);
    });

    it('should return null for non-existent seat', () => {
      const result = findSeatById(mockVenue, 'Z-99-99');
      expect(result).toBeNull();
    });
  });

  describe('getSeatDisplayName', () => {
    it('should format seat display name correctly', () => {
      const name = getSeatDisplayName(mockSeat, mockSection, mockRow);
      expect(name).toBe('Section A - Row 1 - Seat A-1-01');
    });
  });

  describe('isSeatSelectable', () => {
    it('should return true for available seats', () => {
      expect(isSeatSelectable('available')).toBe(true);
    });

    it('should return false for non-available seats', () => {
      expect(isSeatSelectable('reserved')).toBe(false);
      expect(isSeatSelectable('sold')).toBe(false);
      expect(isSeatSelectable('held')).toBe(false);
    });
  });

  describe('getSeatColor', () => {
    it('should return selected color when seat is selected', () => {
      expect(getSeatColor('available', true, false)).toBe('#3b82f6');
    });

    it('should return focused color when seat is focused', () => {
      expect(getSeatColor('available', false, true)).toBe('#60a5fa');
    });

    it('should return status color for available seat', () => {
      expect(getSeatColor('available', false, false)).toBe('#4ade80');
    });

    it('should return status color for reserved seat', () => {
      expect(getSeatColor('reserved', false, false)).toBe('#fbbf24');
    });
  });

  describe('flattenSeats', () => {
    it('should flatten all seats with location context', () => {
      const flattened = flattenSeats(mockVenue);
      expect(flattened).toHaveLength(1);
      expect(flattened[0]?.seat.id).toBe('A-1-01');
      expect(flattened[0]?.section.id).toBe('A');
    });

    it('should handle multiple sections and rows', () => {
      const multiSectionVenue: Venue = {
        ...mockVenue,
        sections: [
          {
            ...mockSection,
            rows: [
              { ...mockRow, seats: [mockSeat] },
              {
                ...mockRow,
                index: 2,
                seats: [{ ...mockSeat, id: 'A-2-01' }],
              },
            ],
          },
          {
            ...mockSection,
            id: 'B',
            rows: [{ ...mockRow, seats: [{ ...mockSeat, id: 'B-1-01' }] }],
          },
        ],
      };
      const flattened = flattenSeats(multiSectionVenue);
      expect(flattened).toHaveLength(3);
    });
  });
});

