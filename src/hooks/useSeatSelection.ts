/**
 * Hook to manage seat selection with localStorage persistence
 */

import { useState, useEffect, useCallback } from 'react';
import type { Venue, SelectedSeat } from '../types/venue';
import { MAX_SELECTED_SEATS, LOCAL_STORAGE_KEY } from '../constants';
import {
  findSeatById,
  isSeatSelectable,
} from '../utils/seatHelpers';
import {
  saveSelectedSeats,
  loadSelectedSeats,
} from '../utils/storage';

interface UseSeatSelectionReturn {
  selectedSeats: SelectedSeat[];
  selectSeat: (venue: Venue, seatId: string) => boolean;
  deselectSeat: (seatId: string) => void;
  clearSelection: () => void;
  isSelected: (seatId: string) => boolean;
  canSelectMore: boolean;
  restoreSelection: (venue: Venue) => void;
}

export function useSeatSelection(): UseSeatSelectionReturn {
  const [selectedSeats, setSelectedSeats] = useState<SelectedSeat[]>([]);

  // Load from localStorage on mount
  useEffect(() => {
    // Note: We can't restore full SelectedSeat objects without venue data
    // This will be handled when venue data loads
    setSelectedSeats([]);
  }, []);

  // Save to localStorage whenever selection changes
  useEffect(() => {
    if (selectedSeats.length > 0) {
      saveSelectedSeats(selectedSeats.map((s) => s.seat.id));
    } else {
      // Clear localStorage if no selection
      if (localStorage.getItem(LOCAL_STORAGE_KEY)) {
        saveSelectedSeats([]);
      }
    }
  }, [selectedSeats]);

  const selectSeat = useCallback(
    (venue: Venue, seatId: string): boolean => {
      // Check if already selected
      if (selectedSeats.some((s) => s.seat.id === seatId)) {
        return false;
      }

      // Check selection limit
      if (selectedSeats.length >= MAX_SELECTED_SEATS) {
        return false;
      }

      // Find seat with location context
      const seatWithLocation = findSeatById(venue, seatId);
      if (!seatWithLocation) {
        return false;
      }

      // Check if seat is selectable
      if (!isSeatSelectable(seatWithLocation.seat.status)) {
        return false;
      }

      // Add to selection
      const newSelection: SelectedSeat = {
        seat: seatWithLocation.seat,
        section: seatWithLocation.section,
        row: seatWithLocation.row,
        selectedAt: Date.now(),
      };

      setSelectedSeats((prev) => [...prev, newSelection]);
      return true;
    },
    [selectedSeats],
  );

  const deselectSeat = useCallback((seatId: string) => {
    setSelectedSeats((prev) => prev.filter((s) => s.seat.id !== seatId));
  }, []);

  const clearSelection = useCallback(() => {
    setSelectedSeats([]);
  }, []);

  const isSelected = useCallback(
    (seatId: string) => {
      return selectedSeats.some((s) => s.seat.id === seatId);
    },
    [selectedSeats],
  );

  const canSelectMore = selectedSeats.length < MAX_SELECTED_SEATS;

  // Restore selection from localStorage when venue data is available
  const restoreSelection = useCallback(
    (venue: Venue) => {
      const storedIds = loadSelectedSeats();
      if (storedIds.length === 0) {
        return;
      }

      const restored: SelectedSeat[] = [];
      for (const seatId of storedIds) {
        const seatWithLocation = findSeatById(venue, seatId);
        if (seatWithLocation && isSeatSelectable(seatWithLocation.seat.status)) {
          restored.push({
            seat: seatWithLocation.seat,
            section: seatWithLocation.section,
            row: seatWithLocation.row,
            selectedAt: Date.now(),
          });
        }
      }

      if (restored.length > 0) {
        setSelectedSeats(restored);
      }
    },
    [],
  );

  return {
    selectedSeats,
    selectSeat,
    deselectSeat,
    clearSelection,
    isSelected,
    canSelectMore,
    restoreSelection,
  };
}

