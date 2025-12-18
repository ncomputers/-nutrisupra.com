export interface Product {
  id: string;
  name: string;
  category: 'Rice' | 'Pulses' | 'Multigrains' | 'Wheat' | 'Oil';
  description: string;
  aiGeneratedDescription?: string;
  image: string;
  features: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  image: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export enum Page {
  HOME = 'home',
  ABOUT = 'about',
  PRODUCTS = 'products',
  QUALITY = 'quality',
  GALLERY = 'gallery',
  CONTACT = 'contact'
}