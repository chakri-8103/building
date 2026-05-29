export interface Building {
  id: number;
  name: string;
  location: string;
  ownerName?: string;
  contactNumber?: string;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}
