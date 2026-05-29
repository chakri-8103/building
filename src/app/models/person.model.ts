export type PersonRole = 'worker' | 'supervisor' | 'contractor' | 'staff';

export interface Person {
  id: number;
  name: string;
  phone?: string;
  role: PersonRole;
  dailyRate: number;
  address?: string;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}
