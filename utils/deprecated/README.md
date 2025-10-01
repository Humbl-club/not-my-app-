# Deprecated Scripts

This directory contains old scripts that are no longer used in the current application but are kept for historical reference.

---

## backend-simple.js

**Status:** ⚠️ DEPRECATED - DO NOT USE

**Original Purpose:**
Simple Express.js backend for form submission handling.

**Features (Historical):**
- Express.js server
- Form submission endpoint
- Local photo storage
- Email notifications via nodemailer
- CORS support

**Why Deprecated:**
This was an early prototype backend before the application migrated to **Supabase**. The Supabase backend provides:
- ✅ Better scalability
- ✅ Built-in authentication
- ✅ Row Level Security (RLS)
- ✅ Real-time capabilities
- ✅ Cloud storage
- ✅ Edge Functions (serverless)
- ✅ No server management

**Current Replacement:**
- Backend: Supabase (PostgreSQL + Auth + Storage + Edge Functions)
- APIs: Supabase Edge Functions in `/supabase/functions/`
- Storage: Supabase Storage buckets
- Email: Edge Function `/supabase/functions/send-email/`

**Migration Notes:**
If you need reference to the old Express implementation:
- Form handling → `FormToSupabaseService.ts`
- Email notifications → `/supabase/functions/send-email/`
- File storage → Supabase Storage API
- Authentication → Supabase Auth

**Date Deprecated:** August 27, 2025
**Replaced By:** Supabase full-stack backend

---

*These scripts are archived for historical reference only. Do not use them in production or development.*

**For current backend documentation, see:**
- [/SYSTEM_DOCUMENTATION.md](../../SYSTEM_DOCUMENTATION.md)
- [/supabase/](../../supabase/)
