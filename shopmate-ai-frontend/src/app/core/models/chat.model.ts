import { Product } from './product.model';
import { CartItem } from './cart.model';
import { Order } from './order.model';

export type ChatRole = 'user' | 'assistant';

/**
 * Backend currently returns a plain string from POST /api/ai/chat.
 * This shape anticipates a future structured response so the UI
 * never needs to change when the backend evolves.
 */
export interface StructuredChatResponse {
  message: string;
  products?: Product[];
  cart?: CartItem[];
  order?: Order;
  recommendations?: Product[];
  actions?: string[];
}

export interface ChatMessage {
  id: string;
  role: ChatRole;
  content: string;
  timestamp: Date;
  products?: Product[];
  loading?: boolean;
  error?: boolean;
}

export interface Conversation {
  id: string;
  title: string;
  messages: ChatMessage[];
  createdAt: Date;
  updatedAt: Date;
}
