import React, { useState } from 'react';
import { Users, CheckCircle2, Calendar, Sparkles } from 'lucide-react';
import { useStoreCart } from '../context/StoreCartContext';

export const CateringPage: React.FC = () => {
  const { stores, showToast } = useStoreCart();
  const [storeSlug, setStoreSlug] = useState('petersham');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [guestCount, setGuestCount] = useState('30');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          inquiry_type: 'catering',
          store_slug: storeSlug,
          name,
          email,
          phone,
          event_date: eventDate,
          guest_count: Number(guestCount) || 25,
          message,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Submission failed');
      setSubmitted(true);
      showToast('Catering inquiry received! Our manager will contact you shortly.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to send inquiry');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#FAF7F2] min-h-screen pb-24">
      <section className="bg-[#0E0D12] text-white py-14 sm:py-20 border-b border-white/10">
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8 text-center">
          <p className="font-script text-[#F5B81C] text-2xl">Events, Offices &amp; Celebrations</p>
          <h1 className="mt-1 text-3xl sm:text-5xl font-black uppercase tracking-tight">
            GOURMET PIZZA <span className="text-[#ED1233]">CATERING</span>
          </h1>
          <p className="mt-3 text-sm sm:text-base text-white/75 max-w-2xl mx-auto">
            Feed 15 to 300+ guests with piping-hot gourmet pizzas, house-made pastas, crisp salads &amp; Coeliac-safe gluten-free platters from Petersham (NSW) or Werribee (VIC).
          </p>
        </div>
      </section>

      <div className="max-w-[1120px] mx-auto px-5 sm:px-8 pt-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Packages */}
        <div className="lg:col-span-6 space-y-5">
          <h2 className="text-2xl font-black uppercase text-[#171C21]">
            Popular Catering Bundles
          </h2>
          {[
            {
              title: 'Office Shout Package (15–20 Guests)',
              price: '$219',
              perks: [
                '8 Large Gourmet & Traditional Pizzas',
                '3 Garlic Breads + 2 Large Garden/Greek Salads',
                'Coeliac-Safe Gluten-Free & Vegetarian options included',
              ],
            },
            {
              title: 'Party Feast Platter (30–40 Guests)',
              price: '$419',
              perks: [
                '15 Large Gourmet Pizzas + 4 Family Pasta Trays',
                '4 Oven-Roasted Chicken Wing Packs & Wedges',
                '3 Strawberry & Chocolate Dessert Pizzas',
              ],
            },
            {
              title: 'Custom Event Catering (50+ Guests)',
              price: 'Tailored Quote',
              perks: [
                'Dedicated event coordinator at Petersham or Werribee',
                'Staggered hot delivery waves or priority store pickup',
                'Full dietary labelling (GF, Halal-friendly meats, Vegan cheese)',
              ],
            },
          ].map((pkg) => (
            <div
              key={pkg.title}
              className="bg-white rounded-2xl p-6 border border-[#ECE5DA] shadow-xs space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-extrabold text-[#171C21]">{pkg.title}</h3>
                <span className="px-3 py-1 rounded-full bg-[#FCECEF] text-[#D4162A] text-xs font-extrabold">
                  {pkg.price}
                </span>
              </div>
              <ul className="space-y-1.5 text-xs text-gray-600">
                {pkg.perks.map((p) => (
                  <li key={p} className="flex items-center gap-2">
                    <Sparkles className="w-3.5 h-3.5 text-[#F5B81C] shrink-0" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Catering Form */}
        <div className="lg:col-span-6">
          <div className="bg-white rounded-2xl p-7 border border-[#ECE5DA] shadow-md">
            {submitted ? (
              <div className="py-10 text-center space-y-3">
                <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-extrabold text-[#171C21]">
                  Catering Request Sent!
                </h3>
                <p className="text-xs text-gray-600 max-w-sm mx-auto">
                  Thank you, {name}! Our {storeSlug === 'werribee' ? 'Werribee' : 'Petersham'} catering manager will get back to you within 2 business hours.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setMessage('');
                  }}
                  className="px-5 py-2.5 rounded-xl bg-[#0A0E11] text-white text-xs font-bold uppercase cursor-pointer"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-xl font-black uppercase text-[#171C21]">
                  Request a Catering Quote
                </h3>
                {error && (
                  <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700">
                    {error}
                  </div>
                )}
                <div>
                  <label className="block text-xs font-bold text-[#171C21] mb-1">
                    Preferred Store Location
                  </label>
                  <select
                    value={storeSlug}
                    onChange={(e) => setStoreSlug(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-xs font-semibold"
                  >
                    {(stores.length > 0
                      ? stores
                      : [
                          { slug: 'petersham', name: 'Petersham Store (NSW)' },
                          { slug: 'werribee', name: 'Werribee Store (VIC)' },
                        ]
                    ).map((s) => (
                      <option key={s.slug} value={s.slug}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-[#171C21] mb-1">Your Name *</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full Name"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#171C21] mb-1">Phone *</label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="04XX XXX XXX"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-xs"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#171C21] mb-1">Email *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com.au"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-xs"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-[#171C21] mb-1">
                      <Calendar className="w-3.5 h-3.5 inline mr-1 text-[#ED1233]" />
                      Event Date
                    </label>
                    <input
                      type="date"
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#171C21] mb-1">
                      <Users className="w-3.5 h-3.5 inline mr-1 text-[#ED1233]" />
                      Approx. Guests
                    </label>
                    <input
                      type="number"
                      min={10}
                      value={guestCount}
                      onChange={(e) => setGuestCount(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-xs"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#171C21] mb-1">
                    Event Details &amp; Dietary Requirements *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your event time, delivery suburb, and favourite pizzas or dietary needs..."
                    className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-xs"
                  />
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 rounded-xl bg-[#ED1233] hover:bg-[#D10E2D] text-white text-xs font-extrabold uppercase tracking-wider cursor-pointer"
                >
                  {submitting ? 'Submitting Inquiry...' : 'Send Catering Request'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
