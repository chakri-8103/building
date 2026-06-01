import { Routes } from '@angular/router';

import { authChildGuard, authGuard, clientChildGuard, clientGuard, superAdminChildGuard, superAdminGuard } from './guards/auth-guard';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'dashboard'
  },
  {
    path: 'login',
    loadComponent: () => import('./auth/login/login').then((m) => m.Login)
  },
  {
    path: 'admin',
    redirectTo: 'super-admin/dashboard',
  },
  {
    path: 'super-admin',
    canActivate: [authGuard, superAdminGuard],
    canActivateChild: [authChildGuard, superAdminChildGuard],
    loadComponent: () => import('./layouts/admin-layout/admin-layout').then((m) => m.AdminLayout),
    children: [
      {
        path: 'dashboard',
        loadComponent: () => import('./pages/dashboard/dashboard').then((m) => m.Dashboard)
      },
      {
        path: 'customers',
        loadComponent: () =>
          import('./pages/super-admin/customers/customer-list/customer-list').then((m) => m.CustomerList)
      },
      {
        path: 'subscriptions',
        loadComponent: () =>
          import('./pages/super-admin/subscriptions/subscription-list/subscription-list').then((m) => m.SubscriptionList)
      },
      {
        path: 'settings',
        loadComponent: () => import('./pages/settings/settings').then((m) => m.Settings)
      }
    ]
  },
  {
    path: '',
    canActivate: [authGuard, clientGuard],
    canActivateChild: [authChildGuard, clientChildGuard],
    loadComponent: () => import('./layouts/admin-layout/admin-layout').then((m) => m.AdminLayout),
    children: [
      {
        path: 'dashboard',
        loadComponent: () => import('./pages/dashboard/dashboard').then((m) => m.Dashboard)
      },
      {
        path: 'buildings',
        loadComponent: () =>
          import('./pages/master-data/buildings/building-list/building-list').then((m) => m.BuildingList)
      },
      {
        path: 'people',
        loadComponent: () => import('./pages/master-data/people/people-list/people-list').then((m) => m.PeopleList)
      },
      {
        path: 'attendance',
        loadComponent: () =>
          import('./pages/operations/attendance/attendance-entry/attendance-entry').then((m) => m.AttendanceEntry)
      },
      {
        path: 'attendance/history',
        loadComponent: () =>
          import('./pages/operations/attendance/attendance-history/attendance-history').then((m) => m.AttendanceHistory)
      },
      {
        path: 'transactions',
        loadComponent: () =>
          import('./pages/operations/transactions/transaction-list/transaction-list').then((m) => m.TransactionList)
      },
      {
        path: 'reports/people',
        loadComponent: () => import('./pages/reports/people-report/people-report').then((m) => m.PeopleReport)
      },
      {
        path: 'reports/buildings',
        loadComponent: () => import('./pages/reports/building-report/building-report').then((m) => m.BuildingReport)
      },
      {
        path: 'reports/financial',
        loadComponent: () => import('./pages/reports/financial-report/financial-report').then((m) => m.FinancialReport)
      },
      {
        path: 'settings',
        loadComponent: () => import('./pages/settings/settings').then((m) => m.Settings)
      }
    ]
  },
  {
    path: '**',
    redirectTo: 'dashboard'
  }
];
