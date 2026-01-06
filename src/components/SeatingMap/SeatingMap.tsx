/**
 * Seating map component - SVG container rendering all seats
 */

import { useMemo } from 'react';
import type { Venue } from '../../types/venue';
import { Seat } from './Seat';
import './SeatingMap.css';

interface SeatingMapProps {
  venue: Venue;
  selectedSeatIds: string[];
  focusedSeatId: string | null;
  onSeatClick: (seatId: string) => void;
  onSeatFocus: (seatId: string) => void;
  onKeyDown: (event: React.KeyboardEvent) => void;
  onMapClick: () => void;
}

export function SeatingMap({
  venue,
  selectedSeatIds,
  focusedSeatId,
  onSeatClick,
  onSeatFocus,
  onKeyDown,
  onMapClick,
}: SeatingMapProps) {
  // Memoize selected seat IDs as Set for O(1) lookup instead of O(n) array.includes
  const selectedSeatSet = useMemo(
    () => new Set(selectedSeatIds),
    [selectedSeatIds],
  );

  const handleSvgClick = (event: React.MouseEvent<SVGSVGElement>) => {
    // Clear focus if clicking on empty space (SVG or group elements, but not seats)
    // Seats will stop propagation, so this will only fire for empty space
    const target = event.target as SVGElement;
    if (
      target === event.currentTarget ||
      target.tagName === 'g' ||
      target.tagName === 'svg'
    ) {
      onMapClick();
    }
  };

  return (
    <div className="seating-map-container">
      <svg
        width={venue.map.width}
        height={venue.map.height}
        viewBox={`0 0 ${venue.map.width} ${venue.map.height}`}
        className="seating-map"
        role="img"
        aria-label={`Seating map for ${venue.name}`}
        onKeyDown={onKeyDown}
        onClick={handleSvgClick}
        tabIndex={0}
      >
        {venue.sections.map((section) => (
          <g key={section.id} className="section-group">
            {section.rows.map((row) =>
              row.seats.map((seat) => (
                <Seat
                  key={seat.id}
                  seat={seat}
                  section={section}
                  row={row}
                  isSelected={selectedSeatSet.has(seat.id)}
                  isFocused={focusedSeatId === seat.id}
                  onClick={() => onSeatClick(seat.id)}
                  onFocus={() => onSeatFocus(seat.id)}
                  onKeyDown={onKeyDown}
                />
              )),
            )}
          </g>
        ))}
      </svg>
    </div>
  );
}

