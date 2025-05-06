import { useState } from 'react';
import { FaFilter, FaTimes, FaArrowDown, FaArrowUp } from 'react-icons/fa';

const FilterOptions = ({ onApplyFilters, initialFilters = {}, filterOptions, neonColor = 'neon-green' }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [filters, setFilters] = useState(initialFilters);
  
  const toggleFilter = () => {
    setIsOpen(!isOpen);
  };
  
  const handleReset = () => {
    setFilters({});
  };
  
  const handleApply = () => {
    onApplyFilters(filters);
    setIsOpen(false);
  };
  
  const handleFilterChange = (category, value) => {
    setFilters(prevFilters => {
      // If it's already selected, remove it
      if (prevFilters[category] === value) {
        const newFilters = { ...prevFilters };
        delete newFilters[category];
        return newFilters;
      }
      
      // Otherwise add/update it
      return {
        ...prevFilters,
        [category]: value
      };
    });
  };
  
  const handleCheckboxChange = (category, value) => {
    setFilters(prevFilters => {
      const currentValues = prevFilters[category] || [];
      
      // If already selected, remove it
      if (currentValues.includes(value)) {
        return {
          ...prevFilters,
          [category]: currentValues.filter(v => v !== value)
        };
      }
      
      // Otherwise add it
      return {
        ...prevFilters,
        [category]: [...currentValues, value]
      };
    });
  };
  
  return (
    <div className="relative mb-6">
      {/* Filter Button */}
      <button
        onClick={toggleFilter}
        className={`flex items-center px-4 py-2 border border-${neonColor} rounded-md hover:bg-gray-800`}
      >
        <FaFilter className={`mr-2 text-${neonColor}`} />
        <span className={`text-${neonColor}`}>Filter</span>
      </button>
      
      {/* Filter Dropdown */}
      {isOpen && (
        <div className="absolute top-12 left-0 z-40 w-64 md:w-80 bg-gray-900 border border-gray-800 rounded-md shadow-lg p-4">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-white">Filters</h3>
            <button
              onClick={toggleFilter}
              className="text-gray-400 hover:text-white"
            >
              <FaTimes />
            </button>
          </div>
          
          {/* Filter Categories */}
          <div className="space-y-4">
            {filterOptions.map((category) => (
              <div key={category.name} className="border-b border-gray-800 pb-3">
                <h4 className="text-white mb-2">{category.label}</h4>
                
                {category.type === 'radio' && (
                  <div className="space-y-2">
                    {category.options.map((option) => (
                      <label key={option.value} className="flex items-center">
                        <input
                          type="radio"
                          name={category.name}
                          checked={filters[category.name] === option.value}
                          onChange={() => handleFilterChange(category.name, option.value)}
                          className="mr-2"
                        />
                        <span className="text-gray-300">{option.label}</span>
                      </label>
                    ))}
                  </div>
                )}
                
                {category.type === 'checkbox' && (
                  <div className="space-y-2">
                    {category.options.map((option) => (
                      <label key={option.value} className="flex items-center">
                        <input
                          type="checkbox"
                          checked={(filters[category.name] || []).includes(option.value)}
                          onChange={() => handleCheckboxChange(category.name, option.value)}
                          className="mr-2"
                        />
                        <span className="text-gray-300">{option.label}</span>
                      </label>
                    ))}
                  </div>
                )}
                
                {category.type === 'sort' && (
                  <div className="space-y-2">
                    {category.options.map((option) => (
                      <label key={option.value} className="flex items-center">
                        <input
                          type="radio"
                          name={category.name}
                          checked={filters[category.name] === option.value}
                          onChange={() => handleFilterChange(category.name, option.value)}
                          className="mr-2"
                        />
                        <span className="flex items-center text-gray-300">
                          {option.value.includes('asc') ? <FaArrowUp className="mr-1" /> : <FaArrowDown className="mr-1" />}
                          {option.label}
                        </span>
                      </label>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
          
          {/* Action Buttons */}
          <div className="flex justify-between mt-4 pt-3 border-t border-gray-800">
            <button
              onClick={handleReset}
              className="px-3 py-1 text-gray-300 hover:text-white"
            >
              Reset
            </button>
            <button
              onClick={handleApply}
              className={`px-4 py-1 bg-${neonColor} text-black rounded-md hover:bg-opacity-80`}
            >
              Apply
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default FilterOptions;