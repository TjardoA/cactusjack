import { useState } from 'react';
import { Check, Truck, Shield, RefreshCw } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { ProductCard } from '../components/ProductCard';
import { products, Product } from '../data/products';

interface ProductDetailPageProps {
  productId: string;
  onAddToCart: (productId: string, size: string, quantity: number) => void;
  onProductClick: (productId: string) => void;
}

export function ProductDetailPage({ productId, onAddToCart, onProductClick }: ProductDetailPageProps) {
  const product = products.find(p => p.id === productId);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <p className="text-muted-foreground">Product not found</p>
      </div>
    );
  }

  const relatedProducts = products
    .filter(p => p.collection === product.collection && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    if (!selectedSize && product.sizes.length > 1) {
      alert('Please select a size');
      return;
    }
    onAddToCart(product.id, selectedSize || product.sizes[0], quantity);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Product Detail */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-24">
          {/* Images */}
          <div className="space-y-4 animate-in fade-in slide-in-from-left-4 duration-500">
            <div className="aspect-square bg-muted overflow-hidden">
              <ImageWithFallback
                src={product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
          
            {/* Badge */}
            {product.badge && (
              <span className="inline-block bg-primary text-background px-4 py-2 uppercase tracking-wider text-sm">
                {product.badge}
              </span>
            )}

            {/* Title & Price */}
            <div>
              <p className="text-muted-foreground uppercase tracking-wider text-sm mb-2">
                {product.category} • {product.collection.replace('-', ' ').toUpperCase()}
              </p>
              <h1 className="mb-4">{product.name}</h1>
              <p className="text-3xl text-primary">${product.price.toFixed(2)}</p>
            </div>

            {/* Description */}
            <p className="text-muted-foreground leading-relaxed">
              {product.description}
            </p>

            {/* Size Selection */}
            {product.sizes.length > 1 && (
              <div>
                <h4 className="mb-3 uppercase tracking-wider text-sm">Select Size</h4>
                <div className="grid grid-cols-5 gap-3">
                  {product.sizes.map(size => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`py-3 border transition-colors ${
                        selectedSize === size
                          ? 'border-primary bg-primary text-background'
                          : 'border-border hover:border-primary'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div>
              <h4 className="mb-3 uppercase tracking-wider text-sm">Quantity</h4>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-12 h-12 border border-border hover:border-primary transition-colors"
                >
                  -
                </button>
                <span className="text-xl w-12 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-12 h-12 border border-border hover:border-primary transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            {/* Add to Cart */}
            <button
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className={`w-full py-5 uppercase tracking-wider transition-all flex items-center justify-center gap-3 ${
                product.inStock
                  ? 'bg-primary text-background hover:bg-primary/90'
                  : 'bg-muted text-muted-foreground cursor-not-allowed'
              }`}
            >
              {addedToCart ? (
                <>
                  <Check className="w-5 h-5" />
                  Added to Cart
                </>
              ) : product.inStock ? (
                'Add to Cart'
              ) : (
                'Out of Stock'
              )}
            </button>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 border-t border-border">
              <div className="flex flex-col items-center text-center gap-2">
                <Truck className="w-6 h-6 text-primary" />
                <p className="text-sm text-muted-foreground">Free Shipping</p>
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <Shield className="w-6 h-6 text-primary" />
                <p className="text-sm text-muted-foreground">Authentic</p>
              </div>
              <div className="flex flex-col items-center text-center gap-2">
                <RefreshCw className="w-6 h-6 text-primary" />
                <p className="text-sm text-muted-foreground">Easy Returns</p>
              </div>
            </div>

            {/* Product Details */}
            <div className="pt-8 border-t border-border space-y-4">
              <h4 className="uppercase tracking-wider text-sm">Product Details</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Premium quality materials</li>
                <li>• Official {product.collection.replace('-', ' ')} merchandise</li>
                <li>• Limited quantities available</li>
                <li>• Imported</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div>
            <h2 className="mb-8 text-center">You May Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {relatedProducts.map((relatedProduct) => (
                <ProductCard
                  key={relatedProduct.id}
                  {...relatedProduct}
                  image={relatedProduct.images[0]}
                  onClick={() => onProductClick(relatedProduct.id)}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
