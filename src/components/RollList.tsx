import React, { useState, useEffect } from 'react';
import type { Roll } from '../types/cart';
import { mockRolls } from '../data/mock-rolls';
import RollModal from './RollModal';
import { useCart } from '../hooks/useCart';

const RollList: React.FC = () => {
  const [rolls, setRolls] = useState<Roll[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedRoll, setSelectedRoll] = useState<Roll | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const { cartItems, addToCart } = useCart();

  useEffect(() => {
    // Simulate API call
    const fetchRolls = async () => {
      try {
        // In a real app, this would be an API call
        await new Promise(resolve => setTimeout(resolve, 500));
        setRolls(mockRolls);
        setLoading(false);
      } catch (err) {
        setError('Failed to load rolls');
        setLoading(false);
      }
    };

    fetchRolls();
  }, []);

  const handleRollClick = (roll: Roll) => {
    setSelectedRoll(roll);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedRoll(null);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
        <strong className="font-bold">Error! </strong>
        <span className="block sm:inline">{error}</span>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">Our Sushi Rolls</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {rolls.map((roll) => (
          <div
            key={roll.id}
            className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 cursor-pointer"
            onClick={() => handleRollClick(roll)}
          >
            {roll.image && (
              <img 
                src={roll.image} 
                alt={roll.name} 
                className="w-full h-48 object-cover"
              />
            )}
            <div className="p-6">
              <div className="flex justify-between items-start">
                <h2 className="text-xl font-bold text-gray-800">{roll.name}</h2>
                <span className="text-lg font-semibold text-blue-600">${roll.price.toFixed(2)}</span>
              </div>
              <p className="mt-2 text-gray-600">{roll.description}</p>
              <div className="mt-4">
                <h3 className="text-sm font-semibold text-gray-700 mb-1">Ingredients:</h3>
                <p className="text-gray-600 text-sm">{roll.ingredients.join(', ')}</p>
              </div>
              <div className="mt-4">
                <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                  {roll.category}
                </span>
              </div>
              <button
                className="mt-4 w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded transition-colors duration-300"
                onClick={(e) => {
                  e.stopPropagation();
                  addToCart(roll);
                }}
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className="fixed top-4 right-4 z-50">
        <button
          className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-full shadow-lg flex items-center"
          onClick={() => setIsCartOpen(true)}
        >
          <svg xmlns="http://www.w3org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
  <path d="M5 13l4 4L19 7" />
</svg>
          Cart ({cartItems.reduce((total, item) => total + item.quantity, 0)})
        </button>
      </div>
      {isCartOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-end">
          <div className="bg-white w-full max-w-md h-full overflow-y-auto shadow-xl">
            <div className="p-4 border-b">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold">Your Cart</h2>
                <button
                  className="text-gray-500 hover:text-gray-700"
                  onClick={() => setIsCartOpen(false)}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
            <div className="p-4">
              {cartItems.length === 0 ? (
                <p className="text-gray-500">Your cart is empty</p>
              ) : (
                <div className="space-y-4">
                  {cartItems.map((item) => (
                    <div key={item.roll.id} className="flex justify-between items-center border-b pb-4">
                      <div>
                        <h3 className="font-semibold">{item.roll.name}</h3>
                        <p className="text-gray-600">${item.roll.price.toFixed(2)} x {item.quantity}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="font-bold">${(item.roll.price * item.quantity).toFixed(2)}</span>
                      </div>
                    </div>
                  ))}
                  <div className="pt-4 border-t">
                    <div className="flex justify-between text-lg font-bold">
                      <span>Total:</span>
                      <span>${cartItems.reduce((total, item) => total + (item.roll.price * item.quantity), 0).toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
      <RollModal
        roll={selectedRoll}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </div>
  );
};

export default RollList;