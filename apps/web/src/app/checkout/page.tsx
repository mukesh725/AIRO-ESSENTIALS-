'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';
import {
  ChevronLeft,
  CreditCard,
  Smartphone,
  Banknote,
  Wallet,
  Truck,
  ShoppingBag,
  Shield,
  CheckCircle,
  Lock,
} from 'lucide-react';

import { useCart } from '@/lib/cart-context';
import { checkoutContent } from '@/lib/checkout-content';

const Header = dynamic(() => import('@/components/header').then(mod => mod.Header), { ssr: false });
const Footer = dynamic(() => import('@/components/footer').then(mod => mod.Footer), { ssr: false });

/*
  ========================================
  CHECKOUT PAGE STRUCTURE
  ========================================
  1. Header
  2. Delivery Address Form
  3. Payment Method Selection
  4. Order Summary (Cart Items)
  5. Place Order Button
  6. Footer
  ========================================
*/

// Icon mapping for payment methods
const paymentIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  CreditCard,
  Smartphone,
  Banknote,
  Wallet,
};

interface FormData {
  name: string;
  phone: string;
  address: string;
  city: string;
  pincode: string;
  state: string;
}

export default function CheckoutPage() {
  const { items, totalPrice, totalItems } = useCart();
  const [formData, setFormData] = useState<FormData>({
    name: '',
    phone: '',
    address: '',
    city: '',
    pincode: '',
    state: '',
  });
  const [selectedPayment, setSelectedPayment] = useState('cod');
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);

  const { paymentMethods, deliveryCharges } = checkoutContent;

  // Calculate totals
  const subtotal = totalPrice;
  const delivery = subtotal >= deliveryCharges.freeAbove ? 0 : deliveryCharges.charge;
  const tax = Math.round(subtotal * 0.05); // 5% tax
  const total = subtotal + delivery + tax;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePlaceOrder = async () => {
    if (!formData.name || !formData.phone || !formData.address || !formData.city || !formData.pincode) {
      alert('Please fill in all required fields');
      return;
    }

    setIsProcessing(true);

    // ============================================================
    // PAYMENT INTEGRATION POINT
    // ============================================================
    // Here you would integrate with your payment provider
    // Examples: Razorpay, Stripe, Cashfree, PayU, etc.
    //
    // Below is a placeholder - replace with actual API call
    // ============================================================

    try {
      // Simulating payment processing
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Example Razorpay integration:
      /*
      const options = {
        key: "YOUR_RAZORPAY_KEY",
        amount: total * 100, // Amount in paise
        currency: "INR",
        name: "AIRO Essentials",
        description: "Order Payment",
        handler: function(response: any) {
          // Handle success
          setOrderSuccess(true);
        }
      };
      const rzp = new Razorpay(options);
      rzp.open();
      */

      // For now, simulate successful order
      setOrderSuccess(true);

      // Here you would typically:
      // 1. Create order in your backend
      // 2. Process payment
      // 3. Save order details
      // 4. Send confirmation email

    } catch (error) {
      console.error('Payment error:', error);
      alert(checkoutContent.messages.orderFailed);
    } finally {
      setIsProcessing(false);
    }
  };

  if (items.length === 0 && !orderSuccess) {
    return (
      <>
        <Header />
        <main className="min-h-screen bg-alabaster pt-20">
          <div className="luxury-shell px-4 py-16 md:px-8">
            <div className="text-center">
              <ShoppingBag className="mx-auto h-16 w-16 text-charcoal-muted" />
              <h1 className="mt-6 font-display text-3xl text-charcoal">
                {checkoutContent.messages.emptyCart}
              </h1>
              <Link
                href="/shop"
                className="mt-8 inline-block rounded-full bg-charcoal px-8 py-4 text-sm font-semibold uppercase tracking-[0.15em] text-alabaster"
              >
                {checkoutContent.buttons.continueShopping}
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  if (orderSuccess) {
    return (
      <>
        <Header />
        <main className="min-h-screen bg-alabaster pt-20">
          <div className="luxury-shell px-4 py-16 md:px-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mx-auto max-w-lg text-center"
            >
              <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-olive/20">
                <CheckCircle className="h-10 w-10 text-olive" />
              </div>
              <h1 className="font-display text-3xl text-charcoal">
                {checkoutContent.messages.orderSuccess}
              </h1>
              <p className="mt-4 text-charcoal-muted">
                Thank you for your order! You will receive a confirmation shortly.
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <Link
                  href="/shop"
                  className="flex-1 rounded-full bg-charcoal py-4 text-sm font-semibold uppercase tracking-[0.15em] text-alabaster"
                >
                  Continue Shopping
                </Link>
              </div>
            </motion.div>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />

      <main className="min-h-screen bg-alabaster pt-20">
        <div className="luxury-shell px-4 py-8 md:px-8 md:py-12">
          {/* Back Link */}
          <Link
            href="/shop"
            className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-charcoal-muted hover:text-charcoal"
          >
            <ChevronLeft className="h-4 w-4" />
            Continue Shopping
          </Link>

          {/* Page Title */}
          <h1 className="font-display text-3xl font-medium text-charcoal md:text-4xl">
            {checkoutContent.title}
          </h1>

          <div className="mt-8 grid gap-8 lg:grid-cols-3">
            {/* Left Column - Form */}
            <div className="lg:col-span-2 space-y-8">
              {/* Delivery Address */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-2xl border border-stone/30 bg-alabaster p-6"
              >
                <div className="mb-6 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-bone/60">
                    <Truck className="h-5 w-5 text-charcoal" />
                  </div>
                  <h2 className="font-display text-xl font-medium text-charcoal">
                    {checkoutContent.sections.delivery}
                  </h2>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  {checkoutContent.deliveryForm.fields.map((field) => (
                    <div
                      key={field.label}
                      className={field.label === 'Address' ? 'sm:col-span-2' : ''}
                    >
                      <label className="mb-2 block text-sm font-medium text-charcoal">
                        {field.label} {field.required && <span className="text-red-500">*</span>}
                      </label>
                      {field.label === 'Address' ? (
                        <textarea
                          name={field.label.toLowerCase().replace(' ', '')}
                          value={formData.address}
                          onChange={handleInputChange}
                          placeholder={field.placeholder}
                          rows={3}
                          className="w-full rounded-xl border border-stone/30 bg-bone/30 p-3 text-sm text-charcoal placeholder:text-charcoal-muted focus:border-olive focus:outline-none"
                        />
                      ) : (
                        <input
                          type={field.label === 'Phone Number' ? 'tel' : field.label === 'Pincode' ? 'number' : 'text'}
                          name={field.label.toLowerCase().replace(' ', '')}
                          value={formData[field.label.toLowerCase().replace(' ', '') as keyof FormData] || ''}
                          onChange={handleInputChange}
                          placeholder={field.placeholder}
                          className="w-full rounded-xl border border-stone/30 bg-bone/30 p-3 text-sm text-charcoal placeholder:text-charcoal-muted focus:border-olive focus:outline-none"
                        />
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Payment Method */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="rounded-2xl border border-stone/30 bg-alabaster p-6"
              >
                <div className="mb-6 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-bone/60">
                    <CreditCard className="h-5 w-5 text-charcoal" />
                  </div>
                  <h2 className="font-display text-xl font-medium text-charcoal">
                    {checkoutContent.sections.payment}
                  </h2>
                </div>

                <div className="space-y-3">
                  {Object.entries(paymentMethods).map(([key, method]) => {
                    if (!method.enabled) return null;
                    const Icon = paymentIcons[method.icon] || CreditCard;
                    return (
                      <button
                        key={key}
                        onClick={() => setSelectedPayment(key)}
                        className={`flex w-full items-center gap-4 rounded-xl border p-4 text-left transition-all ${
                          selectedPayment === key
                            ? 'border-olive bg-olive/5'
                            : 'border-stone/30 hover:border-stone'
                        }`}
                      >
                        <Icon className="h-6 w-6 text-charcoal" />
                        <span className="flex-1 font-medium text-charcoal">{method.label}</span>
                        {selectedPayment === key && (
                          <CheckCircle className="h-5 w-5 text-olive" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {selectedPayment === 'card' && (
                  <div className="mt-6 rounded-xl border border-stone/30 bg-bone/30 p-4">
                    <div className="mb-4 flex items-center gap-2 text-sm text-charcoal-muted">
                      <Lock className="h-4 w-4" />
                      Your payment is secure and encrypted
                    </div>
                    <div className="grid gap-4">
                      <input
                        type="text"
                        placeholder="Card Number"
                        className="w-full rounded-lg border border-stone/30 bg-alabaster p-3 text-sm"
                      />
                      <div className="grid grid-cols-2 gap-4">
                        <input
                          type="text"
                          placeholder="MM/YY"
                          className="rounded-lg border border-stone/30 bg-alabaster p-3 text-sm"
                        />
                        <input
                          type="text"
                          placeholder="CVV"
                          className="rounded-lg border border-stone/30 bg-alabaster p-3 text-sm"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            </div>

            {/* Right Column - Order Summary */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="sticky top-24 rounded-2xl border border-stone/30 bg-alabaster p-6"
              >
                <h2 className="font-display text-xl font-medium text-charcoal">
                  {checkoutContent.orderSummary.title}
                </h2>

                {/* Cart Items */}
                <div className="mt-6 max-h-64 space-y-4 overflow-y-auto">
                  {items.map((item) => (
                    <div key={item.product.id} className="flex gap-4">
                      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-bone/30">
                        <Image
                          src={item.product.image}
                          alt={item.product.name}
                          fill
                          className="object-cover"
                          unoptimized
                        />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-charcoal line-clamp-1">
                          {item.product.name}
                        </p>
                        <p className="text-xs text-charcoal-muted">
                          Qty: {item.quantity} × ₹{item.product.price}
                        </p>
                      </div>
                      <p className="text-sm font-semibold text-charcoal">
                        ₹{item.product.price * item.quantity}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Price Details */}
                <div className="mt-6 space-y-3 border-t border-stone/30 pt-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-charcoal-muted">{checkoutContent.orderSummary.subtotal}</span>
                    <span className="text-charcoal">₹{subtotal}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-charcoal-muted">{checkoutContent.orderSummary.delivery}</span>
                    <span className="text-charcoal">
                      {delivery === 0 ? (
                        <span className="text-olive">{checkoutContent.orderSummary.freeDelivery}</span>
                      ) : (
                        `₹${delivery}`
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-charcoal-muted">{checkoutContent.orderSummary.tax}</span>
                    <span className="text-charcoal">₹{tax}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-charcoal-muted">{checkoutContent.orderSummary.discount}</span>
                    <span className="text-olive">-₹0</span>
                  </div>
                  <div className="flex justify-between border-t border-stone/30 pt-3">
                    <span className="font-semibold text-charcoal">{checkoutContent.orderSummary.total}</span>
                    <span className="font-display text-xl font-semibold text-charcoal">₹{total}</span>
                  </div>
                </div>

                {delivery === 0 && (
                  <p className="mt-3 text-xs text-olive">
                    {checkoutContent.orderSummary.freeDeliveryNote}
                  </p>
                )}

                {/* Place Order Button */}
                <button
                  onClick={handlePlaceOrder}
                  disabled={isProcessing}
                  className="mt-6 w-full rounded-full bg-charcoal py-4 text-sm font-semibold uppercase tracking-[0.15em] text-alabaster transition-all hover:bg-olive disabled:opacity-50"
                >
                  {isProcessing ? checkoutContent.buttons.processing : checkoutContent.buttons.placeOrder}
                </button>

                <div className="mt-4 flex items-center justify-center gap-2 text-xs text-charcoal-muted">
                  <Shield className="h-4 w-4" />
                  Secure checkout
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}