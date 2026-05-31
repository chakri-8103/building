import { Injectable } from '@angular/core';

import { environment } from '../../environments/environment';

declare const google: any;

export interface AppUser {
  uid: string;
  email: string;
  displayName: string;
  photoURL: string;
  idToken: string;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly googleClientIdPlaceholder = 'YOUR_GOOGLE_CLIENT_ID';
  private currentUserValue: AppUser | null = null;
  private readonly storageKey = 'cms_user';
  private readonly googleClientId = environment.googleClientId;

  constructor() {
    const storedUser = localStorage.getItem(this.storageKey);

    if (storedUser) {
      try {
        this.currentUserValue = JSON.parse(storedUser) as AppUser;
      } catch {
        localStorage.removeItem(this.storageKey);
      }
    }
  }

  get currentUser(): AppUser | null {
    return this.currentUserValue;
  }

  get isLoggedIn(): boolean {
    return !!this.currentUserValue;
  }

  get isGoogleLoginConfigured(): boolean {
    return this.googleClientId !== this.googleClientIdPlaceholder;
  }

  isAllowedEmail(email: string): boolean {
    return environment.allowedEmails.some((allowedEmail) => allowedEmail.toLowerCase() === email.toLowerCase());
  }

  signInWithGoogle(): Promise<AppUser> {
    if (!this.isGoogleLoginConfigured) {
      return Promise.reject(new Error('Google login is not configured yet. Add the OAuth client ID when login setup starts.'));
    }

    if (typeof google === 'undefined' || !google.accounts?.oauth2) {
      return Promise.reject(new Error('Google sign-in is not ready. Please refresh and try again.'));
    }

    return new Promise((resolve, reject) => {
      let settled = false;
      const timeoutId = window.setTimeout(() => {
        finish(() => reject(new Error('Google sign-in timed out. Please try again.')));
      }, 60000);

      const finish = (action: () => void): void => {
        if (settled) {
          return;
        }

        settled = true;
        window.clearTimeout(timeoutId);
        action();
      };

      try {
        const tokenClient = google.accounts.oauth2.initTokenClient({
          client_id: this.googleClientId,
          scope: 'email profile',
          callback: (response: any) => {
            if (response.error) {
              finish(() => reject(new Error(this.getGoogleErrorMessage(response.error))));
              return;
            }

            if (!response.access_token) {
              finish(() => reject(new Error('Google sign-in did not return an access token. Please try again.')));
              return;
            }

            this.loadGoogleUser(response.access_token)
              .then((user) => finish(() => resolve(user)))
              .catch((error) => finish(() => reject(error)));
          },
          error_callback: (error: any) => {
            finish(() => reject(new Error(this.getGoogleErrorMessage(error?.type || error?.message))));
          },
        });

        tokenClient.requestAccessToken();
      } catch (error: any) {
        finish(() => reject(error));
      }
    });
  }

  async signOut(): Promise<void> {
    this.currentUserValue = null;
    localStorage.removeItem(this.storageKey);
  }

  private async loadGoogleUser(accessToken: string): Promise<AppUser> {
    const response = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
      headers: { Authorization: `Bearer ${accessToken}` },
    });

    if (!response.ok) {
      throw new Error('Could not load Google profile.');
    }

    const info = await response.json();
    const user: AppUser = {
      uid: info.sub,
      email: info.email,
      displayName: info.name,
      photoURL: info.picture,
      idToken: accessToken,
    };

    if (!this.isAllowedEmail(user.email)) {
      await this.signOut();
      throw new Error('Access Denied|You are not authorized to use this application.');
    }

    this.currentUserValue = user;
    localStorage.setItem(this.storageKey, JSON.stringify(user));

    return user;
  }

  private getGoogleErrorMessage(error: string | undefined): string {
    switch (error) {
      case 'popup_closed':
      case 'popup_closed_by_user':
        return 'Google sign-in was cancelled.';
      case 'popup_failed_to_open':
        return 'Google sign-in popup was blocked. Please allow popups and try again.';
      case 'access_denied':
        return 'Google sign-in permission was denied.';
      default:
        return error || 'Google sign-in failed. Please try again.';
    }
  }
}
