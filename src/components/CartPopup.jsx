import { useState, useEffect } from 'react';
import { FaShoppingCart, FaTimes } from 'react-icons/fa';

const CartPopup = ({ onClose, onNavigate }) => {
  const [isLoading, setIsLoading] = useState(false);
  
  // Auto close after 10 seconds if user doesn't interact
  useEffect(() => {
    const timeout = setTimeout(() => {
      onClose();
    }, 10000);
    
    return () => clearTimeout(timeout);
  }, [onClose]);
  
  const handleNavigate = () => {
    setIsLoading(true);
    // Simulate loading state
    setTimeout(() => {
      onNavigate();
    }, 800);
  };
  
  return (
    <div className="fixed bottom-8 right-8 z-50 max-w-md w-full sm:w-96 bg-gray-900 border border-neon-green shadow-lg rounded-lg p-5 neon-shadow animate-fadeIn">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-neon-green flex items-center">
          <FaShoppingCart className="mr-2" />
          Complete Your Purchase
        </h3>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-white"
        >
          <FaTimes size={20} />
        </button>
      </div>
      
      <p className="text-gray-300 mb-5">
        Items have been added to your cart! Complete your purchase now for the best deals.
      </p>
      
      <button
        onClick={handleNavigate}
        className={`w-full py-3 rounded-md text-black bg-neon-green font-semibold flex justify-center items-center transition-all ${
          isLoading ? 'opacity-75' : 'hover:bg-opacity-80'
        }`}
        disabled={isLoading}
      >
        {isLoading ? (
          <div className="flex items-center">
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Processing...
          </div>
        ) : (
          "View Cart & Checkout"
        )}
      </button>
    </div>
  );
};

export default CartPopup;