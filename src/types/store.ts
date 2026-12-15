export type FlavourCategory =
  | 'Classic Scoops'
  | 'Fruit Flavours'
  | 'Chocolate Collection'
  | 'Premium Gelato'
  | 'Sundaes'
  | 'Ice Cream Cakes'
  | 'Milkshakes'
  | 'Seasonal Specials';

export type BrandSurface = 'pink' | 'cream' | 'mint' | 'lavender';

export type ScoopStyle = 'Single Scoop' | 'Double Scoop' | 'Take-Home Pint';

export interface FlavourItem {
  id: string;
  name: string;
  category: FlavourCategory;
  shortDescription: string;
  fullDescription: string;
  price: number;
  surface: BrandSurface;
  image?: string;
  illustrationKey?:
    | 'cookies-cream'
    | 'blueberry-cheesecake'
    | 'salted-caramel'
    | 'mint-choco-chip'
    | 'black-forest';
  isBestseller?: boolean;
  isSeasonal?: boolean;
  tastingNotes: string[];
  servingSuggestion: string;
  featuredSpan?: boolean;
}

export interface CategoryTile {
  id: string;
  name: FlavourCategory;
  subtitle: string;
  itemCountLabel: string;
  surface: BrandSurface;
  image?: string;
  iconKey:
    | 'classic'
    | 'fruit'
    | 'chocolate'
    | 'gelato'
    | 'sundae'
    | 'cake'
    | 'milkshake'
    | 'seasonal';
}

export interface SpecialOffer {
  id: string;
  title: string;
  code: string;
  description: string;
  highlightNote: string;
  surface: BrandSurface;
  actionLabel: string;
  bundlePrice?: number;
  bundleFlavourId?: string;
  targetCategory?: FlavourCategory;
}

export interface PlaceholderReview {
  id: string;
  sampleLabel: string;
  visitorLabel: string;
  flavourMentioned: string;
  rating: number;
  quote: string;
  surface: BrandSurface;
}

export interface GalleryTile {
  id: string;
  title: string;
  caption: string;
  category: string;
  image?: string;
  illustrationKey?:
    | 'cookies-cream'
    | 'blueberry-cheesecake'
    | 'salted-caramel'
    | 'mint-choco-chip'
    | 'black-forest';
  surface: BrandSurface;
  aspect: 'tall' | 'wide' | 'square';
}

export interface CartItem {
  key: string;
  flavourId: string;
  name: string;
  price: number;
  scoopStyle: ScoopStyle;
  quantity: number;
  surface: BrandSurface;
  image?: string;
  illustrationKey?: FlavourItem['illustrationKey'];
}
