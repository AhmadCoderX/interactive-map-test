/**
 * Unit tests for useSeatSelection hook
 */

import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useSeatSelection } from './useSeatSelection';
import { createMockVenue } from '../test-utils/testHelpers';

describe('useSeatSelection', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('should initialize with empty selection', () => {
    const { result } = renderHook(() => useSeatSelection());
    expect(result.current.selectedSeats).toEqual([]);
    expect(result.current.canSelectMore).toBe(true);
  });

  it('should select a seat', () => {
    const venue = createMockVenue();
    const { result } = renderHook(() => useSeatSelection());

    act(() => {
      const success = result.current.selectSeat(venue, 'A-1-01');
      expect(success).toBe(true);
    });

    expect(result.current.selectedSeats).toHaveLength(1);
    expect(result.current.isSelected('A-1-01')).toBe(true);
  });

  it('should not select more than MAX_SELECTED_SEATS', () => {
    const venue = createMockVenue({ seatsPerRow: 10 });
    const { result } = renderHook(() => useSeatSelection());

    // Select 8 seats
    act(() => {
      for (let i = 1; i <= 8; i++) {
        result.current.selectSeat(venue, `A-1-${String(i).padStart(2, '0')}`);
      }
    });

    expect(result.current.selectedSeats).toHaveLength(8);
    expect(result.current.canSelectMore).toBe(false);

    // Try to select 9th seat
    act(() => {
      const success = result.current.selectSeat(venue, 'A-1-09');
      expect(success).toBe(false);
    });

    expect(result.current.selectedSeats).toHaveLength(8);
  });

  it('should deselect a seat', () => {
    const venue = createMockVenue();
    const { result } = renderHook(() => useSeatSelection());

    act(() => {
      result.current.selectSeat(venue, 'A-1-01');
    });

    expect(result.current.isSelected('A-1-01')).toBe(true);

    act(() => {
      result.current.deselectSeat('A-1-01');
    });

    expect(result.current.isSelected('A-1-01')).toBe(false);
    expect(result.current.selectedSeats).toHaveLength(0);
  });

  it('should clear all selections', () => {
    const venue = createMockVenue();
    const { result } = renderHook(() => useSeatSelection());

    act(() => {
      result.current.selectSeat(venue, 'A-1-01');
      result.current.selectSeat(venue, 'A-1-02');
    });

    expect(result.current.selectedSeats).toHaveLength(2);

    act(() => {
      result.current.clearSelection();
    });

    expect(result.current.selectedSeats).toHaveLength(0);
  });

  it('should not select non-selectable seats', () => {
    const venue = createMockVenue();
    // Make a seat reserved
    venue.sections[0]!.rows[0]!.seats[0]!.status = 'reserved';

    const { result } = renderHook(() => useSeatSelection());

    act(() => {
      const success = result.current.selectSeat(venue, 'A-1-01');
      expect(success).toBe(false);
    });

    expect(result.current.selectedSeats).toHaveLength(0);
  });

  it('should persist selection to localStorage', () => {
    const venue = createMockVenue();
    const { result } = renderHook(() => useSeatSelection());

    act(() => {
      result.current.selectSeat(venue, 'A-1-01');
      result.current.selectSeat(venue, 'A-1-02');
    });

    const stored = localStorage.getItem('selectedSeats');
    expect(stored).toBeTruthy();
    const parsed = JSON.parse(stored!);
    expect(parsed).toContain('A-1-01');
    expect(parsed).toContain('A-1-02');
  });
});

