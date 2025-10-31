# Citizen Services Portal

A full-stack application for managing citizen services, built with Next.js (frontend) and Node.js (backend ready). This portal allows citizens to log issues, request services (e.g., ID renewal, license applications), and track progress.

## Features

- 🌐 **Multilingual Support**: English and Arabic with RTL support
- 👥 **User Types**: Citizens, Government Officials, and System Admins
- 📱 **Responsive Design**: Built with Tailwind CSS and shadcn UI
- 🔐 **Authentication**: Separate login flows for different user types
- 📊 **Dashboards**: Role-specific dashboards for each user type

## Frontend Setup

This is the frontend portion of the application built with Next.js 16, TypeScript, Tailwind CSS, and shadcn UI.

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Project Structure

```
citizens-sp/
├── app/
│   └── [locale]/          # Internationalized routes
│       ├── page.tsx       # Homepage
│       ├── login/         # Login page
│       ├── signup/        # Signup page
│       └── dashboard/
│           ├── citizen/   # Citizen dashboard
│           ├── official/  # Government official dashboard
│           └── admin/     # Admin dashboard
├── components/
│   ├── ui/                # shadcn UI components
│   ├── navbar.tsx         # Navigation bar
│   └── language-switcher.tsx
├── i18n/                  # Internationalization config
├── messages/              # Translation files
│   ├── en.json           # English translations
│   └── ar.json           # Arabic translations
└── middleware.ts          # Next.js middleware for i18n
```

### Available Pages

1. **Homepage** (`/` or `/[locale]`): Information about the portal
2. **Signup** (`/signup`): Citizen registration (country, phone, password)
3. **Login** (`/login`): Login for all user types (citizen, official, admin)
4. **Citizen Dashboard** (`/dashboard/citizen`): Make requests, track progress
5. **Official Dashboard** (`/dashboard/official`): Manage citizen requests
6. **Admin Dashboard** (`/dashboard/admin`): Manage government officials

### Internationalization

The app supports English and Arabic. Users can switch languages using the language switcher in the navbar. The UI automatically adjusts for RTL when Arabic is selected.

### Technology Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn UI
- **i18n**: next-intl

### Building for Production

```bash
npm run build
npm start
```

## Backend Setup

The backend will be set up separately with Node.js. This will handle:
- User authentication and authorization
- API endpoints for requests and services
- Database operations
- Notification system

## Development

The frontend is currently set up with mock data and client-side state management. Connect it to the backend API once it's ready.
