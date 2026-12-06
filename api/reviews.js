import supabase from './db-client.js';

const AVATAR_PALETTE = ['#EF6C00', '#C62828', '#2E7D32', '#1565C0', '#6A1B9A', '#00838F'];

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') return res.status(204).end();

  try {
    if (req.method === 'GET') {
      const { data, error } = await supabase
        .from('reviews')
        .select('*')
        .order('id', { ascending: true });
      if (error) throw error;
      return res.status(200).json(data);
    }

    if (req.method === 'POST') {
      const { author_name, rating, comment, store_slug, order_type } = req.body || {};
      if (!author_name || !author_name.trim() || !comment || !comment.trim()) {
        return res.status(400).json({ error: 'Name and review text are required.' });
      }
      const cleanComment = comment.trim();
      const stars = Math.min(5, Math.max(1, Number(rating) || 5));
      const color = AVATAR_PALETTE[Math.floor(Math.random() * AVATAR_PALETTE.length)];
      const isLong = cleanComment.length > 185;
      const excerpt = isLong ? `${cleanComment.slice(0, 182)}...` : cleanComment;

      const meta_tags = [
        { label: 'Store', value: store_slug === 'werribee' ? 'Werribee' : 'Petersham' },
        { label: 'Order', value: order_type || 'Pickup' },
      ];

      const { data, error } = await supabase
        .from('reviews')
        .insert({
          author_name: author_name.trim(),
          avatar_type: 'initial',
          avatar_value: color,
          rating: stars,
          excerpt,
          full_text: cleanComment,
          has_read_more: isLong,
          meta_tags,
          store_slug: store_slug || 'petersham',
        })
        .select('*')
        .single();

      if (error) throw error;
      return res.status(201).json(data);
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error('API /reviews error:', err);
    return res.status(500).json({ error: err.message });
  }
}
