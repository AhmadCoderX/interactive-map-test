/**
 * Seat details component - displays seat information
 */

import type { SeatWithLocation } from '../../types/venue';
import { getSeatPrice } from '../../utils/seatHelpers';
import './SeatDetails.css';

interface SeatDetailsProps {
  seatWithLocation: SeatWithLocation | null;
}

export function SeatDetails({ seatWithLocation }: SeatDetailsProps) {
  if (!seatWithLocation) {
    return (
      <div className="seat-details">
        <p className="seat-details__empty">Click on a seat to view details</p>
      </div>
    );
  }

  const { seat, section, row } = seatWithLocation;
  const price = getSeatPrice(seat.priceTier);

  return (
    <div className="seat-details">
      <h3 className="seat-details__title">Seat Details</h3>
      <dl className="seat-details__list">
        <div className="seat-details__item">
          <dt>Seat ID:</dt>
          <dd>{seat.id}</dd>
        </div>
        <div className="seat-details__item">
          <dt>Section:</dt>
          <dd>{section.label}</dd>
        </div>
        <div className="seat-details__item">
          <dt>Row:</dt>
          <dd>{row.index}</dd>
        </div>
        <div className="seat-details__item">
          <dt>Column:</dt>
          <dd>{seat.col}</dd>
        </div>
        <div className="seat-details__item">
          <dt>Price Tier:</dt>
          <dd>{seat.priceTier}</dd>
        </div>
        <div className="seat-details__item">
          <dt>Price:</dt>
          <dd>${price}</dd>
        </div>
        <div className="seat-details__item">
          <dt>Status:</dt>
          <dd>
            <span className={`seat-details__status seat-details__status--${seat.status}`}>
              {seat.status}
            </span>
          </dd>
        </div>
      </dl>
    </div>
  );
}

