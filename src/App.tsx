/**
 * Main App component
 */

import { useEffect, useCallback } from 'react';
import { useVenueData } from './hooks/useVenueData';
import { useSeatSelection } from './hooks/useSeatSelection';
import { useKeyboardNavigation } from './hooks/useKeyboardNavigation';
import { SeatingMap } from './components/SeatingMap/SeatingMap';
import { SeatDetails } from './components/SeatDetails/SeatDetails';
import { SelectionSummary } from './components/SelectionSummary/SelectionSummary';
import { findSeatById } from './utils/seatHelpers';
import './App.css';

function App() {
  const { venue, loading, error } = useVenueData();
  const {
    selectedSeats,
    selectSeat,
    deselectSeat,
    isSelected,
    restoreSelection,
  } = useSeatSelection();
  const {
    focusedSeatId,
    setFocusedSeat,
    handleKeyDown,
  } = useKeyboardNavigation();

  // Restore selection from localStorage when venue loads
  useEffect(() => {
    if (venue) {
      restoreSelection(venue);
    }
  }, [venue, restoreSelection]);

  const handleSeatClick = useCallback(
    (seatId: string) => {
      if (!venue) return;

      if (isSelected(seatId)) {
        deselectSeat(seatId);
      } else {
        const success = selectSeat(venue, seatId);
        if (!success) {
          // Could show a toast/notification here
          console.warn('Could not select seat:', seatId);
        }
      }
    },
    [venue, selectSeat, deselectSeat, isSelected],
  );

  const handleSeatFocus = useCallback((seatId: string) => {
    setFocusedSeat(seatId);
  }, [setFocusedSeat]);

  const handleMapClick = useCallback(() => {
    // Clear focus when clicking on empty space
    setFocusedSeat(null);
  }, [setFocusedSeat]);

  const handleMapKeyDown = useCallback(
    (event: React.KeyboardEvent) => {
      if (!venue) return;
      handleKeyDown(event, venue, handleSeatClick);
    },
    [venue, handleKeyDown, handleSeatClick],
  );

  // Get currently focused/clicked seat for details display
  const focusedSeatWithLocation = venue && focusedSeatId
    ? findSeatById(venue, focusedSeatId)
    : null;

  if (loading) {
    return (
      <div className="app">
        <div className="app__loading">Loading venue data...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="app">
        <div className="app__error">
          <h1>Error loading venue data</h1>
          <p>{error.message}</p>
          <p>Please ensure venue.json exists in the public directory.</p>
        </div>
      </div>
    );
  }

  if (!venue) {
    return (
      <div className="app">
        <div className="app__error">
          <h1>No venue data available</h1>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="app__header">
        <h1 className="app__title">{venue.name}</h1>
        <p className="app__subtitle">Select up to 8 seats</p>
      </header>

      <main className="app__main">
        <div className="app__map-container">
          <SeatingMap
            venue={venue}
            selectedSeatIds={selectedSeats.map((s) => s.seat.id)}
            focusedSeatId={focusedSeatId}
            onSeatClick={handleSeatClick}
            onSeatFocus={handleSeatFocus}
            onKeyDown={handleMapKeyDown}
            onMapClick={handleMapClick}
          />
        </div>

        <aside className="app__sidebar">
          <SeatDetails seatWithLocation={focusedSeatWithLocation} />
          <SelectionSummary
            selectedSeats={selectedSeats}
            onRemoveSeat={deselectSeat}
          />
        </aside>
      </main>
    </div>
  );
}

export default App;
