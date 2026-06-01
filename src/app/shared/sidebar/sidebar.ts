import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

import { AppUser, AuthService } from '../../services/auth';

@Component({
  selector: 'app-sidebar',
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss',
})
export class Sidebar {
  constructor(private authService: AuthService) {}

  get isSuperAdmin(): boolean {
    return this.authService.isSuperAdmin;
  }

  get user(): AppUser | null {
    return this.authService.currentUser;
  }
}
