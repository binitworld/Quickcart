import { useState, useEffect } from 'react';
import { FiSearch, FiFilter, FiShoppingCart } from 'react-icons/fi';
import ProductCard from '../components/ProductCard';
import Pagination from '../components/Pagination';
import CartPopup from '../components/CartPopup';
import FilterOptions from '../components/FilterOptions';
import Notification from '../components/Notification';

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
  const [selectedGender, setSelectedGender] = useState('all'); // 'all', 'boy', 'girl'
  const productsPerPage = 8;

  // Mock kids' clothing data
  const mockKidsProducts = [
    {
      id: 'k1',
      title: 'Kids Casual T-Shirt',
      description: 'Comfortable cotton t-shirt for everyday wear',
      originalPrice: 699,
      discountedPrice: 489,
      discount: '30%',
      image: '/src/assets/boy/tshirt1.jpg',
      category: 'tshirt',
      gender: 'boy',
      ageGroup: '3-6 years',
      sizes: ['3-4Y', '5-6Y'],
      material: 'Cotton'
    },
    {
      id: 'k2',
      title: 'Girls Party Dress',
      description: 'Beautiful party dress with floral pattern',
      originalPrice: 1299,
      discountedPrice: 909,
      discount: '30%',
      image: '/src/assets/girl/dress1.jpg',
      category: 'dress',
      gender: 'girl',
      ageGroup: '7-10 years',
      sizes: ['7-8Y', '9-10Y'],
      material: 'Polyester'
    },
    {
      id: 'k3',
      title: 'Boys Denim Shorts',
      description: 'Comfortable denim shorts for summer',
      originalPrice: 799,
      discountedPrice: 599,
      discount: '25%',
      image: '/src/assets/boy/shorts1.jpg',
      category: 'shorts',
      gender: 'boy',
      ageGroup: '7-10 years',
      sizes: ['7-8Y', '9-10Y'],
      material: 'Denim'
    },
    {
      id: 'k4',
      title: 'Girls Casual Shoes',
      description: 'Comfortable and stylish shoes for everyday wear',
      originalPrice: 899,
      discountedPrice: 629,
      discount: '30%',
      image: '/src/assets/girl/shoes1.jpg',
      category: 'footwear',
      gender: 'girl',
      ageGroup: '3-6 years',
      sizes: ['3', '4', '5'],
      material: 'Synthetic'
    },
    {
      id: 'k5',
      title: 'Boys School Uniform',
      description: 'Complete school uniform set',
      originalPrice: 1499,
      discountedPrice: 1049,
      discount: '30%',
      image: '/src/assets/boy/uniform1.jpg',
      category: 'uniform',
      gender: 'boy',
      ageGroup: '7-10 years',
      sizes: ['7-8Y', '9-10Y'],
      material: 'Cotton Blend'
    },
    {
      id: 'k6',
      title: 'Girls Leggings',
      description: 'Comfortable cotton leggings for everyday wear',
      originalPrice: 499,
      discountedPrice: 349,
      discount: '30%',
      image: '/src/assets/girl/leggings1.jpg',
      category: 'bottom',
      gender: 'girl',
      ageGroup: '3-6 years',
      sizes: ['3-4Y', '5-6Y'],
      material: 'Cotton'
    },
    {
      id: 'k7',
      title: 'Boys Graphic T-Shirt',
      description: 'Cool graphic t-shirt with superhero print',
      originalPrice: 599,
      discountedPrice: 419,
      discount: '30%',
      image: '/src/assets/boy/tshirt2.jpg',
      category: 'tshirt',
      gender: 'boy',
      ageGroup: '3-6 years',
      sizes: ['3-4Y', '5-6Y'],
      material: 'Cotton'
    },
    {
      id: 'k8',
      title: 'Girls Hair Accessories Set',
      description: 'Colorful hair clips and bands set',
      originalPrice: 399,
      discountedPrice: 279,
      discount: '30%',
      image: '/src/assets/girl/accessories1.jpg',
      category: 'accessories',
      gender: 'girl',
      ageGroup: 'All ages',
      sizes: ['One Size'],
      material: 'Mixed'
    },
  ];

  // Filter options specific to kids' section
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

  // Load products on component mount
  useEffect(() => {
    // In a real app, this would be an API call
    setProducts(mockKidsProducts);
    setFilteredProducts(mockKidsProducts);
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
    
    // Filter by gender if not "all"
    if (filters.gender && filters.gender !== 'All') {
      filtered = filtered.filter(product => 
        product.gender.toLowerCase() === filters.gender.toLowerCase()
      );
      setSelectedGender(filters.gender.toLowerCase());
    } else {
      setSelectedGender('all');
    }
    
    // Filter by age group
    if (filters.ageGroups && filters.ageGroups.length > 0) {
      filtered = filtered.filter(product => 
        filters.ageGroups.includes(product.ageGroup)
      );
    }
    
    // Filter by category
    if (filters.categories && filters.categories.length > 0) {
      filtered = filtered.filter(product => 
        filters.categories.some(cat => product.category.toLowerCase() === cat.toLowerCase())
      );
    }
    
    // Filter by price range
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
      {/* Page header with cyan neon accent for kids section */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-600 inline-block">
          Kids Collection
        </h1>
        
        {/* Gender filter buttons */}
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
        
        {/* Search and filter section */}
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
        
        {/* Filter options panel - visible when filter is clicked */}
        {showFilter && (
          <FilterOptions 
            options={filterOptions} 
            onApply={handleApplyFilter} 
            onClose={() => setShowFilter(false)}
            accentColor="cyan"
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
                accentColor={product.gender === 'boy' ? 'blue' : 'purple'}
                showAgeGroup={true}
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
            accentColor="cyan"
          />
        </div>
      </div>
      
      {/* Cart popup */}
      {showCartPopup && (
        <CartPopup onCheckout={() => window.location.href = '/checkout'} accentColor="cyan" />
      )}
      
      {/* Notification */}
      {notification.show && (
        <Notification message={notification.message} accentColor="cyan" />
      )}
    </div>
  );
};

export default KidsPage;