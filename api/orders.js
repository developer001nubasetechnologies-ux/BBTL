import supabase from './db-client.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') return res.status(204).end();

  try {
    if (req.method === 'GET') {
      const { order_number } = req.query || {};
      let query = supabase.from('orders').select('*').order('id', { ascending: false }).limit(20);
      if (order_number) {
        query = supabase.from('orders').select('*').eq('order_number', order_number);
      }
      const { data, error } = await query;
      if (error) throw error;
      return res.status(200).json(data);
    }

    if (req.method === 'POST') {
      const {
        store_slug,
        order_type,
        customer_name,
        customer_phone,
        customer_email,
        delivery_address,
        items,
        promo_code,
        notes,
      } = req.body || {};

      if (!customer_name || !customer_phone || !Array.isArray(items) || items.length === 0) {
        return res.status(400).json({ error: 'Customer name, phone number, and at least one item are required.' });
      }
      if (order_type === 'delivery' && (!delivery_address || !delivery_address.trim())) {
        return res.status(400).json({ error: 'Delivery address is required for delivery orders.' });
      }

      const subtotal = items.reduce((sum, it) => sum + Number(it.price || 0) * Number(it.quantity || 1), 0);
      const normalizedPromo = (promo_code || '').trim().toUpperCase();
      let discount_amount = 0;
      if (normalizedPromo === 'APP10' && subtotal >= 20) {
        discount_amount = 10;
      }

      const delivery_fee = order_type === 'delivery' ? 5.9 : 0;
      const total = Math.max(0, Number((subtotal - discount_amount + delivery_fee).toFixed(2)));
      const order_number = `TPM-${Math.floor(10000 + Math.random() * 90000)}`;

      const { data, error } = await supabase
        .from('orders')
        .insert({
          order_number,
          store_slug: store_slug || 'petersham',
          order_type: order_type || 'pickup',
          customer_name: customer_name.trim(),
          customer_phone: customer_phone.trim(),
          customer_email: (customer_email || '').trim(),
          delivery_address: order_type === 'delivery' ? delivery_address.trim() : '',
          items,
          promo_code: normalizedPromo || null,
          discount_amount,
          subtotal: Number(subtotal.toFixed(2)),
          delivery_fee,
          total,
          status: 'confirmed',
          notes: (notes || '').trim(),
        })
        .select('*')
        .single();

      if (error) throw error;
      return res.status(201).json(data);
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error('API /orders error:', err);
    return res.status(500).json({ error: err.message });
  }
}
