import React from 'react';
import type { OrderHistoryProps } from '../types/order';

const OrderHistory: React.FC<OrderHistoryProps> = ({ orders, onOrderSelect }) => {
  console.log('OrderHistory rendered with orders:', orders);
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered':
        return 'bg-green-100 text-green-800';
      case 'shipped':
        return 'bg-blue-100 text-blue-800';
      case 'processing':
        return 'bg-yellow-100 text-yellow-800';
      case 'pending':
        return 'bg-gray-100 text-gray-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="mt-6">
      <h3 className="text-xl font-bold mb-4 text-gray-800">Order History</h3>
      
      {orders.length === 0 ? (
        <p className="text-gray-600">No orders found.</p>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div 
              key={order.id} 
              className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => onOrderSelect && onOrderSelect(order)}
            >
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-semibold text-gray-800">Order #{order.id.split('-')[1]}</h4>
                  <p className="text-sm text-gray-600">Date: {formatDate(order.createdAt)}</p>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                  {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                </span>
              </div>
              
              <div className="mt-3 flex justify-between items-center">
                <div>
                  <p className="text-gray-700">
                    {order.items.length} item{order.items.length !== 1 ? 's' : ''}
                  </p>
                  <p className="text-gray-700 font-medium">Total: ${order.total.toFixed(2)}</p>
                </div>
                
                <button 
                  className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOrderSelect && onOrderSelect(order);
                  }}
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrderHistory;