export interface Differential {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  isStudentSince: string;
  comment: string;
  rating: number;
  avatarUrl: string;
}

export interface Plan {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  popular: boolean;
  savings?: string;
  tag?: string;
}

export interface GalleryItem {
  id: string;
  imageUrl: string;
  category: string;
  caption: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}
