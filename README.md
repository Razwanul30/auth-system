# Auth System — React + Mock JWT

A complete authentication UI built with React, React Router v6, and Tailwind CSS.

## Features
- Register with name, email, password
- Login with email & password
- Mock JWT token generation & storage
- Protected routes (redirect to login if not authenticated)
- Form validation with error messages
- Password strength indicator
- Auto logout on token expiry (7 days)
- Persistent session via localStorage

## Tech Stack
- React 18
- React Router v6
- Tailwind CSS (CDN)
- localStorage (mock backend)

## Setup

```bash
npm install
npm start
```

## Folder Structure

```
src/
├── pages/
│   ├── Login.js
│   ├── Register.js
│   └── Dashboard.js
├── components/
│   └── ProtectedRoute.js
├── context/
│   └── AuthContext.js
├── utils/
│   └── mockAuth.js
├── App.js
└── index.js
```

## How it works

1. User registers → mock token generated → stored in localStorage
2. User logs in → credentials checked against localStorage → new token issued
3. Protected routes check token validity on every render
4. Token expires after 7 days → auto logout

## Deploy on Vercel

```bash
npm run build
# Upload build/ folder to Vercel or connect GitHub repo
```
