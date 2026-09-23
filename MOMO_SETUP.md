# Momo Payment Integration Setup Guide

This guide will help you set up Momo payment gateway for the Raise Chloe donation platform.

## Overview

Momo is the most popular payment method in Vietnam. This integration allows Vietnamese donors to easily contribute to Chloe's journey using their Momo wallet.

## Prerequisites

1. A Momo business account
2. Access to [Momo Developers Portal](https://developers.momo.vn)

## Step 1: Register with Momo

1. Visit [Momo Developers](https://developers.momo.vn)
2. Register for a partner account
3. Complete the onboarding process
4. You'll receive:
   - **Partner Code**: Your unique partner identifier
   - **Access Key**: Public key for API access
   - **Secret Key**: Private key for signature generation (keep this secure!)

## Step 2: Configure Environment Variables

Create a `.env.local` file in the root directory with the following variables:

```env
# Momo Payment Gateway Configuration
MOMO_ENVIRONMENT=test

# Momo Partner Credentials (from Momo Developer Portal)
MOMO_PARTNER_CODE=your_partner_code_here
MOMO_ACCESS_KEY=your_access_key_here
MOMO_SECRET_KEY=your_secret_key_here

# Base URL for your application
NEXT_PUBLIC_BASE_URL=http://localhost:3005
```

### For Production:

```env
MOMO_ENVIRONMENT=production
MOMO_PARTNER_CODE=your_production_partner_code
MOMO_ACCESS_KEY=your_production_access_key
MOMO_SECRET_KEY=your_production_secret_key
NEXT_PUBLIC_BASE_URL=https://yourdomain.com
```

## Step 3: Test Environment vs Production

### Test Environment
- **Base URL**: `https://test-payment.momo.vn`
- Use for development and testing
- No real money transactions
- Use test credentials from Momo Developer Portal

### Production Environment
- **Base URL**: `https://payment.momo.vn`
- Use for live transactions
- Real money transactions
- Requires production credentials from Momo

## Step 4: Payment Flow

1. **User selects donation amount** on `/donate` page
2. **User chooses Momo** as payment method
3. **User clicks "Donate"** button
4. **System creates payment request** via `/api/momo/create-payment`
5. **User is redirected** to Momo payment page
6. **User completes payment** on Momo
7. **Momo redirects back** to `/donate/success`
8. **Momo sends IPN** (Instant Payment Notification) to `/api/momo/ipn`

## Step 5: IPN (Instant Payment Notification)

Momo will send payment status updates to your IPN endpoint:
- `/api/momo/ipn`

This endpoint:
- Verifies payment signatures
- Processes successful payments
- Logs payment failures
- Can be used to update your database

**Important**: Your IPN URL must be publicly accessible. For local development, use a service like ngrok to expose your local server.

## Step 6: Testing

### Test Payment Flow

1. Set `MOMO_ENVIRONMENT=test` in `.env.local`
2. Use test credentials from Momo Developer Portal
3. Make a test donation
4. You'll be redirected to Momo test payment page
5. Use test account credentials provided by Momo

### Test Accounts

Momo provides test accounts for testing. Check the [Momo Developer Documentation](https://developers.momo.vn/v3/docs/payment/onboarding/integration-process/) for test account details.

## Security Best Practices

1. **Never commit `.env.local`** to version control
2. **Keep Secret Key secure** - never expose it in client-side code
3. **Always verify signatures** in IPN endpoint
4. **Use HTTPS** in production
5. **Validate all payment data** before processing

## API Endpoints

### Create Payment
- **Endpoint**: `POST /api/momo/create-payment`
- **Body**: 
  ```json
  {
    "amount": 25.00,
    "orderId": "DONATE_1234567890",
    "orderInfo": "Donation to Raise Chloe",
    "donorName": "John Doe",
    "donorEmail": "john@example.com",
    "isAnonymous": false
  }
  ```
- **Response**: 
  ```json
  {
    "success": true,
    "payUrl": "https://test-payment.momo.vn/...",
    "deeplink": "momo://...",
    "qrCodeUrl": "https://...",
    "orderId": "DONATE_1234567890"
  }
  ```

### IPN Callback
- **Endpoint**: `POST /api/momo/ipn`
- **Called by**: Momo servers
- **Purpose**: Receive payment status updates

## Troubleshooting

### Payment Creation Fails

1. Check environment variables are set correctly
2. Verify Partner Code, Access Key, and Secret Key
3. Check network connectivity to Momo servers
4. Review server logs for error messages

### IPN Not Received

1. Ensure IPN URL is publicly accessible
2. Check server logs for incoming requests
3. Verify signature validation is working
4. Check Momo Developer Portal for IPN logs

### Signature Verification Fails

1. Double-check Secret Key is correct
2. Verify signature generation algorithm matches Momo's requirements
3. Check that all required fields are included in signature

## Support

- **Momo Developer Documentation**: https://developers.momo.vn/v3/docs/
- **Momo Support**: Contact through Developer Portal
- **API Reference**: https://developers.momo.vn/v3/docs/payment/api/

## Minimum Amount

Momo requires a minimum transaction amount of **10,000 VND** (approximately $0.42 USD).

The system automatically converts USD amounts to VND using an approximate exchange rate of 24,000 VND per USD.

## Features

✅ One-time payments  
✅ Mobile app deeplink support  
✅ QR code payment  
✅ Web payment redirect  
✅ IPN callback handling  
✅ Signature verification  
✅ Vietnamese language support  

## Next Steps

1. Register with Momo and get credentials
2. Configure environment variables
3. Test in test environment
4. Deploy to production
5. Monitor IPN callbacks
6. Track donations in your database


