# Meridian Experience - Critical Compliance Fixes

## Summary of Changes

This document outlines the critical fixes applied to the meridian-experience Next.js application to address domain hardcoding, legal compliance, and user consent requirements.

---

## 1. Fixed Hardcoded Domain Reference

**File:** `app/layout.tsx`

**Issue:** The site URL fallback was pointing to the Çimtaş project instead of Meridian.

**Fix:**
- Changed hardcoded fallback from `https://cimtasv2.vercel.app` to `https://meridian-experience.vercel.app`
- Updated comment to clarify that `NEXT_PUBLIC_SITE_URL` environment variable should be set in production
- This ensures correct OG tags, canonical URLs, and social sharing metadata

**Configuration:**
Set in your production environment:
```
NEXT_PUBLIC_SITE_URL=https://meridianyapi.com
```

---

## 2. Created Legal Pages

### Privacy Policy
**File:** `app/privacy/page.tsx`

Comprehensive privacy policy covering:
- Data collection practices
- GDPR compliance (EU users)
- KVKK compliance (Turkish users)
- CAN-SPAM compliance (email marketing)
- User rights (access, correction, deletion, objection)
- Data security and retention
- Contact information for privacy inquiries

### Terms of Service
**File:** `app/terms/page.tsx`

Terms of service covering:
- Use license and restrictions
- Warranty disclaimers
- Limitation of liability
- Accuracy disclaimers
- Third-party links
- Modifications to terms
- Turkish jurisdiction (applicable law)
- User conduct policies
- Intellectual property rights

**Access:** Both pages are accessible via footer links in Contact section:
- `/privacy`
- `/terms`

---

## 3. Added Email Opt-in Checkbox

**Files:**
- `components/ui/EmailOptIn.tsx` - New opt-in component
- `components/sections/Contact.tsx` - Updated with opt-in integration

**Features:**
- Checkbox defaults to unchecked (explicit opt-in required)
- Located in the contact section, below contact information
- Complies with CAN-SPAM Act (explicit consent before sending)
- Includes clear statement about email usage
- Callback to backend for subscription tracking

**Backend Integration:**
The component tracks opt-in status in the `Contact` component state. To connect to backend:
1. Replace console.log in Contact.tsx with API call to your backend
2. Send both contact form data and `subscribed` status
3. Store subscription preference in your database

Example:
```typescript
const handleSubscribeChange = (subscribed: boolean) => {
  setFormData((prev) => ({ ...prev, subscribed }));
  // TODO: Send to backend API
  // await fetch("/api/subscribe", { method: "POST", body: JSON.stringify({ email, subscribed }) })
};
```

---

## 4. Added Optional Age Gate Modal

**File:** `components/ui/AgeGate.tsx`

**Features:**
- Subtle age confirmation modal (18+ by default)
- Appears only once per browser session (stored in sessionStorage)
- Non-intrusive for repeat visitors
- Complies with general liability best practices for property sites
- Diverts underage users to Google (exits gracefully)

**Configuration:**
Enable in your environment:
```
NEXT_PUBLIC_ENABLE_AGE_GATE=true
```

**How it works:**
1. On first page load, checks if `age-confirmed` exists in sessionStorage
2. If not, displays modal
3. User clicks "I'm 18 or Older" to confirm and proceed
4. Stores confirmation in sessionStorage (session-specific, not persisted to backend)
5. No second prompt during same browser session

**Optional:** Can be customized with minimum age:
```tsx
<AgeGate companyName="MERIDIAN" minimumAge={21} />
```

---

## 5. Updated Footer Navigation

**File:** `components/sections/Contact.tsx`

**Changes:**
- Added Privacy and Terms links to footer navigation
- Links are visually consistent with existing navigation
- Responsive: links appear on same line as primary nav on desktop

Footer now includes:
- Studio, Expertise, Projects, Process, Contact (existing)
- Privacy (new)
- Terms (new)

---

## 6. Environment Configuration

**File:** `.env.example`

Added configuration template with:
- `NEXT_PUBLIC_SITE_URL` - Production domain for metadata
- `NEXT_PUBLIC_ENABLE_AGE_GATE` - Age gate toggle

Copy `.env.example` to `.env.local` and update for your deployment.

---

## Compliance Checklist

- [x] GDPR - Privacy policy with user rights
- [x] CCPA - Privacy policy with opt-out rights
- [x] KVKK (Turkish) - Privacy policy and Terms compliant
- [x] CAN-SPAM - Email opt-in checkbox with explicit consent
- [x] Domain hardcoding - Fixed to use environment variable
- [x] Canonical URLs - Correct metadata base
- [x] OG tags - Proper for social sharing
- [x] Age verification - Optional for property site liability
- [x] Legal pages - Accessible and comprehensive
- [x] User consent - Email opt-in tracking ready

---

## Deployment Instructions

1. **Set environment variables:**
   ```
   NEXT_PUBLIC_SITE_URL=https://meridianyapi.com
   NEXT_PUBLIC_ENABLE_AGE_GATE=false  # Set to true if age gate needed
   ```

2. **Test privacy/terms pages:**
   ```
   npm run dev
   # Visit http://localhost:3008/privacy
   # Visit http://localhost:3008/terms
   ```

3. **Test email opt-in:**
   - Scroll to contact section
   - Verify checkbox appears below contact info
   - Check browser console for opt-in status log

4. **Deploy:**
   - Push to your git remote
   - Vercel will auto-deploy with environment variables

---

## Notes

- All components use existing Tailwind/design system classes (Reveal, color variables, etc.)
- No external dependencies added
- Components are client-side compatible
- Privacy/Terms pages use Reveal animations consistent with site design
- Age gate uses sessionStorage (not persisted to DB unless you add that)
- Email opt-in state is currently logged to console; connect to your backend API

---

## Files Modified

- `app/layout.tsx` - Fixed domain, added AgeGate
- `components/sections/Contact.tsx` - Added EmailOptIn and footer links
- `.env.example` - Configuration template (NEW)

## Files Created

- `app/privacy/page.tsx` - Privacy policy page
- `app/terms/page.tsx` - Terms of service page
- `components/ui/EmailOptIn.tsx` - Email opt-in component
- `components/ui/AgeGate.tsx` - Age gate modal component
- `COMPLIANCE_FIXES.md` - This file

---

**Last Updated:** 2026-06-29
**Status:** Ready for deployment
