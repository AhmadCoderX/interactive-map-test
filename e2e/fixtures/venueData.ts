/**
 * Shared test data for E2E tests
 * DRY Principle: Reusable test fixtures
 */

import type { Venue } from '../../src/types/venue';

export const mockVenueData: Venue = {
  venueId: 'arena-01',
  name: 'Metropolis Arena',
  map: {
    width: 1024,
    height: 768,
  },
  sections: [
    {
      id: 'A',
      label: 'Lower Bowl A',
      transform: {
        x: 0,
        y: 0,
        scale: 1,
      },
      rows: [
        {
          index: 1,
          seats: [
            {
              id: 'A-1-01',
              col: 1,
              x: 50,
              y: 40,
              priceTier: 1,
              status: 'available',
            },
            {
              id: 'A-1-02',
              col: 2,
              x: 80,
              y: 40,
              priceTier: 1,
              status: 'available',
            },
            {
              id: 'A-1-03',
              col: 3,
              x: 110,
              y: 40,
              priceTier: 1,
              status: 'available',
            },
          ],
        },
        {
          index: 2,
          seats: [
            {
              id: 'A-2-01',
              col: 1,
              x: 50,
              y: 70,
              priceTier: 1,
              status: 'available',
            },
            {
              id: 'A-2-02',
              col: 2,
              x: 80,
              y: 70,
              priceTier: 1,
              status: 'reserved',
            },
          ],
        },
      ],
    },
  ],
};

