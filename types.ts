
export enum Platform {
  INSTAGRAM = 'Instagram',
  TWITTER = 'X (Twitter)',
  LINKEDIN = 'LinkedIn',
  THREADS = 'Threads',
  TIKTOK = 'TikTok'
}

export enum Tone {
  PROFESSIONAL = 'Professional',
  FUNNY = 'Funny/Witty',
  MINIMALIST = 'Minimalist',
  CREATIVE = 'Creative',
  AESTHETIC = 'Aesthetic',
  TECHY = 'Tech-focused'
}

export interface BioPreset {
  id: string;
  category: string;
  content: string;
  tags: string[];
  likes: number;
  shares: number;
  rating: number;
  reviewCount: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
  isLoggedIn: boolean;
  creditsUsed: number;
  isPremium?: boolean;
}

export interface UserLog {
  id: string;
  email: string;
  timestamp: string;
  action: string;
  status: 'success' | 'failed';
}

export interface Transaction {
  id: string;
  userId: string;
  userEmail: string;
  userName: string;
  planName: string;
  amount: number;
  date: string;
  gateway: string;
  invoiceNumber: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  timestamp: string;
  status: 'new' | 'read' | 'replied';
}

export interface PlanDetails {
  name: string;
  description: string;
  benefits: string[];
  price?: number;
}

export interface ContactInfo {
  email: string;
  phone: string;
  address: string;
  supportHours: string;
}

export interface SiteConfig {
  siteName: string;
  siteTagline: string;
  footerDescription: string;
  rightsReservedText: string;
  isFreeAccess: boolean;
  maxFreeGenerations: number;
  contactInfo: ContactInfo;
  plans: {
    free: PlanDetails;
    monthly: PlanDetails & { price: number };
    yearly: PlanDetails & { price: number };
  };
  paymentGateways: {
    stripe: { enabled: boolean; publicKey: string };
    razorpay: { enabled: boolean; keyId: string };
  };
}

export interface GeneratedBio {
  content: string;
  tone: Tone;
  platform: Platform;
}
