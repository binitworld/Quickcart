import { useState, useEffect } from 'react';
import { FiSearch, FiFilter, FiShoppingCart } from 'react-icons/fi';
import ProductCard from '../components/ProductCard';
import Pagination from '../components/Pagination';
import CartPopup from '../components/CartPopup';
import FilterOptions from '../components/FilterOptions';
import Notification from '../components/Notification';
import { productService } from '../services/api';

const WomensPage = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilter, setShowFilter] = useState(false);
  const [showCartPopup, setShowCartPopup] = useState(false);
  const [notification, setNotification] = useState({ show: false, message: '' });
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(3);
  const [cart, setCart] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const productsPerPage = 8;

  const filterOptions = {
    categories: ['Top', 'Kurti', 'Saree', 'Dress', 'Jeans', 'Palazzo', 'Footwear'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL', '5', '6', '7', '8', '9'],
    priceRanges: [
      { label: 'Under ₹1000', value: [0, 1000] },
      { label: '₹1000 - ₹2000', value: [1000, 2000] },
      { label: '₹2000 - ₹5000', value: [2000, 5000] },
      { label: 'Above ₹5000', value: [5000, Infinity] }
    ]
  };

  useEffect(() => {
    const fetchProducts = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const fetchedProducts = await productService.getProducts({ section: 'women' });
        setProducts(fetchedProducts);
        setFilteredProducts(fetchedProducts);
        setTotalPages(Math.ceil(fetchedProducts.length / productsPerPage));
      } catch (error) {
        console.error('Failed to fetch women\'s products:', error);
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
      setFilteredProducts(products);
    } else {
      const filtered = products.filter(product => 
        product.title.toLowerCase().includes(query) || 
        product.description.toLowerCase().includes(query)
      );
      setFilteredProducts(filtered);
    }
  };

  const handleAddToCart = (product) => {
    setCart([...cart, { ...product, quantity: 1 }]);
    setNotification({
      show: true,
      message: `${product.title} added to cart!`
    });
    setTimeout(() => {
      setNotification({ show: false, message: '' });
    }, 3000);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleApplyFilter = (filters) => {
    let filtered = [...products];
    if (filters.categories.length > 0) {
      filtered = filtered.filter(product => 
        filters.categories.some(cat => product.category.toLowerCase() === cat.toLowerCase())
      );
    }
    if (filters.sizes.length > 0) {
      filtered = filtered.filter(product => 
        product.sizes.some(size => filters.sizes.includes(size))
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
        <h1 className="text-4xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-pink-600 inline-block">
          Women's Collection
        </h1>
        <div className="flex items-center justify-between mb-8 bg-gray-900 p-4 rounded-lg">
          <div className="relative flex-1 max-w-xl">
            <input
              type="text"
              placeholder="Search for women's clothing..."
              className="w-full pl-10 pr-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-pink-500 text-white"
              value={searchQuery}
              onChange={handleSearch}
            />
            <FiSearch className="absolute left-3 top-3 text-gray-400" />
          </div>
          <div className="flex items-center ml-4 space-x-4">
            <button 
              className="flex items-center space-x-1 px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition-all border border-pink-500"
              onClick={() => setShowFilter(!showFilter)}
            >
              <FiFilter className="text-pink-500" />
              <span>Filter</span>
            </button>
            <div className="relative">
              <FiShoppingCart className="text-2xl text-pink-500" />
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 w-5 h-5 flex items-center justify-center bg-pink-500 text-black text-xs rounded-full">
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
            accentColor="pink"
          />
        )}
        {isLoading ? (
          <div className="flex justify-center items-center h-64">
            <div className="w-16 h-16 border-4 border-pink-500 border-t-transparent rounded-full animate-spin"></div>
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
                  onAddToCart={() => handleAddToCart(product)}
                  accentColor="pink"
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
            accentColor="pink"
          />
        </div>
      </div>
      {showCartPopup && (
        <CartPopup onCheckout={() => window.location.href = '/checkout'} accentColor="pink" />
      )}
      {notification.show && (
        <Notification message={notification.message} accentColor="pink" />
      )}
    </div>
  );
};

export default WomensPage;