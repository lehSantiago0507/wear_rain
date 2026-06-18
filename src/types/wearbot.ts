export interface Message {
  id: string;
  sender: 'bot' | 'user';
  text?: string;
  timestamp: Date;
  type?: 'text' | 'actions' | 'products' | 'review' | 'order_input' | 'order_status' | 'loading' | 'whatsapp';
  payload?: any; // For custom components like lists of products or forms
}

export interface ProductFilters {
  gender?: 'Masculino' | 'Feminino' | 'Infantil' | string;
  category?: string;
  size?: string;
  color?: string;
  maxPrice?: number;
}

export interface OrderStatusResult {
  found: boolean;
  orderId: string;
  status?: string;
  dataEstimada?: string;
  itens?: string[];
  valorTotal?: number;
  mensagem: string;
}

export interface ReviewSubmitResult {
  success: boolean;
  mensagem: string;
}
