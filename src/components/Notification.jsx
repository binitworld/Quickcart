import { useState, useEffect } from 'react';
import { FaCheckCircle, FaInfoCircle, FaExclamationTriangle, FaTimes } from 'react-icons/fa';

const Notification = ({ message, type = 'info' }) => {
  const [isVisible, setIsVisible] = useState(true);
  
  useEffect(() => {
    // Auto hide after 3 seconds
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 3000);
    
    return () => clearTimeout(timer);
  }, []);
  
  // If not visible, don't render
  if (!isVisible) return null;
  
  // Define styling based on notification type
  const getTypeStyles = () => {
    switch (type) {
      case 'success':
        return {
          bg: 'bg-green-900 bg-opacity-90 border-green-500',
          icon: <FaCheckCircle className="text-green-400" size={20} />
        };
      case 'error':
        return {
          bg: 'bg-red-900 bg-opacity-90 border-red-500',
          icon: <FaExclamationTriangle className="text-red-400" size={20} />
        };
      case 'warning':
        return {
          bg: 'bg-yellow-900 bg-opacity-90 border-yellow-500',
          icon: <FaExclamationTriangle className="text-yellow-400" size={20} />
        };
      case 'info':
      default:
        return {
          bg: 'bg-gray-900 bg-opacity-90 border-neon-blue',
          icon: <FaInfoCircle className="text-neon-blue" size={20} />
        };
    }
  };
  
  const { bg, icon } = getTypeStyles();
  
  return (
    <div className={`fixed top-5 right-5 z-50 max-w-md w-full sm:w-96 ${bg} border shadow-lg rounded-lg p-4 animate-slideInRight`}>
      <div className="flex items-start">
        <div className="flex-shrink-0 mr-3">
          {icon}
        </div>
        <div className="flex-1">
          <p className="text-white">{message}</p>
        </div>
        <button 
          onClick={() => setIsVisible(false)}
          className="text-gray-400 hover:text-white ml-2"
        >
          <FaTimes size={16} />
        </button>
      </div>
    </div>
  );
};

export default Notification;