# Backend Database Setup

## Environment
Copy `server/.env.example` to `server/.env` and set `MONGODB_URI`.

## Migrations
- Status: `npm run migrate:status`
- Up: `npm run migrate:up`
- Down: `npm run migrate:down`

## Seed
`npm run seed` (idempotent sample data; dev seller dev.seller@campusswap.local).
