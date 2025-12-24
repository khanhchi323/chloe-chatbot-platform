import { NextRequest, NextResponse } from 'next/server';
import { createMomoPayment } from '@/lib/momo-payment';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { amount, orderId, orderInfo, donorName, donorEmail, isAnonymous } = body;

    // Validate required fields
    if (!amount || !orderId || !orderInfo) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Validate amount (minimum 10,000 VND for Momo)
    const amountInVND = Math.round(amount * 24000); // Convert USD to VND (approximate)
    if (amountInVND < 10000) {
      return NextResponse.json(
        { error: 'Minimum donation amount is $0.42 (10,000 VND)' },
        { status: 400 }
      );
    }

    // Build redirect URLs
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3005';
    const redirectUrl = `${baseUrl}/donate/success?orderId=${orderId}`;
    const ipnUrl = `${baseUrl}/api/momo/ipn`;

    // Check if Momo credentials are configured
    const hasMomoCredentials = 
      process.env.MOMO_PARTNER_CODE && 
      process.env.MOMO_ACCESS_KEY && 
      process.env.MOMO_SECRET_KEY;

    // If no credentials, use mock payment flow
    if (!hasMomoCredentials) {
      // Return mock payment URL that will show mock payment page
      const mockPayUrl = `${baseUrl}/donate/momo-mock?orderId=${orderId}&amount=${amount}&amountVND=${amountInVND}&orderInfo=${encodeURIComponent(orderInfo)}`;
      
      return NextResponse.json({
        success: true,
        payUrl: mockPayUrl,
        deeplink: mockPayUrl,
        qrCodeUrl: mockPayUrl,
        orderId: orderId,
        isMock: true, // Flag to indicate this is a mock payment
      });
    }

    // Store donor information in extraData (base64 encoded JSON)
    const extraData = Buffer.from(
      JSON.stringify({
        donorName: isAnonymous ? 'Anonymous' : donorName || 'Guest',
        donorEmail: isAnonymous ? '' : donorEmail || '',
        isAnonymous,
      })
    ).toString('base64');

    // Create real Momo payment request
    try {
      const momoResponse = await createMomoPayment(
        amountInVND,
        orderId,
        orderInfo,
        redirectUrl,
        ipnUrl,
        extraData
      );

      if (momoResponse.resultCode !== 0) {
        return NextResponse.json(
          { error: momoResponse.message || 'Payment creation failed' },
          { status: 400 }
        );
      }

      return NextResponse.json({
        success: true,
        payUrl: momoResponse.payUrl,
        deeplink: momoResponse.deeplink,
        qrCodeUrl: momoResponse.qrCodeUrl,
        orderId: momoResponse.orderId,
        isMock: false,
      });
    } catch (momoError: any) {
      // If real Momo API fails, fall back to mock
      console.warn('Momo API failed, using mock:', momoError.message);
      const mockPayUrl = `${baseUrl}/donate/momo-mock?orderId=${orderId}&amount=${amount}&amountVND=${amountInVND}&orderInfo=${encodeURIComponent(orderInfo)}`;
      
      return NextResponse.json({
        success: true,
        payUrl: mockPayUrl,
        deeplink: mockPayUrl,
        qrCodeUrl: mockPayUrl,
        orderId: orderId,
        isMock: true,
      });
    }
  } catch (error) {
    console.error('Momo payment API error:', error);
    return NextResponse.json(
      { error: 'Failed to create payment request' },
      { status: 500 }
    );
  }
}

