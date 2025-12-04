import { Service, User, UserRole, UserStatus } from './types';

export const INITIAL_SERVICES: Service[] = [
  {
    id: 's1',
    name: 'Web Development Basic',
    description: 'A simple 5-page informational website with contact form.',
    price: 499,
    category: 'Development'
  },
  {
    id: 's2',
    name: 'E-commerce Solution',
    description: 'Full-featured online store with payment gateway integration.',
    price: 1299,
    category: 'Development'
  },
  {
    id: 's3',
    name: 'SEO Optimization',
    description: 'Comprehensive audit and optimization for search engines.',
    price: 299,
    category: 'Marketing'
  },
  {
    id: 's4',
    name: 'Logo & Branding',
    description: 'Professional logo design and brand identity guidelines.',
    price: 199,
    category: 'Design'
  },
  {
    id: 's5',
    name: 'Cloud Hosting Setup',
    description: 'Setup and configuration of AWS or Google Cloud servers.',
    price: 350,
    category: 'Infrastructure'
  }
];

export const INITIAL_USERS: User[] = [
  {
    id: 'admin1',
    username: 'admin',
    password: 'password123',
    fullName: 'System Administrator',
    role: UserRole.ADMIN,
    status: UserStatus.ACTIVE,
    createdAt: new Date().toISOString(),
    walletBalance: 0
  },
  {
    id: 'cust1',
    username: 'john_doe',
    password: 'password123',
    fullName: 'John Doe',
    role: UserRole.CUSTOMER,
    status: UserStatus.ACTIVE,
    createdAt: new Date().toISOString(),
    walletBalance: 1500
  },
  {
    id: 'cust2',
    username: 'jane_pending',
    password: 'password123',
    fullName: 'Jane Pending',
    role: UserRole.CUSTOMER,
    status: UserStatus.PENDING,
    createdAt: new Date().toISOString(),
    walletBalance: 0
  }
];