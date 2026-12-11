# TransportOS

TransportOS is a client-side React application for transport offices. It includes a marketing site and an interactive transport desk for lorry receipts, billing, parties, fleet movement and tracking. Demo account and business data are stored in the browser; no API server or database is required.

## Stack

- React 19 and TypeScript
- Vite
- React Router
- Tailwind CSS
- Framer Motion and Lucide

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. Build the static site with `npm run build`, then serve the `dist` directory from any static host with SPA fallback enabled.

## Demo login

- Email: `demo@onevision.in`
- Password: `Demo@123`

All desk screens use local demo records. Authentication and records live in browser storage and are intended for demonstration, not production account security or shared data.
