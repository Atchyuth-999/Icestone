import type {
  CategoryTile,
  FlavourItem,
  GalleryTile,
  PlaceholderReview,
  ScoopStyle,
  SpecialOffer,
} from '../types/store';

export const BRAND = {
  name: 'Scoop Society',
  tagline: 'Crafted to melt slowly, made to smile quickly.',
  heroHeadline: 'Life Is Better With A Little More Scoop.',
  heroSubcopy:
    'Small-batch scoops swirled with vibrant fruit ribbons, toasted waffle crunch, and velvety cream — served fresh for every sweet craving.',
  contactEmail: 'hello@scoopsociety.example',
  contactPhone: '(555) 014-7820',
  contactAddress: '214 Parlour Lane, Sweetwater District (Sample Address)',
  hours: 'Tue–Sun · 11:00 AM – 10:00 PM',
};

export const IMAGES = {
  heroStrawberry: '/src/assets/images/hero_strawberry_cone_1797325518288.jpg',
  belgianChocolate: '/src/assets/images/scoop_belgian_chocolate_1797325518847.jpg',
  vanillaWaffle: '/src/assets/images/scoop_vanilla_waffle_1797325519310.jpg',
  pistachioMint: '/src/assets/images/scoop_pistachio_mint_1797325520830.jpg',
  mangoBlueberry: '/src/assets/images/scoop_mango_blueberry_1797325519291.jpg',
  parlourSundaeShake: '/src/assets/images/parlour_sundae_shake_1797325520916.jpg',
};

export const SCOOP_STYLE_MULTIPLIER: Record<ScoopStyle, { extra: number; label: string }> = {
  'Single Scoop': { extra: 0, label: 'Single Scoop · Cone or Cup' },
  'Double Scoop': { extra: 2.25, label: 'Double Scoop · Waffle Cone' },
  'Take-Home Pint': { extra: 5.5, label: 'Take-Home Pint · 473 ml' },
};

export const FLAVOURS: FlavourItem[] = [
  {
    id: 'strawberry-swirl',
    name: 'Strawberry Swirl',
    category: 'Fruit Flavours',
    shortDescription:
      'Velvety sweet-cream scoops layered with ruby strawberry compote and sun-ripened berry ribbons.',
    fullDescription:
      'Our parlour icon starts with a silky cream base folded gently with slow-simmered strawberry ribbons for bright, juicy sweetness in every spoonful.',
    price: 5.5,
    surface: 'pink',
    image: IMAGES.heroStrawberry,
    isBestseller: true,
    tastingNotes: ['Ripe strawberry', 'Sweet cream', 'Crisp waffle'],
    servingSuggestion: 'Best enjoyed in a warm rolled waffle cone with fresh berries.',
    featuredSpan: true,
  },
  {
    id: 'belgian-chocolate',
    name: 'Belgian Chocolate',
    category: 'Chocolate Collection',
    shortDescription:
      'Deep cocoa richness finished with glossy dark ganache swirls and delicate chocolate curls.',
    fullDescription:
      'Double-churned with dark Belgian cocoa for a spoon-coating silkiness, topped with hand-shaved chocolate ribbons and toasted hazelnut crunch.',
    price: 5.95,
    surface: 'cream',
    image: IMAGES.belgianChocolate,
    isBestseller: true,
    tastingNotes: ['Dark cocoa', 'Velvet ganache', 'Roasted hazelnut'],
    servingSuggestion: 'Pair with a scoop of Classic Vanilla or Salted Caramel.',
  },
  {
    id: 'classic-vanilla',
    name: 'Classic Vanilla',
    category: 'Classic Scoops',
    shortDescription:
      'Fragrant vanilla bean specks folded into a cloud-soft custard base with golden caramel warmth.',
    fullDescription:
      'Timeless, comforting, and speckled with real aromatic vanilla pods. Smooth enough to shine solo, and the ultimate partner for any sundae or crisp cone.',
    price: 4.95,
    surface: 'cream',
    image: IMAGES.vanillaWaffle,
    tastingNotes: ['Vanilla pod', 'Warm custard', 'Honeyed finish'],
    servingSuggestion: 'Serve in our toasted waffle bowl with a caramel drizzle.',
  },
  {
    id: 'pistachio-dream',
    name: 'Pistachio Dream',
    category: 'Premium Gelato',
    shortDescription:
      'Slow-churned roasted pistachio gelato studded with crushed green nuts and crisp cocoa flecks.',
    fullDescription:
      'Nutty, silky, and gently savoury-sweet. Prepared in dense gelato style for a remarkably lush texture finished with crunchy roasted pistachio pieces.',
    price: 6.25,
    surface: 'mint',
    image: IMAGES.pistachioMint,
    isBestseller: true,
    tastingNotes: ['Roasted pistachio', 'Dense gelato', 'Dark choc shard'],
    servingSuggestion: 'Delicious in a waffle cup with a sprig of cool garden mint.',
    featuredSpan: true,
  },
  {
    id: 'mango-delight',
    name: 'Mango Delight',
    category: 'Fruit Flavours',
    shortDescription:
      'Lush golden mango scoops bursting with sunny tropical flavour and a silky melt.',
    fullDescription:
      'Made to capture bright summer afternoons in a bowl — velvety golden mango churned to a smooth, refreshing finish with juicy fruit brightness.',
    price: 5.5,
    surface: 'lavender',
    image: IMAGES.mangoBlueberry,
    isSeasonal: true,
    tastingNotes: ['Golden mango', 'Bright citrus', 'Silky sorbet-cream'],
    servingSuggestion: 'Try alongside Blueberry Cheesecake for a colourful double scoop.',
  },
  {
    id: 'cookies-and-cream',
    name: 'Cookies & Cream',
    category: 'Classic Scoops',
    shortDescription:
      'Sweet cream ice cream generously packed with crunchy dark cocoa wafer biscuits and cookie swirls.',
    fullDescription:
      'Every scoop delivers the nostalgic contrast of cool sweet-cream ice cream and bold, crisp chocolate sandwich biscuit pieces folded in just before freezing.',
    price: 5.45,
    surface: 'lavender',
    illustrationKey: 'cookies-cream',
    tastingNotes: ['Cocoa biscuit', 'Sweet cream', 'Crunchy crumb'],
    servingSuggestion: 'Fantastic blended into a thick parlour milkshake.',
  },
  {
    id: 'blueberry-cheesecake',
    name: 'Blueberry Cheesecake',
    category: 'Ice Cream Cakes',
    shortDescription:
      'Tangy cream-cheese ice cream marbled with jammy blueberry compote and buttery graham crumble.',
    fullDescription:
      'Inspired by slice-of-cake indulgence: rich mascarpone-style cream cheese base swirled with vibrant purple berries and toasted biscuit crumbles.',
    price: 5.95,
    surface: 'lavender',
    illustrationKey: 'blueberry-cheesecake',
    isSeasonal: true,
    tastingNotes: ['Wild blueberry', 'Velvet cheesecake', 'Buttery biscuit'],
    servingSuggestion: 'Enjoy in a chilled ceramic cup with extra biscuit crumble.',
  },
  {
    id: 'salted-caramel',
    name: 'Salted Caramel',
    category: 'Sundaes',
    shortDescription:
      'Toasted amber caramel ice cream balanced with a delicate flaky sea-salt finish and toffee ribbons.',
    fullDescription:
      'Slow-cooked golden caramel gives this scoop a deep butterscotch aroma, cut with just enough crisp salt crystals to keep every bite lively.',
    price: 5.75,
    surface: 'pink',
    illustrationKey: 'salted-caramel',
    tastingNotes: ['Amber caramel', 'Flaky salt', 'Butterscotch'],
    servingSuggestion: 'Crown a warm waffle sundae with extra caramel ribbon.',
  },
  {
    id: 'mint-chocolate-chip',
    name: 'Mint Chocolate Chip',
    category: 'Milkshakes',
    shortDescription:
      'Breezy cool mint cream speckled with snappy dark chocolate shards for a crisp refreshing scoop.',
    fullDescription:
      'Clean, invigorating mint paired with razor-thin pockets of dark chocolate that melt right on the tongue. Equally irresistible in a cone or tall shake.',
    price: 5.45,
    surface: 'mint',
    illustrationKey: 'mint-choco-chip',
    tastingNotes: ['Garden mint', 'Snappy dark choc', 'Cool cream'],
    servingSuggestion: 'Refreshingly crisp in a dark cocoa dipped cone.',
  },
  {
    id: 'black-forest',
    name: 'Black Forest',
    category: 'Seasonal Specials',
    shortDescription:
      'Rich chocolate cream layered with tart dark cherry ripple, whipped vanilla swirls, and cocoa shavings.',
    fullDescription:
      'A playful frozen tribute to the classic patisserie gateau — lush chocolate scoops threaded with ruby cherry compote and velvety cream notes.',
    price: 6.15,
    surface: 'pink',
    illustrationKey: 'black-forest',
    isSeasonal: true,
    tastingNotes: ['Dark cherry', 'Rich cocoa', 'Velvet swirl'],
    servingSuggestion: 'Order as a double scoop or celebratory ice cream cake slice.',
  },
];

export const CATEGORY_TILES: CategoryTile[] = [
  {
    id: 'cat-classic',
    name: 'Classic Scoops',
    subtitle: 'Timeless vanilla bean and cookie favourites',
    itemCountLabel: '2 signature scoops',
    surface: 'cream',
    image: IMAGES.vanillaWaffle,
    iconKey: 'classic',
  },
  {
    id: 'cat-fruit',
    name: 'Fruit Flavours',
    subtitle: 'Vibrant berries and sunny golden mango',
    itemCountLabel: '2 vibrant scoops',
    surface: 'pink',
    image: IMAGES.heroStrawberry,
    iconKey: 'fruit',
  },
  {
    id: 'cat-chocolate',
    name: 'Chocolate Collection',
    subtitle: 'Velvety Belgian cocoa and fudge ribbons',
    itemCountLabel: 'Rich cocoa craft',
    surface: 'cream',
    image: IMAGES.belgianChocolate,
    iconKey: 'chocolate',
  },
  {
    id: 'cat-gelato',
    name: 'Premium Gelato',
    subtitle: 'Dense, slow-churned roasted nut textures',
    itemCountLabel: 'Silky dense churn',
    surface: 'mint',
    image: IMAGES.pistachioMint,
    iconKey: 'gelato',
  },
  {
    id: 'cat-sundaes',
    name: 'Sundaes',
    subtitle: 'Layered glasses, warm sauces, waffle crunch',
    itemCountLabel: 'Parlour classics',
    surface: 'pink',
    image: IMAGES.parlourSundaeShake,
    iconKey: 'sundae',
  },
  {
    id: 'cat-cakes',
    name: 'Ice Cream Cakes',
    subtitle: 'Layered celebration scoops & biscuit bases',
    itemCountLabel: 'Party-ready tiers',
    surface: 'lavender',
    iconKey: 'cake',
  },
  {
    id: 'cat-milkshakes',
    name: 'Milkshakes',
    subtitle: 'Thick hand-spun shakes crowned with cream',
    itemCountLabel: 'Spun to order',
    surface: 'mint',
    iconKey: 'milkshake',
  },
  {
    id: 'cat-seasonal',
    name: 'Seasonal Specials',
    subtitle: 'Limited small-batch fruit and cherry swirls',
    itemCountLabel: 'Rotating batches',
    surface: 'lavender',
    image: IMAGES.mangoBlueberry,
    iconKey: 'seasonal',
  },
];

export const QUALITY_PILLARS = [
  {
    number: '01',
    title: 'Fresh Ingredients',
    description:
      'Bright berries, fragrant vanilla pods, and ripe seasonal fruit prepared in small kitchen batches for vivid natural colour and aroma.',
    surface: 'pink' as const,
  },
  {
    number: '02',
    title: 'Rich Flavours',
    description:
      'Deep roasted cocoa, toasted amber caramel, and slow-roasted pistachios folded cleanly so every spoonful tastes unmistakable.',
    surface: 'cream' as const,
  },
  {
    number: '03',
    title: 'Creamy Texture',
    description:
      'Carefully balanced churning creates a velvety, slow-melting scoop that stays lush from the very first bite to the tip of the cone.',
    surface: 'mint' as const,
  },
  {
    number: '04',
    title: 'Carefully Selected Ingredients',
    description:
      'Every ribbon, biscuit crumble, and chocolate curl is chosen for texture and harmony — crisp crunch beside silky cream.',
    surface: 'lavender' as const,
  },
  {
    number: '05',
    title: 'Creative Flavour Combinations',
    description:
      'From blueberry cheesecake with buttery crumble to tart dark cherry Black Forest, our menu delights classic and curious palates alike.',
    surface: 'pink' as const,
  },
];

export const SPECIAL_OFFERS: SpecialOffer[] = [
  {
    id: 'offer-buy-2-get-1',
    title: 'Buy 2 Scoops, Get 1 More',
    code: 'SAMPLE-TRIO',
    description:
      'Mix any three favourite scoops in a waffle bowl or chilled cup — ideal for tasting Strawberry Swirl, Belgian Chocolate, and Pistachio together.',
    highlightNote: 'Sample Demo Offer · Parlour Trio',
    surface: 'pink',
    actionLabel: 'Add Demo Trio ($11.00)',
    bundlePrice: 11.0,
    bundleFlavourId: 'strawberry-swirl',
  },
  {
    id: 'offer-weekend',
    title: 'Weekend Special',
    code: 'SAMPLE-SUNDAE',
    description:
      'Warm waffle cones and layered caramel-berry sundaes paired with a complimentary topping drizzle every Friday through Sunday.',
    highlightNote: 'Sample Demo Offer · Fri–Sun',
    surface: 'mint',
    actionLabel: 'Explore Sundaes',
    targetCategory: 'Sundaes',
  },
  {
    id: 'offer-family-pack',
    title: 'Family Ice Cream Pack',
    code: 'SAMPLE-FAMILY',
    description:
      'Four hand-packed pints plus a stack of crisp house-rolled waffle cones so everyone at the table can build their own scoop tower.',
    highlightNote: 'Sample Demo Offer · 4 Pints + Cones',
    surface: 'lavender',
    actionLabel: 'Add Family Pack ($28.00)',
    bundlePrice: 28.0,
    bundleFlavourId: 'classic-vanilla',
  },
  {
    id: 'offer-seasonal',
    title: 'Seasonal Flavour Collection',
    code: 'SAMPLE-SEASON',
    description:
      'Taste our rotating limited-batch creations including Alphonso Mango Delight, Blueberry Cheesecake, and tart cherry Black Forest.',
    highlightNote: 'Sample Demo Offer · Limited Batch',
    surface: 'cream',
    actionLabel: 'View Seasonal Scoops',
    targetCategory: 'Seasonal Specials',
  },
];

export const PLACEHOLDER_REVIEWS: PlaceholderReview[] = [
  {
    id: 'rev-1',
    sampleLabel: 'Sample Placeholder Review 01',
    visitorLabel: 'Parlour Guest Placeholder',
    flavourMentioned: 'Strawberry Swirl',
    rating: 5,
    quote:
      'Example feedback slot: visitors can highlight the vibrant strawberry ribbon, creamy texture, and crisp freshly rolled waffle cone experience.',
    surface: 'pink',
  },
  {
    id: 'rev-2',
    sampleLabel: 'Sample Placeholder Review 02',
    visitorLabel: 'Weekend Visitor Placeholder',
    flavourMentioned: 'Belgian Chocolate & Pistachio Dream',
    rating: 5,
    quote:
      'Example feedback slot: ready to showcase genuine customer stories about pairing deep Belgian cocoa with roasted pistachio gelato.',
    surface: 'mint',
  },
  {
    id: 'rev-3',
    sampleLabel: 'Sample Placeholder Review 03',
    visitorLabel: 'Family Order Placeholder',
    flavourMentioned: 'Family Pack & Milkshakes',
    rating: 5,
    quote:
      'Example feedback slot: space reserved for verified customer testimonials once live parlour reviews are connected.',
    surface: 'lavender',
  },
];

export const GALLERY_TILES: GalleryTile[] = [
  {
    id: 'gal-1',
    title: 'Towering Strawberry Waffle Cone',
    caption: 'Triple scoop Strawberry Swirl & Vanilla Bean crowned with fresh berries.',
    category: 'Waffle Cones',
    image: IMAGES.heroStrawberry,
    surface: 'pink',
    aspect: 'tall',
  },
  {
    id: 'gal-2',
    title: 'Parlour Sundae & Berry Shake Counter',
    caption: 'Morning light across our marble counter with layered sundaes and spun shakes.',
    category: 'Sundaes & Milkshakes',
    image: IMAGES.parlourSundaeShake,
    surface: 'cream',
    aspect: 'wide',
  },
  {
    id: 'gal-3',
    title: 'Velvet Belgian Chocolate Bowl',
    caption: 'Glossy dark ganache ribbons, chocolate curls, and roasted hazelnuts.',
    category: 'Chocolate Craft',
    image: IMAGES.belgianChocolate,
    surface: 'cream',
    aspect: 'square',
  },
  {
    id: 'gal-4',
    title: 'Roasted Pistachio Waffle Cup',
    caption: 'Slow-churned pistachio gelato finished with crushed nuts and mint.',
    category: 'Gelato Scoops',
    image: IMAGES.pistachioMint,
    surface: 'mint',
    aspect: 'square',
  },
  {
    id: 'gal-5',
    title: 'Alphonso Mango & Blueberry Bowl',
    caption: 'Colourful fruit scoops plated with fresh mango cubes and biscuit crumble.',
    category: 'Colourful Desserts',
    image: IMAGES.mangoBlueberry,
    surface: 'lavender',
    aspect: 'wide',
  },
  {
    id: 'gal-6',
    title: 'Madagascar Vanilla & Caramel Crisp',
    caption: 'Speckled vanilla bean scoops nestled in toasted waffle cups.',
    category: 'Classic Preparation',
    image: IMAGES.vanillaWaffle,
    surface: 'cream',
    aspect: 'square',
  },
  {
    id: 'gal-7',
    title: 'Black Forest Cherry Gateau Scoop',
    caption: 'Playful studio dessert art celebrating cherry ripple and dark cocoa.',
    category: 'Seasonal Art',
    illustrationKey: 'black-forest',
    surface: 'pink',
    aspect: 'square',
  },
];
