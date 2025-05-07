import { useState, useEffect } from 'react';
import { FiSearch, FiFilter, FiShoppingCart } from 'react-icons/fi';
import ProductCard from '../components/ProductCard';
import Pagination from '../components/Pagination';
import CartPopup from '../components/CartPopup';
import Notification from '../components/Notification';
import FilterOptions from '../components/FilterOptions';
import { productService } from '../services/api';

const MensPage = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showNotification, setShowNotification] = useState(false);
  const [showCartPopup, setShowCartPopup] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [showFilter, setShowFilter] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeFilters, setActiveFilters] = useState({
    category: [],
    size: [],
    priceRange: { min: 0, max: 5000 }
  });
  const productsPerPage = 8;

  useEffect(() => {
    const fetchProducts = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const fetchedProducts = await productService.getProducts({ section: 'men' });
        setProducts(fetchedProducts);
        setFilteredProducts(fetchedProducts);
      } catch (error) {
        console.error('Failed to fetch men\'s products:', error);
        setError('Failed to load products. Please try again later.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchProducts();
  }, []);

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

  const applyFilters = (productList, filters) => {
    let filtered = [...productList];
    if (filters.category.length > 0) {
      filtered = filtered.filter(product => 
        filters.category.includes(product.category)
      );
    }
    if (filters.size.length > 0) {
      filtered = filtered.filter(product => 
        product.size.some(s => filters.size.includes(s))
      );
    }
    filtered = filtered.filter(product => 
      product.price >= filters.priceRange.min && 
      product.price <= filters.priceRange.max
    );
    setFilteredProducts(filtered);
  };

  const handleFilterChange = (newFilters) => {
    const updatedFilters = { ...activeFilters, ...newFilters };
    setActiveFilters(updatedFilters);
    applyFilters(products, updatedFilters);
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
  
  // // Example usage: Add product with ID '123' and quantity 1 to the cart
  // addToCart('123', 1);

  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo(0, 0);
  };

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
          {showFilter && (
            <div className="mb-8 p-4 bg-gray-900 rounded-lg border border-gray-800">
              <h3 className="text-xl font-semibold mb-4 text-yellow-400">Filters</h3>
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
        {isLoading ? (
          <div className="flex justify-center items-center h-64">
            <div className="w-16 h-16 border-4 border-yellow-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : error ? (
          <div className="text-center py-16 text-red-500">{error}</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {currentProducts.map(product => (
              <ProductCard 
                key={product.id}
                product={product}
                onAddToCart={() => addToCart(product)}
                accentColor="yellow"
              />
            ))}
          </div>
        )}
        {filteredProducts.length === 0 && (
          <div className="text-center py-16">
            <p className="text-xl text-gray-400">No products match your search criteria</p>
          </div>
        )}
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
      {showNotification && (
        <Notification 
          message="Product added to cart successfully!"
          type="success"
          onClose={() => setShowNotification(false)}
        />
      )}
      {showCartPopup && (
        <CartPopup 
          onClose={() => setShowCartPopup(false)}
          onViewCart={() => {
            console.log('Navigating to cart');
            setShowCartPopup(false);
          }}
        />
      )}
    </div>
  );
};

export default MensPage;