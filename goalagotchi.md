GOALAGOTCHI – PRODUCT SPECIFICATION
===================================

1. Vision and Concept
---------------------

- Final product name: *Goalagotchi* (formerly working title "Säästölemmikki"; other ideas captured in Section 8).
- Web application that turns saving money into a pet-care game: every time the user saves, their virtual pet earns XP, levels up, and visually grows.
- First public release relies on manual savings entries; automatic bank feeds can be added later via PSD2 integrations.
- Goal is to build a daily savings habit by tying financial progress to instant, delightful feedback.

2. Target Audience and Use Cases
--------------------------------

- Young adults and families who want to build healthier saving habits but need motivation and guidance.
- **Consistent Saver**: already has a monthly savings target and wants a friendly tracker.
- **Motivation Seeker**: needs reminders, streak rewards, and visual confirmation that progress matters.
- **Collector**: engages mostly through cosmetic upgrades and wants to decorate the pet's environment.

3. Core Features
----------------

3.1 Authentication and Profile

- Email + password or Supabase Auth; Apple/Google SSO in later releases.
- Onboarding questions:
  - Current savings balance.
  - Desired monthly savings target.
  - Long-term goal amounts (6, 12, 24 months).
  - Saving style (cautious, steady, aggressive) → affects XP multipliers.
  - Notification preferences (reminders, weekly digest).
- Profile also stores pet name, selected theme, purchased cosmetics, and consent settings.

3.2 Savings Entries and XP Logic

- Users log entries manually: amount, date, description/source.
- Backend compares entries against monthly targets and provides instant feedback.
- XP rules:
  - Hitting the monthly target: +150 XP baseline.
  - Every euro above target: +1 XP.
  - Streak multiplier: 2 consecutive months = 1.1x, 3 months = 1.2x, etc.
  - Combo bonus: ≥3 entries per week grants +25 XP.
- Level curve is cumulative (e.g., Level 2 = 300 XP, Level 3 = 800 XP) with no max cap; pet evolves visually with each level.

3.3 Home Dashboard

- Displays current savings vs. long-term goal.
- Monthly goal progress bar and percentage.
- Current XP, level, and rendered pet state.
- Streak counter + next multiplier preview.
- Latest savings entries and motivational tips.

3.4 “Growth” Chart View

- Interactive line/area chart of savings per week/month/year.
- Optional secondary axis overlays XP progression for context.
- Filter controls (week, month, year) and annotations for milestones.

3.5 “Motivator” Projection View

- Projects balances for 6, 12, and 24 months using the selected monthly target.
- Scenario toggles: +10% / +20% monthly target to illustrate upside.
- Shows time remaining to long-term goals and suggests micro-challenges.

3.6 Marketplace and Monetisation

- In-game currency (“Leafs”) earned from saving and optionally via microtransactions.
- Purchasables:
  - New pet species and life stages.
  - Backgrounds / habitats (tropical, space, rooftop, etc.).
  - Interactive props (plants, furniture, mini-games).
  - Temporary XP boosts (limited so the savings-first principle stays intact).
- Future: peer marketplace, seasonal passes, collaboration drops.

3.7 Notifications and Community

- Email/push reminders like “3 days left to finish this month’s goal”.
- Monthly recap mail with achievements and insights.
- Later phase: leaderboards, friend lists, shareable pet snapshots.

4. Gamification Elements
------------------------

- Pet evolves visually at each level (size, accessories, animations).
- Streak bonuses and “Loyal Saver” badges.
- Daily/weekly quests (e.g., “Save €20 today to unlock a rare background”).
- Achievements (first €1,000 saved, 6-month streak, level milestones).
- Auto-generated social sharing assets highlighting the pet and savings stats.

5. Technical Architecture
-------------------------

5.1 Frontend

- Next.js 14 (App Router) + React 18 + TypeScript for SSR/SSG flexibility and colocated APIs.
- Styling: Tailwind CSS + Headless UI or Radix UI; optional shadcn/ui component kit.
- State/data: TanStack Query for server data, Zustand for lightweight local state.
- Charts: Recharts or Victory; potential Three.js/React Three Fiber extension for future 3D pets.
- Testing: Vitest + Testing Library for unit/integration, Playwright for E2E.

5.2 Backend

- Supabase (PostgreSQL + Auth + Edge Functions) provides:
  - Managed auth + session handling.
  - Row Level Security for per-user data isolation.
  - Edge Functions to encapsulate XP/streak calculations (triggered on `savings_entries`).
  - Supabase Storage for pet assets/cosmetics.
- Alternative stack if custom infra is preferred:
  - Node.js 20 + NestJS/Express + Prisma + PostgreSQL (Neon/Railway).
  - Auth0 or AWS Cognito for auth; Redis for streak caching.
  - GraphQL (Hasura) or REST via Next.js API routes.

5.3 Data Model and Integrations

Key entities:

- `users` (Supabase Auth) – id, email, password hash.
- `profiles` – default currency, saving style, notification preferences, onboarding answers.
- `savings_entries` – amount, date, note, source, status.
- `monthly_targets` – goal amount, month, completion status, XP earned.
- `pet_state` – current_level, current_xp, visual_stage, streak_count, last_reset.
- `inventory_items` – owned cosmetics/boosts.
- `store_items` – purchasable items (type, price, XP requirement).
- `notifications` – scheduled reminders/digests.

Integrations:

- Supabase Edge Functions execute XP formulas whenever `savings_entries` change.
- Email via Resend/Brevo webhooks for recaps.
- Analytics: PostHog or Vercel Analytics to monitor funnels.

5.4 Infrastructure and DevOps

- Deployment: Vercel (Next.js frontend + API) or Supabase Edge for functions.
- CI/CD: GitHub Actions running ESLint, Vitest, and Playwright before deploy.
- Environments: dev (Supabase project), staging (separate DB), production.
- Observability: Logtail/Sentry for frontend, Supabase logs + optional Axiom for backend.
- Feature flags via LaunchDarkly or Supabase config tables for gradual rollouts.

5.5 Security and Privacy

- Enforce HTTPS everywhere; secure cookies + JWT rotation.
- Supabase RLS ensures users only access their own rows.
- Minimise PII; encrypt purchase history if payment data stored (Stripe for payments).
- GDPR compliance: UI + API endpoints for data export/delete requests.

6. Roadmap (MVP → Beyond)
-------------------------

**Phase 1 – MVP**

- Auth + onboarding questionnaire.
- Manual savings entries + XP/level logic.
- Home dashboard with base pet animation.
- Growth chart + projection view.

**Phase 2**

- Marketplace + in-game currency economy.
- Streak notifications + monthly recap emails.
- Quests, badges, and richer achievements.

**Phase 3**

- Social features (friends, leaderboards, share cards).
- Automated bank connections via PSD2 aggregators.
- Mobile app (React Native/Expo) + offline caching.

7. Open Questions and Current Answers
-------------------------------------

- **Naming & positioning**: run quick single-page landing tests (hero + CTA + signup form) with Meta/Google ads to measure CTR and conversions for two names at a time. Goalagotchi performed best qualitatively, so it becomes the brand while alternatives stay documented for future experiments.
- **Monetisation boundaries**: keep core saving functionality free in MVP. Monetise only cosmetics, limited-time boosts, and optional season passes so financial motivation stays central.
- **2D vs. 3D pet**: start with 2D vector art (faster asset production, easier responsiveness). Explore 3D/webGL once asset pipeline and performance budgets allow (likely Phase 3).
- **Gamification vs. finance clarity**: always display real money values and disclaim that this is not investment advice. Rewards must tie directly to real savings to avoid a gambling vibe.
- **Partnerships**: consider responsible-investing partners or youth banking products once user base is meaningful. Use aggregators like Tink/Nordigen for PSD2 connections to reduce compliance overhead.

8. Naming Options and Availability Checks
-----------------------------------------

All names are English. Bing searches for "name" and "name app" (17 Nov 2025) showed no conflicting apps/services.

1. **Goalagotchi (final name)** – blends goal-tracking with Tamagotchi nostalgia; no existing apps found.

> Note: the earlier idea “GrowPal” is already used (Bing search returns the “GrowPal – Health Reminder” App Store listing), so it is off-limits.
