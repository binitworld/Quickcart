import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaSearch, FaUser, FaShoppingCart, FaBars } from 'react-icons/fa';
import { debounce } from 'lodash'; // Install lodash if not already installed

const Navbar = ({ user, logout, cart }) => {
  const [showMenu, setShowMenu] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const menuRef = useRef(null);
  const navigate = useNavigate();

  const toggleMenu = () => {
    setShowMenu(!showMenu);
  };

  // Close menu when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setShowMenu(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [menuRef]);

  const handleSearch = debounce((term) => {
    console.log('Searching for:', term);
    navigate('/');
  }, 300);

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    handleSearch(value);
  };

  return (
    <nav className="bg-gradient-to-r from-gray-900 via-gray-800 to-black border-b border-gray-700 sticky top-0 z-50">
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
              <FaShoppingCart className="text-xl text-neon-green hover:text-neon-pink transition-colors" />
              {cart.length > 0 && (
                <span className="absolute top-0 right-0 bg-neon-pink text-black text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {cart.reduce((total, item) => total + item.quantity, 0)}
                </span>
              )}
            </Link>

            {/* User Menu */}
            {user ? (
              <div className="relative" ref={menuRef}>
                <button
                  className="flex items-center p-2 hover:bg-gray-700 rounded-full transition-all"
                  onClick={toggleMenu}
                >
                  <FaUser className="text-xl text-neon-green mr-2 hover:text-neon-blue transition-colors" />
                  <span className="hidden md:block">{user.name}</span>
                </button>

                {showMenu && (
                  <div className="absolute right-0 mt-2 w-48 bg-gray-900 border border-gray-800 rounded-md shadow-lg py-1 z-50">
                    <button
                      onClick={logout}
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