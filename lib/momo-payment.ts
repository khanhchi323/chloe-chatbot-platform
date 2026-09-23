import crypto from 'crypto';

export interface MomoPaymentRequest {
  partnerCode: string;
  accessKey: string;
  requestId: string;
  amount: number;
  orderId: string;
  orderInfo: string;
  redirectUrl: string;
  ipnUrl: string;
  requestType: string;
  extraData: string;
  signature: string;
}

export interface MomoPaymentResponse {
  partnerCode: string;
  orderId: string;
  requestId: string;
  amount: number;
  responseTime: number;
  message: string;
  resultCode: number;
  payUrl?: string;
  deeplink?: string;
  qrCodeUrl?: string;
}

/**
 * Generate Momo payment signature
 */
export function generateMomoSignature(
  partnerCode: string,
  accessKey: string,
  requestId: string,
  amount: number,
  orderId: string,
  orderInfo: string,
  redirectUrl: string,
  ipnUrl: string,
  requestType: string,
  extraData: string,
  secretKey: string
): string {
  const rawSignature = `accessKey=${accessKey}&amount=${amount}&extraData=${extraData}&ipnUrl=${ipnUrl}&orderId=${orderId}&orderInfo=${orderInfo}&partnerCode=${partnerCode}&redirectUrl=${redirectUrl}&requestId=${requestId}&requestType=${requestType}`;
  
  return crypto
    .createHmac('sha256', secretKey)
    .update(rawSignature)
    .digest('hex');
}

/**
 * Create Momo payment request
 */
export async function createMomoPayment(
  amount: number,
  orderId: string,
  orderInfo: string,
  redirectUrl: string,
  ipnUrl: string,
  extraData: string = ''
): Promise<MomoPaymentResponse> {
  const partnerCode = process.env.MOMO_PARTNER_CODE || '';
  const accessKey = process.env.MOMO_ACCESS_KEY || '';
  const secretKey = process.env.MOMO_SECRET_KEY || '';
  const isProduction = process.env.MOMO_ENVIRONMENT === 'production';
  
  const baseUrl = isProduction
    ? 'https://payment.momo.vn'
    : 'https://test-payment.momo.vn';

  const requestId = `${Date.now()}`;
  const requestType = 'captureWallet';

  // Generate signature
  const signature = generateMomoSignature(
    partnerCode,
    accessKey,
    requestId,
    amount,
    orderId,
    orderInfo,
    redirectUrl,
    ipnUrl,
    requestType,
    extraData,
    secretKey
  );

  const requestBody: MomoPaymentRequest = {
    partnerCode,
    accessKey,
    requestId,
    amount,
    orderId,
    orderInfo,
    redirectUrl,
    ipnUrl,
    requestType,
    extraData,
    signature,
  };

  try {
    const response = await fetch(`${baseUrl}/v2/gateway/api/create`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json; charset=UTF-8',
      },
      body: JSON.stringify(requestBody),
    });

    if (!response.ok) {
      throw new Error(`Momo API error: ${response.statusText}`);
    }

    const data: MomoPaymentResponse = await response.json();
    return data;
  } catch (error) {
    console.error('Momo payment creation error:', error);
    throw error;
  }
}

/**
 * Verify Momo payment callback signature
 */
export function verifyMomoCallback(
  partnerCode: string,
  orderId: string,
  requestId: string,
  amount: number,
  orderInfo: string,
  orderType: string,
  transId: string,
  resultCode: number,
  message: string,
  payType: string,
  responseTime: number,
  extraData: string,
  signature: string,
  secretKey: string
): boolean {
  const rawSignature = `accessKey=${process.env.MOMO_ACCESS_KEY}&amount=${amount}&extraData=${extraData}&message=${message}&orderId=${orderId}&orderInfo=${orderInfo}&orderType=${orderType}&partnerCode=${partnerCode}&payType=${payType}&requestId=${requestId}&responseTime=${responseTime}&resultCode=${resultCode}&transId=${transId}`;
  
  const expectedSignature = crypto
    .createHmac('sha256', secretKey)
    .update(rawSignature)
    .digest('hex');

  return signature === expectedSignature;
}


