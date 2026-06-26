# TresPero

Modular React website built with **Vite + React + Tailwind CSS + React Router**.

## 🚀 Quick Start

```bash
npm install
npm run dev
```

Open http://localhost:5173

## 📁 Project Structure

```
src/
├── components/
│   ├── common/        # Reusable UI (PageHeader, Section, Container, LegalPage)
│   └── layout/        # Navbar, Footer
├── layouts/           # MainLayout, AuthLayout, DashboardLayout
├── pages/             # All 19 page components
├── routes/
│   └── paths.js       # Centralized route constants
├── App.jsx            # Route definitions
├── main.jsx           # Entry point
└── index.css          # Tailwind + global styles
```

## 📄 Pages (19)

| # | Page | Route |
|---|------|-------|
| 1 | Home | `/` |
| 2 | Features | `/features` |
| 3 | Pricing | `/pricing` |
| 4 | Download | `/download` |
| 5 | Blog | `/blog` |
| 6 | Knowledge Base | `/knowledge-base` |
| 7 | FAQ | `/faq` |
| 8 | Contact | `/contact` |
| 9 | About | `/about` |
| 10 | Changelog | `/changelog` |
| 11 | Affiliate Program | `/affiliate` |
| 12 | Login | `/login` |
| 13 | Register | `/register` |
| 14 | Dashboard | `/dashboard` |
| 15 | Privacy Policy | `/privacy-policy` |
| 16 | Terms of Service | `/terms-of-service` |
| 17 | Refund Policy | `/refund-policy` |
| 18 | Cookie Policy | `/cookie-policy` |
| 19 | Data Processing Agreement | `/data-processing-agreement` |

## 🧩 Layouts

- **MainLayout** — Navbar + Footer (used for public pages)
- **AuthLayout** — Centered card (Login, Register)
- **DashboardLayout** — Minimal shell (Dashboard)

## 🛠️ Stack

- React 18 + Vite
- Tailwind CSS (with custom `brand` color palette)
- React Router v6
- Lucide React (icons)
- Framer Motion (animations, ready to use)

## 📦 Build

```bash
npm run build
npm run preview
```
