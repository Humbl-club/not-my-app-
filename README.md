# UK ETA Gateway

**Government-grade Electronic Travel Authorization application system**

[![Status](https://img.shields.io/badge/status-production%20ready-brightgreen)]()
[![Version](https://img.shields.io/badge/version-1.0-blue)]()
[![License](https://img.shields.io/badge/license-proprietary-red)]()

---

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Set up environment
cp .env.example .env
# Edit .env with your Supabase credentials

# Start Supabase backend
npx supabase start

# Start development server
npm run dev
```

**Access:**
- Frontend: http://localhost:8080
- Supabase Studio: http://127.0.0.1:54323
- API: http://127.0.0.1:54321

---

## 📚 Documentation

### **→ [SYSTEM_DOCUMENTATION.md](SYSTEM_DOCUMENTATION.md)** ← **Main Documentation**

Complete system documentation covering:
- Architecture overview
- Technology stack
- Security implementation
- Database schema
- API reference
- Deployment guide
- Internationalization

### **→ [CLAUDE.md](CLAUDE.md)** ← **AI Development Guide**

Developer guidance for Claude Code (claude.ai/code):
- Development commands
- Code architecture patterns
- Key services explanation
- Common development patterns
- Critical file locations

### Archived Documentation

Historical and detailed documentation moved to [`docs/archive/`](docs/archive/):
- Phase implementation reports
- Production roadmaps
- Setup guides
- Feature specifications

---

## 🏗️ What's Built

### **Frontend**
- React 18.3 + TypeScript 5.8 + Vite 5.4
- Multi-language support (6 languages: en, fr, de, nl, no, sv)
- Enterprise security (XSS/SQL injection protection)
- Mobile-first responsive design
- Photo capture & validation

### **Backend**
- Supabase (PostgreSQL 15 + Auth + Storage)
- Row Level Security (RLS)
- 5 Edge Functions (APIs)
- Complete admin dashboard
- Payment processing ready (Stripe)

### **Security**
- ✅ Multi-layer input protection
- ✅ Real-time XSS/SQL blocking
- ✅ DOMPurify sanitization
- ✅ Encrypted session storage
- ✅ Audit logging
- ✅ WCAG 2.1 AA accessibility

---

## 🛠️ Tech Stack

**Frontend:** React + TypeScript + Vite + Tailwind CSS + shadcn/ui
**Backend:** Supabase (PostgreSQL + Auth + Storage + Edge Functions)
**Forms:** React Hook Form + Zod validation
**i18n:** i18next (6 languages)
**Security:** DOMPurify + Custom SecureFormInput
**Payment:** Stripe integration ready

---

## 📋 Key Commands

```bash
# Development
npm run dev              # Start dev server
npm run build           # Production build
npm run lint            # Run linter

# Database
npx supabase start      # Start local backend
npx supabase db push    # Push migrations
npx supabase status     # Check status

# Internationalization
npm run check:i18n      # Validate translations
```

---

## 🌍 Internationalization

**Supported Languages:**
- English (en)
- French (fr)
- German (de)
- Dutch (nl)
- Norwegian (no)
- Swedish (sv)

Translation files: `src/i18n/locales/`

---

## 🔒 Security Features

**Multi-Layer Defense:**
1. **Layer 1:** SecureFormInput (real-time blocking)
2. **Layer 2:** SecurityService (sanitization)
3. **Layer 3:** Database RLS (access control)

**Compliance:**
- XSS Protection
- SQL Injection Prevention
- CSRF Protection ready
- GDPR compliant
- WCAG 2.1 AA accessibility

---

## 📦 Project Structure

```
uk-eta-gateway/
├── src/
│   ├── components/     # React components
│   ├── pages/         # Route pages
│   ├── services/      # Business logic
│   ├── i18n/          # Translations
│   └── lib/           # Core utilities
├── supabase/
│   ├── migrations/    # Database schema
│   └── functions/     # Edge Functions
├── docs/
│   └── archive/       # Historical docs
├── SYSTEM_DOCUMENTATION.md  # Main docs
└── CLAUDE.md         # AI dev guide
```

---

## 🚀 Deployment

### Prerequisites
- Supabase cloud account
- Stripe account (for payments)
- Custom domain with SSL

### Steps
1. Create Supabase project
2. Set environment variables
3. Run `npm run build`
4. Deploy to Vercel/Netlify/Cloudflare
5. Push database: `npx supabase db push`

**Full deployment guide:** See [SYSTEM_DOCUMENTATION.md](SYSTEM_DOCUMENTATION.md#deployment-guide)

---

## 👥 Admin Dashboard

Access: `/admin`

**Features:**
- View all applications
- Download documents
- Export as ZIP
- Track payments
- Update status
- Search & filter

---

## 🧪 Testing

```bash
# Security tests
node test-security-actual.js

# Backend tests
node test-backend.js

# Create test data
node create-test-data.js
```

---

## 📊 Status

**Current State:**
- ✅ Frontend: Production ready
- ✅ Backend: Fully integrated (Supabase)
- ✅ Security: Multi-layer active
- ✅ i18n: 6 languages supported
- ✅ Admin: Complete dashboard
- ⏳ Payment: Stripe configured (needs keys)

---

## 🔗 Links

- **Documentation:** [SYSTEM_DOCUMENTATION.md](SYSTEM_DOCUMENTATION.md)
- **AI Dev Guide:** [CLAUDE.md](CLAUDE.md)
- **Supabase:** http://127.0.0.1:54323 (local)
- **API Docs:** See [SYSTEM_DOCUMENTATION.md](SYSTEM_DOCUMENTATION.md#api-reference)

---

## 📝 License

Proprietary - UK ETA Gateway

---

**Version:** 1.0
**Status:** Production Ready
**Last Updated:** October 1, 2025

*For complete documentation, see [SYSTEM_DOCUMENTATION.md](SYSTEM_DOCUMENTATION.md)*
