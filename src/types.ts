export interface PlumbingService {
  id: string;
  title: string;
  category: 'emergency' | 'repair' | 'installation' | 'drain-sewer';
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  image: string;
  startingPrice: string;
  estimatedTime: string;
  commonIssues: string[];
  features: string[];
  isEmergency?: boolean;
}

export interface CustomerReview {
  id: string;
  author: string;
  location: string;
  rating: number;
  date: string;
  serviceUsed: string;
  reviewText: string;
  verified: boolean;
  source: 'Google' | 'Yelp' | 'Direct';
}

export interface GalleryProject {
  id: string;
  title: string;
  category: 'bathroom' | 'heaters' | 'drains-pipes' | 'fixtures';
  description: string;
  image: string;
  location: string;
  timeframe: string;
  details: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'pricing' | 'emergency' | 'services' | 'general';
}

export interface StatItem {
  id: string;
  label: string;
  value: string;
  subtext: string;
  iconName: string;
}

export interface QuoteFormData {
  fullName: string;
  phone: string;
  email: string;
  serviceId: string;
  address: string;
  zipCode: string;
  preferredDate: string;
  preferredTime: string;
  urgency: 'emergency' | 'today' | 'this_week' | 'flexible';
  notes: string;
  propertyType: 'residential' | 'commercial';
}
