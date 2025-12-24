"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle, Heart, ArrowLeft } from "lucide-react";
import Link from "next/link";

function DonateSuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("orderId");
  const [donationInfo, setDonationInfo] = useState<any>(null);

  useEffect(() => {
    // In a real app, you would fetch donation details from your backend
    // For now, we'll just show a success message
    if (orderId) {
      // You could fetch donation details here
      setDonationInfo({ orderId });
    }
  }, [orderId]);

  return (
    <div className="flex-1 flex items-center justify-center p-8 min-h-screen bg-gradient-to-br from-pink-50 to-rose-50">
      <div className="max-w-md w-full text-center space-y-6">
        <div className="w-24 h-24 mx-auto bg-green-100 dark:bg-green-900/50 rounded-full flex items-center justify-center shadow-lg">
          <CheckCircle className="w-16 h-16 text-green-600 dark:text-green-400" />
        </div>
        <div className="space-y-2">
          <h2 className="text-3xl font-bold bg-gradient-to-r from-pink-600 to-rose-500 bg-clip-text text-transparent">
            Cảm ơn bạn!
          </h2>
          <h2 className="text-3xl font-bold bg-gradient-to-r from-pink-600 to-rose-500 bg-clip-text text-transparent">
            Thank You!
          </h2>
          <p className="text-muted-foreground text-lg">
            Your donation has been successfully processed through Momo.
          </p>
          <p className="text-muted-foreground text-sm">
            Quyên góp của bạn đã được xử lý thành công qua Momo.
          </p>
        </div>
        {orderId && (
          <div className="bg-card border rounded-xl p-6 space-y-4 shadow-lg">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Order ID</span>
              <span className="font-semibold font-mono text-sm">{orderId}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Status</span>
              <span className="font-semibold text-green-600 dark:text-green-400">
                Confirmed
              </span>
            </div>
          </div>
        )}
        <div className="space-y-3">
          <Link
            href="/donate"
            className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white py-3 rounded-lg font-semibold transition-all hover:scale-105 shadow-lg"
          >
            <Heart className="w-5 h-5" />
            Make Another Donation
          </Link>
          <Link
            href="/"
            className="w-full inline-flex items-center justify-center gap-2 bg-white hover:bg-pink-50 text-pink-600 py-3 rounded-lg font-semibold transition-all border-2 border-pink-200"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Home
          </Link>
        </div>
        <p className="text-xs text-muted-foreground">
          A confirmation email will be sent to you shortly.
        </p>
      </div>
    </div>
  );
}

export default function DonateSuccessPage() {
  return (
    <Suspense fallback={
      <div className="flex-1 flex items-center justify-center p-8 min-h-screen">
        <div className="w-8 h-8 border-2 border-pink-600 border-t-transparent rounded-full animate-spin" />
      </div>
    }>
      <DonateSuccessContent />
    </Suspense>
  );
}

