# SurveyLand

A full-featured, bilingual survey management platform built with Next.js and TypeScript — enabling users to create, publish, and analyze surveys through a polished, accessible, dark/light, RTL/LTR-ready interface.

**Live demo:** [surveyland-team1-round5.vercel.app](https://surveyland-team1-round5.vercel.app)

![Next.js](https://img.shields.io/badge/Next.js-black?style=flat&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat&logo=tailwindcss&logoColor=white)
![React Query](https://img.shields.io/badge/React_Query-FF4154?style=flat&logo=reactquery&logoColor=white)

---

## Table of Contents

- [Overview](#overview)
- [Testing the Admin Dashboard](#testing-the-admin-dashboard)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Folder Structure](#folder-structure)
- [Getting Started](#getting-started)
- [User Roles](#user-roles)
- [Survey Lifecycle](#survey-lifecycle)
- [Contributing](#contributing)
- [License](#license)

---

## Overview

SurveyLand is a bilingual (Arabic/English, RTL/LTR) survey management platform that lets users build surveys from scratch, manage question banks, publish shareable links, and track responses — all through a role-aware dashboard.

The platform supports **two distinct roles — User and Admin** — each with its own dashboard and permission set. Regular users manage their own surveys, questions, and responses, while admins have elevated, platform-wide permissions (user management, role assignment, and activity monitoring) that regular users don't have access to.

This project was built by a team of five as a capstone-style engineering exercise, using a feature-based modular architecture (Atomic Design for components, domain-driven modules for business logic) with a strong emphasis on internationalization, accessibility, and code review practices. See the [Contributors](https://github.com/AfaaqWare/Surveyland-Team1-Round5/graphs/contributors) for everyone who worked on this.

## Testing the Admin Dashboard

To explore the admin experience without creating your own account, use the seeded admin credentials on the **Sign In** page:

```
Email:    admin@survey.com
Password: admin12345
```

Signing in with this account gives access to the admin dashboard — user management, role assignment, and platform-wide activity monitoring — in addition to everything available to a regular user.

## Features

### Authentication
- Login & registration with email verification (OTP)
- Forgot password / reset password flow
- JWT-based authentication

### Survey Management
- Create, update, and delete surveys
- Publish surveys and generate shareable links
- Manage survey status (Draft → Published → Closed)

### Question Management
- Add, edit, and delete questions
- Support for multiple question types (multiple choice, text area)

### Response Management
- Submit survey responses
- View and track survey responses per survey
- Response pagination, sorting, and search

### User Profile
- Update profile information
- Change password
- Upload profile image

### User Experience
- Multi-language support (i18n) — full Arabic (RTL) and English (LTR) localization
- Fully responsive design across mobile, tablet, and desktop
- Dark / light theme, persisted across sessions
- Form validation with clear inline feedback
- Loading, error, empty, and not-found states throughout

## Tech Stack

| Category | Technologies |
|---|---|
| Framework | Next.js (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS, class-variance-authority, clsx, tailwind-merge |
| Animations | GSAP |
| Data & State | React Query, Axios, Zustand |
| Forms & Validation | React Hook Form, Zod |
| Icons | Lucide React, Iconify, Tabler Icons |
| Internationalization | next-intl, i18n language detection |
| Auth | Custom JWT-based auth API |
| Utilities | js-cookie |

## Architecture

- **Feature-based modular structure** — each domain (`auth`, `dashboard`, landing) owns its API layer, components, hooks, and types
- **Atomic Design** for shared UI (`atoms` → `molecules` → `organisms` → `templates`)
- **React Query** for all server-state data fetching, caching, and mutation handling
- **Centralized Axios API layer** with a single `ApiClient` wrapper and token service for auth
- **next-intl** for scoped, per-namespace translations across every page and locale

## Folder Structure

```
src/
├─ assets/                    # Static assets — images, Lottie animations, icons (centralized exports)
├─ animations/                # Reusable GSAP animation presets
├─ app/
│  └─ [locale]/               # Locale-scoped routing: (auth), (client), (guest), (protected)
├─ config/                    # Environment & API configuration
├─ core/
│  ├─ ui-state/               # Empty, Error, Loading, Network, NotFound states
│  └─ seo/                    # SEO config and hooks
├─ guard/                     # Route protection (AuthInitializer, ProtectedRoute)
├─ shared/
│  ├─ components/             # Atomic Design UI: atoms, molecules, organisms, templates
│  ├─ hooks/                  # Shared hooks (useApiQuery, useApiMutation, useAlerts, etc.)
│  ├─ types/                  # Global TypeScript types
│  └─ utils/                  # Constants, route definitions, shared utilities
├─ i18n/                      # next-intl configuration
├─ lib/                       # cn() utility (clsx + tailwind-merge)
├─ styles/                    # Design tokens synced from Figma
├─ modules/                   # Feature-based domains
│  ├─ auth/                   # api/, components/, hooks/, guards/, utils/, types/
│  └─ dashboard/               # Dashboard & survey management feature module
└─ services/                  # Axios config, API client, token service
```

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
git clone https://github.com/AfaaqWare/Surveyland-Team1-Round5
cd Surveyland-Team1-Round5
npm install
```

### Environment Setup

Copy `.env.example` to `.env` and configure the required variables (API base URL, auth config).

### Running Locally

```bash
# Development (hot reload)
npm run dev

# Production build
npm run build
npm start
```

The app will be available at `http://localhost:3000`.

## User Roles

SurveyLand has three roles with distinct permission levels — admins have elevated, platform-wide access that regular users do not.

**User**
- Create and manage surveys
- Manage questions
- Share survey links
- View survey responses
- Update personal profile

**Admin**
- Has all User permissions
- View all users
- Manage all survey responses (view, edit, and delete)

**Guest**
- Access public surveys via a shared survey link
- Submit survey responses without creating an account

## Survey Lifecycle

```
Draft → Published → Closed
```

- **Draft** — survey is being prepared and is not yet visible to respondents
- **Published** — survey is live and accepting responses
- **Closed** — survey no longer accepts responses

## License

This project is licensed under the ISC License.
