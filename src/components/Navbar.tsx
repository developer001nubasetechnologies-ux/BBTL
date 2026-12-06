import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ChevronDown, MapPin, Menu, X, ShoppingBag } from 'lucide-react';
import { useStoreCart } from '../context/StoreCartContext';

export const Navbar: React.FC = () => {
  const {
    stores,
    selectedStoreSlug,
    selectedStore,
    setSelectedStoreSlug,
    cartCount,
    setIsCartOpen,
    setIsStoreModalOpen,
  } = useStoreCart();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'locations' | 'menu' | null>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleScrollToLocations = () => {
    setOpenDropdown(null);
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate('/#locations');
      setTimeout(() => {
        document.getElementById('locations')?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      document.getElementById('locations')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectStoreAndScroll = (slug: string) => {
    setSelectedStoreSlug(slug);
    handleScrollToLocations();
  };

  const menuCategories = [
    { label: 'Feast Deals', slug: 'feast-deals' },
    { label: 'Gourmet & Traditional Pizza', slug: 'pizza' },
    { label: 'Fresh Pasta', slug: 'pasta' },
    { label: 'Crisp Salads', slug: 'salad' },
    { label: 'Oven-Baked Sides', slug: 'sides' },
    { label: 'Indulgent Desserts', slug: 'desserts' },
  ];

  const activeStoreLabel = selectedStoreSlug
    ? selectedStore?.slug === 'werribee'
      ? 'Werribee VIC'
      : 'Petersham NSW'
    : 'Select Store';

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-40 bg-[#0A0E11]/98 backdrop-blur-md border-b border-white/[0.06]"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 h-[82px] flex items-center justify-between gap-4">
        {/* Official Crest Logo */}
        <Link
          to="/"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center shrink-0 group"
          aria-label="The Pizza Maker Home"
        >
          <img
            src="/images/logo.png"
            alt="The Pizza Maker Gourmet Pizza Bar"
            className="h-[62px] w-auto object-contain transition-transform duration-200 group-hover:scale-105"
          />
        </Link>

        {/* Desktop Navigation matching PDF */}
        <nav className="hidden lg:flex items-center gap-7 text-[14px] font-medium text-white/90">
          <Link
            to="/"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className={`transition-colors hover:text-[#FF1D42] ${
              location.pathname === '/' ? 'text-white font-semibold' : 'text-white/85'
            }`}
          >
            Home
          </Link>

          {/* Locations Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() =>
                setOpenDropdown((prev) => (prev === 'locations' ? null : 'locations'))
              }
              className="flex items-center gap-1 text-white/85 hover:text-[#FF1D42] transition-colors cursor-pointer"
            >
              <span>Locations</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform ${
                  openDropdown === 'locations' ? 'rotate-180 text-[#FF1D42]' : ''
                }`}
              />
            </button>
            {openDropdown === 'locations' && (
              <div className="absolute left-0 mt-3 w-64 rounded-xl bg-[#12171D] border border-white/10 shadow-2xl py-2 z-50">
                {(stores.length > 0
                  ? stores
                  : [
                      {
                        slug: 'petersham',
                        name: 'Petersham Store (NSW)',
                        short_address: 'Shop 1/121-123 New Canterbury Rd',
                      },
                      {
                        slug: 'werribee',
                        name: 'Werribee Store (VIC)',
                        short_address: '2/54 Synnot Street, Werribee',
                      },
                    ]
                ).map((st) => (
                  <button
                    key={st.slug}
                    type="button"
                    onClick={() => handleSelectStoreAndScroll(st.slug)}
                    className="w-full text-left px-4 py-2.5 hover:bg-white/5 transition-colors flex items-start gap-2.5 cursor-pointer"
                  >
                    <MapPin className="w-4 h-4 text-[#FF1D42] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-[13px] font-semibold text-white">{st.name}</div>
                      <div className="text-[11px] text-white/60">{st.short_address}</div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Menu Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenDropdown((prev) => (prev === 'menu' ? null : 'menu'))}
              className={`flex items-center gap-1 transition-colors hover:text-[#FF1D42] cursor-pointer ${
                location.pathname === '/menu' ? 'text-white font-semibold' : 'text-white/85'
              }`}
            >
              <span>Menu</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform ${
                  openDropdown === 'menu' ? 'rotate-180 text-[#FF1D42]' : ''
                }`}
              />
            </button>
            {openDropdown === 'menu' && (
              <div className="absolute left-0 mt-3 w-60 rounded-xl bg-[#12171D] border border-white/10 shadow-2xl py-2 z-50">
                <Link
                  to="/menu"
                  onClick={() => setOpenDropdown(null)}
                  className="block px-4 py-2 text-[13px] font-semibold text-[#F5B81C] hover:bg-white/5"
                >
                  View Full Menu →
                </Link>
                <div className="my-1 border-t border-white/10" />
                {menuCategories.map((cat) => (
                  <Link
                    key={cat.slug}
                    to={`/menu?category=${cat.slug}`}
                    onClick={() => setOpenDropdown(null)}
                    className="block px-4 py-2 text-[13px] text-white/85 hover:text-white hover:bg-white/5 transition-colors"
                  >
                    {cat.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            to="/menu?category=feast-deals"
            className="text-white/85 hover:text-[#FF1D42] transition-colors"
          >
            Deals
          </Link>
          <Link
            to="/catering"
            className={`transition-colors hover:text-[#FF1D42] ${
              location.pathname === '/catering' ? 'text-white font-semibold' : 'text-white/85'
            }`}
          >
            Catering
          </Link>
          <Link
            to="/about"
            className={`transition-colors hover:text-[#FF1D42] ${
              location.pathname === '/about' ? 'text-white font-semibold' : 'text-white/85'
            }`}
          >
            About Us
          </Link>
          <Link
            to="/contact"
            className={`transition-colors hover:text-[#FF1D42] ${
              location.pathname === '/contact' ? 'text-white font-semibold' : 'text-white/85'
            }`}
          >
            Contact
          </Link>
        </nav>

        {/* Right Action Buttons matching PDF */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={() => setIsStoreModalOpen(true)}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1B2128] hover:bg-[#252C35] border border-white/10 text-[12.5px] font-medium text-white/95 transition-colors cursor-pointer"
          >
            <MapPin className="w-3.5 h-3.5 text-[#FF1D42] fill-[#FF1D42]/20" />
            <span>{activeStoreLabel}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              if (cartCount > 0) {
                setIsCartOpen(true);
              } else {
                navigate('/menu');
              }
            }}
            className="btn-order-glow inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-lg text-[12.5px] font-bold uppercase tracking-wider text-white transition-all cursor-pointer"
          >
            <span>ORDER ONLINE</span>
            {cartCount > 0 && (
              <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-white text-[#D70F2B] text-[11px] font-extrabold">
                {cartCount}
              </span>
            )}
          </button>

          {cartCount > 0 && (
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label="Open Order Cart"
              className="relative p-2 rounded-lg bg-[#1B2128] border border-white/10 text-white hover:bg-[#252C35] transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
            </button>
          )}

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-lg bg-[#1B2128] text-white hover:bg-[#252C35] transition-colors cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#0E1318] border-t border-white/10 px-5 py-5 space-y-3">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              setIsStoreModalOpen(true);
            }}
            className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl bg-[#1B2128] border border-white/10 text-white text-sm font-medium"
          >
            <span className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#FF1D42]" />
              {activeStoreLabel}
            </span>
            <span className="text-xs text-[#F5B81C] font-semibold">Change</span>
          </button>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <Link
              to="/"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 rounded-lg bg-white/5 text-white text-sm font-medium"
            >
              Home
            </Link>
            <button
              type="button"
              onClick={handleScrollToLocations}
              className="text-left px-3 py-2.5 rounded-lg bg-white/5 text-white text-sm font-medium"
            >
              Locations
            </button>
            <Link
              to="/menu"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 rounded-lg bg-white/5 text-white text-sm font-medium"
            >
              Full Menu
            </Link>
            <Link
              to="/menu?category=feast-deals"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 rounded-lg bg-white/5 text-[#F5B81C] text-sm font-semibold"
            >
              Feast Deals
            </Link>
            <Link
              to="/catering"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 rounded-lg bg-white/5 text-white text-sm font-medium"
            >
              Catering
            </Link>
            <Link
              to="/about"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 rounded-lg bg-white/5 text-white text-sm font-medium"
            >
              About Us
            </Link>
            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="col-span-2 px-3 py-2.5 rounded-lg bg-white/5 text-white text-sm font-medium"
            >
              Contact Us
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
