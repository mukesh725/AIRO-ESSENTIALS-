/*
================================================================================
CHECKOUT PAGE CONTENT - Edit everything here!
================================================================================
Just change the text, labels, and settings below.
No coding knowledge needed - just edit the values.
================================================================================
*/

// PAGE SETTINGS
export const checkoutContent = {
  // Breadcrumb
  breadcrumb: "Checkout",

  // Page title
  title: "Checkout",

  // Form section titles
  sections: {
    delivery: "Delivery Address",
    payment: "Payment Method",
    review: "Order Review",
  },

  // Delivery form
  deliveryForm: {
    // Form fields
    fields: [
      { label: "Full Name", placeholder: "Enter your full name", required: true },
      { label: "Phone Number", placeholder: "Enter phone number", required: true },
      { label: "Address", placeholder: "Enter full address", required: true },
      { label: "City", placeholder: "Enter city", required: true },
      { label: "Pincode", placeholder: "Enter pincode", required: true },
      { label: "State", placeholder: "Enter state", required: false },
    ],
  },

  // Payment methods (enable/disable by setting true/false)
  paymentMethods: {
    card: {
      enabled: true,
      label: "Credit/Debit Card",
      icon: "CreditCard",
    },
    upi: {
      enabled: true,
      label: "UPI",
      icon: "Smartphone",
    },
    cod: {
      enabled: true,
      label: "Cash on Delivery",
      icon: "Banknote",
    },
    wallet: {
      enabled: false,
      label: "Wallet",
      icon: "Wallet",
    },
  },

  // Order summary labels
  orderSummary: {
    title: "Order Summary",
    subtotal: "Subtotal",
    delivery: "Delivery",
    tax: "Tax",
    discount: "Discount",
    total: "Total",
    freeDelivery: "FREE",
    freeDeliveryNote: "Free delivery on orders above ₹500",
  },

  // Buttons
  buttons: {
    placeOrder: "Place Order",
    continueShopping: "Continue Shopping",
    processing: "Processing...",
  },

  // Messages
  messages: {
    orderSuccess: "Order placed successfully!",
    orderFailed: "Payment failed. Please try again.",
    emptyCart: "Your cart is empty",
  },

  // Delivery charges
  deliveryCharges: {
    freeAbove: 500,  // Free delivery above this amount
    charge: 49,       // Delivery charge below free threshold
  },
};

// DEFAULT ADDRESS (optional - for testing)
export const defaultAddress = {
  name: "",
  phone: "",
  address: "",
  city: "",
  pincode: "",
  state: "",
};

// PAYMENT GATEWAY CONFIGURATION
// ============================================================
// To integrate with a payment provider (Razorpay, Stripe, etc.):
// 1. Get API keys from your payment provider
// 2. Update the payment integration section in checkout page
// ============================================================

export const paymentConfig = {
  // RAZORPAY EXAMPLE (uncomment and add your keys):
  /*
  razorpay: {
    key_id: "YOUR_RAZORPAY_KEY_ID",
    key_secret: "YOUR_RAZORPAY_KEY_SECRET",
  },
  */

  // STRIPE EXAMPLE (uncomment and add your keys):
  /*
  stripe: {
    publishable_key: "YOUR_STRIPE_PUBLISHABLE_KEY",
  },
  */

  // CASHFREE EXAMPLE:
  /*
  cashfree: {
    appId: "YOUR_CASHFREE_APP_ID",
    secretKey: "YOUR_CASHFREE_SECRET",
  },
  */

  // Current mode - change to "live" for production
  mode: "test", // "test" or "live"
};

// Currency settings
export const currencyConfig = {
  symbol: "₹",
  code: "INR",
  locale: "en-IN",
};

// Order status messages
export const orderStatusMessages = {
  processing: "Your order is being processed...",
  confirmed: "Order confirmed! Preparing for delivery.",
  shipped: "Your order has been shipped.",
  delivered: "Order delivered successfully!",
};