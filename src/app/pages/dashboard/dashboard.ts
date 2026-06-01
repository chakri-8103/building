import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

import { AppUser, AuthorizedAccount, AuthService, CustomerRegistryEntry } from '../../services/auth';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {
  readonly superAdminSummary = {
    totalBuildings: 0,
    totalPeople: 0,
    totalAttendanceEntries: 0,
  };

  constructor(private authService: AuthService) {}

  get isSuperAdmin(): boolean {
    return this.authService.isSuperAdmin;
  }

  get user(): AppUser | null {
    return this.authService.currentUser;
  }

  get authorizedAccounts(): AuthorizedAccount[] {
    return this.authService.getAuthorizedAccounts();
  }

  get customers(): CustomerRegistryEntry[] {
    return this.authService.getCustomers();
  }

  get totalCustomers(): number {
    return this.customers.length;
  }

  get activeCustomers(): number {
    return this.customers.filter((customer) => customer.status === 'active').length;
  }

  get inactiveCustomers(): number {
    return this.customers.filter((customer) => customer.status === 'inactive').length;
  }
}
