import { useState, useEffect } from 'react';
import type { CartItem } from '../types/cart';

const CART_STORAGE_KEY = 'sushi-cart';

export const useCart = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    // Пытаемся загрузить корзину из localStorage при инициализации
    const savedCart = localStorage.getItem(CART_STORAGE_KEY);
    if (savedCart) {
      try {
        const parsedCart = JSON.parse(savedCart);
        console.log('Initial cart loaded from localStorage:', parsedCart);
        return parsedCart;
      } catch (error) {
        console.error('Error parsing cart from localStorage:', error);
        return [];
      }
    }
    console.log('Initial cart is empty');
    return [];
  });

  // Сохраняем корзину в localStorage при каждом изменении
  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (roll: any) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.roll.id === roll.id);
      let newItems;
      if (existingItem) {
        newItems = prevItems.map(item =>
          item.roll.id === roll.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        newItems = [...prevItems, { roll, quantity: 1 }];
      }
      console.log('Added to cart:', roll, 'New cart:', newItems);
      return newItems;
    });
  };

  const removeFromCart = (rollId: string) => {
    setCartItems(prevItems => {
      const newItems = prevItems.filter(item => item.roll.id !== rollId);
      console.log('Removed from cart:', rollId, 'New cart:', newItems);
      return newItems;
    });
  };

  const updateQuantity = (rollId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(rollId);
      return;
    }
  
    setCartItems(prevItems => {
      const newItems = prevItems.map(item =>
        item.roll.id === rollId ? { ...item, quantity } : item
      );
      console.log('Updated quantity for:', rollId, 'New quantity:', quantity, 'New cart:', newItems);
      return newItems;
    });
  };

  const clearCart = () => {
    console.log('Clearing cart');
    setCartItems([]);
  };

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => total + (item.roll.price * item.quantity), 0);
  };

  return {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getTotalItems,
    getTotalPrice
  };
};