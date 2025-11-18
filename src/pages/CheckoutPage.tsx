import { useState } from 'react';
import { CreditCard, Lock, ArrowLeft, Check } from 'lucide-react';

interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  size: string;
  quantity: number;
}

interface CheckoutPageProps {
  items: CartItem[];
  onComplete: (orderNumber: string) => void;
  onBack: () => void;
}

export function CheckoutPage({ items, onComplete, onBack }: CheckoutPageProps) {
  const [step, setStep] = useState<'shipping' | 'payment' | 'review'>('shipping');
  const [shippingInfo, setShippingInfo] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    country: 'United States',
  });
  const [paymentInfo, setPaymentInfo] = useState({
    cardNumber: '',
    cardName: '',
    expiry: '',
    cvv: '',
  });

  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = subtotal > 100 ? 0 : 15;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('payment');
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('review');
  };

  const handlePlaceOrder = () => {
    const orderNumber = 'CJ' + Math.random().toString(36).substr(2, 9).toUpperCase();
    onComplete(orderNumber);
  };

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Cart
          </button>
          <h1>Checkout</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Progress */}
            <div className="flex items-center gap-4 mb-8">
              {['shipping', 'payment', 'review'].map((s, index) => (
                <div key={s} className="flex items-center gap-4 flex-1">
                  <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-colors ${
                    step === s ? 'border-primary bg-primary text-background' :
                    ['payment', 'review'].includes(step) && s === 'shipping' ? 'border-primary bg-primary text-background' :
                    step === 'review' && s === 'payment' ? 'border-primary bg-primary text-background' :
                    'border-border'
                  }`}>
                    {(['payment', 'review'].includes(step) && s === 'shipping') || (step === 'review' && s === 'payment') ? (
                      <Check className="w-5 h-5" />
                    ) : (
                      index + 1
                    )}
                  </div>
                  <span className="uppercase tracking-wider text-sm hidden sm:block">
                    {s}
                  </span>
                  {index < 2 && <div className="flex-1 h-0.5 bg-border" />}
                </div>
              ))}
            </div>

            {/* Shipping Form */}
            {step === 'shipping' && (
              <motion.form
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                onSubmit={handleShippingSubmit}
                className="bg-card border border-border p-6 space-y-6"
              >
                <h3 className="uppercase tracking-wider">Shipping Information</h3>

                <div>
                  <label className="block text-sm mb-2 uppercase tracking-wider">Email</label>
                  <input
                    type="email"
                    required
                    value={shippingInfo.email}
                    onChange={(e) => setShippingInfo({ ...shippingInfo, email: e.target.value })}
                    className="w-full px-4 py-3 bg-background border border-border focus:outline-none focus:border-primary"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm mb-2 uppercase tracking-wider">First Name</label>
                    <input
                      type="text"
                      required
                      value={shippingInfo.firstName}
                      onChange={(e) => setShippingInfo({ ...shippingInfo, firstName: e.target.value })}
                      className="w-full px-4 py-3 bg-background border border-border focus:outline-none focus:border-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-sm mb-2 uppercase tracking-wider">Last Name</label>
                    <input
                      type="text"
                      required
                      value={shippingInfo.lastName}
                      onChange={(e) => setShippingInfo({ ...shippingInfo, lastName: e.target.value })}
                      className="w-full px-4 py-3 bg-background border border-border focus:outline-none focus:border-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm mb-2 uppercase tracking-wider">Address</label>
                  <input
                    type="text"
                    required
                    value={shippingInfo.address}
                    onChange={(e) => setShippingInfo({ ...shippingInfo, address: e.target.value })}
                    className="w-full px-4 py-3 bg-background border border-border focus:outline-none focus:border-primary"
                  />
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm mb-2 uppercase tracking-wider">City</label>
                    <input
                      type="text"
                      required
                      value={shippingInfo.city}
                      onChange={(e) => setShippingInfo({ ...shippingInfo, city: e.target.value })}
                      className="w-full px-4 py-3 bg-background border border-border focus:outline-none focus:border-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-sm mb-2 uppercase tracking-wider">State</label>
                    <input
                      type="text"
                      required
                      value={shippingInfo.state}
                      onChange={(e) => setShippingInfo({ ...shippingInfo, state: e.target.value })}
                      className="w-full px-4 py-3 bg-background border border-border focus:outline-none focus:border-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-sm mb-2 uppercase tracking-wider">ZIP</label>
                    <input
                      type="text"
                      required
                      value={shippingInfo.zip}
                      onChange={(e) => setShippingInfo({ ...shippingInfo, zip: e.target.value })}
                      className="w-full px-4 py-3 bg-background border border-border focus:outline-none focus:border-primary"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-primary text-background py-4 uppercase tracking-wider hover:bg-primary/90 transition-colors"
                >
                  Continue to Payment
                </button>
              </motion.form>
            )}

            {/* Payment Form */}
            {step === 'payment' && (
              <motion.form
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                onSubmit={handlePaymentSubmit}
                className="bg-card border border-border p-6 space-y-6"
              >
                <div className="flex items-center gap-2 mb-4">
                  <Lock className="w-5 h-5 text-primary" />
                  <h3 className="uppercase tracking-wider">Payment Information</h3>
                </div>

                <div>
                  <label className="block text-sm mb-2 uppercase tracking-wider">Card Number</label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      placeholder="1234 5678 9012 3456"
                      value={paymentInfo.cardNumber}
                      onChange={(e) => setPaymentInfo({ ...paymentInfo, cardNumber: e.target.value })}
                      className="w-full px-4 py-3 bg-background border border-border focus:outline-none focus:border-primary pr-12"
                    />
                    <CreditCard className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm mb-2 uppercase tracking-wider">Cardholder Name</label>
                  <input
                    type="text"
                    required
                    value={paymentInfo.cardName}
                    onChange={(e) => setPaymentInfo({ ...paymentInfo, cardName: e.target.value })}
                    className="w-full px-4 py-3 bg-background border border-border focus:outline-none focus:border-primary"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm mb-2 uppercase tracking-wider">Expiry Date</label>
                    <input
                      type="text"
                      required
                      placeholder="MM/YY"
                      value={paymentInfo.expiry}
                      onChange={(e) => setPaymentInfo({ ...paymentInfo, expiry: e.target.value })}
                      className="w-full px-4 py-3 bg-background border border-border focus:outline-none focus:border-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-sm mb-2 uppercase tracking-wider">CVV</label>
                    <input
                      type="text"
                      required
                      placeholder="123"
                      value={paymentInfo.cvv}
                      onChange={(e) => setPaymentInfo({ ...paymentInfo, cvv: e.target.value })}
                      className="w-full px-4 py-3 bg-background border border-border focus:outline-none focus:border-primary"
                    />
                  </div>
                </div>

                <div className="flex gap-4">
                  <button
                    type="button"
                    onClick={() => setStep('shipping')}
                    className="flex-1 border border-border py-4 uppercase tracking-wider hover:bg-muted transition-colors"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-primary text-background py-4 uppercase tracking-wider hover:bg-primary/90 transition-colors"
                  >
                    Review Order
                  </button>
                </div>
              </motion.form>
            )}

            {/* Review */}
            {step === 'review' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-card border border-border p-6 space-y-6"
              >
                <h3 className="uppercase tracking-wider">Review Your Order</h3>

                {/* Shipping */}
                <div className="pb-6 border-b border-border">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="uppercase tracking-wider text-sm">Shipping To</h4>
                    <button onClick={() => setStep('shipping')} className="text-primary text-sm hover:underline">
                      Edit
                    </button>
                  </div>
                  <p className="text-muted-foreground">
                    {shippingInfo.firstName} {shippingInfo.lastName}<br />
                    {shippingInfo.address}<br />
                    {shippingInfo.city}, {shippingInfo.state} {shippingInfo.zip}<br />
                    {shippingInfo.email}
                  </p>
                </div>

                {/* Payment */}
                <div className="pb-6 border-b border-border">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="uppercase tracking-wider text-sm">Payment Method</h4>
                    <button onClick={() => setStep('payment')} className="text-primary text-sm hover:underline">
                      Edit
                    </button>
                  </div>
                  <p className="text-muted-foreground">
                    •••• •••• •••• {paymentInfo.cardNumber.slice(-4)}
                  </p>
                </div>

                <button
                  onClick={handlePlaceOrder}
                  className="w-full bg-primary text-background py-4 uppercase tracking-wider hover:bg-primary/90 transition-colors"
                >
                  Place Order - ${total.toFixed(2)}
                </button>
              </motion.div>
            )}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-card border border-border p-6 sticky top-24">
              <h3 className="uppercase tracking-wider mb-6">Order Summary</h3>

              <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-3">
                    <div className="w-16 h-16 bg-muted flex-shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm truncate">{item.name}</p>
                      <p className="text-xs text-muted-foreground">Size: {item.size} • Qty: {item.quantity}</p>
                      <p className="text-sm text-primary">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-3 pt-6 border-t border-border">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Tax</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="pt-3 border-t border-border flex justify-between">
                  <span className="uppercase tracking-wider">Total</span>
                  <span className="text-xl text-primary">${total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
