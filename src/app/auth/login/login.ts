import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  imports: [CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login implements OnInit {
  loading = false;
  errorTitle = '';
  errorMessage = '';

  constructor(
    private authService: AuthService,
    private changeDetector: ChangeDetectorRef,
    private route: ActivatedRoute,
    private router: Router,
  ) {}

  ngOnInit(): void {
    if (this.authService.isLoggedIn) {
      this.router.navigateByUrl(this.returnUrl);
    }
  }

  async signInWithGoogle(): Promise<void> {
    this.loading = true;
    this.errorTitle = '';
    this.errorMessage = '';

    try {
      await this.authService.signInWithGoogle();
      this.router.navigateByUrl(this.returnUrl);
    } catch (error: any) {
      this.setError(error?.message || 'Sign-in failed. Please try again.');
    } finally {
      this.loading = false;
      this.changeDetector.markForCheck();
    }
  }

  clearError(): void {
    this.errorTitle = '';
    this.errorMessage = '';
    this.changeDetector.markForCheck();
  }

  private setError(message: string): void {
    const [title, detail] = message.split('|');

    if (detail) {
      this.errorTitle = title;
      this.errorMessage = detail;
      this.changeDetector.markForCheck();
      return;
    }

    this.errorTitle = '';
    this.errorMessage = message;
    this.changeDetector.markForCheck();
  }

  private get returnUrl(): string {
    return this.route.snapshot.queryParamMap.get('returnUrl') || '/dashboard';
  }
}
