# Entertainment Fullstack App

A complete, production-ready full-stack application built for discovering and bookmarking movies and TV series. This application features a modern architecture powered by **Nuxt 4**, **Vue 3**, **Prisma ORM**, and **PostgreSQL**.

---

## 🚀 Tech Stack

- **Frontend Framework:** [Nuxt 4](https://nuxt.com/) (Composition API, `<script setup>`, TypeScript, Auto-imports)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) & Native CSS Custom Properties for flawless global theming
- **Database ORM:** [Prisma ORM](https://www.prisma.io/) (Strictly typed schemas & seamless migrations)
- **Database:** [PostgreSQL](https://www.postgresql.org/)
- **Authentication:** Custom Cookie-based JWT Session Management with `bcryptjs`
- **Carousel Component:** [Swiper 11](https://swiperjs.com/) (Web Components / Element implementation)
- **Code Quality:** ESLint (Flat Config), Prettier, Husky Pre-commit hooks, and Strict TypeScript.

---

## ✨ Features

- **Authentication System:**
  - Secure Login & Registration flows with robust error handling.
  - State management handled globally via the `useAuth` client composable.
  - Stateless server sessions powered by JWTs stored in HttpOnly cookies.
- **Dynamic Homepage:**
  - Infinitely scrolling Trending carousel using Swiper Element Web Components.
  - Highly responsive "Recommended for you" grid layouts.
- **Media Browsing & Search:**
  - Dedicated pages for filtering exclusively by **Movies** or **TV Series**.
  - Real-time client-side searching utilizing debounced API endpoints.
- **Optimistic Bookmarking:**
  - Users can save and manage their favorite shows.
  - Interactions trigger **Instant Optimistic UI Updates** using Vue 4 `shallowRef` reactivity re-assignments, syncing with the database in the background and gracefully rolling back on failure.
  - A dedicated `/bookmarked` page categorizes saved media, featuring custom zero-state messages.
- **Responsive Layout:**
  - Adaptable navigation: Displays a floating sidebar on desktop, which cleanly collapses into a top navigation bar on tablet and mobile devices.

---

## 📁 Project Structure

```text
entertainment_fullstack_app/
├── app/                        # Frontend application code
│   ├── assets/                 # Global CSS and custom property definitions
│   ├── components/             # Reusable UI components (MediaCard, SearchBar, NavBar, TrendingCarousel)
│   ├── composables/            # Shared business logic and state (useAuth, useBookmarks)
│   ├── layouts/                # Global wrapper layout (default.vue)
│   ├── pages/                  # Nuxt 4 routing pages (index, login, movies, etc.)
│   └── plugins/                # Client-side initializers (Swiper Web Component registration)
├── server/                     # Backend API code (Nitro BFF server)
│   ├── api/                    # API endpoints for auth, media querying, and bookmark toggling
│   └── utils/                  # Server-side JWT and Prisma Client singletons
├── prisma/                     # Database schemas and seeder
│   ├── schema.prisma           # Relational schema (User, Media, Bookmark definitions)
│   └── seed.ts                 # Database seeding script
├── public/                     # Static assets (images, scalable SVGs, icons)
├── tailwind.config.ts          # Tailwind theme mapping for CSS custom properties
└── eslint.config.mjs           # Nuxt 4 Flat ESLint configuration
```

---

## 🛠️ Local Development Setup

To run this project locally, ensure you have **Node.js (v20+)** and **npm** installed, alongside a running instance of **PostgreSQL**.

### 1. Clone the Repository

```bash
git clone <repository-url>
cd entertainment_fullstack_app
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Setup Environment Variables

Copy the provided `.env.example` file to create your local `.env` configuration:

```bash
cp .env.example .env
```

### 4. Spin up the Database (Docker)

Start the local PostgreSQL database container using Docker Compose:

```bash
docker compose up -d
```

This starts a pre-configured PostgreSQL 15 database instance on port `54320` with the correct credentials out-of-the-box (`username`/`password`).

### 5. Initialize the Database Schema

Run the Prisma migrations to create the tables in your PostgreSQL database:

```bash
npx prisma migrate dev
```

### 6. Seed the Database

Populate the database with the initial catalog of movies and TV series:

```bash
npm run prisma:seed
```

### 7. Run the Development Server

Launch the Nuxt 4 development environment:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to experience the application.

---

## 🔒 Code Quality & Linting

This project strictly enforces code styling using ESLint and Prettier.

To manually format and lint the codebase:

```bash
npm run format
npm run lint
```

_Note: A Husky pre-commit hook automatically runs these commands before any commit is processed to ensure repository health._
