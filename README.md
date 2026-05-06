# ShopVibe — E-Commerce Lite

A full-stack e-commerce web application built with modern technologies.

![Next.js](https://img.shields.io/badge/Next.js-14-black) ![Prisma](https://img.shields.io/badge/Prisma-ORM-blue) ![MySQL](https://img.shields.io/badge/MySQL-DB-blue) ![Auth.js](https://img.shields.io/badge/Auth.js-v5-green)

## Features

- **Authentication** — Secure signup & login with bcrypt password hashing
- **Product Catalog** — Browse, search, and filter products by category
- **Shopping Cart** — Add/remove items, update quantities, persistent cart
- **Order Management** — Checkout, order history, order details
- **Responsive Design** — Premium dark theme with glassmorphism UI
- **Database** — MySQL with Prisma ORM
- **Deployment** — Railway-ready with standalone output

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router, TypeScript) |
| Auth | Auth.js v5 (Credentials Provider) |
| ORM | Prisma |
| Database | MySQL |
| Styling | Vanilla CSS (custom design system) |
| Validation | Zod |
| Deployment | Railway |

## Getting Started

### Prerequisites

- Node.js 18+
- MySQL database (local or cloud)

### Setup

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd shopvibe
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` with your database URL and auth secret:
   ```
   DATABASE_URL="mysql://root:password@localhost:3306/shopvibe"
   AUTH_SECRET="your-secret-key"
   NEXTAUTH_URL="http://localhost:3000"
   ```

4. **Set up database**
   ```bash
   npx prisma migrate dev --name init
   npx prisma db seed
   ```

5. **Start dev server**
   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000)

## Deployment (Railway)

1. Push code to GitHub
2. Create a new project on [Railway](https://railway.app)
3. Add a **MySQL** database service
4. Connect your GitHub repo
5. Set environment variables:
   - `DATABASE_URL` → Reference from MySQL service
   - `AUTH_SECRET` → Generate with `openssl rand -base64 32`
   - `AUTH_TRUST_HOST` → `true`
6. Set pre-deploy command: `npx prisma migrate deploy`
7. Deploy and generate a public domain

## Project Structure

```
src/
├── app/          # Pages and routes (App Router)
├── actions/      # Server Actions (auth, cart, orders, products)
├── components/   # Reusable UI components
├── lib/          # Auth config, Prisma client, utilities
└── types/        # TypeScript type definitions
```

## License

MIT
