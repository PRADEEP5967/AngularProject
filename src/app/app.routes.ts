import { Component } from '@angular/core';
import { Routes } from '@angular/router';
import { MainLayout } from './layouts/main-layout/main-layout';
import { authGuard } from './features/auth/guards/auth-guard';
import { DashboardComponent } from './features/dashboard/dashboard';
import { MyBookingsComponent } from './features/dashboard/pages/my-bookings/my-bookings';
import { Profile } from './features/dashboard/pages/profile/profile';

export const routes: Routes = [
    {
        path: '',
        component: MainLayout,
        children: [
            {
                path: '',
                loadComponent: () =>
                    import('./features/home/home')
                        .then(m => m.HomeComponent)
            },
            {
                path: 'hotels',
                loadComponent: () =>
                    import('./features/hotels/hotels')
                        .then(m => m.Hotels)
            },
            {
  path: 'hotels/:id',
  loadComponent: () =>
    import('./features/hotel-details/hotel-details')
      .then(m => m.HotelDetailsComponent)
            },
            {
  path: 'login',
  loadComponent: () =>
    import('./features/auth/login/login')
      .then(m => m.LoginComponent)
},
{
  path: 'register',
  loadComponent: () =>
    import('./features/auth/register/register')
      .then(m => m.RegisterComponent)
},
{
  path: 'forgot-password',
  loadComponent: () =>
    import('./features/auth/forgot-password/forgot-password')
      .then(m => m.ForgotPasswordComponent)
},
{
  path: 'booking',
  canActivate: [authGuard],
  loadComponent: () =>
    import('./features/booking/booking')
      .then(m => m.BookingComponent)
},
{
  path: 'booking/success',
  canActivate: [authGuard],
  loadComponent: () =>
    import('./features/booking/components/booking-success/booking-success')
      .then(m => m.BookingSuccessComponent)
},
{
  path: 'dashboard',
  component: DashboardComponent,
  canActivate: [authGuard]
},
{
  path: 'dashboard/bookings',
  component: MyBookingsComponent,
  canActivate: [authGuard]
},
{
  path: 'dashboard/profile',
  component: Profile,
  canActivate: [authGuard]
},
{
  path: 'profile',
  loadComponent: () =>
    import('./features/dashboard/pages/profile/profile')
      .then(m => m.Profile),
  canActivate: [authGuard]
},
        ]
    },
    {
        path: '**',
        redirectTo: ''
    }
];
