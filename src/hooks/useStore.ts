import { useCallback, useEffect, useState } from 'react';
import { FLAVOURS, SCOOP_STYLE_MULTIPLIER } from '../data/storeData';
import type {
  CartItem,
  FlavourItem,
  ScoopStyle,
  SpecialOffer,
} from '../types/store';

const CART_STORAGE_KEY = 'scoop_society_demo_cart_v1';
const FAV_STORAGE_KEY = 'scoop_society_demo_favs_v1';

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function useStore() {
  const [cart, setCart] = useState<CartItem[]>(() =>
    readStorage<CartItem[]>(CART_STORAGE_KEY, [])
  );
  const [favourites, setFavourites] = useState<string[]>(() =>
    readStorage<string[]>(FAV_STORAGE_KEY, ['strawberry-swirl'])
  );
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota issues in restricted browsers
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(FAV_STORAGE_KEY, JSON.stringify(favourites));
    } catch {
      // Ignore storage quota issues in restricted browsers
    }
  }, [favourites]);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const addFlavourToCart = useCallback(
    (flavour: FlavourItem, scoopStyle: ScoopStyle = 'Single Scoop') => {
      const unitPrice = Number(
        (flavour.price + SCOOP_STYLE_MULTIPLIER[scoopStyle].extra).toFixed(2)
      );
      const itemKey = `${flavour.id}__${scoopStyle}`;

      setCart((prev) => {
        const existing = prev.find((i) => i.key === itemKey);
        if (existing) {
          return prev.map((i) =>
            i.key === itemKey ? { ...i, quantity: i.quantity + 1 } : i
          );
        }
        return [
          ...prev,
          {
            key: itemKey,
            flavourId: flavour.id,
            name: flavour.name,
            price: unitPrice,
            scoopStyle,
            quantity: 1,
            surface: flavour.surface,
            image: flavour.image,
            illustrationKey: flavour.illustrationKey,
          },
        ];
      });
      showToast(`Added ${flavour.name} (${scoopStyle}) to your bag`);
    },
    [showToast]
  );

  const addOfferBundleToCart = useCallback(
    (offer: SpecialOffer) => {
      if (!offer.bundlePrice) return;
      const baseFlavour =
        FLAVOURS.find((f) => f.id === offer.bundleFlavourId) ?? FLAVOURS[0];
      const itemKey = `offer__${offer.id}`;

      setCart((prev) => {
        const existing = prev.find((i) => i.key === itemKey);
        if (existing) {
          return prev.map((i) =>
            i.key === itemKey ? { ...i, quantity: i.quantity + 1 } : i
          );
        }
        return [
          ...prev,
          {
            key: itemKey,
            flavourId: baseFlavour.id,
            name: `${offer.title} (Demo Bundle)`,
            price: offer.bundlePrice!,
            scoopStyle: 'Take-Home Pint',
            quantity: 1,
            surface: offer.surface,
            image: baseFlavour.image,
            illustrationKey: baseFlavour.illustrationKey,
          },
        ];
      });
      showToast(`Added ${offer.title} demo bundle to your bag`);
    },
    [showToast]
  );

  const updateQuantity = useCallback((key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeFromCart = useCallback((key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const toggleFavourite = useCallback(
    (flavourId: string) => {
      setFavourites((prev) => {
        const exists = prev.includes(flavourId);
        const flavour = FLAVOURS.find((f) => f.id === flavourId);
        if (exists) {
          if (flavour) showToast(`Removed ${flavour.name} from saved`);
          return prev.filter((id) => id !== flavourId);
        }
        if (flavour) showToast(`Saved ${flavour.name} to favourites`);
        return [...prev, flavourId];
      });
    },
    [showToast]
  );

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return {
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
  };
}
