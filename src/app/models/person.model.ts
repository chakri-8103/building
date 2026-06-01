export type PersonRole = 'worker' | 'mastri' | 'watchman' | 'driver' | 'supervisor' | 'electrician' | 'helper' | 'other';

export interface Person {
  id: number;
  name: string;
  phone?: string;
  role: PersonRole;
  dailyRate: number;
  address?: string;
  isActive: boolean;
  joiningDate?: string;
  createdAt?: string;
  updatedAt?: string;
}
