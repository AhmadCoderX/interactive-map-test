/**
 * Individual seat component
 */

import { memo } from 'react';
import type { Seat as SeatType } from '../../types/venue';
import { SEAT_RADIUS } from '../../constants';
import { getSeatColor, isSeatSelectable, getSeatDisplayName } from '../../utils/seatHelpers';
import type { Section, Row } from '../../types/venue';
import './Seat.css';
import clsx from 'clsx';

interface SeatProps {
  seat: SeatType;
  section: Section;
  row: Row;
  isSelected: boolean;
  isFocused: boolean;
  onClick: () => void;
  onFocus: () => void;
  onKeyDown: (event: React.KeyboardEvent) => void;
}

function SeatComponent({
  seat,
  section,
  row,
  isSelected,
  isFocused,
  onClick,
  onFocus,
  onKeyDown,
}: SeatProps) {
  const selectable = isSeatSelectable(seat.status);
  const color = getSeatColor(seat.status, isSelected, isFocused);
  const displayName = getSeatDisplayName(seat, section, row);

  const handleClick = (event: React.MouseEvent<SVGCircleElement>) => {
    // Stop propagation to prevent triggering map click handler
    event.stopPropagation();
    if (selectable) {
      onClick();
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      if (selectable) {
        onClick();
      }
    } else {
      onKeyDown(event);
    }
  };

  // Determine stroke properties to prevent position shifts
  const strokeColor = isFocused
    ? 'var(--color-focus-outline)'
    : isSelected
      ? 'var(--color-seat-selected)'
      : 'transparent';
  const strokeWidth = isFocused || isSelected ? 2 : 0;

  return (
    <circle
      cx={seat.x}
      cy={seat.y}
      r={SEAT_RADIUS}
      fill={color}
      stroke={strokeColor}
      strokeWidth={strokeWidth}
      className={clsx('seat', {
        'seat--selectable': selectable,
        'seat--selected': isSelected,
        'seat--focused': isFocused,
        [`seat--${seat.status}`]: true,
      })}
      role="button"
      aria-label={`${displayName}, ${seat.status}, Price: $${seat.priceTier}`}
      aria-disabled={!selectable}
      tabIndex={selectable ? 0 : -1}
      onClick={handleClick}
      onFocus={onFocus}
      onKeyDown={handleKeyDown}
      style={{
        cursor: selectable ? 'pointer' : 'not-allowed',
      }}
    />
  );
}

export const Seat = memo(SeatComponent);

