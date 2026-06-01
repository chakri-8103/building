export type CustomerStatus = 'active' | 'inactive';

export interface Customer {
  customerId: string;
  fullName: string;
  companyName: string;
  mobileNumber: string;
  email: string;
  googleEmail: string;
  spreadsheetId: string;
  status: CustomerStatus;
  createdDate: string;
}
