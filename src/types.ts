export type Role = 'tenant' | 'promoter' | 'admin';
export type ListingStatus = 'draft' | 'pending_payment' | 'active' | 'rented' | 'hidden';
export type PaymentMethod = 'Telebirr' | 'CBE_Birr';
export type PaymentStatus = 'pending' | 'completed' | 'failed';

export interface User {
  uid: string;
  displayName: string;
  email: string;
  phoneNumber: string;
  role: Role;
  isVerified: boolean;
  identityDocumentUrl?: string;
  rating: number;
  reviewCount: number;
  preferredLanguage: string;
  createdAt: any;
}

export interface Listing {
  id: string;
  promoterId: string;
  title: Record<string, string>;
  description: Record<string, string>;
  price: number;
  deposit: number;
  commission: number;
  currency: string;
  location: {
    region: string;
    subCity?: string;
    woreda: string;
    lat: number;
    lng: number;
    addressDetails?: string;
  };
  propertyType: string;
  amenities: string[];
  images: string[];
  status: ListingStatus;
  paymentId?: string;
  createdAt: any;
  updatedAt: any;
}

export interface LocationHierarchy {
  regions: string[];
  addisAbabaSubCities: Record<string, string[]>;
}
