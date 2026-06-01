export type SubscriptionStatus = 'active' | 'expired' | 'trial';

export interface Subscription {
  subscriptionId: string;
  customerId: string;
  planName: string;
  startDate: string;
  endDate: string;
  status: SubscriptionStatus;
}
