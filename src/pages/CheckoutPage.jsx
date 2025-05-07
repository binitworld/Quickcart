import { useState, useEffect } from 'react';
import { FiTrash2, FiPlus, FiMinus, FiChevronDown, FiChevronUp } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import Notification from '../components/Notification';

const CheckoutPage = () => {
  const navigate = useNavigate();
  const [cart, setCart] = useState([]);
  const [expandedItem, setExpandedItem] = useState(null);
  const [notification, setNotification] = useState({ show: false, message: '' });
  const [summary, setSummary] = useState({
    subtotal: 0,
    gst: 0,
    platformFee: 99,
    total: 0
  });

  // Mock cart data - in a real app this would come from a global state or local storage
  const mockCart = [
    {
      id: 'm3',
      title: 'Classic Denim Jeans',
      description: 'Premium quality denim jeans for everyday comfort',
      originalPrice: 2499,
      discountedPrice: 1749,
      discount: '30%',
      image: '/src/assets/men/jeans1.jpg',
      quantity: 1,
      size: 'M',
      material: 'Denim'
    },
    {
      id: 'w2',
      title: 'Designer Kurti',
      description: 'Elegant designer kurti with embroidery work',
      originalPrice: 1899,
      discountedPrice: 1329,
      discount: '30%',
      image: '/src/assets/women/kurti1.jpg',
      quantity: 2,
      size: 'L',
      material: 'Cotton'
    }
  ];

  // Load cart and calculate summary on component mount
  useEffect(() => {
    // In a real app, this would come from context or local storage
    setCart(mockCart);
    calculateSummary(mockCart);
  }, []);

  const calculateSummary = (cartItems) => {
    const subtotal = cartItems.reduce((acc, item) => acc + (item.discountedPrice * item.quantity), 0);
    const gst = subtotal * 0.18; // 18% GST
    
    setSummary({
      subtotal,
      gst,
      platformFee: 99, // Fixed platform fee
      total: subtotal + gst + 99
    });
  };

  const handleQuantityChange = (id, change) => {
    const updatedCart = cart.map(item => {
      if (item.id === id) {
        const newQuantity = Math.max(1, item.quantity + change);
        return { ...item, quantity: newQuantity };
      }
      return item;
    });
    
    setCart(updatedCart);
    calculateSummary(updatedCart);
    
    setNotification({
      show: true,
      message: change > 0 ? 'Quantity increased!' : 'Quantity decreased!'
    });
    
    setTimeout(() => {
      setNotification({ show: false, message: '' });
    }, 3000);
  };

  const handleRemoveItem = (id) => {
    const updatedCart = cart.filter(item => item.id !== id);
    setCart(updatedCart);
    calculateSummary(updatedCart);
    
    setNotification({
      show: true,
      message: 'Item removed from cart!'
    });
    
    setTimeout(() => {
      setNotification({ show: false, message: '' });
    }, 3000);
  };

  const toggleItemDetails = (id) => {
    setExpandedItem(expandedItem === id ? null : id);
  };

  const handleProceedToPayment = () => {
    // In a real app, you would save the cart state to context or local storage
    navigate('/payment');
  };

  return (
    <div className="bg-gradient-to-r from-navy-900 via-gray-800 to-blue min-h-screen text-white">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500">
          Your Shopping Cart
        </h1>
        
        {cart.length > 0 ? (
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Cart items list */}
            <div className="flex-grow">
              <div className="bg-gray-900 rounded-lg overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-800">
                  <h2 className="text-xl font-semibold">Cart Items ({cart.length})</h2>
                </div>
                
                <div className="divide-y divide-gray-800">
                  {cart.map(item => (
                    <div key={item.id} className="p-6">
                      <div className="flex flex-col sm:flex-row">
                        {/* Product image */}
                        <div className="w-full sm:w-24 h-24 mb-4 sm:mb-0 sm:mr-6">
                          <img
                            src={item.image}
                            alt={item.title}
                            className="w-full h-full object-cover rounded-md"
                          />
                        </div>
                        
                        {/* Product details */}
                        <div className="flex-grow">
                          <div className="flex justify-between items-start">
                            <div>
                              <h3 className="font-semibold text-lg">{item.title}</h3>
                              <p className="text-gray-400 text-sm">Size: {item.size}</p>
                            </div>
                            <button 
                              onClick={() => handleRemoveItem(item.id)}
                              className="text-red-500 hover:text-red-400 transition-colors"
                            >
                              <FiTrash2 />
                            </button>
                          </div>
                          
                          <div className="flex justify-between items-center mt-4">
                            <div className="flex items-center border border-gray-700 rounded-md">
                              <button 
                                onClick={() => handleQuantityChange(item.id, -1)}
                                className="px-3 py-1 hover:bg-gray-800 transition-colors"
                              >
                                <FiMinus size={14} />
                              </button>
                              <span className="px-3 py-1">{item.quantity}</span>
                              <button 
                                onClick={() => handleQuantityChange(item.id, 1)}
                                className="px-3 py-1 hover:bg-gray-800 transition-colors"
                              >
                                <FiPlus size={14} />
                              </button>
                            </div>
                            
                            <div className="text-right">
                              <div className="flex items-center">
                                <span className="text-gray-400 line-through text-sm mr-2">
                                  ₹{item.originalPrice}
                                </span>
                                <span className="font-semibold">
                                  ₹{item.discountedPrice}
                                </span>
                              </div>
                              <div className="text-green-500 text-sm">
                                {item.discount} OFF
                              </div>
                            </div>
                          </div>
                          
                          {/* Expand/collapse button */}
                          <button 
                            className="flex items-center text-sm text-blue-500 mt-3 hover:text-blue-400 transition-colors"
                            onClick={() => toggleItemDetails(item.id)}
                          >
                            {expandedItem === item.id ? (
                              <>
                                Hide Details <FiChevronUp className="ml-1" />
                              </>
                            ) : (
                              <>
                                View Details <FiChevronDown className="ml-1" />
                              </>
                            )}
                          </button>
                          
                          {/* Expanded details */}
                          {expandedItem === item.id && (
                            <div className="mt-4 p-4 bg-gray-800 rounded-md">
                              <p className="text-gray-300 text-sm mb-2">{item.description}</p>
                              <p className="text-gray-300 text-sm">Material: {item.material}</p>
                              <p className="text-gray-300 text-sm mt-2">
                                Subtotal: ₹{item.discountedPrice * item.quantity}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Order summary */}
            <div className="lg:w-96">
              <div className="bg-gray-900 rounded-lg overflow-hidden sticky top-8">
                <div className="px-6 py-4 border-b border-gray-800">
                  <h2 className="text-xl font-semibold">Order Summary</h2>
                </div>
                
                <div className="p-6">
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Subtotal</span>
                      <span>₹{summary.subtotal.toFixed(2)}</span>
                    </div>
                    
                    <div className="flex justify-between">
                      <span className="text-gray-400">GST (18%)</span>
                      <span>₹{summary.gst.toFixed(2)}</span>
                    </div>
                    
                    <div className="flex justify-between">
                      <span className="text-gray-400">Platform Fee</span>
                      <span>₹{summary.platformFee.toFixed(2)}</span>
                    </div>
                    
                    <div className="border-t border-gray-800 pt-4 mt-4">
                      <div className="flex justify-between font-semibold">
                        <span>Total</span>
                        <span>₹{summary.total.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                  
                  <button 
                    className="w-full mt-6 py-3 px-4 bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white font-medium rounded-md transition-all relative overflow-hidden group"
                    onClick={handleProceedToPayment}
                  >
                    <span className="relative z-10">Proceed to Payment</span>
                    <span className="absolute inset-0 h-full w-full scale-0 rounded-md transition-all duration-300 group-hover:scale-100 group-hover:bg-white/10"></span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-16 bg-gray-900 rounded-lg">
            <h2 className="text-2xl font-semibold mb-4">Your cart is empty</h2>
            <p className="text-gray-400 mb-8">Looks like you haven't added any items to your cart yet.</p>
            <button 
              onClick={() => navigate('/')}
              className="px-6 py-3 bg-gradient-to-r from-blue-500 to-green-500 text-white font-medium rounded-md hover:from-blue-600 hover:to-green-600 transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>
      
      {/* Notification */}
      {notification.show && (
        <Notification message={notification.message} accentColor="green" />
      )}
    </div>
  );
};

export default CheckoutPage;