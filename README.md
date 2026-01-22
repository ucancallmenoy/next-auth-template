# Next.js Authentication with NextAuth.js

A simple authentication system using Next.js 16.1.4, NextAuth.js, and Prisma ORM (database-agnostic).

## Project Structure

```
src/
├── app/
│   ├── (auth)/
│   │   ├── layout.tsx
│   │   ├── login/
│   │   │   └── page.tsx
│   │   └── register/
│   │       └── page.tsx
│   ├── (dashboard)/
│   │   ├── layout.tsx
│   │   └── dashboard/
│   │       └── page.tsx
│   ├── api/
│   │   └── auth/
│   │       ├── [...nextauth]/
│   │       │   └── route.ts
│   │       └── register/
│   │           └── route.ts
│   ├── globals.css
│   ├── layout.tsx
│   ├── page.tsx
│   └── providers.tsx
├── components/
│   ├── Button.tsx
│   ├── Card.tsx
│   ├── FeatureCard.tsx
│   ├── Header.tsx
│   └── Input.tsx
├── lib/
│   ├── auth.ts
│   └── prisma.ts
├── types/
│   └── index.ts
└── prisma/
    └── schema.prisma
```

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Variables

Create a `.env` file in the root directory:

```env
# Database (MySQL for development)
DATABASE_URL="mysql://root:root@localhost:3306/next-auth"

# For PostgreSQL (Digital Ocean, etc.)
# DATABASE_URL="postgresql://user:password@host:5432/nextauth_db"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="FEwtqQJOTyZC4YaNGUhysfIaDV9+KqcUi8ro/tEiwbo="
```

### 3. Initialize Prisma

```bash
npx prisma generate
npx prisma db push
```

### 4. MySQL Workbench Schema (Optional - Prisma handles this)

If you want to manually create the schema in MySQL Workbench:

```sql
CREATE DATABASE nextauth_db;
USE nextauth_db;

CREATE TABLE User (
    id VARCHAR(191) PRIMARY KEY,
    name VARCHAR(191),
    email VARCHAR(191) UNIQUE NOT NULL,
    password VARCHAR(191) NOT NULL,
    emailVerified DATETIME(3),
    image VARCHAR(191),
    createdAt DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    updatedAt DATETIME(3) NOT NULL
);

CREATE TABLE Account (
    id VARCHAR(191) PRIMARY KEY,
    userId VARCHAR(191) NOT NULL,
    type VARCHAR(191) NOT NULL,
    provider VARCHAR(191) NOT NULL,
    providerAccountId VARCHAR(191) NOT NULL,
    refresh_token TEXT,
    access_token TEXT,
    expires_at INT,
    token_type VARCHAR(191),
    scope VARCHAR(191),
    id_token TEXT,
    session_state VARCHAR(191),
    UNIQUE KEY Account_provider_providerAccountId_key (provider, providerAccountId),
    FOREIGN KEY (userId) REFERENCES User(id) ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE TABLE Session (
    id VARCHAR(191) PRIMARY KEY,
    sessionToken VARCHAR(191) UNIQUE NOT NULL,
    userId VARCHAR(191) NOT NULL,
    expires DATETIME(3) NOT NULL,
    FOREIGN KEY (userId) REFERENCES User(id) ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE TABLE VerificationToken (
    identifier VARCHAR(191) NOT NULL,
    token VARCHAR(191) UNIQUE NOT NULL,
    expires DATETIME(3) NOT NULL,
    PRIMARY KEY (identifier, token)
);
```

### 5. Run the Application

```bash
npm run dev
```

Visit `http://localhost:3000`

## Database Migration

### Switching to PostgreSQL (Digital Ocean)

1. Update `.env`:
```env
DATABASE_URL="postgresql://user:password@your-db-host:5432/nextauth_db"
```

2. Run Prisma migration:
```bash
npx prisma db push
```

Prisma handles the database schema automatically.

## Features

- Email/Password Registration
- Email/Password Login
- Protected Dashboard Route
- Session Management
- Database-agnostic (MySQL, PostgreSQL, SQLite)
- TypeScript Support
- Bcrypt Password Hashing
- Modern UI with light theme and responsive design

## Routes

- `/login` - Login page
- `/register` - Registration page
- `/dashboard` - Protected dashboard (requires authentication)
- `/api/auth/register` - Registration API endpoint
- `/api/auth/[...nextauth]` - NextAuth API routes

## Notes

- Passwords are hashed using bcryptjs
- Sessions are stored in the database
- NextAuth.js v4 is used for App Router compatibility
- Prisma ORM allows easy switching between databases
- Modern component library with Button, Input, Card, and Header components

Created by Patrick