import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import type { CartItem } from '../types/cart';
import type { Order, OrderItem } from '../types/order';
import { useCart } from '../hooks/useCart';
import { useOrderHistory } from '../hooks/useOrderHistory';

const OrderPage: React.FC = () => {
  const { user, isAuthenticated } = useAuth();
  const { cartItems, clearCart, getTotalPrice } = useCart();
  const { addOrder } = useOrderHistory();
  const [address, setAddress] = useState('');
  const [deliveryTime, setDeliveryTime] = useState('');
 const [comment, setComment] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!isAuthenticated || !user) {
      alert('Please log in to place an order');
      return;
    }

    if (!address.trim()) {
      alert('Please enter a delivery address');
      return;
    }

    if (!deliveryTime.trim()) {
      alert('Please enter preferred delivery time');
      return;
    }

    // Create order object
    const orderItems: OrderItem[] = cartItems.map(item => ({
      rollId: item.roll.id,
      name: item.roll.name,
      price: item.roll.price,
      quantity: item.quantity,
      image: item.roll.image,
    }));

    const newOrder: Order = {
      id: `order-${Date.now()}`,
      userId: user.id,
      items: orderItems,
      total: getTotalPrice(),
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    // Save order to localStorage using the hook
    addOrder(newOrder);

    // Clear cart after successful order
    clearCart();

    alert('Order placed successfully!');
 };

  if (!isAuthenticated || !user) {
    return (
      <div className="container mx-auto py-8 px-4">
        <div className="bg-white p-8 rounded-lg shadow-md max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold mb-4 text-gray-800">Order Page</h2>
          <p className="text-gray-600 mb-4">Please log in to place an order.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="bg-white p-8 rounded-lg shadow-md max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">Place Your Order</h2>
        
        <div className="mb-8">
          <h3 className="text-xl font-semibold mb-4 text-gray-700">Order Summary</h3>
          {cartItems.length === 0 ? (
            <p className="text-gray-600">Your cart is empty. Add some items to place an order.</p>
          ) : (
            <div className="space-y-4">
              {cartItems.map((item: CartItem) => (
                <div key={item.roll.id} className="flex items-center justify-between border-b pb-4">
                  <div className="flex items-center">
                    {item.roll.image && (
                      <img 
                        src={item.roll.image} 
                        alt={item.roll.name} 
                        className="w-16 h-16 object-cover rounded mr-4"
                      />
                    )}
                    <div>
                      <h4 className="font-medium text-gray-800">{item.roll.name}</h4>
                      <p className="text-gray-600">Quantity: {item.quantity}</p>
                    </div>
                  </div>
                  <p className="font-semibold text-gray-800">${(item.roll.price * item.quantity).toFixed(2)}</p>
                </div>
              ))}
              <div className="flex justify-end mt-4">
                <p className="text-lg font-bold text-gray-800">Total: ${getTotalPrice().toFixed(2)}</p>
              </div>
            </div>
          )}
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-6">
            <h3 className="text-xl font-semibold mb-4 text-gray-700">Delivery Information</h3>
            
            <div className="mb-4">
              <label className="block text-gray-700 mb-2" htmlFor="address">
                Delivery Address
              </label>
              <textarea
                id="address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter your delivery address"
                rows={3}
                required
              />
            </div>
            
            <div className="mb-4">
              <label className="block text-gray-700 mb-2" htmlFor="deliveryTime">
                Preferred Delivery Time
              </label>
              <input
                type="datetime-local"
                id="deliveryTime"
                value={deliveryTime}
                onChange={(e) => setDeliveryTime(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            
            <div className="mb-4">
              <label className="block text-gray-700 mb-2" htmlFor="comment">
                Special Instructions (Optional)
              </label>
              <textarea
                id="comment"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Any special instructions for your order?"
                rows={2}
              />
            </div>
          </div>
          
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={cartItems.length === 0}
              className={`bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded ${
                cartItems.length === 0 ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              Place Order
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default OrderPage;