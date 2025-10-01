# Quick Start Guide - UK ETA Gateway

**Goal:** Get your application running with full database and security

---

## ⚡ 5-Minute Setup

### Step 1: Start Docker (Required for Supabase)

```bash
# Check if Docker is running
docker ps

# If not running, start Docker Desktop
# (macOS: Open Docker Desktop app from Applications)
```

### Step 2: Start Supabase

```bash
# Start local Supabase (PostgreSQL + Auth + Storage)
npx supabase start

# This will output:
# - API URL: http://127.0.0.1:54321
# - Studio URL: http://127.0.0.1:54323
# - anon key: eyJhbGc...
# - service_role key: eyJhbGc...
```

**First time?** This will download Supabase Docker images (~2-3 minutes)

### Step 3: Verify Database

```bash
# Check Supabase status
npx supabase status

# Should show:
# ✓ supabase/postgres running
# ✓ API running on http://127.0.0.1:54321
# ✓ Studio running on http://127.0.0.1:54323
```

### Step 4: Push Database Schema

```bash
# Apply all 8 migrations
npx supabase db push

# This creates:
# ✓ applications table
# ✓ applicants table
# ✓ documents table
# ✓ admin_users table
# ✓ RLS policies
# ✓ Security functions
```

### Step 5: Start Frontend

```bash
# Install dependencies (if not done)
npm install

# Start development server
npm run dev

# Opens at: http://localhost:8080
```

---

## 🔍 Verify Everything Works

### Test 1: Security
```bash
node utils/test-scripts/test-security-actual.js
```

**Expected:** All security tests pass ✅

### Test 2: Database
```bash
node utils/test-scripts/test-backend.js
```

**Expected:** Supabase connection successful ✅

### Test 3: Create Test Data
```bash
node utils/test-scripts/create-test-data.js
```

**Expected:** Sample applications created ✅

---

## 🎯 Access Points

**Frontend Application:**
http://localhost:8080

**Supabase Studio (Database UI):**
http://127.0.0.1:54323

**Admin Dashboard:**
http://localhost:8080/admin

**API Endpoints:**
http://127.0.0.1:54321

---

## 📊 View Your Database

1. Open Supabase Studio: http://127.0.0.1:54323
2. Click "Table Editor" in sidebar
3. View tables:
   - `applications` - All visa applications
   - `applicants` - Applicant details
   - `documents` - Uploaded photos/documents
   - `admin_users` - Admin accounts

---

## 🔐 Security Status

**✅ FULLY IMPLEMENTED:**
- Real-time XSS/SQL injection blocking
- Input sanitization (DOMPurify)
- Row Level Security (RLS)
- File validation with magic bytes
- EXIF data stripping
- Audit logging

**See full report:** [SECURITY_STATUS_REPORT.md](SECURITY_STATUS_REPORT.md)

---

## 🛠️ Common Issues

### Issue: Docker not running
```
Error: Cannot connect to Docker daemon
```

**Solution:**
1. Open Docker Desktop application
2. Wait for Docker to start
3. Run `docker ps` to verify
4. Try `npx supabase start` again

---

### Issue: Port already in use
```
Error: Port 54321 already in use
```

**Solution:**
```bash
# Stop Supabase
npx supabase stop

# Start again
npx supabase start
```

---

### Issue: Migrations not applied
```
Error: relation "applications" does not exist
```

**Solution:**
```bash
# Push migrations
npx supabase db push

# Or reset and reapply
npx supabase db reset
```

---

## 📚 Next Steps

### 1. Explore the Application
- ✅ Visit http://localhost:8080
- ✅ Start a test application
- ✅ Upload a photo
- ✅ Complete the form

### 2. Access Admin Dashboard
- ✅ Go to http://localhost:8080/admin
- ✅ View submitted applications
- ✅ Download documents
- ✅ Export as ZIP

### 3. Check Documentation
- **Complete docs:** [SYSTEM_DOCUMENTATION.md](SYSTEM_DOCUMENTATION.md)
- **Security details:** [SECURITY_STATUS_REPORT.md](SECURITY_STATUS_REPORT.md)
- **Test utilities:** [utils/README.md](utils/README.md)

---

## 🚀 Production Deployment

When ready for production:

1. **Create Supabase Cloud Project:**
   - Go to https://supabase.com
   - Create new project
   - Copy project URL and anon key

2. **Update Environment:**
   ```bash
   # Edit .env.production
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_ANON_KEY=your_production_key
   ```

3. **Push Database:**
   ```bash
   # Link to cloud project
   npx supabase link --project-ref your-project-ref

   # Push migrations
   npx supabase db push
   ```

4. **Deploy Frontend:**
   ```bash
   npm run build
   # Upload dist/ to Vercel/Netlify/Cloudflare
   ```

**Full deployment guide:** [SYSTEM_DOCUMENTATION.md - Deployment](SYSTEM_DOCUMENTATION.md#deployment-guide)

---

## 💡 Tips

**Fast Restart:**
```bash
# Stop everything
npx supabase stop

# Start fresh
npx supabase start
npm run dev
```

**Reset Database:**
```bash
# Wipe and recreate
npx supabase db reset

# Reapply migrations
npx supabase db push
```

**View Logs:**
```bash
# Database logs
npx supabase logs db

# API logs
npx supabase logs api
```

---

## ✅ Success Checklist

- [ ] Docker running
- [ ] Supabase started (`npx supabase start`)
- [ ] Migrations applied (`npx supabase db push`)
- [ ] Frontend running (`npm run dev`)
- [ ] Can access http://localhost:8080
- [ ] Can access Supabase Studio
- [ ] Security tests pass
- [ ] Test data created

---

**Ready to go!** 🚀

*For questions, see [SYSTEM_DOCUMENTATION.md](SYSTEM_DOCUMENTATION.md)*
