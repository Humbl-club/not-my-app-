# Utility Scripts

This directory contains test, setup, and utility scripts for the UK ETA Gateway application.

---

## Directory Structure

```
utils/
├── test-scripts/       # Testing and validation scripts
├── setup-scripts/      # Database and storage setup
├── deprecated/         # Old/deprecated scripts
└── README.md          # This file
```

---

## Test Scripts (`test-scripts/`)

### **test-security-actual.js**
Tests the actual security implementation.

```bash
node utils/test-scripts/test-security-actual.js
```

**Tests:**
- ✅ XSS protection in form inputs
- ✅ FormToSupabaseService sanitization
- ✅ DOMPurify effectiveness
- ✅ SQL injection pattern detection
- ✅ Email validation
- ✅ Passport number validation

**Dependencies:** `dompurify`, `jsdom`

---

### **test-backend.js**
Tests Supabase backend connectivity and Edge Functions.

```bash
node utils/test-scripts/test-backend.js
```

**Tests:**
- ✅ Supabase connection
- ✅ Database operations
- ✅ Edge Functions availability
- ✅ Authentication

**Requirements:** Supabase running (`npx supabase start`)

---

### **test-form-integration.js**
Tests the complete form-to-database integration flow.

```bash
node utils/test-scripts/test-form-integration.js
```

**Tests:**
- ✅ FormToSupabaseService
- ✅ Data sanitization
- ✅ Database insertion
- ✅ Complete application flow

**Requirements:** `.env` with Supabase credentials

---

### **test-supabase-connection.js**
Simple Supabase connection test.

```bash
node utils/test-scripts/test-supabase-connection.js
```

**Tests:**
- ✅ Basic connectivity
- ✅ Authentication
- ✅ Database access

---

### **test-supabase-live.js**
Comprehensive Supabase testing (similar to test-backend.js).

```bash
node utils/test-scripts/test-supabase-live.js
```

**Note:** This is similar to `test-backend.js`. Consider using `test-backend.js` for most cases.

---

### **create-test-data.js**
Creates sample test data in the database.

```bash
node utils/test-scripts/create-test-data.js
```

**Creates:**
- ✅ Test applications (various statuses)
- ✅ Test applicants
- ✅ Test documents
- ✅ Admin dashboard test data

**Use Cases:**
- Development testing
- Admin dashboard preview
- Demo data generation

**Requirements:** Supabase running with schema applied

---

## Setup Scripts (`setup-scripts/`)

### **create-buckets.js**
Creates Supabase storage buckets for documents.

```bash
node utils/setup-scripts/create-buckets.js
```

**Creates:**
- `documents` bucket
- `photos` bucket
- `passports` bucket

**Requirements:** Supabase running with admin access

---

### **setup-storage-buckets.js**
Similar to create-buckets.js but with different configuration.

```bash
node utils/setup-scripts/setup-storage-buckets.js
```

**Note:** This is redundant with `create-buckets.js`. Use `create-buckets.js` instead.

---

### **create-sample-data.js**
Creates sample data with hardcoded Supabase URL (local only).

```bash
node utils/setup-scripts/create-sample-data.js
```

**Note:** Similar to `create-test-data.js` but uses hardcoded local URL. Use `create-test-data.js` instead (reads from .env).

---

### **create-sample-documents.js**
Generates sample document records.

```bash
node utils/setup-scripts/create-sample-documents.js
```

**Creates:**
- Sample document metadata
- Test photo records
- Document verification statuses

---

## Deprecated Scripts (`deprecated/`)

### **backend-simple.js**
OLD Express.js backend implementation.

**Status:** ⚠️ DEPRECATED
**Reason:** Replaced by Supabase Edge Functions
**Do Not Use:** This is archived for historical reference only

This was an early Express-based backend before migrating to Supabase.

---

## Recommended Scripts

**For Development:**
```bash
# Test security implementation
node utils/test-scripts/test-security-actual.js

# Test backend connectivity
node utils/test-scripts/test-backend.js

# Create test data for development
node utils/test-scripts/create-test-data.js
```

**For Setup:**
```bash
# Set up storage buckets (one time)
node utils/setup-scripts/create-buckets.js
```

---

## Script Dependencies

Most scripts require:
- Node.js 18+
- `.env` file configured
- Supabase running locally or cloud credentials

**Install dependencies:**
```bash
npm install
```

**Common environment variables:**
```bash
VITE_SUPABASE_URL=http://127.0.0.1:54321
VITE_SUPABASE_ANON_KEY=your_key_here
```

---

## Redundant Scripts (Consider Removing)

These scripts have better alternatives:

| Redundant | Better Alternative | Reason |
|-----------|-------------------|---------|
| `test-supabase-live.js` | `test-backend.js` | Similar functionality, test-backend is cleaner |
| `create-sample-data.js` | `create-test-data.js` | Hardcoded URL vs .env configuration |
| `setup-storage-buckets.js` | `create-buckets.js` | Duplicate functionality |

---

## Adding New Scripts

When adding new utility scripts:

1. **Place in appropriate directory:**
   - Tests → `test-scripts/`
   - Setup → `setup-scripts/`
   - Old code → `deprecated/`

2. **Add documentation:**
   - Purpose
   - Usage command
   - Requirements
   - Example output

3. **Update this README**

4. **Consider package.json scripts:**
   ```json
   {
     "scripts": {
       "test:security": "node utils/test-scripts/test-security-actual.js",
       "test:backend": "node utils/test-scripts/test-backend.js"
     }
   }
   ```

---

## Running All Tests

```bash
# Security tests
node utils/test-scripts/test-security-actual.js

# Backend connectivity
node utils/test-scripts/test-backend.js

# Form integration
node utils/test-scripts/test-form-integration.js
```

---

**Last Updated:** October 1, 2025
**Status:** Organized and documented
**Maintained:** Yes

*For main application documentation, see [/SYSTEM_DOCUMENTATION.md](../SYSTEM_DOCUMENTATION.md)*
