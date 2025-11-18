import { ImageWithFallback } from './figma/ImageWithFallback';

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  onClick: () => void;
  badge?: string;
}

export function ProductCard({ name, price, image, category, onClick, badge }: ProductCardProps) {
  return (
    <div
      className="group cursor-pointer transition-transform hover:-translate-y-1 duration-300"
      onClick={onClick}
    >
      <div className="relative aspect-square bg-muted overflow-hidden mb-4">
        <ImageWithFallback
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {badge && (
          <div className="absolute top-4 left-4 bg-primary text-background px-3 py-1 uppercase tracking-wider">
            {badge}
          </div>
        )}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
      </div>
      <div className="space-y-2">
        <p className="text-muted-foreground uppercase tracking-wider text-sm">{category}</p>
        <h4 className="uppercase tracking-wide group-hover:text-primary transition-colors">
          {name}
        </h4>
        <p className="text-primary">${price.toFixed(2)}</p>
      </div>
    </div>
  );
}
