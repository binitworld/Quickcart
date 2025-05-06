import { useState, useEffect } from 'react';
import { FiSearch, FiFilter, FiShoppingCart } from 'react-icons/fi';
import ProductCard from '../components/ProductCard';
import Pagination from '../components/Pagination';
import CartPopup from '../components/CartPopup';
import Notification from '../components/Notification';
import FilterOptions from '../components/FilterOptions';

// Mock data for men's products - replace with API call later
const mockMensProducts = [
  {
    id: 1,
    title: 'Classic Fit T-Shirt',
    description: 'Premium cotton t-shirt with classic fit',
    price: 599,
    originalPrice: 899,
    discount: '30%',
    image: '/src/assets/men/tshirt1.jpg',
    category: 'tshirt',
    size: ['S', 'M', 'L', 'XL', 'XXL']
  },
  {
    id: 2,
    title: 'Slim Fit Jeans',
    description: 'Comfortable slim fit jeans for casual wear',
    price: 1299,
    originalPrice: 1799,
    discount: '25%',
    image: '/src/assets/men/jeans1.jpg',
    category: 'pant',
    size: ['30', '32', '34', '36']
  },
  {
    id: 3,
    title: 'Formal Shirt',
    description: 'Elegant formal shirt for professional occasions',
    price: 899,
    originalPrice: 1299,
    discount: '30%',
    image: '/src/assets/men/shirt1.jpg',
    category: 'shirt',
    size: ['S', 'M', 'L', 'XL']
  },
  {
    id: 4,
    title: 'Casual Sneakers',
    description: 'Comfortable sneakers for daily wear',
    price: 1499,
    originalPrice: 1999,
    discount: '25%',
    image: '/src/assets/men/shoes1.jpg',
    category: 'shoes',
    size: ['7', '8', '9', '10', '11']
  },
  {
    id: 5,
    title: 'Graphic Print T-Shirt',
    description: 'Trendy graphic print t-shirt for the modern man',
    price: 699,
    originalPrice: 999,
    discount: '30%',
    image: '/src/assets/men/tshirt2.jpg',
    category: 'tshirt',
    size: ['S', 'M', 'L', 'XL']
  },
  {
    id: 6,
    title: 'Straight Fit Chinos',
    description: 'Classic straight fit chinos for a smart casual look',
    price: 1099,
    originalPrice: 1599,
    discount: '30%',
    image: '/src/assets/men/pant1.jpg',
    category: 'pant',
    size: ['30', '32', '34', '36', '38']
  },
  {
    id: 7,
    title: 'Running Shoes',
    description: 'Lightweight running shoes with excellent grip',
    price: 1999,
    originalPrice: 2999,
    discount: '33%',
    image: '/src/assets/men/shoes2.jpg',
    category: 'shoes',
    size: ['8', '9', '10', '11']
  },
  {
    id: 8,
    title: 'Checkered Casual Shirt',
    description: 'Stylish checkered shirt for a smart casual look',
    price: 799,
    originalPrice: 1199,
    discount: '33%',
    image: '/src/assets/men/shirt2.jpg',
    category: 'shirt',
    size: ['S', 'M', 'L', 'XL', 'XXL']
  },
  // Add more men's products as needed
];

const MensPage = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showNotification, setShowNotification] = useState(false);
  const [showCartPopup, setShowCartPopup] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [showFilter, setShowFilter] = useState(false);
  const [activeFilters, setActiveFilters] = useState({
    category: [],
    size: [],
    priceRange: { min: 0, max: 5000 }
  });
  const productsPerPage = 8;

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setProducts(mockMensProducts);
      setFilteredProducts(mockMensProducts);
    }, 500);
  }, []);

  // Handle search functionality
  const handleSearch = (e) => {
    const query = e.target.value.toLowerCase();
    setSearchQuery(query);
    
    if (query.trim() === '') {
      applyFilters(products, activeFilters);
      return;
    }
    
    const results = products.filter(
      product => 
        product.title.toLowerCase().includes(query) || 
        product.description.toLowerCase().includes(query)
    );
    
    applyFilters(results, activeFilters);
  };

  // Apply filters function
  const applyFilters = (productList, filters) => {
    let filtered = [...productList];
    
    // Filter by category
    if (filters.category.length > 0) {
      filtered = filtered.filter(product => 
        filters.category.includes(product.category)
      );
    }
    
    // Filter by size
    if (filters.size.length > 0) {
      filtered = filtered.filter(product => 
        product.size.some(s => filters.size.includes(s))
      );
    }
    
    // Filter by price
    filtered = filtered.filter(product => 
      product.price >= filters.priceRange.min && 
      product.price <= filters.priceRange.max
    );
    
    setFilteredProducts(filtered);
  };

  // Handle filter changes
  const handleFilterChange = (newFilters) => {
    const updatedFilters = { ...activeFilters, ...newFilters };
    setActiveFilters(updatedFilters);
    applyFilters(products, updatedFilters);
  };

  // Add to cart functionality
  const handleAddToCart = (product) => {
    // This would connect to your cart context/state management
    console.log('Added to cart:', product);
    
    // Show notification
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 3000);
    
    // Show cart popup after 15 seconds
    setTimeout(() => {
      setShowCartPopup(true);
      setTimeout(() => setShowCartPopup(false), 5000);
    }, 15000);
  };

  // Pagination logic
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  // Handle page change
  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo(0, 0);
  };

  // Available filter options
  const categoryOptions = ['shirt', 'tshirt', 'pant', 'shoes'];
  const sizeOptions = ['S', 'M', 'L', 'XL', 'XXL', '30', '32', '34', '36', '38', '7', '8', '9', '10', '11'];

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="container mx-auto py-8 px-4">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600">
            Men's Collection
          </h1>
          <p className="text-lg text-gray-300 mb-6">
            Discover the latest trends in men's fashion with amazing discounts
          </p>
          
          {/* Search Bar */}
          <div className="flex items-center justify-center mb-8">
            <div className="relative flex items-center w-full max-w-md">
              <input
                type="text"
                placeholder="Search in men's collection..."
                className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-yellow-500 text-white"
                value={searchQuery}
                onChange={handleSearch}
              />
              <FiSearch className="absolute right-4 text-gray-400" size={20} />
            </div>
            <button 
              className="ml-2 p-3 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors"
              onClick={() => setShowFilter(!showFilter)}
            >
              <FiFilter size={20} className="text-yellow-400" />
            </button>
          </div>
          
          {/* Filter Options */}
          {showFilter && (
            <div className="mb-8 p-4 bg-gray-900 rounded-lg border border-gray-800">
              <h3 className="text-xl font-semibold mb-4 text-yellow-400">Filters</h3>
              
              {/* Category filter */}
              <div className="mb-4">
                <h4 className="font-medium mb-2 text-left">Category</h4>
                <div className="flex flex-wrap gap-2">
                  {categoryOptions.map(category => (
                    <button
                      key={category}
                      className={`px-3 py-1 rounded-full text-sm ${
                        activeFilters.category.includes(category)
                          ? 'bg-yellow-500 text-black'
                          : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                      }`}
                      onClick={() => {
                        const newCategories = activeFilters.category.includes(category)
                          ? activeFilters.category.filter(c => c !== category)
                          : [...activeFilters.category, category];
                        handleFilterChange({ category: newCategories });
                      }}
                    >
                      {category.charAt(0).toUpperCase() + category.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Size filter */}
              <div className="mb-4">
                <h4 className="font-medium mb-2 text-left">Size</h4>
                <div className="flex flex-wrap gap-2">
                  {sizeOptions.map(size => (
                    <button
                      key={size}
                      className={`px-3 py-1 rounded-full text-sm ${
                        activeFilters.size.includes(size)
                          ? 'bg-yellow-500 text-black'
                          : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                      }`}
                      onClick={() => {
                        const newSizes = activeFilters.size.includes(size)
                          ? activeFilters.size.filter(s => s !== size)
                          : [...activeFilters.size, size];
                        handleFilterChange({ size: newSizes });
                      }}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Price Range filter */}
              <div className="mb-4">
                <h4 className="font-medium mb-2 text-left">Price Range</h4>
                <div className="flex items-center gap-4">
                  <div className="w-full">
                    <input
                      type="range"
                      min="0"
                      max="5000"
                      step="100"
                      value={activeFilters.priceRange.max}
                      onChange={(e) => {
                        handleFilterChange({
                          priceRange: {
                            ...activeFilters.priceRange,
                            max: parseInt(e.target.value)
                          }
                        });
                      }}
                      className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-yellow-500"
                    />
                    <div className="flex justify-between mt-2">
                      <span>₹{activeFilters.priceRange.min}</span>
                      <span>₹{activeFilters.priceRange.max}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Clear all filters button */}
              <button
                className="px-4 py-2 bg-gray-800 text-yellow-400 rounded hover:bg-gray-700 transition-colors"
                onClick={() => {
                  setActiveFilters({
                    category: [],
                    size: [],
                    priceRange: { min: 0, max: 5000 }
                  });
                  setFilteredProducts(products);
                }}
              >
                Clear All Filters
              </button>
            </div>
          )}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {currentProducts.map(product => (
            <ProductCard 
              key={product.id}
              product={product}
              onAddToCart={() => handleAddToCart(product)}
              accentColor="yellow"
            />
          ))}
        </div>

        {/* Empty state */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-16">
            <p className="text-xl text-gray-400">No products match your search criteria</p>
          </div>
        )}

        {/* Pagination */}
        {filteredProducts.length > productsPerPage && (
          <div className="mt-12">
            <Pagination 
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
              accentColor="yellow"
            />
          </div>
        )}
      </div>

      {/* Notifications */}
      {showNotification && (
        <Notification 
          message="Product added to cart successfully!"
          type="success"
          onClose={() => setShowNotification(false)}
        />
      )}

      {/* Cart Popup */}
      {showCartPopup && (
        <CartPopup 
          onClose={() => setShowCartPopup(false)}
          onViewCart={() => {
            // Navigate to cart page
            console.log('Navigating to cart');
            setShowCartPopup(false);
          }}
        />
      )}
    </div>
  );
};

export default MensPage;