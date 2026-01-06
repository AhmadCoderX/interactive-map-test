/**
 * Unit tests for storage utilities
 */

import { describe, it, expect, beforeEach } from 'vitest';
import {
  saveSelectedSeats,
  loadSelectedSeats,
  clearSelectedSeats,
} from './storage';

describe('storage utilities', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  describe('saveSelectedSeats', () => {
    it('should save seat IDs to localStorage', () => {
      const seatIds = ['A-1-01', 'A-1-02', 'B-1-01'];
      saveSelectedSeats(seatIds);
      const stored = localStorage.getItem('selectedSeats');
      expect(stored).toBe(JSON.stringify(seatIds));
    });

    it('should handle empty array', () => {
      saveSelectedSeats([]);
      const stored = localStorage.getItem('selectedSeats');
      expect(stored).toBe('[]');
    });
  });

  describe('loadSelectedSeats', () => {
    it('should load seat IDs from localStorage', () => {
      const seatIds = ['A-1-01', 'A-1-02'];
      localStorage.setItem('selectedSeats', JSON.stringify(seatIds));
      const loaded = loadSelectedSeats();
      expect(loaded).toEqual(seatIds);
    });

    it('should return empty array when localStorage is empty', () => {
      const loaded = loadSelectedSeats();
      expect(loaded).toEqual([]);
    });

    it('should return empty array for invalid data', () => {
      localStorage.setItem('selectedSeats', 'invalid json');
      const loaded = loadSelectedSeats();
      expect(loaded).toEqual([]);
    });

    it('should return empty array for non-array data', () => {
      localStorage.setItem('selectedSeats', JSON.stringify({ not: 'array' }));
      const loaded = loadSelectedSeats();
      expect(loaded).toEqual([]);
    });
  });

  describe('clearSelectedSeats', () => {
    it('should remove selected seats from localStorage', () => {
      localStorage.setItem('selectedSeats', JSON.stringify(['A-1-01']));
      clearSelectedSeats();
      const stored = localStorage.getItem('selectedSeats');
      expect(stored).toBeNull();
    });
  });
});

