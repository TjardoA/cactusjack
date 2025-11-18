export interface Product {
  id: string;
  name: string;
  price: number;
  images: string[];
  category: string;
  collection: 'utopia' | 'cactus-jack' | 'astroworld' | 'collabs';
  description: string;
  sizes: string[];
  inStock: boolean;
  badge?: string;
}

export const products: Product[] = [
  // Utopia Collection
  {
    id: 'utopia-hoodie-1',
    name: 'Utopia Desert Hoodie',
    price: 120,
    images: [
      'https://images.unsplash.com/photo-1721111260492-afe3d9e5bd76?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXJrJTIwc3RyZWV0d2VhciUyMGhvb2RpZXxlbnwxfHx8fDE3NjM0NjUzMTl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    ],
    category: 'Hoodies',
    collection: 'utopia',
    description: 'Heavy-weight cotton hoodie featuring exclusive Utopia artwork. Oversized fit with distressed details.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    inStock: true,
    badge: 'NEW',
  },
  {
    id: 'utopia-tee-1',
    name: 'Utopia Tour Tee',
    price: 65,
    images: [
      'https://images.unsplash.com/photo-1759572095317-3a96f9a98e2b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMHQtc2hpcnQlMjBhcHBhcmVsfGVufDF8fHx8MTc2MzQ2NTMxOXww&ixlib=rb-4.1.0&q=80&w=1080',
    ],
    category: 'T-Shirts',
    collection: 'utopia',
    description: 'Official Utopia tour merchandise. Premium cotton with screen-printed graphics.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    inStock: true,
    badge: 'NEW',
  },
  {
    id: 'utopia-vinyl',
    name: 'Utopia Vinyl Record',
    price: 45,
    images: [
      'https://images.unsplash.com/photo-1615364900858-572bae44ea89?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aW55bCUyMHJlY29yZCUyMG11c2ljfGVufDF8fHx8MTc2MzQzNTI3NHww&ixlib=rb-4.1.0&q=80&w=1080',
    ],
    category: 'Music',
    collection: 'utopia',
    description: 'Limited edition Utopia vinyl. 2LP set with exclusive gatefold artwork.',
    sizes: ['One Size'],
    inStock: true,
  },

  // Cactus Jack Collection
  {
    id: 'cj-hoodie-1',
    name: 'Cactus Jack Logo Hoodie',
    price: 130,
    images: [
      'https://images.unsplash.com/photo-1721111260492-afe3d9e5bd76?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXJrJTIwc3RyZWV0d2VhciUyMGhvb2RpZXxlbnwxfHx8fDE3NjM0NjUzMTl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    ],
    category: 'Hoodies',
    collection: 'cactus-jack',
    description: 'Classic Cactus Jack logo hoodie. Premium heavyweight fleece with embroidered details.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    inStock: true,
  },
  {
    id: 'cj-cap-1',
    name: 'Cactus Jack Cap',
    price: 45,
    images: [
      'https://images.unsplash.com/photo-1550314124-301ca0b773ae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHJlZXR3ZWFyJTIwY2FwJTIwaGF0fGVufDF8fHx8MTc2MzM4NjExNnww&ixlib=rb-4.1.0&q=80&w=1080',
    ],
    category: 'Accessories',
    collection: 'cactus-jack',
    description: 'Adjustable snapback cap with Cactus Jack embroidery. One size fits all.',
    sizes: ['One Size'],
    inStock: true,
  },
  {
    id: 'cj-tee-1',
    name: 'Cactus Jack Desert Tee',
    price: 60,
    images: [
      'https://images.unsplash.com/photo-1759572095317-3a96f9a98e2b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMHQtc2hpcnQlMjBhcHBhcmVsfGVufDF8fHx8MTc2MzQ2NTMxOXww&ixlib=rb-4.1.0&q=80&w=1080',
    ],
    category: 'T-Shirts',
    collection: 'cactus-jack',
    description: 'Desert-inspired graphic tee. 100% cotton with vintage wash.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    inStock: true,
  },

  // Astroworld Collection
  {
    id: 'astro-hoodie-1',
    name: 'Astroworld Wish You Were Here Hoodie',
    price: 125,
    images: [
      'https://images.unsplash.com/photo-1721111260492-afe3d9e5bd76?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXJrJTIwc3RyZWV0d2VhciUyMGhvb2RpZXxlbnwxfHx8fDE3NjM0NjUzMTl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    ],
    category: 'Hoodies',
    collection: 'astroworld',
    description: 'Iconic Astroworld tour hoodie. Features psychedelic graphics and tour dates.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    inStock: true,
  },
  {
    id: 'astro-vinyl',
    name: 'Astroworld Vinyl',
    price: 40,
    images: [
      'https://images.unsplash.com/photo-1615364900858-572bae44ea89?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aW55bCUyMHJlY29yZCUyMG11c2ljfGVufDF8fHx8MTc2MzQzNTI3NHww&ixlib=rb-4.1.0&q=80&w=1080',
    ],
    category: 'Music',
    collection: 'astroworld',
    description: 'Astroworld album on vinyl. Limited pressing with poster insert.',
    sizes: ['One Size'],
    inStock: true,
  },
  {
    id: 'astro-tee-1',
    name: 'Astroworld Festival Tee',
    price: 65,
    images: [
      'https://images.unsplash.com/photo-1759572095317-3a96f9a98e2b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMHQtc2hpcnQlMjBhcHBhcmVsfGVufDF8fHx8MTc2MzQ2NTMxOXww&ixlib=rb-4.1.0&q=80&w=1080',
    ],
    category: 'T-Shirts',
    collection: 'astroworld',
    description: 'Astroworld Festival exclusive tee. Features signature roller coaster design.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    inStock: true,
  },

  // Collabs
  {
    id: 'collab-hoodie-1',
    name: 'Limited Collab Hoodie',
    price: 150,
    images: [
      'https://images.unsplash.com/photo-1721111260492-afe3d9e5bd76?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXJrJTIwc3RyZWV0d2VhciUyMGhvb2RpZXxlbnwxfHx8fDE3NjM0NjUzMTl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    ],
    category: 'Hoodies',
    collection: 'collabs',
    description: 'Exclusive collaboration hoodie. Limited quantities available.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    inStock: true,
    badge: 'LIMITED',
  },
  {
    id: 'collab-tee-1',
    name: 'Special Edition Collab Tee',
    price: 80,
    images: [
      'https://images.unsplash.com/photo-1759572095317-3a96f9a98e2b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMHQtc2hpcnQlMjBhcHBhcmVsfGVufDF8fHx8MTc2MzQ2NTMxOXww&ixlib=rb-4.1.0&q=80&w=1080',
    ],
    category: 'T-Shirts',
    collection: 'collabs',
    description: 'Special edition collaboration tee. Premium materials and unique design.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    inStock: true,
    badge: 'LIMITED',
  },
  {
    id: 'collab-cap-1',
    name: 'Collab Vintage Cap',
    price: 55,
    images: [
      'https://images.unsplash.com/photo-1550314124-301ca0b773ae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHJlZXR3ZWFyJTIwY2FwJTIwaGF0fGVufDF8fHx8MTc2MzM4NjExNnww&ixlib=rb-4.1.0&q=80&w=1080',
    ],
    category: 'Accessories',
    collection: 'collabs',
    description: 'Vintage-style collaboration cap. Adjustable fit with embroidered details.',
    sizes: ['One Size'],
    inStock: false,
  },
];
