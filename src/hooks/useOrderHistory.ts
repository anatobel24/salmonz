import { useState, useEffect } from 'react';
import type { Order } from '../types/order';

const ORDERS_STORAGE_KEY = 'sushi-orders';

export const useOrderHistory = () => {
  const [orders, setOrders] = useState<Order[]>(() => {
    // Пытаемся загрузить заказы из localStorage при инициализации
    const savedOrders = localStorage.getItem(ORDERS_STORAGE_KEY);
    if (savedOrders) {
      try {
        return JSON.parse(savedOrders);
      } catch (error) {
        console.error('Error parsing orders from localStorage:', error);
        return [];
      }
    }
    return [];
  });

  // Сохраняем заказы в localStorage при каждом изменении
  useEffect(() => {
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
  }, [orders]);

  const addOrder = (order: Order) => {
    console.log('Adding order:', order);
    setOrders(prevOrders => {
      const newOrders = [order, ...prevOrders];
      console.log('New orders list:', newOrders);
      return newOrders;
    });
  };

  const updateOrder = (orderId: string, updatedOrder: Partial<Order>) => {
    setOrders(prevOrders => 
      prevOrders.map(order => 
        order.id === orderId ? { ...order, ...updatedOrder } : order
      )
    );
  };

  const getUserOrders = (userId: string) => {
    return orders.filter(order => order.userId === userId);
  };

  const getOrderById = (orderId: string) => {
    return orders.find(order => order.id === orderId);
  };

  const clearOrders = () => {
    setOrders([]);
  };

  return {
    orders,
    addOrder,
    updateOrder,
    getUserOrders,
    getOrderById,
    clearOrders
  };
};