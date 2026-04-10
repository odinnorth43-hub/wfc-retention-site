# PRD — Customer Retention Marketing Platform Website

## Overview
High-converting SaaS-style landing page + signup flow for a customer retention system targeting local businesses (restaurants, salons, gyms, etc). The system uses QR codes → SMS capture → automated follow-up → Google review funneling.

## Tech Stack
- **Next.js 14** (App Router)
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **TypeScript**
- **No backend needed for MVP** — signup form posts to placeholder API route

## Color Psychology & Design System (Hormozi-Inspired Conversion)

### Primary Palette
- **Deep Navy** `#0F172A` — authority, trust, professionalism (backgrounds, headers)
- **Electric Blue** `#3B82F6` — trust, technology, reliability (accents, links)
- **Emerald Green** `#10B981` — growth, money, success (value props, success states)

### CTA Colors (HIGH CONTRAST — Hormozi rule: CTA must be the most visible element)
- **Primary CTA** `#F97316` (Orange) — urgency, action, warmth. Orange outperforms green/blue for signup CTAs in SaaS (tested by HubSpot, Unbounce)
- **CTA Hover** `#EA580C` (Darker orange)
- **Secondary CTA** `#3B82F6` (Blue) — for lower-priority actions

### Supporting
- **Light Gray** `#F8FAFC` — section backgrounds for rhythm
- **Slate** `#64748B` — body text
- **White** `#FFFFFF` — card backgrounds, clean space
- **Red** `#EF4444` — only for the review recovery section (1-3 stars)
- **Gold/Amber** `#F59E0B` — star ratings, social proof

### Typography
- **Headlines:** Inter or DM Sans — bold, tight tracking
- **Body:** Inter — clean, highly readable
- **Headline hierarchy:** H1 56-64px, H2 36-42px, H3 24-28px
- **Body:** 16-18px, line-height 1.6

### Design Rules
1. **Above the fold = headline + subhead + single CTA + visual** (nothing else)
2. **One CTA per section** — never compete with yourself
3. **Social proof near every CTA** (even a simple "Join X businesses" placeholder)
4. **White space is conversion space** — don't crowd
5. **Mobile-first** — 70%+ traffic will be mobile
6. **Section rhythm:** alternate white/light gray backgrounds
7. **Sticky header** with CTA button always visible

## Page Structure

### 1. Sticky Navigation
- Logo (left)
- Nav links: How It Works | Features | Pricing | Get Started
- CTA button in nav: "Get Started" (orange)
- Transparent → solid on scroll

### 2. Hero Section (Above the Fold)
**Headline:** "Turn Every Customer Into a Repeat Customer"
**Subheadline:** "The simple QR-based system that builds your customer database, sends automated follow-ups, and generates 5-star Google reviews — on autopilot."
**CTA:** "Get Started — It's Free to Set Up" (orange, large)
**Below CTA:** "✓ Guided onboarding included  ✓ No tech skills needed  ✓ Cancel anytime"
**Visual:** Right side — animated mockup showing:
1. Phone scanning QR code
2. Customer entering info
3. SMS arriving with promo
(Use CSS/Framer Motion animation, not a video)

### 3. Logo Bar / Social Proof
"Trusted by local businesses across Quebec"
Placeholder logos (gray, will be replaced)
Or: "Built for restaurants, salons, gyms, cafés, and retail shops"

### 4. Problem Section
**Headline:** "You're Losing Customers Every Day — Without Knowing It"
3 pain point cards:
- "67% of customers never return after their first visit"
- "You have no way to reach customers after they leave"
- "Your competitors are already building their lists"

### 5. How It Works (4-Step Visual)
**Headline:** "How It Works — 4 Simple Steps"
Horizontal (desktop) / vertical (mobile) step flow with icons:

**Step 1:** "Customer Scans Your QR Code"
→ At checkout, on tables, or at entrance

**Step 2:** "They Enter Their Info for a Deal"
→ Name + phone + consent. Takes 15 seconds.

**Step 3:** "They Get an Instant Promo"
→ Discount or freebie for their next visit

**Step 4:** "You Own the Relationship"
→ Follow up anytime with SMS promos, review requests, and more

### 6. What Happens After You Sign Up
**Headline:** "Getting Started Takes Less Than a Week"
Timeline/checklist visual:
1. ✅ Sign up (2 minutes)
2. ✅ Book your onboarding call
3. ✅ Watch the demo video
4. ✅ Complete guided setup on your call
5. ✅ Receive your QR stickers in the mail
6. ✅ Start capturing customers

### 7. Value Proposition Section
**Headline:** "Everything You Need to Keep Customers Coming Back"
4 benefit cards with icons:
- **Increase Repeat Visits** — Automated follow-ups bring customers back
- **Build Your Own Database** — You own every contact, forever
- **Send SMS Promos Anytime** — One click to reach your entire list
- **Get More 5-Star Reviews** — Automated review funnel after every visit

### 8. Review Automation Feature (Detailed)
**Headline:** "Turn Happy Customers Into 5-Star Reviews — Automatically"
Visual flow:
- Customer gets SMS after visit
- Rating prompt: How was your experience? ⭐⭐⭐⭐⭐
- **4-5 stars** → Redirected to Google Reviews page
- **1-3 stars** → Private feedback form (protects your rating)

### 9. CRM & Dashboard Preview
**Headline:** "Your Customer Dashboard — Simple & Powerful"
Mockup/screenshot placeholder of dashboard showing:
- Customer list with names, phones, visit count
- SMS campaign composer
- Promo code manager
- Basic analytics (customers captured, messages sent, reviews generated)

### 10. Additional Services (SECONDARY — not dominant)
**Headline:** "Need More? We've Got You Covered"
**Subhead:** "Marketing suite starting at $197/month"
4 simple cards, muted design (not competing with main CTA):
- Website Creation
- Google Review Management
- Voice AI Receptionist
- Smart Chat Widget
Small CTA: "Learn More" (blue, secondary style)

### 11. FAQ Section
6-8 common questions:
- "How does the QR code work?"
- "Do I need any technical skills?"
- "How long until I see results?"
- "What if a customer leaves a bad review?"
- "Can I send SMS whenever I want?"
- "Is there a contract?"
- "What does onboarding include?"
- "How do I get the QR stickers?"

### 12. Final CTA Section
**Headline:** "Start Building Your Customer Database Today"
**Subhead:** "Join local businesses already growing with automated retention"
**CTA:** "Get Started — Free Setup" (orange, full-width on mobile)
**Below:** "Questions? Book a call with our team"

### 13. Footer
- Logo
- Links: Privacy Policy | Terms | Contact
- "© 2026 [Brand Name]. All rights reserved."

## Signup Flow (Separate Pages)

### `/signup` — Registration Page
Clean, minimal form:
- Business Name
- Full Name
- Email
- Phone
- Password (with show/hide toggle)
- Checkbox: consent to terms
- CTA: "Create My Account" (orange)
- Below: "Already have an account? Log in"

After submit → redirect to `/onboarding`

### `/onboarding` — Calendar Booking
- Success message: "Account created! 🎉"
- "Book Your Onboarding Call"
- Embedded calendar placeholder (Calendly-style iframe area)
- "Can't find a time? Email us at [email]"
- After booking → redirect to `/confirmation`

### `/confirmation` — Success Page
- Checkmark animation
- "You're All Set!"
- Summary:
  - ✅ Account created
  - ✅ Onboarding booked for [date placeholder]
  - ✅ Demo video sent to your email
- "What's next?" timeline
- CTA: "Go to Dashboard" (placeholder link)

## Functional Requirements
- [ ] Mobile-first responsive design
- [ ] All pages load < 2 seconds
- [ ] Smooth scroll navigation from hero
- [ ] Animated step-by-step section
- [ ] Form validation on signup
- [ ] Page transitions between signup flow
- [ ] SEO meta tags on all pages
- [ ] Accessible (ARIA labels, keyboard nav, contrast ratios)

## File Structure
```
retention-site/
├── app/
│   ├── layout.tsx
│   ├── page.tsx (landing page)
│   ├── signup/
│   │   └── page.tsx
│   ├── onboarding/
│   │   └── page.tsx
│   ├── confirmation/
│   │   └── page.tsx
│   └── api/
│       └── signup/
│           └── route.ts (placeholder)
├── components/
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── SocialProof.tsx
│   ├── ProblemSection.tsx
│   ├── HowItWorks.tsx
│   ├── OnboardingTimeline.tsx
│   ├── ValueProps.tsx
│   ├── ReviewAutomation.tsx
│   ├── DashboardPreview.tsx
│   ├── AdditionalServices.tsx
│   ├── FAQ.tsx
│   ├── FinalCTA.tsx
│   ├── Footer.tsx
│   └── ui/ (shared button, card, input components)
├── public/
│   └── (icons, placeholder images)
├── tailwind.config.ts
├── package.json
└── tsconfig.json
```

## Conversion Psychology Notes (Hormozi Framework)
1. **Value Equation:** Dream outcome × Perceived likelihood / Time delay × Effort = Value
   - High dream outcome: "repeat customers on autopilot"
   - High likelihood: "guided onboarding, we set it up with you"
   - Low time delay: "start capturing customers this week"
   - Low effort: "QR code does the work, system is automated"

2. **Risk reversal:** Free setup, guided onboarding, cancel anytime

3. **Specificity sells:** Use numbers where possible ("67% never return", "15 seconds to sign up", "less than a week to launch")

4. **One core CTA** repeated throughout: "Get Started"

5. **Objection handling** embedded in copy (FAQ + reassurance lines under CTAs)
