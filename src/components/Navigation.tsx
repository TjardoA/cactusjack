import { useState } from 'react';
import { ShoppingCart, User, Menu, X, Search } from 'lucide-react';

interface NavigationProps {
  cartItemsCount: number;
  onPageChange: (page: string) => void;
  currentPage: string;
  onCartClick: () => void;
  isLoggedIn: boolean;
}

export function Navigation({ cartItemsCount, onPageChange, currentPage, onCartClick, isLoggedIn }: NavigationProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { name: 'HOME', page: 'home' },
    { name: 'SHOP', page: 'shop' },
    { name: 'COLLECTIONS', page: 'collections' },
  ];

  return (
    <>
      {/* Desktop Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <button 
              onClick={() => onPageChange('home')}
              className="flex items-center space-x-2 hover:opacity-80 transition-opacity"
            >
              <div className="w-10 h-10 bg-primary flex items-center justify-center">
                <span className="text-background font-black text-xl">CJ</span>
              </div>
              <span className="hidden sm:block tracking-wider">CACTUS JACK</span>
            </button>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              {navItems.map((item) => (
                <button
                  key={item.page}
                  onClick={() => onPageChange(item.page)}
                  className={`tracking-wider transition-colors hover:text-primary ${
                    currentPage === item.page ? 'text-primary' : 'text-foreground'
                  }`}
                >
                  {item.name}
                </button>
              ))}
            </div>

            {/* Icons */}
            <div className="flex items-center space-x-4">
              <button className="p-2 hover:text-primary transition-colors hidden sm:block">
                <Search className="w-5 h-5" />
              </button>
              <button 
                onClick={() => onPageChange(isLoggedIn ? 'account' : 'login')}
                className="p-2 hover:text-primary transition-colors"
              >
                <User className="w-5 h-5" />
              </button>
              <button 
                onClick={onCartClick}
                className="p-2 hover:text-primary transition-colors relative"
              >
                <ShoppingCart className="w-5 h-5" />
                {cartItemsCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-primary text-background rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">
                    {cartItemsCount}
                  </span>
                )}
              </button>
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 hover:text-primary transition-colors"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-background md:hidden animate-in fade-in duration-300"
          style={{ top: '64px' }}
        >
          <div className="flex flex-col items-center justify-center h-full space-y-8 p-8">
            {navItems.map((item, index) => (
              <button
                key={item.page}
                style={{ animationDelay: `${index * 100}ms` }}
                onClick={() => {
                  onPageChange(item.page);
                  setMobileMenuOpen(false);
                }}
                className={`text-3xl tracking-wider transition-colors hover:text-primary animate-in slide-in-from-bottom-4 fade-in duration-500 ${
                  currentPage === item.page ? 'text-primary' : 'text-foreground'
                }`}
              >
                {item.name}
              </button>
            ))}
            <div className="pt-8 border-t border-border w-full max-w-xs">
              <button 
                onClick={() => {
                  onPageChange('search');
                  setMobileMenuOpen(false);
                }}
                className="w-full text-xl tracking-wider py-4 hover:text-primary transition-colors"
              >
                SEARCH
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
