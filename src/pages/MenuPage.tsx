import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Plus, Tag, MapPin, Flame, Check } from 'lucide-react';
import { useStoreCart } from '../context/StoreCartContext';
import type { MenuItem, CartItem } from '../types';

const CATEGORIES = [
  { slug: 'all', label: 'All Menu' },
  { slug: 'feast-deals', label: 'Feast Deals' },
  { slug: 'pizza', label: 'Gourmet Pizza' },
  { slug: 'pasta', label: 'Fresh Pasta' },
  { slug: 'salad', label: 'Salads' },
  { slug: 'sides', label: 'Sides' },
  { slug: 'desserts', label: 'Desserts' },
];

export const MenuPage: React.FC = () => {
  const {
    menuItems,
    stores,
    loadingData,
    selectedStore,
    setSelectedStoreSlug,
    addToCart,
    applyPromoCode,
    promoCode,
    setIsCartOpen,
    cartCount,
  } = useStoreCart();

  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('category') || 'all';
  const storeParam = searchParams.get('store');

  const [activeCategory, setActiveCategory] = useState<string>(initialCat);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [dietaryFilter, setDietaryFilter] = useState<string>('all');
  const [selectedSizes, setSelectedSizes] = useState<Record<number, CartItem['size']>>({});

  useEffect(() => {
    const cat = searchParams.get('category') || 'all';
    setActiveCategory(cat);
  }, [searchParams]);

  useEffect(() => {
    if (storeParam && (storeParam === 'petersham' || storeParam === 'werribee')) {
      setSelectedStoreSlug(storeParam);
    }
  }, [storeParam, setSelectedStoreSlug]);

  const handleCategoryChange = (slug: string) => {
    setActiveCategory(slug);
    if (slug === 'all') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', slug);
    }
    setSearchParams(searchParams);
  };

  const filteredItems = useMemo(() => {
    return menuItems.filter((item) => {
      if (activeCategory !== 'all' && item.category !== activeCategory) return false;
      if (dietaryFilter !== 'all') {
        const tags = Array.isArray(item.dietary_tags) ? item.dietary_tags : [];
        if (!tags.some((t) => t.toLowerCase().includes(dietaryFilter.toLowerCase()))) {
          return false;
        }
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          item.name.toLowerCase().includes(q) || item.description.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [menuItems, activeCategory, dietaryFilter, searchQuery]);

  const getSizeExtra = (size?: CartItem['size']) => {
    if (size === 'Large') return 4;
    if (size === 'Family') return 8;
    if (size === 'Gluten Free') return 4.5;
    return 0;
  };

  const handleAddItem = (item: MenuItem) => {
    const chosenSize =
      item.category === 'pizza' ? selectedSizes[item.id] || 'Large' : 'Regular';
    const extra = item.category === 'pizza' ? getSizeExtra(chosenSize) : 0;
    addToCart(item, chosenSize, extra);
  };

  return (
    <div className="bg-[#FAF7F2] min-h-screen pb-24">
      {/* Dark Banner Header */}
      <section className="bg-[#0E0D12] text-white py-12 sm:py-16 border-b border-white/10">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="font-script text-[#F5B81C] text-2xl">Crafted Fresh Daily</p>
            <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight mt-1">
              MENU &amp; <span className="text-[#ED1233]">FEAST DEALS</span>
            </h1>
            <p className="mt-2 text-sm text-white/75 max-w-xl">
              Hand-stretched dough, signature sauces, Coeliac-safe gluten-free bases, fresh pastas &amp; combo deals.
            </p>
          </div>

          {/* Active Store Switcher + Promo Pill */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2 bg-[#1A2027] border border-white/15 rounded-xl px-3.5 py-2 text-xs">
              <MapPin className="w-4 h-4 text-[#ED1233]" />
              <span className="text-white/70">Ordering from:</span>
              <select
                value={selectedStore?.slug || 'petersham'}
                onChange={(e) => setSelectedStoreSlug(e.target.value)}
                className="bg-transparent font-bold text-white focus:outline-none cursor-pointer"
              >
                {stores.map((s) => (
                  <option key={s.slug} value={s.slug} className="text-black">
                    {s.short_name}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={() => applyPromoCode('APP10')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#F5B81C] text-[#171C21] text-xs font-extrabold uppercase tracking-wider hover:bg-[#FFCA3A] cursor-pointer"
            >
              {promoCode === 'APP10' ? <Check className="w-3.5 h-3.5" /> : <Tag className="w-3.5 h-3.5" />}
              <span>{promoCode === 'APP10' ? 'APP10 Applied ($10 Off)' : 'Apply Code APP10'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Category Filter Bar + Search */}
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-8">
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {CATEGORIES.map((cat) => {
                const active = activeCategory === cat.slug;
                return (
                  <button
                    key={cat.slug}
                    type="button"
                    onClick={() => handleCategoryChange(cat.slug)}
                    className={`px-4 py-2 rounded-full text-xs font-extrabold uppercase tracking-wider whitespace-nowrap transition-all cursor-pointer ${
                      active
                        ? 'bg-[#ED1233] text-white shadow-md shadow-[#ED1233]/25'
                        : 'bg-white text-[#171C21] border border-[#E6DFD3] hover:border-[#ED1233]'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
              <div className="relative flex-1 sm:w-60">
                <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search pizzas, prawns, pasta..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3.5 py-2 rounded-full bg-white border border-[#E6DFD3] text-xs focus:outline-none focus:border-[#ED1233]"
                />
              </div>

              <select
                value={dietaryFilter}
                onChange={(e) => setDietaryFilter(e.target.value)}
                className="px-3.5 py-2 rounded-full bg-white border border-[#E6DFD3] text-xs font-semibold text-[#171C21] focus:outline-none focus:border-[#ED1233]"
              >
                <option value="all">All Dietary</option>
                <option value="GF">Coeliac Safe (GF)</option>
                <option value="Vegetarian">Vegetarian</option>
                <option value="Spicy">Spicy</option>
              </select>
            </div>
          </div>
        </div>

        {/* Menu Grid */}
        {loadingData ? (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div key={n} className="h-80 rounded-2xl bg-white animate-pulse" />
            ))}
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="mt-12 bg-white rounded-2xl p-12 text-center border border-[#ECE5DA]">
            <p className="text-base font-bold text-[#171C21]">No menu items match your filter.</p>
            <button
              type="button"
              onClick={() => {
                handleCategoryChange('all');
                setDietaryFilter('all');
                setSearchQuery('');
              }}
              className="mt-3 px-4 py-2 rounded-lg bg-[#ED1233] text-white text-xs font-bold uppercase cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => {
              const currentSize =
                item.category === 'pizza' ? selectedSizes[item.id] || 'Large' : 'Regular';
              const displayPrice =
                Number(item.price) +
                (item.category === 'pizza' ? getSizeExtra(currentSize) : 0);

              return (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl overflow-hidden border border-[#ECE5DA] shadow-[0_8px_24px_rgba(20,15,10,0.05)] flex flex-col justify-between group"
                >
                  <div>
                    <div className="relative h-48 overflow-hidden bg-[#15181D]">
                      <img
                        src={item.image_url}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      {item.badge && (
                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#ED1233] text-white text-[10px] font-extrabold uppercase tracking-wider shadow">
                          {item.badge}
                        </span>
                      )}
                      {Array.isArray(item.dietary_tags) && item.dietary_tags.length > 0 && (
                        <div className="absolute bottom-2.5 right-2.5 flex gap-1">
                          {item.dietary_tags.map((t) => (
                            <span
                              key={t}
                              className="px-2 py-0.5 rounded-full bg-black/75 backdrop-blur-xs text-white text-[10px] font-semibold flex items-center gap-1"
                            >
                              {t === 'Spicy' && <Flame className="w-2.5 h-2.5 text-amber-400" />}
                              {t}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="p-5">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-[17px] font-extrabold text-[#171C21] leading-snug">
                          {item.name}
                        </h3>
                        <span className="text-[17px] font-black text-[#ED1233] shrink-0">
                          ${displayPrice.toFixed(2)}
                        </span>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-[#646D78]">
                        {item.description}
                      </p>

                      {item.category === 'pizza' && (
                        <div className="mt-4">
                          <div className="grid grid-cols-4 gap-1 bg-[#FAF7F2] p-1 rounded-lg border border-[#EAE2D6]">
                            {(['Regular', 'Large', 'Family', 'Gluten Free'] as const).map((sz) => (
                              <button
                                key={sz}
                                type="button"
                                onClick={() =>
                                  setSelectedSizes((prev) => ({ ...prev, [item.id]: sz }))
                                }
                                className={`py-1 rounded text-[10px] font-bold transition-colors cursor-pointer ${
                                  currentSize === sz
                                    ? 'bg-[#0A0E11] text-white'
                                    : 'text-gray-600 hover:text-black'
                                }`}
                              >
                                {sz === 'Gluten Free' ? 'GF Safe' : sz}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="px-5 pb-5">
                    <button
                      type="button"
                      onClick={() => handleAddItem(item)}
                      className="w-full py-2.5 rounded-xl bg-[#ED1233] hover:bg-[#D10E2D] text-white text-xs font-extrabold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Plus className="w-4 h-4 stroke-[2.5]" />
                      <span>Add to Order • ${displayPrice.toFixed(2)}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Sticky Bottom Cart Bar when items are in cart */}
      {cartCount > 0 && (
        <div className="fixed bottom-5 right-5 z-30">
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="px-6 py-3.5 rounded-full bg-[#0A0E11] hover:bg-[#1C242C] text-white border border-white/15 shadow-2xl text-xs font-extrabold uppercase tracking-wider flex items-center gap-2.5 cursor-pointer"
          >
            <span className="w-5 h-5 rounded-full bg-[#ED1233] text-white flex items-center justify-center text-[11px]">
              {cartCount}
            </span>
            <span>View Cart &amp; Checkout →</span>
          </button>
        </div>
      )}
    </div>
  );
};
