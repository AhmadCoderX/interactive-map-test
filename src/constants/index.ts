/**
 * Centralized constants for the seating map application
 * DRY Principle: All magic numbers and strings are defined here
 */

export const MAX_SELECTED_SEATS = 8;

export const SEAT_RADIUS = 12; // Increased from 8 for better visibility and easier clicking (24px diameter)

export const TOUCH_TARGET_MIN_SIZE = 44;

export const LOCAL_STORAGE_KEY = 'selectedSeats';

export const ANIMATION_DURATION = 200;

/**
 * Map price tier numbers to actual prices in dollars
 */
export const PRICE_TIER_MAP: Record<number, number> = {
  1: 50,
  2: 75,
  3: 100,
  4: 150,
  5: 200,
};

/**
 * Color mapping for each seat status
 */
export const SEAT_STATUS_COLORS: Record<string, string> = {
  available: '#4ade80', // green
  reserved: '#fbbf24', // yellow/amber
  sold: '#ef4444', // red
  held: '#a78bfa', // purple
  selected: '#3b82f6', // blue
  focused: '#60a5fa', // light blue
};

