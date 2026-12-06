import supabase from './db-client.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') return res.status(204).end();

  try {
    if (req.method === 'GET') {
      const { data, error } = await supabase
        .from('inquiries')
        .select('*')
        .order('id', { ascending: false })
        .limit(25);
      if (error) throw error;
      return res.status(200).json(data);
    }

    if (req.method === 'POST') {
      const {
        inquiry_type,
        store_slug,
        name,
        email,
        phone,
        event_date,
        guest_count,
        message,
      } = req.body || {};

      if (!name || !name.trim() || !email || !email.trim() || !message || !message.trim()) {
        return res.status(400).json({ error: 'Name, email, and message are required.' });
      }

      const { data, error } = await supabase
        .from('inquiries')
        .insert({
          inquiry_type: inquiry_type || 'contact',
          store_slug: store_slug || 'petersham',
          name: name.trim(),
          email: email.trim(),
          phone: (phone || '').trim(),
          event_date: event_date || null,
          guest_count: guest_count ? Number(guest_count) : null,
          message: message.trim(),
        })
        .select('*')
        .single();

      if (error) throw error;
      return res.status(201).json(data);
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error('API /inquiries error:', err);
    return res.status(500).json({ error: err.message });
  }
}
