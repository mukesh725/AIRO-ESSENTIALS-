import { NextResponse } from 'next/server';

// ============================================================
// RAZORPAY INTEGRATION API
// ============================================================
// To use:
// 1. Get Razorpay keys from https://dashboard.razorpay.com
// 2. Add keys to environment variables (.env.local)
// 3. Uncomment the Razorpay API call below
// ============================================================

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { amount, currency = 'INR', receipt } = body;

    // Validate amount
    if (!amount || amount <= 0) {
      return NextResponse.json(
        { error: 'Invalid amount' },
        { status: 400 }
      );
    }

    // ============================================================
    // OPTION 1: RAZORPAY (Uncomment to use)
    // ============================================================
    /*
    const razorpayKeyId = process.env.RAZORPAY_KEY_ID;
    const razorpayKeySecret = process.env.RAZORPAY_KEY_SECRET;

    if (!razorpayKeyId || !razorpayKeySecret) {
      return NextResponse.json(
        { error: 'Razorpay credentials not configured' },
        { status: 500 }
      );
    }

    // Create order via Razorpay API
    const auth = Buffer.from(`${razorpayKeyId}:${razorpayKeySecret}`).toString('base64');

    const response = await fetch('https://api.razorpay.com/v1/orders', {
      method: 'POST',
      headers: {
        'Authorization': `Basic ${auth}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        amount: Math.round(amount * 100), // Convert to paise
        currency,
        receipt: receipt || `order_${Date.now()}`,
        payment_capture: 1, // Auto-capture payment
        notes: {
          source: 'AIRO Essentials Website'
        }
      })
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error?.description || 'Failed to create order');
    }

    const order = await response.json();

    return NextResponse.json({
      success: true,
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
    });
    */

    // ============================================================
    // OPTION 2: DUMMY RESPONSE (For testing without payment)
    // ============================================================
    // Delete this section when ready to use real payment

    const dummyOrderId = `order_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    return NextResponse.json({
      success: true,
      orderId: dummyOrderId,
      amount: Math.round(amount * 100),
      currency: currency,
      message: 'Demo mode - Replace with Razorpay integration for real payments'
    });

  } catch (error: any) {
    console.error('Order creation error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to create order' },
      { status: 500 }
    );
  }
}

// ============================================================
// ENVIRONMENT VARIABLES NEEDED:
// ============================================================
// Add these to apps/web/.env.local
/*
RAZORPAY_KEY_ID=your_key_id
RAZORPAY_KEY_SECRET=your_key_secret
*/

// ============================================================
// HOW TO TEST:
// ============================================================
// 1. Run: pnpm dev
// 2. Add items to cart
// 3. Go to checkout
// 4. Fill address and select payment
// 5. Click "Place Order"
// 6. Check console for order response
// ============================================================