"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { MomoLogoSimple } from "@/components/momo-logo";
import { CheckCircle, X, Loader2, QrCode, Smartphone } from "lucide-react";
import Image from "next/image";

function MomoMockPaymentContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const orderId = searchParams.get("orderId");
  const amount = searchParams.get("amount");
  const amountVND = searchParams.get("amountVND");
  const orderInfo = searchParams.get("orderInfo");

  const [step, setStep] = useState<'loading' | 'payment' | 'processing' | 'success' | 'failed'>('loading');
  const [countdown, setCountdown] = useState(3);

  useEffect(() => {
    // Simulate loading Momo payment page
    const timer = setTimeout(() => {
      setStep('payment');
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  const handlePay = () => {
    setStep('processing');
    
    // Simulate payment processing
    setTimeout(() => {
      setStep('success');
      
      // Auto redirect after 3 seconds
      const redirectTimer = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(redirectTimer);
            const baseUrl = window.location.origin;
            router.push(`${baseUrl}/donate/success?orderId=${orderId}`);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }, 2000);
  };

  const handleCancel = () => {
    router.back();
  };

  if (step === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 to-rose-50">
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <MomoLogoSimple size={64} />
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <Loader2 className="w-5 h-5 animate-spin" />
            <span>Đang tải trang thanh toán MoMo...</span>
          </div>
        </div>
      </div>
    );
  }

  if (step === 'payment') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-rose-50">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 shadow-sm">
          <div className="max-w-md mx-auto px-4 py-4">
            <div className="flex items-center gap-3">
              <MomoLogoSimple size={40} />
              <div>
                <h1 className="font-bold text-lg" style={{ color: '#A50064' }}>MoMo</h1>
                <p className="text-xs text-gray-500">Thanh toán an toàn</p>
              </div>
            </div>
          </div>
        </div>

        {/* Payment Content */}
        <div className="max-w-md mx-auto px-4 py-8">
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            {/* Amount Display */}
            <div 
              className="p-8 text-center"
              style={{
                background: 'linear-gradient(135deg, #A50064 0%, #C2185B 50%, #E91E63 100%)'
              }}
            >
              <p className="text-white/80 text-sm mb-2">Số tiền thanh toán</p>
              <p className="text-white text-4xl font-bold mb-1">
                {amountVND ? `${parseInt(amountVND).toLocaleString('vi-VN')} đ` : `$${amount}`}
              </p>
              <p className="text-white/80 text-sm">
                {amount && `≈ $${parseFloat(amount).toFixed(2)} USD`}
              </p>
            </div>

            {/* Order Info */}
            <div className="p-6 space-y-4">
              <div>
                <p className="text-xs text-gray-500 mb-1">Mã đơn hàng</p>
                <p className="font-mono text-sm font-semibold">{orderId}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Nội dung thanh toán</p>
                <p className="text-sm">{orderInfo || 'Donation to Raise Chloe'}</p>
              </div>

              <div className="border-t pt-4">
                <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>Giao dịch được bảo mật bởi MoMo</span>
                </div>
              </div>

              {/* Payment Methods */}
              <div className="space-y-3">
                <button
                  onClick={handlePay}
                  className="w-full py-4 rounded-xl font-semibold text-white transition-all hover:scale-105 shadow-lg flex items-center justify-center gap-2"
                  style={{
                    background: 'linear-gradient(135deg, #A50064 0%, #C2185B 50%, #E91E63 100%)',
                    boxShadow: '0 10px 25px rgba(165, 0, 100, 0.3)'
                  }}
                >
                  <Smartphone className="w-5 h-5" />
                  Thanh toán bằng MoMo
                </button>

                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-200"></div>
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-white px-2 text-gray-500">Hoặc</span>
                  </div>
                </div>

                <button
                  onClick={handlePay}
                  className="w-full py-4 rounded-xl border-2 border-gray-200 hover:border-pink-300 transition-all flex items-center justify-center gap-2"
                >
                  <QrCode className="w-5 h-5 text-gray-600" />
                  <span className="font-semibold text-gray-700">Quét QR Code</span>
                </button>
              </div>

              <button
                onClick={handleCancel}
                className="w-full py-3 text-gray-600 hover:text-gray-800 transition-colors text-sm font-medium"
              >
                Hủy thanh toán
              </button>
            </div>
          </div>

          {/* Mock Notice */}
          <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-xl">
            <p className="text-xs text-blue-800 text-center">
              <strong>Mock Payment Mode:</strong> This is a demonstration. No real payment will be processed.
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (step === 'processing') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 to-rose-50">
        <div className="text-center space-y-6 max-w-md mx-auto px-4">
          <div className="flex justify-center">
            <MomoLogoSimple size={80} />
          </div>
          <div className="space-y-4">
            <Loader2 className="w-12 h-12 animate-spin mx-auto" style={{ color: '#A50064' }} />
            <div>
              <h2 className="text-2xl font-bold mb-2" style={{ color: '#A50064' }}>
                Đang xử lý thanh toán
              </h2>
              <p className="text-gray-600">Vui lòng đợi trong giây lát...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (step === 'success') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 to-rose-50">
        <div className="text-center space-y-6 max-w-md mx-auto px-4">
          <div className="w-24 h-24 mx-auto bg-green-100 rounded-full flex items-center justify-center shadow-lg">
            <CheckCircle className="w-16 h-16 text-green-600" />
          </div>
          <div className="space-y-2">
            <h2 className="text-3xl font-bold" style={{ color: '#A50064' }}>
              Thanh toán thành công!
            </h2>
            <p className="text-gray-600">
              Giao dịch của bạn đã được xử lý thành công.
            </p>
            {countdown > 0 && (
              <p className="text-sm text-gray-500 mt-4">
                Đang chuyển hướng trong {countdown} giây...
              </p>
            )}
          </div>
        </div>
      </div>
    );
  }

  return null;
}

export default function MomoMockPaymentPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-pink-600 border-t-transparent rounded-full animate-spin" />
      </div>
    }>
      <MomoMockPaymentContent />
    </Suspense>
  );
}

