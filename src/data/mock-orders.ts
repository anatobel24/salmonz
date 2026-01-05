import type { Order } from '../types/order';
// import type { Roll } from '../types/roll';

// Import mock rolls to use in orders
import { mockRolls } from './mock-rolls';

export const mockOrders: Order[] = [
  {
    id: 'order-1',
    userId: 'user-1',
    items: [
      {
        rollId: mockRolls[0].id,
        name: mockRolls[0].name,
        price: mockRolls[0].price,
        quantity: 2,
        image: mockRolls[0].image,
      },
      {
        rollId: mockRolls[1].id,
        name: mockRolls[1].name,
        price: mockRolls[1].price,
        quantity: 1,
        image: mockRolls[1].image,
      },
    ],
    total: mockRolls[0].price * 2 + mockRolls[1].price,
    status: 'delivered',
    createdAt: '2025-12-15T10:30:00Z',
    updatedAt: '2025-12-15T15:45:00Z',
  },
  {
    id: 'order-2',
    userId: 'user-1',
    items: [
      {
        rollId: mockRolls[2].id,
        name: mockRolls[2].name,
        price: mockRolls[2].price,
        quantity: 1,
        image: mockRolls[2].image,
      },
      {
        rollId: mockRolls[3].id,
        name: mockRolls[3].name,
        price: mockRolls[3].price,
        quantity: 3,
        image: mockRolls[3].image,
      },
    ],
    total: mockRolls[2].price + mockRolls[3].price * 3,
    status: 'shipped',
    createdAt: '2025-12-20T14:20:00Z',
    updatedAt: '2025-12-21T09:15:00Z',
  },
  {
    id: 'order-3',
    userId: 'user-1',
    items: [
      {
        rollId: mockRolls[4].id,
        name: mockRolls[4].name,
        price: mockRolls[4].price,
        quantity: 1,
        image: mockRolls[4].image,
      },
    ],
    total: mockRolls[4].price,
    status: 'processing',
    createdAt: '2026-01-02T16:45:00Z',
    updatedAt: '2026-01-03T11:20:00Z',
  },
  {
    id: 'order-4',
    userId: 'user-1',
    items: [
      {
        rollId: mockRolls[5].id,
        name: mockRolls[5].name,
        price: mockRolls[5].price,
        quantity: 2,
        image: mockRolls[5].image,
      },
      {
        rollId: mockRolls[0].id,
        name: mockRolls[0].name,
        price: mockRolls[0].price,
        quantity: 1,
        image: mockRolls[0].image,
      },
    ],
    total: mockRolls[5].price * 2 + mockRolls[0].price,
    status: 'pending',
    createdAt: '2026-01-04T09:15:00Z',
    updatedAt: '2026-01-04T09:15:00Z',
  },
];