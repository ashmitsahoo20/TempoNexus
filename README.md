# TempoNexus 🌿

TempoNexus is a minimalist, privacy-first productivity workspace and browser companion. It is crafted to quiet the internet, block distracting websites, and create a calm space for deep work.

The project includes a **Chrome extension frontend** and an **Express backend API**. The landing-page source is not part of this checkout.

---

## 📂 Project Structure

The codebase is organized into three main components:

### 1. 🌐 Landing Page (`LandingPage/`)
A premium marketing and product information site built for speed, performance, and SEO.
```text
LandingPage/
├── public/                 # Favicons, sitemap, robots.txt, and OG images
├── src/
│   ├── components/         # Premium modular UI components (Hero, Navbar, Insights, etc.)
│   ├── lib/                # Helpers and Chrome web store utility functions
│   ├── App.tsx             # Main layout entry with routing, section wrapper, and Vercel analytics
│   └── main.tsx            # React application entrypoint
├── tailwind.config.js      # Custom theme system (cream, forest, sage, and deep green colors)
└── index.html              # HTML shell containing full primary meta tags, OG, Twitter/X cards, and JSON-LD
```

### 2. 🔌 Browser Extension (`Frontend-extension/`)
The primary product frontend loaded directly into the browser to manage focus sessions.
```text
Frontend-extension/
├── public/                 # Extension manifest (v3), assets, and background entrypoints
├── src/
│   ├── app/                # Redux state store (focus, blocking, and UI slices)
│   ├── background/         # Service worker tracking timers and rule-blocking engines
│   ├── components/         # Reusable widgets (timers, progress displays)
│   ├── pages/              # Routing sub-dashboards (Analytics, Auth, Blocked, Focus)
│   └── main.jsx            # React rendering root
```

### 3. 🛡️ API Service (`backend/`)
A lightweight data layer backing session persistent analytics and authentication support.
```text
backend/
├── src/
│   ├── app.js              # Express settings configuration
│   ├── server.js           # Server startup script
│   ├── controllers/        # Request controllers and route handlers
│   ├── models/             # Database schemas (User, FocusSession, BlockLogs)
│   └── services/           # Internal core logic operations
```

---

## ✨ Features

- ⏱️ **Focus Rituals & Timers**: Choose Deep Focus (lockdown), Gentle Focus (mild breaks), or Study Mode (interval-based).
- 🚫 **Smart Blocklists**: Block standard social media, streaming, shopping, or custom domain lists automatically.
- 🎵 **Calm Soundscapes**: Select from mountain winds, forest rains, or cozy fire soundscapes inside the built-in ambient player.
- 📈 **Productive Insights**: View distractions avoided, session metrics, and growing forest gamification metrics.
- ⚡ **SEO & Core Web Vitals**: Designed for optimal search score, accessible elements, and `<noscript>` crawlers integration.

---

## 🛠️ Technical Stack

### Landing & Extension
- **Framework**: React 19 + TypeScript (Landing) / React 18 + JavaScript (Extension)
- **Bundler**: Vite 8
- **Styles**: Tailwind CSS (Custom Color Tokens) + Vanilla CSS
- **Animation**: Motion / Framer Motion
- **Icons**: Lucide React

### Backend Service
- **Platform**: Node.js + Express 5
- **Database**: MongoDB + Mongoose
- **CORS & Utilities**: Dotenv, Morgan logging, Nodemon runner

---

## 🚀 Getting Started

### 1. Setup & Requirements
Ensure you have [Node.js](https://nodejs.org) installed on your system.

Clone the repository:
```bash
git clone https://github.com/ashmit/TempoNexus-Extension.git
cd TempoNexus
```

### 2. Running Components Individually

#### **Run the Extension Frontend**
```bash
cd Frontend-extension
npm install
npm run dev
```
*To load the extension in Chrome:*
1. Open Chrome and go to `chrome://extensions/`.
2. Enable **Developer mode** (top right switch).
3. Click **Load unpacked** and select the `/dist` output folder after building.

#### **Run the Backend API**
Create a `.env` file inside `/backend`:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/temponexus
```
Run the service:
```bash
cd backend
npm install
npm run dev
```

---

## 🎨 Design Tokens

## Deployment checklist

The repository contains the Chrome extension and Express backend. Deploy `backend/` to Render with `npm ci` and `npm start`, configure MongoDB Atlas, JWT secrets, Resend, `CLIENT_URL`, and `EXTENSION_IDS` from `backend/.env.example`, then build `Frontend-extension/` with `VITE_BACKEND_URL` set to the Render API origin. The Atlas URI should authenticate with `authSource=admin` while storing application data in `temponexus`; the backend also enforces both settings. The build updates `dist/manifest.json` host permissions.

TempoNexus uses a calming, high-contrast nature-inspired design system with dedicated light and dark mode semantic tokens:

- **Primary Emerald** (`#0F766E` light / `#34D399` dark / `text-brand`): Core brand actions, active navigation, and focus highlights.
- **Vibrant Emerald** (`#059669` light / `#10B981` dark / `bg-brand-muted`): Progress bars, active tabs, and XP growth indicators.
- **Canvas & Surfaces** (`#F3F7F5` / `#FFFFFF` light, `#0B1110` / `#15201E` dark / `bg-app`, `bg-surface`): Crisp, distraction-free backgrounds with clear card separation.
- **Semantic Accents**: Sapphire (`#2563EB`), Indigo (`#4F46E5`), Teal (`#0D9488`), Amber (`#D97706`), and Crimson (`#DC2626`) for clear analytics, streaks, and blocking modes.

---

## 👤 Author

**Ashmit** — [ashmitsahu@gmail.com](mailto:ashmitsahu@gmail.com)
