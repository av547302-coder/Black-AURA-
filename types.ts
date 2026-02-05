export type Page = 'HOME' | 'LISTINGS' | 'ABOUT' | 'CONTACT';

export interface Property {
  id: string;
  title: string;
  price: number;
  location: string;
  type: 'Villa' | 'Penthouse' | 'Mansion' | 'Apartment';
  beds: number;
  baths: number;
  sqft: number;
  imageUrl: string;
  gallery: string[];
  features: string[];
  description: string;
  isFeatured?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  avatar: string;
}

export interface Agent {
  name: string;
  role: string;
  image: string;
  phone: string;
  email: string;
}

export interface FilterState {
  minPrice: number;
  maxPrice: number;
  type: string;
  location: string;
}