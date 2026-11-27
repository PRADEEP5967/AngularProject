# HavenStay Hotel Booking UI

HavenStay is an Angular hotel booking and account dashboard demo. It includes hotel discovery, room selection, booking details, authentication screens, booking history, and profile management.

## Features

- Hotel search and featured destination browsing
- Hotel listing and hotel details pages
- Room selection with guest and room capacity validation
- Booking summary and confirmation flow
- Registration, login, logout, and forgot-password demo screens
- Authentication-protected dashboard routes
- Dashboard statistics and booking status filtering
- Booking cancellation and profile management

## Pages

| Page | Route | Description |
|---|---|---|
| Home | `/` | Search, featured hotels, and popular destinations |
| Hotels | `/hotels` | Browse and filter available hotels |
| Hotel Details | `/hotels/:id` | View hotel information and choose a room |
| Login | `/login` | Sign in to an existing demo account |
| Register | `/register` | Create a demo account |
| Forgot Password | `/forgot-password` | Demo password recovery screen |
| Booking | `/booking` | Enter guest details and review booking totals |
| Booking Success | `/booking/success` | Confirmed booking summary |
| Dashboard | `/dashboard` | Account overview and booking statistics |
| My Bookings | `/dashboard/bookings` | View and cancel existing demo bookings |
| Profile | `/dashboard/profile` | View and update profile information |

## Screenshots

### Home

![HavenStay home page](docs/screenshots/home.png)

### Hotels

![Hotel listing page](docs/screenshots/hotels.png)

### Hotel Details

![Hotel details page](docs/screenshots/hotel-details.png)

### Login

![Login page](docs/screenshots/login.png)

### Register

![Registration page](docs/screenshots/register.png)

### Dashboard

![User dashboard](docs/screenshots/dashboard.png)

### My Bookings

![My bookings page](docs/screenshots/my-bookings.png)

### Profile

![Profile page](docs/screenshots/profile.png)

## Tech Stack

- Angular 22
- TypeScript
- Angular Router
- Reactive and template-driven forms
- RxJS
- SCSS
- Vitest unit testing

## Getting Started

### Requirements

- Node.js 20 or newer
- npm

### Installation

```bash
npm install
```

### Run the Development Server

```bash
npm start
```

Open `http://localhost:4200/`.

### Build

```bash
npm run build
```

### Run Tests

```bash
npm test -- --watch=false
```

## Demo Authentication

Authentication data is stored in the Angular `AuthService` for the current browser session. Register a new account, then log in to access dashboard pages. Refreshing the browser resets this in-memory demo state.

## License

This project is provided as a frontend demonstration.
