import React, { useState } from 'react';
import { X, CreditCard, Wallet } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

const Paywall = ({ guide, onClose, onPaymentSuccess }) => {
  const [paymentMethod, setPaymentMethod] = useState('crypto');
  const [isProcessing, setIsProcessing] = useState(false);
  const { createSession } = usePaymentContext();

  const handleCryptoPayment = async () => {
    setIsProcessing(true);
    try {
      await createSession();
      onPaymentSuccess();
    } catch (error) {
      alert(`Payment failed: ${error.message}`);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleFiatPayment = () => {
    setIsProcessing(true);
    // Simulate Stripe payment
    setTimeout(() => {
      setIsProcessing(false);
      onPaymentSuccess();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-md w-full p-6 animate-slide-up">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Unlock Premium Guide</h3>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-full transition-all"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <div className="mb-6">
          <h4 className="font-medium text-gray-900 mb-2">{guide?.title}</h4>
          <p className="text-gray-600 text-sm mb-4">{guide?.content}</p>
          <div className="flex items-center justify-between">
            <span className="text-2xl font-bold text-primary">${guide?.price}</span>
            <span className="text-sm text-gray-500">One-time purchase</span>
          </div>
        </div>

        {/* Payment Method Selection */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Choose Payment Method
          </label>
          <div className="space-y-2">
            <button
              onClick={() => setPaymentMethod('crypto')}
              className={`w-full flex items-center justify-between p-3 border rounded-md transition-all ${
                paymentMethod === 'crypto' 
                  ? 'border-primary bg-primary/5' 
                  : 'border-gray-300 hover:border-gray-400'
              }`}
            >
              <div className="flex items-center">
                <Wallet className="w-5 h-5 mr-3 text-primary" />
                <span className="font-medium">Crypto (USDC on Base)</span>
              </div>
              {paymentMethod === 'crypto' && (
                <div className="w-4 h-4 bg-primary rounded-full"></div>
              )}
            </button>
            
            <button
              onClick={() => setPaymentMethod('fiat')}
              className={`w-full flex items-center justify-between p-3 border rounded-md transition-all ${
                paymentMethod === 'fiat' 
                  ? 'border-primary bg-primary/5' 
                  : 'border-gray-300 hover:border-gray-400'
              }`}
            >
              <div className="flex items-center">
                <CreditCard className="w-5 h-5 mr-3 text-primary" />
                <span className="font-medium">Credit Card</span>
              </div>
              {paymentMethod === 'fiat' && (
                <div className="w-4 h-4 bg-primary rounded-full"></div>
              )}
            </button>
          </div>
        </div>

        {/* Payment Button */}
        <button
          onClick={paymentMethod === 'crypto' ? handleCryptoPayment : handleFiatPayment}
          disabled={isProcessing}
          className="w-full flex items-center justify-center px-4 py-3 bg-primary text-white rounded-md hover:bg-primary/90 disabled:bg-gray-300 disabled:cursor-not-allowed transition-all font-medium"
        >
          {isProcessing ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              Processing...
            </>
          ) : (
            `Pay $${guide?.price} • Unlock Now`
          )}
        </button>

        <p className="text-xs text-gray-500 text-center mt-4">
          Secure payment • One-time purchase • Instant access
        </p>
      </div>
    </div>
  );
};

export default Paywall;