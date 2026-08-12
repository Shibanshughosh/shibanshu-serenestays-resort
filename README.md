# 🌿 Shibanshu SereneStays — Eco-Luxury Resort & Spa Web Platform (React 18 + Vite)

[![React](https://img.shields.io/badge/React-18.3.1-blue?style=for-the-badge&logo=react)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-5.2.11-646CFF?style=for-the-badge&logo=vite)](https://vitejs.dev/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-11.2-0055FF?style=for-the-badge&logo=framer)](https://www.framer.com/motion/)

> **Shibanshu SereneStays** is a modern 4-page React 18 web application engineered for luxury eco-resorts, boutique hotels, and high-end rental properties. Designed to eliminate 15%–20% third-party OTA commission fees (Booking.com/Airbnb) by driving high-margin direct online room reservations.

---

## 🌟 Key Application Features

- **📄 4-Page Client Component Architecture**:
  1. `Home`: Hero banner with Framer Motion staggered animations, floating availability search bar, resort values, featured suites, and guest reviews.
  2. `Suites & Villas (/rooms)`: Dynamic category filter tabs (*Oceanfront*, *Canopy Treehouse*, *Royal Penthouse*, *Zen Garden*) and animated modal inspector.
  3. `Direct Booking Engine (/book)`: 3-step interactive booking wizard with live add-on price calculator (Spa rituals, private chef, catamaran cruise, helicopter transfer) and instant PDF receipt output.
  4. `Experiences (/experiences)`: Michelin-partner oceanfront dining, Aura thermal spa sanctuary, and bioluminescent eco-tours catalog.
- **🎨 Earthy Luxury Design System**: Custom CSS variables palette (Warm Silk Cream, Deep Forest Olive, Sand Gold, Muted Sage) with glassmorphism header navigation and smooth micro-animations.
- **📱 Responsive Layout**: Optimized across 375px mobile, 768px tablet, and 1440px desktop viewports.

---

## 📁 Project Structure

```
shibanshu-serenestays-resort/
├── 01_SERENESTAYS_PROPOSAL.md   # Module 1: Client Discovery Brief & $2,950 Proposal Engine
├── package.json                 # React 18, Vite, Framer Motion, Lucide React dependencies
├── vite.config.js               # Vite bundler configuration
├── index.html                   # Root HTML entry point
├── src/
│   ├── main.jsx                 # React 18 createRoot entry
│   ├── App.jsx                  # Master SPA router & global state manager
│   ├── index.css                # Earthy Eco-Luxury Design System & Utility Tokens
│   ├── data/
│   │   └── resortData.js        # Suites, add-ons, experiences & reviews store
│   └── components/              # Modular React UI Components
│       ├── Navbar.jsx
│       ├── Hero.jsx
│       ├── SuiteCard.jsx
│       ├── SuiteModal.jsx
│       ├── BookingWizard.jsx
│       ├── Experiences.jsx
│       └── Footer.jsx
└── README.md                    # Technical documentation & Vercel deployment guide
```

---

## 🚀 Local Execution & Development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Launch the Vite dev server:
   ```bash
   npm run dev
   ```
3. Open `http://localhost:3000` in your browser.

---

## ☁️ Vercel Deployment Guide

1. Push your repository to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit - SereneStays React 18 platform"
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```
2. Log in to [Vercel](https://vercel.com/) and click **"Add New Project"**.
3. Import your `serenestays-resort` GitHub repository.
4. Vercel will automatically detect **Vite**:
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. Click **Deploy**. Your app will be live on a global CDN with SSL in ~15 seconds!

---

## 💼 Client Value Proposition & ROI

| Business Metric | Impact |
| :--- | :--- |
| **Commission Savings** | Saves 15-20% per booking by driving direct hotel reservations |
| **Upsell Revenue** | Step 2 Add-On selector increases average order value (AOV) by ~$220 per guest |
| **Conversion Rate** | Floating availability bar + modal inspector reduces booking friction |
