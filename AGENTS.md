# CampusSwap Backend - Agent Instructions

## Overview

Express.js backend with Drizzle ORM on PostgreSQL (Neon).

## Structure

```
server/
├── src/
│   ├── app.js              # Express app setup
│   ├── server.js           # Entry point
│   ├── config/
│   │   ├── db.js           # Drizzle database connection
│   │   └── env.js          # Environment validation
│   ├── db/
│   │   └── schema.js       # Drizzle schema (source of truth)
│   ├── middleware/
│   │   ├── auth.middleware.js
│   │   └── error.middleware.js
│   ├── controllers/
│   ├── routes/
│   ├── services/
│   └── models/             # Legacy MongoDB models (unused)
├── drizzle/                # Drizzle migrations (generated)
├── migrations/             # Legacy MongoDB migrations
├── seeds/
├── drizzle.config.js
├── migrate-mongo-config.cjs
└── package.json
```

## Commands

```bash
cd server
npm run dev           # Start dev server (port 5000)
npm run db:generate   # Generate Drizzle migration from schema changes
npm run db:migrate    # Apply migrations to Neon
npm run db:studio     # Open Drizzle Studio
npm run seed          # Seed database
npm run migrate:up    # Legacy MongoDB migrations
```

## Database Schema (Drizzle)

Defined in `src/db/schema.js`:
- **users** - id, name, email (unique), password, studentId, department, role (enum), timestamps
- **categories** - id, name, slug (unique), description, timestamps
- **products** - id, title, description, price, condition (enum), image, sellerId (FK), categoryId (FK), status (enum), timestamps
- **favorites** - id, userId (FK), productId (FK), timestamps, unique(userId, productId)
- **contact_messages** - id, name, email, subject, message, createdAt
- **inquiries** - id, productId (FK), buyerId (FK), message, status (enum), createdAt

Enums: `user_role`, `product_condition`, `product_status`, `inquiry_status`

## API Response Format

All endpoints return consistent format:
```json
{ "success": true, "message": "...", "data": {...} }
```
Errors: `{ "success": false, "message": "..." }`

## Authentication

JWT Bearer token in Authorization header. Token from `/api/v1/auth/login` or `/api/v1/auth/register`. Middleware: `src/middleware/auth.middleware.js`.

## Guidelines

- Follow Drizzle patterns: use `db.select()`, `db.insert()`, `db.update()`, `db.delete()`
- Use services for business logic, controllers for HTTP handling
- Validate input in controllers, not middleware
- Keep route files thin - delegate to controllers