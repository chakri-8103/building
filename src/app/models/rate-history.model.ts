export interface RateHistory {
  id: number;
  personId: number;
  oldRate: number;
  newRate: number;
  effectiveFrom: string;
  remarks?: string;
  createdAt?: string;
}
