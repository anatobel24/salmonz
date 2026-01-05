import React from 'react';
import type { Roll } from '../types/roll';

interface RollModalProps {
  roll: Roll | null;
  isOpen: boolean;
  onClose: () => void;
}

const RollModal: React.FC<RollModalProps> = ({ roll, isOpen, onClose }) => {
  if (!isOpen || !roll) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-start mb-4">
            <h2 className="text-2xl font-bold text-gray-800">{roll.name}</h2>
            <button 
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 text-2xl font-bold"
            >
              &times;
            </button>
          </div>
          
          {roll.image && (
            <img 
              src={roll.image} 
              alt={roll.name} 
              className="w-full h-48 object-cover rounded-md mb-4"
            />
          )}
          
          <div className="mb-4">
            <p className="text-gray-700 mb-3">{roll.description}</p>
            <div className="flex justify-between items-center">
              <span className="text-xl font-bold text-blue-600">${roll.price.toFixed(2)}</span>
              <span className="inline-block bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full">
                {roll.category}
              </span>
            </div>
          </div>
          
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Ingredients:</h3>
            <p className="text-gray-600">{roll.ingredients.join(', ')}</p>
          </div>
          
          <div className="flex space-x-3">
            <button className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-4 rounded transition-colors duration-300">
              Add to Cart
            </button>
            <button 
              onClick={onClose}
              className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-3 px-4 rounded transition-colors duration-300"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RollModal;