import { useState, useEffect } from 'react';
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LandingPage from './pages/LandingPage';
import MensPage from './pages/MensPage';
import WomensPage from './pages/WomensPage';
import KidsPage from './pages/KidsPage';
import CheckoutPage from './pages/CheckoutPage';
import PaymentGateway from './pages/PaymentGateway';
import AuthPage from './pages/AuthPage';
import CartPopup from './components/CartPopup';
import Notification from './components/Notification';

function App() {
  const [user, setUser] = useState(null);
  const [cart, setCart] = useState([]);
  const [showCartPopup, setShowCartPopup] = useState(false);
  const [notification, setNotification] = useState({ show: false, message: '', type: '' });
  const location = useLocation();
  const navigate = useNavigate();

  // Check if user is logged in (from localStorage)
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  // Add to cart function
  const addToCart = (product) => {
    setCart(prevCart => {
      // Check if product already exists in cart
      const existingProductIndex = prevCart.findIndex(item => item.id === product.id && item.size === product.size);
      
      if (existingProductIndex >= 0) {
        // If product exists, increase quantity
        const updatedCart = [...prevCart];
        updatedCart[existingProductIndex].quantity += 1;
        
        // Show notification
        showNotification('Item quantity updated in cart!', 'success');
        
        return updatedCart;
      } else {
        // If product doesn't exist, add new item
        const updatedCart = [...prevCart, { ...product, quantity: 1 }];
        
        // Show notification
        showNotification('Item added to cart!', 'success');
        
        // Show cart popup after 15 seconds
        setTimeout(() => {
          setShowCartPopup(true);
        }, 15000);
        
        return updatedCart;
      }
    });
  };

  // Remove from cart function
  const removeFromCart = (productId, size) => {
    setCart(prevCart => prevCart.filter(item => !(item.id === productId && item.size === size)));
    showNotification('Item removed from cart!', 'info');
  };

  // Update quantity function
  const updateQuantity = (productId, size, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(productId, size);
      return;
    }
    
    setCart(prevCart => 
      prevCart.map(item => 
        (item.id === productId && item.size === size) 
          ? { ...item, quantity: newQuantity } 
          : item
      )
    );
    showNotification('Cart updated!', 'success');
  };

  // Show notification function
  const showNotification = (message, type) => {
    setNotification({ show: true, message, type });
    setTimeout(() => {
      setNotification({ show: false, message: '', type: '' });
    }, 3000);
  };

  // Login function
  const login = (userData) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
    showNotification('Login successful!', 'success');
  };

  // Logout function
  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    showNotification('Logged out successfully!', 'info');
  };

  // Handle cart popup close
  const closeCartPopup = () => {
    setShowCartPopup(false);
  };

  // Handle cart popup navigation
  const navigateToCheckout = () => {
    setShowCartPopup(false);
    navigate('/checkout');
  };

  return (
    <div className="flex flex-col min-h-screen bg-black text-white">
      <Navbar user={user} logout={logout} cart={cart} />
      
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<LandingPage user={user} addToCart={addToCart} />} />
          <Route path="/mens" element={<MensPage addToCart={addToCart} />} />
          <Route path="/womens" element={<WomensPage addToCart={addToCart} />} />
          <Route path="/kids" element={<KidsPage user={user} addToCart={addToCart} />} />
          <Route path="/checkout" element={<CheckoutPage cart={cart} updateQuantity={updateQuantity} removeFromCart={removeFromCart} />} />
          <Route path="/payment" element={<PaymentGateway cart={cart} total={cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)} />} />
          <Route path="/auth" element={<AuthPage login={login} />} />
        </Routes>
      </main>
      
      <Footer />
      
      {showCartPopup && (
        <CartPopup 
          onClose={closeCartPopup} 
          onNavigate={navigateToCheckout}
        />
      )}
      
      {notification.show && (
        <Notification 
          message={notification.message} 
          type={notification.type} 
        />
      )}
    </div>
  );
}

export default App;