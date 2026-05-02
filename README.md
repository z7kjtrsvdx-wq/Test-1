# ولفه | WOLFA — Premium Arabic Streaming Platform

**منصة البث الإماراتية الأولى** — A production-quality MVP for a culturally intelligent Arab streaming platform built with Next.js 14, TypeScript, Tailwind CSS, and full PWA support.

---

## 🏗 Project Structure

```
wolfa/
├── public/
│   ├── manifest.json          # PWA manifest
│   ├── sw.js                  # Service worker
│   └── icons/                 # App icons (192, 512, apple-touch, svg)
├── src/
│   ├── app/
│   │   ├── layout.tsx         # Root layout — PWA meta, nav, tab bar
│   │   ├── globals.css        # Design system CSS
│   │   ├── page.tsx           # Home screen (Phase 1)
│   │   ├── search/            # Smart search (Phase 2)
│   │   ├── watch/[id]/        # Video player (Phase 2)
│   │   ├── live/              # Live arena (Phase 2)
│   │   ├── feed/              # Short video feed (Phase 2)
│   │   └── kids/              # Kids safe mode (Phase 2)
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx         # Sticky top nav (glass morphism)
│   │   │   ├── ProfilePicker.tsx  # Profile switcher dropdown
│   │   │   └── MobileTabBar.tsx   # Bottom navigation (mobile/iPad)
│   │   ├── home/
│   │   │   ├── HeroBanner.tsx     # Cinematic auto-cycling hero
│   │   │   ├── ContentRow.tsx     # Swipeable horizontal carousel
│   │   │   ├── LiveBattleWidget.tsx # Live battle preview
│   │   │   ├── CreatorStrip.tsx   # Creator avatars strip
│   │   │   ├── CategoryPills.tsx  # Filter pills
│   │   │   └── NewsTicker.tsx     # Scrolling announcements
│   │   └── ui/
│   │       └── ContentCard.tsx    # Universal media card
│   ├── data/
│   │   └── content.ts         # Complete Arabic mock content library
│   ├── store/
│   │   └── useWolfaStore.ts   # Zustand global state
│   ├── types/
│   │   └── index.ts           # TypeScript domain types
│   └── lib/
│       └── utils.ts           # Shared helpers
├── tailwind.config.js         # Wolfa design tokens
├── next.config.js
└── package.json
```

---

## 🚀 Quick Start

### 1. Install & Run Locally

```bash
# Enter project
cd wolfa

# Install dependencies
npm install

# Start development server
npm run dev
```

Open **http://localhost:3000**

### 2. Type Check

```bash
npm run type-check
```

### 3. Production Build

```bash
npm run build
npm start
```

---

## 📤 Push to GitHub

```bash
cd wolfa

git init
git add .
git commit -m "feat: ولفه MVP Phase 1 — Home Screen"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/wolfa.git
git push -u origin main
```

---

## ☁️ Deploy to Vercel

### Option A — Vercel Dashboard (Recommended)

1. Go to **https://vercel.com/new**
2. Import `wolfa` from GitHub
3. Framework detected automatically: **Next.js**
4. Leave all defaults
5. Click **Deploy**

Your live URL: `https://wolfa.vercel.app`

### Option B — Vercel CLI

```bash
npm i -g vercel
vercel login
vercel --prod
```

### Auto-deploy on push

Every `git push` to `main` triggers a new Vercel deployment automatically.

---

## 📱 Install as PWA on iPhone/iPad

1. Open Safari → navigate to your Vercel URL
2. Tap **Share** → **Add to Home Screen**
3. Name: **ولفه** (pre-filled)
4. Tap **Add**
5. Opens full-screen with black status bar — feels like a native app

---

## 🎨 Design System — Desert Noir

### Colors

| Token         | Hex       | Purpose                  |
|---------------|-----------|--------------------------|
| `obsidian-950`| `#05080a` | Page background          |
| `obsidian-900`| `#080d10` | Nav background           |
| `obsidian-800`| `#0e1519` | Card surfaces            |
| `gold-400`    | `#d4a017` | Primary accent           |
| `jade-500`    | `#1aab6d` | Emirati green            |
| `pearl-100`   | `#f4f3f0` | Body text                |
| `crimson-500` | `#e03a3a` | LIVE / alerts            |

### Typography

| Font    | Use                    |
|---------|------------------------|
| Cairo   | Display / headings     |
| Tajawal | Body text / UI         |
| Inter   | Latin numbers / labels |

---

## 📋 Phase 1 — Home Screen (Completed ✅)

- [x] Hero banner — auto-cycling, 3 slides, mute/unmute, navigation dots
- [x] Continue Watching row
- [x] Live Battle widget (real-time style UI)
- [x] Trending Now with rank numbers
- [x] Creator strip (with live indicators + verified badges)
- [x] Emirati Stories row (wolfa originals badge)
- [x] Family Picks row
- [x] Kids Zone (green section, safe badge)
- [x] Self Development row
- [x] Sports & Discipline row
- [x] Category filter pills
- [x] News ticker
- [x] Sticky top navbar (glass morphism, scroll-aware)
- [x] Mobile bottom tab bar
- [x] Profile switcher (4 profiles: father, mother, youth, child)
- [x] Watchlist toggle
- [x] RTL layout throughout
- [x] PWA manifest + service worker
- [x] App icons (192, 512, apple-touch)
- [x] Responsive: mobile → iPad → desktop → TV-wide

## 🗺 Roadmap

### Phase 2 — Core Features
- [ ] Video player (`/watch/[id]`) — HLS, subtitles, speed, resume
- [ ] Short video feed (`/feed`) — vertical swipe, like/comment/share
- [ ] Smart search (`/search`) — Arabic instant search
- [ ] Kids Safe Mode (`/kids`) — PIN lock, age filter

### Phase 3 — Social & Live
- [ ] Live Streaming Arena (`/live/[id]`) — battle UI, gifts, leaderboard
- [ ] Creator profiles + follow system
- [ ] Comments & reactions
- [ ] Notifications

### Phase 4 — Platform
- [ ] Authentication (NextAuth.js)
- [ ] Real content API (Supabase or custom)
- [ ] Subscription & payments
- [ ] Android TV / Fire TV APK wrapper
- [ ] Analytics dashboard

---

## 🏆 Investor Demo Screens

These screens are ready for demo without any backend:

1. **/** — Full home screen with hero, all content rows, live battles
2. **/live** — Live arena (Phase 2 stub with realistic UI)
3. **/kids** — Kids safe mode with PIN protection
4. **/search** — Arabic smart search
5. **/profile** — Multi-profile system

---

صُنع بفخر في الإمارات 🇦🇪 | Made with pride in the UAE
