import { ArrowRight, Star } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { products } from '../data/products';

interface HomePageProps {
  onNavigateToShop: () => void;
  onProductClick: (productId: string) => void;
}

export function HomePage({ onNavigateToShop, onProductClick }: HomePageProps) {
  const featuredProducts = products.filter(p => p.badge === 'NEW').slice(0, 4);
  
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden grain-texture">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1654330351968-688120047293?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNlcnQlMjBzdW5zZXQlMjBsYW5kc2NhcGV8ZW58MXx8fHwxNzYzNDA2Njg2fDA&ixlib=rb-4.1.0&q=80&w=1080)',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/40 to-background" />
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
            <div className="flex items-center justify-center gap-2 mb-6">
              <Star className="w-6 h-6 text-primary fill-primary" />
              <span className="uppercase tracking-widest text-primary">Cactus Jack Records</span>
              <Star className="w-6 h-6 text-primary fill-primary" />
            </div>
            <h1 className="mb-6 text-6xl md:text-8xl lg:text-9xl">
              UTOPIA
              <br />
              <span className="text-primary">NOW AVAILABLE</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-12 tracking-wide max-w-2xl mx-auto">
              Official merchandise and exclusive drops from Travis Scott and Cactus Jack
            </p>
            <button
              onClick={onNavigateToShop}
              className="group bg-primary text-background px-12 py-5 uppercase tracking-wider hover:bg-primary/90 transition-all inline-flex items-center gap-3"
            >
              Shop Now
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-primary rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-primary rounded-full" />
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="uppercase tracking-widest text-primary text-sm mb-4 block">New Arrivals</span>
            <h2 className="mb-6">Featured Drops</h2>
            <div className="w-24 h-1 bg-primary mx-auto" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product, index) => (
              <div
                key={product.id}
                style={{ animationDelay: `${index * 100}ms` }}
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

          <div className="text-center mt-16">
            <button
              onClick={onNavigateToShop}
              className="border border-primary text-primary px-12 py-4 uppercase tracking-wider hover:bg-primary hover:text-background transition-all"
            >
              View All Products
            </button>
          </div>
        </div>
      </section>

      {/* Collections */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-muted">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="mb-6">Collections</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Explore our exclusive collections from Utopia, Astroworld, and Cactus Jack
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: 'UTOPIA', image: 'https://images.unsplash.com/photo-1654330351968-688120047293?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNlcnQlMjBzdW5zZXQlMjBsYW5kc2NhcGV8ZW58MXx8fHwxNzYzNDA2Njg2fDA&ixlib=rb-4.1.0&q=80&w=1080' },
              { name: 'ASTROWORLD', image: 'https://images.unsplash.com/photo-1703766290563-dbd49d6eea5f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXJrJTIwdXJiYW4lMjBzdHJlZXR8ZW58MXx8fHwxNzYzNDE0NjM0fDA&ixlib=rb-4.1.0&q=80&w=1080' },
              { name: 'CACTUS JACK', image: 'https://images.unsplash.com/photo-1721111260492-afe3d9e5bd76?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXJrJTIwc3RyZWV0d2VhciUyMGhvb2RpZXxlbnwxfHx8fDE3NjM0NjUzMTl8MA&ixlib=rb-4.1.0&q=80&w=1080' },
            ].map((collection, index) => (
              <div
                key={collection.name}
                style={{ animationDelay: `${index * 100}ms` }}
                className="relative h-96 overflow-hidden cursor-pointer group animate-in fade-in zoom-in-95 duration-500"
                onClick={onNavigateToShop}
              >
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url(${collection.image})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
                <div className="absolute bottom-8 left-8 right-8">
                  <h3 className="text-4xl mb-4">{collection.name}</h3>
                  <div className="flex items-center gap-2 text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="uppercase tracking-wider">Shop Collection</span>
                    <ArrowRight className="w-5 h-5" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-primary text-background">
        <div className="max-w-3xl mx-auto text-center">
          <div>
            <h2 className="mb-6">Stay Updated</h2>
            <p className="text-lg mb-8 opacity-90">
              Get early access to exclusive drops, new releases, and special events
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-4 bg-background/10 border border-background/20 text-background placeholder:text-background/60 focus:outline-none focus:border-background"
              />
              <button className="bg-background text-primary px-8 py-4 uppercase tracking-wider hover:bg-background/90 transition-colors whitespace-nowrap">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
