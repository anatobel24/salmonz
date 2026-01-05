import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import OrderHistory from './OrderHistory';
import OrderDetails from './OrderDetails';
import type { Order } from '../types/order';
import { useOrderHistory } from '../hooks/useOrderHistory';

const Profile: React.FC = () => {
  const { user, logout } = useAuth();
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const { getUserOrders } = useOrderHistory();

  if (!user) {
    return (
      <div className="bg-white p-8 rounded-lg shadow-md max-w-2xl mx-auto">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">Profile</h2>
        <p className="text-gray-600">Please log in to view your profile.</p>
      </div>
    );
  }

  // Get orders for the current user from localStorage
  const userOrders = getUserOrders(user.id);

  return (
    <div className="bg-white p-8 rounded-lg shadow-md max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Your Profile</h2>
      <div className="space-y-4">
        <div>
          <label className="block text-gray-700 mb-1">Name</label>
          <p className="text-gray-900">{user.name || 'Not provided'}</p>
        </div>
        <div>
          <label className="block text-gray-700 mb-1">Email</label>
          <p className="text-gray-900">{user.email}</p>
        </div>
        
        {/* Order History Section */}
        <OrderHistory
          orders={userOrders}
          onOrderSelect={setSelectedOrder}
        />
        
        <div className="pt-4">
          <button
            onClick={logout}
            className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded"
          >
            Logout
          </button>
        </div>
      </div>
      
      {/* Order Details Modal */}
      {selectedOrder && (
        <OrderDetails
          order={selectedOrder}
          onClose={() => setSelectedOrder(null)}
        />
      )}
    </div>
  );
};

export default Profile;