import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Plus, Minus, Trash2, Tag, MapPin, CheckCircle2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useStoreCart } from '../context/StoreCartContext';

export const CartDrawer: React.FC = () => {
  const {
    isCartOpen,
    setIsCartOpen,
    cart,
    updateQuantity,
    removeFromCart,
    clearCart,
    cartSubtotal,
    stores,
    selectedStore,
    setSelectedStoreSlug,
    orderType,
    setOrderType,
    promoCode,
    setPromoCode,
    applyPromoCode,
    lastOrder,
    setLastOrder,
    menuItems,
    addToCart,
  } = useStoreCart();

  const navigate = useNavigate();
  const [promoInput, setPromoInput] = useState(promoCode || '');
  const [promoError, setPromoError] = useState<string | null>(null);

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  if (!isCartOpen) return null;

  const activeStore = selectedStore || stores[0];
  const discount = promoCode === 'APP10' && cartSubtotal >= 20 ? 10 : 0;
  const deliveryFee = orderType === 'delivery' && cart.length > 0 ? 5.9 : 0;
  const total = Math.max(0, Number((cartSubtotal - discount + deliveryFee).toFixed(2)));

  const handlePromoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPromoError(null);
    const ok = applyPromoCode(promoInput);
    if (!ok) {
      setPromoError('Invalid code. Try APP10 for $10 off orders $20+!');
    }
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (!customerName.trim() || !customerPhone.trim()) {
      setFormError('Please enter your name and mobile number.');
      return;
    }
    if (orderType === 'delivery' && !deliveryAddress.trim()) {
      setFormError('Please enter your delivery street address.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          store_slug: activeStore?.slug || 'petersham',
          order_type: orderType,
          customer_name: customerName,
          customer_phone: customerPhone,
          customer_email: customerEmail,
          delivery_address: deliveryAddress,
          promo_code: promoCode || null,
          notes,
          items: cart.map((c) => ({
            id: c.menuItem.id,
            name: c.menuItem.name,
            size: c.size,
            price: c.unitPrice,
            quantity: c.quantity,
          })),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not place order. Please try again.');
      }
      setLastOrder(data);
      clearCart();
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Order failed');
    } finally {
      setSubmitting(false);
    }
  };

  const quickSuggestions = menuItems.filter((m) => m.is_featured).slice(0, 3);

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-xs"
        onClick={() => setIsCartOpen(false)}
      />
      <aside className="relative z-10 w-full max-w-[460px] bg-white h-full flex flex-col shadow-2xl overflow-hidden">
        {/* Drawer Header */}
        <div className="bg-[#0A0E11] text-white px-6 py-4 flex items-center justify-between border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#EE1336]" />
            <div>
              <h2 className="text-[16px] font-bold leading-tight">Your Fresh Order</h2>
              <p className="text-[11.5px] text-white/65">
                {activeStore ? activeStore.name : 'Petersham Store'} •{' '}
                {orderType === 'pickup' ? 'Store Pickup' : 'Fast Delivery'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setLastOrder(null);
              setIsCartOpen(false);
            }}
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer"
            aria-label="Close Cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Store & Pickup/Delivery Switcher */}
        <div className="bg-[#FAF7F2] px-6 py-3 border-b border-[#EAE4DC] flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#171C21]">
            <MapPin className="w-3.5 h-3.5 text-[#EE1336]" />
            <select
              value={activeStore?.slug || 'petersham'}
              onChange={(e) => setSelectedStoreSlug(e.target.value)}
              className="bg-white border border-gray-300 rounded-md px-2 py-1 text-xs font-semibold text-[#171C21] focus:outline-none focus:border-[#EE1336]"
            >
              {stores.map((s) => (
                <option key={s.slug} value={s.slug}>
                  {s.short_name}
                </option>
              ))}
            </select>
          </div>

          <div className="inline-flex rounded-lg bg-[#E9E4DC] p-0.5 text-xs font-bold">
            <button
              type="button"
              onClick={() => setOrderType('pickup')}
              className={`px-3 py-1 rounded-md transition-colors cursor-pointer ${
                orderType === 'pickup'
                  ? 'bg-[#EE1336] text-white shadow-xs'
                  : 'text-[#4B5563] hover:text-[#171C21]'
              }`}
            >
              Pickup
            </button>
            <button
              type="button"
              onClick={() => setOrderType('delivery')}
              className={`px-3 py-1 rounded-md transition-colors cursor-pointer ${
                orderType === 'delivery'
                  ? 'bg-[#EE1336] text-white shadow-xs'
                  : 'text-[#4B5563] hover:text-[#171C21]'
              }`}
            >
              Delivery
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {lastOrder ? (
            <div className="bg-[#FAF7F2] border border-[#E5DEC9] rounded-2xl p-6 text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-[#EE1336]/10 text-[#EE1336] text-xs font-extrabold tracking-wider uppercase">
                  Order #{lastOrder.order_number}
                </span>
                <h3 className="text-xl font-extrabold text-[#171C21] mt-2">
                  Fresh in the Oven!
                </h3>
                <p className="text-sm text-gray-600 mt-1">
                  Thank you, <span className="font-semibold">{lastOrder.customer_name}</span>! Your{' '}
                  {lastOrder.order_type} order has been sent directly to our{' '}
                  <span className="font-semibold capitalize">{lastOrder.store_slug}</span> kitchen.
                </p>
              </div>
              <div className="bg-white rounded-xl p-4 text-left text-xs space-y-1.5 border border-gray-200">
                {lastOrder.items.map((it, idx) => (
                  <div key={idx} className="flex justify-between text-gray-700">
                    <span>
                      {it.quantity}x {it.name} {it.size ? `(${it.size})` : ''}
                    </span>
                    <span className="font-semibold">
                      ${(it.price * it.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
                <div className="border-t border-gray-100 pt-2 flex justify-between font-extrabold text-sm text-[#171C21]">
                  <span>Total Paid / Due</span>
                  <span className="text-[#EE1336]">${Number(lastOrder.total).toFixed(2)}</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setLastOrder(null);
                  setIsCartOpen(false);
                }}
                className="w-full py-3 rounded-xl bg-[#0A0E11] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#1C242C] cursor-pointer"
              >
                Back to Website
              </button>
            </div>
          ) : cart.length === 0 ? (
            <div className="space-y-6 py-6">
              <div className="text-center space-y-2">
                <div className="w-14 h-14 rounded-full bg-[#FAF7F2] text-[#EE1336] flex items-center justify-center mx-auto">
                  <ShoppingBag className="w-7 h-7" />
                </div>
                <h3 className="text-lg font-extrabold text-[#171C21]">Your cart is empty</h3>
                <p className="text-xs text-gray-500 max-w-xs mx-auto">
                  Explore our hand-crafted gourmet pizzas, pastas, sides &amp; family feast bundles!
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setIsCartOpen(false);
                    navigate('/menu');
                  }}
                  className="mt-2 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#EE1336] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#D10E2D] cursor-pointer"
                >
                  <span>Browse Full Menu</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {quickSuggestions.length > 0 && (
                <div className="pt-4 border-t border-gray-100 space-y-3">
                  <div className="text-xs font-extrabold uppercase tracking-wider text-gray-400">
                    Popular Right Now
                  </div>
                  {quickSuggestions.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3 p-3 rounded-xl bg-[#FAF7F2] border border-[#EDE6DB]"
                    >
                      <div>
                        <div className="text-sm font-bold text-[#171C21]">{item.name}</div>
                        <div className="text-xs text-[#EE1336] font-bold">
                          ${Number(item.price).toFixed(2)}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => addToCart(item)}
                        className="px-3 py-1.5 rounded-lg bg-[#0A0E11] text-white text-xs font-bold hover:bg-[#EE1336] transition-colors cursor-pointer"
                      >
                        + Add
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <>
              {/* Cart Items */}
              <div className="space-y-3">
                {cart.map((item, idx) => (
                  <div
                    key={`${item.menuItem.id}-${item.size}`}
                    className="flex items-start justify-between gap-3 p-3.5 rounded-xl bg-[#FAF7F2] border border-[#ECE5DA]"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-bold text-[#171C21] truncate">
                        {item.menuItem.name}
                      </div>
                      <div className="text-[11px] text-gray-500">
                        {item.size || 'Regular'} • ${item.unitPrice.toFixed(2)} each
                      </div>
                      <div className="mt-2 inline-flex items-center gap-2 bg-white rounded-lg border border-gray-200 px-1.5 py-0.5">
                        <button
                          type="button"
                          onClick={() => updateQuantity(idx, -1)}
                          className="p-1 text-gray-600 hover:text-[#EE1336] cursor-pointer"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-bold w-4 text-center">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(idx, 1)}
                          className="p-1 text-gray-600 hover:text-[#EE1336] cursor-pointer"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                    <div className="text-right flex flex-col items-end justify-between">
                      <span className="text-sm font-extrabold text-[#171C21]">
                        ${(item.unitPrice * item.quantity).toFixed(2)}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeFromCart(idx)}
                        className="mt-3 text-gray-400 hover:text-[#EE1336] cursor-pointer"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Promo Code Box (APP10 from PDF) */}
              <form onSubmit={handlePromoSubmit} className="space-y-1.5">
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Promo code (e.g. APP10)"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      className="w-full pl-8 pr-3 py-2 rounded-lg border border-gray-300 text-xs uppercase font-semibold focus:outline-none focus:border-[#EE1336]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg bg-[#0A0E11] text-white text-xs font-bold uppercase hover:bg-[#232B34] cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
                {promoCode === 'APP10' && (
                  <p className="text-[11px] font-semibold text-emerald-700">
                    {cartSubtotal >= 20
                      ? '✓ APP10 applied: -$10.00 off your order!'
                      : `Add $${(20 - cartSubtotal).toFixed(2)} more to unlock $10 off with APP10!`}
                  </p>
                )}
                {promoError && <p className="text-[11px] text-[#EE1336] font-medium">{promoError}</p>}
              </form>

              {/* Totals */}
              <div className="bg-[#FAF7F2] rounded-xl p-4 space-y-1.5 text-xs border border-[#ECE5DA]">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-semibold">${cartSubtotal.toFixed(2)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-emerald-700 font-semibold">
                    <span>Promo (APP10)</span>
                    <span>-${discount.toFixed(2)}</span>
                  </div>
                )}
                {orderType === 'delivery' && (
                  <div className="flex justify-between text-gray-600">
                    <span>Delivery Fee</span>
                    <span className="font-semibold">${deliveryFee.toFixed(2)}</span>
                  </div>
                )}
                <div className="border-t border-[#E2D9CC] pt-2 flex justify-between text-sm font-extrabold text-[#171C21]">
                  <span>Total</span>
                  <span className="text-[#EE1336]">${total.toFixed(2)}</span>
                </div>
              </div>

              {/* Customer Details Checkout Form */}
              <form id="checkout-form" onSubmit={handlePlaceOrder} className="space-y-3 pt-1">
                <div className="text-xs font-extrabold uppercase tracking-wider text-[#171C21]">
                  Customer Details
                </div>
                {formError && (
                  <div className="p-2.5 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700 font-medium">
                    {formError}
                  </div>
                )}
                <input
                  type="text"
                  required
                  placeholder="Full Name *"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-xs focus:outline-none focus:border-[#EE1336]"
                />
                <div className="grid grid-cols-2 gap-2.5">
                  <input
                    type="tel"
                    required
                    placeholder="Mobile Number *"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-xs focus:outline-none focus:border-[#EE1336]"
                  />
                  <input
                    type="email"
                    placeholder="Email (optional)"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-xs focus:outline-none focus:border-[#EE1336]"
                  />
                </div>
                {orderType === 'delivery' && (
                  <input
                    type="text"
                    required
                    placeholder={`Delivery Address near ${activeStore?.short_name || 'Store'} *`}
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-xs focus:outline-none focus:border-[#EE1336]"
                  />
                )}
                <input
                  type="text"
                  placeholder="Kitchen / dietary notes (e.g. Coeliac GF prep)"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-xs focus:outline-none focus:border-[#EE1336]"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 rounded-xl bg-[#EE1336] hover:bg-[#D10E2D] disabled:opacity-60 text-white text-xs font-extrabold uppercase tracking-wider shadow-lg transition-colors cursor-pointer"
                >
                  {submitting
                    ? 'Sending to Kitchen...'
                    : `Place ${orderType === 'pickup' ? 'Pickup' : 'Delivery'} Order • $${total.toFixed(2)}`}
                </button>
              </form>
            </>
          )}
        </div>
      </aside>
    </div>
  );
};
