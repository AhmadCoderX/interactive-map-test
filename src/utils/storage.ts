/**
 * LocalStorage utilities for seat selection persistence
 * DRY Principle: Reusable storage utilities
 */

import { LOCAL_STORAGE_KEY } from '../constants';

/**
 * Save selected seat IDs to localStorage
 */
export function saveSelectedSeats(seatIds: string[]): void {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(seatIds));
  } catch (error) {
    if (error instanceof DOMException && error.name === 'QuotaExceededError') {
      console.warn('localStorage quota exceeded. Selection not persisted.');
    } else {
      console.error('Failed to save selected seats:', error);
    }
  }
}

/**
 * Load selected seat IDs from localStorage
 */
export function loadSelectedSeats(): string[] {
  try {
    const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!stored) {
      return [];
    }
    const parsed = JSON.parse(stored) as unknown;
    if (Array.isArray(parsed) && parsed.every((id) => typeof id === 'string')) {
      return parsed;
    }
    console.warn('Invalid data in localStorage. Clearing selection.');
    clearSelectedSeats();
    return [];
  } catch (error) {
    console.error('Failed to load selected seats:', error);
    return [];
  }
}

/**
 * Clear selected seats from localStorage
 */
export function clearSelectedSeats(): void {
  try {
    localStorage.removeItem(LOCAL_STORAGE_KEY);
  } catch (error) {
    console.error('Failed to clear selected seats:', error);
  }
}

