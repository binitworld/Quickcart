import { Link } from 'react-router-dom';
import { FaFacebook, FaTwitter, FaInstagram, FaYoutube, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-gray-900 border-t border-gray-700 pt-10 pb-6">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold mb-4 text-teal-400">QuickCart</h3>
            <p className="text-gray-300 mb-4">
              Your one-stop destination for trendy fashion across all age groups and genders.
              Shop with confidence and style at QuickCart.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-teal-400">
                <FaFacebook size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-teal-400">
                <FaTwitter size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-teal-400">
                <FaInstagram size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-teal-400">
                <FaYoutube size={20} />
              </a>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-teal-300">Shop</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/mens" className="text-gray-300 hover:text-teal-400">Men's Collection</Link>
              </li>
              <li>
                <Link to="/womens" className="text-gray-300 hover:text-teal-400">Women's Collection</Link>
              </li>
              <li>
                <Link to="/kids" className="text-gray-300 hover:text-teal-400">Kids' Collection</Link>
              </li>
              <li>
                <Link to="/" className="text-gray-300 hover:text-teal-400">New Arrivals</Link>
              </li>
              <li>
                <Link to="/" className="text-gray-300 hover:text-teal-400">Trending</Link>
              </li>
            </ul>
          </div>
          
          {/* Help & Support */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-teal-300">Help & Support</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-300 hover:text-teal-400">FAQ</a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-teal-400">Shipping Info</a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-teal-400">Return Policy</a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-teal-400">Track Order</a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-teal-400">Contact Us</a>
              </li>
            </ul>
          </div>
          
          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-teal-300">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <FaMapMarkerAlt className="text-teal-400 mt-1 mr-3" />
                <span className="text-gray-300">123 Fashion Street, Clothing City, Style Country</span>
              </li>
              <li className="flex items-center">
                <FaPhone className="text-teal-400 mr-3" />
                <span className="text-gray-300">+91 9876543210</span>
              </li>
              <li className="flex items-center">
                <FaEnvelope className="text-teal-400 mr-3" />
                <span className="text-gray-300">support@quickcart.com</span>
              </li>
            </ul>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-8 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © {new Date().getFullYear()} QuickCart. All rights reserved.
            </p>
            <div className="flex space-x-4 mt-4 md:mt-0">
              <a href="#" className="text-gray-300 hover:text-teal-400 text-sm">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-300 hover:text-teal-400 text-sm">
                Terms of Service
              </a>
              <a href="#" className="text-gray-300 hover:text-teal-400 text-sm">
                Sitemap
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;