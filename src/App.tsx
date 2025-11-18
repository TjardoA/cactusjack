import { useState, useEffect } from 'react';
import { Navigation } from './components/Navigation';
import { MiniCart } from './components/MiniCart';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { OrderConfirmationPage } from './pages/OrderConfirmationPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { ForgotPasswordPage } from './pages/ForgotPasswordPage';
import { AccountPage } from './pages/AccountPage';
import { products } from './data/products';

type Page = 
  | 'home' 
  | 'shop' 
  | 'collections' 
  | 'product' 
  | 'cart' 
  | 'checkout' 
  | 'order-confirmation' 
  | 'login' 
  | 'register' 
  | 'forgot-password' 
  | 'account';

interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  size: string;
  quantity: number;
}

interface User {
  email: string;
  name: string;
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedProductId, setSelectedProductId] = useState<string>('');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [miniCartOpen, setMiniCartOpen] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');
  const [user, setUser] = useState<User | null>(null);

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  const handlePageChange = (page: string) => {
    setCurrentPage(page as Page);
    setMiniCartOpen(false);
  };

  const handleProductClick = (productId: string) => {
    setSelectedProductId(productId);
    setCurrentPage('product');
  };

  const handleAddToCart = (productId: string, size: string, quantity: number) => {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cartItems.find(item => item.id === `${productId}-${size}`);
    
    if (existingItem) {
      setCartItems(cartItems.map(item =>
        item.id === `${productId}-${size}`
          ? { ...item, quantity: item.quantity + quantity }
          : item
      ));
    } else {
      setCartItems([...cartItems, {
        id: `${productId}-${size}`,
        name: product.name,
        price: product.price,
        image: product.images[0],
        size,
        quantity,
      }]);
    }

    setMiniCartOpen(true);
  };

  const handleUpdateQuantity = (id: string, quantity: number) => {
    setCartItems(cartItems.map(item =>
      item.id === id ? { ...item, quantity } : item
    ));
  };

  const handleRemoveItem = (id: string) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  const handleCheckout = () => {
    setCurrentPage('checkout');
    setMiniCartOpen(false);
  };

  const handleOrderComplete = (orderNum: string) => {
    setOrderNumber(orderNum);
    setCurrentPage('order-confirmation');
    setCartItems([]);
  };

  const handleLogin = (email: string) => {
    setUser({ email, name: 'Travis Fan' });
    setCurrentPage('account');
  };

  const handleRegister = (email: string, name: string) => {
    setUser({ email, name });
    setCurrentPage('account');
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentPage('home');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <HomePage
            onNavigateToShop={() => setCurrentPage('shop')}
            onProductClick={handleProductClick}
          />
        );
      
      case 'shop':
      case 'collections':
        return <ShopPage onProductClick={handleProductClick} />;
      
      case 'product':
        return (
          <ProductDetailPage
            productId={selectedProductId}
            onAddToCart={handleAddToCart}
            onProductClick={handleProductClick}
          />
        );
      
      case 'cart':
        return (
          <CartPage
            items={cartItems}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onCheckout={handleCheckout}
            onContinueShopping={() => setCurrentPage('shop')}
          />
        );
      
      case 'checkout':
        return (
          <CheckoutPage
            items={cartItems}
            onComplete={handleOrderComplete}
            onBack={() => setCurrentPage('cart')}
          />
        );
      
      case 'order-confirmation':
        return (
          <OrderConfirmationPage
            orderNumber={orderNumber}
            onReturnHome={() => setCurrentPage('home')}
            onContinueShopping={() => setCurrentPage('shop')}
          />
        );
      
      case 'login':
        return (
          <LoginPage
            onLogin={handleLogin}
            onRegister={() => setCurrentPage('register')}
            onForgotPassword={() => setCurrentPage('forgot-password')}
          />
        );
      
      case 'register':
        return (
          <RegisterPage
            onRegister={handleRegister}
            onLogin={() => setCurrentPage('login')}
          />
        );
      
      case 'forgot-password':
        return (
          <ForgotPasswordPage
            onBack={() => setCurrentPage('login')}
          />
        );
      
      case 'account':
        return user ? (
          <AccountPage
            userName={user.name}
            userEmail={user.email}
            onLogout={handleLogout}
          />
        ) : (
          <LoginPage
            onLogin={handleLogin}
            onRegister={() => setCurrentPage('register')}
            onForgotPassword={() => setCurrentPage('forgot-password')}
          />
        );
      
      default:
        return <HomePage onNavigateToShop={() => setCurrentPage('shop')} onProductClick={handleProductClick} />;
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation
        cartItemsCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
        onPageChange={handlePageChange}
        currentPage={currentPage}
        onCartClick={() => setMiniCartOpen(true)}
        isLoggedIn={!!user}
      />

      <MiniCart
        isOpen={miniCartOpen}
        onClose={() => setMiniCartOpen(false)}
        items={cartItems}
        onRemoveItem={handleRemoveItem}
        onCheckout={handleCheckout}
        onViewCart={() => {
          setCurrentPage('cart');
          setMiniCartOpen(false);
        }}
      />

      {renderPage()}

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-primary flex items-center justify-center">
                  <span className="text-background text-xl">CJ</span>
                </div>
                <span className="tracking-wider">CACTUS JACK</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Official merchandise and exclusive drops from Travis Scott and Cactus Jack Records
              </p>
            </div>

            <div>
              <h4 className="mb-4 uppercase tracking-wider text-sm">Shop</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><button onClick={() => setCurrentPage('shop')} className="hover:text-primary transition-colors">All Products</button></li>
                <li><button onClick={() => setCurrentPage('collections')} className="hover:text-primary transition-colors">Collections</button></li>
                <li><button className="hover:text-primary transition-colors">New Arrivals</button></li>
                <li><button className="hover:text-primary transition-colors">Sale</button></li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4 uppercase tracking-wider text-sm">Support</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><button className="hover:text-primary transition-colors">Contact Us</button></li>
                <li><button className="hover:text-primary transition-colors">Shipping Info</button></li>
                <li><button className="hover:text-primary transition-colors">Returns</button></li>
                <li><button className="hover:text-primary transition-colors">FAQ</button></li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4 uppercase tracking-wider text-sm">Follow</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">Instagram</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Twitter</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">TikTok</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">YouTube</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <p>&copy; 2025 Cactus Jack Records. All rights reserved.</p>
            <div className="flex gap-6">
              <button className="hover:text-primary transition-colors">Privacy Policy</button>
              <button className="hover:text-primary transition-colors">Terms of Service</button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
