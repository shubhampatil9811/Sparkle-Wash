import { Routes } from '@angular/router';
import { Home } from './features/home/home';
export const routes: Routes = [
    // Home is loaded eagerly (it is the landing page)
    { path: '', component: Home, title: 'SparkleWash | Home' },
    // Everything else is lazy loaded: its code downloads only when first visited
    {
        path: 'services',
        title: 'Our Services',
        loadComponent: () =>
            import('./features/services/services').then(m => m.Services)
    },
    {
        path: 'services/:id',
        title: 'Service Details',
        loadComponent: () =>
            import('./features/services-details/services-details')
                .then(m => m.ServicesDetails)
    },
    {
        path: 'book/:serviceId',
        title: 'Book a Wash',
        loadComponent: () =>
            import('./features/booking/booking').then(m => m.Booking)
    },
    {
        path: 'my-bookings',
        title: 'My Bookings',
        loadComponent: () =>
            import('./features/my-bookings/my-bookings').then(m => m.MyBookings)
    },
    {
        path: 'login',
        title: 'Login',
        loadComponent: () =>
            import('./features/login/login').then(m => m.Login)
    },
    // Wildcard MUST be last: it matches anything not matched above
    {
        path: '**',
        title: 'Page not found',
        loadComponent: () =>
            import('./features/not-found/not-found').then(m => m.NotFound)
    }
];
