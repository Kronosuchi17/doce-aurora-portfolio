export type ViewTab = 
  | 'home' 
  | 'new-order' 
  | 'my-orders' 
  | 'catalog' 
  | 'favorites' 
  | 'profile' 
  | 'support'
  | 'admin';

export type OrderCategory = 'aniversario' | 'casamento' | 'tematica' | 'classica' | 'salgada' | 'fit_zero';

export interface CakeCategoryOption {
  id: OrderCategory;
  name: string;
  subtitle: string;
  description: string;
  badge?: string;
  startingPrice: number;
  image: string;
}

export interface CakeSizeOption {
  id: string;
  name: string;
  slices: string;
  minGuests: number;
  maxGuests: number;
  diameter: string;
  weightApprox: string;
  basePrice: number;
  recommendedFor: string;
  tiers?: number;
}

export interface DoughOption {
  id: string;
  name: string;
  description: string;
  badge?: string;
  extraPrice: number;
  color: string;
  icon: string;
}

export interface FillingOption {
  id: string;
  name: string;
  description: string;
  category: 'chocolates' | 'frutas' | 'especiais' | 'cremes';
  extraPrice: number;
  isChefSpecial?: boolean;
  intensity: 'Leve' | 'Equilibrado' | 'Intenso';
}

export interface FrostingOption {
  id: string;
  name: string;
  description: string;
  finishType: 'Aveludado' | 'Brilhante' | 'Rústico' | 'Espelhado';
  extraPrice: number;
}

export interface ToppingOption {
  id: string;
  name: string;
  price: number;
  category: 'flores' | 'chocolates' | 'frutas' | 'luxo';
  icon: string;
}

export interface DecorationPalette {
  id: string;
  name: string;
  colors: string[]; // hex codes
  theme: string;
}

export interface ChefCombination {
  id: string;
  name: string;
  tagline: string;
  category: OrderCategory;
  doughId: string;
  fillingIds: string[];
  frostingId: string;
  toppings: string[];
  paletteId: string;
  image: string;
  rating: number;
  reviewsCount: number;
  description: string;
}

export interface CustomCakeOrder {
  id: string;
  createdAt: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  
  // Customization
  category: OrderCategory;
  occasionDetails: string;
  sizeId: string;
  shape: 'redonda' | 'quadrada' | 'naked';
  doughId: string;
  fillingIds: string[];
  frostingId: string;
  paletteId: string;
  toppings: string[];
  
  // Personal touches
  topperText: string;
  customMessageCard: string;
  dietaryNotes: string;
  referenceImages: string[];
  
  // Logistics
  deliveryType: 'delivery' | 'pickup';
  deliveryAddress?: {
    street: string;
    number: string;
    complement?: string;
    neighborhood: string;
    city: string;
    zipCode: string;
  };
  scheduledDate: string;
  scheduledTimeSlot: string;
  
  // Financial
  subtotal: number;
  discount: number;
  deliveryFee: number;
  total: number;
  paymentMethod: 'pix' | 'credit_card' | 'store_pickup';
  paymentStatus: 'pending' | 'paid' | 'authorized';
  
  // Production & Status
  status: OrderStatus;
  statusHistory: {
    status: OrderStatus;
    timestamp: string;
    note: string;
  }[];
  confectionerNotes?: string;
  confectionPhoto?: string;
  deliveryEtaMinutes?: number;
  courierName?: string;
  courierPhone?: string;
  
  // Review
  review?: OrderReview;
}

export type OrderStatus = 
  | 'aguardando_pagamento'
  | 'confirmado'
  | 'selecionando_ingredientes'
  | 'em_producao'
  | 'confeitaria_finalizacao'
  | 'pronto_retirada'
  | 'a_caminho'
  | 'entregue'
  | 'cancelado';

export interface OrderReview {
  ratingFlavor: number;
  ratingDesign: number;
  ratingDelivery: number;
  comment: string;
  celebrationPhotoUrl?: string;
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant' | 'confectioner';
  senderName: string;
  text: string;
  timestamp: string;
  suggestedAction?: {
    label: string;
    actionType: 'apply_combo' | 'open_wizard' | 'open_faq';
    payload?: any;
  };
}

export interface CatalogItem {
  id: string;
  name: string;
  category: OrderCategory;
  tag: string;
  shortDescription: string;
  fullDescription: string;
  slicesCount: string;
  basePrice: number;
  image: string;
  rating: number;
  reviewsCount: number;
  prepTime: string;
  allergens: string[];
  isGlutenFree?: boolean;
  isSugarFree?: boolean;
  isChefSelection?: boolean;
  isFavorite?: boolean;
  dough: string;
  fillings: string[];
  frosting: string;
}

export interface ImportantEvent {
  id: string;
  title: string;
  date: string; // ISO date string
  type: 'aniversario' | 'bodas' | 'outro';
  daysRemaining: number;
}

export interface CustomerProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  tier: 'Gourmet Club Silver' | 'Gourmet Club Gold' | 'Cliente VIP';
  points: number;
  completedOrdersCount: number;
  role?: 'admin' | 'customer';
  defaultAddress: {
    street: string;
    number: string;
    complement?: string;
    neighborhood: string;
    city: string;
    zipCode: string;
  };
  events?: ImportantEvent[];
}
