// Generated articles, batch 51 (Dec 18 2026). Prices come only from the packages in seo.ts.
// Third-party prices, versions, legal status and facts verified on Dec 18 2026 against the pages listed in each post's sources.
import type { Post } from '../seo';

const d = '2026-12-18';

export const postsGen51: Post[] = [
  {
    slug: 'workos-vs-auth0',
    title: 'WorkOS vs Auth0 (and Clerk) for adding SSO to a B2B SaaS: pricing, trade-offs and a pick per team',
    description: 'WorkOS vs Auth0 for a B2B SaaS adding enterprise SSO, with Clerk as a third option: per-connection pricing at the time of writing, pros, cons and who should pick which.',
    date: d,
    keywords: ['WorkOS vs Auth0', 'WorkOS pricing', 'Auth0 B2B pricing', 'Clerk enterprise SSO pricing', 'enterprise SSO for B2B SaaS'],
    service: 'saas-mvp-development',
    shortAnswer: 'Pick WorkOS when enterprise SSO and SCIM are the main thing you are adding and you want them priced per customer connection ($125 a month each for the first 15 at the time of writing) with free user auth up to 1M monthly active users. Pick Auth0 when you want one mature identity platform with organizations, MFA and several enterprise connections bundled into a plan, starting at $150 a month on B2B Essentials. Clerk is the cheapest of the three for a handful of SSO customers if you already use it for sign-in.',
    takeaways: [
      'At the time of writing, WorkOS charges $125 a month per SSO connection and the same per Directory Sync connection for the first 15, while AuthKit user management is free up to 1M monthly active users.',
      'At the time of writing, Auth0 B2B Essentials starts at $150 a month at 500 MAU with 3 enterprise connections included, and extra connections cost $100 a month each up to 30 in total.',
      "Auth0's free plan includes one enterprise connection and inbound SCIM, which can cover your very first SSO customer.",
      'At the time of writing, Clerk Pro is $25 a month with one SSO connection included and additional connections at $75 a month each for connections 2 to 15.',
      'The real deciding factor is usually where your existing sign-in lives, because moving users between auth providers costs more than any monthly fee difference.',
    ],
    faqs: [
      { q: 'Is WorkOS cheaper than Auth0?', a: 'It depends on the number of enterprise customers: WorkOS is free for user auth but charges $125 a month per SSO connection at the time of writing, while Auth0 bundles 3 connections into a $150 a month B2B Essentials plan, so Auth0 is often cheaper for the first few SSO customers.' },
      { q: 'Can I use WorkOS for SSO and keep my existing auth?', a: 'Yes, WorkOS SSO can sit next to an existing auth system: your app sends enterprise users to WorkOS for the SAML or OIDC handshake and then creates its own session for them.' },
      { q: 'Does Auth0 include SCIM?', a: 'At the time of writing, inbound SCIM is listed on the Auth0 free plan and on the B2B Essentials and Professional plans.' },
      { q: 'Does Clerk support SAML SSO?', a: 'Yes, Clerk sells enterprise SSO connections (SAML, OIDC and EASIE) with one included on Pro and Business, and at the time of writing extra connections cost $75 a month each for connections 2 to 15.' },
      { q: 'Can Thomas Osayi add enterprise SSO to my SaaS?', a: 'Yes, SSO with WorkOS, Auth0 or Clerk fits inside the SaaS MVP package from $1,200 (21 days) for a new product, or the Full SaaS Platform from $3,000 when you also need multi-role access, admin tools and integrations.' },
    ],
    sources: [
      { title: 'WorkOS pricing', publisher: 'WorkOS', url: 'https://workos.com/pricing' },
      { title: 'Auth0 pricing', publisher: 'Auth0 by Okta', url: 'https://auth0.com/pricing' },
      { title: 'Clerk pricing', publisher: 'Clerk', url: 'https://clerk.com/pricing' },
    ],
    body: `The moment a B2B SaaS signs its first larger customer, someone in their IT team asks the same question: do you support SSO? If the answer is no, the deal stalls in security review. That is usually when founders start comparing WorkOS and Auth0, and quickly find that the two products are priced on completely different logic.

I have written separately about what SAML and SCIM are in the posts "SSO and SAML for B2B SaaS" and "SCIM vs SAML", and about general sign-in choices in "Better Auth vs Clerk". This post is narrower: you already know you need enterprise SSO, and you want to know which vendor to pay. I include Clerk as a third option because many Next.js SaaS products already use it for sign-in, and adding its SSO is often the shortest path.

## What is the real difference between WorkOS and Auth0?

WorkOS is built around enterprise features sold per customer connection, while Auth0 is a full identity platform sold as plans with bundled limits.

WorkOS started as an API for enterprise features: SSO, Directory Sync (SCIM), an Admin Portal where your customer's IT admin configures the connection, and audit logs. It later added AuthKit, a full user management and sign-in product. The pricing reflects that history: basic user auth is very cheap, and you pay for each enterprise customer that turns on SSO or SCIM.

Auth0 is the older, broader product. It covers social login, passwordless, MFA, organizations, enterprise connections, actions (hooks that run during login) and a large set of compliance features. You choose a plan by audience (B2C or B2B) and by monthly active users, and each plan includes a number of enterprise connections.

So the question is less "which is better" and more "do I want to pay per enterprise customer, or pay for a platform tier that includes some enterprise customers".

## How much does each option cost at the time of writing?

At the time of writing, WorkOS is free for user auth and $125 a month per SSO connection, Auth0 B2B starts at $150 a month with 3 connections, and Clerk starts at $25 a month with 1 connection.

### WorkOS

- Best for: B2B products where enterprise SSO and SCIM are the main need, especially if you want to keep or build your own user database and only outsource the enterprise handshake.
- Cost range: AuthKit is free up to 1 million monthly active users. SSO is $125 per connection per month for connections 1 to 15, $100 for 16 to 30, $80 for 31 to 50 and $65 for 51 to 100. Directory Sync uses the same tiers. A custom domain is $99 a month, and audit log streaming is $125 a month per SIEM connection.
- Pros: a polished Admin Portal so your customer's IT team sets up their own connection, free staging environments, and clean APIs that work alongside an existing auth system.
- Cons: cost scales linearly with enterprise customers, so five SSO customers with SCIM is already $1,250 a month, and features like custom domains are extra.

### Auth0

- Best for: teams that want one identity platform covering consumer-style login, MFA, organizations and enterprise connections, and that value a long track record.
- Cost range: the free plan covers up to 25,000 MAU and includes one enterprise connection, 5 organizations and inbound SCIM. B2B Essentials is $150 a month at 500 MAU with 3 enterprise connections. B2B Professional is $800 a month at 500 MAU with 5. Extra connections are $100 a month each, up to 30 in total. Prices rise with MAU tiers.
- Pros: a deep feature set, organizations built in, enterprise MFA options, and a free plan that can carry your first SSO customer.
- Cons: plan jumps get expensive as MAU grows, the dashboard and Actions model have a learning curve, and the 30-connection cap on self-service means larger B2B products end up talking to sales.

### Clerk

- Best for: Next.js SaaS products that already use Clerk for sign-in and need SSO for a few customers.
- Cost range: Pro is $25 a month (or $20 billed annually) with 50,000 monthly retained users, one SSO connection and one Directory Sync connection included. Extra SSO connections are $75 a month each for 2 to 15 and $60 for 16 to 100. The Enhanced organizations add-on, with verified domains and custom roles, is $100 a month. Extra directory connections are listed at $75 a month starting January 1, 2027.
- Pros: the lowest entry price of the three, prebuilt React components, and SSO that slots into the same organizations model you already use.
- Cons: fewer enterprise extras than WorkOS (such as its admin-facing setup portal and audit log streaming), and you are tied to Clerk for all sign-in, not just SSO.

## What does a real customer mix cost on each?

Here is an illustration, not a real client: a project management SaaS with about 500 active users, 4 enterprise customers that want SAML SSO, and 2 of those also want SCIM provisioning.

- WorkOS: 4 SSO connections at $125 plus 2 Directory Sync connections at $125 is $750 a month. User auth through AuthKit costs nothing at this size.
- Auth0 B2B Essentials: $150 for the plan with 3 connections, plus 1 extra connection at $100, is $250 a month, with inbound SCIM included on the plan.
- Clerk Pro: $25 for the plan, 3 extra SSO connections at $75 ($225), and once the January 2027 pricing applies, 1 extra directory connection at $75. Add the $100 Enhanced organizations add-on if you need verified domains. That lands between $325 and $425 a month.

At this size Auth0 is the cheapest, Clerk is close, and WorkOS costs the most. The order changes as you grow: Auth0's price climbs with MAU tiers, while WorkOS stays free for users and only climbs with enterprise customers. If your product has few users per customer but many enterprise customers, WorkOS volume tiers start to help. If you have many users and few enterprise customers, WorkOS can end up cheapest.

> Price SSO into your enterprise plan. If one SSO connection costs you $75 to $125 a month, an enterprise tier that is only $50 more than your team tier loses money on every SSO customer.

## How hard is the integration with each?

All three follow the same flow: identify the user's organization by email domain, redirect to the identity provider, and handle the callback to create a session.

With WorkOS, a typical Next.js setup uses AuthKit's middleware, or, if you keep your own auth, an API route that calls the SSO authorization URL for the organization and a callback route that exchanges the code for a profile. You then look up or create the user in your own database and start your own session. The Admin Portal link is generated per organization, so the customer's IT admin can paste in their Okta or Entra ID metadata without emailing you XML files.

With Auth0, you create an enterprise connection per customer (SAML or OIDC), enable it on an Auth0 Organization, and use organization-aware login so users from acme.com land on the right connection. Most of the logic lives in Auth0's dashboard and Actions, which is powerful but means configuration you must document.

With Clerk, you enable the SSO connection on the organization, verify the customer's domain, and Clerk's sign-in component routes matching emails to their identity provider automatically.

Expect one to three days of developer time for the first connection on any of them, including testing with a real Okta or Entra ID tenant. Each later customer should take an hour or less, mostly on their side.

## What mistakes should you avoid when adding SSO?

The common mistakes are not about the vendor at all: they are about account linking, enforcement and offboarding.

- Linking by email without checks. If a user already signed up with a password at acme.com and later signs in through SSO, decide whether to merge the accounts, and only do it for domains the organization has verified.
- Leaving password login open. Many enterprise customers expect SSO to be enforced, so their staff cannot bypass it with an old password. Build a per-organization setting for this.
- Ignoring offboarding. SSO stops new sign-ins, but an existing session may live on. This is where SCIM, or at least short sessions for SSO users, matters. My post "SaaS session management" covers session length and revocation.
- Testing only with one provider. Okta, Entra ID and Google Workspace each send slightly different attributes. Test at least two.

## Which should you pick for your situation?

Choose based on where your sign-in lives today and how many enterprise customers you expect in the next year.

- You already use Clerk: add Clerk SSO. It is the cheapest path and avoids a second auth system. Revisit if you outgrow its enterprise features.
- You use Supabase Auth, Better Auth or your own auth and want to keep it: WorkOS SSO alongside your current system is the cleanest addition, because it does not force you to move users.
- You are starting fresh and plan to sell mostly to enterprises: WorkOS with AuthKit, since user auth is free and the enterprise tooling is its core product.
- You want one vendor for everything, including MFA policies, many organizations and compliance features, and you can afford plan jumps: Auth0.
- You have one enterprise customer asking for SSO and little budget: Auth0's free plan includes one enterprise connection, which can carry you until you know if more are coming.

Switching auth providers later is the expensive part, not the monthly fees, because password hashes, user IDs and sessions all have to move. That is why I weigh "where do users live now" above price differences of a few hundred dollars a month.

## When should you get help?

Get help when SSO is blocking a signed deal, or when you also need SCIM, enforcement and role mapping working on the first try.

A single SSO connection with a vendor's prebuilt flow is a reasonable job for a developer who has done OAuth before. It gets harder when you add domain verification, account linking for existing users, per-organization enforcement, and role mapping from identity provider groups. If you are building the product from scratch, SSO through one of these vendors fits inside my SaaS MVP package (from $1,200, 21 days). For a product that also needs multiple roles, admin tools and integrations, the Full SaaS Platform package starts at $3,000 and takes about 45 days.

## The bottom line

WorkOS, Auth0 and Clerk all handle enterprise SSO well. WorkOS charges per enterprise connection and gives user auth away, which suits enterprise-first products and teams keeping their own auth. Auth0 bundles connections into plans, which is cheaper for the first few SSO customers but grows with users. Clerk is the lowest-cost add-on if you already use it. Decide first where your users will live, then compare the bill for your real number of SSO and SCIM customers, and charge enterprise customers enough to cover it.`,
  },
  {
    slug: 'upstash-vs-redis-cloud',
    title: 'Upstash vs Redis Cloud for a Next.js SaaS on Vercel: rate limiting, caching, queues and cost',
    description: 'Upstash vs Redis Cloud for rate limiting, caching and queues in a Next.js SaaS on Vercel, plus self-hosted Valkey: free tiers, pricing at the time of writing and a pick.',
    date: d,
    keywords: ['Upstash vs Redis Cloud', 'Upstash pricing', 'Redis Cloud free tier', 'Redis for Next.js on Vercel', 'Vercel KV alternative'],
    service: 'saas-mvp-development',
    shortAnswer: 'For a Next.js SaaS on Vercel, Upstash is usually the better default: it speaks HTTP so serverless functions do not exhaust connections, its free tier includes 250 MB and 500K commands a month, and pay as you go is $0.20 per 100K commands at the time of writing. Redis Cloud is the better fit when you need full Redis features, steady high throughput or a long-running worker, with paid plans from $5 a month.',
    takeaways: [
      'Vercel KV is no longer available: Vercel moved existing KV stores to Upstash in December 2024, and new projects install Redis through the Vercel Marketplace.',
      'At the time of writing, the Upstash free tier includes 250 MB of data, 10 GB of bandwidth and 500K commands a month, and pay as you go costs $0.20 per 100K commands.',
      'At the time of writing, the Redis Cloud free plan is 30 MB with 30 connections and 100 operations per second, and Essentials starts at $5 a month for 250 MB.',
      'Rate limiting and caching in serverless functions favor an HTTP-based client, while queue workers that hold open connections favor a classic TCP Redis.',
      'Valkey is the BSD-licensed, Linux Foundation fork of Redis, and self-hosting it only makes sense once you already run servers.',
    ],
    faqs: [
      { q: 'What replaced Vercel KV?', a: 'Vercel KV is no longer offered; Vercel moved existing stores to Upstash Redis in December 2024 and now points new projects to Redis integrations in the Vercel Marketplace.' },
      { q: 'Is Upstash free?', a: 'Upstash has a free tier that, at the time of writing, includes one database with 250 MB of data, 10 GB of monthly bandwidth and 500K commands a month.' },
      { q: 'Can I use Redis Cloud with Vercel serverless functions?', a: 'Yes, with a standard Redis client over TCP from the Node.js runtime, but each function instance opens its own connection, so watch the connection limit, which is 30 on the free plan at the time of writing.' },
      { q: 'Which is cheaper for rate limiting, Upstash or Redis Cloud?', a: 'For a small SaaS, Upstash pay as you go usually costs a few dollars a month or less for rate limiting, while Redis Cloud Essentials starts at a flat $5 a month at the time of writing.' },
      { q: 'Can Thomas Osayi set up Redis for my Next.js app?', a: 'Yes, rate limiting and caching with Upstash or Redis Cloud fit inside the SaaS MVP package from $1,200 (21 days), and a single focused fix on an existing app fits the Quick Fix from $60.' },
    ],
    sources: [
      { title: 'Upstash Redis pricing', publisher: 'Upstash', url: 'https://upstash.com/pricing/redis' },
      { title: 'Redis pricing', publisher: 'Redis', url: 'https://redis.io/pricing/' },
      { title: 'Redis Cloud Essentials plans', publisher: 'Redis', url: 'https://redis.io/docs/latest/operate/rc/subscriptions/view-essentials-subscription/essentials-plan-details/' },
      { title: 'Redis on Vercel', publisher: 'Vercel', url: 'https://vercel.com/docs/redis' },
      { title: 'Valkey history', publisher: 'Valkey', url: 'https://valkey.io/topics/history/' },
    ],
    body: `Almost every SaaS I build on Next.js ends up needing a small, fast key value store. Usually it starts with rate limiting a login or signup route, then grows into caching an expensive query, storing short-lived tokens, or running a simple job queue. On Vercel, the choice almost always comes down to Upstash or Redis Cloud, with self-hosted Valkey as the option for teams that already run servers.

This post compares them for that specific setup. If you only want the rate limiting code, my post "Rate limiting a Next.js API" walks through it. Here I focus on which Redis to pay for, and why the answer depends more on how your code connects than on price.

## What happened to Vercel KV?

Vercel KV no longer exists as a product; existing stores were moved to Upstash Redis in December 2024, and new projects add Redis through the Vercel Marketplace.

This matters because many tutorials still tell you to "create a KV store" in the Vercel dashboard. That button is gone. Vercel's Redis documentation now says to choose a Redis provider in the Marketplace, install the integration, and connect it to your project, at which point Vercel adds the provider's credentials as environment variables. Pull them locally into .env.local with the Vercel CLI and keep that file out of Git.

So on Vercel today, "Vercel's own option" means a Marketplace integration billed through your Vercel account, not a separate Vercel product. Upstash is the provider the old KV stores moved to, and Vercel also announced a native Redis integration with integrated billing back in August 2024. Billing through Vercel is convenient, but the database, its limits and its pricing still come from the provider.

## Why does the connection model matter so much on Vercel?

Serverless functions start and stop constantly, so a database that needs one long-lived TCP connection per client can run out of connections, while an HTTP API does not have that problem.

Classic Redis clients such as ioredis or node-redis open a TCP connection and keep it open. On a normal server that is ideal: one process, one connection pool, millions of commands. On Vercel, each function instance opens its own connection, and during a traffic spike you can have dozens of instances at once. Plans with low connection limits start rejecting new connections.

Upstash offers a REST API alongside the normal Redis protocol, so its SDK sends each command as an HTTP request. Nothing stays open between invocations, and it also works in edge runtimes where raw TCP sockets are not available. The trade-off is a little more latency per command than a warm TCP connection in the same region, which rarely matters for rate limiting or caching.

Redis Cloud speaks the standard Redis protocol over TCP. It works fine from the Node.js runtime on Vercel, but you need to reuse the client across invocations (create it once at module scope) and size your plan for peak concurrent connections, not average traffic.

## How do Upstash, Redis Cloud and Valkey compare on price?

At the time of writing, Upstash bills per command with a free tier, Redis Cloud bills by memory size from $5 a month, and self-hosted Valkey costs whatever your server costs.

### Upstash

- Best for: serverless and edge apps on Vercel, rate limiting, caching, and small to medium workloads with spiky traffic.
- Cost range: free for one database with 250 MB of data, 10 GB of bandwidth and 500K commands a month. Pay as you go is $0.20 per 100K commands and $0.25 per GB of storage, with bandwidth free up to 200 GB a month. Fixed plans start at $10 a month for 250 MB and $20 for 1 GB if you prefer a flat bill. A Prod Pack add-on is $200 a month per database.
- Pros: HTTP access with no connection limits to manage, an official rate limit library, scale to zero pricing, and a Vercel Marketplace integration.
- Cons: per command pricing can surprise you if a bug loops, and it is a Redis-compatible service rather than Redis itself, so check that any less common command you rely on is supported.

### Redis Cloud

- Best for: teams that want official Redis with its modules, steady throughput, or a long-running worker that holds connections.
- Cost range: the free plan is 30 MB with 30 concurrent connections, 100 operations per second and 5 GB of monthly bandwidth. Essentials starts at $5 a month for 250 MB, which raises limits to 256 connections and 1,000 operations per second. Pro, with dedicated deployment, starts at $0.014 an hour with a $200 a month minimum.
- Pros: the real Redis from the company that maintains it, predictable flat pricing, and a path to dedicated clusters and higher availability.
- Cons: TCP connections need care in serverless code, the free plan's 30 connections and 100 operations per second are easy to hit in production, and you pay for memory even when idle.

### Self-hosted Valkey

- Best for: teams that already run a server or container platform (a VPS, Railway, Fly.io or Kubernetes) and want no per command bill.
- Cost range: the software is free under the BSD license. You pay for the server, usually a few dollars a month for a small instance, plus your own time for backups, updates and monitoring.
- Pros: Valkey is a Linux Foundation project forked from Redis 7.2 in 2024 after Redis changed its license, it is protocol compatible with the Redis clients you already use, and you control everything.
- Cons: you are the operations team, and if your app is entirely on Vercel you now have a second platform to secure and keep online.

## What does a realistic month cost?

Here is an illustration with assumed numbers: a B2B SaaS on Vercel handles 300,000 API requests a month, each rate limited, plus 200,000 cache reads and writes.

Assume each rate limit check costs about 3 commands (the real number depends on the algorithm, so measure it in your provider's console). That is roughly 900,000 commands for rate limiting and 200,000 for caching, or 1.1 million in total.

- Upstash pay as you go: 1.1 million commands at $0.20 per 100K is about $2.20 a month, and storage is negligible. Above the free tier, but barely.
- Redis Cloud: the free plan's 100 operations per second ceiling could be fine on average, but peaks and the 30 connection limit are the risk. Essentials at $5 a month removes most of that worry.
- Valkey on a small VPS: a few dollars a month for the server, but that ignores the hours spent maintaining it.

At this scale the bill is not the deciding factor. Fit is.

> Set a monthly budget alert on any per command plan before launch. A retry loop or a crawler hammering an uncached route is how a $2 bill turns into a $200 one.

## Which works best for rate limiting, caching and queues?

Upstash suits rate limiting and caching from serverless functions, while queues with long-running workers suit Redis Cloud or Valkey.

Rate limiting. Upstash's rate limit SDK gives you fixed window, sliding window and token bucket limiters that run over HTTP, including in middleware. This is the path I describe in "Rate limiting a Next.js API". With Redis Cloud you can implement the same logic with INCR and EXPIRE or a small Lua script, but you manage the TCP client yourself.

Caching. Both work. Cache by a clear key such as report:org_123:2026-12, set an expiry on every key, and decide what happens when the cache is empty. Upstash's per command pricing rewards caching only what is slow or expensive. Redis Cloud's flat price rewards caching more freely within the memory you pay for.

Queues. This is where the connection model bites. Libraries such as BullMQ expect a worker process that stays connected to Redis and waits for jobs, which Vercel functions are not designed for. If you need background jobs on Vercel, a hosted queue that calls your API routes over HTTP (Upstash sells one called QStash, and there are other job services) is a better fit than running a Redis-backed worker. If you already run a worker on a server, Redis Cloud or Valkey with BullMQ is a proven setup.

## What mistakes should you avoid?

Most Redis problems in serverless apps come from connection handling, missing expiries, or treating the cache as the source of truth.

- Creating a new Redis client inside every request handler. Create it once at module scope so warm instances reuse it.
- Forgetting expiries. Keys without a TTL pile up until you hit the memory limit, and on Redis Cloud that means an upgrade.
- Storing data you cannot rebuild. Redis is great for counters and caches. Customer records, billing status and anything you would hate to lose belong in Postgres.
- Failing closed by accident. Decide whether a Redis outage blocks requests or lets them through. For login rate limits, many teams fail open with logging. For expensive AI calls, failing closed can be safer.
- Mixing environments. Use separate databases for preview and production, or preview deployments will share rate limit counters and cache entries with real users.

## Which should you choose?

For most Next.js SaaS products on Vercel, start with Upstash, and move to Redis Cloud or Valkey only when a specific need appears.

- Early MVP on Vercel: Upstash free tier, installed through the Vercel Marketplace. Lowest effort, no connection tuning.
- Growing SaaS with spiky API traffic: Upstash pay as you go, or a fixed Upstash plan if you want a flat bill.
- Steady high throughput, Redis modules or a dedicated cluster: Redis Cloud Essentials, then Pro.
- You already run servers and a worker process: self-hosted Valkey or Redis Cloud with BullMQ.
- Regulated data or strict data residency: compare the regions and compliance documents both providers publish before choosing, since that can override everything above.

## When is it worth getting help?

Get help when Redis is part of a launch-critical path, such as login rate limits, billing webhooks or AI cost controls, and you cannot afford to learn by breaking production.

Wiring up a rate limiter on one route is an afternoon. Designing keys, expiries, failure behavior and separate environments across a whole app takes longer. If you are building from scratch, this is part of my SaaS MVP package (from $1,200, 21 days). If you have an existing app with one specific problem, such as a connection error from Redis under load, the Quick Fix package (from $60, 2 days) covers a single bug.

## The bottom line

On Vercel, Upstash is the default choice for rate limiting and caching because it works over HTTP and costs little at small scale: at the time of writing, 500K free commands a month and $0.20 per 100K after that. Redis Cloud is the better choice for full Redis, steady throughput and long-running workers, starting at $5 a month. Self-hosted Valkey makes sense only if you already run servers. Pick by connection model first, price second.`,
  },
  {
    slug: 'saas-cancellation-flow',
    title: 'SaaS cancellation flow: cancel page design, retention offers, pause, Stripe settings and the law in 2026',
    description: 'How to build a SaaS cancellation flow: cancel page design, save offers, pause and downgrade, Stripe portal settings, and where FTC and California rules stand today.',
    date: d,
    keywords: ['SaaS cancellation flow', 'cancellation flow retention offers', 'Stripe customer portal cancellation reasons', 'click to cancel rule 2026', 'California automatic renewal law'],
    service: 'saas-mvp-development',
    shortAnswer: 'A good SaaS cancellation flow lets customers cancel online in a few clicks, asks one optional question about why, offers at most one relevant alternative such as a pause, downgrade or discount next to a clear cancel button, and confirms the end date in writing. Stripe Billing can run most of this through its customer portal cancellation survey and retention rules, and simple, visible cancellation also lines up with California law and current FTC enforcement.',
    takeaways: [
      'The best cancellation flows are short: one optional reason question, at most one targeted offer, a visible cancel button and a confirmation email.',
      'Stripe customer portal can ask for cancellation reasons (at least two standard options, plus up to 25 custom reasons per configuration) and pass them to your app through webhooks.',
      'Stripe retention rules can show a discount, downgrade or pause offer based on the reason chosen, months subscribed or total spend, and each subscription can redeem only one retention discount.',
      'The FTC click-to-cancel rule was vacated by the Eighth Circuit in July 2025, and in March 2026 the FTC published an advance notice to start a new rulemaking, so no replacement rule is final at the time of writing.',
      "California's amended automatic renewal law, in effect since July 1, 2025, requires online cancellation for online sign-ups and a prominent click-to-cancel button whenever a save offer is shown.",
    ],
    faqs: [
      { q: 'Is the FTC click-to-cancel rule in effect?', a: 'No, at the time of writing: the Eighth Circuit vacated it in July 2025, and the FTC restarted rulemaking with an advance notice published in March 2026, though the FTC still enforces existing laws such as ROSCA against deceptive subscription practices.' },
      { q: 'Can I show a retention offer when someone cancels?', a: 'Generally yes, but under California law, if you show a discount or save offer online you must also show a prominent click-to-cancel button at the same time, so the offer cannot block the exit.' },
      { q: 'Should a SaaS cancel immediately or at the end of the billing period?', a: 'Most SaaS products cancel at period end, so the customer keeps access they paid for and you can reactivate them easily before the period ends.' },
      { q: 'Does Stripe store cancellation reasons?', a: 'Yes, reasons collected in the Stripe customer portal appear on the subscription in the Dashboard and arrive in customer.subscription.updated webhook events.' },
      { q: 'Can Thomas Osayi build a cancellation flow into my SaaS?', a: 'Yes, a cancel page, Stripe portal settings and webhook handling fit inside Fix Plus Features from $200 for an existing app, or the SaaS MVP package from $1,200 for a new product.' },
    ],
    sources: [
      { title: 'Add a cancellation page to the customer portal', publisher: 'Stripe', url: 'https://docs.stripe.com/customer-management/cancellation-page' },
      { title: 'Configure retention rules', publisher: 'Stripe', url: 'https://docs.stripe.com/billing/retention/rules' },
      { title: 'FTC seeks public comment in response to advance notice of proposed rulemaking regarding negative option', publisher: 'Federal Trade Commission', url: 'https://www.ftc.gov/news-events/news/press-releases/2026/03/ftc-seeks-public-comment-response-advance-notice-proposed-rulemaking-regarding-negative-option' },
      { title: 'FTC moves to revive click-to-cancel rule following Eighth Circuit vacatur', publisher: 'Crowell and Moring', url: 'https://www.crowell.com/en/insights/client-alerts/clicking-all-the-right-boxes-ftc-moves-to-revive-click-to-cancel-rule-following-eighth-circuit-vacatur' },
      { title: 'California automatic renewal law amendments take effect on July 1, 2025', publisher: 'Cooley', url: 'https://www.cooley.com/news/insight/2025/2025-06-04-california-automatic-renewal-law-amendments-take-effect-on-july-1-2025' },
    ],
    body: `Most founders design the signup flow carefully and treat cancellation as an afterthought, a button that calls the Stripe API and nothing else. That leaves two things on the table: learning why people leave, and keeping the customers who only needed a cheaper plan or a break. It also creates legal risk if cancelling is harder than signing up.

This post covers the cancel page itself: what to show, which offers to make, how to set it up in Stripe, and where the rules stand at the time of writing. Failed payments are a different kind of churn, covered in "Stripe failed payment retries for SaaS". General portal setup is in "Stripe customer portal for a SaaS MVP". Here I stay on voluntary cancellation.

## What should a SaaS cancellation flow include?

A good flow has four steps: an easy-to-find cancel entry point, one optional reason question, at most one relevant alternative, and a clear confirmation.

Put the cancel option where people expect it, under Settings, then Billing or Plan. Hiding it behind a support chat is the fastest way to collect chargebacks and angry reviews.

Then ask one question: why are you leaving? Offer five to seven reasons plus "Other" with a free text box. Keep it optional. Customers who are forced to answer pick a random option, which pollutes the data you wanted.

Based on the answer, show one alternative, if a relevant one exists. Next to it, keep a cancel button that is just as visible as the offer.

Finally, confirm in plain words: "Your plan is cancelled. You keep access until January 18, 2027. You will not be charged again." Send the same message by email. That email prevents most "you charged me after I cancelled" disputes.

## Which retention offers actually make sense?

Match the offer to the reason: a pause for temporary breaks, a downgrade for price, a discount only for long-tenured customers, and nothing for customers who do not need the product.

- "Too expensive": offer the lower plan first. A downgrade keeps the relationship and the data, and costs you less margin than a permanent discount.
- "Not using it right now" or "seasonal business": offer a pause for one to three months. The customer comes back to a ready account.
- "Missing a feature": offer nothing automatically, but capture the feature in the free text and reply personally if it is on your roadmap.
- "Switching to a competitor": ask which one (optional), then let them go gracefully.
- "Too hard to use": offer a short onboarding call if you can staff it.

Discounts are the most overused save. They work best for customers who have paid for many months and cite price, and they teach everyone else that threatening to cancel earns a discount.

When a product has clear tiers, the downgrade offer almost writes itself. SQWAD, my creator program software for Shopify brands, publishes three tiers, which is the kind of ladder that gives a cancelling customer somewhere to step down to.

![SQWAD pricing tiers: Starter $99/month, Pro $399/month, Scale $999/month plus 1%, first month free](/shots/sqwad-home-s4.jpg)

## How do you set this up in Stripe?

Stripe's customer portal can collect cancellation reasons, show what the customer loses, and present targeted offers through retention rules, without custom UI.

In the Dashboard, go to Settings, then Billing, then Customer portal, and expand Cancellations. Turn on "Let customers cancel their subscriptions", then under Cancellation survey turn on "Ask customers why they're canceling". Select at least two reasons from Stripe's list, and add custom reasons if you need them: up to 25 per portal configuration, 100 characters each. Customers can still cancel without choosing one.

To show lost benefits, edit each product in the Product catalog and add a lost benefit variation (up to 80 characters) to its marketing features, such as "Your 12 creator dashboards will be archived."

For offers, use retention rules, under Billing, Retention, Rules. A rule targets specific prices or all prices, and condition branches can check the cancellation reason, months subscribed, total billing spend, subscription status and metadata. Each branch can offer a discount, a downgrade or a pause. Stripe documents a few limits worth knowing: a subscription can redeem only one retention discount, a branch can offer a discount or a downgrade but not both, downgrades switch at the end of the current period, and you cannot use retention rules and the older retention coupons at the same time.

> Use a portal deep link to send customers straight to the cancellation flow from your own Cancel plan button, so the button in your app and the Stripe flow feel like one experience.

## Should you cancel immediately or at period end?

For almost every SaaS, cancel at the end of the paid period, keep access until then, and make reactivation one click.

In the API this is cancel_at_period_end set to true on the subscription. Stripe sends customer.subscription.updated when the flag is set and customer.subscription.deleted when the period actually ends. Your app should show "Cancels on January 18" in the billing page, and a Resume button that sets cancel_at_period_end back to false. Stripe allows that any time before the period ends. After a subscription is fully cancelled it cannot be reactivated, so a returning customer gets a new subscription.

Handle both webhooks. On the updated event, store the cancellation reason and the scheduled end date. On the deleted event, downgrade the account to free or read-only. Do not delete their data immediately: many customers come back within months, and keeping data for a stated retention period is kinder and easier to explain.

Immediate cancellation with a prorated refund makes sense in a few cases, such as accidental purchases, annual plans bought by mistake, or a support goodwill gesture. Stripe's cancel endpoint supports proration and a final invoice for those cases.

## What does the law require at the time of writing?

At the time of writing there is no final federal click-to-cancel rule, but California law and existing federal law both push you toward simple online cancellation. This is general information, not legal advice.

The FTC finalized its "click-to-cancel" amendments to the Negative Option Rule in 2024, but the Eighth Circuit vacated them on July 8, 2025, on procedural grounds. In March 2026, the FTC published an advance notice of proposed rulemaking asking for public comment on negative option practices, including making cancellation difficult, with options ranging from keeping the current rule to readopting parts of the vacated one. I could not find a new proposed or final rule since then. Meanwhile, the FTC continues to bring cases under Section 5 of the FTC Act and the Restore Online Shoppers' Confidence Act (ROSCA).

California's amended automatic renewal law took effect on July 1, 2025. Among other changes, if a consumer signed up online, they must be able to cancel online without obstructive steps. If you show a discount or save offer during online cancellation, you must show a prominent click-to-cancel button at the same time. Other states have their own automatic renewal laws, and B2B coverage varies, so check with a lawyer for your situation, especially if you sell to consumers or small businesses.

The practical rule: cancelling should be as easy as signing up, an offer must never hide the exit, and the customer should get written confirmation.

## What mistakes should you avoid?

The worst cancellation flows lose customers twice: once when they leave, and again through chargebacks and public complaints.

- Requiring a call or chat to cancel a plan bought online.
- Showing three or four offers in a row. One offer, then let them go.
- Making the cancel button grey and small next to a big colourful offer.
- Not sending a confirmation email with the end date.
- Ignoring the reasons. If 40 percent of cancellations say "too expensive", that is a pricing problem, not a save offer problem.
- Forgetting team accounts. In a B2B product, only the account owner or a billing admin should cancel, and other admins should be notified.
- Deleting data on the day of cancellation. Tell customers how long you keep their data and how to export it, then stick to it.

## How do you measure whether the flow is working?

Track three numbers each month: how many people start cancelling, how many accept an offer, and how many of those still pay three months later.

The first number tells you whether the cancel button is findable and whether churn is rising. The second tells you whether your offers fit the reasons people give. The third is the honest one: a discount that delays a cancellation by one month is not a save, it is a cheaper goodbye. Stripe's retention performance reports cover offers accepted through retention rules, and your own database can join the cancellation reasons stored from webhooks with later payments. Read the free text answers too. Ten honest sentences from customers who left often teach more than any chart.

## What does a full flow look like in practice?

Here is an illustration with a made-up product: a scheduling SaaS with Basic at $19 a month and Pro at $49 a month.

A Pro customer clicks Cancel plan in Settings. The app opens the Stripe portal cancellation flow through a deep link. Stripe asks for a reason. If they choose "Too expensive" and have been subscribed more than six months, a retention rule offers a switch to Basic at the end of the period. If they choose "Not using it right now", a different branch offers a three-month pause. Anyone else goes straight to confirmation. The cancel button stays visible throughout.

Your webhook receives customer.subscription.updated, stores the reason and end date, and sends a confirmation email. When the period ends, customer.subscription.deleted moves the account to read-only. Once a month you review the reasons and the offers accepted in Stripe's retention performance reports.

## How long does this take to build?

With Stripe's portal doing the heavy lifting, a solid cancellation flow is one to three days of work, mostly webhooks, emails and testing.

The portal settings take an hour. The time goes into your side: the Cancel plan button and deep link, webhook handlers for updated and deleted events, the "Cancels on" banner and Resume button, the downgrade to read-only, confirmation emails, and test runs with Stripe test clocks. For an existing app, this fits my Fix Plus Features package (from $200, 5 days). For a new SaaS, it is part of the billing work in the SaaS MVP package (from $1,200, 21 days).

## The bottom line

A good SaaS cancellation flow is short and honest: an easy cancel button, one optional reason question, one relevant offer next to a visible cancel option, and a confirmation email with the end date. Stripe's customer portal and retention rules handle the reasons, pause, downgrade and discount offers, and your app handles access through webhooks. At the time of writing the federal click-to-cancel rule is not in force, but California law and ongoing FTC enforcement make easy online cancellation the safe default.`,
  },
  {
    slug: 'stripe-free-trial-without-credit-card',
    title: 'Stripe free trial without a credit card: Checkout settings, trial end behavior, reminder emails and webhooks',
    description: 'How to run a Stripe free trial without a credit card: payment_method_collection if_required, cancel or pause at trial end, trial_will_end webhooks and reminders.',
    date: d,
    keywords: ['Stripe free trial without credit card', 'Stripe payment_method_collection if_required', 'Stripe trial_settings missing_payment_method', 'customer.subscription.trial_will_end', 'Stripe trial reminder email'],
    service: 'saas-mvp-development',
    shortAnswer: 'Create a Checkout Session in subscription mode with payment_method_collection set to if_required and subscription_data.trial_period_days set to your trial length, then set subscription_data.trial_settings.end_behavior.missing_payment_method to cancel or pause. Listen for customer.subscription.trial_will_end, which Stripe sends 3 days before the trial ends, and send the customer to the customer portal or a setup page to add a card.',
    takeaways: [
      'Setting payment_method_collection to if_required on a subscription Checkout Session with a trial lets customers start without entering a card.',
      'trial_settings.end_behavior.missing_payment_method decides what happens at trial end with no card: cancel ends the subscription, pause stops it without invoices, and create_invoice bills and moves it to past_due if unpaid.',
      'Stripe sends customer.subscription.trial_will_end 3 days before a trial ends, and its own reminder email, when enabled, goes out 7 days before.',
      'A paused subscription can be resumed through the API, the customer portal or the hosted invoice page once the customer adds a payment method.',
      'Stripe now labels subscription-level trials as legacy and recommends trial offers for new integrations, but the no-card settings in this post still apply.',
    ],
    faqs: [
      { q: 'Can Stripe Checkout start a trial without collecting a card?', a: 'Yes, set mode to subscription, add subscription_data.trial_period_days, and set payment_method_collection to if_required so collecting payment details is optional.' },
      { q: 'What happens when a Stripe trial ends without a payment method?', a: 'It depends on trial_settings.end_behavior.missing_payment_method: cancel ends the subscription, pause moves it to paused with no invoices, and create_invoice issues an invoice that moves the subscription to past_due if it is not paid.' },
      { q: 'When does Stripe send customer.subscription.trial_will_end?', a: 'Stripe sends it 3 days before the trial ends, or right away if the trial is shorter than 3 days.' },
      { q: 'How long can a Stripe free trial be?', a: 'For trials set with trial_end or trial_period_days, Stripe allows up to 730 days, which is two years.' },
      { q: 'Can Thomas Osayi set up a no-card free trial in my SaaS?', a: 'Yes, Stripe trials, webhooks and reminder emails fit inside the SaaS MVP package from $1,200 (21 days), or Fix Plus Features from $200 when your app already has Stripe working.' },
    ],
    sources: [
      { title: 'Use free trial periods on subscriptions', publisher: 'Stripe', url: 'https://docs.stripe.com/billing/subscriptions/trials/free-trials' },
      { title: 'Using webhooks with subscriptions', publisher: 'Stripe', url: 'https://docs.stripe.com/billing/subscriptions/webhooks' },
      { title: 'Manage compliance requirements for trials and promotions', publisher: 'Stripe', url: 'https://docs.stripe.com/billing/subscriptions/trials/manage-trial-compliance' },
      { title: 'Makes trial offers generally available', publisher: 'Stripe', url: 'https://docs.stripe.com/changelog/endive/2026-09-30/trial-offer-ga' },
    ],
    body: `Asking for a credit card before a free trial filters out casual signups, and not asking lets more people try the product. I covered that strategic choice in "Free trial vs freemium for a SaaS". This post assumes you have decided: no card up front. The question now is how to build it in Stripe so trials convert cleanly, expired trials do not leave a mess, and nobody is charged by surprise.

Everything below is based on Stripe's documentation at the time of writing. Stripe changes its billing API regularly, so check the docs version against your account's API version before copying parameter names.

## How does a no-card free trial work in Stripe?

Stripe creates a real subscription in trialing status with no payment method, and a setting on the subscription decides what happens if no card is added by the time the trial ends.

When you create a subscription with a trial, Stripe does not need a payment method. It creates an invoice for 0 with "Free trial" in the line description, and the subscription status is trialing. Your app should treat trialing as fully active.

When the trial ends, one of two things happens. If the customer has added a payment method, Stripe generates the first real invoice and attempts the charge about an hour later. If they have not, Stripe follows the subscription's trial_settings.end_behavior.missing_payment_method setting. That setting is the heart of a no-card trial.

Stripe checks default_payment_method and default_source on both the subscription and the customer to decide whether a payment method exists, so make sure the card your customer adds is saved as a default. Passing payment_settings.save_default_payment_method set to on_subscription when you create the subscription helps here.

## How do you set it up with Stripe Checkout?

Create a Checkout Session in subscription mode with a trial, set payment_method_collection to if_required, and set the missing payment method behavior inside subscription_data.

The parameters on the Checkout Session are:

- mode: subscription
- line_items: your price ID and quantity 1
- subscription_data.trial_period_days: for example 14
- subscription_data.trial_settings.end_behavior.missing_payment_method: cancel or pause
- payment_method_collection: if_required

With if_required, Checkout only asks for payment details when something is due now. Because the trial makes the first invoice 0, the customer only enters their email and any fields you require. In a Next.js app this lives in a route such as app/api/billing/start-trial/route.ts that creates the session server side with your secret key and redirects to the session URL.

You can also skip Checkout entirely and create the subscription from your server when the user signs up, using the same trial_period_days and trial_settings values on the subscription create call. That gives the smoothest experience, since the user never leaves your app, but you need a Stripe customer for every signup, including spam signups.

> Stripe itself warns that no-card trials attract fake signups. Put account creation, email verification and a CAPTCHA before you create the Stripe customer, not after.

## Should the trial cancel, pause or invoice when it ends?

Use pause if you want an easy path back for late converters, cancel if you want a clean slate, and create_invoice only for sales-led B2B with invoices.

- cancel: the subscription ends at trial end. You receive customer.subscription.deleted. If the customer comes back later, you create a new subscription. Simple, but every late convert starts from scratch in Stripe.
- pause: the subscription moves to paused status and does not cycle or create invoices until resumed. You receive customer.subscription.paused. It can stay paused indefinitely, and when the customer adds a card you resume the same subscription, so history stays in one place.
- create_invoice: Stripe invoices at the end of the trial. If no payment method is provided by the time the invoice finalizes, the subscription moves to past_due. This suits B2B customers who pay by invoice, and is confusing for self-serve users.

For most self-serve SaaS products I use pause. It keeps reporting cleaner ("trials that paused" versus "trials that converted"), and it lets the customer portal show a Start subscription button for a returning user.

As of Stripe API version 2026-09-30.endive, missing_payment_method changed from required to optional on subscription create and update. If you rely on a specific behavior, set it explicitly rather than trusting a default.

## How do you remind people before the trial ends?

Turn on Stripe's trial reminder email, and also handle the customer.subscription.trial_will_end webhook to send your own in-app and email nudges.

Stripe sends customer.subscription.trial_will_end 3 days before a trial ends, or immediately if the trial is shorter than 3 days. In your webhook handler, check whether the subscription has a default payment method. If it does not, email the customer a link to your billing page, where your server creates a customer portal session so they can add a card.

Stripe can also send its own trial ending reminder. Enable it in the Dashboard's subscription and email settings (choose the option that links to a Stripe-hosted page). When enabled, Stripe sends the reminder 7 days before the trial ends, or as soon as the trial starts if the trial is shorter than 7 days. Stripe does not send these in a sandbox, so do not panic when your test account receives nothing.

The card networks have rules for trials that convert into paid plans, and Stripe's trial compliance guide covers them, including reminder emails, a cancellation link and statement descriptor text that marks the end of the trial. Read it before launch.

A simple reminder sequence that works well:

- Day 1: welcome email with the trial end date.
- 7 days before end: Stripe's reminder, or your own.
- 3 days before end (trial_will_end): your email with a direct "Add payment method" link, plus a banner in the app.
- End of trial: if paused, an email that explains what they keep, what they lose and how to restart.

## How do you resume a paused trial?

When the customer adds a card, resume the subscription through the API, the customer portal or the hosted invoice page, and the paid billing period starts.

From your server, call the resume endpoint on the subscription. Setting billing_cycle_anchor to now starts a fresh billing cycle and charges for the first period immediately. You do not have to attach a payment method before calling resume, but the resulting invoice must be paid before the subscription becomes active again, and Stripe voids that invoice after 23 hours if it has no payment method and is not confirmed.

From the customer portal, a paused trial customer sees a Start subscription option, adds a card, and resumes in one step. That is usually the least code. Listen for customer.subscription.resumed and invoice.paid to restore access.

While a subscription is paused, updates that normally create prorations, such as plan changes, do not. If you want to give a paused user a second trial, Stripe requires you to resume the subscription first and then set a new trial.

## Where do Stripe's new trial offers fit in?

Trial offers, generally available since API version 2026-09-30.endive, are Stripe's recommended path for new integrations, and they use the same missing payment method settings.

Stripe's documentation now labels the subscription-level trial (trial_end or trial_period_days) as legacy. Trial offers are reusable objects in the product catalog that define a trial price, a number of billing intervals, and the price to switch to afterward. They apply per subscription item, so you can trial an add-on while billing the base plan normally, and they support paid introductory periods as well as free ones. They require flexible billing mode and cannot be combined with legacy subscription-level trials.

For a simple "14 days free, then Pro" MVP, the legacy trial parameters still work and are documented, and they are what most tutorials show. If you are starting a new integration on the latest API version, or want trials on add-ons, read the trial offers guide and use them instead. Either way, trial_will_end fires before the trial ends and the end behavior settings apply.

## What does a worked example look like?

Here is an illustration with a made-up product: a reporting tool for agencies with a 14-day no-card trial on a $79 a month plan.

A user signs up with email and password, verifies their email, and lands in the app. Your server creates a Stripe customer and a subscription with trial_period_days 14, save_default_payment_method on_subscription, and missing_payment_method pause. Your database stores the subscription ID and status trialing, and the app unlocks Pro features.

On day 7, Stripe's reminder email goes out. On day 11, trial_will_end fires, your handler sees no default payment method, and sends an email with a link to the billing page plus an in-app banner. If the user adds a card through the portal, the first $79 invoice is created at trial end and charged about an hour later. If not, customer.subscription.paused arrives, the app switches to read-only, and the user can restart any time from the portal.

My own product SQWAD shows "first month free" on its pricing, which is the kind of offer this setup supports. I am not describing SQWAD's billing settings here, only the pattern.

![SQWAD pricing page: price follows the revenue creators drive](/shots/sqwad-pricing.jpg)

## What mistakes should you avoid?

Most no-card trial bugs come from trusting redirects instead of webhooks, and from forgetting the paused and deleted states.

- Granting access on the Checkout success page only. Use webhooks (customer.subscription.created, updated, paused, resumed, deleted) to drive access.
- Treating paused as cancelled, or the reverse. Decide what each state means in your app and show it clearly.
- Not saving the card as the default. If the card is attached but not default, Stripe can still treat the subscription as missing a payment method.
- Testing in real time. Use Stripe test clocks to move a subscription through 14 days in seconds.
- Skipping the trial compliance guide before launch.

## The bottom line

A Stripe free trial without a credit card takes three settings: payment_method_collection set to if_required on Checkout, a trial length with trial_period_days, and missing_payment_method set to pause or cancel. Add the customer.subscription.trial_will_end webhook and Stripe's 7-day reminder, drive access from webhooks, and use the customer portal for adding cards and resuming. If you are starting fresh on the newest API version, look at trial offers, which follow the same end-of-trial rules. In my packages this is part of the SaaS MVP build (from $1,200, 21 days), or Fix Plus Features (from $200) if Stripe already works in your app.`,
  },
  {
    slug: 'saas-session-management',
    title: 'SaaS session management: cookies vs JWTs, session length, sign out everywhere and idle timeouts',
    description: 'SaaS session management explained: session cookies vs JWTs, session length, refresh tokens, revoking sessions on password change, active sessions lists and idle timeouts.',
    date: d,
    keywords: ['SaaS session management', 'session cookies vs JWT', 'sign out of all devices', 'session idle timeout', 'revoke sessions on password change'],
    service: 'saas-mvp-development',
    shortAnswer: 'For most SaaS apps, use an opaque session ID in a Secure, HttpOnly, SameSite cookie backed by a sessions table, so you can list and revoke sessions. Set an overall session lifetime and an idle timeout based on risk (NIST suggests no more than 24 hours overall and 1 hour idle at AAL2), revoke other sessions on password change, and give users an active sessions list with a sign out of all devices button.',
    takeaways: [
      'Server-side sessions with an opaque cookie are easier to revoke than stateless JWTs, which stay valid until they expire.',
      'NIST SP 800-63B-4 says reauthentication at AAL2 should happen at least every 24 hours with an inactivity timeout of no more than 1 hour, and at AAL3 within 12 hours with no more than 15 minutes idle.',
      'OWASP recommends regenerating the session ID after login and privilege changes, and enforcing timeouts on the server, not only in the browser.',
      'Revoke all other sessions when a user changes their password or enables two-factor authentication, and keep the current one.',
      'Clerk, Supabase Auth and Better Auth all offer session controls, but some, such as Supabase time-boxed sessions and Clerk custom session lifetimes, need a paid plan.',
    ],
    faqs: [
      { q: 'Should a SaaS use JWTs or session cookies?', a: 'For a typical web SaaS, an opaque session ID in an HttpOnly cookie with a server-side sessions table is simpler to secure and revoke, while short-lived JWTs make sense when many separate services must verify requests without a database lookup.' },
      { q: 'How long should a SaaS session last?', a: 'It depends on risk: many B2B tools use a 7 to 30 day session with sliding renewal, while apps handling sensitive data follow NIST AAL2 guidance of reauthenticating at least every 24 hours with an idle timeout of no more than 1 hour.' },
      { q: 'Should changing a password log out other devices?', a: 'Yes, revoke every other session when the password changes, because the most common reason to change a password is a suspicion that someone else has it.' },
      { q: 'How do I build sign out of all devices?', a: 'Store sessions in a table keyed by user, delete or mark revoked every row for that user except optionally the current one, and make sure every request checks the session against that table.' },
      { q: 'Can Thomas Osayi add session controls to my app?', a: 'Yes, an active sessions page, sign out everywhere and timeouts fit inside Fix Plus Features from $200 for an existing app, or the SaaS MVP package from $1,200 for a new product.' },
    ],
    sources: [
      { title: 'Session Management Cheat Sheet', publisher: 'OWASP', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html' },
      { title: 'NIST SP 800-63B-4: Authenticator assurance levels', publisher: 'NIST', url: 'https://pages.nist.gov/800-63-4/sp800-63b/aal' },
      { title: 'User sessions', publisher: 'Supabase', url: 'https://supabase.com/docs/guides/auth/sessions' },
      { title: 'Session management', publisher: 'Better Auth', url: 'https://better-auth.com/docs/concepts/session-management' },
      { title: 'Clerk pricing', publisher: 'Clerk', url: 'https://clerk.com/pricing' },
    ],
    body: `Sign-in gets most of the attention when people build auth. What happens after sign-in gets much less: how long the session lasts, what happens when a laptop is stolen, whether changing a password actually locks anyone out, and whether a user can see which devices are signed in. That is session management, and it is where many MVPs quietly fall short.

This post is about the session itself. If your problem is a specific Supabase error, read "Supabase JWT expired" instead. If you are adding a second factor, see "How to add two-factor authentication to a SaaS app". Here I cover the design choices that sit underneath both.

## Should you use session cookies or JWTs?

For most web SaaS products, an opaque session ID in a cookie, backed by a sessions table, is the better default because you can revoke it instantly.

There are two broad models. In a server-side session, the browser holds a random ID in a cookie, and the server looks up that ID in a sessions table (or Redis) on each request. Revoking a session means deleting the row. In a stateless token model, the browser holds a signed JWT containing the user ID and an expiry, and the server verifies the signature without a lookup. Revoking a JWT before it expires is hard, because nothing on the server says it is no longer valid.

That is why most stateless setups pair a short-lived access token (often an hour) with a long-lived refresh token stored server side. The access token is fast to verify, and the refresh token is the thing you revoke. Supabase Auth works this way: access tokens default to 1 hour, and refresh tokens never expire on their own but can only be used once, so reusing an old one outside a short grace window revokes the whole session.

My rule of thumb: a single Next.js app talking to one database is well served by database sessions. Use JWTs when several separate services need to verify requests without sharing a database, and accept that revocation takes up to one access token lifetime.

## What should the session cookie look like?

Use a random ID of at least 64 bits of entropy, and set the cookie as Secure, HttpOnly and SameSite, with no personal data inside.

OWASP's Session Management Cheat Sheet and NIST's guidance agree on the basics:

- Generate the ID with a cryptographically secure random generator. OWASP says at least 64 bits of entropy, and 128 bits if you create your own IDs.
- Secure, so the cookie only travels over HTTPS.
- HttpOnly, so JavaScript cannot read it, which limits the damage from cross-site scripting.
- SameSite set to Lax or Strict, which blocks most cross-site request forgery.
- The __Host- prefix, which requires Secure, Path=/ and no Domain attribute, so a subdomain cannot overwrite it.
- Nothing inside the cookie but the opaque ID. No email, no role, no plan.

Do not store session tokens in localStorage. Any script on the page can read it, including a compromised third-party script.

## How long should a session last?

Set two limits: an overall lifetime after which the user must sign in again, and an idle timeout that ends sessions nobody is using. The right values depend on risk.

NIST SP 800-63B-4 gives concrete numbers by assurance level. At AAL1, the overall reauthentication timeout should be no more than 30 days, and an idle timeout is optional. At AAL2, the overall timeout should be no more than 24 hours, and the inactivity timeout no more than 1 hour. At AAL3, the overall timeout shall be no more than 12 hours, and the inactivity timeout should be no more than 15 minutes. OWASP adds common idle ranges of 2 to 5 minutes for high-value applications and 15 to 30 minutes for low-risk ones, enforced on the server.

In practice, I see three tiers in SaaS:

- Low-risk productivity tools: a 30-day session with sliding renewal (the expiry moves forward when the user is active).
- B2B tools with customer data: a 7 to 14 day session, plus per-organization settings so an enterprise customer can shorten it.
- Health, finance or admin consoles: follow AAL2 at least, with 24 hours overall and an idle timeout of an hour or less.

For example, a therapy practice platform like Guardian MindCare, which I built with five roles (therapists, supervisors, trainees, clients and admins), is the kind of product where staff roles deserve shorter sessions than a typical marketing tool. Treat the numbers above as a starting point, not a compliance checklist; if you handle regulated data, confirm your requirements with someone qualified. This is general information, not legal advice.

![Guardian MindCare homepage: Real therapy, in network with your plan, with search by therapy type, insurance and session format](/shots/guardian-home.jpg)

## When should sessions be revoked or rotated?

Rotate the session ID at login and on privilege changes, and revoke other sessions on password changes and security events.

OWASP is clear that the session ID should be regenerated after login and after any change in privilege, such as a password change, a permission change or switching to an admin role. Regeneration prevents session fixation, where an attacker plants a known ID before the user signs in.

Revoke all other sessions when:

- The user changes or resets their password.
- The user turns on two-factor authentication.
- An admin removes the user from an organization or disables their account.
- Your app detects something suspicious, such as a refresh token reused after rotation.

Keep the current session on a password change so the user is not kicked out mid-action. Better Auth makes this explicit: its changePassword call only revokes other sessions when you pass revokeOtherSessions as true, and it is off by default, so check it in your code.

Logout must delete the session on the server, not just clear the cookie. If the server row still exists, a copied cookie still works.

## How do you build an active sessions list and sign out everywhere?

Store a little metadata with each session, show it on a security page, and let the user revoke one session or all of them.

For each session row, store the user ID, created at, last active at, expires at, IP address, a parsed user agent ("Chrome on macOS") and a revoked flag. Update last active at no more than once every few minutes to avoid a database write on every request.

The Security page then shows a list: device, approximate location from IP if you want it, last active time, and a "This device" label on the current one. Each row gets a Sign out button. At the bottom, a Sign out of all other devices button.

Most auth libraries already have this. Better Auth provides listSessions, revokeSession, revokeOtherSessions and revokeSessions. Clerk lists device tracking and revocation on all plans. With Supabase, sign-out can end all sessions, but remember that already issued access tokens stay valid until they expire, which is a property of JWTs generally. That is one reason to keep access tokens short.

The creator sign-in screen below is from TheHoopGang creator portal, which I built for more than 50 creators. Any portal like this, where people sign in from phones they share or lose, benefits from a way to sign out remotely.

![TheHoopGang creator portal sign-in screen](/shots/hoopgang-login.jpg)

> Send an email whenever a new device signs in, with a link straight to the Security page. It turns your active sessions list from a hidden feature into a real defense.

## What do Clerk, Supabase and Better Auth give you?

All three handle the basics, but session length controls and limits sit behind paid plans on the hosted options.

- Clerk: at the time of writing, the free Hobby plan has a fixed 7-day session and no simultaneous sessions. Pro ($25 a month, or $20 billed annually) allows a custom session duration from 5 minutes to 10 years and simultaneous sessions. Device tracking and revocation are on all plans.
- Supabase Auth: access tokens default to 1 hour. Time-boxed sessions (force reauthentication after a set time), an inactivity timeout and single session per user are available only on Pro plans and above, at the time of writing.
- Better Auth: open source, so no plan gates. Sessions default to 7 days, with sliding refresh controlled by updateAge, a freshAge (default 1 day) for sensitive actions that require a recent sign-in, an optional cookie cache, and the list and revoke methods above.

## What does a worked example look like?

Here is an illustration with a made-up product: a B2B invoicing SaaS built on Next.js and Postgres with Better Auth.

Sessions last 14 days with sliding renewal every day of activity. Organization admins can set a shorter limit for their members, and the app enforces a 1-hour idle timeout for the billing admin area by requiring a fresh sign-in (using freshAge) before changing bank details. Password changes call changePassword with revokeOtherSessions set to true. Enabling two-factor revokes other sessions too. A Security page lists sessions with device and last active time, plus Sign out of all other devices. New device sign-ins trigger an email. When an admin removes a member, a server action deletes all of that member's sessions immediately.

## What mistakes should you avoid?

The most common session bugs are small and invisible until someone's account is misused.

- Checking the session only in middleware. Server actions and API routes must verify the session too, because they can be called directly.
- Trusting the cookie's expiry. The browser controls the cookie, so OWASP's advice is to enforce timeouts on the server; check expiry and idle time there on every request.
- Caching the session too long. A cookie cache that holds session data for an hour means a revoked user keeps access for up to an hour.
- Forgetting role changes. When an admin demotes a user, the old role must not live on inside a cached session or JWT claim.
- Never cleaning up. Delete expired session rows on a schedule so the table does not grow forever.

## The bottom line

Good SaaS session management is mostly a set of small, deliberate decisions: opaque cookies with Secure, HttpOnly and SameSite, a server-side sessions table you can revoke, an overall lifetime and an idle timeout matched to risk, rotation at login, revocation on password changes, and an active sessions list with sign out everywhere. Clerk, Supabase and Better Auth cover most of it, with some controls on paid plans. In my packages, adding these controls to an existing app fits Fix Plus Features (from $200, 5 days), and they are part of the SaaS MVP build (from $1,200, 21 days).`,
  },
];
