import { useState, useEffect } from 'react';
import { FiSearch, FiFilter, FiShoppingCart } from 'react-icons/fi';
import ProductCard from '../components/ProductCard';
import Pagination from '../components/Pagination';
import CartPopup from '../components/CartPopup';
import FilterOptions from '../components/FilterOptions';
import Notification from '../components/Notification';
import { productService } from '../services/api';

const KidsPage = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilter, setShowFilter] = useState(false);
  const [showCartPopup, setShowCartPopup] = useState(false);
  const [notification, setNotification] = useState({ show: false, message: '' });
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(3);
  const [cart, setCart] = useState([]);
  const [selectedGender, setSelectedGender] = useState('all');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const productsPerPage = 8;

  const filterOptions = {
    gender: ['All', 'Boy', 'Girl'],
    ageGroups: ['0-2 years', '3-6 years', '7-10 years'],
    categories: ['T-shirt', 'Dress', 'Bottom', 'Footwear', 'Accessories', 'Uniform'],
    priceRanges: [
      { label: 'Under ₹500', value: [0, 500] },
      { label: '₹500 - ₹1000', value: [500, 1000] },
      { label: 'Above ₹1000', value: [1000, Infinity] }
    ]
  };

  useEffect(() => {
    const fetchProducts = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const fetchedProducts = await productService.getProducts({ section: 'kids' });
        setProducts(fetchedProducts);
        setFilteredProducts(fetchedProducts);
        setTotalPages(Math.ceil(fetchedProducts.length / productsPerPage));
      } catch (error) {
        console.error('Failed to fetch kids products:', error);
        setError('Failed to load products. Please try again later.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchProducts();
  }, []);

  useEffect(() => {
    if (cart.length > 0) {
      const timer = setTimeout(() => {
        setShowCartPopup(true);
        setTimeout(() => setShowCartPopup(false), 5000);
      }, 15000);
      return () => clearTimeout(timer);
    }
  }, [cart]);

  const handleSearch = (e) => {
    const query = e.target.value.toLowerCase();
    setSearchQuery(query);
    
    if (query.trim() === '') {
      filterByGender(selectedGender);
    } else {
      let filtered = products;
      if (selectedGender !== 'all') {
        filtered = filtered.filter(product => 
          product.gender.toLowerCase() === selectedGender.toLowerCase()
        );
      }
      filtered = filtered.filter(product => 
        product.title.toLowerCase().includes(query) || 
        product.description.toLowerCase().includes(query)
      );
      setFilteredProducts(filtered);
    }
  };

  const filterByGender = (gender) => {
    setSelectedGender(gender);
    if (gender === 'all') {
      setFilteredProducts(products);
    } else {
      const filtered = products.filter(product => 
        product.gender.toLowerCase() === gender.toLowerCase()
      );
      setFilteredProducts(filtered);
    }
  };

  const addToCart = async (productId, quantity) => {
    // Retrieve the authentication token from storage (e.g., localStorage)
    const token = localStorage.getItem('authToken');
  
    try {
      const response = await fetch('/cart/cart/add', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}` // Include the token in the Authorization header
        },
        body: JSON.stringify({
          productId: productId,
          quantity: quantity
        })
      });
  
      if (!response.ok) {
        if (response.status === 401) {
          // Handle unauthorized error (e.g., redirect to login)
          console.error('Unauthorized: Please log in.');
          window.location.href = '/login';
          return;
        }
        throw new Error('Failed to add item to cart');
      }
  
      const data = await response.json();
      console.log('Item added to cart:', data);
    } catch (error) {
      console.error('Error:', error.message);
    }
  };
  


  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleApplyFilter = (filters) => {
    let filtered = [...products];
    if (filters.gender && filters.gender !== 'All') {
      filtered = filtered.filter(product => 
        product.gender.toLowerCase() === filters.gender.toLowerCase()
      );
      setSelectedGender(filters.gender.toLowerCase());
    } else {
      setSelectedGender('all');
    }
    if (filters.ageGroups && filters.ageGroups.length > 0) {
      filtered = filtered.filter(product => 
        filters.ageGroups.includes(product.ageGroup)
      );
    }
    if (filters.categories && filters.categories.length > 0) {
      filtered = filtered.filter(product => 
        filters.categories.some(cat => product.category.toLowerCase() === cat.toLowerCase())
      );
    }
    if (filters.priceRange) {
      const [min, max] = filters.priceRange;
      filtered = filtered.filter(product => 
        product.discountedPrice >= min && product.discountedPrice <= max
      );
    }
    setFilteredProducts(filtered);
    setShowFilter(false);
  };

  return (
    <div className="bg-black min-h-screen text-white">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-600 inline-block">
          Kids Collection
        </h1>
        <div className="flex space-x-4 mb-6">
          <button 
            className={`px-6 py-2 rounded-full transition-all ${
              selectedGender === 'all' 
                ? 'bg-gradient-to-r from-cyan-500 to-purple-500 text-white' 
                : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
            }`}
            onClick={() => filterByGender('all')}
          >
            All Kids
          </button>
          <button 
            className={`px-6 py-2 rounded-full transition-all ${
              selectedGender === 'boy' 
                ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white' 
                : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
            }`}
            onClick={() => filterByGender('boy')}
          >
            Boys
          </button>
          <button 
            className={`px-6 py-2 rounded-full transition-all ${
              selectedGender === 'girl' 
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white' 
                : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
            }`}
            onClick={() => filterByGender('girl')}
          >
            Girls
          </button>
        </div>
        <div className="flex items-center justify-between mb-8 bg-gray-900 p-4 rounded-lg">
          <div className="relative flex-1 max-w-xl">
            <input
              type="text"
              placeholder="Search for kids clothing..."
              className="w-full pl-10 pr-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-cyan-500 text-white"
              value={searchQuery}
              onChange={handleSearch}
            />
            <FiSearch className="absolute left-3 top-3 text-gray-400" />
          </div>
          <div className="flex items-center ml-4 space-x-4">
            <button 
              className="flex items-center space-x-1 px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition-all border border-cyan-500"
              onClick={() => setShowFilter(!showFilter)}
            >
              <FiFilter className="text-cyan-500" />
              <span>Filter</span>
            </button>
            <div className="relative">
              <FiShoppingCart className="text-2xl text-cyan-500" />
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 w-5 h-5 flex items-center justify-center bg-cyan-500 text-black text-xs rounded-full">
                  {cart.length}
                </span>
              )}
            </div>
          </div>
        </div>
        {showFilter && (
          <FilterOptions 
            options={filterOptions} 
            onApply={handleApplyFilter} 
            onClose={() => setShowFilter(false)}
            accentColor="cyan"
          />
        )}
        {isLoading ? (
          <div className="flex justify-center items-center h-64">
            <div className="w-16 h-16 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : error ? (
          <div className="text-center py-16 text-red-500">{error}</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredProducts.length > 0 ? (
              filteredProducts.map(product => (
                <ProductCard 
                  key={product.id}
                  product={product}
                  onAddToCart={() => addToCart(product)}
                  accentColor={product.gender === 'boy' ? 'blue' : 'purple'}
                  showAgeGroup={true}
                />
              ))
            ) : (
              <p className="col-span-4 text-center text-gray-400 py-10">No products found matching your criteria.</p>
            )}
          </div>
        )}
        <div className="mt-12">
          <Pagination 
            currentPage={currentPage} 
            totalPages={totalPages} 
            onPageChange={handlePageChange}
            accentColor="cyan"
          />
        </div>
      </div>
      {showCartPopup && (
        <CartPopup onCheckout={() => window.location.href = '/checkout'} accentColor="cyan" />
      )}
      {notification.show && (
        <Notification message={notification.message} accentColor="cyan" />
      )}
    </div>
  );
};

export default KidsPage;