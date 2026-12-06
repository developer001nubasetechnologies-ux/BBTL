import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { StoreLocation, MenuItem, CustomerReview, CartItem, OrderConfirmation } from '../types';

interface StoreCartContextValue {
  stores: StoreLocation[];
  menuItems: MenuItem[];
  reviews: CustomerReview[];
  loadingData: boolean;
  dataError: string | null;
  refreshReviews: () => Promise<void>;

  selectedStoreSlug: string;
  selectedStore: StoreLocation | undefined;
  setSelectedStoreSlug: (slug: string) => void;

  orderType: 'pickup' | 'delivery';
  setOrderType: (type: 'pickup' | 'delivery') => void;

  cart: CartItem[];
  addToCart: (item: MenuItem, size?: CartItem['size'], extraPrice?: number) => void;
  updateQuantity: (index: number, delta: number) => void;
  removeFromCart: (index: number) => void;
  clearCart: () => void;
  cartCount: number;
  cartSubtotal: number;

  promoCode: string;
  setPromoCode: (code: string) => void;
  applyPromoCode: (code: string) => boolean;

  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isStoreModalOpen: boolean;
  setIsStoreModalOpen: (open: boolean) => void;
  directionsStore: StoreLocation | null;
  setDirectionsStore: (store: StoreLocation | null) => void;
  legalModal: 'terms' | 'privacy' | null;
  setLegalModal: (modal: 'terms' | 'privacy' | null) => void;
  isAppModalOpen: boolean;
  setIsAppModalOpen: (open: boolean) => void;
  isReviewModalOpen: boolean;
  setIsReviewModalOpen: (open: boolean) => void;

  lastOrder: OrderConfirmation | null;
  setLastOrder: (order: OrderConfirmation | null) => void;

  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const StoreCartContext = createContext<StoreCartContextValue | undefined>(undefined);

export const StoreCartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [stores, setStores] = useState<StoreLocation[]>([]);
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [reviews, setReviews] = useState<CustomerReview[]>([]);
  const [loadingData, setLoadingData] = useState<boolean>(true);
  const [dataError, setDataError] = useState<string | null>(null);

  const [selectedStoreSlug, setSelectedStoreSlugState] = useState<string>(() => {
    try {
      return localStorage.getItem('tpm_store_slug') || '';
    } catch {
      return '';
    }
  });

  const [orderType, setOrderType] = useState<'pickup' | 'delivery'>('pickup');
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('tpm_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [promoCode, setPromoCode] = useState<string>('');
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isStoreModalOpen, setIsStoreModalOpen] = useState<boolean>(false);
  const [directionsStore, setDirectionsStore] = useState<StoreLocation | null>(null);
  const [legalModal, setLegalModal] = useState<'terms' | 'privacy' | null>(null);
  const [isAppModalOpen, setIsAppModalOpen] = useState<boolean>(false);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState<boolean>(false);
  const [lastOrder, setLastOrder] = useState<OrderConfirmation | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3200);
  }, []);

  const fetchAllData = useCallback(async () => {
    setLoadingData(true);
    setDataError(null);
    try {
      const [storesRes, menuRes, reviewsRes] = await Promise.all([
        fetch('/api/stores'),
        fetch('/api/menu'),
        fetch('/api/reviews'),
      ]);
      if (!storesRes.ok || !menuRes.ok || !reviewsRes.ok) {
        throw new Error('Unable to load store and menu data. Please refresh.');
      }
      const [storesData, menuData, reviewsData] = await Promise.all([
        storesRes.json(),
        menuRes.json(),
        reviewsRes.json(),
      ]);
      setStores(Array.isArray(storesData) ? storesData : []);
      setMenuItems(
        Array.isArray(menuData)
          ? menuData.map((m: MenuItem) => ({ ...m, price: Number(m.price) }))
          : []
      );
      setReviews(Array.isArray(reviewsData) ? reviewsData : []);
    } catch (err) {
      console.error('Data load error:', err);
      setDataError(err instanceof Error ? err.message : 'Failed to load data');
    } finally {
      setLoadingData(false);
    }
  }, []);

  const refreshReviews = useCallback(async () => {
    try {
      const res = await fetch('/api/reviews');
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data)) setReviews(data);
      }
    } catch (err) {
      console.error('Refresh reviews error:', err);
    }
  }, []);

  useEffect(() => {
    fetchAllData();
  }, [fetchAllData]);

  useEffect(() => {
    try {
      localStorage.setItem('tpm_cart', JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  }, [cart]);

  const setSelectedStoreSlug = useCallback((slug: string) => {
    setSelectedStoreSlugState(slug);
    try {
      localStorage.setItem('tpm_store_slug', slug);
    } catch {
      // ignore
    }
  }, []);

  const selectedStore = stores.find((s) => s.slug === selectedStoreSlug) || stores[0];

  const addToCart = useCallback(
    (item: MenuItem, size?: CartItem['size'], extraPrice = 0) => {
      const unitPrice = Number((Number(item.price) + extraPrice).toFixed(2));
      setCart((prev) => {
        const existingIdx = prev.findIndex(
          (ci) => ci.menuItem.id === item.id && (ci.size || 'Regular') === (size || 'Regular')
        );
        if (existingIdx >= 0) {
          const updated = [...prev];
          updated[existingIdx] = {
            ...updated[existingIdx],
            quantity: updated[existingIdx].quantity + 1,
          };
          return updated;
        }
        return [...prev, { menuItem: item, quantity: 1, size: size || 'Regular', unitPrice }];
      });
      showToast(`Added ${item.name} to your order`);
    },
    [showToast]
  );

  const updateQuantity = useCallback((index: number, delta: number) => {
    setCart((prev) => {
      const updated = [...prev];
      const target = updated[index];
      if (!target) return prev;
      const nextQty = target.quantity + delta;
      if (nextQty <= 0) {
        updated.splice(index, 1);
      } else {
        updated[index] = { ...target, quantity: nextQty };
      }
      return updated;
    });
  }, []);

  const removeFromCart = useCallback((index: number) => {
    setCart((prev) => prev.filter((_, idx) => idx !== index));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const applyPromoCode = useCallback(
    (code: string) => {
      const clean = code.trim().toUpperCase();
      if (clean === 'APP10') {
        setPromoCode('APP10');
        showToast('Promo code APP10 applied — $10 off orders $20+!');
        return true;
      }
      return false;
    },
    [showToast]
  );

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartSubtotal = Number(
    cart.reduce((acc, item) => acc + item.unitPrice * item.quantity, 0).toFixed(2)
  );

  return (
    <StoreCartContext.Provider
      value={{
        stores,
        menuItems,
        reviews,
        loadingData,
        dataError,
        refreshReviews,
        selectedStoreSlug,
        selectedStore,
        setSelectedStoreSlug,
        orderType,
        setOrderType,
        cart,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        cartCount,
        cartSubtotal,
        promoCode,
        setPromoCode,
        applyPromoCode,
        isCartOpen,
        setIsCartOpen,
        isStoreModalOpen,
        setIsStoreModalOpen,
        directionsStore,
        setDirectionsStore,
        legalModal,
        setLegalModal,
        isAppModalOpen,
        setIsAppModalOpen,
        isReviewModalOpen,
        setIsReviewModalOpen,
        lastOrder,
        setLastOrder,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </StoreCartContext.Provider>
  );
};

export const useStoreCart = (): StoreCartContextValue => {
  const ctx = useContext(StoreCartContext);
  if (!ctx) throw new Error('useStoreCart must be used within StoreCartProvider');
  return ctx;
};
