import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, CheckCircle2 } from 'lucide-react';
import { useStoreCart } from '../context/StoreCartContext';

export const ContactPage: React.FC = () => {
  const { stores, showToast } = useStoreCart();
  const [storeSlug, setStoreSlug] = useState('petersham');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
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
          inquiry_type: 'contact',
          store_slug: storeSlug,
          name,
          email,
          phone,
          message,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to send message');
      setSent(true);
      showToast('Message sent to The Pizza Maker team!');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to send message');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#FAF7F2] min-h-screen pb-24">
      <section className="bg-[#0E0D12] text-white py-14 sm:py-18 border-b border-white/10">
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8 text-center">
          <p className="font-script text-[#F5B81C] text-2xl">We&apos;d Love to Hear From You</p>
          <h1 className="mt-1 text-3xl sm:text-5xl font-black uppercase tracking-tight">
            CONTACT <span className="text-[#ED1233]">THE PIZZA MAKER</span>
          </h1>
          <p className="mt-3 text-sm text-white/75 max-w-xl mx-auto">
            Questions about allergens, group bookings, or an order? Call your local store directly or send us a message below.
          </p>
        </div>
      </section>

      <div className="max-w-[1120px] mx-auto px-5 sm:px-8 pt-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Store Contact Cards */}
        <div className="lg:col-span-5 space-y-5">
          {stores.map((st) => (
            <div
              key={st.slug}
              className="bg-white rounded-2xl p-6 border border-[#ECE5DA] shadow-xs space-y-3"
            >
              <h2 className="text-lg font-extrabold text-[#171C21]">{st.name}</h2>
              <p className="text-xs text-gray-600 flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#ED1233] shrink-0 mt-0.5" />
                <span>{st.address}</span>
              </p>
              <p className="text-xs font-bold text-[#ED1233] flex items-center gap-2">
                <Phone className="w-4 h-4 shrink-0" />
                <a href={`tel:${st.phone.replace(/\s+/g, '')}`}>{st.phone}</a>
              </p>
              <div className="pt-2 border-t border-gray-100 text-xs text-gray-600 space-y-1">
                <div className="font-bold text-[#171C21] flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#ED1233]" />
                  <span>Opening Hours</span>
                </div>
                {st.hours_summary?.map((h, idx) => (
                  <div key={idx}>{h}</div>
                ))}
              </div>
            </div>
          ))}

          <div className="bg-[#0A0E11] text-white rounded-2xl p-6 space-y-2">
            <div className="text-sm font-bold">General &amp; Media Inquiries</div>
            <a
              href="mailto:info@thepizzamaker.com.au"
              className="inline-flex items-center gap-2 text-xs text-[#ED1233] font-semibold hover:underline"
            >
              <Mail className="w-4 h-4" />
              <span>info@thepizzamaker.com.au</span>
            </a>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7">
          <div className="bg-white rounded-2xl p-7 border border-[#ECE5DA] shadow-md">
            {sent ? (
              <div className="py-12 text-center space-y-3">
                <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-extrabold text-[#171C21]">Message Received!</h3>
                <p className="text-xs text-gray-600 max-w-sm mx-auto">
                  Thanks for reaching out, {name}. Our team will reply to {email} shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setMessage('');
                  }}
                  className="px-5 py-2.5 rounded-xl bg-[#0A0E11] text-white text-xs font-bold uppercase cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h2 className="text-xl font-black uppercase text-[#171C21]">Send Us a Message</h2>
                {error && (
                  <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700">
                    {error}
                  </div>
                )}
                <div>
                  <label className="block text-xs font-bold text-[#171C21] mb-1">Store</label>
                  <select
                    value={storeSlug}
                    onChange={(e) => setStoreSlug(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-xs font-semibold"
                  >
                    <option value="petersham">Petersham Store (NSW)</option>
                    <option value="werribee">Werribee Store (VIC)</option>
                  </select>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-[#171C21] mb-1">Name *</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your Name"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#171C21] mb-1">Phone</label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Optional phone"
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
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#171C21] mb-1">Message *</label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How can we help you today?"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-xs"
                  />
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 rounded-xl bg-[#ED1233] hover:bg-[#D10E2D] text-white text-xs font-extrabold uppercase tracking-wider cursor-pointer"
                >
                  {submitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
