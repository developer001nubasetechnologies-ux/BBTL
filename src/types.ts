export interface StoreLocation {
  id: number;
  slug: 'petersham' | 'werribee' | string;
  name: string;
  short_name: string;
  state: string;
  address: string;
  short_address: string;
  phone: string;
  hours_summary: string[];
  image_url: string;
  instagram_handle: string;
  facebook_name: string | null;
  maps_query: string;
  delivery_fee: number;
  min_order: number;
  prep_mins: number;
}

export interface MenuItem {
  id: number;
  category: 'feast-deals' | 'pizza' | 'pasta' | 'salad' | 'sides' | 'desserts' | string;
  name: string;
  description: string;
  price: number;
  badge: string | null;
  dietary_tags: string[];
  image_url: string;
  is_featured: boolean;
  sort_order: number;
}

export interface ReviewMetaTag {
  label: string;
  value: string;
}

export interface CustomerReview {
  id: number;
  author_name: string;
  avatar_type: 'initial' | 'image' | string;
  avatar_value: string;
  rating: number;
  excerpt: string;
  full_text: string;
  has_read_more: boolean;
  meta_tags: ReviewMetaTag[];
  store_slug: string;
  created_at?: string;
}

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
  size?: 'Regular' | 'Large' | 'Family' | 'Gluten Free';
  unitPrice: number;
}

export interface OrderConfirmation {
  id: number;
  order_number: string;
  store_slug: string;
  order_type: 'pickup' | 'delivery';
  customer_name: string;
  customer_phone: string;
  delivery_address?: string;
  items: Array<{
    id: number;
    name: string;
    size?: string;
    price: number;
    quantity: number;
  }>;
  promo_code?: string | null;
  discount_amount: number;
  subtotal: number;
  delivery_fee: number;
  total: number;
  status: string;
  created_at?: string;
}
