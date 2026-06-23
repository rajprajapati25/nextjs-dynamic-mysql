# Nextjs Dynamic MySQL

A full-stack Next.js boilerplate featuring a secure user and admin authentication system. It includes protected routes and a complete CRUD system, allowing admins to easily manage users and database records.

## screenshot
![image](full_screen_design.jpg)

## Description

This is a small admin/user management demo built with Next.js (App Router), React 19 and Tailwind CSS. It provides:
- User signup/login/logout
- Admin login and an admin console to create, edit, and delete users and admins
- A local MySQL-backed database (scripts to initialize included)

## Tech Used

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS
- MySQL (mysql2)
- lucide-react (icons)
- XAMPP (recommended for local MySQL)

## File structure (top-level)

```
nextjs_dynamic_mysql
├── app/
│   ├── admin/               # Admin dashboard and authentication pages
│   ├── api/                 # API Routes
│   │   └── auth/
│   │       ├── admin/       # Admin-specific endpoints (listing, CRUD)
│   │       └── user/        # User-specific endpoints
│   ├── components/          # Reusable UI Components
│   │   ├── admincomponents/ # Admin-specific layout & listings
│   │   └── usercomponents/  # User-specific layout
│   └── user/                # User dashboard pages
├── lib/
│   └── db.ts                # MySQL connection pooling setup
├── public/                  # Static assets
├── scripts/
│   └── init-db.ts           # Automated database initialization script
├── nextjs_dynamic_mysql_db.sql # Raw SQL Schema backup
├── next.config.ts
├── package.json
└── tsconfig.json
```

## XAMPP / Database (quick setup)

1. Start XAMPP and ensure MySQL is running (or use any local MySQL server).
2. Export this data [nextjs_dynamic_mysql_db.sql](nextjs_dynamic_mysql_db.sql)
3. Create an environment file at `.env.local` in the project root with:

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD= 
DB_NAME=nextjs_dynamic_mysql
```

3. Initialize the database and tables using the provided script (uses `mysql2`):

```bash
# from project root
npx ts-node scripts/init-db.ts
```

The script will create the database `nextjs_dynamic_mysql` (unless you override `DB_NAME`) and create `users` and `admins` tables. It also inserts a default admin: `admin@example.com` / `admin123`.

If you prefer phpMyAdmin, you can create the database `nextjs_dynamic_mysql` and import the schema manually (see `scripts/init-db.ts` for table definitions).

## Installing & Running (local dev)

1. Install dependencies:

```bash
npm install
```

2. Create `.env.local` as shown above.
[.env.local](.env.local)

3. Initialize the database (see step above).
[nextjs_dynamic_mysql_db.sql](nextjs_dynamic_mysql_db.sql)

4. Run the dev server:

```bash
npm run dev
```

Open http://localhost:3000 and visit the admin console at `/admin/login` (use the default admin to sign in if needed).

## Common env vars

- `DB_HOST` — database host (default: `localhost`)
- `DB_USER` — database user (default: `root`)
- `DB_PASSWORD` — database password (default: empty)
- `DB_NAME` — database name (default used in scripts: `nextjs_dynamic_mysql`)

## Login ID and Password

| Role | User ID (Email) | Password |
| :--- | :--- | :--- |
| **User** | raj@gmail.com | raj123 |
| **Admin** | admin@gmail.com | admin123 |


## License

This project is provided under the MIT License. See the `LICENSE` file for details (or add one if needed).

## About

- Dev on: 2026-06-23 - Tuesday