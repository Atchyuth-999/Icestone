import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { FLAVOURS } from './data/storeData';
import type { FlavourCategory, FlavourItem } from './types/store';
import { useStore } from './hooks/useStore';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FlavourSection } from './components/FlavourSection';
import { BestSellers } from './components/BestSellers';
import { CategorySection } from './components/CategorySection';
import { StoryAndIngredients } from './components/StoryAndIngredients';
import { OffersAndReviews } from './components/OffersAndReviews';
import { GalleryAndCommunity } from './components/GalleryAndCommunity';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { ProductModal } from './components/ProductModal';

export default function App() {
  const {
    cart,
    cartCount,
    subtotal,
    favourites,
    toastMessage,
    addFlavourToCart,
    addOfferBundleToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    toggleFavourite,
  } = useStore();

  const [cartOpen, setCartOpen] = useState(false);
  const [activeFlavour, setActiveFlavour] = useState<FlavourItem | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<
    FlavourCategory | 'All'
  >('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showFavouritesOnly, setShowFavouritesOnly] = useState(false);

  const scrollToFlavours = () => {
    const el = document.getElementById('flavours');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleExploreCategory = (category: FlavourCategory) => {
    setSelectedCategory(category);
    setShowFavouritesOnly(false);
    setSearchQuery('');
    scrollToFlavours();
  };

  const handleOrderNow = () => {
    if (cartCount > 0) {
      setCartOpen(true);
    } else {
      scrollToFlavours();
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF1D6] text-[#5C4033]">
      <Navbar
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
        onOrderNow={handleOrderNow}
      />

      <main className="flex-1">
        <Hero
          onExploreFlavours={scrollToFlavours}
          onOrderScoop={() => {
            if (cartCount > 0) {
              setCartOpen(true);
            } else {
              setActiveFlavour(FLAVOURS[0]);
            }
          }}
          onQuickAddHeroFlavour={(flavour) => {
            addFlavourToCart(flavour, 'Single Scoop');
          }}
        />

        <FlavourSection
          flavours={FLAVOURS}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          showFavouritesOnly={showFavouritesOnly}
          onToggleFavouritesOnly={() => setShowFavouritesOnly((prev) => !prev)}
          favourites={favourites}
          onToggleFavourite={toggleFavourite}
          onAddToCart={(flavour) => addFlavourToCart(flavour, 'Single Scoop')}
          onSelectFlavour={setActiveFlavour}
        />

        <BestSellers
          onAddToCart={(flavour, style) =>
            addFlavourToCart(flavour, style ?? 'Single Scoop')
          }
          onSelectFlavour={setActiveFlavour}
        />

        <CategorySection onExploreCategory={handleExploreCategory} />

        <StoryAndIngredients onExploreFlavours={scrollToFlavours} />

        <OffersAndReviews
          onApplyOffer={(offer) => {
            addOfferBundleToCart(offer);
            setCartOpen(true);
          }}
          onExploreCategory={handleExploreCategory}
        />

        <GalleryAndCommunity />
      </main>

      <Footer onSelectCategory={handleExploreCategory} />

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        subtotal={subtotal}
        onUpdateQty={updateQuantity}
        onRemove={removeFromCart}
        onClearCart={clearCart}
        onBrowseFlavours={scrollToFlavours}
      />

      <ProductModal
        flavour={activeFlavour}
        isFavourite={
          activeFlavour ? favourites.includes(activeFlavour.id) : false
        }
        onClose={() => setActiveFlavour(null)}
        onToggleFavourite={toggleFavourite}
        onAddToCart={addFlavourToCart}
      />

      {/* Lightweight Toast Feedback */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 max-w-sm rounded-full bg-[#432D23] text-[#FFF1D6] px-5 py-3 shadow-[0_12px_30px_rgba(67,45,35,0.28)] flex items-center gap-2.5 text-[13.5px] font-medium"
        >
          <span className="w-5 h-5 rounded-full bg-[#A8DADC] text-[#432D23] flex items-center justify-center shrink-0">
            <Check className="w-3.5 h-3.5" />
          </span>
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
