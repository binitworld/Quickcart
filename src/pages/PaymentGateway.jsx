import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiCreditCard, FiSmartphone, FiLock, FiCheck } from 'react-icons/fi';
import Notification from '../components/Notification';

const PaymentGateway = () => {
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isPaymentComplete, setIsPaymentComplete] = useState(false);
  const [notification, setNotification] = useState({ show: false, message: '' });
  
  // Form states
  const [cardDetails, setCardDetails] = useState({
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: ''
  });
  
  const [upiId, setUpiId] = useState('');
  const [bankDetails, setBankDetails] = useState({
    bankName: '',
    accountNumber: '',
    ifscCode: ''
  });

  // Order summary - in a real app would come from global state or context
  const orderSummary = {
    subtotal: 3078,
    gst: 554.04,
    platformFee: 99,
    total: 3731.04
  };

  const handleCardInputChange = (e) => {
    const { name, value } = e.target;
    setCardDetails({
      ...cardDetails,
      [name]: value
    });
  };

  const handleUpiInputChange = (e) => {
    setUpiId(e.target.value);
  };

  const handleBankInputChange = (e) => {
    const { name, value } = e.target;
    setBankDetails({
      ...bankDetails,
      [name]: value
    });
  };

  const processPayment = (e) => {
    e.preventDefault();
    
    // Validate form based on payment method
    let isValid = false;
    
    if (paymentMethod === 'card') {
      isValid = cardDetails.cardNumber && 
                cardDetails.cardName && 
                cardDetails.expiryDate && 
                cardDetails.cvv;
    } else if (paymentMethod === 'upi') {
      isValid = upiId.includes('@');
    } else if (paymentMethod === 'bank') {
      isValid = bankDetails.bankName && 
                bankDetails.accountNumber && 
                bankDetails.ifscCode;
    }
    
    if (!isValid) {
      setNotification({
        show: true,
        message: 'Please fill all required fields'
      });
      
      setTimeout(() => {
        setNotification({ show: false, message: '' });
      }, 3000);
      
      return;
    }
    
    // Simulate payment processing
    setIsProcessing(true);
    
    setTimeout(() => {
      setIsProcessing(false);
      setIsPaymentComplete(true);
      
      // Show success notification
      setNotification({
        show: true,
        message: 'Payment successful! Redirecting to confirmation...'
      });
      
      // Redirect to confirmation page after a delay
      setTimeout(() => {
        navigate('/');
      }, 3000);
    }, 2000);
  };

  return (
    <div className="bg-black min-h-screen text-white">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-500">
          Payment Gateway
        </h1>
        
        {!isPaymentComplete ? (
          <div className="flex flex-col md:flex-row gap-8">
            {/* Payment methods */}
            <div className="md:w-8/12">
              <div className="bg-gray-900 rounded-lg overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-800">
                  <h2 className="text-xl font-semibold">Select Payment Method</h2>
                </div>
                
                <div className="p-6">
                  {/* Payment method selector */}
                  <div className="flex flex-wrap gap-4 mb-8">
                    <button 
                      className={`flex items-center px-6 py-4 rounded-lg border ${
                        paymentMethod === 'card' 
                          ? 'border-purple-500 bg-gray-800' 
                          : 'border-gray-700 hover:bg-gray-800'
                      } transition-colors`}
                      onClick={() => setPaymentMethod('card')}
                    >
                      <FiCreditCard className={`mr-3 ${paymentMethod === 'card' ? 'text-purple-500' : ''}`} />
                      <div className="text-left">
                        <h3 className="font-medium">Credit/Debit Card</h3>
                        <p className="text-sm text-gray-400">Pay securely with your card</p>
                      </div>
                    </button>
                    
                    <button 
                      className={`flex items-center px-6 py-4 rounded-lg border ${
                        paymentMethod === 'upi' 
                          ? 'border-purple-500 bg-gray-800' 
                          : 'border-gray-700 hover:bg-gray-800'
                      } transition-colors`}
                      onClick={() => setPaymentMethod('upi')}
                    >
                      <FiSmartphone className={`mr-3 ${paymentMethod === 'upi' ? 'text-purple-500' : ''}`} />
                      <div className="text-left">
                        <h3 className="font-medium">UPI</h3>
                        <p className="text-sm text-gray-400">Pay using UPI ID</p>
                      </div>
                    </button>
                    
                    <button 
                      className={`flex items-center px-6 py-4 rounded-lg border ${
                        paymentMethod === 'bank' 
                          ? 'border-purple-500 bg-gray-800' 
                          : 'border-gray-700 hover:bg-gray-800'
                      } transition-colors`}
                      onClick={() => setPaymentMethod('bank')}
                    >
                      <FiLock className={`mr-3 ${paymentMethod === 'bank' ? 'text-purple-500' : ''}`} />
                      <div className="text-left">
                        <h3 className="font-medium">Net Banking</h3>
                        <p className="text-sm text-gray-400">Pay directly from your bank</p>
                      </div>
                    </button>
                  </div>
                  
                  {/* Payment details form */}
                  <form onSubmit={processPayment}>
                    {paymentMethod === 'card' && (
                      <div className="space-y-4">
                        <div>
                          <label htmlFor="cardNumber" className="block text-sm font-medium text-gray-400 mb-1">
                            Card Number
                          </label>
                          <input
                            type="text"
                            id="cardNumber"
                            name="cardNumber"
                            value={cardDetails.cardNumber}
                            onChange={handleCardInputChange}
                            placeholder="1234 5678 9012 3456"
                            className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 text-white"
                            maxLength="19"
                          />
                        </div>
                        
                        <div>
                          <label htmlFor="cardName" className="block text-sm font-medium text-gray-400 mb-1">
                            Name on Card
                          </label>
                          <input
                            type="text"
                            id="cardName"
                            name="cardName"
                            value={cardDetails.cardName}
                            onChange={handleCardInputChange}
                            placeholder="John Doe"
                            className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 text-white"
                          />
                        </div>
                        
                        <div className="flex gap-4">
                          <div className="w-1/2">
                            <label htmlFor="expiryDate" className="block text-sm font-medium text-gray-400 mb-1">
                              Expiry Date
                            </label>
                            <input
                              type="text"
                              id="expiryDate"
                              name="expiryDate"
                              value={cardDetails.expiryDate}
                              onChange={handleCardInputChange}
                              placeholder="MM/YY"
                              className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 text-white"
                              maxLength="5"
                            />
                          </div>
                          
                          <div className="w-1/2">
                            <label htmlFor="cvv" className="block text-sm font-medium text-gray-400 mb-1">
                              CVV
                            </label>
                            <input
                              type="password"
                              id="cvv"
                              name="cvv"
                              value={cardDetails.cvv}
                              onChange={handleCardInputChange}
                              placeholder="123"
                              className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 text-white"
                              maxLength="3"
                            />
                          </div>
                        </div>
                      </div>
                    )}
                    
                    {paymentMethod === 'upi' && (
                      <div>
                        <label htmlFor="upiId" className="block text-sm font-medium text-gray-400 mb-1">
                          UPI ID
                        </label>
                        <input
                          type="text"
                          id="upiId"
                          value={upiId}
                          onChange={handleUpiInputChange}
                          placeholder="yourname@upi"
                          className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 text-white"
                        />
                        
                        <div className="mt-4 flex items-center justify-center p-6 border border-dashed border-gray-700 rounded-lg">
                          <div className="text-center">
                            <div className="text-6xl mb-2">📱</div>
                            <p className="text-gray-400">Scan QR code with your UPI app</p>
                          </div>
                        </div>
                      </div>
                    )}
                    
                    {paymentMethod === 'bank' && (
                      <div className="space-y-4">
                        <div>
                          <label htmlFor="bankName" className="block text-sm font-medium text-gray-400 mb-1">
                            Bank Name
                          </label>
                          <select
                            id="bankName"
                            name="bankName"
                            value={bankDetails.bankName}
                            onChange={handleBankInputChange}
                            className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 text-white"
                          >
                            <option value="">Select your bank</option>
                            <option value="SBI">State Bank of India</option>
                            <option value="HDFC">HDFC Bank</option>
                            <option value="ICICI">ICICI Bank</option>
                            <option value="Axis">Axis Bank</option>
                            <option value="PNB">Punjab National Bank</option>
                          </select>
                        </div>
                        
                        <div>
                          <label htmlFor="accountNumber" className="block text-sm font-medium text-gray-400 mb-1">
                            Account Number
                          </label>
                          <input
                            type="text"
                            id="accountNumber"
                            name="accountNumber"
                            value={bankDetails.accountNumber}
                            onChange={handleBankInputChange}
                            placeholder="Enter your account number"
                            className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 text-white"
                          />
                        </div>
                        
                        <div>
                          <label htmlFor="ifscCode" className="block text-sm font-medium text-gray-400 mb-1">
                            IFSC Code
                          </label>
                          <input
                            type="text"
                            id="ifscCode"
                            name="ifscCode"
                            value={bankDetails.ifscCode}
                            onChange={handleBankInputChange}
                            placeholder="IFSC Code"
                            className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 text-white"
                          />
                        </div>
                      </div>
                    )}
                    
                    <div className="mt-8">
                      <button
                        type="submit"
                        className="w-full py-3 px-4 bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white font-medium rounded-md transition-all relative overflow-hidden group disabled:opacity-70 disabled:cursor-not-allowed"
                        disabled={isProcessing}
                      >
                        {isProcessing ? (
                          <span className="flex items-center justify-center">
                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Processing Payment...
                          </span>
                        ) : (
                          <>
                            <span className="relative z-10">Pay ₹{orderSummary.total.toFixed(2)}</span>
                            <span className="absolute inset-0 h-full w-full scale-0 rounded-md transition-all duration-300 group-hover:scale-100 group-hover:bg-white/10"></span>
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                  
                  <div className="mt-6 text-center text-sm text-gray-400 flex items-center justify-center">
                    <FiLock className="mr-2" />
                    Your payment information is secure and encrypted
                  </div>
                </div>
              </div>
            </div>
            
            {/* Order summary */}
            <div className="md:w-4/12">
              <div className="bg-gray-900 rounded-lg overflow-hidden sticky top-8">
                <div className="px-6 py-4 border-b border-gray-800">
                  <h2 className="text-xl font-semibold">Order Summary</h2>
                </div>
                
                <div className="p-6">
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Subtotal</span>
                      <span>₹{orderSummary.subtotal.toFixed(2)}</span>
                    </div>
                    
                    <div className="flex justify-between">
                      <span className="text-gray-400">GST (18%)</span>
                      <span>₹{orderSummary.gst.toFixed(2)}</span>
                    </div>
                    
                    <div className="flex justify-between">
                      <span className="text-gray-400">Platform Fee</span>
                      <span>₹{orderSummary.platformFee.toFixed(2)}</span>
                    </div>
                    
                    <div className="border-t border-gray-800 pt-4 mt-4">
                      <div className="flex justify-between font-semibold">
                        <span>Total</span>
                        <span>₹{orderSummary.total.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-gray-900 rounded-lg p-10 text-center">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 rounded-full bg-green-500 flex items-center justify-center">
                <FiCheck className="text-4xl text-white" />
              </div>
            </div>
            
            <h2 className="text-2xl font-bold mb-4">Payment Successful!</h2>
            <p className="text-gray-400 mb-8">
              Your order has been placed successfully. You will receive a confirmation email shortly.
            </p>
            
            <div className="bg-gray-800 p-4 rounded-lg inline-block">
              <p className="text-sm text-gray-400">Order Reference:</p>
              <p className="font-mono text-lg">QC{Math.floor(100000 + Math.random() * 900000)}</p>
            </div>
            
            <div className="mt-8">
              <button
                onClick={() => navigate('/')}
                className="px-6 py-3 bg-gradient-to-r from-purple-500 to-blue-500 text-white font-medium rounded-md hover:from-purple-600 hover:to-blue-600 transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        )}
      </div>
      
      {/* Notification */}
      {notification.show && (
        <Notification message={notification.message} accentColor="purple" />
      )}
    </div>
  );
};

export default PaymentGateway;