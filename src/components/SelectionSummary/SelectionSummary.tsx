/**
 * Selection summary component - shows selected seats and subtotal
 */

import type { SelectedSeat } from '../../types/venue';
import { MAX_SELECTED_SEATS } from '../../constants';
import { getSeatDisplayName, calculateSubtotal, getSeatPrice } from '../../utils/seatHelpers';
import './SelectionSummary.css';

interface SelectionSummaryProps {
  selectedSeats: SelectedSeat[];
  onRemoveSeat: (seatId: string) => void;
}

export function SelectionSummary({
  selectedSeats,
  onRemoveSeat,
}: SelectionSummaryProps) {
  const subtotal = calculateSubtotal(selectedSeats);
  const canSelectMore = selectedSeats.length < MAX_SELECTED_SEATS;

  return (
    <div className="selection-summary">
      <h3 className="selection-summary__title">
        Selected Seats ({selectedSeats.length}/{MAX_SELECTED_SEATS})
      </h3>

      {selectedSeats.length === 0 ? (
        <p className="selection-summary__empty">No seats selected</p>
      ) : (
        <>
          <ul className="selection-summary__list">
            {selectedSeats.map((selectedSeat) => {
              const displayName = getSeatDisplayName(
                selectedSeat.seat,
                selectedSeat.section,
                selectedSeat.row,
              );
              const price = getSeatPrice(selectedSeat.seat.priceTier);

              return (
                <li key={selectedSeat.seat.id} className="selection-summary__item">
                  <div className="selection-summary__item-info">
                    <span className="selection-summary__item-name">{displayName}</span>
                    <span className="selection-summary__item-price">${price}</span>
                  </div>
                  <button
                    type="button"
                    className="selection-summary__remove"
                    onClick={() => onRemoveSeat(selectedSeat.seat.id)}
                    aria-label={`Remove ${displayName}`}
                  >
                    ×
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="selection-summary__footer">
            <div className="selection-summary__subtotal">
              <span className="selection-summary__subtotal-label">Subtotal:</span>
              <span className="selection-summary__subtotal-value">${subtotal}</span>
            </div>
            {!canSelectMore && (
              <p className="selection-summary__limit" role="alert">
                Maximum {MAX_SELECTED_SEATS} seats selected
              </p>
            )}
          </div>
        </>
      )}
    </div>
  );
}

