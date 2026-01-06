/**
 * Type definitions for venue data structure
 * Matches the exact JSON structure from venue.json
 */

export type SeatStatus = 'available' | 'reserved' | 'sold' | 'held';

export type PriceTier = number;

export interface Transform {
  x: number;
  y: number;
  scale: number;
}

export interface Seat {
  id: string;
  col: number;
  x: number;
  y: number;
  priceTier: PriceTier;
  status: SeatStatus;
}

export interface Row {
  index: number;
  seats: Seat[];
}

export interface Section {
  id: string;
  label: string;
  transform: Transform;
  rows: Row[];
}

export interface Map {
  width: number;
  height: number;
}

export interface Venue {
  venueId: string;
  name: string;
  map: Map;
  sections: Section[];
}

/**
 * Helper type: Seat with location context (section and row info)
 */
export interface SeatWithLocation {
  seat: Seat;
  section: Section;
  row: Row;
}

/**
 * Selected seat with metadata
 */
export interface SelectedSeat {
  seat: Seat;
  section: Section;
  row: Row;
  selectedAt: number; // timestamp
}

