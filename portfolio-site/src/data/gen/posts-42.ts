// Generated articles, batch 42 (Dec 11 2026). Prices come only from the packages in seo.ts.
// Third-party prices, versions and facts verified on Dec 11 2026 against the pages listed in each post's sources.
import type { Post } from '../seo';

const d = '2026-12-11';

export const postsGen42: Post[] = [
  {
    slug: 'scim-vs-saml',
    title: 'SCIM vs SAML: sign-in vs provisioning, how they work together, and when a B2B SaaS needs SCIM',
    description: 'SCIM vs SAML explained for B2B SaaS: SAML handles sign-in, SCIM creates and removes users. How they fit together, when you need SCIM, and build vs WorkOS or Clerk.',
    date: d,
    keywords: ['SCIM vs SAML', 'SCIM provisioning for SaaS', 'SAML vs SCIM difference', 'WorkOS Directory Sync pricing', 'SCIM deprovisioning'],
    service: 'saas-mvp-development',
    shortAnswer: 'SAML answers "who is this person signing in?" and SCIM answers "who should have an account at all?" SAML is a sign-in protocol that lets a customer\'s identity provider log users into your app, while SCIM is an API the identity provider calls to create, update and deactivate those users automatically, so most enterprise buyers end up asking for both.',
    takeaways: [
      'SAML is authentication: it only runs at the moment someone signs in.',
      'SCIM is provisioning: the identity provider pushes user creates, updates and deactivations to your app over a REST API.',
      'Without SCIM, a person removed from Okta or Entra ID can keep an active account and session in your app until someone removes them by hand.',
      'At the time of writing, WorkOS charges $125 per connection for both SSO and Directory Sync for the first 15 connections.',
      'Build SCIM yourself only if you have many enterprise customers and a developer who can own the edge cases; otherwise buy it from your auth provider.',
    ],
    faqs: [
      { q: 'Is SCIM the same as SAML?', a: 'No, SAML is a sign-in protocol defined by OASIS, while SCIM is a provisioning API defined in RFC 7643 and RFC 7644 that creates, updates and deactivates user accounts.' },
      { q: 'Can I use SCIM without SAML?', a: 'Yes, SCIM works with any sign-in method, but in practice customers almost always pair it with SAML or OIDC single sign-on from the same identity provider.' },
      { q: 'Is just-in-time provisioning a replacement for SCIM?', a: 'Not fully, because just-in-time provisioning creates accounts at first sign-in but never removes anyone, which is the part security teams care about most.' },
      { q: 'How much does SCIM cost with WorkOS?', a: 'At the time of writing, WorkOS lists Directory Sync at $125 per connection for 1 to 15 connections, dropping to $100, $80 and $65 at higher volumes.' },
      { q: 'Can Thomas Osayi add SCIM to an existing SaaS?', a: 'Yes, wiring SSO and SCIM through a provider into a multi-role app fits the Full SaaS Platform package from $3,000, which covers integrations and admin tools.' },
    ],
    sources: [
      { title: 'RFC 7644: System for Cross-domain Identity Management: Protocol', publisher: 'RFC Editor (IETF)', url: 'https://www.rfc-editor.org/info/rfc7644' },
      { title: 'RFC 7643: System for Cross-domain Identity Management: Core Schema', publisher: 'RFC Editor (IETF)', url: 'https://www.rfc-editor.org/rfc/rfc7643' },
      { title: 'SAML V2.0 Technical Overview', publisher: 'OASIS', url: 'https://docs.oasis-open.org/security/saml/Post2.0/sstc-saml-tech-overview-2.0.html' },
      { title: 'WorkOS pricing', publisher: 'WorkOS', url: 'https://workos.com/pricing' },
      { title: 'Directory Sync (SCIM) is now generally available', publisher: 'Clerk', url: 'https://clerk.com/changelog/2026-04-16-directory-sync' },
    ],
    body: `Enterprise security questionnaires tend to list SAML and SCIM on the same line, so founders often assume they are two names for the same thing. They are not. One controls the front door, the other controls who is on the guest list, and an app that only has the first one leaves people inside long after they should have been shown out.
I already wrote "SSO and SAML for B2B SaaS: when buyers ask, SAML vs OIDC, SCIM and what to build or buy", which covers when SSO becomes a real sales requirement and how a SAML login works end to end. This post goes the other direction: it puts SCIM next to SAML, explains what each one actually does in your code, and helps you decide when SCIM is worth adding and who should run it.
## What is the difference between SCIM and SAML?
SAML authenticates a user at sign-in, and SCIM provisions and deprovisions user accounts in the background, whether or not anyone is signing in.
SAML (Security Assertion Markup Language) is an OASIS standard. When a user clicks "Sign in with SSO", your app redirects them to the customer's identity provider, such as Okta or Microsoft Entra ID. The identity provider checks their password and MFA, then sends back a signed XML assertion saying "this is jane@acme.com". Your app verifies the signature and starts a session. That is the whole job.
SCIM (System for Cross-domain Identity Management) is an IETF standard, defined in RFC 7643 (the schema for users and groups) and RFC 7644 (the HTTP protocol). Your app exposes a small REST API, and the identity provider calls it whenever an admin assigns your app to someone, changes their name or groups, or removes them.
A simple way to keep them apart:
- SAML runs when the user acts. No sign-in, no SAML traffic.
- SCIM runs when the customer's IT admin acts. The user may not touch your app for weeks while SCIM keeps their account in sync.
- SAML carries identity claims in an XML assertion. SCIM carries JSON resources over HTTPS with a bearer token.
- SAML answers "who are you?" SCIM answers "should you exist here, and with which role?"
## How does SCIM provisioning work in practice?
Your app exposes Users and Groups endpoints, and the identity provider sends create, read, update and deactivate requests to them using a token the customer pastes into their admin console.
RFC 7644 defines the shape. The core endpoints are /Users and /Groups, plus discovery endpoints (/ServiceProviderConfig, /Schemas and /ResourceTypes) that tell the identity provider what your server supports. A typical lifecycle looks like this:
- Assign: the admin assigns your app to Jane in Okta. Okta sends a GET to /Users with a filter on userName to check she does not already exist, then a POST with her name, email and an externalId.
- Update: Jane changes departments. Okta sends a PATCH or PUT with the new attributes or group membership.
- Deactivate: Jane leaves. The identity provider commonly sends a PATCH that sets active to false rather than a DELETE, so your app must treat that as a full offboarding.
- Groups: the admin adds people to an "Acme Admins" group, and SCIM sends group membership changes you can map to roles in your app.
Authentication between the identity provider and your SCIM endpoint is usually a long-lived bearer token scoped to one customer organization. That token is effectively an admin credential for the tenant, so store it hashed, show it once, and let the customer rotate it.
## How do SAML and SCIM work together?
In a typical enterprise setup, SCIM creates the account and assigns the role ahead of time, and SAML signs the user into that account when they show up.
The link between the two is identity matching. SCIM gives you an externalId and a userName (usually the work email). SAML gives you a NameID and attributes in the assertion. Your app needs one rule for matching them, and it should be the same rule every time: match on the identity provider's stable identifier within the organization's connection, not on email alone, because emails get renamed.
Without SCIM, most apps fall back to just-in-time (JIT) provisioning: the first time a SAML assertion arrives for an unknown user in a verified domain, you create the account on the spot. JIT is fine for getting started. Its limits are real, though:
- It never removes anyone. A fired employee simply stops signing in, but their account, API tokens and any long session stay alive.
- It cannot set things up in advance. Admins cannot pre-assign roles or seats before people log in.
- Seat counts drift. You bill for people who left months ago, or the customer disputes the invoice.
> If a buyer asks for SSO but not SCIM, ask how they handle offboarding today. The answer usually tells you whether a SCIM request is a month away.
## When does a B2B SaaS actually need SCIM?
You need SCIM when a customer's security policy requires automatic deprovisioning, which usually arrives with your first mid-size or larger customer that already has SSO enforced.
The signals I watch for:
- The security questionnaire asks "Do you support SCIM 2.0?" or "How are terminated users removed?"
- The customer has more than a few dozen users in your app, so manual removal is unrealistic.
- Your product holds sensitive data (financial, health, customer records), so a lingering account is an audit finding.
- You bill per seat, and the customer wants seat counts driven by their directory.
- The customer uses groups to manage roles and wants your roles to follow.
If none of these apply, skip SCIM for now. A small team of ten on a self-serve plan does not need it, and building it speculatively means guessing at which identity provider and which attribute mappings a real customer will use. When the first request comes, ask which identity provider they use (Okta, Entra ID and Google Workspace are the common ones), how many users, and whether they need groups mapped to roles.
## What does SCIM change in your app?
SCIM forces you to treat deactivation as a first-class event and to make user records belong to a directory rather than to whoever invited them.
The code changes I make when adding SCIM to a multi-tenant app:
- A directory or connection record per customer organization, storing the hashed SCIM token and the identity provider type.
- An externalId column on users, unique per organization, plus a source field (invited, jit or scim) so admins can see where an account came from.
- A deactivation path that ends every session, revokes API keys and personal access tokens, removes the user from seat counts and keeps their data for audit. Setting a disabled flag that nothing checks is the most common mistake.
- Group-to-role mapping, ideally configurable by the customer admin, with a safe default role for unmapped groups.
- Locking SCIM-managed fields. If Okta owns the email and name, your profile page should not let users edit them, or the next sync overwrites the change.
- Idempotency. Identity providers retry, so creating a user who already exists should return the existing record rather than fail.
Multi-role products feel this most. On Guardian MindCare, the therapy practice platform I built, there are five roles: therapists, supervisors, trainees, clients and admins. In a product shaped like that, the hard design question is which directory groups map to which roles, and that question should be answered with the customer before any code is written.
## Should you build SCIM yourself or buy it?
Buy it from your auth provider unless you have many enterprise customers and a developer who can own SCIM long term, because the spec is simple but every identity provider interprets it slightly differently.
### Build SCIM yourself
Best for products with many enterprise customers, an in-house auth system and an engineer who will own provisioning. Cost: no per-connection fee, but realistically a few weeks of developer time to build and test against Okta and Entra ID, plus ongoing maintenance as identity providers change behavior.
- Pros: no per-connection bill, full control over mapping and data model, no vendor in the critical path.
- Cons: you handle filter parsing, PATCH semantics, pagination, retries and each provider's quirks; testing needs developer tenants for every identity provider you support.
### WorkOS Directory Sync
Best for B2B SaaS that wants SSO, SCIM and a hosted admin portal (where the customer's IT admin configures the connection) from one vendor. Cost at the time of writing: Directory Sync is $125 per connection per month for 1 to 15 connections, then $100, $80 and $65 at higher tiers, the same ladder as SSO connections. AuthKit user management is free up to 1 million users.
- Pros: normalized events across identity providers, an admin portal you do not have to build, webhooks your app consumes instead of raw SCIM requests.
- Cons: per-connection cost adds up if you price low, and a customer with both SSO and SCIM costs two connections.
### Your existing auth provider (Clerk, Auth0)
Best for apps already on Clerk or Auth0 that want to avoid a second vendor. At the time of writing, Clerk made Directory Sync (SCIM) generally available in April 2026, included with an enterprise connection at no extra charge, with a note that from January 1, 2027 production Directory Sync connections are billed separately with one included per app on paid plans. Auth0's inbound SCIM requires a plan or agreement that includes Enterprise Connections and supports SAML, OIDC, Okta Workforce and Entra ID connections.
- Pros: one dashboard, one user model, sign-in and provisioning already linked.
- Cons: you inherit the provider's plan structure, and pricing changes (like Clerk's 2027 change) land on your margins.
## A worked example: one enterprise customer, both protocols
As an illustration, picture a made-up compliance tracking SaaS selling to a 300-person logistics company on Entra ID. The buyer requires SSO enforced for their domain and automatic removal within one business day of termination.
The founder already uses WorkOS for SSO, so they enable Directory Sync on the same organization. The customer's IT admin opens the hosted portal, creates the enterprise app in Entra ID, pastes in the SCIM endpoint and token, and maps two groups: "Compliance Leads" to the admin role and everyone else to member. Entra ID pushes 300 users over the first sync. The app receives user created events, creates accounts with source set to scim, and assigns roles from groups. Nobody has signed in yet.
A week later, people start signing in through SAML, and the app matches each assertion to the pre-created account by the directory user ID. Two months in, a driver supervisor leaves. Entra ID sends the deactivation, the app ends their sessions and revokes their tokens within seconds, and the seat count drops on the next invoice. That last step is exactly what the questionnaire was asking about.
## The bottom line
SCIM vs SAML is not a choice between two options. SAML signs people in, SCIM keeps the list of who should be there correct, and enterprise buyers increasingly expect both. Start with SSO when a real deal needs it, add SCIM when a customer's offboarding policy requires it, and design deactivation so it actually ends sessions and frees seats. For most early B2B products, buying SCIM through WorkOS, Clerk or Auth0 is cheaper than the weeks of edge cases a homegrown implementation takes. If you want SSO and SCIM wired into a multi-role app, that is the kind of integration work the Full SaaS Platform package from $3,000 is scoped for.`,
  },
  {
    slug: 'nextjs-vs-react-router-v7',
    title: 'Next.js vs React Router v7 (formerly Remix) for a SaaS MVP: which to pick, and when a plain Vite SPA wins',
    description: 'Next.js vs React Router v7 for a SaaS MVP: what happened to Remix, how data loading, mutations and hosting compare, where v8 fits, and which to pick by reader type.',
    date: d,
    keywords: ['Next.js vs React Router v7', 'Next.js vs Remix', 'React Router v7 framework mode', 'Remix to React Router merge', 'best React framework for SaaS MVP'],
    service: 'saas-mvp-development',
    shortAnswer: 'For most SaaS MVPs I pick Next.js, because its ecosystem, auth and payments examples and hosting options are the widest. React Router v7 framework mode (the successor to Remix) is a strong choice if you prefer explicit loaders and actions, web-standard requests and flexible hosting, and a plain Vite single-page app is best when the whole product sits behind a login and you already have an API.',
    takeaways: [
      'Remix v3 was folded into React Router v7, released as stable on November 22, 2024, with Remix features living on as framework mode.',
      'React Router v8 shipped on June 17, 2026, and framework mode continues there, so a v7 app is an upgrade path rather than a dead end.',
      'Next.js leans on React Server Components and Server Actions, while React Router leans on route loaders and actions.',
      'At the time of writing, both run on Vercel from $0 on Hobby or $20 a month on Pro, and React Router also fits Cloudflare Workers from $5 a month.',
      'A plain Vite SPA is the cheapest and simplest option when SEO does not matter and the app is entirely behind a login.',
    ],
    faqs: [
      { q: 'Is Remix dead?', a: 'Remix as a separate framework for React was merged into React Router, so new projects that would have used Remix v2 should start with React Router framework mode, and Remix v2 is now end of life according to the React Router v8 announcement.' },
      { q: 'Should I start a new project on React Router v7 or v8?', a: 'Start on the current major, which at the time of writing is v8, because v8 keeps framework mode and makes v7 future flags the default, but everything in this comparison about v7 framework mode still applies.' },
      { q: 'Is Next.js harder to learn than React Router?', a: 'Next.js has more concepts to learn up front, especially Server Components and caching, while React Router\'s loader and action model is smaller and closer to plain HTTP.' },
      { q: 'Can I host Next.js somewhere other than Vercel?', a: 'Yes, Next.js runs on any Node.js server and Next.js 16.2 added a stable Adapter API for other platforms, though Vercel remains the path with the fewest surprises.' },
      { q: 'Which framework does Thomas Osayi use for SaaS MVPs?', a: 'Thomas builds most SaaS MVPs in Next.js and TypeScript, and the SaaS MVP package from $1,200 covers auth, dashboard, database and payments in about 21 days.' },
    ],
    sources: [
      { title: 'Merging Remix and React Router', publisher: 'Remix', url: 'https://remix.run/blog/merging-remix-and-react-router' },
      { title: 'React Router v7', publisher: 'Remix', url: 'https://remix.run/blog/react-router-v7' },
      { title: 'React Router v8', publisher: 'Remix', url: 'https://remix.run/blog/react-router-v8' },
      { title: 'Next.js 16.5', publisher: 'Vercel (Next.js blog)', url: 'https://nextjs.org/blog/next-16-5' },
      { title: 'Workers pricing', publisher: 'Cloudflare', url: 'https://developers.cloudflare.com/workers/platform/pricing/' },
    ],
    body: `Choosing a React framework used to be a two-horse race between Next.js and Remix. Then Remix effectively became React Router, React Router shipped a framework mode, and a lot of founders were left unsure whether the thing they read about in 2023 still exists. It does, under a different name, and it is still a real alternative to Next.js.
This is the comparison I walk founders through when they ask what their SaaS MVP should be built on. I build most of my own SaaS work in Next.js and TypeScript, so I will be upfront about that bias, and I will also say where I think React Router or a plain single-page app is the better call.
## What happened to Remix?
Remix did not disappear: the team folded it into React Router, so what was planned as Remix v3 shipped as React Router v7 with a "framework mode" that carries Remix's features.
The Remix team announced the merge on May 15, 2024, explaining that Remix had become such a thin layer over React Router that they would eliminate it. React Router v7 was released as stable on November 22, 2024, with two ways to use it: framework mode (a Vite plugin with server rendering, route-based code splitting, type-safe loaders and actions, and HMR) and library mode (React Router as just a router, with the rest of the stack up to you).
Then, on June 17, 2026, React Router v8 shipped. It is ESM-only, removes the old react-router-dom package in favor of react-router and react-router/dom, requires Node 22.22.0 or later, React 19.2.7 or later and Vite 7 or later, and moves the project to a yearly major release schedule. The same announcement marks React Router v6 and Remix v2 as end of life. Framework mode continues in v8.
So "Next.js vs React Router v7" really means "Next.js vs the Remix approach as it lives in React Router today". Everything below about v7 framework mode applies to v8 too; if you start fresh, start on the current major.
On the other side, Next.js 16 shipped on October 21, 2025, and at the time of writing the current release is Next.js 16.5 from December 2, 2026.
## What is the real difference between Next.js and React Router?
Next.js is built around React Server Components, where components fetch their own data on the server, while React Router framework mode is built around route modules that export a loader for reads and an action for writes.
In Next.js App Router, a page is an async server component that can query the database directly, and mutations go through Server Actions or Route Handlers. Caching is a first-class concept with its own directives and revalidation APIs, which is powerful but is also where most of the confusion comes from.
In React Router framework mode, each route file exports a loader (runs on the server, returns data), an action (handles form posts and other mutations) and a component. After an action runs, React Router revalidates the loaders on the page automatically. Requests and responses are standard Web Fetch objects, so most of what you know about HTTP carries over directly.
In practice the difference shows up as:
- Mental model: Next.js asks you to think in server and client components; React Router asks you to think in routes and HTTP requests.
- Data freshness: React Router reloads data after mutations by default; Next.js gives you finer control through cache tags and revalidation, which means more to configure.
- Escape hatches: both let you write plain API endpoints when you need them.
- Debugging: in React Router, a stale screen almost always means a loader did not rerun; in Next.js, it can be any of several cache layers, so learn where your data is cached before you launch.
- Type safety: React Router framework mode generates route types so loader data is typed in the component; Next.js gets the same effect by keeping data fetching inside typed server functions.
## Which one should you pick for a SaaS MVP?
Pick Next.js if you want the widest ecosystem, pick React Router framework mode if you prefer an HTTP-shaped model and flexible hosting, and pick a plain Vite SPA if the whole product is behind a login and talks to an existing API.
### Next.js 16 App Router
Best for most SaaS MVPs, especially ones with a public marketing site, a blog and a logged-in app in one codebase. Hosting cost range at the time of writing: $0 on Vercel Hobby for a prototype, $20 a month on Vercel Pro (which includes $20 of usage credit) for a launched product, more as traffic grows.
- Pros: the largest ecosystem of auth, payments and database examples; marketing pages and app in one project with strong SEO defaults; Server Actions remove a lot of API boilerplate; active release cadence.
- Cons: Server Components and caching have a real learning curve; it is easiest on Vercel, and other hosts need more setup; frequent security releases mean you should plan to upgrade regularly.
### React Router v7 framework mode
Best for teams who like explicit loaders and actions, want web-standard request handling, or plan to host on Cloudflare or a plain Node server. Hosting cost range at the time of writing: $0 to $20 a month on Vercel, or Cloudflare Workers with a $5 a month minimum on the paid plan, which includes 10 million requests a month.
- Pros: a smaller mental model; automatic revalidation after mutations; progressive enhancement with real HTML forms; runs comfortably on many hosts, including edge runtimes.
- Cons: a smaller ecosystem of SaaS-specific starters and guides; fewer people on the market know it well; the v7 to v8 move shows that major versions now come yearly.
### Plain Vite SPA with React Router library mode
Best for internal tools and products that are entirely behind a login, with an existing backend (Supabase, Firebase or your own API). Hosting cost range: often $0 on static hosting, since the frontend is just files; your backend is the real cost.
- Pros: the simplest build and deployment; no server rendering to debug; easy to understand for junior developers.
- Cons: no server rendering, so public pages and SEO need a separate site; all data access goes through your API, so you need a solid one; secrets can never live in the frontend.
## How do data loading and mutations compare day to day?
Both frameworks let you read on the server and write through forms that work without client JavaScript, but Next.js colocates data with components while React Router colocates it with routes.
Take a projects page in a SaaS dashboard. In Next.js, the page server component calls getProjects for the signed-in organization and renders the list; a "New project" form posts to a Server Action that checks the session, inserts the row and calls revalidatePath for the projects page. In React Router, the route's loader calls getProjects and returns it; the component reads it with the loader data hook; the form posts to the route's action, which inserts the row, and React Router reruns the loader for you.
Things I check either way:
- Auth runs on the server for every read and write. In Next.js this matters extra, because Server Actions are reachable by direct POST requests; I covered that in "Next.js Server Actions not working? Causes and fixes for Next.js 16".
- Validation uses one schema (Zod or similar) shared by form and server.
- Loading and error states exist for each route, not just the happy path.
- Long work (imports, AI calls, emails) moves to a background job instead of running inside the request, whichever framework handles the form.
## What does hosting cost for each?
For an MVP, all three options can run for $0 to about $25 a month in hosting, so hosting cost should not be the deciding factor until you have real traffic.
At the time of writing, Vercel lists Hobby at $0 a month and Pro at $20 a month with $20 of included usage credit, and Hobby users cannot buy extra usage beyond its caps. Both Next.js and React Router framework mode deploy there. Cloudflare Workers' paid plan has a $5 a month minimum with 10 million requests and 30 million CPU milliseconds included, and React Router framework mode is a natural fit there. A Vite SPA can sit on any static host.
The bigger costs are elsewhere: your database, auth provider, email service and error monitoring. If you want a rough feel for the full project budget, the website cost calculator on this site covers the build side.
## What about the rest of the SaaS stack?
Auth, payments, email and the database work with all three options, but Next.js has the most copy-ready examples, which saves real time on a tight MVP schedule.
Stripe, Clerk, Supabase, Prisma, Drizzle, Resend and most other SaaS building blocks are framework-agnostic at the API level. Where Next.js pulls ahead is in official quickstarts and community examples written for the App Router specifically. With React Router, you will more often adapt a generic Node example, which is easy for an experienced developer and slower for someone learning.
## Which should you choose, by reader type?
The right answer depends more on who is building and what the product looks like than on benchmark charts.
- Non-technical founder hiring a freelancer: Next.js, because the next developer you hire is most likely to know it.
- Solo technical founder who likes HTTP and forms: React Router framework mode, started on the current major.
- Team shipping an internal tool behind SSO with an existing API: plain Vite SPA.
- Product where SEO pages drive signups: Next.js, or React Router framework mode, but not a plain SPA.
- App planned for Cloudflare's edge from day one: React Router framework mode.
## The bottom line
Next.js vs React Router v7 is a choice between two good server-rendered React frameworks with different mental models: Server Components and Server Actions on one side, route loaders and actions on the other. Remix lives on inside React Router, now at v8, so choosing that path is safe. For most SaaS MVPs I still reach for Next.js because of its ecosystem and hiring pool, and I suggest a plain Vite SPA only when everything is behind a login and an API already exists. If you want a first version built on Next.js with auth, a dashboard, a database and payments, the SaaS MVP package from $1,200 over about 21 days is built for exactly that.`,
  },
  {
    slug: 'pgvector-vs-pinecone',
    title: 'pgvector vs Pinecone for AI features in a SaaS: cost, performance, filtering and when to switch',
    description: 'pgvector vs Pinecone for SaaS AI features: how each works, pricing at the time of writing, Qdrant Cloud as a third option, tenant filtering and when to leave Postgres.',
    date: d,
    keywords: ['pgvector vs Pinecone', 'vector database for SaaS', 'pgvector Supabase', 'Pinecone pricing', 'Qdrant Cloud vs Pinecone'],
    service: 'saas-mvp-development',
    shortAnswer: 'For most SaaS MVPs, start with pgvector in the Postgres database you already have (Supabase or Neon), because it is free to enable, keeps embeddings next to your data and makes tenant filtering a normal WHERE clause. Move to Pinecone or Qdrant Cloud when vector volume or query load starts to hurt your main database, or when you need features Postgres does not give you.',
    takeaways: [
      'pgvector is a Postgres extension with HNSW and IVFFlat indexes, and at the time of writing its vector type can be indexed up to 2,000 dimensions.',
      'At the time of writing, Pinecone has a free Starter tier, a $20 a month Builder plan and a Standard plan with a $50 a month minimum.',
      'Qdrant Cloud offers a free 1 GB RAM cluster for prototypes, with usage-based paid tiers.',
      'Multi-tenant filtering is the detail that decides most SaaS vector setups, so test it with real tenant sizes before launch.',
      'Keeping embeddings in Postgres means one backup, one permission model and no sync job between two databases.',
    ],
    faqs: [
      { q: 'Is pgvector fast enough for production?', a: 'For most SaaS products with up to a few million vectors, pgvector with an HNSW index is fast enough, and the real limits tend to be memory and the load it adds to your main database.' },
      { q: 'Does Supabase support pgvector?', a: 'Yes, you enable the vector extension under Database, Extensions in the Supabase dashboard or with a create extension statement in SQL.' },
      { q: 'How much does Pinecone cost for a small SaaS?', a: 'At the time of writing, Pinecone\'s Starter tier is free up to 2 GB of storage and its Builder plan is $20 a month flat for up to 10 GB, with Standard starting at a $50 monthly minimum.' },
      { q: 'Do I need a vector database for AI features?', a: 'Only if the feature searches your own content by meaning, such as document Q&A or similar-item search; a feature that only sends one record to a model needs no vector search at all.' },
      { q: 'Can Thomas Osayi add semantic search to my SaaS?', a: 'Yes, a pgvector-based search or Q&A feature on an existing Postgres app usually fits the Fix Plus Features package from $200 or, as part of a new product, the SaaS MVP package from $1,200.' },
    ],
    sources: [
      { title: 'pgvector: open-source vector similarity search for Postgres', publisher: 'GitHub', url: 'https://github.com/pgvector/pgvector' },
      { title: 'pgvector: Embeddings and vector similarity', publisher: 'Supabase Docs', url: 'https://supabase.com/docs/guides/database/extensions/pgvector' },
      { title: 'Pinecone pricing', publisher: 'Pinecone', url: 'https://www.pinecone.io/pricing/' },
      { title: 'Qdrant pricing', publisher: 'Qdrant', url: 'https://qdrant.tech/pricing.md' },
      { title: 'The pgvector extension', publisher: 'Neon Docs', url: 'https://neon.com/docs/extensions/pgvector' },
    ],
    body: `Most AI features in a SaaS eventually need to find things by meaning instead of by exact words: "show me the support articles about refunds", "find similar listings", "answer this question using our help center". That is vector search, and the first architecture question is where the vectors live. The two names that come up first are pgvector, which adds vector search to Postgres, and Pinecone, a managed vector database.
This post compares them for a SaaS at MVP or early growth stage, adds Qdrant Cloud as a third option, and gives prices as listed at the time of writing. If you are still deciding which AI feature to build, start with "How to add AI to your SaaS app: practical features, server routes, costs and guardrails". If your search is mostly about exact words and typos, read "Postgres full text search vs Algolia vs Typesense vs Meilisearch: cost, quality and which to pick" first, because you may not need vectors at all.
## What does vector search actually do in a SaaS?
Vector search turns each piece of text (or image) into a list of numbers called an embedding, then finds the stored items whose numbers are closest to the query's numbers.
The flow is the same whichever database you choose:
- Chunk: split documents into passages of a few hundred words, keeping a reference to the source record.
- Embed: send each chunk to an embedding model and get back a fixed-length vector. The length depends on the model; Supabase's own example uses a 384-dimension model.
- Store: save the vector with the chunk ID, the tenant ID and anything you want to filter on.
- Query: embed the user's question with the same model, ask the database for the nearest vectors with your filters applied, then pass the top results to a language model or show them directly.
The database's job is the store and query steps. Everything else is your application code, and it stays the same if you switch databases later, which is one reason starting simple is low risk.
## How does pgvector work?
pgvector is an open-source Postgres extension that adds a vector column type, distance operators and approximate nearest neighbor indexes, so vectors live in normal tables next to the rest of your data.
At the time of writing, the current release is 0.8.7. It supports two index types: HNSW, which is the usual default because it gives good recall and speed without a training step, and IVFFlat, which builds faster and uses less memory but needs data present before you build it. The plain vector type can be indexed up to 2,000 dimensions, and halfvec (half precision) up to 4,000 with HNSW, which matters if your embedding model outputs large vectors. Distance operators include cosine distance, L2 distance and inner product.
On Supabase, you enable it under Database, then Extensions, by searching for "vector", or with a create extension statement in the SQL editor. On Neon, you run CREATE EXTENSION IF NOT EXISTS vector in each database that needs it. Both are included in the platform; there is no separate vector bill.
Supabase's docs flag one important behavior: when you filter on another column while using an HNSW or IVFFlat index, the query can return fewer rows than you asked for, and the fix they point to is pgvector's iterative index scans. Remember that for the multi-tenant section below.
## How does Pinecone work?
Pinecone is a fully managed vector database: you create an index, upsert vectors with metadata, and query by vector with metadata filters, without running any database yourself.
Your app talks to it over an API. Each record has an ID, the vector and a metadata object (tenant ID, document ID, type, dates). Namespaces let you partition an index, which maps nicely to one namespace per tenant. Pricing is based on storage plus read units and write units, which roughly track how much data each query and upsert touches.
The trade-off is architectural: your source of truth is still Postgres, so every create, update and delete of a document has to be mirrored to Pinecone. That sync job is the part teams underestimate.
## pgvector vs Pinecone vs Qdrant Cloud: which should you choose?
Choose pgvector for most MVPs, Pinecone when you want vector search fully off your database with no tuning, and Qdrant Cloud when you want a dedicated vector engine with a generous free prototype tier and open-source roots.
### pgvector on Supabase or Neon Postgres
Best for SaaS products that already use Postgres and have up to a few million chunks. Cost: included in your existing database plan; the real cost is the extra memory and compute vectors need, which may push you to a larger database tier.
- Pros: one database, one backup, one permission model; tenant filtering and joins in plain SQL; transactions keep vectors and source rows in sync; row level security on Supabase covers vectors too.
- Cons: vector indexes compete with your app for memory and CPU; you tune index parameters yourself; filtered queries need care to return enough results.
### Pinecone
Best for teams that want a managed service with nothing to tune, or vector workloads big enough to justify a separate system. Cost at the time of writing: the Starter tier is free with up to 2 GB of storage, 2 million write units and 1 million read units a month, and usage past those limits is blocked until the next period or an upgrade. Builder is $20 a month flat for up to 10 GB, 5 million write units and 2 million read units. Standard has a $50 a month minimum (counted against usage), with storage at $0.33 per GB a month, write units at $4 to $4.50 per million and read units at $16 to $18 per million depending on cloud and region. Enterprise has a $500 a month minimum.
- Pros: fully managed scaling; namespaces map cleanly to tenants; vector load never touches your app database.
- Cons: a second data store to keep in sync; costs scale with query volume; hard usage caps on the free tier can stop a demo mid-month.
### Qdrant Cloud
Best for teams who want a dedicated, open-source vector engine they could self-host later. Cost at the time of writing: a free single-node cluster with 0.5 vCPU, 1 GB of RAM and 4 GB of disk, described as free forever for testing and prototypes; paid managed tiers are usage-based, with no flat starting price listed on the pricing page.
- Pros: open source, so you can move to self-hosting; strong filtering features; free tier is generous for prototyping.
- Cons: like Pinecone, a second store to sync; paid pricing needs a calculator rather than a single number.
## How much does each cost at MVP scale?
At MVP scale, pgvector usually costs nothing extra, and Pinecone or Qdrant often fit inside free or low monthly tiers, so cost rarely decides the question early on.
Some rough arithmetic helps. A vector stored as 32-bit floats takes 4 bytes per dimension, so a 1,024-dimension vector is about 4 KB before index overhead. 100,000 chunks is roughly 400 MB of raw vectors, and the HNSW index adds more on top and wants to sit in memory. That fits comfortably on a modest Postgres instance, and inside Pinecone's Builder storage allowance.
Where costs diverge is query volume. Pinecone and similar services charge per read, so an AI feature that runs a vector query on every keystroke or every chat message can get expensive in a way a fixed Postgres plan does not. On the other hand, if vector queries start slowing down your main database, a bigger Postgres tier may cost more than a dedicated service.
> Embed once, store the model name with every vector, and never mix models in one index. Switching models later means re-embedding everything, so plan for it as a batch job.
## How do you handle multi-tenant filtering?
Every vector query in a SaaS must be filtered by tenant, and how each option handles that filter matters more than raw speed.
In pgvector, the tenant filter is a WHERE clause on organization_id. The catch is the one Supabase documents: with an approximate index, Postgres may find the nearest neighbors first and then drop the ones from other tenants, leaving you with too few results. Iterative index scans, partial indexes per large tenant, or partitioning by tenant are the usual fixes. Test with a small tenant inside a large table, because that is where it breaks.
In Pinecone, one namespace per tenant keeps queries naturally isolated. In Qdrant, payload filters and per-tenant collections or indexed payload fields do the same job.
Whatever you choose, enforce the tenant filter on the server from the session, never from a value the browser sends.
## When should you move off pgvector?
Move off pgvector when vector workloads measurably hurt your main database, when you outgrow a single instance, or when you need features like very large-scale filtered search that you cannot tune in Postgres.
Signs I look for: index builds that take long enough to block deploys, memory pressure that slows normal queries, vector queries dominating database CPU, or a single tenant with enough data that filtered recall falls apart. Until then, the simplicity of one database usually wins.
## A worked example: help center Q&A for a small SaaS
As an illustration, picture a made-up property management SaaS with 40 customer accounts that wants an "ask the help center" box plus answers from each customer's own uploaded documents.
The founder enables pgvector on their existing Supabase project, adds a document_chunks table with organization_id, document_id, content and an embedding column, and builds an HNSW index with cosine distance. A background job chunks and embeds each upload. The query route reads the organization from the session, runs a nearest neighbor search filtered to that organization plus the shared help center, and sends the top results to the language model with instructions to cite them.
Total new infrastructure: none. Six months later, if one customer uploads enough documents to strain the database, the chunking and embedding code stays the same and only the store and query functions move to Pinecone or Qdrant.
## The bottom line
pgvector vs Pinecone comes down to one database or two. For most SaaS MVPs, pgvector on the Supabase or Neon Postgres you already run is the faster, cheaper and simpler choice, with tenant filtering in plain SQL. Pinecone and Qdrant Cloud earn their place when vector load starts to compete with your app, and both have free tiers to try first. Write your embedding pipeline so the store is swappable, test filtering with realistic tenants, and you can switch later without rewriting the feature.`,
  },
  {
    slug: 'trpc-vs-server-actions',
    title: 'tRPC vs Server Actions in a Next.js SaaS: type safety, caching, auth checks and when to use REST',
    description: 'tRPC vs Server Actions for a Next.js SaaS: how each works, type safety, caching, why every Server Action needs its own auth check, and when REST is the better fit.',
    date: d,
    keywords: ['tRPC vs Server Actions', 'Next.js Server Actions security', 'tRPC Next.js App Router', 'Route Handlers vs Server Actions', 'type-safe API Next.js'],
    service: 'saas-mvp-development',
    shortAnswer: 'In a Next.js App Router SaaS, use Server Actions for form submissions and simple mutations, add tRPC when a client-heavy app needs typed queries with a client cache, and use Route Handlers for webhooks, mobile apps and anything third parties call. Whichever you choose, check auth and permissions inside every action or procedure, because Next.js documents that Server Actions are reachable by direct POST requests.',
    takeaways: [
      'Server Actions are functions marked use server that Next.js turns into POST endpoints, so they are public entry points even if your UI hides them.',
      'tRPC v11 gives end-to-end types through a router you define, plus TanStack Query caching on the client.',
      'Route Handlers are plain HTTP endpoints and are the right tool for webhooks, mobile clients and public APIs.',
      'A page-level auth check does not protect the Server Actions on that page; each action must verify the user itself.',
      'Putting auth and permission checks in a server-only data access layer is the easiest way not to forget one.',
    ],
    faqs: [
      { q: 'Are Next.js Server Actions secure?', a: 'They have built-in protections like encrypted action IDs, POST-only invocation and an Origin check, but Next.js says to treat them as reachable by direct POST requests and to verify authentication and authorization inside each one.' },
      { q: 'Can I use tRPC and Server Actions in the same app?', a: 'Yes, many apps use Server Actions for forms and tRPC for client-side data fetching, and tRPC even has an experimental way to expose procedures as Server Actions.' },
      { q: 'Do Server Actions replace an API?', a: 'Only for your own Next.js frontend, because Server Actions have no stable public URL or contract, so mobile apps, webhooks and partners still need Route Handlers or another API.' },
      { q: 'Is tRPC still worth it with the App Router?', a: 'It is worth it for client-heavy dashboards that need caching, optimistic updates and many queries, and less so for apps that mostly render on the server and submit forms.' },
      { q: 'Can Thomas Osayi review the Server Actions in my Next.js app?', a: 'Yes, an audit of auth checks across your Server Actions with fixes fits the Fix Plus Features package from $200 over about 5 days.' },
    ],
    sources: [
      { title: 'How to think about data security in Next.js', publisher: 'Next.js Docs', url: 'https://nextjs.org/docs/app/guides/data-security' },
      { title: 'Server Actions (tRPC with Next.js)', publisher: 'tRPC Docs', url: 'https://trpc.io/docs/client/nextjs/server-actions' },
      { title: 'App Router setup', publisher: 'tRPC Docs', url: 'https://trpc.io/docs/client/nextjs/app-router-setup' },
    ],
    body: `A Next.js SaaS needs a way for the browser to ask the server for data and to change it. In the App Router there are three serious options: Server Actions built into Next.js, tRPC, and plain Route Handlers that expose REST endpoints. Founders often ask which one is "right", and the honest answer is that most real apps use two of them, each where it fits.
This post compares the three on the things that matter in a SaaS: type safety, caching, authorization and who else needs to call your server. It also spends real time on one security point that trips up a lot of AI-generated code: Server Actions are public endpoints. If your actions are throwing errors rather than leaking data, "Next.js Server Actions not working? Causes and fixes for Next.js 16" is the companion post.
## What is the difference between tRPC and Server Actions?
Server Actions are functions you mark with "use server" that Next.js turns into POST endpoints automatically, while tRPC is a library where you define a typed router of queries and mutations that the client calls through a generated, fully typed client.
With Server Actions, you write an async function in a file that starts with "use server", import it into a component, and pass it to a form action or call it from an event handler. Next.js handles the network request, serializes arguments and return values, and can re-render server components after the action finishes.
With tRPC, you define procedures on a router on the server (each with an input schema, usually Zod), mount the router behind a Route Handler, and call it from the client through hooks built on TanStack Query. At the time of writing, the current major version is tRPC v11, and its docs include an App Router setup guide that pairs it with TanStack React Query.
The core difference is where the client lives. Server Actions assume the server renders most of the UI and the client mostly submits forms. tRPC assumes a client that fetches and caches lots of data itself.
## Server Actions vs tRPC vs Route Handlers: which should you use?
Use Server Actions for forms and simple mutations, tRPC for client-heavy apps with lots of interactive queries, and Route Handlers for anything outside your own Next.js frontend.
### Server Actions
Best for SaaS apps where pages render on the server and users mostly create, edit and delete records through forms. Cost: built into Next.js, no extra dependencies.
- Pros: no API layer to write; forms work before JavaScript loads; integrates with revalidatePath and revalidateTag so server components refresh after a change; types flow naturally because you import the function directly.
- Cons: designed for mutations, not for client-side data fetching; no stable public URL, so other clients cannot use them; easy to forget auth checks because they look like ordinary functions.
### tRPC
Best for dashboards with lots of client-side state: filters, infinite lists, optimistic updates, polling. Cost: open source; the cost is setup and the extra layer to maintain.
- Pros: end-to-end types from procedure input to client hook; TanStack Query handles caching, deduplication, refetching and optimistic updates; middleware gives one place to enforce auth for a whole group of procedures.
- Cons: more setup than Server Actions; two caching systems to think about (TanStack Query on the client and Next.js on the server); TypeScript-only clients, so it is not a public API.
### Route Handlers (REST)
Best for webhooks (Stripe, Clerk, Resend), mobile apps, partner integrations and public APIs. Cost: built into Next.js.
- Pros: plain HTTP with stable URLs; any client in any language can call them; easy to document, version and rate limit.
- Cons: no automatic end-to-end types unless you add a schema tool; more boilerplate per endpoint; you write the client code yourself.
## How does type safety compare?
All three can be fully type-safe on the server, but Server Actions and tRPC give the client types for free, while Route Handlers need a shared schema or generated client.
With Server Actions, the client imports the actual function, so TypeScript checks arguments and return values directly. The catch is that types are not validation: a direct POST can send anything, so validate input with Zod or a similar library inside the action.
With tRPC, the input schema is part of the procedure definition, so validation and types come from the same source and invalid input is rejected before your code runs. That is one of tRPC's strongest points.
With Route Handlers, you validate the request body yourself and share types through a common module, or generate a client from an OpenAPI description if outsiders will use the API.
## How do caching and revalidation work in each?
Server Actions refresh server-rendered data through Next.js revalidation, while tRPC refreshes client data through TanStack Query invalidation, and mixing the two is where bugs hide.
After a Server Action changes data, you call revalidatePath or revalidateTag so the affected server components render fresh data on the next request. Forget that call and the user sees stale data until a reload, which is one of the most common complaints I see in AI-built Next.js apps.
With tRPC, a mutation's onSuccess handler invalidates the related queries, and TanStack Query refetches them. tRPC's own docs make the trade-off explicit: they describe Server Actions as useful for progressive enhancement or when the client cache does not need updating, and recommend their mutation hooks when you need cache updates, optimistic updates or richer loading and error handling.
Pick one owner per screen. If a dashboard's list comes from a tRPC query, mutate it through tRPC. If the page is a server component, mutate it through a Server Action and revalidate.
## Are Server Actions public endpoints?
Yes: the Next.js data security guide says that once a Server Action is created and exported, it is reachable via a direct POST request, not only through your UI, and that you should verify authentication and authorization inside each one.
Next.js adds protections. Action IDs are encrypted and non-deterministic and are recalculated between builds (cached for at most 14 days), unused actions are removed from the client bundle, actions only accept POST, and Next.js compares the Origin header to the Host header and aborts if they do not match. Variables captured in closures are encrypted. These reduce risk, and the docs are clear that they do not replace auth checks.
The guide also makes a point many people miss: a page-level authentication check does not extend to the Server Actions defined on that page. The page redirect only controls which UI renders. The action is a separate entry point.
Authorization matters as much as authentication. A deleteProject action that checks "is someone signed in?" but not "does this project belong to their organization?" lets any user delete any project by guessing IDs. The guide calls this out as an insecure direct object reference.
> Search your codebase for "use server" and open every file it finds. Each exported function should start with a session check and an ownership check before it touches the database.
## How do you make sure every action checks auth?
Put authentication and authorization in a server-only data access layer and keep the actions and procedures thin, so the check lives in one place instead of in each caller.
The pattern Next.js recommends, and the one I use, looks like this in practice:
- A data folder with modules that start with import "server-only", such as data/projects.ts.
- Each function there reads the session itself (getCurrentUser, cached per request), checks the role and the organization that owns the record, and returns only the fields the UI needs.
- Server Actions validate input, call the data function, call revalidatePath and return a small result object, never the raw database row.
- In tRPC, a protectedProcedure middleware rejects unauthenticated calls, and the procedure still calls the same data functions for ownership checks.
- Route Handlers for webhooks verify the provider's signature instead of a user session.
This way, switching a screen from a Server Action to tRPC does not change who can do what. It also makes code review faster: a reviewer only has to read the data layer to know the rules, instead of auditing every action and procedure one by one. When AI tools generate new actions, which happens a lot in apps started on Lovable, Bolt or Cursor, they tend to query the database directly, so I add a lint rule or a simple search in CI that flags any database import outside the data folder.
## What about mobile apps, webhooks and other clients?
Anything that is not your own Next.js frontend should talk to Route Handlers, because Server Actions have no stable contract and tRPC clients are built for TypeScript.
Stripe and other webhooks post to a fixed URL with a signature, so they need a Route Handler. A React Native app can technically call tRPC if it is in the same TypeScript monorepo, but a mobile app from a separate team or an outside partner needs documented HTTP endpoints. When I built NOM, a React Native app on Expo and Firebase, the backend was Firebase rather than a Next.js API, which is a reminder that mobile clients usually need their own contract anyway.
## A worked example: a project management SaaS
As an illustration, picture a made-up project management SaaS with an organization switcher, a projects list, a kanban board and Stripe billing.
The settings pages (rename organization, invite member, update billing email) are server components with Server Actions, because they are simple forms. The kanban board, with drag and drop, live filters and optimistic moves, uses tRPC queries and mutations so the client cache stays in charge. Stripe webhooks and a small public API for a Zapier integration are Route Handlers. All three call the same data access layer, which checks the session, the member's role and the organization that owns each record.
## The bottom line
tRPC vs Server Actions is less a rivalry than a division of labor. Server Actions are the simplest tool for forms and mutations in a server-rendered Next.js app, tRPC shines when a client-heavy dashboard needs typed queries and caching, and Route Handlers handle everyone else. The non-negotiable part is security: Server Actions are public POST endpoints, so every action and procedure needs its own authentication and ownership check, ideally inside a server-only data access layer. If you are not sure your app does that today, it is worth an afternoon to find out before a user does.`,
  },
  {
    slug: 'saas-plan-limits-and-entitlements',
    title: 'SaaS plan limits and entitlements: data model, server checks, Stripe Entitlements, upgrade prompts and grandfathering',
    description: 'How to enforce SaaS plan limits and entitlements: seats, projects and usage quotas, server-side checks, Stripe Entitlements, soft vs hard limits and grandfathering.',
    date: d,
    keywords: ['SaaS plan limits', 'SaaS entitlements', 'Stripe Entitlements API', 'enforce plan limits SaaS', 'grandfathering SaaS pricing'],
    service: 'saas-mvp-development',
    shortAnswer: 'Enforce SaaS plan limits on the server: store each plan\'s features and numeric limits in your own config, resolve the organization\'s effective entitlements from its plan plus any overrides, and check them inside the same transaction that creates the seat, project or usage. Use Stripe Entitlements to learn which features a customer has paid for, but keep counts and quotas in your own database.',
    takeaways: [
      'Separate feature entitlements (on or off) from numeric limits (seats, projects, monthly quota), because they are checked differently.',
      'Every limit check belongs on the server, inside the same transaction as the write it protects.',
      'Stripe Entitlements maps features to products and fires entitlements.active_entitlement_summary.updated when a customer\'s features change.',
      'Soft limits warn and hard limits block; most SaaS products need both, for different resources.',
      'Grandfathering works best when plans are versioned, so old customers keep their old limits without special-case code.',
    ],
    faqs: [
      { q: 'What is the difference between plan limits and entitlements?', a: 'An entitlement says whether an account can use a feature at all, while a plan limit says how much of something it can use, such as 5 seats or 10,000 API calls a month.' },
      { q: 'Does Stripe enforce plan limits for me?', a: 'No, Stripe Entitlements tells you which features a customer is entitled to based on their subscription, but your app still has to count usage and block or allow actions.' },
      { q: 'Should plan limits be checked in the frontend?', a: 'The frontend can hide buttons and show upgrade prompts, but the real check must run on the server, because any client-side check can be bypassed.' },
      { q: 'What happens to existing customers when I change plan limits?', a: 'If plans are versioned, existing customers stay on their old plan version with its limits until they change plans, which is the usual way to grandfather them.' },
      { q: 'Can Thomas Osayi build plan limits and billing into a SaaS MVP?', a: 'Yes, the SaaS MVP package from $1,200 includes payments, and plan limits, entitlements and upgrade prompts fit within it for a first version.' },
    ],
    sources: [
      { title: 'Entitlements', publisher: 'Stripe Docs', url: 'https://docs.stripe.com/billing/entitlements' },
      { title: 'List all active entitlements', publisher: 'Stripe API Reference', url: 'https://docs.stripe.com/api/entitlements/active-entitlement/list' },
    ],
    body: `Pricing pages are easy to design and surprisingly hard to enforce. "Pro includes 10 projects and 5 seats" sounds like one line of code until you hit the questions behind it: what happens at project 11, what about the customer who downgrades with 14 projects, does an invited but unaccepted member count as a seat, and how do you change the limits next year without angering everyone who signed up under the old ones.
This post is about the enforcement side. If you are still choosing between flat, per-seat, tiered and usage pricing, read "SaaS pricing models compared: flat, per-seat, tiered, usage-based and revenue-based" first. For metered billing itself, "Stripe usage-based billing: meters, meter events, metered prices and the edge cases" covers the Stripe side, and "Feature flags for a SaaS MVP: env flags, database flags, plan entitlements and kill switches" covers flags in general. Here I focus on SaaS plan limits: the data model, the server checks, Stripe Entitlements, soft vs hard limits, upgrade prompts and grandfathering.
## What are plan limits and entitlements?
Entitlements decide whether an account can use a feature at all, and plan limits decide how much of something it can use.
I keep three categories separate, because each is checked differently:
- Feature entitlements: on or off. "Custom domain", "SSO", "API access", "export to CSV".
- Count limits: a ceiling on things that exist. Seats, projects, workspaces, connected stores.
- Usage quotas: a ceiling on things that happen within a period. API calls per month, AI credits, emails sent, storage used.
Feature entitlements are cheap to check, since they are a lookup. Count limits need a count at the moment of creation. Usage quotas need a running counter that resets each billing period, and often feed into billing as overages.
My own product, SQWAD, sells three tiers, Starter at $99 a month, Pro at $399 a month and Scale at $999 a month plus 1%, and each tier unlocks a different set of features. A pricing table like that is the contract your code has to honor.
![SQWAD pricing tiers: Starter $99/month, Pro $399/month, Scale $999/month plus 1%, first month free](/shots/sqwad-home-s4.jpg)
## How should you model plan limits in the database?
Store plans as versioned configuration, give each organization a plan version plus optional overrides, and compute effective entitlements from those two things in one function.
The shape I use:
- plans: id, key (starter, pro, scale), version, stripe price IDs, and a JSON or column set of features and limits, for example seats 5, projects 10, ai_credits_monthly 2,000, custom_domain true.
- organizations: plan_id pointing to a specific plan version, subscription status and current period dates synced from Stripe.
- entitlement_overrides: organization_id, key, value, reason and expiry, for sales deals ("this customer gets 20 seats on Pro") and support goodwill.
- usage_counters: organization_id, metric, period_start, value, for quotas that reset.
Then one server function, getEntitlements for an organization, merges plan and overrides and returns a plain object. Every check in the app goes through it. Keeping limits in config rather than in if statements scattered across the code is what makes pricing changes a data change instead of a code hunt.
Counts for count limits should come from the real tables (members, projects), not a separate counter that can drift, unless the tables are huge.
## How do you check a plan limit on the server?
Check the limit inside the same database transaction that performs the write, so two simultaneous requests cannot both slip under the limit.
A naive check counts projects, compares to the limit, then inserts. Two requests at once can both see 9 of 10 and both insert, leaving 11. The fixes, from simplest:
- Lock the organization row (SELECT ... FOR UPDATE) at the start of the transaction, count, compare, insert, commit. Concurrent creates for the same organization queue up briefly.
- For usage quotas, use a single atomic update that increments the counter only where the value plus the cost stays within the limit, and treat "no row updated" as over quota.
- For seats, count both active members and pending invitations, and decide this rule once in getEntitlements rather than per screen.
Return a specific error the UI can recognize, such as a limit_reached code with the metric, the limit and the current value, so the frontend can show a precise upgrade prompt instead of a generic failure.
Put these checks in your server-side data layer, the same place that checks permissions. In Next.js, that means inside the Server Action or Route Handler path, never only in the component that renders the button.
## What does Stripe Entitlements do, and what does it not do?
Stripe Entitlements maps features to Stripe products and tells your app which features each customer currently has, based on their subscription; it does not count seats or usage for you.
At the time of writing, the flow in Stripe's docs is: create a Feature with a name and a lookup_key (unique among active features), attach features to products, and Stripe creates active entitlements when a customer subscribes. Whenever a customer's entitlements change through a new subscription, upgrade, downgrade or cancellation, Stripe sends the entitlements.active_entitlement_summary.updated webhook with the customer's current list. The summary in the webhook holds at most 10 entitlements, with a URL to fetch the full list when there are more, and a List Active Entitlements endpoint lets you fetch them at any time. Stripe also notes that when you change the features on a product, existing subscriptions pick up the change at the start of the next billing period, and recommends persisting entitlements in your own system.
How I use it:
- Feature entitlements (custom domain, SSO, API access) come from Stripe lookup keys, stored on the organization when the webhook arrives.
- Numeric limits (seats, projects, quotas) live in my plans config, keyed by the plan the subscription points to.
- A nightly or on-demand reconcile calls the list endpoint, in case a webhook was missed.
This keeps Stripe as the source of truth for what was paid for, and your database as the source of truth for what was used.
## Should limits be soft or hard?
Use hard limits where going over costs you money or breaks a promise, and soft limits where blocking would interrupt real work and you would rather sell an upgrade.
- Hard limits: AI credits and anything with a direct cost to you, storage, and features a customer has not paid for. The action is blocked with a clear message.
- Soft limits: seats and projects for paying customers, often with a grace margin (for example 10% or one extra) and a banner asking an admin to upgrade. Some products bill the overage instead.
- Read-only on downgrade: when a customer drops below their current usage, keep existing data visible but block creating more until they are under the limit. Never delete customer data because of a downgrade.
Write the behavior for each metric into the plan config (hard, soft with a margin, or billed overage), so support and engineering read the same rules.
## How should upgrade prompts work?
An upgrade prompt should appear at the moment of the blocked action, say exactly which limit was hit, and offer the smallest plan that solves it.
What works well:
- A usage meter in settings ("8 of 10 projects") so limits are never a surprise.
- Warnings at around 80% for quotas, by email for admins and in-app for everyone.
- At the limit, a modal that names the limit, shows the current plan and the next plan's value for that metric, and links straight to checkout or the billing portal.
- Only admins can upgrade, so for members the prompt should say "ask your admin" and optionally notify them.
> Show locked features in the interface with a small plan badge rather than hiding them. Customers cannot want what they cannot see.
## How do you grandfather existing customers?
Grandfather customers by keeping them on the plan version they bought, so their limits and price stay the same until they choose to change plans.
This is why plans are versioned. When you change Pro from 10 projects at one price to 15 projects at a higher one, you create Pro version 2 with a new Stripe price. Existing organizations keep pointing at Pro version 1. Your getEntitlements function does not care which version it reads, so there is no special-case code. Decide up front what happens when a grandfathered customer upgrades or downgrades (usually they move to the current version) and whether you will ever migrate old versions, with notice. Stripe's docs also note that pricing and entitlement changes may have legal requirements, so check with counsel before changing what existing subscribers receive. This is general information, not legal advice.
## A worked example: a team analytics SaaS
As an illustration, picture a made-up team analytics SaaS with three plans: Free (1 seat, 2 dashboards, no export), Team (5 seats, 20 dashboards, CSV export, 1,000 AI summaries a month) and Business (25 seats, unlimited dashboards, SSO, 10,000 AI summaries).
In Stripe, the founder creates features with lookup keys csv-export and sso and attaches them to the Team and Business products. The plans table stores the numeric limits. A user on Team creates their 21st dashboard; the Server Action locks the organization row, counts 20 dashboards, and returns limit_reached for dashboards. The UI shows "Your Team plan includes 20 dashboards. Business includes unlimited." with an upgrade button for admins. AI summaries use an atomic counter with a hard limit, because each one costs money. Seats are soft, with one extra seat allowed and a banner. A year later, Team version 2 raises dashboards to 30 at a new price, and existing Team customers stay on version 1 untouched.
## The bottom line
SaaS plan limits work when the rules live in versioned plan config, a single server function resolves each organization's entitlements, and every limit check runs inside the transaction it protects. Stripe Entitlements is a good way to know which features a customer has paid for, but counting seats, projects and usage stays your job. Choose hard or soft behavior per metric, prompt for upgrades at the exact moment a limit is hit, and grandfather by plan version instead of by exception. Getting this right in the first version saves a painful rewrite the first time you change your pricing page.`,
  },
];
