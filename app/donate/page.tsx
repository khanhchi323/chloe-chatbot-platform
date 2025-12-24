"use client";

import { useState } from "react";
import { Heart, CreditCard, Lock, CheckCircle, QrCode } from "lucide-react";
import { useRouter } from "next/navigation";
import { MomoLogoSimple, MomoTextLogo } from "@/components/momo-logo";

const donationAmounts = [5, 10, 25, 50, 100, 250];

export default function DonatePage() {
  const router = useRouter();
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [customAmount, setCustomAmount] = useState("");
  const [donorName, setDonorName] = useState("");
  const [donorEmail, setDonorEmail] = useState("");
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<'momo' | 'card' | 'paypal'>('momo');

  const handleDonate = async () => {
    const amount = getFinalAmount();
    
    if (amount <= 0) {
      setError("Please select or enter a donation amount");
      return;
    }

    // Minimum amount check (approximately $0.42 = 10,000 VND)
    if (amount < 0.42) {
      setError("Minimum donation amount is $0.42 (10,000 VND)");
      return;
    }

    setIsProcessing(true);
    setError(null);

    try {
      if (selectedPaymentMethod === 'momo') {
        // Generate unique order ID
        const orderId = `DONATE_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
        const orderInfo = `Donation to Raise Chloe - ${isAnonymous ? 'Anonymous' : donorName || 'Guest'}`;

        // Call Momo payment API
        const response = await fetch('/api/momo/create-payment', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            amount,
            orderId,
            orderInfo,
            donorName,
            donorEmail,
            isAnonymous,
          }),
        });

        const data = await response.json();

        if (!response.ok || !data.success) {
          // If Momo credentials are not set, show helpful message
          if (data.error?.includes('Missing required fields') || data.error?.includes('Partner Code')) {
            throw new Error('Momo payment is not configured yet. Please contact support or use another payment method.');
          }
          throw new Error(data.error || 'Failed to create payment');
        }

        // Redirect to Momo payment page
        if (data.payUrl) {
          window.location.href = data.payUrl;
        } else if (data.deeplink) {
          // Try deeplink first (for mobile apps)
          window.location.href = data.deeplink;
        } else if (data.qrCodeUrl) {
          // Show QR code if available
          window.location.href = data.payUrl || data.qrCodeUrl;
        } else {
          throw new Error('No payment URL received');
        }
      } else {
        // For other payment methods (card, paypal), use mock for now
        await new Promise(resolve => setTimeout(resolve, 2000));
        setIsProcessing(false);
        setShowSuccess(true);
      }
    } catch (err: any) {
      console.error('Payment error:', err);
      setError(err.message || 'Payment processing failed. Please try again.');
      setIsProcessing(false);
    }
  };

  const getFinalAmount = () => {
    if (customAmount) return parseFloat(customAmount);
    return selectedAmount || 0;
  };

  if (showSuccess) {
    return (
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="max-w-md w-full text-center space-y-6">
          <div className="w-24 h-24 mx-auto bg-green-100 dark:bg-green-900/50 rounded-full flex items-center justify-center">
            <CheckCircle className="w-16 h-16 text-green-600 dark:text-green-400" />
          </div>
          <div className="space-y-2">
            <h2 className="text-3xl font-bold">Thank You!</h2>
            <p className="text-muted-foreground">
              Your donation of ${getFinalAmount().toFixed(2)} has been received.
            </p>
          </div>
          <div className="bg-card border rounded-xl p-6 space-y-4">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Amount</span>
              <span className="font-semibold">${getFinalAmount().toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Donor</span>
              <span className="font-semibold">{isAnonymous ? "Anonymous" : donorName || "Guest"}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Status</span>
              <span className="font-semibold text-green-600 dark:text-green-400">Confirmed</span>
            </div>
          </div>
          <button
            onClick={() => setShowSuccess(false)}
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 py-3 rounded-lg font-semibold transition-all"
          >
            Make Another Donation
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 p-8 max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 bg-pink-100 dark:bg-pink-900/30 text-pink-700 dark:text-pink-300 px-4 py-2 rounded-full text-sm font-medium">
          <Heart className="w-4 h-4" />
          Support Chloe's Journey
        </div>
        <h1 className="text-4xl md:text-5xl font-bold">Make a Donation</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Your contribution makes a real difference. All donations are transparent and publicly tracked.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Donation Amount Selection */}
        <div className="space-y-6">
          <div className="bg-card border rounded-xl p-6 space-y-6">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <Heart className="w-5 h-5 text-pink-500" />
              Select Amount
            </h2>
            
            <div className="grid grid-cols-3 gap-3">
              {donationAmounts.map((amount) => (
                <button
                  key={amount}
                  onClick={() => {
                    setSelectedAmount(amount);
                    setCustomAmount("");
                  }}
                  className={`py-4 px-4 rounded-lg font-semibold transition-all ${
                    selectedAmount === amount
                      ? "bg-gradient-to-br from-pink-600 to-rose-500 text-white shadow-lg shadow-pink-500/30 scale-105 border-2 border-pink-500"
                      : "bg-white text-pink-800 border-2 border-pink-200 dark:border-pink-800 hover:border-pink-400 dark:hover:border-pink-700 hover:shadow-md"
                  }`}
                >
                  ${amount}
                </button>
              ))}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Or enter custom amount</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                <input
                  type="number"
                  value={customAmount}
                  onChange={(e) => {
                    setCustomAmount(e.target.value);
                    setSelectedAmount(null);
                  }}
                  placeholder="Enter amount"
                  className="w-full pl-8 pr-4 py-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-pink-500"
                />
              </div>
            </div>

            {getFinalAmount() > 0 && (
              <div className="bg-pink-50 p-4 rounded-lg border border-pink-200">
                <div className="flex justify-between items-center">
                  <span className="font-medium">Total Donation</span>
                  <span className="text-2xl font-bold text-pink-600">
                    ${getFinalAmount().toFixed(2)}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Donor Information & Payment */}
        <div className="space-y-6">
          <div className="bg-card border rounded-xl p-6 space-y-6">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-pink-500" />
              Donor Information
            </h2>

            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Name</label>
                <input
                  type="text"
                  value={donorName}
                  onChange={(e) => setDonorName(e.target.value)}
                  placeholder="Your name"
                  disabled={isAnonymous}
                  className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-pink-500 disabled:opacity-50"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Email</label>
                <input
                  type="email"
                  value={donorEmail}
                  onChange={(e) => setDonorEmail(e.target.value)}
                  placeholder="your@email.com"
                  disabled={isAnonymous}
                  className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-pink-500 disabled:opacity-50"
                />
              </div>

              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isAnonymous}
                  onChange={(e) => setIsAnonymous(e.target.checked)}
                  className="w-5 h-5 rounded border-input text-pink-600 focus:ring-pink-500"
                />
                <span className="text-sm">Donate anonymously</span>
              </label>
            </div>
          </div>

          {/* Payment Method */}
          <div 
            className="border rounded-xl p-6 space-y-6 shadow-sm"
            style={{
              backgroundColor: '#FFFFFF',
              borderColor: '#E5E7EB'
            }}
          >
            <h2 
              className="text-xl font-semibold flex items-center gap-2"
              style={{ color: '#1F2937' }}
            >
              <Lock 
                className="w-5 h-5" 
                style={{ color: '#A50064' }}
              />
              Phương thức thanh toán
              <span className="text-sm font-normal" style={{ color: '#6B7280' }}>
                (Payment Method)
              </span>
            </h2>

            <div className="space-y-3">
              {/* Momo Payment - Primary for Vietnamese users */}
              <button
                onClick={() => setSelectedPaymentMethod('momo')}
                className={`w-full flex items-center gap-4 p-5 rounded-xl transition-all relative overflow-hidden ${
                  selectedPaymentMethod === 'momo'
                    ? 'border-2 shadow-xl transform scale-[1.02]'
                    : 'border border-gray-200 hover:border-gray-300 hover:shadow-md'
                }`}
                style={{
                  borderColor: selectedPaymentMethod === 'momo' ? '#A50064' : undefined,
                  background: selectedPaymentMethod === 'momo' 
                    ? 'linear-gradient(135deg, #FFF5F8 0%, #FFEBF0 100%)' 
                    : 'white',
                  transition: 'all 0.3s ease',
                }}
              >
                {/* Momo brand gradient background effect */}
                {selectedPaymentMethod === 'momo' && (
                  <>
                    <div 
                      className="absolute inset-0 opacity-5"
                      style={{
                        background: 'linear-gradient(135deg, #A50064 0%, #C2185B 50%, #E91E63 100%)'
                      }}
                    />
                    {/* Shine effect */}
                    <div 
                      className="absolute inset-0 opacity-10"
                      style={{
                        background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.3) 50%, transparent 100%)',
                        animation: 'shimmer 2s infinite'
                      }}
                    />
                  </>
                )}
                
                <div className="relative z-10 flex-shrink-0">
                  <MomoLogoSimple size={52} />
                </div>
                
                <div className="flex-1 text-left relative z-10 min-w-0">
                  <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                    <span 
                      className="font-bold text-xl"
                      style={{ color: selectedPaymentMethod === 'momo' ? '#A50064' : '#1F2937' }}
                    >
                      MoMo
                    </span>
                    {selectedPaymentMethod === 'momo' && (
                      <span 
                        className="text-xs text-white px-2.5 py-1 rounded-full font-semibold shadow-sm"
                        style={{ 
                          backgroundColor: '#A50064',
                          boxShadow: '0 2px 4px rgba(165, 0, 100, 0.2)'
                        }}
                      >
                        Đã chọn
                      </span>
                    )}
                  </div>
                  <div 
                    className="text-sm leading-relaxed"
                    style={{ color: selectedPaymentMethod === 'momo' ? '#6B7280' : '#9CA3AF' }}
                  >
                    <span className="font-semibold block">Ví điện tử phổ biến nhất Việt Nam</span>
                    <span className="text-xs block mt-0.5 opacity-80">Most popular e-wallet in Vietnam</span>
                  </div>
                </div>
                
                {selectedPaymentMethod === 'momo' && (
                  <CheckCircle 
                    className="w-6 h-6 relative z-10 flex-shrink-0" 
                    style={{ color: '#A50064' }}
                    fill="#A50064"
                    fillOpacity="0.1"
                  />
                )}
              </button>

              {/* Credit Card */}
              <button
                onClick={() => setSelectedPaymentMethod('card')}
                className="w-full flex items-center gap-3 p-4 rounded-lg transition-all border border-gray-200 hover:border-gray-300 opacity-60 cursor-not-allowed"
                disabled
              >
                <CreditCard className="w-5 h-5 text-gray-400" />
                <div className="flex-1 text-left">
                  <div className="font-medium flex items-center gap-2 text-gray-500">
                    Credit Card
                    <span className="text-xs bg-gray-200 text-gray-600 px-2 py-0.5 rounded-full">Sắp có</span>
                  </div>
                  <div className="text-sm text-gray-400">Visa, Mastercard, Amex (Coming soon)</div>
                </div>
              </button>

              {/* PayPal */}
              <button
                onClick={() => setSelectedPaymentMethod('paypal')}
                className="w-full flex items-center gap-3 p-4 rounded-lg transition-all border border-gray-200 hover:border-gray-300 opacity-60 cursor-not-allowed"
                disabled
              >
                <CreditCard className="w-5 h-5 text-gray-400" />
                <div className="flex-1 text-left">
                  <div className="font-medium flex items-center gap-2 text-gray-500">
                    PayPal
                    <span className="text-xs bg-gray-200 text-gray-600 px-2 py-0.5 rounded-full">Sắp có</span>
                  </div>
                  <div className="text-sm text-gray-400">Pay with PayPal (Coming soon)</div>
                </div>
              </button>
            </div>

            {selectedPaymentMethod === 'momo' && (
              <div 
                className="rounded-xl p-4 border"
                style={{
                  backgroundColor: '#FFF5F8',
                  borderColor: '#FCE7F3'
                }}
              >
                <div className="flex items-start gap-3">
                  <div 
                    className="p-2 rounded-lg"
                    style={{ backgroundColor: '#FDF2F8' }}
                  >
                    <QrCode 
                      className="w-5 h-5" 
                      style={{ color: '#A50064' }}
                    />
                  </div>
                  <div className="flex-1">
                    <p 
                      className="font-semibold mb-2 text-sm"
                      style={{ color: '#A50064' }}
                    >
                      Thanh toán qua MoMo
                    </p>
                    <p 
                      className="text-xs leading-relaxed mb-2"
                      style={{ color: '#6B7280' }}
                    >
                      Bạn sẽ được chuyển đến trang thanh toán MoMo để hoàn tất quyên góp. 
                      Bạn có thể thanh toán bằng ứng dụng MoMo hoặc quét QR code.
                    </p>
                    <p 
                      className="text-xs leading-relaxed"
                      style={{ color: '#9CA3AF' }}
                    >
                      You will be redirected to MoMo payment page. You can pay via MoMo app or scan QR code.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="max-w-md mx-auto bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 rounded-lg p-4">
          <p className="text-sm text-red-800 dark:text-red-200">{error}</p>
        </div>
      )}

      {/* Submit Button */}
      <button
        onClick={handleDonate}
        disabled={getFinalAmount() === 0 || isProcessing}
        className="w-full max-w-md mx-auto block text-white py-4 rounded-xl font-semibold text-lg transition-all hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-3 relative overflow-hidden"
        style={{
          background: selectedPaymentMethod === 'momo'
            ? 'linear-gradient(135deg, #A50064 0%, #C2185B 50%, #E91E63 100%)'
            : 'linear-gradient(135deg, #EC4899 0%, #F43F5E 100%)',
          boxShadow: selectedPaymentMethod === 'momo'
            ? '0 10px 25px rgba(165, 0, 100, 0.3)'
            : '0 10px 25px rgba(236, 72, 153, 0.3)',
        }}
      >
        {selectedPaymentMethod === 'momo' && (
          <div className="absolute inset-0 bg-white opacity-10" />
        )}
        <div className="relative z-10 flex items-center gap-3">
          {isProcessing ? (
            <>
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              <span>{selectedPaymentMethod === 'momo' ? 'Đang xử lý...' : 'Processing...'}</span>
            </>
          ) : (
            <>
              {selectedPaymentMethod === 'momo' ? (
                <>
                  <MomoLogoSimple size={24} />
                  <span>
                    Thanh toán {getFinalAmount().toFixed(2)} USD qua MoMo
                  </span>
                </>
              ) : (
                <>
                  <Heart className="w-5 h-5" />
                  <span>Donate ${getFinalAmount().toFixed(2)}</span>
                </>
              )}
            </>
          )}
        </div>
      </button>

      {/* Security Note */}
      <div className="text-center text-sm text-muted-foreground flex items-center justify-center gap-2">
        <Lock className="w-4 h-4" />
        <span>
          {selectedPaymentMethod === 'momo' 
            ? 'Thanh toán an toàn và được mã hóa. Tất cả quyên góp đều được công khai.'
            : 'Your payment is secure and encrypted. All donations are publicly tracked.'
          }
        </span>
      </div>
    </div>
  );
}

