# SparkleWash - Car Wash Booking App

A single-page web app where customers browse car-wash packages, search and
filter them, view details, log in, book a slot with add-ons and see a live
price, and manage (cancel) their bookings.

Built as a personal learning project to practise modern Angular.

## Features
- Home page with popular services, how-it-works steps and testimonials
- Services list with debounced search and category filters
- Service detail page using route parameters
- Login with route guard, `returnUrl` redirect and HTTP interceptor
- Booking form with custom date validator and live price calculation
- My Bookings page with cancel action, custom pipe and custom directive
- Lazy-loaded routes, `@defer` and OnPush for performance
- Unit tests for a pipe, an HTTP service and a component

## Tech stack
Angular (standalone components) | TypeScript | Signals | RxJS |
Reactive Forms | Angular Router | HttpClient | SCSS | json-server (mock API)

## Run locally
npm install
npm run api      # terminal 1: mock API on port 3000
ng serve         # terminal 2: app on http://localhost:4200

## Demo login
Email: demo@sparklewash.in | Password: demo123

## Live demo
<add your Netlify/Vercel link here>
