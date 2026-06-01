export type BuildingStatus = 'active' | 'completed' | 'on-hold';

export interface Building {
  id: number;
  name: string;
  location: string;
  ownerName?: string;
  contactNumber?: string;
  isActive: boolean;
  status: BuildingStatus;
  createdAt?: string;
  updatedAt?: string;
}
