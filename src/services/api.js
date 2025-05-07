// services/api.js
import axios from 'axios';

const API_URL = 'https://quickcart-backend-ecru.vercel.app/';

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add a request interceptor to include auth token when available
api.interceptors.request.use(
  (config) => {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    if (user.token) {
      config.headers.Authorization = `Bearer ${user.token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Auth services
export const authService = {
  login: async (username, password) => {
    try {
      const response = await api.post('/auth/login', { username, password });
      if (response.data.access_token) {
        // Save user data to local storage with token
        const userData = {
          username,
          token: response.data.access_token,
          isLoggedIn: true
        };
        localStorage.setItem('user', JSON.stringify(userData));
      }
      return response.data;
    } catch (error) {
      throw error.response ? error.response.data : new Error('Login failed');
    }
  },
  
  register: async (userData) => {
    try {
      const response = await api.post('/auth/register', userData);
      if (response.data) {
        // Automatically log in after registration
        return authService.login(userData.username, userData.password);
      }
      return response.data;
    } catch (error) {
      // Extract the specific error message from the API response
      if (error.response && error.response.data) {
        // Handle FastAPI error format
        const errorMessage = error.response.data.detail || 'Registration failed';
        throw new Error(errorMessage);
      }
      throw new Error('Registration failed: Network error');
    }
  },
  checkUsernameAvailability: async (username) => {
    try {
      const response = await api.get(`/auth/check-username/${username}`);
      return response.data;
    } catch (error) {
      console.error('Error checking username:', error);
      return { exists: false }; // Default to allowing submission
    }
  },
  
  checkEmailAvailability: async (email) => {
    try {
      const response = await api.get(`/auth/check-email/${email}`);
      return response.data;
    } catch (error) {
      console.error('Error checking email:', error);
      return { exists: false }; // Default to allowing submission
    }
  },
  logout: () => {
    localStorage.removeItem('user');
  },
  
  getCurrentUser: () => {
    return JSON.parse(localStorage.getItem('user') || '{}');
  }
};

// Product services
export const productService = {
  getProducts: async (filters = {}) => {
    try {
      // Convert filters object to URL params
      const params = new URLSearchParams();
      
      // Map frontend filter names to backend parameter names
      const filterMapping = {
        category: 'category',
        section: 'section',
        gender: 'gender',
        ageGroup: 'ageGroup'
      };
      
      Object.entries(filters).forEach(([key, value]) => {
        if (value && filterMapping[key]) {
          params.append(filterMapping[key], value);
        }
      });
      
      const response = await api.get(`/products/products?${params.toString()}`);
      
      // Transform backend data format to match frontend expectations
      return response.data.map(product => ({
        id: product._id,
        title: product.title,
        description: product.description,
        price: product.discountedPrice,
        originalPrice: product.originalPrice,
        discount: product.discount,
        image: `/src/assets/${product.image}`, // Construct the image path
        category: product.category,
        section: product.section,
        size: product.sizes,
        rating: product.rating || 0,
        reviews: Math.floor(Math.random() * 100) + 10, // Generate a random number of reviews
        material: product.material,
        gender: product.gender,
        ageGroup: product.ageGroup
      }));
    } catch (error) {
      console.error('Error fetching products:', error);
      throw error.response ? error.response.data : new Error('Failed to fetch products');
    }
  },
  
  getProductById: async (productId) => {
    try {
      const response = await api.get(`/products/products/${productId}`);
      
      // Transform backend data format to match frontend expectations
      const product = response.data;
      return {
        id: product._id,
        title: product.title,
        description: product.description,
        price: product.discountedPrice,
        originalPrice: product.originalPrice,
        discount: product.discount,
        image: `/src/assets/${product.image}`, // Construct the image path
        category: product.category,
        section: product.section,
        size: product.sizes,
        rating: product.rating || 0,
        reviews: Math.floor(Math.random() * 100) + 10, // Generate a random number of reviews
        material: product.material,
        gender: product.gender,
        ageGroup: product.ageGroup
      };
    } catch (error) {
      console.error('Error fetching product details:', error);
      throw error.response ? error.response.data : new Error('Failed to fetch product');
    }
  }
};

// Cart services
export const cartService = {
  getCart: async () => {
    try {
      const response = await api.get('/cart/cart');
      return response.data;
    } catch (error) {
      throw error.response ? error.response.data : new Error('Failed to fetch cart');
    }
  },
  
  addToCart: async (item) => {
    try {
      const response = await api.post('/cart/cart/add', item);
      return response.data;
    } catch (error) {
      throw error.response ? error.response.data : new Error('Failed to add item to cart');
    }
  },
  
  removeFromCart: async (productId) => {
    try {
      const response = await api.post('/cart/cart/remove', { product_id: productId });
      return response.data;
    } catch (error) {
      throw error.response ? error.response.data : new Error('Failed to remove item from cart');
    }
  }
};

export default api;