import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, MapPin, Phone, Clock, ExternalLink, Star, Smartphone, Check } from 'lucide-react';
import { useStoreCart } from '../context/StoreCartContext';

export const GlobalModals: React.FC = () => {
  const {
    stores,
    selectedStoreSlug,
    setSelectedStoreSlug,
    orderType,
    setOrderType,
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
    refreshReviews,
    applyPromoCode,
    toastMessage,
    showToast,
  } = useStoreCart();

  const navigate = useNavigate();

  // Review submission state
  const [revName, setRevName] = useState('');
  const [revStore, setRevStore] = useState('petersham');
  const [revOrderType, setRevOrderType] = useState('Delivery');
  const [revRating, setRevRating] = useState(5);
  const [revComment, setRevComment] = useState('');
  const [revSubmitting, setRevSubmitting] = useState(false);
  const [revError, setRevError] = useState<string | null>(null);

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setRevError(null);
    if (!revName.trim() || !revComment.trim()) {
      setRevError('Please provide your name and review.');
      return;
    }
    setRevSubmitting(true);
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          author_name: revName,
          rating: revRating,
          comment: revComment,
          store_slug: revStore,
          order_type: revOrderType,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to submit review');
      await refreshReviews();
      setRevName('');
      setRevComment('');
      setIsReviewModalOpen(false);
      showToast('Thank you! Your review has been published.');
    } catch (err) {
      setRevError(err instanceof Error ? err.message : 'Could not post review');
    } finally {
      setRevSubmitting(false);
    }
  };

  return (
    <>
      {/* Store Selector Modal */}
      {isStoreModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-xs"
            onClick={() => setIsStoreModalOpen(false)}
          />
          <div className="relative z-10 w-full max-w-xl bg-white rounded-2xl shadow-2xl overflow-hidden">
            <div className="bg-[#0A0E11] text-white px-6 py-4 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-extrabold">Select Your Nearest Store</h3>
                <p className="text-xs text-white/65">Choose Pickup or Delivery from NSW or VIC</p>
              </div>
              <button
                type="button"
                onClick={() => setIsStoreModalOpen(false)}
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <div className="flex rounded-xl bg-[#FAF7F2] p-1 border border-[#EAE3D8]">
                <button
                  type="button"
                  onClick={() => setOrderType('pickup')}
                  className={`flex-1 py-2 rounded-lg text-xs font-extrabold uppercase tracking-wider transition-all cursor-pointer ${
                    orderType === 'pickup'
                      ? 'bg-[#EE1336] text-white shadow-sm'
                      : 'text-[#171C21] hover:bg-white/60'
                  }`}
                >
                  Store Pickup
                </button>
                <button
                  type="button"
                  onClick={() => setOrderType('delivery')}
                  className={`flex-1 py-2 rounded-lg text-xs font-extrabold uppercase tracking-wider transition-all cursor-pointer ${
                    orderType === 'delivery'
                      ? 'bg-[#EE1336] text-white shadow-sm'
                      : 'text-[#171C21] hover:bg-white/60'
                  }`}
                >
                  Home Delivery
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {stores.map((st) => {
                  const active = (selectedStoreSlug || 'petersham') === st.slug;
                  return (
                    <div
                      key={st.slug}
                      onClick={() => setSelectedStoreSlug(st.slug)}
                      className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                        active
                          ? 'border-[#EE1336] bg-[#FFF8F8]'
                          : 'border-gray-200 hover:border-gray-300 bg-white'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-extrabold text-[#171C21]">{st.name}</span>
                        {active && (
                          <span className="w-5 h-5 rounded-full bg-[#EE1336] text-white flex items-center justify-center">
                            <Check className="w-3 h-3 stroke-[3]" />
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-gray-600 mt-1.5 flex items-start gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#EE1336] shrink-0 mt-0.5" />
                        <span>{st.address}</span>
                      </p>
                      <p className="text-xs font-bold text-[#EE1336] mt-1.5 flex items-center gap-1.5">
                        <Phone className="w-3.5 h-3.5" />
                        <span>{st.phone}</span>
                      </p>
                      <div className="mt-2 pt-2 border-t border-gray-100 text-[11px] text-gray-500 space-y-0.5">
                        {st.hours_summary?.map((h, i) => (
                          <div key={i} className="flex items-center gap-1">
                            <Clock className="w-3 h-3 text-gray-400 shrink-0" />
                            <span>{h}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => {
                  if (!selectedStoreSlug) setSelectedStoreSlug('petersham');
                  setIsStoreModalOpen(false);
                  navigate('/menu');
                }}
                className="w-full py-3.5 rounded-xl bg-[#EE1336] hover:bg-[#D10E2D] text-white text-xs font-extrabold uppercase tracking-wider cursor-pointer"
              >
                Start Ordering From{' '}
                {(selectedStoreSlug || 'petersham') === 'werribee'
                  ? 'Werribee (VIC)'
                  : 'Petersham (NSW)'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Store Directions & Map Modal */}
      {directionsStore && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-xs"
            onClick={() => setDirectionsStore(null)}
          />
          <div className="relative z-10 w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden">
            <div className="bg-[#0A0E11] text-white px-6 py-4 flex items-center justify-between">
              <h3 className="text-base font-extrabold">{directionsStore.name} — Directions</h3>
              <button
                type="button"
                onClick={() => setDirectionsStore(null)}
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <img
                src={directionsStore.image_url}
                alt={directionsStore.name}
                className="w-full h-44 object-cover rounded-xl"
              />
              <div className="space-y-2 text-sm">
                <p className="flex items-start gap-2 text-gray-700 font-medium">
                  <MapPin className="w-4 h-4 text-[#EE1336] shrink-0 mt-1" />
                  <span>{directionsStore.address}</span>
                </p>
                <p className="flex items-center gap-2 text-[#EE1336] font-bold">
                  <Phone className="w-4 h-4 shrink-0" />
                  <a href={`tel:${directionsStore.phone.replace(/\s+/g, '')}`}>
                    {directionsStore.phone}
                  </a>
                </p>
                <div className="bg-[#FAF7F2] rounded-xl p-3.5 text-xs text-gray-600 space-y-1">
                  <div className="font-bold text-[#171C21]">Opening Hours</div>
                  {directionsStore.hours_summary?.map((line, i) => (
                    <div key={i}>{line}</div>
                  ))}
                </div>
              </div>
              <div className="flex gap-3 pt-1">
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    directionsStore.maps_query || directionsStore.address
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-[#EE1336] hover:bg-[#D10E2D] text-white text-xs font-extrabold uppercase tracking-wider"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedStoreSlug(directionsStore.slug);
                    setDirectionsStore(null);
                    navigate('/menu');
                  }}
                  className="flex-1 py-3 rounded-xl border-2 border-[#EE1336] text-[#EE1336] hover:bg-[#FFF5F6] text-xs font-extrabold uppercase tracking-wider cursor-pointer"
                >
                  Order From Store
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Terms & Conditions / Privacy Policy Modal */}
      {legalModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-xs"
            onClick={() => setLegalModal(null)}
          />
          <div className="relative z-10 w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden">
            <div className="bg-[#0A0E11] text-white px-6 py-4 flex items-center justify-between">
              <h3 className="text-base font-extrabold">
                {legalModal === 'terms'
                  ? 'Promotions — Terms & Conditions'
                  : 'Privacy Policy — The Pizza Maker'}
              </h3>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-3 text-xs leading-relaxed text-gray-600 max-h-[70vh] overflow-y-auto">
              {legalModal === 'terms' ? (
                <>
                  <p className="font-bold text-[#171C21] text-sm">
                    $10 Off First App / Online Order (Code: APP10)
                  </p>
                  <p>
                    1. Enter promotional code <strong>APP10</strong> at checkout to receive $10.00 AUD off eligible direct online or mobile app orders with a minimum spend of $20.00 AUD.
                  </p>
                  <p>
                    2. Valid at participating locations: The Pizza Maker Petersham (Shop 1/121-123 New Canterbury Road, Petersham NSW 2049) and The Pizza Maker Werribee (2/54 Synnot Street, Werribee VIC 3030).
                  </p>
                  <p>
                    3. Cannot be combined with third-party delivery aggregator promotions. Feast Deals and bundle pricing already include combo savings as marked.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      applyPromoCode('APP10');
                      setLegalModal(null);
                    }}
                    className="mt-2 px-4 py-2.5 rounded-lg bg-[#EE1336] text-white font-bold uppercase tracking-wider cursor-pointer"
                  >
                    Apply Code APP10 Now
                  </button>
                </>
              ) : (
                <>
                  <p className="font-bold text-[#171C21] text-sm">Your Privacy Matters</p>
                  <p>
                    The Pizza Maker collects only the contact and delivery details necessary to prepare, fulfill, and communicate updates regarding your fresh food orders and catering inquiries.
                  </p>
                  <p>
                    We never sell your personal information to third parties. For privacy inquiries, contact us at{' '}
                    <a
                      href="mailto:info@thepizzamaker.com.au"
                      className="text-[#EE1336] font-semibold underline"
                    >
                      info@thepizzamaker.com.au
                    </a>
                    .
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Download App QR Modal */}
      {isAppModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-xs"
            onClick={() => setIsAppModalOpen(false)}
          />
          <div className="relative z-10 w-full max-w-md bg-[#B80614] text-white rounded-2xl shadow-2xl overflow-hidden border border-white/20 p-6 text-center space-y-4">
            <button
              type="button"
              onClick={() => setIsAppModalOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-lg bg-black/25 hover:bg-black/40 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="w-12 h-12 rounded-full bg-[#FFC82E] text-[#171C21] flex items-center justify-center mx-auto">
              <Smartphone className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-black uppercase">
              Download The Pizza Maker App
            </h3>
            <p className="text-xs text-white/90">
              Scan the QR code below or use code <strong className="text-[#FFC82E]">APP10</strong> for $10 off your first direct order!
            </p>
            <div className="bg-white p-3 rounded-2xl inline-block shadow-lg">
              <img src="/images/app-qr.png" alt="Scan QR Code" className="w-32 h-32 object-contain" />
            </div>
            <div className="flex gap-2 justify-center pt-1">
              <button
                type="button"
                onClick={() => {
                  applyPromoCode('APP10');
                  setIsAppModalOpen(false);
                  navigate('/menu');
                }}
                className="px-5 py-2.5 rounded-xl bg-[#FFC82E] text-[#171C21] text-xs font-extrabold uppercase tracking-wider hover:bg-[#FFD55A] cursor-pointer"
              >
                Use Code APP10 Online →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Write a Customer Review Modal */}
      {isReviewModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-xs"
            onClick={() => setIsReviewModalOpen(false)}
          />
          <div className="relative z-10 w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden">
            <div className="bg-[#0A0E11] text-white px-6 py-4 flex items-center justify-between">
              <h3 className="text-base font-extrabold">Share Your Experience</h3>
              <button
                type="button"
                onClick={() => setIsReviewModalOpen(false)}
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleReviewSubmit} className="p-6 space-y-4">
              {revError && (
                <div className="p-2.5 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700">
                  {revError}
                </div>
              )}
              <div>
                <label className="block text-xs font-bold text-[#171C21] mb-1">Your Name *</label>
                <input
                  type="text"
                  required
                  value={revName}
                  onChange={(e) => setRevName(e.target.value)}
                  placeholder="e.g. Alex M."
                  className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-xs focus:outline-none focus:border-[#EE1336]"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#171C21] mb-1">Store</label>
                  <select
                    value={revStore}
                    onChange={(e) => setRevStore(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-lg border border-gray-300 text-xs"
                  >
                    <option value="petersham">Petersham (NSW)</option>
                    <option value="werribee">Werribee (VIC)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#171C21] mb-1">Order Type</label>
                  <select
                    value={revOrderType}
                    onChange={(e) => setRevOrderType(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-lg border border-gray-300 text-xs"
                  >
                    <option value="Delivery">Delivery</option>
                    <option value="Pickup">Pickup</option>
                    <option value="Dine-in">Dine-in</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#171C21] mb-1">Rating</label>
                <div className="flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRevRating(star)}
                      className="p-1 cursor-pointer"
                    >
                      <Star
                        className={`w-6 h-6 ${
                          star <= revRating
                            ? 'text-[#F6B819] fill-[#F6B819]'
                            : 'text-gray-300'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#171C21] mb-1">Your Feedback *</label>
                <textarea
                  rows={3}
                  required
                  value={revComment}
                  onChange={(e) => setRevComment(e.target.value)}
                  placeholder="Tell us what pizza or pasta you loved!"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-xs focus:outline-none focus:border-[#EE1336]"
                />
              </div>
              <button
                type="submit"
                disabled={revSubmitting}
                className="w-full py-3 rounded-xl bg-[#EE1336] hover:bg-[#D10E2D] text-white text-xs font-extrabold uppercase tracking-wider cursor-pointer"
              >
                {revSubmitting ? 'Posting Review...' : 'Submit Review'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 bg-[#0A0E11] text-white border border-white/15 px-4 py-3 rounded-xl shadow-2xl text-xs font-semibold flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-[#F5B81C]" />
          <span>{toastMessage}</span>
        </div>
      )}
    </>
  );
};
