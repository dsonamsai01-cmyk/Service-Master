export enum UserRole {
  ADMIN = 'ADMIN',
  CUSTOMER = 'CUSTOMER',
  GUEST = 'GUEST'
}

export enum UserStatus {
  PENDING = 'PENDING',
  ACTIVE = 'ACTIVE',
  REJECTED = 'REJECTED'
}

export enum OrderStatus {
  PENDING = 'PENDING',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED'
}

export enum WalletRequestStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED'
}

export interface User {
  id: string;
  username: string;
  password: string; // In a real app, this would be hashed
  fullName: string;
  role: UserRole;
  status: UserStatus;
  createdAt: string;
  walletBalance: number;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
}

export interface Order {
  id: string;
  userId: string;
  userFullName: string;
  serviceId: string;
  serviceName: string;
  status: OrderStatus;
  createdAt: string;
  notes?: string;
  paidWithWallet?: boolean;
  attachment?: string; // Base64 data URL for uploaded image (Customer upload - Service Requirements)
  paymentProof?: string; // Base64 data URL for uploaded image (Customer upload - Payment Screenshot)
  adminResultPdf?: string; // Base64 data URL for uploaded PDF (Admin upload)
  price?: number;
  paymentStatus?: string;
}

export interface WalletRequest {
  id: string;
  userId: string;
  userFullName: string;
  amount: number;
  proofImage: string; // Base64
  status: WalletRequestStatus;
  createdAt: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}