export interface User {
  id: string;
  email: string;
  name: string;
  school: string;
  city: string;
  phone: string;
  avatar_url?: string;
  is_verified: boolean;
  created_at: string;
}

export interface CurrencyExchange {
  id: string;
  user_id: string;
  type: 'dh_to_fcfa' | 'fcfa_to_dh';
  amount: number;
  rate: number;
  status: 'active' | 'matched' | 'completed';
  description?: string;
  created_at: string;
  user?: User;
}

export interface MarketplaceItem {
  id: string;
  user_id: string;
  title: string;
  description: string;
  price: number;
  category: string;
  city: string;
  images: string[];
  status: 'available' | 'sold' | 'reserved';
  created_at: string;
  user?: User;
}

export interface Message {
  id: string;
  sender_id: string;
  receiver_id: string;
  content: string;
  created_at: string;
  sender?: User;
}

export interface Conversation {
  id: string;
  user1_id: string;
  user2_id: string;
  last_message?: string;
  last_message_at?: string;
  user1?: User;
  user2?: User;
}