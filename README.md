<<<<<<< HEAD
# Sparklewash

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 22.2.7.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
=======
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
>>>>>>> ed62859b726bb493a56f423368da917399415ea6
