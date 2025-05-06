import { useState, useEffect } from 'react';
import { FiSearch, FiFilter, FiShoppingCart } from 'react-icons/fi';
import ProductCard from '../components/ProductCard';
import Pagination from '../components/Pagination';
import CartPopup from '../components/CartPopup';
import FilterOptions from '../components/FilterOptions';
import Notification from '../components/Notification';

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
  const productsPerPage = 8;

  // Mock women's clothing data
  const mockWomensProducts = [
    {
      id: 'w1',
      title: 'Floral Summer Dress',
      description: 'Beautiful floral pattern dress for summer season',
      originalPrice: 2499,
      discountedPrice: 1749,
      discount: '30%',
      image: '/src/assets/women/dress1.jpg',
      category: 'dress',
      sizes: ['S', 'M', 'L', 'XL'],
      material: 'Cotton Blend'
    },
    {
      id: 'w2',
      title: 'Designer Kurti',
      description: 'Elegant designer kurti with embroidery work',
      originalPrice: 1899,
      discountedPrice: 1329,
      discount: '30%',
      image: '/src/assets/women/kurti1.jpg',
      category: 'kurti',
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      material: 'Cotton'
    },
    {
      id: 'w3',
      title: 'Denim Jeans',
      description: 'Comfortable high-waist denim jeans for daily wear',
      originalPrice: 1999,
      discountedPrice: 1599,
      discount: '20%',
      image: '/src/assets/women/jeans1.jpg',
      category: 'jeans',
      sizes: ['28', '30', '32', '34'],
      material: 'Denim'
    },
    {
      id: 'w4',
      title: 'Casual Top',
      description: 'Stylish casual top for everyday wear',
      originalPrice: 999,
      discountedPrice: 699,
      discount: '30%',
      image: '/src/assets/women/top1.jpg',
      category: 'top',
      sizes: ['S', 'M', 'L'],
      material: 'Cotton'
    },
    {
      id: 'w5',
      title: 'Stylish Heels',
      description: 'Elegant heels for formal occasions',
      originalPrice: 2499,
      discountedPrice: 1749,
      discount: '30%',
      image: '/src/assets/women/heels1.jpg',
      category: 'footwear',
      sizes: ['5', '6', '7', '8', '9'],
      material: 'Synthetic'
    },
    {
      id: 'w6',
      title: 'Designer Saree',
      description: 'Beautiful designer saree with blouse piece',
      originalPrice: 5999,
      discountedPrice: 4199,
      discount: '30%',
      image: '/src/assets/women/saree1.jpg',
      category: 'saree',
      sizes: ['Free Size'],
      material: 'Silk'
    },
    {
      id: 'w7',
      title: 'Casual Sandals',
      description: 'Comfortable sandals for daily wear',
      originalPrice: 1299,
      discountedPrice: 999,
      discount: '23%',
      image: '/src/assets/women/sandals1.jpg',
      category: 'footwear',
      sizes: ['5', '6', '7', '8'],
      material: 'Synthetic'
    },
    {
      id: 'w8',
      title: 'Cotton Palazzo',
      description: 'Comfortable cotton palazzo for summer',
      originalPrice: 1199,
      discountedPrice: 839,
      discount: '30%',
      image: '/src/assets/women/palazzo1.jpg',
      category: 'bottom',
      sizes: ['S', 'M', 'L', 'XL'],
      material: 'Cotton'
    },
  ];

  // Filter options specific to women's section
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

  // Load products on component mount
  useEffect(() => {
    // In a real app, this would be an API call
    setProducts(mockWomensProducts);
    setFilteredProducts(mockWomensProducts);
  }, []);

  // Show cart popup after item is added to cart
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
    // In a real application, this would trigger a new API call with pagination
  };

  const handleApplyFilter = (filters) => {
    // Apply selected filters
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
      {/* Page header with pink neon accent */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-pink-600 inline-block">
          Women's Collection
        </h1>
        
        {/* Search and filter section */}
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
        
        {/* Filter options panel - visible when filter is clicked */}
        {showFilter && (
          <FilterOptions 
            options={filterOptions} 
            onApply={handleApplyFilter} 
            onClose={() => setShowFilter(false)}
            accentColor="pink"
          />
        )}
        
        {/* Products grid */}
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
        
        {/* Pagination */}
        <div className="mt-12">
          <Pagination 
            currentPage={currentPage} 
            totalPages={totalPages} 
            onPageChange={handlePageChange}
            accentColor="pink"
          />
        </div>
      </div>
      
      {/* Cart popup */}
      {showCartPopup && (
        <CartPopup onCheckout={() => window.location.href = '/checkout'} accentColor="pink" />
      )}
      
      {/* Notification */}
      {notification.show && (
        <Notification message={notification.message} accentColor="pink" />
      )}
    </div>
  );
};

export default WomensPage;