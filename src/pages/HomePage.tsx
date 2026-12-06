import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Leaf,
  UtensilsCrossed,
  Sparkles,
  Truck,
  Star,
  MapPin,
  Phone,
  Percent,
  Zap,
  RotateCcw,
  ShoppingBag,
  Award,
  Bell,
  Instagram,
  Facebook,
} from 'lucide-react';
import { useStoreCart } from '../context/StoreCartContext';

const GoogleBadgeSVG: React.FC = () => (
  <span
    className="w-4 h-4 rounded-full bg-white shadow-xs flex items-center justify-center border border-gray-100"
    title="Posted on Google"
  >
    <svg viewBox="0 0 24 24" className="w-3 h-3">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
      />
    </svg>
  </span>
);

export const HomePage: React.FC = () => {
  const {
    stores,
    reviews,
    loadingData,
    setSelectedStoreSlug,
    setDirectionsStore,
    setLegalModal,
    setIsReviewModalOpen,
    applyPromoCode,
    showToast,
  } = useStoreCart();

  const navigate = useNavigate();
  const [expandedReviews, setExpandedReviews] = useState<Record<number, boolean>>({});
  const [showAllReviews, setShowAllReviews] = useState(false);

  const handleOrderFromStore = (slug: string) => {
    setSelectedStoreSlug(slug);
    navigate(`/menu?store=${slug}`);
  };

  const handleExploreCategory = (category: string) => {
    navigate(`/menu?category=${category}`);
  };

  const visibleReviews = showAllReviews ? reviews : reviews.slice(0, 4);

  return (
    <div className="w-full">
      {/* =====================================================================
          1. HERO SECTION — Dark studio backdrop + Gourmet Prawn Feta Pizza
      ===================================================================== */}
      <section className="relative bg-[#0E0D12] overflow-hidden min-h-[520px] lg:min-h-[575px] flex items-center">
        {/* Right-aligned authentic PDF hero pizza image */}
        <div
          className="absolute inset-0 bg-no-repeat bg-cover bg-right"
          style={{ backgroundImage: "url('/images/hero-pizza.jpg')" }}
        />
        {/* Responsive dark gradient so text is crystal clear on mobile & desktop */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0E0D12] via-[#0E0D12]/90 lg:via-[#0E0D12]/45 to-transparent" />

        <div className="relative z-10 max-w-[1200px] w-full mx-auto px-5 sm:px-8 py-14 lg:py-20">
          <div className="max-w-[560px]">
            <p className="font-script text-[#F5B81C] text-[24px] sm:text-[28px] leading-snug mb-1">
              Made Fresh. Made for You.
            </p>
            <h1 className="font-display font-black uppercase tracking-tight leading-[0.98] text-[46px] sm:text-[62px] lg:text-[72px]">
              <span className="block text-white">THE PIZZA</span>
              <span className="block text-[#ED1233]">MAKER</span>
            </h1>
            <p className="mt-5 text-[14.5px] sm:text-[15.5px] leading-[1.68] text-white/85 max-w-[510px]">
              Fresh Pizza, Pasta, Sides &amp; More. Crafted daily using signature sauces, premium toppings, and fresh local ingredients. Now serving Petersham &amp; Werribee!
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => handleOrderFromStore('petersham')}
                className="px-6 py-3.5 rounded-lg bg-[#15181E]/90 hover:bg-[#222730] border border-white/25 text-white text-[12.5px] font-bold uppercase tracking-wider transition-all cursor-pointer"
              >
                ORDER FROM PETERSHAM
              </button>
              <button
                type="button"
                onClick={() => handleOrderFromStore('werribee')}
                className="px-6 py-3.5 rounded-lg bg-[#ED1233] hover:bg-[#FF2445] text-white text-[12.5px] font-bold uppercase tracking-wider shadow-lg shadow-[#ED1233]/30 transition-all cursor-pointer"
              >
                ORDER FROM WERRIBEE
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. BENTO CATEGORY GRID + WHY CUSTOMERS CHOOSE THE PIZZA MAKER (#FAF7F2)
      ===================================================================== */}
      <section className="bg-[#FAF7F2] pt-9 sm:pt-12 pb-20 sm:pb-24">
        <div className="max-w-[1208px] mx-auto px-4 sm:px-6">
          {/* Top Bento Row: FEAST DEALS (left ~58%) + stacked PIZZA & PASTA (right ~42%) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5">
            {/* Large Left Card: FEAST DEALS */}
            <div
              onClick={() => handleExploreCategory('feast-deals')}
              className="bento-card-frame lg:col-span-7 relative min-h-[340px] sm:min-h-[452px] cursor-pointer group"
            >
              <img
                src="/images/bento-feast.jpg"
                alt="Feast Deals"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-black/85 via-black/35 to-transparent" />
              <div className="relative z-10 h-full flex flex-col justify-end p-6 sm:p-7 max-w-[380px]">
                <span className="inline-block self-start px-2.5 py-1 rounded bg-[#E3122B] text-white text-[10px] font-extrabold uppercase tracking-wider mb-2.5">
                  TOP DEAL
                </span>
                <h2 className="text-white font-black uppercase text-[26px] sm:text-[31px] leading-none tracking-tight">
                  FEAST DEALS
                </h2>
                <p className="text-white/85 text-[12.5px] sm:text-[13px] mt-1.5 leading-snug">
                  Unbeatable combo offers &amp; family feast bundles.
                </p>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleExploreCategory('feast-deals');
                  }}
                  className="mt-4 self-start inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#F7BE32] hover:bg-[#FFCC4D] text-[#141619] text-[11px] font-extrabold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  <span>EXPLORE DEALS</span>
                  <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
                </button>
              </div>
            </div>

            {/* Stacked Right Column: PIZZA + PASTA */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5">
              {/* PIZZA */}
              <div
                onClick={() => handleExploreCategory('pizza')}
                className="bento-card-frame relative min-h-[218px] cursor-pointer group"
              >
                <img
                  src="/images/bento-pizza.jpg"
                  alt="Pizza"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-black/80 via-black/35 to-transparent" />
                <div className="relative z-10 h-full flex flex-col justify-end p-5 sm:p-6 max-w-[280px]">
                  <h2 className="text-white font-black uppercase text-[22px] sm:text-[24px] leading-none">
                    PIZZA
                  </h2>
                  <p className="text-white/85 text-[11.5px] mt-1 leading-snug">
                    From traditional favorites to gourmet creations.
                  </p>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleExploreCategory('pizza');
                    }}
                    className="mt-3 self-start inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-[#F7BE32] hover:bg-[#FFCC4D] text-[#141619] text-[10.5px] font-extrabold uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    <span>EXPLORE</span>
                    <ArrowRight className="w-3 h-3 stroke-[2.5]" />
                  </button>
                </div>
              </div>

              {/* PASTA */}
              <div
                onClick={() => handleExploreCategory('pasta')}
                className="bento-card-frame relative min-h-[218px] cursor-pointer group"
              >
                <img
                  src="/images/bento-pasta.jpg"
                  alt="Pasta"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-black/80 via-black/35 to-transparent" />
                <div className="relative z-10 h-full flex flex-col justify-end p-5 sm:p-6 max-w-[280px]">
                  <h2 className="text-white font-black uppercase text-[22px] sm:text-[24px] leading-none">
                    PASTA
                  </h2>
                  <p className="text-white/85 text-[11.5px] mt-1 leading-snug">
                    Rich, comforting &amp; cooked fresh to order.
                  </p>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleExploreCategory('pasta');
                    }}
                    className="mt-3 self-start inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-[#F7BE32] hover:bg-[#FFCC4D] text-[#141619] text-[10.5px] font-extrabold uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    <span>EXPLORE</span>
                    <ArrowRight className="w-3 h-3 stroke-[2.5]" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bento Row: SALAD, SIDES, DESSERTS (3 equal columns) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 mt-3.5">
            {[
              {
                slug: 'salad',
                title: 'SALAD',
                subtitle: 'Fresh, crisp & full of flavour.',
                img: '/images/bento-salad.jpg',
              },
              {
                slug: 'sides',
                title: 'SIDES',
                subtitle: 'Perfect sides for any craving.',
                img: '/images/bento-sides.jpg',
              },
              {
                slug: 'desserts',
                title: 'DESSERTS',
                subtitle: 'Indulgent sweets to complete your meal.',
                img: '/images/bento-desserts.jpg',
              },
            ].map((card) => (
              <div
                key={card.slug}
                onClick={() => handleExploreCategory(card.slug)}
                className="bento-card-frame relative min-h-[215px] cursor-pointer group"
              >
                <img
                  src={card.img}
                  alt={card.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-black/80 via-black/35 to-transparent" />
                <div className="relative z-10 h-full flex flex-col justify-end p-5 sm:p-6 max-w-[250px]">
                  <h2 className="text-white font-black uppercase text-[21px] sm:text-[23px] leading-none">
                    {card.title}
                  </h2>
                  <p className="text-white/85 text-[11.5px] mt-1 leading-snug">{card.subtitle}</p>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleExploreCategory(card.slug);
                    }}
                    className="mt-3 self-start inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-[#F7BE32] hover:bg-[#FFCC4D] text-[#141619] text-[10.5px] font-extrabold uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    <span>EXPLORE</span>
                    <ArrowRight className="w-3 h-3 stroke-[2.5]" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* =================================================================
              3. WHY CUSTOMERS CHOOSE THE PIZZA MAKER (inside #FAF7F2 band)
          ================================================================= */}
          <div className="pt-20 sm:pt-24 text-center">
            <p className="text-[#D4162A] text-[11.5px] font-extrabold uppercase tracking-[0.18em]">
              EXCELLENCE IN EVERY BITE
            </p>
            <h2 className="mt-2 text-[#171C21] text-[26px] sm:text-[34px] font-black uppercase tracking-tight">
              WHY CUSTOMERS CHOOSE THE PIZZA MAKER
            </h2>

            <div className="mt-11 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
              {[
                {
                  icon: Leaf,
                  title: 'Made Fresh',
                  desc: 'Our pizzas and meals are prepared fresh using quality ingredients and house-made dough every single day.',
                },
                {
                  icon: UtensilsCrossed,
                  title: 'Generous Toppings',
                  desc: 'Full-flavoured pizzas with satisfying, generous portions of fresh meats and cheeses in every order.',
                },
                {
                  icon: Sparkles,
                  title: 'House-Made Flavours',
                  desc: 'Signature sauces, slow-marinated proteins, and carefully selected herbs for unmatched taste.',
                },
                {
                  icon: Truck,
                  title: 'Pickup & Delivery',
                  desc: 'Convenient, fast online ordering from our Petersham (NSW) and Werribee (VIC) store locations.',
                },
              ].map((feat) => {
                const Icon = feat.icon;
                return (
                  <div
                    key={feat.title}
                    className="bg-white rounded-2xl p-7 border border-[#F1ECE4] shadow-[0_8px_28px_rgba(20,15,10,0.04)] hover:shadow-[0_14px_34px_rgba(20,15,10,0.07)] transition-shadow"
                  >
                    <div className="w-12 h-12 rounded-xl bg-[#FCECEF] text-[#D4162A] flex items-center justify-center mb-5">
                      <Icon className="w-5 h-5 stroke-[2.2]" />
                    </div>
                    <h3 className="text-[17px] font-extrabold text-[#171C21]">{feat.title}</h3>
                    <p className="mt-2.5 text-[13px] leading-[1.68] text-[#646D78]">{feat.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. THE PIZZA MAKER SINCE 2013 — White Showcase Section
      ===================================================================== */}
      <section className="bg-white py-20 sm:py-24">
        <div className="max-w-[960px] mx-auto px-5 sm:px-8 text-center">
          <p className="font-script text-[#E5A413] text-[24px] sm:text-[27px]">
            Crafted Fresh Daily
          </p>
          <h2 className="mt-1 text-[28px] sm:text-[38px] font-black uppercase tracking-tight text-[#171C21]">
            THE PIZZA MAKER <span className="text-[#D4162A]">SINCE 2013</span>
          </h2>
          <p className="mt-3 text-[14px] sm:text-[15px] leading-relaxed text-[#646D78] max-w-[630px] mx-auto">
            Proudly baking fresh, delicious pizzas with signature dough, quality ingredients, and passion since 2013.
          </p>

          <div
            onClick={() => navigate('/about')}
            className="mt-10 relative rounded-[20px] overflow-hidden shadow-[0_18px_48px_rgba(15,20,25,0.14)] cursor-pointer group"
          >
            <img
              src="/images/story-kitchen.jpg"
              alt="The Pizza Maker Kitchen Since 2013"
              className="w-full h-auto max-h-[520px] object-cover transition-transform duration-700 group-hover:scale-[1.02]"
            />
            {/* Subtle bottom accent bar matching the PDF frame */}
            <div className="h-1.5 w-full bg-[#2A2019] flex">
              <div className="w-[46%] h-full bg-[#A87A4C]" />
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. WHAT OUR CUSTOMERS SAY — Testimonials Grid
      ===================================================================== */}
      <section className="bg-gradient-to-b from-white via-[#FBF8F3] to-white py-16 sm:py-20">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8">
          <div className="text-center">
            <p className="font-script text-[#E5A413] text-[23px] sm:text-[26px]">
              Feedback From Our Lovely Customers
            </p>
            <h2 className="mt-1 text-[27px] sm:text-[36px] font-black uppercase tracking-tight text-[#171C21]">
              WHAT OUR CUSTOMERS SAY
            </h2>
            <div className="w-12 h-[3px] bg-[#BC1826] mx-auto mt-3 rounded-full" />
          </div>

          {loadingData && reviews.length === 0 ? (
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
              {[1, 2, 3, 4].map((n) => (
                <div
                  key={n}
                  className="h-60 rounded-2xl bg-[#FAF5EE] animate-pulse border border-[#EFE6DA]"
                />
              ))}
            </div>
          ) : (
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
              {visibleReviews.map((rev) => {
                const isExpanded = !!expandedReviews[rev.id];
                const bodyText = isExpanded ? rev.full_text : rev.excerpt;
                return (
                  <article
                    key={rev.id}
                    className="bg-[#FFFBF7] rounded-2xl p-6 border border-[#F2E9DF] shadow-[0_6px_24px_rgba(25,18,10,0.04)] flex flex-col justify-between"
                  >
                    <div>
                      {/* Reviewer Header */}
                      <div className="flex items-center gap-3">
                        <div className="relative shrink-0">
                          {rev.avatar_type === 'image' ? (
                            <img
                              src={rev.avatar_value}
                              alt={rev.author_name}
                              className="w-10 h-10 rounded-full object-cover border border-white shadow-xs"
                            />
                          ) : (
                            <div
                              className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-xs"
                              style={{ backgroundColor: rev.avatar_value || '#EF6C00' }}
                            >
                              {rev.author_name.charAt(0).toUpperCase()}
                            </div>
                          )}
                          <div className="absolute -bottom-1 -right-1">
                            <GoogleBadgeSVG />
                          </div>
                        </div>

                        <div>
                          <h3 className="text-[14px] font-bold text-[#171C21] leading-tight">
                            {rev.author_name}
                          </h3>
                          <div className="flex items-center gap-0.5 mt-1">
                            {Array.from({ length: rev.rating || 5 }).map((_, idx) => (
                              <Star
                                key={idx}
                                className="w-3.5 h-3.5 text-[#F6B819] fill-[#F6B819]"
                              />
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Quote */}
                      <p className="mt-4 text-[12.5px] italic leading-[1.65] text-[#4E5661]">
                        &ldquo;{bodyText}&rdquo;
                      </p>

                      {rev.has_read_more && (
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedReviews((prev) => ({
                              ...prev,
                              [rev.id]: !prev[rev.id],
                            }))
                          }
                          className="mt-2 text-[10.5px] font-extrabold uppercase tracking-wider text-[#C81628] hover:underline cursor-pointer"
                        >
                          {isExpanded ? 'SHOW LESS' : 'READ MORE'}
                        </button>
                      )}
                    </div>

                    {/* Metadata Footer */}
                    {Array.isArray(rev.meta_tags) && rev.meta_tags.length > 0 && (
                      <div className="mt-5 pt-3.5 border-t border-[#EFE6DC] flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-[#374151]">
                        {rev.meta_tags.map((tag, idx) => (
                          <span key={idx}>
                            <strong className="font-bold text-[#171C21]">{tag.label}:</strong>{' '}
                            {tag.value}
                          </span>
                        ))}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}

          {/* Subtle Interactive Review Actions */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            {reviews.length > 4 && (
              <button
                type="button"
                onClick={() => setShowAllReviews((prev) => !prev)}
                className="px-4 py-2 rounded-full border border-gray-300 text-xs font-bold text-[#171C21] hover:border-[#EE1336] hover:text-[#EE1336] transition-colors cursor-pointer"
              >
                {showAllReviews ? 'Show Featured 4 Reviews' : `View All ${reviews.length} Reviews`}
              </button>
            )}
            <button
              type="button"
              onClick={() => setIsReviewModalOpen(true)}
              className="px-4 py-2 rounded-full bg-[#FAF7F2] border border-[#E7DDD0] text-xs font-bold text-[#C81628] hover:bg-[#FCECEF] transition-colors cursor-pointer"
            >
              + Leave a Customer Review
            </button>
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. CHOOSE YOUR NEAREST STORE — Petersham & Werribee Cards
      ===================================================================== */}
      <section id="locations" className="bg-white py-16 sm:py-24 scroll-mt-20">
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8">
          <div className="text-center">
            <p className="text-[#D4162A] text-[11.5px] font-extrabold uppercase tracking-[0.18em]">
              FIND YOUR NEAREST LOCATION
            </p>
            <h2 className="mt-1.5 text-[28px] sm:text-[36px] font-black uppercase tracking-tight text-[#171C21]">
              CHOOSE YOUR NEAREST STORE
            </h2>
          </div>

          {loadingData && stores.length === 0 ? (
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
              {[1, 2].map((n) => (
                <div key={n} className="h-96 rounded-2xl bg-gray-100 animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
              {stores.map((st) => (
                <div
                  key={st.slug}
                  className="bg-white rounded-[20px] p-5 sm:p-6 border border-[#EFEFEF] shadow-[0_12px_38px_rgba(15,20,25,0.06)] flex flex-col justify-between"
                >
                  <div>
                    <div className="rounded-xl overflow-hidden h-[215px] sm:h-[235px] bg-gray-100">
                      <img
                        src={st.image_url}
                        alt={st.name}
                        className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-500"
                      />
                    </div>

                    <h3 className="mt-5 text-[21px] sm:text-[23px] font-extrabold text-[#171C21]">
                      {st.name}
                    </h3>

                    <div className="mt-3 space-y-2 text-[13.5px]">
                      <p className="flex items-start gap-2.5 text-[#5A626D]">
                        <MapPin className="w-4 h-4 text-[#DF142D] shrink-0 mt-0.5" />
                        <span>{st.address}</span>
                      </p>
                      <p className="flex items-center gap-2.5 font-bold text-[#DF142D]">
                        <Phone className="w-4 h-4 shrink-0" />
                        <a
                          href={`tel:${st.phone.replace(/\s+/g, '')}`}
                          className="hover:underline"
                        >
                          {st.phone}
                        </a>
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 grid grid-cols-3 gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleOrderFromStore(st.slug)}
                      className="py-2.5 px-2 rounded-lg bg-[#DF142D] hover:bg-[#C30E24] text-white text-[11.5px] font-extrabold uppercase tracking-wider transition-colors cursor-pointer text-center"
                    >
                      ORDER NOW
                    </button>
                    <a
                      href={`tel:${st.phone.replace(/\s+/g, '')}`}
                      className="py-2.5 px-2 rounded-lg border-[1.5px] border-[#DF142D] text-[#DF142D] hover:bg-[#FFF5F6] text-[11.5px] font-extrabold uppercase tracking-wider transition-colors text-center flex items-center justify-center"
                    >
                      CALL NOW
                    </a>
                    <button
                      type="button"
                      onClick={() => setDirectionsStore(st)}
                      className="py-2.5 px-2 rounded-lg border-[1.5px] border-[#DF142D] text-[#DF142D] hover:bg-[#FFF5F6] text-[11.5px] font-extrabold uppercase tracking-wider transition-colors cursor-pointer text-center"
                    >
                      DIRECTIONS
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* =====================================================================
          7. ORDER FASTER. GET MORE REWARDS. — Crimson Red App Section (#B80614)
      ===================================================================== */}
      <section id="app-rewards" className="bg-[#B80614] text-white py-16 sm:py-20 overflow-hidden">
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left Column: Tilted iPhone Mockup */}
            <div className="lg:col-span-5 flex justify-center">
              <img
                src="/images/app-phone.png"
                alt="The Pizza Maker Mobile App"
                className="w-[270px] sm:w-[325px] lg:w-[355px] h-auto object-contain drop-shadow-[0_24px_38px_rgba(0,0,0,0.4)]"
              />
            </div>

            {/* Right Column: Promo Copy, 6 Pills, App Badges, QR & Yellow Social Pills */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="text-[#FFC82E] text-[12px] font-extrabold uppercase tracking-[0.16em]">
                  EXPERIENCE MORE
                </p>
                <h2 className="mt-1.5 font-display font-black uppercase leading-[1.06] text-[34px] sm:text-[44px] tracking-tight">
                  <span className="block text-white">ORDER FASTER.</span>
                  <span className="block text-[#FFC82E]">GET MORE REWARDS.</span>
                </h2>
                <p className="mt-4 text-[13.5px] sm:text-[14.5px] leading-[1.68] text-white/90 max-w-[560px]">
                  Download now for $10 off your first order!{' '}
                  <button
                    type="button"
                    onClick={() => applyPromoCode('APP10')}
                    className="font-extrabold text-white underline decoration-[#FFC82E] underline-offset-2 hover:text-[#FFC82E] cursor-pointer"
                  >
                    USE CODE APP10.
                  </button>{' '}
                  You can order ahead, skip the queue, and earn exclusive rewards with every purchase. Please read the full{' '}
                  <button
                    type="button"
                    onClick={() => setLegalModal('terms')}
                    className="font-bold underline text-white hover:text-[#FFC82E] cursor-pointer"
                  >
                    Terms &amp; Conditions
                  </button>{' '}
                  for all other active promotions.
                </p>
              </div>

              {/* 2x3 Feature Pills Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-[540px]">
                {[
                  { icon: Percent, label: 'Exclusive App-Only Deals' },
                  { icon: Zap, label: 'Fast & Easy Ordering' },
                  { icon: RotateCcw, label: 'Quick Re-Ordering' },
                  { icon: ShoppingBag, label: 'Pickup & Delivery' },
                  { icon: Award, label: 'Order Direct & Save' },
                  { icon: Bell, label: 'Latest Deals & Offers' },
                ].map((pill) => {
                  const Icon = pill.icon;
                  return (
                    <div
                      key={pill.label}
                      className="flex items-center gap-3 px-4 py-2.5 rounded-full bg-white/[0.11] border border-white/20 backdrop-blur-xs"
                    >
                      <span className="w-6 h-6 rounded-full bg-[#FFC82E]/20 text-[#FFC82E] flex items-center justify-center shrink-0">
                        <Icon className="w-3.5 h-3.5 stroke-[2.4]" />
                      </span>
                      <span className="text-[12.5px] font-semibold text-white">{pill.label}</span>
                    </div>
                  );
                })}
              </div>

              {/* App Store Badges + QR Code + Yellow Social Pills */}
              <div className="pt-2 flex flex-wrap items-center gap-4">
                {/* Stacked App Store & Google Play Badges */}
                <div className="flex flex-col gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      applyPromoCode('APP10');
                      showToast('App Store preview: Promo APP10 ($10 off) activated!');
                    }}
                    className="w-[150px] h-[44px] rounded-lg bg-black hover:bg-neutral-900 border border-white/25 px-3 flex items-center gap-2.5 text-left transition-transform hover:scale-[1.02] cursor-pointer"
                  >
                    <svg viewBox="0 0 24 24" className="w-6 h-6 fill-white shrink-0">
                      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.78-.96 2.84 1.04.08 2.08-.52 2.72-1.3z" />
                    </svg>
                    <div className="leading-none">
                      <div className="text-[8.5px] text-white/80">Download on the</div>
                      <div className="text-[13px] font-semibold text-white tracking-tight">
                        App Store
                      </div>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      applyPromoCode('APP10');
                      showToast('Google Play preview: Promo APP10 ($10 off) activated!');
                    }}
                    className="w-[150px] h-[44px] rounded-lg bg-black hover:bg-neutral-900 border border-white/25 px-3 flex items-center gap-2.5 text-left transition-transform hover:scale-[1.02] cursor-pointer"
                  >
                    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0">
                      <path fill="#4285F4" d="M3.6 2.4c-.3.3-.5.8-.5 1.4v16.4c0 .6.2 1.1.5 1.4l.1.1 9.2-9.2v-.2L3.7 2.3l-.1.1z" />
                      <path fill="#FBBC05" d="M16 15.5l-3.1-3.1v-.2L16 9.1l.1.1 3.6 2.1c1 .6 1 1.6 0 2.1l-3.6 2.1-.1 0z" />
                      <path fill="#EA4335" d="M16.1 15.4L12.9 12.3 3.6 21.6c.4.4 1 .4 1.7 0l10.8-6.2z" />
                      <path fill="#34A853" d="M16.1 9.2L5.3 3c-.7-.4-1.3-.4-1.7 0l9.3 9.3 3.2-3.1z" />
                    </svg>
                    <div className="leading-none">
                      <div className="text-[8px] uppercase text-white/80">GET IT ON</div>
                      <div className="text-[12.5px] font-semibold text-white tracking-tight">
                        Google Play
                      </div>
                    </div>
                  </button>
                </div>

                {/* White QR Code Box */}
                <div className="bg-white p-2 rounded-xl shadow-md">
                  <img
                    src="/images/app-qr.png"
                    alt="Scan QR to Download App"
                    className="w-[82px] h-[82px] object-contain"
                  />
                </div>

                {/* Yellow Social Pills (Werribee IG + FB on top row, Petersham NSW IG below) */}
                <div className="flex flex-col gap-2.5">
                  <div className="flex items-center gap-2.5">
                    <a
                      href="https://www.instagram.com/thepizzamakerwerribee"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-[#F9CE3D] hover:bg-[#FFE066] text-[#171C21] text-[11px] font-extrabold uppercase tracking-wider shadow-sm transition-colors"
                    >
                      <Instagram className="w-3.5 h-3.5 text-[#C81628]" />
                      <span>WERRIBEE</span>
                    </a>
                    <a
                      href="https://www.facebook.com"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-[#F9CE3D] hover:bg-[#FFE066] text-[#171C21] text-[11px] font-extrabold uppercase tracking-wider shadow-sm transition-colors"
                    >
                      <Facebook className="w-3.5 h-3.5 text-[#1877F2]" />
                      <span>WERRIBEE</span>
                    </a>
                  </div>
                  <a
                    href="https://www.instagram.com/thepizzamakerpetersham"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full bg-[#F9CE3D] hover:bg-[#FFE066] text-[#171C21] text-[11px] font-extrabold uppercase tracking-wider shadow-sm transition-colors"
                  >
                    <Instagram className="w-3.5 h-3.5 text-[#C81628]" />
                    <span>PETERSHAM NSW</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
