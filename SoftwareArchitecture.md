You are my senior Staff Engineer + PM. Build a production-grade **Seekho-style practical learning web app** (video-first, CMS-backed) with a clean, non-conversational UI that is **~95% visually similar** to seekho.in/app’s homepage layout and browsing experience, but using our own components, copy, and assets (NO copying proprietary code, text, or trademarks). The platform teaches real-life topics (loans, govt schemes, taxes, finance basics, etc.). We need BOTH a public web app and an internal CMS.

############################################
# 0) GUARDRAILS & WORKING STYLE
############################################
- Use **Next.js 14 (App Router) + TypeScript + TailwindCSS + shadcn/ui**.
- Use **Prisma + Postgres** (Neon/Supabase compatible).
- Use **NextAuth** (Email OTP + Google) with **role-based access** (viewer, creator, editor, admin).
- Video pipeline: **Mux** (preferred) with signed playback; support fallback via external URL (e.g., YouTube) per lesson.
- Storage: **S3-compatible** (e.g., R2/S3) for thumbnails/attachments.
- API style: **Route Handlers** with **Zod** validation. (tRPC optional; skip unless truly valuable.)
- State: React Server Components first; **TanStack Query** only where client fetching is required.
- Performance budgets: LCP < 2.5s on home, CLS < 0.1, TTI < 3s on mid-tier laptops. Ship **image optimization**, **route segment caching**, **ISR + tag revalidation**.
- Accessibility: WCAG 2.1 AA, keyboard nav, focus rings, aria labels.
- SEO: Metadata API, OpenGraph, JSON-LD for courses/lessons.
- Tooling: ESLint (strict), Prettier, Husky pre-commit (typecheck, lint), Vitest for unit tests, Playwright for e2e smoke.
- Deliver as atomic commits with clear messages. For each step: create files, export a file tree diff, and run relevant scripts.

############################################
# 1) REPO SCAFFOLD & BASELINE
############################################
Create:
- Next.js 14 App Router project with TypeScript, Tailwind, shadcn/ui.
- Path aliases: "@/components", "@/lib", "@/styles", "@/app", "@/server", "@/types".
- Add ESLint (strict), Prettier, Husky, lint-staged, commitlint.
- Install deps: next, react, react-dom, @prisma/client, prisma, next-auth, @auth/drizzle-adapter (if using Drizzle) OR use Prisma adapter, zod, @mux/mux-node, @mux/mux-player-react, aws-sdk v3 (S3), @tanstack/react-query, class-variance-authority, lucide-react, date-fns, framer-motion, sharp, next-seo, next-sitemap, @vercel/analytics (or PostHog), @tailwindcss/typography, @tailwindcss/line-clamp, react-hook-form, @hookform/resolvers.
- Scripts: dev, build, start, lint, format, typecheck, test, e2e, db:push, db:studio, seed, analyze.
- Add **.env.example** with:
  - DATABASE_URL=
  - NEXTAUTH_URL=
  - NEXTAUTH_SECRET=
  - EMAIL_SERVER/RESEND_API_KEY=
  - GOOGLE_CLIENT_ID/GOOGLE_CLIENT_SECRET=
  - S3_ENDPOINT/S3_REGION/S3_ACCESS_KEY_ID/S3_SECRET_ACCESS_KEY/S3_BUCKET=
  - MUX_TOKEN_ID/MUX_TOKEN_SECRET=
  - WEB_URL= (prod) / APP_URL= (local)
- Add **/docs** with README.md and Architecture.md (update as we go).

############################################
# 2) DOMAIN MODEL & PRISMA SCHEMA
############################################
Model the content to power a Seekho-like catalog:

User (id, name, email, image, role: enum[viewer,creator,editor,admin], createdAt)
Creator (id, slug, name, bio, avatarUrl, socials JSON)
Topic (id, slug, title, description, icon)
Tag (id, slug, title)
Course (id, slug, title, subtitle, description, heroImage, level enum[beginner,intermediate,advanced], language enum[en,hi,bn,ta,te,kn], isPublished, publishedAt, createdBy -> User, primaryTopic -> Topic, tags M2M with Tag, creators M2M with Creator)
Module (id, courseId FK, index, title, description)
Lesson (id, moduleId FK, courseId FK, index, title, synopsis, durationSec, videoProvider enum[mux,external], muxAssetId, muxPlaybackId, externalUrl, posterImage, isFreePreview boolean, isPublished)
Collection (id, slug, title, description, heroImage)  // “paths/playlists”
CollectionItem (id, collectionId FK, courseId FK, index)
Banner (id, title, ctaLabel, ctaHref, image, isActive, position enum[hero,mid,footer])
Enrollment (id, userId, courseId, createdAt)
Progress (id, userId, lessonId, secondsWatched, completed boolean, updatedAt)
Bookmark (id, userId, courseId or lessonId, createdAt)
FAQ (id, question, answer, topicId nullable)
Testimonial (id, author, role, message, avatarUrl, courseId nullable)
AuditLog (id, actorId, action, entity, entityId, diff JSON, createdAt)

- Generate Prisma schema with proper indexes (slug unique), FKs, and M2M relations.
- Migration + seed script to create 8 topics (Govt Schemes, Banking & Loans, MSME, Taxes, Personal Finance, Careers, Legal Basics, Tech for Daily Life), 12 creators, 20 courses (2-3 modules each, 5–8 lessons/module), few banners, FAQs, testimonials.
- Add full-text indexes (Postgres) on Course.title/subtitle/description and Lesson.title for search.

############################################
# 3) IA, ROUTES & PAGES
############################################
Public:
- /                        -> Home (95% layout similar to Seekho: hero banner/slider, category/topic pills, horizontal carousels: “Trending”, “New this week”, topic rails, creator strip, testimonials, SEO footer content)
- /explore                 -> Faceted browse (topic, level, language, sort)
- /search                  -> Search results (server action backed by full-text search), “no results” states
- /courses/[slug]          -> Course detail: hero, creators, what you’ll learn bullets, modules/lessons list, enroll CTA, related rails
- /learn/[course]/[lesson] -> Player page: video player (Mux Player), lesson list sidebar, “Next up”, transcript placeholder, bookmarks, progress save, keyboard shortcuts
- /creators/[slug]         -> Creator profile, their courses
- /topics/[slug]           -> Topic hub page with top rails, FAQs
- /collections/[slug]      -> Learning path/playlist
- /auth/*                  -> Sign in/up, magic link, Google OAuth
- /legal/*                 -> T&C, Privacy
- /sitemap.xml, /robots.txt

CMS (role: editor/admin):
- /admin                   -> Dashboard KPIs (courses, lessons, enrollments, watch time)
- /admin/courses           -> CRUD (title, slug, details, hero, topic, tags, creators, modules, lessons)
- /admin/lessons           -> CRUD (upload to Mux or paste external URL, poster, duration, preview flag, publish)
- /admin/creators, /admin/topics, /admin/tags
- /admin/banners, /admin/collections, /admin/faqs, /admin/testimonials
- /admin/users             -> Roles, block/unblock
- Publishing: set isPublished + trigger revalidateTag('course:' + id) and page cache tags

Auth-only user area:
- /me                      -> Continue watching, bookmarks, enrollments, history
- /me/settings             -> Profile, language preference (default **en**), delete account
- /me/admin-impersonation  -> (admins only) impersonate viewer for QA (do safely; log)

############################################
# 4) UI/UX REQUIREMENTS (HOME ≈95% LIKE SEEKHO)
############################################
- Clean, bold hero with rotating **Banner** (autoplay with pause on hover).
- **Topic pills** row (scrollable) under hero.
- Rails with card carousels (shadcn/ui + Framer Motion): 
  - Trending, New, Govt Schemes, Banking & Loans, Personal Finance, Careers, etc.
- Creator strip: avatar + name chips; click to profile.
- Footer with rich links (About, Help/FAQ, Contact, Terms, Privacy) and a small SEO blurb.
- Card design: poster image (object-cover), title (2 lines clamp), subtitle (2 lines), creator chip, duration, “Free preview” badge.
- Player page: sticky lesson sidebar (collapsible on mobile), keyboard shortcuts (←/→ seek, N/P next/prev, F fullscreen), remember progress; autoplay next lesson; show “Are you still watching?” dialog after long idle.

############################################
# 5) BACKEND & API CONTRACTS
############################################
- Use Next.js Route Handlers under /app/api/* with **Zod** schemas and **auth checks**.
- Endpoints (examples; can expand):
  - GET /api/courses?topic=&level=&lang=&sort=
  - GET /api/courses/[slug]
  - GET /api/lessons/[id]
  - POST /api/progress (body: {lessonId, secondsWatched, completed})
  - POST /api/bookmarks (toggle)
  - GET /api/search?q=
  - POST /api/admin/mux/upload-url (signed direct upload)
  - POST /api/admin/revalidate (tag: string)
- Use **cache tags**: course:{id}, topic:{slug}, home, explore, creators:{slug}. On CMS mutations, call revalidateTag.

############################################
# 6) AUTH, RBAC, SECURITY
############################################
- NextAuth with Email (magic link via Resend) + Google.
- Extend session with role and userId; middleware to guard /admin routes.
- Server actions enforce role checks; never trust client.
- Rate-limit write endpoints (basic token bucket in memory + header-based).
- Sanitize all rich text using @sanitize-html if needed (CMS inputs).
- Signed URLs for S3 uploads; never expose bucket keys.

############################################
# 7) SEARCH & DISCOVERY
############################################
- Server-side full-text search on Course + Lesson with weighted tsvector.
- Faceted filters: topic, level, language; sort by newest, trending (mock: enrollments + recent watch).

############################################
# 8) ANALYTICS & OBSERVABILITY
############################################
- Basic: Page views, enroll clicks, video start/25/50/95 events (Mux webhooks + client pings).
- Add /api/webhooks/mux to ingest asset ready events to backfill duration, poster if empty.
- Error monitoring stub (console + TODO for Sentry).

############################################
# 9) QUALITY GATES & TESTS
############################################
Definition of Done (checklist):
- [ ] TypeScript strict, zero TS errors
- [ ] Lighthouse: Home ≥ 90 perf/seo/accessibility
- [ ] Keyboard-only navigation works across nav, carousels, player, CMS
- [ ] Playwright e2e: 
      - home loads & rails render,
      - can explore & open a course,
      - sign in with magic link (mock),
      - start a lesson & progress stored,
      - admin can create course with lesson and publish, page revalidates
- [ ] Unit tests for utils (slugify, search, duration).
- [ ] .env.example complete; README has setup steps.

############################################
# 10) FOLDER STRUCTURE
############################################
Create this structure and fill stubs:

/app
  /(public)
    /layout.tsx
    /page.tsx                # Home
    /explore/page.tsx
    /search/page.tsx
    /courses/[slug]/page.tsx
    /learn/[course]/[lesson]/page.tsx
    /creators/[slug]/page.tsx
    /topics/[slug]/page.tsx
    /collections/[slug]/page.tsx
    /api/* (route handlers)
  /(auth)/sign-in/page.tsx
  /(me)/me/page.tsx
  /(me)/settings/page.tsx
  /(admin)/admin/page.tsx
  /(admin)/admin/courses/*    # CRUD pages (server actions)
  ...(admin sections)
/components
  Banner.tsx, CourseCard.tsx, LessonList.tsx, VideoPlayer.tsx (Mux), Navbar.tsx, Footer.tsx, Rail.tsx,
  TopicPills.tsx, CreatorChip.tsx, EmptyState.tsx, Skeletons.tsx, CMSForm.tsx
/server
  auth.ts, rbac.ts, mux.ts, s3.ts, cache.ts
/lib
  db.ts (Prisma), slugify.ts, search.ts, analytics.ts, validators.ts
/styles
  globals.css, tailwind.css
/prisma
  schema.prisma, seed.ts
/public
  logos/, placeholders/, og/
/tests
  e2e/, unit/
/docs
  README.md, Architecture.md

############################################
# 11) IMPLEMENTATION STEPS FOR YOU (DO THESE IN ORDER)
############################################
1) Scaffold repo + Tailwind + shadcn/ui; set base theme, container widths, fonts (Inter + optional display), and color tokens. Commit.
2) Add Prisma schema per #2; run migration; implement seed.ts with realistic demo content (20 courses, etc.). Commit.
3) Build **Home** page with hero banner carousel, topic pills, 3–5 rails fed by server queries. Use Skeletons. Commit.
4) Build Course detail and Learn (player) pages with progress tracking (server action + optimistic UI), autoplay next, and “continue watching” on /me. Commit.
5) Implement Explore and Search with server-side filters & Postgres full-text search. Commit.
6) Auth + RBAC + guarded /admin. Commit.
7) CMS CRUD for Course/Module/Lesson with Mux upload (direct signed URL flow) + revalidate tags. Commit.
8) Creators, Topics, Collections pages. Commit.
9) SEO (Metadata API, OG images), sitemap, robots. Commit.
10) Analytics pings + Mux webhooks route. Commit.
11) Playwright smoke tests & Vitest unit tests. Commit.
12) Polish: A11y passes, keyboard nav for carousels, empty states, loading states. Commit.
13) Prepare Deploy: Vercel (frontend) + Neon/Supabase (DB) + R2/S3 (assets). Add next-sitemap config. Final commit.

############################################
# 12) ACCEPTANCE CRITERIA (HIGH LEVEL)
############################################
- The homepage visually mirrors Seekho’s layout and interactions (≈95%) using our own components and content; it passes Lighthouse ≥90.
- I can enroll, play lessons, see progress persist, resume on /me, and autoplay next.
- Admins can create/publish a course with modules/lessons, upload video to Mux, and see it live after publish (via cache revalidation).
- Search & Explore work with facets; creators/topics/collections pages render correctly.
- Codebase is clean, typed, linted, tested; README allows a new dev to run in <10 minutes.

############################################
# 13) NICE-TO-HAVES (ONLY IF TIME ALLOWS)
############################################
- Multi-language copy framework (en/hi) via dictionary files.
- Basic transcripts field on Lesson (manual now, ASR later).
- PostHog events & feature flags (e.g., “new home rail” rollout).
- Email digest to enrolled users on new lessons.

############################################
# 14) HAND-OFF
############################################
When done, output:
- File tree,
- Any manual steps (env keys, Mux webhooks setup),
- Lighthouse scores screenshot (or numbers),
- Test run output (Vitest + Playwright).
