export type Role = 'customer' | 'admin';

export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  phone?: string;
  role: Role;
  photoURL?: string | null;
  createdAt?: number;
  blocked?: boolean;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  size: string;
  unit: string; // "piece", "metre", "bundle"
  price: number; // whole rupees per unit
  minQuantity: number;
  description: string;
  imageUrl: string;
  inStock: boolean;
  published: boolean;
  createdAt: number;
}

export type OrderStatus = 'pending' | 'approved' | 'rejected' | 'dispatched' | 'delivered';

export interface Order {
  id: string;
  userId: string;
  userEmail: string;
  productId: string;
  productName: string;
  unit: string;
  unitPrice: number;
  quantity: number;
  amount: number;
  name: string;
  phone: string;
  address: string;
  gstin: string;
  utr: string;
  proofId: string; // paymentProofs/<id>
  note: string;
  status: OrderStatus;
  adminNote?: string;
  createdAt: number;
}

export interface DealerApplication {
  id: string;
  name: string;
  businessName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  gstin: string;
  businessType: string;
  experience: string;
  message: string;
  handled: boolean;
  createdAt: number;
}

export type BookingStatus = 'new' | 'scheduled' | 'done' | 'cancelled';

export interface Booking {
  id: string;
  name: string;
  phone: string;
  city: string;
  state: string;
  area: string;
  assistance: string;
  meeting: string;
  preferredDate: string; // yyyy-mm-dd
  preferredTime: string;
  message: string;
  status: BookingStatus;
  createdAt: number;
}

export interface Offer {
  id: string;
  title: string;
  details: string;
  validUntil: string; // yyyy-mm-dd, '' for no end date
  mediaUrl: string;
  mediaType: 'image' | 'youtube' | 'none'; // youtube: mediaUrl holds the video id
  published: boolean;
  createdAt: number;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  photoUrl: string; // '' shows a drawn portrait
  order: number;
  published: boolean;
  createdAt: number;
}

export interface PaymentSettings {
  upiId: string;
  accountName: string;
  qrImageUrl: string;
  bankName: string;
  accountNumber: string;
  ifsc: string;
  instructions: string;
}
