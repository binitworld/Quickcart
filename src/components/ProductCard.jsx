import { useState } from 'react';
import { FaShoppingCart } from 'react-icons/fa';

const ProductCard = ({ product, addToCart, theme = 'default' }) => {
  const [selectedSize, setSelectedSize] = useState(product.sizes ? product.sizes[0] : null);
  const [isExpanded, setIsExpanded] = useState(false);
  
  // Determine the theme class based on the theme prop
  const getThemeClass = () => {
    switch (theme) {
      case 'mens':
        return 'hover-neon-gold';
      case 'womens':
        return 'hover-neon-pink';
      case 'kids':
        return 'hover-neon-blue';
      default:
        return 'hover-neon-green';
    }
  };
  
  const themeClass = getThemeClass();
  const discountPercentage = Math.round((product.originalPrice - product.price) / product.originalPrice * 100);
  
  const handleAddToCart = () => {
    if (product.sizes && !selectedSize) {
      alert('Please select a size');
      return;
    }
    
    addToCart({
      ...product,
      size: selectedSize
    });
  };
  
  const toggleExpand = () => {
    setIsExpanded(!isExpanded);
  };
  
  return (
    <div 
      className={`bg-gray-900 rounded-lg overflow-hidden border border-gray-800 transform transition-transform duration-300 ${themeClass}`}
    >
      {/* Product Image */}
      <div className="relative h-56 overflow-hidden">
        <img 
          src={product.image} 
          alt={product.title}
          className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
          onClick={toggleExpand}
        />
        
        {/* Discount Badge */}
        {product.originalPrice > product.price && (
          <div className="absolute top-2 right-2 bg-neon-green text-black text-xs font-bold px-2 py-1 rounded-md">
            {discountPercentage}% OFF
          </div>
        )}
      </div>
      
      {/* Product Details */}
      <div className="p-4">
        <h3 className="text-lg font-semibold text-white mb-1 truncate" onClick={toggleExpand}>
          {product.title}
        </h3>
        
        {/* Expanded Description (Conditional) */}
        {isExpanded ? (
          <p className="text-gray-400 text-sm mb-3">{product.description}</p>
        ) : (
          <p className="text-gray-400 text-sm mb-3 truncate">{product.description}</p>
        )}
        
        {/* Price Section */}
        <div className="flex items-center mb-3">
          <span className="text-white font-bold">₹{product.price.toLocaleString()}</span>
          {product.originalPrice > product.price && (
            <span className="text-gray-500 line-through ml-2 text-sm">₹{product.originalPrice.toLocaleString()}</span>
          )}
        </div>
        
        {/* Size Selection (conditional) */}
        {product.sizes && product.sizes.length > 0 && (
          <div className="mb-3">
            <p className="text-xs text-gray-500 mb-1">Select Size:</p>
            <div className="flex flex-wrap gap-1">
              {product.sizes.map(size => (
                <button
                  key={size}
                  className={`text-xs px-2 py-1 rounded border ${
                    selectedSize === size 
                      ? 'border-neon-green text-neon-green' 
                      : 'border-gray-700 text-gray-400 hover:border-gray-500'
                  }`}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
        )}
        
        {/* Add to Cart Button */}
        <button
          onClick={handleAddToCart}
          className="w-full bg-black border border-neon-green text-neon-green py-2 rounded-md flex items-center justify-center space-x-2 hover:bg-gray-800 transition-colors duration-300"
        >
          <FaShoppingCart />
          <span>Add to Cart</span>
        </button>
      </div>
    </div>
  );
};

export default ProductCard;