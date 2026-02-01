# Yimnak - منصة التدريب على اختبار القدرات

Complete exam preparation platform for Qudrat test with AI-powered features.

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Setup Environment Variables
Copy `.env.example` to `.env.local` and add your Supabase credentials:

```bash
cp .env.example .env.local
```

Edit `.env.local`:
```env
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

### 3. Run Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
yimnak-complete/
├── src/
│   ├── app/
│   │   ├── page.tsx          # Landing page
│   │   ├── layout.tsx        # Root layout
│   │   └── globals.css       # Global styles
│   ├── components/
│   │   └── landing/          # Landing page components
│   │       ├── Navbar.tsx
│   │       ├── HeroSection.tsx
│   │       └── Footer.tsx
│   └── lib/
│       └── supabase/         # Supabase client setup
├── public/                    # Static files
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.mjs
```

## 🛠️ Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Database:** Supabase (PostgreSQL)
- **Auth:** Supabase Auth
- **Icons:** React Icons

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 🎨 Features (Coming Soon)

- ✅ Landing Page
- ⏳ User Authentication (Login/Register)
- ⏳ Quick Practice Mode
- ⏳ Adaptive Practice Mode
- ⏳ Full Exam Mode
- ⏳ Tajmiat Practice Mode
- ⏳ Weakness Detection & Analytics
- ⏳ Admin Dashboard

## 📄 License

Private - All rights reserved © 2026 Yimnak
