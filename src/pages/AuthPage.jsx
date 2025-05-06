import { useState, useEffect } from 'react';
import { FiUser, FiMail, FiLock, FiEye, FiEyeOff, FiCheck } from 'react-icons/fi';
import { useNavigate, useLocation } from 'react-router-dom';
import Notification from '../components/Notification';

const AuthPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [captchaText, setCaptchaText] = useState('');
  const [userCaptcha, setUserCaptcha] = useState('');
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState({
    show: false,
    message: '',
    type: ''
  });

  const [loginData, setLoginData] = useState({
    username: '',
    password: ''
  });

  const [signupData, setSignupData] = useState({
    name: '',
    email: '',
    username: '',
    gender: '',
    age: '',
    password: '',
    confirmPassword: ''
  });

  useEffect(() => {
    generateCaptcha();
    // Check if the URL has a specific auth mode
    const params = new URLSearchParams(location.search);
    const mode = params.get('mode');
    if (mode === 'signup') {
      setIsLogin(false);
    }
  }, [location]);

  const generateCaptcha = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let captcha = '';
    for (let i = 0; i < 6; i++) {
      captcha += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setCaptchaText(captcha);
    setUserCaptcha('');
  };

  const handleLoginChange = (e) => {
    const { name, value } = e.target;
    setLoginData({
      ...loginData,
      [name]: value
    });
  };

  const handleSignupChange = (e) => {
    const { name, value } = e.target;
    setSignupData({
      ...signupData,
      [name]: value
    });
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (userCaptcha !== captchaText) {
      setNotification({
        show: true,
        message: 'Invalid captcha. Please try again.',
        type: 'error'
      });
      generateCaptcha();
      return;
    }

    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      
      // Mock successful login
      localStorage.setItem('user', JSON.stringify({
        username: loginData.username,
        isLoggedIn: true,
        gender: 'male', // Default for demo purposes
        age: 30 // Default for demo purposes
      }));

      setNotification({
        show: true,
        message: 'Login successful!',
        type: 'success'
      });

      setTimeout(() => {
        navigate('/');
      }, 1500);
    }, 1000);
  };

  const handleSignup = (e) => {
    e.preventDefault();
    
    // Validate password match
    if (signupData.password !== signupData.confirmPassword) {
      setNotification({
        show: true,
        message: 'Passwords do not match!',
        type: 'error'
      });
      return;
    }

    // Validate captcha
    if (userCaptcha !== captchaText) {
      setNotification({
        show: true,
        message: 'Invalid captcha. Please try again.',
        type: 'error'
      });
      generateCaptcha();
      return;
    }

    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      
      // Mock successful registration
      localStorage.setItem('user', JSON.stringify({
        username: signupData.username,
        name: signupData.name,
        email: signupData.email,
        gender: signupData.gender,
        age: parseInt(signupData.age),
        isLoggedIn: true
      }));

      setNotification({
        show: true,
        message: 'Account created successfully!',
        type: 'success'
      });

      setTimeout(() => {
        navigate('/');
      }, 1500);
    }, 1000);
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="min-h-screen bg-black text-white py-10 px-4 sm:px-6 lg:px-8">
      {notification.show && (
        <Notification 
          message={notification.message} 
          type={notification.type}
          onClose={() => setNotification({...notification, show: false})}
        />
      )}

      <div className="max-w-md mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-neon-green to-neon-blue">
            {isLogin ? 'Login to QuickCart' : 'Create an Account'}
          </h1>
          <p className="mt-2 text-gray-400">
            {isLogin ? 'Welcome back!' : 'Join QuickCart for exclusive deals'}
          </p>
        </div>

        <div className="bg-gray-900 rounded-lg shadow-lg p-6">
          <div className="flex mb-6">
            <button
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-2 text-center transition-all duration-300 ${
                isLogin 
                  ? 'border-b-2 border-neon-green text-neon-green font-medium' 
                  : 'border-b border-gray-700 text-gray-400'
              }`}
            >
              Login
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-2 text-center transition-all duration-300 ${
                !isLogin 
                  ? 'border-b-2 border-neon-pink text-neon-pink font-medium' 
                  : 'border-b border-gray-700 text-gray-400'
              }`}
            >
              Sign Up
            </button>
          </div>

          {isLogin ? (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label htmlFor="username" className="block text-sm font-medium text-gray-300 mb-1">
                  Username or Email
                </label>
                <div className="relative">
                  <div className="absolute left-0 top-0 flex items-center pl-3 h-full text-gray-400">
                    <FiUser />
                  </div>
                  <input
                    type="text"
                    id="username"
                    name="username"
                    value={loginData.username}
                    onChange={handleLoginChange}
                    placeholder="Enter your username or email"
                    className="w-full py-2 pl-10 pr-3 bg-gray-800 border border-gray-700 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-neon-green"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-1">
                  Password
                </label>
                <div className="relative">
                  <div className="absolute left-0 top-0 flex items-center pl-3 h-full text-gray-400">
                    <FiLock />
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="password"
                    name="password"
                    value={loginData.password}
                    onChange={handleLoginChange}
                    placeholder="Enter your password"
                    className="w-full py-2 pl-10 pr-10 bg-gray-800 border border-gray-700 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-neon-green"
                    required
                  />
                  <button
                    type="button"
                    onClick={togglePasswordVisibility}
                    className="absolute right-0 top-0 flex items-center pr-3 h-full text-gray-400 hover:text-gray-200"
                  >
                    {showPassword ? <FiEyeOff /> : <FiEye />}
                  </button>
                </div>
              </div>

              <div>
                <label htmlFor="captcha" className="block text-sm font-medium text-gray-300 mb-1">
                  Captcha
                </label>
                <div className="flex items-center mb-2">
                  <div className="bg-gray-700 px-4 py-2 rounded-md font-mono tracking-widest text-neon-green">
                    {captchaText}
                  </div>
                  <button
                    type="button"
                    onClick={generateCaptcha}
                    className="ml-2 p-2 bg-gray-800 hover:bg-gray-700 rounded-md"
                  >
                    ↻
                  </button>
                </div>
                <input
                  type="text"
                  id="captcha"
                  value={userCaptcha}
                  onChange={(e) => setUserCaptcha(e.target.value)}
                  placeholder="Enter the captcha above"
                  className="w-full py-2 px-3 bg-gray-800 border border-gray-700 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-neon-green"
                  required
                />
              </div>

              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center">
                  <input
                    id="remember-me"
                    name="remember-me"
                    type="checkbox"
                    className="h-4 w-4 bg-gray-800 border-gray-700 rounded text-neon-green focus:ring-neon-green"
                  />
                  <label htmlFor="remember-me" className="ml-2 block text-gray-300">
                    Remember me
                  </label>
                </div>
                <button type="button" className="text-neon-blue hover:underline">
                  Forgot password?
                </button>
              </div>

              <div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-2 px-4 bg-gradient-to-r from-neon-green to-neon-blue text-black font-medium rounded-md hover:opacity-90 transition-all duration-300 flex items-center justify-center"
                >
                  {loading ? (
                    <span className="flex items-center">
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Logging in...
                    </span>
                  ) : (
                    'Login'
                  )}
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleSignup} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-1">
                  Full Name
                </label>
                <div className="relative">
                  <div className="absolute left-0 top-0 flex items-center pl-3 h-full text-gray-400">
                    <FiUser />
                  </div>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={signupData.name}
                    onChange={handleSignupChange}
                    placeholder="Enter your full name"
                    className="w-full py-2 pl-10 pr-3 bg-gray-800 border border-gray-700 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-neon-pink"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1">
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute left-0 top-0 flex items-center pl-3 h-full text-gray-400">
                    <FiMail />
                  </div>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={signupData.email}
                    onChange={handleSignupChange}
                    placeholder="Enter your email address"
                    className="w-full py-2 pl-10 pr-3 bg-gray-800 border border-gray-700 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-neon-pink"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="signup-username" className="block text-sm font-medium text-gray-300 mb-1">
                  Username
                </label>
                <div className="relative">
                  <div className="absolute left-0 top-0 flex items-center pl-3 h-full text-gray-400">
                    <FiUser />
                  </div>
                  <input
                    type="text"
                    id="signup-username"
                    name="username"
                    value={signupData.username}
                    onChange={handleSignupChange}
                    placeholder="Choose a username"
                    className="w-full py-2 pl-10 pr-3 bg-gray-800 border border-gray-700 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-neon-pink"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="gender" className="block text-sm font-medium text-gray-300 mb-1">
                    Gender
                  </label>
                  <select
                    id="gender"
                    name="gender"
                    value={signupData.gender}
                    onChange={handleSignupChange}
                    className="w-full py-2 px-3 bg-gray-800 border border-gray-700 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-neon-pink"
                    required
                  >
                    <option value="">Select</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="age" className="block text-sm font-medium text-gray-300 mb-1">
                    Age
                  </label>
                  <input
                    type="number"
                    id="age"
                    name="age"
                    min="1"
                    max="120"
                    value={signupData.age}
                    onChange={handleSignupChange}
                    placeholder="Your age"
                    className="w-full py-2 px-3 bg-gray-800 border border-gray-700 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-neon-pink"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="signup-password" className="block text-sm font-medium text-gray-300 mb-1">
                  Password
                </label>
                <div className="relative">
                  <div className="absolute left-0 top-0 flex items-center pl-3 h-full text-gray-400">
                    <FiLock />
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="signup-password"
                    name="password"
                    value={signupData.password}
                    onChange={handleSignupChange}
                    placeholder="Create a password"
                    className="w-full py-2 pl-10 pr-10 bg-gray-800 border border-gray-700 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-neon-pink"
                    required
                  />
                  <button
                    type="button"
                    onClick={togglePasswordVisibility}
                    className="absolute right-0 top-0 flex items-center pr-3 h-full text-gray-400 hover:text-gray-200"
                  >
                    {showPassword ? <FiEyeOff /> : <FiEye />}
                  </button>
                </div>
              </div>

              <div>
                <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-300 mb-1">
                  Confirm Password
                </label>
                <div className="relative">
                  <div className="absolute left-0 top-0 flex items-center pl-3 h-full text-gray-400">
                    <FiLock />
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="confirmPassword"
                    name="confirmPassword"
                    value={signupData.confirmPassword}
                    onChange={handleSignupChange}
                    placeholder="Confirm your password"
                    className="w-full py-2 pl-10 pr-3 bg-gray-800 border border-gray-700 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-neon-pink"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="signup-captcha" className="block text-sm font-medium text-gray-300 mb-1">
                  Captcha
                </label>
                <div className="flex items-center mb-2">
                  <div className="bg-gray-700 px-4 py-2 rounded-md font-mono tracking-widest text-neon-pink">
                    {captchaText}
                  </div>
                  <button
                    type="button"
                    onClick={generateCaptcha}
                    className="ml-2 p-2 bg-gray-800 hover:bg-gray-700 rounded-md"
                  >
                    ↻
                  </button>
                </div>
                <input
                  type="text"
                  id="signup-captcha"
                  value={userCaptcha}
                  onChange={(e) => setUserCaptcha(e.target.value)}
                  placeholder="Enter the captcha above"
                  className="w-full py-2 px-3 bg-gray-800 border border-gray-700 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-neon-pink"
                  required
                />
              </div>

              <div className="flex items-center">
                <input
                  id="terms"
                  name="terms"
                  type="checkbox"
                  className="h-4 w-4 bg-gray-800 border-gray-700 rounded text-neon-pink focus:ring-neon-pink"
                  required
                />
                <label htmlFor="terms" className="ml-2 block text-sm text-gray-300">
                  I agree to the <button type="button" className="text-neon-pink hover:underline">Terms of Service</button> and <button type="button" className="text-neon-pink hover:underline">Privacy Policy</button>
                </label>
              </div>

              <div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-2 px-4 bg-gradient-to-r from-neon-pink to-purple-600 text-white font-medium rounded-md hover:opacity-90 transition-all duration-300 flex items-center justify-center"
                >
                  {loading ? (
                    <span className="flex items-center">
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Creating account...
                    </span>
                  ) : (
                    'Create Account'
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default AuthPage;