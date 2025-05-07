import { useState, useEffect, useRef } from 'react';
import { FiSearch, FiFilter, FiShoppingCart, FiHeart, FiX, FiChevronDown, FiMenu } from 'react-icons/fi';
import ProductCard from '../components/ProductCard';
import Pagination from '../components/Pagination';
import CartPopup from '../components/CartPopup';
import Notification from '../components/Notification';
import FilterOptions from '../components/FilterOptions';
import { productService, cartService } from '../services/api';

// Featured categories with images
const categories = [
  { id: 'men', name: 'Men', image: '/src/assets/categories/men.jpg', section: 'men' },
  { id: 'women', name: 'Women', image: '/src/assets/categories/women.jpg', section: 'women' },
  { id: 'kids', name: 'Kids', image: '/src/assets/categories/kids.jpg', section: 'kids' },
  { id: 'accessories', name: 'Accessories', image: '/src/assets/categories/accessories.jpg', section: 'accessories' },
];

const LandingPage = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState('');
  const [notificationType, setNotificationType] = useState('success');
  const [showCartPopup, setShowCartPopup] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [showFilter, setShowFilter] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeSortOption, setActiveSortOption] = useState('featured');
  const [wishlist, setWishlist] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [cart, setCart] = useState([]);
  const filterRef = useRef(null);
  const productsPerPage = 8;

  // User data simulation - replace with actual auth context later
  const user = {
    loggedIn: false,
    age: 25,
    gender: 'male'
  };

  // Close filter when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (filterRef.current && !filterRef.current.contains(event.target)) {
        setShowFilter(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [filterRef]);

  // Load products from API
  useEffect(() => {
    fetchProducts();
  }, []);

  // Fetch products with optional filters
  const fetchProducts = async (filters = {}) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const fetchedProducts = await productService.getProducts(filters);
      setProducts(fetchedProducts);
      filterProductsBasedOnUser(fetchedProducts);
    } catch (err) {
      console.error('Failed to fetch products:', err);
      setError('Failed to load products. Please try again later.');
      setProducts([]);
      setFilteredProducts([]);
    } finally {
      setIsLoading(false);
    }
  };

  // Filter products based on user data
  const filterProductsBasedOnUser = (allProducts) => {
    if (!user.loggedIn) {
      // Show random mix if not logged in
      setFilteredProducts(allProducts);
      return;
    }

    let filtered = [...allProducts];
    
    if (user.age < 10) {
      // Show kids products for young users
      filtered = allProducts.filter(product => product.ageGroup === 'kids');
    } else if (user.gender === 'male') {
      // Show men's products first for male users
      const menProducts = allProducts.filter(product => product.section === 'men');
      const otherProducts = allProducts.filter(product => product.section !== 'men');
      filtered = [...menProducts, ...otherProducts];
    } else if (user.gender === 'female') {
      // Show women's products first for female users
      const womenProducts = allProducts.filter(product => product.section === 'women');
      const otherProducts = allProducts.filter(product => product.section !== 'women');
      filtered = [...womenProducts, ...otherProducts];
    }
    
    setFilteredProducts(filtered);
  };

  // Handle search functionality with debounce
  const handleSearch = (e) => {
    const query = e.target.value.toLowerCase();
    setSearchQuery(query);
    
    clearTimeout(window.searchTimeout);
    window.searchTimeout = setTimeout(() => {
      if (query.trim() === '') {
        filterProductsBasedOnUser(products);
        return;
      }
      
      const results = products.filter(
        product => 
          product.title.toLowerCase().includes(query) || 
          product.description.toLowerCase().includes(query)
      );
      
      setFilteredProducts(results);
      setCurrentPage(1); // Reset to first page when searching
    }, 300); // Debounce for better performance
  };

  // Add to cart functionality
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
  
  
  // Helper function to show notifications
  const showNotificationWithMessage = (message, type = 'success') => {
    setNotificationMessage(message);
    setNotificationType(type);
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 3000);
  };

  // Toggle wishlist
  const toggleWishlist = (productId) => {
    if (wishlist.includes(productId)) {
      setWishlist(wishlist.filter(id => id !== productId));
      showNotificationWithMessage('Removed from wishlist', 'info');
    } else {
      setWishlist([...wishlist, productId]);
      showNotificationWithMessage('Added to wishlist', 'success');
    }
  };

  // Filter by category
  const filterByCategory = (category) => {
    setActiveCategory(category);
    setCurrentPage(1); // Reset to first page
    
    if (category === 'all') {
      fetchProducts();
      return;
    }
    
    // Get the section value from the categories array
    const selectedCategory = categories.find(cat => cat.id === category);
    if (selectedCategory) {
      fetchProducts({ section: selectedCategory.section });
    }
  };

  // Sort products
  const sortProducts = (option) => {
    setActiveSortOption(option);
    let sorted = [...filteredProducts];
    
    switch (option) {
      case 'price-low':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        sorted.sort((a, b) => b.rating - a.rating);
        break;
      case 'discount':
        sorted.sort((a, b) => {
          const discountA = (a.originalPrice - a.price) / a.originalPrice;
          const discountB = (b.originalPrice - b.price) / b.originalPrice;
          return discountB - discountA;
        });
        break;
      default: // 'featured'
        filterProductsBasedOnUser(products);
        return;
    }
    
    setFilteredProducts(sorted);
  };

  // Pagination logic
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  // Handle page change
  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    // Smooth scroll to products section
    document.getElementById('products-section').scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-800 to-pink-700 text-white">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="container mx-auto py-12 px-4">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Discover <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-yellow-400">Fashion</span> That Fits Your Style
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Explore our curated collection of trending styles with up to 50% off. Quality fashion delivered to your doorstep.
            </p>
            
            {/* Main Search Bar */}
            <div className="flex items-center justify-center mb-8 relative" ref={filterRef}>
              <div className="relative flex items-center w-full max-w-lg">
                <input
                  type="text"
                  placeholder="Search for products..."
                  className="w-full px-5 py-4 rounded-full bg-gray-800 bg-opacity-70 backdrop-filter backdrop-blur-lg border border-gray-700 focus:outline-none focus:ring-2 focus:ring-pink-500 text-white text-lg"
                  value={searchQuery}
                  onChange={handleSearch}
                  aria-label="Search products"
                />
                <FiSearch className="absolute right-5 text-gray-400" size={20} />
              </div>
              <button 
                className="ml-2 p-4 bg-gray-800 bg-opacity-70 backdrop-filter backdrop-blur-lg rounded-full hover:bg-opacity-100 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-pink-500"
                onClick={() => setShowFilter(!showFilter)}
                aria-label="Filter options"
              >
                <FiFilter size={20} className="text-pink-400" />
              </button>
              
              {/* Enhanced Filter Options */}
              {showFilter && (
                <div className="absolute top-full mt-2 right-0 w-full md:w-72 bg-gray-900 bg-opacity-90 backdrop-filter backdrop-blur-lg rounded-lg shadow-xl p-4 z-10 border border-gray-800">
                  <div className="mb-4">
                    <h3 className="text-lg font-semibold mb-2 text-pink-400">Sort By</h3>
                    <div className="space-y-2">
                      {['featured', 'price-low', 'price-high', 'rating', 'discount'].map((option) => {
                        const labels = {
                          'featured': 'Featured',
                          'price-low': 'Price: Low to High',
                          'price-high': 'Price: High to Low',
                          'rating': 'Highest Rated',
                          'discount': 'Biggest Discount'
                        };
                        
                        return (
                          <button
                            key={option}
                            className={`block w-full text-left px-3 py-2 rounded ${
                              activeSortOption === option 
                                ? 'bg-pink-500 bg-opacity-20 text-pink-400' 
                                : 'hover:bg-gray-800'
                            }`}
                            onClick={() => sortProducts(option)}
                          >
                            {labels[option]}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold mb-2 text-pink-400">Categories</h3>
                    <div className="space-y-2">
                      <button
                        className={`block w-full text-left px-3 py-2 rounded ${
                          activeCategory === 'all' 
                            ? 'bg-pink-500 bg-opacity-20 text-pink-400' 
                            : 'hover:bg-gray-800'
                        }`}
                        onClick={() => filterByCategory('all')}
                      >
                        All Products
                      </button>
                      {categories.map((category) => (
                        <button
                          key={category.id}
                          className={`block w-full text-left px-3 py-2 rounded ${
                            activeCategory === category.id 
                              ? 'bg-pink-500 bg-opacity-20 text-pink-400' 
                              : 'hover:bg-gray-800'
                          }`}
                          onClick={() => filterByCategory(category.id)}
                        >
                          {category.name}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      
      {/* Category Highlights */}
      <div className="container mx-auto px-4 mb-12">
        <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">Shop by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map(category => (
            <div 
              key={category.id} 
              className="relative rounded-lg overflow-hidden group cursor-pointer"
              onClick={() => filterByCategory(category.id)}
            >
              <div className="aspect-w-1 aspect-h-1 bg-gray-800">
                {/* Replace with actual images */}
                <div className="w-full h-full bg-gray-700 flex items-center justify-center">
                  <span className="text-xl">{category.name}</span>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-70 group-hover:opacity-90 transition-opacity"></div>
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <h3 className="text-lg md:text-xl font-bold text-white">{category.name}</h3>
                <p className="text-sm text-gray-300 hidden md:block">Explore Collection</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Active filters / sorting info */}
      <div className="container mx-auto px-4 mb-6" id="products-section">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold">
              {activeCategory === 'all' ? 'All Products' : categories.find(c => c.id === activeCategory)?.name}
              {searchQuery && ` • Results for "${searchQuery}"`}
            </h2>
            <p className="text-gray-300 text-sm">
              Showing {filteredProducts.length} products
            </p>
          </div>
          
          {/* Sort options (mobile) */}
          <div className="relative md:hidden">
            <button className="flex items-center space-x-1 bg-gray-800 bg-opacity-50 px-4 py-2 rounded-lg">
              <span>Sort By</span>
              <FiChevronDown />
            </button>
          </div>
          
          {/* Sort options (desktop) */}
          <div className="hidden md:flex items-center space-x-2 text-sm">
            <span className="text-gray-400">Sort by:</span>
            {['featured', 'price-low', 'price-high', 'rating', 'discount'].map((option) => {
              const labels = {
                'featured': 'Featured',
                'price-low': 'Price: Low to High',
                'price-high': 'Price: High to Low',
                'rating': 'Highest Rated',
                'discount': 'Biggest Discount'
              };
              
              return (
                <button
                  key={option}
                  className={`px-3 py-1 rounded-full ${
                    activeSortOption === option 
                      ? 'bg-pink-500 text-white' 
                      : 'text-gray-300 hover:bg-gray-800'
                  }`}
                  onClick={() => sortProducts(option)}
                >
                  {labels[option]}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Error State */}
      {error && (
        <div className="container mx-auto px-4 py-12">
          <div className="bg-red-500 bg-opacity-20 border border-red-500 rounded-lg p-4 text-center">
            <p className="text-red-100">{error}</p>
            <button 
              onClick={() => fetchProducts()}
              className="mt-4 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
            >
              Try Again
            </button>
          </div>
        </div>
      )}

      {/* Loading State */}
      {isLoading ? (
        <div className="container mx-auto px-4 py-20">
          <div className="flex flex-col items-center justify-center">
            <div className="w-16 h-16 border-4 border-gray-300 border-t-pink-500 rounded-full animate-spin mb-4"></div>
            <p className="text-gray-300">Loading products...</p>
          </div>
        </div>
      ) : (
        <>
          {/* Product Grid */}
          <div className="container mx-auto px-4 mb-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {currentProducts.map(product => (
                <div 
                  key={product.id}
                  className="bg-gray-900 bg-opacity-60 backdrop-filter backdrop-blur-lg rounded-lg overflow-hidden shadow-lg transform hover:translate-y-2 transition-all duration-300"
                >
                  {/* Product Card */}
                  <div className="relative">
                    {/* Discount badge */}
                    {product.discount && (
                      <div className="absolute top-2 left-2 bg-pink-500 text-white text-xs font-bold px-2 py-1 rounded">
                        {product.discount} OFF
                      </div>
                    )}
                    
                    {/* Wishlist button */}
                    <button 
                      className="absolute top-2 right-2 p-2 bg-gray-900 bg-opacity-50 rounded-full hover:bg-pink-500 transition-colors"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleWishlist(product.id);
                      }}
                      aria-label={`${wishlist.includes(product.id) ? 'Remove from' : 'Add to'} wishlist`}
                    >
                      <FiHeart 
                        size={18} 
                        className={wishlist.includes(product.id) ? 'text-pink-500 fill-current' : 'text-white'} 
                      />
                    </button>
                    
                    {/* Product image */}
                    <div className="aspect-w-1 aspect-h-1 bg-gray-800">
                      {/* Product image from backend */}
                      <img 
                        src={product.image} 
                        alt={product.title}
                        className="object-cover w-full h-48"
                        onError={(e) => {
                          // Fallback if image doesn't load
                          e.target.src = '/src/assets/placeholder.jpg';
                          e.target.onerror = null;
                        }}
                      />
                    </div>
                  </div>
                  
                  {/* Product details */}
                  <div className="p-4">
                    <h3 className="font-medium text-lg mb-1">{product.title}</h3>
                    <p className="text-gray-400 text-sm mb-2 line-clamp-2">{product.description}</p>
                    
                    {/* Rating */}
                    <div className="flex items-center mb-3">
                      <div className="flex">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <svg 
                            key={star}
                            className={`w-4 h-4 ${
                              star <= Math.floor(product.rating) 
                                ? 'text-yellow-400' 
                                : star <= product.rating
                                ? 'text-yellow-400' 
                                : 'text-gray-500'
                            }`}
                            fill="currentColor" 
                            viewBox="0 0 20 20"
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118l-2.8-2.034c-.784-.57-.38-1.81.588-1.81h3.462a1 1 0 00.95-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                      <span className="text-gray-400 text-xs ml-2">({product.reviews})</span>
                    </div>
                    
                    {/* Price */}
                    <div className="flex items-baseline mb-4">
                      <span className="text-xl font-bold">₹{product.price}</span>
                      {product.originalPrice && (
                        <span className="text-gray-400 text-sm line-through ml-2">₹{product.originalPrice}</span>
                      )}
                    </div>
                    
                    {/* Size options */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {product.size.map(size => (
                        <button 
                          key={size}
                          className="px-2 py-1 text-xs border border-gray-700 rounded hover:border-pink-500 hover:text-pink-500 transition-colors"
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                    
                    {/* Add to cart button */}
                    <button 
                      onClick={() => addToCart(product)}
                      className="w-full py-2 px-4 bg-gradient-to-r from-pink-500 to-purple-600 rounded-lg text-white font-medium hover:from-pink-600 hover:to-purple-700 transition-colors focus:outline-none focus:ring-2 focus:ring-pink-500 focus:ring-opacity-50 flex items-center justify-center"
                    >
                      <FiShoppingCart className="mr-2" size={16} />
                      Add to Cart
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Empty state */}
            {filteredProducts.length === 0 && (
              <div className="text-center py-16 bg-gray-900 bg-opacity-60 backdrop-filter backdrop-blur-lg rounded-lg">
                <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h3 className="mt-2 text-xl font-medium text-gray-100">No products found</h3>
                <p className="mt-1 text-gray-400">Try adjusting your search or filter to find what you're looking for.</p>
                <button 
                  onClick={() => {
                    setSearchQuery('');
                    filterByCategory('all');
                  }}
                  className="mt-4 px-4 py-2 border border-pink-500 text-pink-500 rounded-lg hover:bg-pink-500 hover:text-white transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            )}

            {/* Pagination */}
            {filteredProducts.length > productsPerPage && (
              <div className="mt-12">
                <Pagination 
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={handlePageChange}
                />
              </div>
            )}
          </div>
        </>
      )}

      {/* Featured Section */}
      <div className="bg-gray-900 py-16 mb-12">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 text-center">Why Shop With Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-gray-800 bg-opacity-50 rounded-lg">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-pink-500 bg-opacity-20 flex items-center justify-center">
                <svg className="w-8 h-8 text-pink-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Fast Delivery</h3>
              <p className="text-gray-400">Get your products delivered to your doorstep within 24-48 hours.</p>
            </div>
            <div className="text-center p-6 bg-gray-800 bg-opacity-50 rounded-lg">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-purple-500 bg-opacity-20 flex items-center justify-center">
                <svg className="w-8 h-8 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Secure Payment</h3>
              <p className="text-gray-400">All transactions are processed through secure payment gateways.</p>
            </div>
            <div className="text-center p-6 bg-gray-800 bg-opacity-50 rounded-lg">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-blue-500 bg-opacity-20 flex items-center justify-center">
                <svg className="w-8 h-8 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Easy Returns</h3>
              <p className="text-gray-400">Not satisfied? Return within 30 days for a full refund.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Newsletter Subscription */}
      <div className="container mx-auto px-4 mb-16">
        <div className="bg-gradient-to-r from-purple-800 to-pink-700 rounded-xl overflow-hidden shadow-xl">
          <div className="p-8 md:p-12">
            <div className="md:flex md:items-center md:justify-between">
              <div className="md:w-2/3 mb-6 md:mb-0">
                <h2 className="text-2xl md:text-3xl font-bold mb-2">Subscribe to our Newsletter</h2>
                <p className="text-gray-200">Stay updated with the latest trends and exclusive offers.</p>
              </div>
              <div className="md:w-1/3">
                <form className="flex">
                  <input
                    type="email"
                    placeholder="Your email address"
                    className="flex-1 px-4 py-3 rounded-l-lg bg-gray-800 bg-opacity-50 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-pink-500 text-white"
                    required
                  />
                  <button
                    type="submit"
                    className="px-4 py-3 bg-pink-500 text-white font-medium rounded-r-lg hover:bg-pink-600 transition-colors"
                  >
                    Subscribe
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer
      <footer className="bg-gray-900 py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4 text-white">QuickCart</h3>
              <p className="text-gray-400 mb-4">Your one-stop destination for all your fashion needs.</p>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <span className="sr-only">Facebook</span>
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                    <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                  </svg>
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <span className="sr-only">Instagram</span>
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                    <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
                  </svg>
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <span className="sr-only">Twitter</span>
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                  </svg>
                </a>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4 text-white">Quick Links</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-pink-400 transition-colors">Home</a></li>
                <li><a href="#" className="text-gray-400 hover:text-pink-400 transition-colors">Shop</a></li>
                <li><a href="#" className="text-gray-400 hover:text-pink-400 transition-colors">Categories</a></li>
                <li><a href="#" className="text-gray-400 hover:text-pink-400 transition-colors">Wishlist</a></li>
                <li><a href="#" className="text-gray-400 hover:text-pink-400 transition-colors">My Account</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4 text-white">Customer Service</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-pink-400 transition-colors">Contact Us</a></li>
                <li><a href="#" className="text-gray-400 hover:text-pink-400 transition-colors">FAQs</a></li>
                <li><a href="#" className="text-gray-400 hover:text-pink-400 transition-colors">Shipping Policy</a></li>
                <li><a href="#" className="text-gray-400 hover:text-pink-400 transition-colors">Returns & Exchanges</a></li>
                <li><a href="#" className="text-gray-400 hover:text-pink-400 transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4 text-white">Contact Info</h3>
              <ul className="space-y-2 text-gray-400">
                <li className="flex items-start">
                  <svg className="h-5 w-5 text-pink-400 mr-2 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span>123 Fashion Street, Design District, 10001</span>
                </li>
                <li className="flex items-start">
                  <svg className="h-5 w-5 text-pink-400 mr-2 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span>+1 (555) 123-4567</span>
                </li>
                <li className="flex items-start">
                  <svg className="h-5 w-5 text-pink-400 mr-2 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span>support@quickcart.com</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-gray-800 text-center text-gray-400 text-sm">
            <p>&copy; {new Date().getFullYear()} QuickCart. All rights reserved.</p>
          </div>
        </div>
      </footer> */}

      {/* Notifications */}
      {showNotification && (
        <Notification 
          message={notificationMessage}
          type={notificationType}
          onClose={() => setShowNotification(false)}
        />
      )}

      {/* Cart Popup */}
      {showCartPopup && (
        <CartPopup 
          cart={cart}
          onClose={() => setShowCartPopup(false)}
          onViewCart={() => {
            // Navigate to cart page
            console.log('Navigating to cart');
            setShowCartPopup(false);
          }}
        />
      )}

      {/* Back to top button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-6 right-6 p-3 rounded-full bg-pink-500 text-white shadow-lg hover:bg-pink-600 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:ring-opacity-50 transition-all"
        aria-label="Back to top"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
      </button>
    </div>
  );
};

export default LandingPage;