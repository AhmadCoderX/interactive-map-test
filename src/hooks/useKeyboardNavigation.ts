/**
 * Hook for keyboard navigation between seats
 */

import { useState, useCallback } from 'react';
import type { Venue } from '../types/venue';
import { flattenSeats } from '../utils/seatHelpers';

interface UseKeyboardNavigationReturn {
  focusedSeatId: string | null;
  setFocusedSeat: (seatId: string | null) => void;
  handleKeyDown: (event: React.KeyboardEvent, venue: Venue, onSelectSeat?: (seatId: string) => void) => void;
  moveToNextSeat: (venue: Venue) => void;
  moveToPreviousSeat: (venue: Venue) => void;
  moveToSeatAbove: (venue: Venue) => void;
  moveToSeatBelow: (venue: Venue) => void;
}

export function useKeyboardNavigation(): UseKeyboardNavigationReturn {
  const [focusedSeatId, setFocusedSeatId] = useState<string | null>(null);

  const setFocusedSeat = useCallback((seatId: string | null) => {
    setFocusedSeatId(seatId);
  }, []);

  const getSeatIndex = useCallback(
    (venue: Venue, seatId: string): number => {
      const seats = flattenSeats(venue);
      return seats.findIndex((s) => s.seat.id === seatId);
    },
    [],
  );

  const moveToNextSeat = useCallback(
    (venue: Venue) => {
      const seats = flattenSeats(venue);
      if (seats.length === 0) return;

      if (focusedSeatId === null) {
        setFocusedSeatId(seats[0]?.seat.id ?? null);
        return;
      }

      const currentIndex = getSeatIndex(venue, focusedSeatId);
      if (currentIndex >= 0 && currentIndex < seats.length - 1) {
        setFocusedSeatId(seats[currentIndex + 1]?.seat.id ?? null);
      }
    },
    [focusedSeatId, getSeatIndex],
  );

  const moveToPreviousSeat = useCallback(
    (venue: Venue) => {
      const seats = flattenSeats(venue);
      if (seats.length === 0) return;

      if (focusedSeatId === null) {
        setFocusedSeatId(seats[seats.length - 1]?.seat.id ?? null);
        return;
      }

      const currentIndex = getSeatIndex(venue, focusedSeatId);
      if (currentIndex > 0) {
        setFocusedSeatId(seats[currentIndex - 1]?.seat.id ?? null);
      }
    },
    [focusedSeatId, getSeatIndex],
  );

  const moveToSeatAbove = useCallback(
    (venue: Venue) => {
      if (!focusedSeatId) return;

      const seatWithLocation = flattenSeats(venue).find(
        (s) => s.seat.id === focusedSeatId,
      );
      if (!seatWithLocation) return;

      const { seat, section } = seatWithLocation;
      const currentY = seat.y;

      // Find closest seat above (lower y value) in the same section
      const seats = flattenSeats(venue);
      const candidates = seats.filter(
        (s) =>
          s.section.id === section.id &&
          s.seat.y < currentY &&
          Math.abs(s.seat.x - seat.x) < 50, // Within reasonable horizontal distance
      );

      if (candidates.length > 0) {
        // Find the closest one
        const closest = candidates.reduce((prev, curr) => {
          const prevDist = Math.abs(prev.seat.y - currentY);
          const currDist = Math.abs(curr.seat.y - currentY);
          return currDist < prevDist ? curr : prev;
        });
        setFocusedSeatId(closest.seat.id);
      }
    },
    [focusedSeatId],
  );

  const moveToSeatBelow = useCallback(
    (venue: Venue) => {
      if (!focusedSeatId) return;

      const seatWithLocation = flattenSeats(venue).find(
        (s) => s.seat.id === focusedSeatId,
      );
      if (!seatWithLocation) return;

      const { seat, section } = seatWithLocation;
      const currentY = seat.y;

      // Find closest seat below (higher y value) in the same section
      const seats = flattenSeats(venue);
      const candidates = seats.filter(
        (s) =>
          s.section.id === section.id &&
          s.seat.y > currentY &&
          Math.abs(s.seat.x - seat.x) < 50, // Within reasonable horizontal distance
      );

      if (candidates.length > 0) {
        // Find the closest one
        const closest = candidates.reduce((prev, curr) => {
          const prevDist = Math.abs(prev.seat.y - currentY);
          const currDist = Math.abs(curr.seat.y - currentY);
          return currDist < prevDist ? curr : prev;
        });
        setFocusedSeatId(closest.seat.id);
      }
    },
    [focusedSeatId],
  );

  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent, venue: Venue, onSelectSeat?: (seatId: string) => void) => {
      switch (event.key) {
        case 'ArrowRight':
          event.preventDefault();
          moveToNextSeat(venue);
          break;
        case 'ArrowLeft':
          event.preventDefault();
          moveToPreviousSeat(venue);
          break;
        case 'ArrowUp':
          event.preventDefault();
          moveToSeatAbove(venue);
          break;
        case 'ArrowDown':
          event.preventDefault();
          moveToSeatBelow(venue);
          break;
        case 'Enter':
        case ' ':
          // Handle Enter/Space to select the focused seat
          if (focusedSeatId && onSelectSeat) {
            event.preventDefault();
            onSelectSeat(focusedSeatId);
          }
          break;
        default:
          break;
      }
    },
    [focusedSeatId, moveToNextSeat, moveToPreviousSeat, moveToSeatAbove, moveToSeatBelow],
  );

  return {
    focusedSeatId,
    setFocusedSeat,
    handleKeyDown,
    moveToNextSeat,
    moveToPreviousSeat,
    moveToSeatAbove,
    moveToSeatBelow,
  };
}

