# VAJRA AI — AI-Powered Customer Review & Reputation Platform

[![React](https://img.shields.io/badge/React-19.3.1-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-7.0.2-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8.3.5-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.17-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Tests](https://img.shields.io/badge/Tests-76%20Passing-16865B)](https://vitest.dev/)

> **Great Service Deserves Great Reviews. Let AI Make It Easier.**  
> VAJRA AI automates customer review collection right at the point of experience. Smart QR codes, AI-assisted review drafting, and 1-tap Google redirection make leaving feedback effortless for customers while protecting your business reputation.

---

## 📌 Project Overview

**VAJRA AI** is a modern, enterprise-grade web application and SaaS platform designed to bridge the gap between satisfied patrons and authentic 5-star Google reviews. By combining high-impact physical QR touchpoints with privacy-first AI review drafting and private dispute recovery, VAJRA AI transforms reputation management into a seamless, automated process.

- **Repository Link:** [https://github.com/vidhi2626/vajra_ai](https://github.com/vidhi2626/vajra_ai)
- **Author:** Vidhi Ranpura ([@vidhi2626](https://github.com/vidhi2626))

---

## ✨ Key Features

- **⚡ Smart QR Code Touchpoints:** Frictionless point-of-experience QR scanning requiring zero app downloads or account logins.
- **🤖 AI-Assisted Review Drafting:** Intelligent prompt assistance helping customers draft thoughtful, authentic reviews in seconds.
- **🚀 1-Tap Google Redirection:** High-rating sentiment flows directly into verified Google Maps review submissions.
- **🛡️ Private Feedback Shield:** Constructive or dissatisfied feedback is routed privately to management for immediate resolution before public posting.
- **💳 Transparent Pricing & Billing:** Flexible Monthly and Half-Yearly billing options with dynamic calculation and feature comparison.
- **📱 Responsive Smartphone Simulator:** Interactive interactive smartphone walkthrough demonstrating the 3-step customer experience.
- **📬 Secure Contact & SMTP Integration:** Server-side contact inquiry processing powered by Nodemailer with complete STARTTLS encryption.
- **🌐 11 Independent Routes + 404:** Complete routing architecture with SEO metadata, Open Graph cards, and zero layout drift across all viewports (320px to 1920px).

---

## 🛠️ Technologies Used

### Frontend Architecture
- **Framework:** [React 19](https://react.dev/)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Bundler & Dev Server:** [Vite 8](https://vitejs.dev/)
- **Routing:** [React Router DOM v7](https://reactrouter.com/)
- **Styling:** [Tailwind CSS 3.4](https://tailwindcss.com/) with custom design system variables
- **Icons:** [Lucide React](https://lucide.dev/)

### Quality Assurance & Tooling
- **Testing Suite:** [Vitest 5](https://vitest.dev/) + [React Testing Library](https://testing-library.com/) + [jsdom](https://github.com/jsdom/jsdom) (76 automated unit & integration tests)
- **Linter:** [Oxlint](https://oxc-project.github.io/)
- **CSS Processing:** PostCSS + Autoprefixer

### Backend & Integrations
- **Runtime:** Node.js
- **Email Delivery:** Nodemailer with Gmail SMTP STARTTLS integration

---

## 📂 Project Structure

```
vajra_ai/
├── public/                     # Static public assets, favicon, robots.txt, sitemap.xml
│   └── assets/images/          # Demo posters and SVGs
├── server/                     # Backend contact submission handler & SMTP integration
│   ├── contactHandler.js       # Nodemailer contact dispatch handler
│   └── index.js                # API server entry point
├── src/
│   ├── components/
│   │   ├── common/             # Reusable UI primitives (Button, Card, Heading, PageContainer, SEO)
│   │   ├── home/               # Homepage hero, previews, feature grids, modal player
│   │   └── layout/             # Navbar, Footer, MainLayout shell, ScrollToTop
│   ├── pages/                  # 11 distinct route pages + 404 Not Found
│   │   ├── Home.tsx
│   │   ├── HowItWorks.tsx
│   │   ├── WhyChooseUs.tsx
│   │   ├── Pricing.tsx
│   │   ├── Customization.tsx
│   │   ├── AboutUs.tsx
│   │   ├── ContactUs.tsx
│   │   ├── FAQ.tsx
│   │   ├── TermsAndConditions.tsx
│   │   ├── PrivacyPolicy.tsx
│   │   ├── RefundPolicy.tsx
│   │   └── NotFound.tsx
│   ├── routes/                 # Declarative route configuration
│   ├── styles/                 # Tailwind CSS directives & custom utility classes
│   └── test/                   # Comprehensive Vitest test suites (76 tests)
├── .env.example                # Template for environment configuration
├── .gitignore                  # Git ignore rules for node_modules, build outputs, and secrets
├── index.html                  # HTML entry point with metadata
├── package.json                # Project dependencies and script definitions
├── tailwind.config.js          # Brand theme colors, shadows, and responsive tokens
├── tsconfig.json               # TypeScript configuration
└── vite.config.ts              # Vite plugins and development server setup
```

---

## 🚀 Getting Started Locally

### Prerequisites

Ensure you have the following installed on your machine:
- **Node.js** (v18.0.0 or later)
- **pnpm** (recommended) or **npm** / **yarn**

### 1. Clone the Repository

```bash
git clone https://github.com/vidhi2626/vajra_ai.git
cd vajra_ai
```

### 2. Install Dependencies

```bash
pnpm install
# or
npm install
```

### 3. Configure Environment Variables (Optional)

Copy the sample environment file to configure SMTP email delivery for the contact form:

```bash
cp .env.example .env
```

Edit `.env` with your SMTP credentials if you wish to test live email delivery:
```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_16_digit_app_password
CONTACT_RECIPIENT_EMAIL=your_email@gmail.com
```

### 4. Run the Development Server

```bash
pnpm dev
# or
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser to view the application with Hot Module Replacement (HMR).

---

## 🧪 Available Scripts

| Command | Description |
| :--- | :--- |
| `pnpm dev` | Starts the Vite development server with instant HMR |
| `pnpm build` | Type-checks (`tsc -b`) and bundles production assets into `dist/` |
| `pnpm test` | Runs the full Vitest suite (76 automated unit & integration tests) |
| `pnpm lint` | Runs the Oxlint static code analyzer |
| `pnpm preview` | Serves the production build locally for verification |

---

## 📸 UI & Screenshots

| Section | Preview Description |
| :--- | :--- |
| **Hero Section** | Clean, high-impact headline with CTA buttons and subtle emerald ambient background |
| **Smartphone Simulator** | Realistic mobile viewport demonstrating the 3-step scan-to-review journey |
| **Interactive Pricing** | Monthly and Half-Yearly toggle cards with 3D embossed hover effects |
| **Why Choose Us** | Modern value proposition cards highlighting reputation growth metrics |
| **Contact Form** | Responsive inquiry form with real-time field validation and email dispatch |

---

## 👤 Author

**Vidhi Ranpura**
- GitHub: [@vidhi2626](https://github.com/vidhi2626)
- Profile: [https://github.com/vidhi2626](https://github.com/vidhi2626)

---

## 📄 License

This project is licensed under the [MIT License](LICENSE) — see the LICENSE file for details.
