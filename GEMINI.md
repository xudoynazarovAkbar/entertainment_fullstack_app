# Gemini CLI Project Instructions (GEMINI.md)

This file contains foundational mandates, architectural rules, coding standards, and project instructions for the **Entertainment Fullstack App**.

---

## 🚀 Project Overview

The **Entertainment Fullstack App** is a highly polished, production-ready, full-stack application built for discovering, searching, and bookmarking movies and TV series.

### Core Technologies

- **Frontend Framework:** [Nuxt 4](https://nuxt.com/) (Composition API, `<script setup>`, TypeScript, Auto-imports)
- **Styling & Theme:** Tailwind CSS combined with Native CSS Custom Properties for seamless global dark/light modes
- **Database & ORM:** [Prisma ORM](https://www.prisma.io/) with PostgreSQL
- **Carousel Component:** Swiper 11 Element Web Components (integrated natively)
- **Quality Assurance:** ESLint (Flat Config), Prettier, Husky pre-commit hooks, and strict TypeScript compilation

---

## 📁 Architecture & Directory Structure

The repository follows a Nuxt 4 directory structure:

```text
entertainment_fullstack_app/
├── app/                        # Frontend Application Code (Client-side)
│   ├── assets/                 # Global CSS and custom property definitions
│   ├── components/             # Reusable UI components (MediaCard, SearchBar, NavBar, etc.)
│   ├── composables/            # Shared business logic, state management, & API handlers
│   ├── layouts/                # Global layout wrappers (default.vue)
│   ├── pages/                  # Nuxt 4 router pages (index, movies, login, bookmarked, etc.)
│   └── plugins/                # Client-side initializers (Swiper Web Component registration)
├── server/                     # Backend API Code (Nitro BFF server)
│   ├── api/                    # API endpoints for auth, media querying, and bookmark toggling
│   └── utils/                  # Server-side JWT helpers and Prisma Client singleton
├── prisma/                     # Database schema definitions and database seeding scripts
│   ├── schema.prisma           # Relational schema (User, Media, Bookmark)
│   └── seed.ts                 # Database seed script for standard catalog items
├── public/                     # Static media assets & scalable icons
├── tailwind.config.ts          # Tailwind theme mapping to CSS Custom Properties
└── eslint.config.mjs           # Nuxt 4 Flat ESLint configuration
```

---

## 💻 Coding Standards & Conventions

These mandates must be rigorously followed for all changes:

### 1. Vue 3 & Nuxt 4 Composition API

- **Strict Setup:** Always use the `<script setup>` syntax. Never write Vue 2 Options API.
- **Auto-Imports:** Leverage Nuxt's auto-import capabilities for Vue APIs (`ref`, `computed`, `watch`) and custom composables. Use `#imports` to reference Nuxt-specific utilities explicitly when beneficial.

### 2. Semantic Theme & Tailwind Color Tokens

- **No Hardcoded Slate/White Colors:** Avoid hardcoding static utility color classes (e.g., `bg-white`, `bg-slate-50`, `text-slate-900`, `border-slate-200`).
- **CSS Custom Properties:** Utilize the CSS Custom variables defined under `:root` in `app/assets/css/main.css`.
- **Semantic Mappings:** Leverage Tailwind semantic variables mapped inside `tailwind.config.ts`:
  - Backgrounds: `bg-appBg`, `bg-cardBg`
  - Typography: `text-textPrimary`, `text-textSecondary`, `text-textMuted`
  - Accent/Brand: `bg-brand`, `hover:bg-brandHover`
  - Borders: `border-appBorder`

### 3. Business Logic Isolation (Composables)

- **Lightweight UI:** Keep Vue component and page files lightweight and focused strictly on UI rendering.
- **Extract to Composables:** Extract form states, validation, reactive state (such as auth status, bookmarks), and API submission handlers into custom Vue composables under `app/composables/` (e.g., `useAuth.ts`, `useBookmarks.ts`).

### 4. Strict TypeScript Integrity

- **No `any` or Suppressions:** The use of `any` and `@ts-ignore` (or `@ts-expect-error` / `eslint-disable` for type errors) is strictly prohibited. All components, pages, services, and utilities must be fully and strictly typed.
- **Exceptions:** Allowed only within mock environments in automated test files (`*.spec.ts`, `*.e2e-spec.ts`).

### 5. Optimistic UI Updates

- **Instant Actions:** Media bookmarking must trigger immediate **Optimistic UI Updates**.
- **Vue Reactivity:** Re-assign array references in refs/shallowRefs to immediately trigger UI changes:
  ```typescript
  itemsRef.value = itemsRef.value.map((item) =>
    item.id === mediaId ? { ...item, isBookmarked: !item.isBookmarked } : item,
  )
  ```
- **Robust Failure Recovery:** Capture the original state before the API invocation. If the server request fails, catch the error and perform a clean rollback to the original array.

### 6. Database & Prisma ORM Client

- **Singleton Pattern:** Ensure that only one instance of the Prisma Client is instantiated globally during local development to prevent database connections from leaking due to Hot Module Replacement (HMR). Refer to `server/utils/prisma.ts`.

---

## 🛠️ Build, Development & Management Commands

Use these commands for local setup, development, and testing:

### Local Environment Setup

- **Install Dependencies:**
  ```bash
  npm install
  ```
- **Copy Environment Variables:**
  ```bash
  cp .env.example .env
  ```
- **Spin up local PostgreSQL Database (Docker Compose):**
  ```bash
  docker compose up -d
  ```

### Database Management

- **Run Schema Migrations:**
  ```bash
  npx prisma migrate dev
  # Or use the package.json script:
  npm run prisma:migrate
  ```
- **Seed Database Catalog:**
  ```bash
  npm run prisma:seed
  ```
- **Generate Prisma Client Types:**
  ```bash
  npm run prisma:generate
  ```

### Development & Build

- **Run Local Development Server:**
  ```bash
  npm run dev
  ```
- **Build for Production:**
  ```bash
  npm run build
  ```
- **Preview Production Build:**
  ```bash
  npm run preview
  ```

### Linting & Formatting

Ensure these commands are run and compile with zero warnings or errors before pushing any code change:

- **Lint Codebase:**
  ```bash
  npm run lint
  ```
- **Auto-Format Code:**
  ```bash
  npm run format
  ```
