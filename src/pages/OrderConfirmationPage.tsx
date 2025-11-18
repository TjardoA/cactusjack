import { Check, Home, ShoppingBag } from 'lucide-react';

interface OrderConfirmationPageProps {
  orderNumber: string;
  onReturnHome: () => void;
  onContinueShopping: () => void;
}

export function OrderConfirmationPage({ orderNumber, onReturnHome, onContinueShopping }: OrderConfirmationPageProps) {
  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
          {/* Success Icon */}
          <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center mx-auto mb-8 animate-in zoom-in duration-300 delay-200">
            <Check className="w-12 h-12 text-background" />
          </div>

          <h1 className="mb-4">Order Confirmed!</h1>
          <p className="text-xl text-muted-foreground mb-8">
            Thank you for your order. Your Cactus Jack merch is on the way!
          </p>

          {/* Order Number */}
          <div className="bg-card border border-border p-8 mb-8">
            <p className="text-sm uppercase tracking-wider text-muted-foreground mb-2">Order Number</p>
            <p className="text-3xl text-primary tracking-wider">{orderNumber}</p>
          </div>

          {/* Info */}
          <div className="bg-muted p-6 mb-8 text-left space-y-4">
            <h3 className="uppercase tracking-wider text-sm">What's Next?</h3>
            <div className="space-y-3 text-muted-foreground">
              <p>✓ You'll receive a confirmation email shortly</p>
              <p>✓ We'll send you tracking information once your order ships</p>
              <p>✓ Expected delivery: 5-7 business days</p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={onReturnHome}
              className="flex-1 border border-border py-4 uppercase tracking-wider hover:bg-muted transition-colors flex items-center justify-center gap-2"
            >
              <Home className="w-5 h-5" />
              Return Home
            </button>
            <button
              onClick={onContinueShopping}
              className="flex-1 bg-primary text-background py-4 uppercase tracking-wider hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
            >
              <ShoppingBag className="w-5 h-5" />
              Continue Shopping
            </button>
          </div>

          {/* Support */}
          <div className="mt-12 pt-8 border-t border-border">
            <p className="text-sm text-muted-foreground">
              Need help? Contact us at{' '}
              <a href="mailto:support@cactusjack.com" className="text-primary hover:underline">
                support@cactusjack.com
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
