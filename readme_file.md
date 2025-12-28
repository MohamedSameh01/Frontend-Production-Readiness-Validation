# Frontend Production Readiness Validation

> **Sandbox Task** - Technical validation for production SaaS platform  
> **Focus**: Secure API integration, authentication flows, and production best practices

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation & Setup

```bash
# 1. Clone the repository
git clone <your-repo-url>
cd feelix-frontend-task

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env.local

# 4. Update .env.local with your API endpoint
# NEXT_PUBLIC_API_URL=http://localhost:3001
# NEXT_PUBLIC_ENV=development

# 5. Run development server
npm run dev

# 6. Open browser
# Navigate to http://localhost:3000
```

---

## 📋 Features Implemented

### ✅ 1. Environment Configuration
- `.env.example` template with required variables
- Environment-based API configuration
- Proper `.gitignore` for sensitive files

**Files**: `lib/api/config.ts`, `.env.example`

### ✅ 2. Dashboard with API Integration
- Dynamic filters (time, category, status)
- Query parameter integration
- KPI cards with real-time data
- Chart visualization using Recharts
- Loading, error, and empty states

**Route**: `/dashboard`  
**Files**: `app/dashboard/page.tsx`

### ✅ 3. Email/Phone Verification Flow
- Token extraction from URL query params
- Automatic verification on page load
- Success state with auto-redirect to login
- Error handling with resend option

**Route**: `/verify?token=xxx`  
**Files**: `app/verify/page.tsx`

### ✅ 4. Password Reset Flow

#### Forgot Password
- Email input with validation
- API integration for reset request
- Success message display

**Route**: `/forgot-password`  
**Files**: `app/forgot-password/page.tsx`

#### Reset Password Confirmation
- Token extraction from URL
- New password + confirm password fields
- Frontend password matching validation
- Auto-redirect to login on success

**Route**: `/reset-password?token=xxx`  
**Files**: `app/reset-password/page.tsx`

### ✅ 5. API Client Architecture
- Centralized API client with error handling
- Type-safe endpoint functions
- Query parameter sanitization
- Proper response parsing

**Files**: `lib/api/client.ts`, `lib/api/endpoints.ts`

---

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Icons**: Lucide React

---

## 📁 Project Structure

```
feelix-frontend-task/
├── app/
│   ├── dashboard/          # Analytics dashboard with filters
│   ├── verify/             # Email/phone verification
│   ├── forgot-password/    # Password reset request
│   ├── reset-password/     # Password reset confirmation
│   ├── login/              # Login page (for redirects)
│   └── page.tsx            # Home page with navigation
├── lib/
│   └── api/
│       ├── config.ts       # API configuration
│       ├── client.ts       # Centralized API client
│       └── endpoints.ts    # Type-safe API endpoints
├── .env.example            # Environment variables template
└── README.md               # This file
```

---

## 📝 Written Questions & Answers

### Q1: How do these flows behave differently in Development, Staging, and Production?

**Development Environment:**
- `NEXT_PUBLIC_ENV=development`
- API points to local backend: `http://localhost:3001`
- Detailed error messages shown in UI
- Console logs enabled for debugging
- Hot reloading for rapid iteration
- Mock data acceptable for testing

**Staging Environment:**
- `NEXT_PUBLIC_ENV=staging`
- API points to staging server: `https://staging-api.example.com`
- Error messages are user-friendly but still informative
- Limited logging, only warnings and errors
- Mirrors production setup for testing
- Real-like data for QA validation
- Performance monitoring enabled

**Production Environment:**
- `NEXT_PUBLIC_ENV=production`
- API points to production server: `https://api.example.com`
- Generic error messages to avoid leaking sensitive info
- Minimal logging, only critical errors
- Performance optimized (minified, compressed)
- Analytics and error tracking (e.g., Sentry)
- Rate limiting and security hardening
- CDN for static assets

**Key Differences:**
- API endpoints change per environment
- Error verbosity decreases from dev → prod
- Security measures increase in production
- Monitoring/analytics only in staging/prod

---

### Q2: What frontend mistakes commonly break CI/CD pipelines?

**1. Environment Variable Issues:**
- Missing required env vars in CI configuration
- Hardcoded values instead of using environment variables
- Not prefixing with `NEXT_PUBLIC_` in Next.js

**2. Build Failures:**
- TypeScript errors not caught locally (strict mode off)
- ESLint errors blocking build process
- Import path errors (case sensitivity on Linux CI)
- Missing dependencies in `package.json`

**3. Test Failures:**
- Tests passing locally but failing in CI due to timezone differences
- Tests depending on specific file system structure
- Mock data hardcoded with localhost URLs
- Async tests without proper timeouts

**4. Package Management:**
- `package-lock.json` conflicts or not committed
- Using incompatible Node.js versions
- Dev dependencies used in production code
- Breaking changes in dependency updates

**5. Code Quality Issues:**
- Unused imports/variables failing linting
- Console logs left in production code
- Large bundle sizes exceeding limits
- Unformatted code failing Prettier checks

**6. Build Artifacts:**
- Committing `.next/` or `node_modules/` folders
- Not clearing cache between builds
- Outdated build configurations

**Prevention:**
- Use strict TypeScript and ESLint locally
- Run `npm run build` before committing
- Keep dependencies updated and locked
- Test in Docker containers matching CI environment

---

### Q3: How do you protect frontend code from backend API changes?

**1. API Client Abstraction Layer:**
```typescript
// lib/api/client.ts - Single source of truth
// All API calls go through centralized client
// Changes to API structure only need updates here
```

**2. TypeScript Interfaces:**
```typescript
// Define expected response types
interface AnalyticsData {
  metrics: { totalRevenue: number };
  chartData: Array<{ date: string; value: number }>;
}
// Catches type mismatches at compile time
```

**3. Defensive Programming:**
- Validate responses before using data
- Use optional chaining: `data?.metrics?.totalRevenue`
- Provide fallback values: `data.metrics?.totalRevenue || 0`
- Check for null/undefined before rendering

**4. Error Boundaries:**
- Catch runtime errors from malformed API responses
- Prevent entire app from crashing
- Show user-friendly error messages

**5. API Versioning:**
- Use versioned endpoints: `/api/v1/analytics`
- Frontend can support multiple versions during transition
- Gradual migration path for breaking changes

**6. Backend-for-Frontend (BFF) Pattern:**
- Create a Next.js API route layer
- Transform backend responses to frontend-friendly format
- Shield frontend from direct backend changes

**7. Contract Testing:**
- Define API contracts between frontend and backend
- Automated tests validate contract compliance
- Catch breaking changes before deployment

**8. Graceful Degradation:**
- App continues working even if some API fields are missing
- Show partial data instead of complete failure
- Example: Dashboard shows available metrics, hides missing ones

**Example Implementation:**
```typescript
// Defensive API response handling
const data = await analyticsApi.getAnalytics(filters);

// Validate before use
if (data?.metrics) {
  setMetrics(data.metrics);
} else {
  // Fallback to empty state
  setMetrics(null);
}
```

---

### Q4: How should tokens be handled safely in frontend authentication flows?

**1. Never Store Sensitive Tokens in Frontend Storage:**
- ❌ **Avoid**: `localStorage`, `sessionStorage` for JWT tokens
- ❌ **Reason**: Vulnerable to XSS attacks
- ✅ **Better**: Use HTTP-only cookies (managed by backend)

**2. Token Transmission:**
- Always use HTTPS in production
- Tokens extracted from URL params should be single-use
- Immediately clear token from URL after use
- Never log tokens to console in production

**3. Verification/Reset Tokens (URL-based):**
```typescript
// ✅ Good: Extract and use immediately
const token = searchParams.get('token');
await verifyToken(token);
router.replace('/success'); // Clear token from URL

// ❌ Bad: Keeping token in URL or storing it
localStorage.setItem('token', token); // DON'T DO THIS
```

**4. Access Tokens (API Authentication):**
- **Best Practice**: Store in HTTP-only cookies
  - Set by backend: `Set-Cookie: token=xyz; HttpOnly; Secure; SameSite=Strict`
  - Automatically sent with requests
  - JavaScript cannot access (prevents XSS)

**5. Token Expiration:**
- Tokens should have short lifetimes
- Implement refresh token rotation
- Clear expired tokens immediately
- Redirect to login on token expiration

**6. CSRF Protection:**
- Use CSRF tokens for state-changing operations
- Validate token origin on backend
- SameSite cookie attribute helps prevent CSRF

**7. Security Headers:**
```typescript
// Next.js config
headers: {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Content-Security-Policy': "default-src 'self'"
}
```

**8. What NOT to Do:**
```typescript
// ❌ NEVER do this:
localStorage.setItem('authToken', token);
const token = localStorage.getItem('authToken');
fetch('/api/data', {
  headers: { Authorization: `Bearer ${token}` }
});
```

**Implementation in This Project:**
- Verification tokens: Used once from URL, then cleared
- Password reset tokens: Single-use, validated on backend
- No token persistence in frontend storage
- Tokens only exist in memory during request lifecycle

**Production Enhancement Recommendations:**
- Implement token refresh mechanism
- Use HTTP-only cookies for session management
- Add rate limiting on auth endpoints
- Implement CAPTCHA for sensitive operations
- Add audit logging for security events

---

## 🔒 Security Considerations

### Environment Variables
- ✅ `NEXT_PUBLIC_API_URL` - Safe to expose (frontend needs it)
- ❌ API keys, secrets - NEVER use `NEXT_PUBLIC_` prefix
- ✅ `.env.local` excluded from Git

### Why `NEXT_PUBLIC_` Prefix?
Next.js bundles variables prefixed with `NEXT_PUBLIC_` into the client JavaScript bundle. This means they're visible in the browser. Only use this prefix for non-sensitive configuration like API endpoints.

**Never store in frontend env:**
- Database credentials
- API secret keys
- Encryption keys
- Third-party service secrets

---

## 🧪 Testing Flows

### Dashboard
1. Navigate to `/dashboard`
2. Change filters (time, category, status)
3. Verify API calls update with query parameters
4. Test error state (invalid API URL)
5. Test empty state

### Verification Flow
1. Visit `/verify?token=test-token-123`
2. Observe auto-verification attempt
3. See success/error message
4. Verify auto-redirect to login (on success)

### Password Reset Flow
1. Go to `/forgot-password`
2. Enter email and submit
3. See success message
4. Navigate to `/reset-password?token=reset-123`
5. Enter new password (must match)
6. Verify redirect to login on success

---

## 🚢 Deployment Considerations

### Build Command
```bash
npm run build
```

### Environment Variables (Production)
Set in your hosting platform (Vercel, Netlify, etc.):
```
NEXT_PUBLIC_API_URL=https://api.production.com
NEXT_PUBLIC_ENV=production
```

### Performance
- All components use proper loading states
- Images optimized with Next.js Image
- Code splitting via App Router
- TypeScript for type safety

---

## 📊 API Endpoints (Expected Backend)

### Analytics
```
GET /api/analytics?time=7d&category=sales&status=active
```

### Authentication
```
POST /auth/verify
Body: { token: string }

POST /auth/password-reset-request
Body: { email: string }

POST /auth/password-reset-confirm
Body: { token: string, password: string }
```

---

## 🔄 Git Workflow

### Branch Strategy
- `main` - Production-ready code
- `feature/production-safe-frontend` - Development branch

### Commit Convention
- `feat:` - New features
- `fix:` - Bug fixes
- `chore:` - Maintenance tasks
- `docs:` - Documentation updates

---

## 📦 Dependencies

### Core
- `next` - React framework
- `react` - UI library
- `typescript` - Type safety

### UI & Visualization
- `tailwindcss` - Styling
- `recharts` - Charts
- `lucide-react` - Icons

---

## ⚡ Performance Optimizations

- Client components only where needed (`'use client'`)
- Server components by default (faster initial load)
- Dynamic imports for heavy components
- Proper error boundaries to prevent cascading failures

---

## 🎯 Assumptions & Trade-offs

### Assumptions
1. Backend API follows RESTful conventions
2. Tokens are validated on backend (frontend trusts backend response)
3. No authentication required for viewing dashboard (demo purposes)
4. Single-use tokens for verification and password reset

### Trade-offs
1. **Simple UI over polished design** - Task requirements prioritize functionality
2. **No persistent authentication** - Would use HTTP-only cookies in production
3. **Mock login page** - Real auth would integrate with backend session
4. **Basic error messages** - Production would have more detailed error categorization

---

## 📞 Contact

For questions or clarifications, please reach out via email or create an issue in this repository.

---

## ✅ Deliverables Checklist

- [x] Feature branch: `feature/production-safe-frontend`
- [x] Pull Request with description
- [x] Environment configuration (.env.example)
- [x] Dashboard with API integration
- [x] Email/phone verification flow
- [x] Password reset flow (request + confirm)
- [x] Loading/error/empty states
- [x] Written answers to questions
- [x] Clean commit history
- [x] README documentation

---

**Built with attention to production readiness, security, and best practices.**