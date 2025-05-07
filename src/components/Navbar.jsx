import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaSearch, FaUser, FaShoppingCart, FaBars } from 'react-icons/fa';
import { debounce } from 'lodash';

const Navbar = ({ user, logout, cart }) => {
  const [showMenu, setShowMenu] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const menuRef = useRef(null);
  const userMenuRef = useRef(null);
  const navigate = useNavigate();

  const toggleMenu = () => {
    setShowMenu(!showMenu);
    setShowUserMenu(false); // Close user menu when opening main menu
  };

  const toggleUserMenu = () => {
    setShowUserMenu(!showUserMenu);
    setShowMenu(false); // Close main menu when opening user menu
  };

  // Extract first name to display as avatar
  const getFirstName = () => {
    if (!user || !user.username) return "";
    // Extract first name from username or use first letter
    return user.username.split(' ')[0];
  };

  // DEBUG: Log user status on component mount and when user changes
  useEffect(() => {
    console.log("Navbar user state:", user);
  }, [user]);

  // Close menus when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setShowMenu(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setShowUserMenu(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [menuRef, userMenuRef]);

  const handleSearch = debounce((term) => {
    console.log('Searching for:', term);
    navigate('/');
  }, 300);

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    handleSearch(value);
  };

  // Check if user is truly logged in with all required properties
  const isUserLoggedIn = user && user.isLoggedIn && user.username;

  return (
    <nav className="bg-gradient-to-r from-gray-900 via-gray-800 to-white border-b border-gray-700 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <span className="text-2xl font-bold text-neon-green neon-text hover:text-neon-blue transition-colors">
              QuickCart
            </span>
          </Link>

          {/* Search Bar (Center) */}
          <div className="hidden md:block flex-1 mx-8">
            <form className="flex">
              <input
                type="text"
                placeholder="Search for products..."
                className="w-full py-1 px-3 bg-gray-800 border border-gray-700 focus:border-neon-green focus:outline-none rounded-l-md text-white placeholder-gray-400"
                value={searchTerm}
                onChange={handleSearchChange}
              />
              <button
                type="button"
                className="px-4 bg-gray-800 border border-gray-700 border-l-0 rounded-r-md hover:bg-neon-green hover:text-black transition-all"
              >
                <FaSearch />
              </button>
            </form>
          </div>

          {/* Right Side Items */}
          <div className="flex items-center">
            {/* Cart Icon */}
            <Link to="/checkout" className="relative mr-4 p-2 hover:bg-gray-700 rounded-full transition-all">
              <FaShoppingCart className="text-xl text-neon-blue hover:text-neon-pink transition-colors" />
              {cart && cart.length > 0 && (
                <span className="absolute top-0 right-0 bg-neon-pink text-black text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {cart.reduce((total, item) => total + item.quantity, 0)}
                </span>
              )}
            </Link>

            {/* User Menu - Displayed after login */}
            {isUserLoggedIn ? (
              <div className="relative" ref={userMenuRef}>
                <button
                  className="flex items-center space-x-2 p-2 hover:bg-gray-700 rounded-md transition-all"
                  onClick={toggleUserMenu}
                >
                  {/* User Avatar - Circular with first name initial or first name */}
                  <div className="w-8 h-8 rounded-full bg-neon-green flex items-center justify-center text-black font-bold">
                    {getFirstName().charAt(0).toUpperCase()}
                  </div>
                  <span className="hidden md:block text-indigo">{getFirstName()}</span>
                </button>

                {showUserMenu && (
                  <div className="absolute right-0 mt-2 w-48 bg-gray-900 border border-gray-800 rounded-md shadow-lg py-1 z-50">
                    <div className="px-4 py-2 border-b border-gray-800">
                      <p className="text-indigo font-bold">{user.username}</p>
                    </div>
                    <Link
                      to="/profile"
                      className="block w-full text-left px-4 py-2 text-white hover:bg-gray-800 hover:text-neon-blue transition-all"
                      onClick={() => setShowUserMenu(false)}
                    >
                      My Profile
                    </Link>
                    <Link
                      to="/orders"
                      className="block w-full text-left px-4 py-2 text-white hover:bg-gray-800 hover:text-neon-blue transition-all"
                      onClick={() => setShowUserMenu(false)}
                    >
                      My Orders
                    </Link>
                    <button
                      onClick={() => {
                        logout();
                        setShowUserMenu(false);
                      }}
                      className="block w-full text-left px-4 py-2 text-white hover:bg-gray-800 hover:text-neon-red transition-all"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link
                to="/auth"
                className="p-2 border border-neon-green text-neon-green rounded hover:bg-neon-green hover:text-black transition-all"
              >
                Login / Register
              </Link>
            )}

            {/* Hamburger Menu */}
            <div className="relative ml-4" ref={menuRef}>
              <button
                className="p-2 hover:bg-gray-700 rounded-full transition-all"
                onClick={toggleMenu}
              >
                <FaBars className="text-xl text-neon-green hover:text-neon-gold transition-colors" />
              </button>

              {showMenu && (
                <div className="absolute right-0 mt-2 w-48 bg-gray-900 border border-gray-800 rounded-md shadow-lg py-1 z-50">
                  <Link
                    to="/mens"
                    className="block px-4 py-2 text-white border-l-4 border-neon-gold hover:bg-gray-800 hover:text-neon-gold transition-all"
                    onClick={() => setShowMenu(false)}
                  >
                    Men's Collection
                  </Link>
                  <Link
                    to="/womens"
                    className="block px-4 py-2 text-white border-l-4 border-neon-pink hover:bg-gray-800 hover:text-neon-pink transition-all"
                    onClick={() => setShowMenu(false)}
                  >
                    Women's Collection
                  </Link>
                  <Link
                    to="/kids"
                    className="block px-4 py-2 text-white border-l-4 border-neon-blue hover:bg-gray-800 hover:text-neon-blue transition-all"
                    onClick={() => setShowMenu(false)}
                  >
                    Kids' Collection
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;