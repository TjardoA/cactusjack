import { useState, useMemo } from 'react';
import { Filter, X } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { products } from '../data/products';

interface ShopPageProps {
  onProductClick: (productId: string) => void;
}

export function ShopPage({ onProductClick }: ShopPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedCollection, setSelectedCollection] = useState<string>('all');
  const [priceRange, setPriceRange] = useState<string>('all');
  const [showFilters, setShowFilters] = useState(false);

  const categories = ['all', 'Hoodies', 'T-Shirts', 'Accessories', 'Music'];
  const collections = ['all', 'utopia', 'cactus-jack', 'astroworld', 'collabs'];
  const priceRanges = [
    { label: 'All Prices', value: 'all' },
    { label: 'Under $50', value: '0-50' },
    { label: '$50 - $100', value: '50-100' },
    { label: '$100+', value: '100-999' },
  ];

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      // Category filter
      if (selectedCategory !== 'all' && product.category !== selectedCategory) {
        return false;
      }

      // Collection filter
      if (selectedCollection !== 'all' && product.collection !== selectedCollection) {
        return false;
      }

      // Price filter
      if (priceRange !== 'all') {
        const [min, max] = priceRange.split('-').map(Number);
        if (product.price < min || product.price > max) {
          return false;
        }
      }

      return true;
    });
  }, [selectedCategory, selectedCollection, priceRange]);

  const clearFilters = () => {
    setSelectedCategory('all');
    setSelectedCollection('all');
    setPriceRange('all');
  };

  const activeFiltersCount = [selectedCategory, selectedCollection, priceRange].filter(f => f !== 'all').length;

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h1 className="mb-4">Shop All</h1>
            <p className="text-muted-foreground text-lg">
              {filteredProducts.length} {filteredProducts.length === 1 ? 'Product' : 'Products'}
            </p>
          </div>
        </div>

        {/* Filter Button - Mobile */}
        <div className="lg:hidden mb-6">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 border border-border px-6 py-3 w-full justify-center hover:bg-muted transition-colors"
          >
            <Filter className="w-5 h-5" />
            <span className="uppercase tracking-wider">
              Filters {activeFiltersCount > 0 && `(${activeFiltersCount})`}
            </span>
          </button>
        </div>

        <div className="flex gap-8">
          {/* Filters Sidebar */}
          <aside className={`
            lg:block lg:w-64 flex-shrink-0
            ${showFilters ? 'block' : 'hidden'}
            fixed lg:static inset-0 z-40 bg-background lg:bg-transparent
            overflow-y-auto lg:overflow-visible
            p-6 lg:p-0
          `}>
            <div className="lg:sticky lg:top-24">
              {/* Mobile Close */}
              <div className="lg:hidden flex items-center justify-between mb-6">
                <h3>Filters</h3>
                <button onClick={() => setShowFilters(false)}>
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Clear Filters */}
              {activeFiltersCount > 0 && (
                <button
                  onClick={clearFilters}
                  className="text-primary hover:underline mb-6 text-sm uppercase tracking-wider"
                >
                  Clear All Filters
                </button>
              )}

              {/* Category Filter */}
              <div className="mb-8">
                <h4 className="mb-4 uppercase tracking-wider text-sm">Category</h4>
                <div className="space-y-2">
                  {categories.map(category => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`block w-full text-left py-2 px-4 transition-colors ${
                        selectedCategory === category
                          ? 'bg-primary text-background'
                          : 'hover:bg-muted'
                      }`}
                    >
                      {category === 'all' ? 'All Categories' : category}
                    </button>
                  ))}
                </div>
              </div>

              {/* Collection Filter */}
              <div className="mb-8">
                <h4 className="mb-4 uppercase tracking-wider text-sm">Collection</h4>
                <div className="space-y-2">
                  {collections.map(collection => (
                    <button
                      key={collection}
                      onClick={() => setSelectedCollection(collection)}
                      className={`block w-full text-left py-2 px-4 transition-colors uppercase ${
                        selectedCollection === collection
                          ? 'bg-primary text-background'
                          : 'hover:bg-muted'
                      }`}
                    >
                      {collection === 'all' ? 'All Collections' : collection.replace('-', ' ')}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Filter */}
              <div className="mb-8">
                <h4 className="mb-4 uppercase tracking-wider text-sm">Price Range</h4>
                <div className="space-y-2">
                  {priceRanges.map(range => (
                    <button
                      key={range.value}
                      onClick={() => setPriceRange(range.value)}
                      className={`block w-full text-left py-2 px-4 transition-colors ${
                        priceRange === range.value
                          ? 'bg-primary text-background'
                          : 'hover:bg-muted'
                      }`}
                    >
                      {range.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Products Grid */}
          <div className="flex-1">
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredProducts.map((product, index) => (
                  <div
                    key={product.id}
                    style={{ animationDelay: `${index * 50}ms` }}
                    className="animate-in fade-in slide-in-from-bottom-4 duration-500"
                  >
                    <ProductCard
                      {...product}
                      image={product.images[0]}
                      onClick={() => onProductClick(product.id)}
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-24">
                <p className="text-muted-foreground text-lg mb-4">No products found</p>
                <button
                  onClick={clearFilters}
                  className="text-primary hover:underline uppercase tracking-wider"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Backdrop for mobile filters */}
      {showFilters && (
        <div
          className="lg:hidden fixed inset-0 bg-black/60 z-30"
          onClick={() => setShowFilters(false)}
        />
      )}
    </div>
  );
}
