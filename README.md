# TransWeb / TransportOS (Next.js)

Premium Next.js redesign of the TransportOS transport desk — animated marketing site plus a fully sketched authenticated desk UI with demo data.

## Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React

## Run

```bash
cd D:\projects\transportos
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) (or the port Next.js prints if 3000 is busy).

## Demo login

- Email: `demo@onevision.in`
- Password: `Demo@123`

After sign-in you land on `/desk` (command center). All modules under Documents, Movement, Network, Accounts and Office use interactive demo records (search, create sheet, status pills).

## Notes

- This UI references functionality from the original React + Express starter; it does **not** call the Express/Prisma API.
- Theme toggle (light / dark / system) lives in the desk header and Settings.
