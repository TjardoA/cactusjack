import { X, ShoppingBag, ArrowRight } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  size: string;
  quantity: number;
}

interface CartPageProps {
  items: CartItem[];
  onUpdateQuantity: (id: string, quantity: number) => void;
  onRemoveItem: (id: string) => void;
  onCheckout: () => void;
  onContinueShopping: () => void;
}

export function CartPage({ items, onUpdateQuantity, onRemoveItem, onCheckout, onContinueShopping }: CartPageProps) {
  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = subtotal > 100 ? 0 : 15;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  if (items.length === 0) {
    return (
      <div className="min-h-screen pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-24">
            <ShoppingBag className="w-24 h-24 mx-auto mb-6 text-muted-foreground opacity-50" />
            <h2 className="mb-4">Your Cart is Empty</h2>
            <p className="text-muted-foreground mb-8">Add some items to get started</p>
            <button
              onClick={onContinueShopping}
              className="bg-primary text-background px-12 py-4 uppercase tracking-wider hover:bg-primary/90 transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <h1 className="mb-2">Shopping Cart</h1>
          <p className="text-muted-foreground">{items.length} {items.length === 1 ? 'Item' : 'Items'}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item, index) => (
              <div
                key={item.id}
                style={{ animationDelay: `${index * 100}ms` }}
                className="bg-card border border-border p-6 animate-in fade-in slide-in-from-bottom-4 duration-500"
              >
                <div className="flex gap-6">
                  {/* Image */}
                  <div className="w-32 h-32 bg-muted flex-shrink-0">
                    <ImageWithFallback
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h4 className="uppercase tracking-wide mb-2">{item.name}</h4>
                        <p className="text-sm text-muted-foreground">Size: {item.size}</p>
                      </div>
                      <button
                        onClick={() => onRemoveItem(item.id)}
                        className="text-muted-foreground hover:text-destructive transition-colors"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between">
                      {/* Quantity */}
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))}
                          className="w-10 h-10 border border-border hover:border-primary transition-colors"
                        >
                          -
                        </button>
                        <span className="w-12 text-center">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                          className="w-10 h-10 border border-border hover:border-primary transition-colors"
                        >
                          +
                        </button>
                      </div>

                      {/* Price */}
                      <p className="text-xl text-primary">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-card border border-border p-6 sticky top-24 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-200">
            
              <h3 className="uppercase tracking-wider mb-6">Order Summary</h3>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
                </div>
                {subtotal < 100 && (
                  <p className="text-sm text-primary">
                    Spend ${(100 - subtotal).toFixed(2)} more for free shipping
                  </p>
                )}
                <div className="flex justify-between text-muted-foreground">
                  <span>Estimated Tax</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="pt-4 border-t border-border flex justify-between items-center">
                  <span className="uppercase tracking-wider">Total</span>
                  <span className="text-2xl text-primary">${total.toFixed(2)}</span>
                </div>
              </div>

              <button
                onClick={onCheckout}
                className="w-full bg-primary text-background py-4 uppercase tracking-wider hover:bg-primary/90 transition-colors mb-4 flex items-center justify-center gap-2"
              >
                Proceed to Checkout
                <ArrowRight className="w-5 h-5" />
              </button>

              <button
                onClick={onContinueShopping}
                className="w-full border border-border py-4 uppercase tracking-wider hover:bg-muted transition-colors"
              >
                Continue Shopping
              </button>

              {/* Features */}
              <div className="mt-6 pt-6 border-t border-border space-y-3 text-sm text-muted-foreground">
                <p>✓ Free shipping on orders over $100</p>
                <p>✓ Easy 30-day returns</p>
                <p>✓ Secure checkout</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
