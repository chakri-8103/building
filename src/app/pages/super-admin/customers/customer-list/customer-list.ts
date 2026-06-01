import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

import { AuthService, CustomerRegistryEntry } from '../../../../services/auth';

@Component({
  selector: 'app-customer-list',
  imports: [CommonModule],
  templateUrl: './customer-list.html',
  styleUrl: './customer-list.scss',
})
export class CustomerList {
  constructor(private authService: AuthService) {}

  get customers(): CustomerRegistryEntry[] {
    return this.authService.getCustomers();
  }
}
