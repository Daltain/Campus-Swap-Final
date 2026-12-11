# CampusSwap Database Design

## Overview

This document describes the PostgreSQL database schema for the CampusSwap student marketplace application. The schema is defined using Drizzle ORM and consists of 6 tables with well-defined relationships.

## Tables

### 1. users
Stores student and admin accounts.

| Column | Type | Constraints |
|--------|------|-------------|
| id | serial | PRIMARY KEY |
| name | text | NOT NULL |
| email | text | NOT NULL, UNIQUE |
| password | text | NOT NULL (hashed) |
| student_id | text | nullable |
| department | text | nullable |
| role | user_role_enum | NOT NULL, DEFAULT 'student' |
| created_at | timestamp | NOT NULL, DEFAULT NOW() |
| updated_at | timestamp | NOT NULL, DEFAULT NOW() |

**Enum:** `user_role_enum` = ('student', 'admin')

---

### 2. categories
Product categories for organizing listings.

| Column | Type | Constraints |
|--------|------|-------------|
| id | serial | PRIMARY KEY |
| name | text | NOT NULL |
| slug | text | NOT NULL, UNIQUE |
| description | text | nullable |
| created_at | timestamp | NOT NULL, DEFAULT NOW() |
| updated_at | timestamp | NOT NULL, DEFAULT NOW() |

---

### 3. products
Student product listings for sale.

| Column | Type | Constraints |
|--------|------|-------------|
| id | serial | PRIMARY KEY |
| title | text | NOT NULL |
| description | text | nullable |
| price | numeric(10,2) | NOT NULL, DEFAULT 0 |
| condition | product_condition_enum | NOT NULL, DEFAULT 'Good' |
| image | text | nullable |
| seller_id | integer | NOT NULL, FK → users.id |
| category_id | integer | NOT NULL, FK → categories.id |
| status | product_status_enum | NOT NULL, DEFAULT 'active' |
| created_at | timestamp | NOT NULL, DEFAULT NOW() |
| updated_at | timestamp | NOT NULL, DEFAULT NOW() |

**Enums:**
- `product_condition_enum` = ('Like New', 'Good', 'Fair')
- `product_status_enum` = ('active', 'sold')

---

### 4. favorites
Many-to-many relationship between users and products (wishlist).

| Column | Type | Constraints |
|--------|------|-------------|
| id | serial | PRIMARY KEY |
| user_id | integer | NOT NULL, FK → users.id |
| product_id | integer | NOT NULL, FK → products.id |
| created_at | timestamp | NOT NULL, DEFAULT NOW() |

**Unique Constraint:** `(user_id, product_id)` - prevents duplicate favorites

---

### 5. contact_messages
Contact form submissions (not linked to authenticated users).

| Column | Type | Constraints |
|--------|------|-------------|
| id | serial | PRIMARY KEY |
| name | text | NOT NULL |
| email | text | NOT NULL |
| subject | text | nullable |
| message | text | NOT NULL |
| created_at | timestamp | NOT NULL, DEFAULT NOW() |

---

### 6. inquiries
Buyer-seller messages about specific products.

| Column | Type | Constraints |
|--------|------|-------------|
| id | serial | PRIMARY KEY |
| product_id | integer | NOT NULL, FK → products.id |
| buyer_id | integer | NOT NULL, FK → users.id |
| message | text | NOT NULL |
| status | inquiry_status_enum | NOT NULL, DEFAULT 'pending' |
| created_at | timestamp | NOT NULL, DEFAULT NOW() |

**Enum:** `inquiry_status_enum` = ('pending', 'accepted', 'rejected')

---

## Relationships & Cardinalities

```
users (1) ──────< (many) products          : sellerId
categories (1) ─< (many) products          : categoryId
users (many) >─< (many) products           : favorites (junction table)
users (1) ──────< (many) inquiries         : buyerId
products (1) ────< (many) inquiries        : productId
```

### Detailed Relationships

| Relationship | Type | Description |
|--------------|------|-------------|
| users → products (seller) | One-to-Many | A user can sell many products; each product has one seller |
| categories → products | One-to-Many | A category contains many products; each product belongs to one category |
| users ↔ products (favorites) | Many-to-Many | Users can favorite many products; products can be favorited by many users |
| users → inquiries (buyer) | One-to-Many | A user can make many inquiries; each inquiry has one buyer |
| products → inquiries | One-to-Many | A product can receive many inquiries; each inquiry is about one product |

---

## Design Notes

1. **Soft enums**: PostgreSQL enums are used for `role`, `condition`, `status`, and `inquiry_status` to enforce valid values at the database level.

2. **Timestamps**: All tables have `created_at` and `updated_at` with `DEFAULT NOW()` for audit trails.

3. **Unique constraints**:
   - `users.email` - prevents duplicate accounts
   - `categories.slug` - URL-friendly unique identifiers
   - `favorites(user_id, product_id)` - prevents duplicate favorites

4. **Junction table**: `favorites` uses a surrogate `id` PK plus composite unique constraint, allowing future extensibility (e.g., adding notes, notifications).

5. **Contact messages**: Separate from authenticated users to allow anonymous contact form submissions.

6. **Inquiries**: Link buyer, product, and message with status workflow (pending → accepted/rejected).