export type TransactionType = 'payment' | 'expense' | 'advance' | 'receipt';

export interface Transaction {
  id: number;
  buildingId?: number;
  personId?: number;
  type: TransactionType;
  amount: number;
  date: string;
  description?: string;
  paymentMode?: 'cash' | 'bank' | 'upi' | 'cheque';
  createdAt?: string;
  updatedAt?: string;
}
