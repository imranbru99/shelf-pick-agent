# Shelf Pick

Shelf Pick is a catalog desk for a small shelf. An admin stores a title, an author, and one tag word. A member picks a tag. SHELF files the titles that carry that exact tag, in title order. There is no recommendation model and no nearby-tag list.

The palette is book spines in rust, navy, and moss, with a dark and light toggle. The sample catalog uses original pamphlet-style titles written for this install.

Website: https://imrandev.bd

## Features

- **Catalog.** Store a title, an author, and one tag word. Members can read the rows. Staff can correct them.
- **Picks.** A member saves a tag. Each pick is its own request and keeps its own filing.
- **SHELF.** The job files exact tag matches in title order. npm run jobs and Run due jobs share one processor.
- **shelfEnabled.** Turn filing off without deleting spines or picks. Existing lists stay until a later run.
- **CSV.** Download the catalog, your filings, or, with permission, every filing. Columns include tag, position, title, and author.
- **Roles.** ADMIN, STAFF, and USER. Staff cannot edit roles or delete users. Server actions enforce that.
- **Journal.** Public posts explain the tag rule, title order, the desert exclusion, and account closure.
- **Theme.** Light paper and a dark shelf. The choice is stored in this browser.

## Stack

Next.js 15 App Router, TypeScript, Tailwind CSS, ESLint, Prisma with SQLite at `prisma/dev.db`, bcryptjs password hashes, and jose HS256 sessions in an httpOnly cookie. Middleware protects the desk, the admin, and the CSV routes. Roles are ADMIN, STAFF, and USER.

There is no Redis, no email delivery, no checkout, no file upload, and no live model. Background work is a database queue. `npm run jobs` and the admin button Run due jobs call the same processor.

## Safety

Registration creates a USER account. A spine stores a title, an author, and one tag word. Staff can review the catalog and run jobs. Staff cannot edit roles or delete users, and those server actions refuse the request even when the buttons are hidden.

## Shelf filing

SHELF reads one pick. While `shelfEnabled` is on, it writes every spine whose tag equals that word, sorted by title. While `shelfEnabled` is off, the job skips and leaves the filed list unchanged.

A fresh seed tags rivers with Millrace Letters by Hester Quill and The Ferry Bell of Southbend by Jonas Hale. It tags deserts with Salt Pan Almanac by Mira Cobb. The rivers pick returns both river titles, in that title order, and does not return the desert title.

## Setup

```bash
npm install
npx prisma migrate dev
npx prisma db seed
npm run build
npm run jobs
```

Copy `.env.example` to `.env` if you are starting from the example file. `JWT_SECRET` must be at least 32 characters. The database URL `file:./dev.db` is resolved beside the Prisma schema, which is `prisma/dev.db`.

## Logins

- admin@shelfpick.test / Admin12345!
- staff@shelfpick.test / Staff12345!
- user@shelfpick.test / User12345!

Admin and staff land in admin. The member account lands on the desk.

## Scripts

- `npm run dev` starts the app
- `npm run build` generates the Prisma client and builds Next.js
- `npm run jobs` processes due SHELF jobs
- `npm run db:seed` loads the sample spines, journal, plans, and accounts

## Routes

The public site includes home, about, how it works, the spine, the pick, the shelf, features, pricing, FAQ, a journal with posts, contact, privacy, terms, disclaimer, accessibility, sign-in, and registration. Desk pages cover the catalog, picks, the filed shelf, CSV export, notices, a guide, profile, and password. Admin covers spines, picks, filings, accounts, roles, permissions, jobs, audit, settings, the journal, messages, pricing, quotes, and notices.

`error.tsx`, `global-error.tsx`, `/server-error`, and `/forbidden` cover failures. There is no `/500` route.

## Contact
Imran Ahmed
Email: me@imrandev.bd
GitHub: https://github.com/imranbru99
