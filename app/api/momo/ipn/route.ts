import { NextRequest, NextResponse } from 'next/server';
import { verifyMomoCallback } from '@/lib/momo-payment';

/**
 * IPN (Instant Payment Notification) endpoint
 * Momo will call this endpoint to notify about payment status
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      partnerCode,
      orderId,
      requestId,
      amount,
      orderInfo,
      orderType,
      transId,
      resultCode,
      message,
      payType,
      responseTime,
      extraData,
      signature,
      isMock, // Flag for mock payments
    } = body;

    // Handle mock payments (skip signature verification)
    if (isMock || !process.env.MOMO_SECRET_KEY) {
      console.log('Mock payment IPN received:', {
        orderId,
        amount,
        resultCode,
      });
      
      // Process mock payment
      if (resultCode === 0 || resultCode === undefined) {
        console.log('Mock payment successful:', { orderId, transId: transId || 'MOCK_' + Date.now() });
      }
      
      return NextResponse.json({
        partnerCode: partnerCode || 'MOCK',
        orderId,
        resultCode: 0,
        message: 'Success',
      });
    }

    const secretKey = process.env.MOMO_SECRET_KEY || '';

    // Verify signature for real payments
    const isValid = verifyMomoCallback(
      partnerCode,
      orderId,
      requestId,
      amount,
      orderInfo,
      orderType,
      transId,
      resultCode,
      message,
      payType,
      responseTime,
      extraData,
      signature,
      secretKey
    );

    if (!isValid) {
      console.error('Invalid Momo callback signature');
      return NextResponse.json(
        { error: 'Invalid signature' },
        { status: 400 }
      );
    }

    // Process payment result
    if (resultCode === 0) {
      // Payment successful
      // TODO: Save donation to database, send confirmation email, etc.
      console.log('Payment successful:', {
        orderId,
        transId,
        amount,
        extraData,
      });

      // Decode extraData to get donor information
      try {
        const donorInfo = JSON.parse(
          Buffer.from(extraData, 'base64').toString()
        );
        console.log('Donor info:', donorInfo);
      } catch (e) {
        console.error('Error decoding extraData:', e);
      }
    } else {
      // Payment failed
      console.log('Payment failed:', {
        orderId,
        resultCode,
        message,
      });
    }

    // Always return success to Momo
    return NextResponse.json({
      partnerCode,
      orderId,
      resultCode: 0,
      message: 'Success',
    });
  } catch (error) {
    console.error('Momo IPN error:', error);
    return NextResponse.json(
      { error: 'IPN processing failed' },
      { status: 500 }
    );
  }
}

