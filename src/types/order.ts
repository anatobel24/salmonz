export interface OrderItem {
  rollId: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
}

export interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
}

export interface OrderHistoryProps {
  orders: Order[];
  onOrderSelect?: (order: Order) => void;
}