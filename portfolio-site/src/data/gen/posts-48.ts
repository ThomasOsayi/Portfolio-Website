// Generated articles, batch 48 (Dec 16 2026). Prices come only from the packages in seo.ts.
// Third-party prices, versions and facts verified on Dec 16 2026 against the pages listed in each post's sources.
import type { Post } from '../seo';

const d = '2026-12-16';

export const postsGen48: Post[] = [
  {
    slug: 'stripe-billing-vs-chargebee',
    title: 'Stripe Billing vs Chargebee (and Recurly or Paddle): which subscription billing tool fits your SaaS',
    description: 'Stripe Billing vs Chargebee for SaaS subscriptions, with Recurly and Paddle as alternatives: fees at the time of writing, features, lock-in and a pick per stage.',
    date: d,
    keywords: ['Stripe Billing vs Chargebee', 'Chargebee pricing', 'Stripe Billing pricing', 'Chargebee vs Recurly', 'subscription billing software for SaaS'],
    service: 'saas-mvp-development',
    shortAnswer: 'For most early SaaS products, Stripe Billing is the better starting point: at the time of writing it costs 0.7% of billing volume with no monthly fee and lives inside the same account as your payments. Chargebee earns its place once finance or revenue operations need multiple payment gateways, complex quotes and approvals, or revenue reporting that Stripe does not cover, and at the time of writing its Flow plan starts at 0.80% of monthly billing with no platform fee.',
    takeaways: [
      'At the time of writing, Stripe Billing charges 0.7% of billing volume on pay as you go, on top of normal card processing of 2.9% plus 30 cents for US domestic cards.',
      'At the time of writing, Chargebee sells a Flow plan at 0.80% of monthly billing with no platform fee, or $99 a month plus 0.65%, and its old free Starter tier is gone.',
      'Chargebee sits on top of a payment gateway such as Stripe, so you still pay processing fees to the gateway as well as the Chargebee percentage.',
      'Recurly starts at $249 a month plus 0.9% above the first $40K of monthly billings, which suits subscription businesses with real volume rather than a new MVP.',
      'Paddle is a different model, a merchant of record at 5% plus 50 cents per checkout transaction that also handles sales tax and VAT for you.',
    ],
    faqs: [
      { q: 'Is Chargebee cheaper than Stripe Billing?', a: 'Not on list price for a small SaaS: at the time of writing Stripe Billing is 0.7% of billing volume and Chargebee Flow is 0.80% with no platform fee, and with Chargebee you still pay your gateway for card processing.' },
      { q: 'Can I use Chargebee with Stripe?', a: 'Yes, Chargebee runs on top of a payment gateway and Stripe is one of the gateways it supports, so Stripe processes the cards while Chargebee manages plans, invoices and subscriptions.' },
      { q: 'Does Chargebee still have a free plan?', a: 'At the time of writing Chargebee no longer lists a free Starter tier for billing; its Flow plan charges a percentage of billing from the first dollar, and it mentions a separate startup program you can apply for.' },
      { q: 'When should a SaaS move from Stripe Billing to Chargebee?', a: 'Move when your billing needs approval workflows, quotes, multiple gateways or entities, or revenue reporting that your finance team cannot get from Stripe, not just because revenue grew.' },
      { q: 'Can Thomas Osayi set up subscription billing for my SaaS?', a: 'Yes, Stripe subscriptions, webhooks and the customer portal are part of the SaaS MVP package from $1,200, which covers auth, dashboard, database and payments in 21 days.' },
    ],
    sources: [
      { title: 'Stripe Billing pricing', publisher: 'Stripe', url: 'https://stripe.com/en-us/billing/pricing' },
      { title: 'Stripe pricing', publisher: 'Stripe', url: 'https://stripe.com/pricing' },
      { title: 'Chargebee pricing', publisher: 'Chargebee', url: 'https://chargebee.com/pricing/' },
      { title: 'Recurly plans and pricing', publisher: 'Recurly', url: 'https://recurly.com/plans/' },
      { title: 'Paddle pricing', publisher: 'Paddle', url: 'https://paddle.com/pricing' },
    ],
    body: `Once a SaaS has paying customers, someone eventually asks whether Stripe is "enough" for billing or whether the company should buy a dedicated subscription tool like Chargebee. The question usually comes from a founder who heard that serious companies use Chargebee, or from a new finance hire who wants invoices, credit notes and revenue reports in one place.
This post compares Stripe Billing and Chargebee directly, with Recurly and Paddle as the other options worth knowing. It is about the subscription and invoicing layer. If you are still choosing who processes payments and handles tax, "Stripe vs Paddle vs Lemon Squeezy for SaaS billing" covers that decision, and if you already run Stripe Billing and want customers to manage their own plans, "Stripe customer portal for a SaaS MVP" walks through the setup.
## What is the actual difference between Stripe Billing and Chargebee?
Stripe Billing is the subscription feature set built into your Stripe payments account, while Chargebee is a separate billing platform that sits on top of a payment gateway and manages plans, invoices and subscriptions across it.
With Stripe Billing, products, prices, subscriptions, invoices and payments all live in one account. Your app creates a Checkout Session or a Subscription, Stripe charges the card, and webhooks such as customer.subscription.updated and invoice.paid tell your app what changed. There is no second system to keep in sync.
With Chargebee, the subscription record lives in Chargebee and the card charge happens in a gateway you connect, which can be Stripe, Braintree, Adyen or others. Your app talks to Chargebee's API and listens to Chargebee's webhooks, and Chargebee talks to the gateway. That extra layer is the whole point: it lets you change gateways, run several at once, and give finance a tool built around invoices, approvals and revenue rather than around payments.
The practical consequence is that Chargebee adds a cost and a moving part, and pays for itself only when you need what that layer offers. For a product with one plan, one currency and one founder, Stripe Billing already does the job.
## What do they cost at the time of writing?
At the time of writing, Stripe Billing costs 0.7% of billing volume on pay as you go, and Chargebee's Flow plan costs 0.80% of monthly billing with no platform fee or $99 a month plus 0.65%.
Both of those percentages sit on top of card processing. Stripe's standard US price is 2.9% plus 30 cents per successful domestic card charge at the time of writing, and if you run Chargebee on a Stripe gateway you pay that to Stripe as well.
### A worked example
Here is an illustration, not a real client: a SaaS billing $20,000 a month across 400 customers at $50 each.
- Stripe Billing pay as you go: 0.7% of $20,000 is $140 a month.
- Chargebee Flow pay as you go: 0.80% of $20,000 is $160 a month, plus gateway fees.
- Chargebee Flow with the $99 commitment: $99 plus 0.65% of $20,000, so $229 a month. Chargebee's own page marks the breakeven between the two Flow options at about $66K of monthly billing.
- Recurly Starter: $249 a month, since the first $40K of monthly billings carries no percentage.
- Paddle: 5% plus 50 cents on each of 400 charges is $1,200 a month, but that figure includes card processing and sales tax handling, which the others do not.
Card processing on Stripe for the same month would be roughly $700 on top of the Stripe Billing, Chargebee or Recurly fee. The billing fee is the smaller number in every case except Paddle, which is why features should decide this, not a tenth of a percentage point.
## Stripe Billing: what is it best for?
Stripe Billing is best for SaaS products that already take payments on Stripe and want subscriptions, invoices and trials without adding another vendor.
- Best for: MVPs, solo founders and small teams with one or a few plans, monthly and annual pricing, usage or seat billing.
- Cost range: 0.7% of billing volume on pay as you go at the time of writing, plus processing. Stripe also sells annual Billing plans for larger volumes.
- Pros: one account for payments and billing, a hosted customer portal, Smart Retries for failed payments, usage-based billing with meters, Stripe Tax as an add-on, and the deepest documentation and community support of any option here.
- Cons: approval workflows, quotes for sales-led deals and revenue recognition are thinner or cost extra, you are tied to Stripe as the processor, and finance teams used to dedicated billing tools sometimes find the reporting basic.
I use Stripe for SQWAD, the creator program software I built for Shopify brands. Its pricing has three tiers that move with the revenue creators drive, and the tier logic lives in the app while Stripe holds the subscriptions and charges. That split is enough for a product at this stage, and it keeps billing in one dashboard.
![SQWAD pricing tiers: Starter $99 a month, Pro $399 a month, Scale $999 a month plus 1%, first month free.](/shots/sqwad-home-s4.jpg)
## Chargebee: what is it best for?
Chargebee is best for subscription businesses where finance and revenue operations, not only developers, own billing, and where the company needs more than one gateway, entity or sales motion.
- Best for: B2B SaaS with a sales team issuing quotes, companies selling in several regions through different gateways, and teams that want dunning, invoicing and revenue reporting managed by non-developers.
- Cost range: at the time of writing, Flow at 0.80% of monthly billing with no platform fee, or $99 a month plus 0.65%, with Enterprise quoted by sales. Gateway processing is extra.
- Pros: gateway independence, so you can switch or add processors without rebuilding subscriptions; strong no-code configuration of plans, coupons and dunning; quotes and approvals; separate products for CPQ and revenue recognition; a large usage event allowance on Flow.
- Cons: a second system to integrate and keep in sync with your app, two sets of fees, a percentage from the first dollar now that the free Starter tier has gone, and features you will not use at MVP stage.
Chargebee also has a startup program on its site that you can apply for, so check that before you rule it out on price.
## Recurly or Paddle as a third option?
Recurly is a credible alternative to Chargebee for larger subscription businesses, and Paddle is a different category altogether because it acts as the merchant of record.
### Recurly
- Best for: subscription companies with steady volume, especially consumer subscriptions, that care about churn and failed payment recovery.
- Cost range: at the time of writing, Starter is $249 a month plus 0.9% of billing volume, with the first $40K of monthly billings included, and a 90-day free trial. All-Access has a $1M billing volume minimum.
- Pros: mature dunning and recovery tools, gateway flexibility, solid subscription analytics.
- Cons: a monthly floor that is steep for a new product, and the same second-system integration cost as Chargebee.
### Paddle
- Best for: founders selling software globally who would rather not register for sales tax and VAT themselves.
- Cost range: 5% plus 50 cents per checkout transaction at the time of writing, including processing.
- Pros: Paddle is the seller of record, so it calculates, collects and remits sales tax and VAT for you.
- Cons: a higher effective rate on low-priced plans, less control over checkout and customer data, and a different integration model from Stripe.
## How do you integrate each one with your app?
Integration follows the same shape for all of them: create customers and subscriptions through the API or a hosted checkout, then trust webhooks, not redirects, to update your database.
With Stripe Billing, a typical Next.js setup has an API route that creates a Checkout Session, a webhook route at something like app/api/stripe/webhook/route.ts that verifies the signature with STRIPE_WEBHOOK_SECRET, and a subscriptions table keyed by the Stripe customer ID. The plan a user is on comes from that table, updated by customer.subscription.created, customer.subscription.updated and customer.subscription.deleted.
With Chargebee, the shape is the same but the events come from Chargebee: subscription_created, subscription_changed, subscription_cancelled, payment_failed. Chargebee offers hosted pages and a self-serve portal, so you can avoid building checkout forms. The extra work is keeping the gateway, Chargebee and your own database consistent, and testing what happens when a webhook arrives twice or out of order.
> Whichever tool you pick, store the billing provider's IDs on your own customer and subscription rows, and make every webhook handler idempotent. That one habit makes a later migration possible.
## How hard is it to switch later?
Switching billing tools is possible but never free, because active subscriptions, saved cards and renewal dates all have to move without double charging anyone.
Moving from Stripe Billing to Chargebee is the gentler path when Stripe stays as the gateway: you migrate the customers and subscriptions into Chargebee (agree the import process with its team before you start), and the saved payment methods can stay in Stripe. You still need to change every webhook handler, re-test proration and trials, and run both systems in parallel for a renewal cycle.
Moving off Paddle is harder, because Paddle is the merchant of record and holds the payment details. Expect a card migration request through support, or asking customers to re-enter cards. Moving between gateways under Chargebee or Recurly is the scenario those tools were built for, which is part of what you pay for.
The cheapest insurance is the one in the tip above: keep your own subscriptions table as the source of truth for entitlements, so the app checks "is this account on Pro" against your database, and the billing tool only updates that row. "SaaS plan limits and entitlements" goes deeper on that pattern.
## Which should you choose at each stage?
For most products the honest sequence is Stripe Billing first, then a dedicated tool only when a specific need appears that Stripe does not meet.
- Pre-launch or MVP: Stripe Billing. Lowest cost, fewest moving parts, and the fastest path from sign-up to paid. If tax registration worries you more than fees, look at Paddle instead.
- Early traction, self-serve: still Stripe Billing, with the customer portal, Smart Retries and Stripe Tax if you need it.
- Sales-led B2B with quotes, contracts and approvals: Chargebee is worth a serious look, especially when finance wants to run billing without filing tickets for developers.
- Multiple regions, gateways or legal entities: Chargebee or Recurly, because gateway independence is their core strength.
- High-volume consumer subscriptions where recovery of failed payments drives revenue: compare Recurly and Chargebee side by side with your real numbers.
If you are unsure, the signal to move is a list of concrete problems, such as "we cannot issue a quote", "we need a second gateway in Europe" or "finance rebuilds the revenue report by hand every month". If you cannot write that list, you do not need the second system yet.
## The bottom line
Stripe Billing and Chargebee solve overlapping problems for different stages. Stripe Billing is the cheaper, simpler default for an MVP or a self-serve SaaS, and keeps payments and subscriptions in one account. Chargebee makes sense when billing becomes a finance and operations problem, with quotes, approvals, multiple gateways or revenue reporting, and its cost at the time of writing is close enough to Stripe's that features, not fees, should decide. Recurly fits larger subscription businesses with volume, and Paddle fits founders who want someone else to be the merchant of record. Whatever you pick, keep your own subscription table, verify every webhook, and design the integration so you could move later.`,
  },
  {
    slug: 'planetscale-vs-neon',
    title: 'PlanetScale vs Neon for a SaaS: Postgres and MySQL options, pricing, branching and Vercel',
    description: 'PlanetScale vs Neon compared as they are now: PlanetScale Postgres and Vitess, Neon serverless Postgres, pricing, branching, drivers, Vercel and which to pick.',
    date: d,
    keywords: ['PlanetScale vs Neon', 'PlanetScale Postgres pricing', 'Neon pricing', 'Neon branching', 'PlanetScale branching'],
    service: 'saas-mvp-development',
    shortAnswer: 'Pick Neon if you want serverless Postgres that scales to zero, has a free plan, branches your data instantly for every preview deployment and bills through Vercel. Pick PlanetScale if you want always-on Postgres or MySQL-compatible Vitess with predictable instance pricing, high availability from $15 a month at the time of writing, and a path to very large scale, and you do not need a free tier.',
    takeaways: [
      'PlanetScale now sells both Postgres and Vitess (MySQL-compatible), while Neon is Postgres only.',
      'At the time of writing, PlanetScale has no free plan, with single-node Postgres from $5 a month, three-node high availability from $15 and Vitess from $39.',
      'At the time of writing, Neon has a free plan with 100 CU-hours per project and usage pricing on Launch at $0.106 per CU-hour and $0.35 per GB-month of storage.',
      'Neon branches copy schema and data instantly with copy-on-write, while a new PlanetScale Postgres branch starts empty unless you restore a backup into it.',
      'Neon has a Vercel-managed integration that bills through Vercel and can create a database branch for each preview deployment.',
    ],
    faqs: [
      { q: 'Does PlanetScale have a free plan?', a: 'No, at the time of writing PlanetScale says it does not offer a free plan, and its cheapest option is single-node Postgres starting at $5 a month.' },
      { q: 'Is PlanetScale Postgres or MySQL?', a: 'Both: PlanetScale offers Vitess, which is MySQL-compatible, and PlanetScale Postgres, plus Neki for horizontally sharded Postgres.' },
      { q: 'Can I use the Neon serverless driver with PlanetScale?', a: 'Yes, PlanetScale documents support for the Neon serverless driver against PlanetScale Postgres in both HTTP and WebSocket modes, while its own @planetscale/database driver works only with Vitess.' },
      { q: 'Is Neon cheaper than PlanetScale?', a: 'For a small app that sits idle much of the day, Neon is usually cheaper because compute scales to zero and you pay per CU-hour, while PlanetScale bills for an always-on instance from $5 a month.' },
      { q: 'Can Thomas Osayi set up the database for my SaaS MVP?', a: 'Yes, choosing and setting up the database, schema and migrations is part of the SaaS MVP package from $1,200, which covers auth, dashboard, database and payments.' },
    ],
    sources: [
      { title: 'PlanetScale pricing', publisher: 'PlanetScale', url: 'https://www.planetscale.com/pricing' },
      { title: 'PlanetScale plans', publisher: 'PlanetScale', url: 'https://planetscale.com/docs/planetscale-plans' },
      { title: 'Branching (Postgres)', publisher: 'PlanetScale', url: 'https://planetscale.com/docs/postgres/branching' },
      { title: 'Neon pricing', publisher: 'Neon', url: 'https://neon.com/pricing' },
      { title: 'Vercel-Managed integration', publisher: 'Neon', url: 'https://neon.com/docs/guides/vercel-native-integration' },
    ],
    body: `If you last looked at PlanetScale a few years ago, you remember a MySQL company with a generous free tier. Neither part is the full picture any more. PlanetScale now sells Postgres as well as its Vitess (MySQL-compatible) product, has no free plan, and starts at a few dollars a month. Neon, meanwhile, has become the default Postgres option inside Vercel and is now part of Databricks.
So the comparison founders are really making is between two managed Postgres services with very different models: PlanetScale's always-on instances and Neon's serverless compute that scales to zero. This post covers both as they are at the time of writing, plus PlanetScale's MySQL side for teams that need it. If you are weighing Neon against a backend platform with auth and storage built in, "Neon vs Supabase for a SaaS MVP" is the better read.
## What is the core difference between PlanetScale and Neon?
PlanetScale runs your database on dedicated, always-on instances with replicas, while Neon separates storage from compute and starts and stops compute on demand.
On PlanetScale, you pick a cluster size and it runs all month. The Postgres single-node option is for development and low traffic, the high availability option gives you one primary and two replicas across three availability zones, and Metal puts the database on local NVMe drives for performance. You are paying for capacity whether or not anyone is using it, which also means no cold starts.
On Neon, your data sits in a shared storage layer and compute is measured in CU-hours. When nobody queries the database for five minutes, compute can suspend and the bill for compute stops. The next query wakes it, which adds a short delay on the first request. Paid plans let you change or disable that suspend timer.
That difference shapes everything else: pricing, branching and how each behaves in a serverless app.
## What do PlanetScale and Neon cost at the time of writing?
At the time of writing, PlanetScale starts at $5 a month for single-node Postgres with no free plan, and Neon has a free plan plus usage pricing from $0.106 per CU-hour on Launch.
### PlanetScale
- Postgres single node: from $5 a month.
- Postgres high availability (primary plus two replicas across three zones): from $15 a month.
- Postgres Metal on local NVMe: from $50 a month.
- Vitess (MySQL-compatible): from $39 a month.
- Postgres development branches: $5 a month each, billed for the time they run.
- Storage: 10 GB included; extra storage varies by region and type for Postgres.
### Neon
- Free: $0, with 100 CU-hours per project, 1 GB of storage per project, 10 branches per project and scale to zero that cannot be turned off.
- Launch: $0.106 per CU-hour and $0.35 per GB-month of storage, 10 branches per project then $1.50 per branch-month, no monthly minimum.
- Scale: $0.222 per CU-hour with the same storage price, more projects and branches, and configurable scale to zero.
### A worked example
As an illustration, take a B2B SaaS used during working hours with a 5 GB database. If Neon compute runs about 300 hours a month at 0.5 CU, that is 150 CU-hours, roughly $16, plus about $1.75 of storage, so under $20 a month on Launch. On PlanetScale, the same app could start on single-node Postgres from $5 a month, or high availability from $15, plus $5 a month for each development branch you keep running. Real numbers depend on the size you need, so run your own usage through both calculators.
## Do you need Postgres or MySQL?
For a new SaaS, choose Postgres unless you already have a MySQL codebase or team, and both providers can serve you; only PlanetScale serves MySQL.
Most modern tooling for Next.js apps assumes Postgres first: Prisma and Drizzle support both, but row level security, JSONB, extensions like pgvector and most tutorials are Postgres. That is why PlanetScale's move into Postgres matters. You no longer have to choose MySQL to get PlanetScale's operations model.
If you are on MySQL already, Neon is not an option and PlanetScale Vitess is the one to evaluate. Vitess brings its own strengths, including deploy requests for schema changes that apply without locking tables, and horizontal sharding. It also has its own rules for schema changes, so read its compatibility docs before you migrate an existing schema.
PlanetScale also lists Neki, its horizontally sharded Postgres, for workloads that outgrow a single primary. Few MVPs need that, but it is part of why some teams start on PlanetScale: the ceiling is high.
## How does branching compare?
Neon branches are instant copy-on-write copies of schema and data, while PlanetScale Postgres branches are isolated databases that start empty unless you restore a backup into one.
On Neon, creating a branch from main gives you a full copy of the current data in seconds, without copying the bytes until something changes. That makes it practical to give every pull request its own database with realistic data, test a migration against a copy of production, then throw the branch away. Free includes 10 branches per project.
On PlanetScale Postgres, a branch created from the Branches page does not include schema or data at the time of writing. To get a populated branch, you restore a backup to a new branch, which brings both schema and data. Postgres branches also do not use deploy requests: you run the DDL on a development branch, test, then apply the same change to production yourself, because there is no automated merge of schema changes. On Vitess, deploy requests do exist and are one of PlanetScale's best features.
> Whichever you choose, keep schema changes in migration files in your repo, generated by Prisma or Drizzle, and run them in CI. Branches are for testing those migrations, not a replacement for them.
## How do they work in serverless functions and edge runtimes?
Both work from Vercel functions with a pooled connection string, and both can be queried over HTTP with the Neon serverless driver, which PlanetScale also documents for its Postgres.
Neon's driver, @neondatabase/serverless, sends each query as an HTTP request by default, which is the fastest choice for single queries, and switches to WebSockets when you need interactive transactions or compatibility with node-postgres. It needs Node.js 19 or later.
PlanetScale documents using that same Neon driver against PlanetScale Postgres, in HTTP or WebSocket mode, with some configuration of the endpoint and a note about extra latency in WebSocket mode. On Vercel specifically, its docs suggest the standard pg driver through PgBouncer on port 6432 instead. PlanetScale's own @planetscale/database driver works only with Vitess databases.
Connection limits matter more than driver choice. Serverless functions open many short connections, so use the pooled connection string on both providers. "Too many connections in Postgres on serverless" explains the failure you get if you do not.
## How do they integrate with Vercel?
Neon has a Vercel-managed integration that creates the database, bills through your Vercel invoice and can branch the database for every preview deployment; with PlanetScale you add the connection string to Vercel yourself.
Installing Neon from the Vercel Marketplace injects DATABASE_URL (the pooled PgBouncer string) and DATABASE_URL_UNPOOLED (direct) into your project. With preview branching on, each Git branch that gets a preview deployment gets its own copy-on-write Neon branch, and those branches are removed when the deployments are. Vercel keeps preview deployments for six months by default, so set a shorter retention if branches pile up.
Vercel's storage docs name Neon, Prisma Postgres, Supabase and AWS Aurora Postgres as Postgres options. I could not confirm a native PlanetScale integration that bills through Vercel at the time of writing, so plan on creating the database in PlanetScale's dashboard and setting DATABASE_URL in Vercel's environment variables for production and preview. That is five minutes of work, but you lose the automatic database per preview.
## Which should you pick for your stage?
For most new Next.js SaaS products on Vercel, Neon is the easier start, and PlanetScale is the better fit when you want always-on capacity, replicas from day one or MySQL.
- Validating an idea or building an MVP with little traffic: Neon. The free plan and scale to zero keep the bill near zero until people use the product.
- A team that relies on preview deployments with realistic data: Neon, for instant branches and the Vercel integration.
- A B2B product where the first request of the morning must not wait for a cold start, or where high availability matters from launch: PlanetScale Postgres high availability, at the time of writing from $15 a month.
- An existing MySQL app: PlanetScale Vitess.
- A product that expects very large write volume: PlanetScale, with Metal or Neki on the roadmap, but prove the need first.
TheHoopGang's creator portal, which I work on as a software engineer, runs on Next.js, TypeScript, Prisma and Postgres. With Prisma the provider is mostly a connection string, which is the real point: on either service, keeping your schema in migrations means you can move later. "Prisma vs Drizzle for a SaaS MVP" covers the ORM side of that decision.
## What mistakes should you avoid with either one?
The common mistakes are the same on both: using the direct connection string from serverless code, skipping restore tests, and letting branches and environments drift.
- Using the unpooled string in Vercel functions, then hitting connection limits under load.
- Assuming a branch is a backup. Branches share history with their parent; test a real restore. "How to back up your Supabase or Firebase database (and test the restore)" covers the habit, and it applies here too.
- Making schema changes by hand in the console on production, then forgetting to apply them to the branch your next migration was generated against.
- On Neon, leaving scale to zero on for a product where the first request must be fast, or turning it off on a hobby project and paying for idle compute.
- On PlanetScale, leaving development branches running at $5 a month each when nobody uses them.
## The bottom line
PlanetScale and Neon are both good managed Postgres services, built on different ideas. Neon is serverless: a free plan, usage pricing, compute that scales to zero, instant copy-on-write branches and a Vercel integration that bills through Vercel and branches per preview. PlanetScale is always on: no free plan, instances from $5 a month at the time of writing, high availability from $15, Metal and Neki for scale, and Vitess if you need MySQL. For a typical Next.js MVP on Vercel I would start on Neon, keep migrations in the repo and use the pooled connection string, and move to PlanetScale when steady traffic or availability needs make an always-on instance the better deal.`,
  },
  {
    slug: 'add-two-factor-authentication-to-saas',
    title: 'How to add two-factor authentication to a SaaS app: TOTP, passkeys, SMS, recovery codes and per-org enforcement',
    description: 'How to add two-factor authentication to a SaaS app: TOTP, passkeys, SMS risks, recovery codes, per-org enforcement and what Clerk, Supabase and Better Auth offer.',
    date: d,
    keywords: ['add two-factor authentication to a SaaS app', 'SaaS 2FA', 'TOTP authenticator app', 'passkeys for SaaS', 'recovery codes', 'enforce MFA per organization'],
    service: 'saas-mvp-development',
    shortAnswer: 'Offer an authenticator app (TOTP) as the default second factor, offer passkeys as the phishing-resistant option, issue one-time recovery codes at enrollment, and treat SMS as a fallback rather than the main method. Enforce the second factor on the server, at the session or database level, and let organization admins require it for their members.',
    takeaways: [
      'NIST SP 800-63B-4 says verifiers shall offer at least one phishing-resistant option at AAL2, and TOTP codes are not phishing resistant, so passkeys belong in the plan.',
      'NIST treats SMS and voice codes as a restricted authenticator, which means you must offer an alternative to every user and weigh risks such as SIM swaps.',
      'Recovery codes are one-time secrets shown once at enrollment, stored hashed, and regenerated as a full new set when the user asks.',
      'Enforcement belongs on the server: a session claim such as Supabase aal2 or a Clerk setting, not a hidden button in the interface.',
      'At the time of writing, Clerk includes MFA and passkeys on Pro, Supabase includes TOTP and charges an add-on for phone MFA, and Better Auth ships TOTP, OTP, backup codes and passkeys as plugins.',
    ],
    faqs: [
      { q: 'Is SMS two-factor authentication good enough for a SaaS app?', a: 'SMS is better than no second factor, but NIST classes it as restricted because of SIM swap and number porting risks, so offer an authenticator app or passkey and keep SMS as a fallback.' },
      { q: 'Do passkeys count as two-factor authentication?', a: 'A passkey combines something you have (the device key) with a local unlock such as a fingerprint or PIN, and NIST allows syncable authenticators like passkeys at AAL2 when their requirements are met.' },
      { q: 'How many recovery codes should I give users?', a: 'Ten single-use codes is a common choice, but the number matters less than storing them hashed, showing them once and letting users regenerate a full new set.' },
      { q: 'Should 2FA be required for every user?', a: 'Not always: many SaaS apps make it optional for individuals, then let organization admins require it for their workspace and require it for your own staff and admin accounts.' },
      { q: 'Can Thomas Osayi add 2FA to an existing SaaS app?', a: 'Yes, adding a second factor to an app whose core features already work fits the Finish and Launch package from $600, and a new build with multi-role security fits the Full SaaS Platform from $3,000.' },
    ],
    sources: [
      { title: 'NIST SP 800-63B-4: Authentication and Authenticator Management', publisher: 'NIST', url: 'https://pages.nist.gov/800-63-4/sp800-63b.html' },
      { title: 'SP 800-63B Appendix B: Syncable Authenticators', publisher: 'NIST', url: 'https://pages.nist.gov/800-63-4/sp800-63b/syncable' },
      { title: 'Multi-Factor Authentication', publisher: 'Supabase', url: 'https://supabase.com/docs/guides/auth/auth-mfa' },
      { title: 'Clerk pricing', publisher: 'Clerk', url: 'https://clerk.com/pricing' },
      { title: 'Two-Factor Authentication plugin', publisher: 'Better Auth', url: 'https://better-auth.com/docs/plugins/2fa' },
    ],
    body: `Two-factor authentication usually arrives on a SaaS roadmap because a customer asks for it. A security questionnaire from a bigger prospect has a line that says "Does your product support MFA?", or an admin wants to require it for everyone in their workspace. Either way, the founder needs to ship it without locking out existing users or creating a support queue of people who lost their phone.
This post is about adding a second factor to an app that already has sign-in. If you are still choosing the first factor, "Magic link vs password login" covers passwords, email codes and passkeys as the primary sign-in, and "Better Auth vs Clerk" compares the two libraries most Next.js teams consider. Here I cover which second factors to offer, how recovery should work, how to enforce it per organization, and what each common auth provider gives you.
## Which second factors should a SaaS app offer?
Offer an authenticator app (TOTP) as the default, passkeys as the phishing-resistant option, recovery codes for every enrolled user, and SMS only as a fallback.
The reasoning comes straight from NIST SP 800-63B-4, the current US federal guidance on authentication. Two lines in it matter most for a SaaS product. First, at AAL2 (the level that means "multi-factor") verifiers shall offer at least one phishing-resistant authentication option. Second, OTP authentication, which includes authenticator app codes, is not phishing resistant, because a fake login page can ask for the code and replay it.
So a sensible lineup looks like this:
- TOTP via Google Authenticator, 1Password, Authy or any compatible app: free to run, works offline, familiar to most users.
- Passkeys (WebAuthn): phishing resistant, because the browser only releases the credential to the real domain.
- Recovery codes: one-time codes for when the user loses their device.
- SMS or email codes: optional fallback, with the risks explained below.
You do not need to be a federal system to follow this. It is simply the best public description of which factors stop which attacks.
## Why is SMS the weakest option?
SMS codes can be intercepted through SIM swaps, number porting and phishing, which is why NIST classes the phone network as a restricted authenticator.
Restricted does not mean banned. It means that if you offer it, you have to offer an alternative to every user, and NIST says verifiers should consider risk signals such as a recent device swap, SIM change or number porting before trusting the phone network. In practice, attackers who want a specific account can persuade a carrier to move the number, and then every code goes to them.
SMS also costs money per message and fails quietly in some countries and on some carriers. At the time of writing, Supabase charges an Advanced MFA Phone add-on of $75 a month for the first project and $10 a month for each additional project, plus the per-message cost from your SMS provider such as Twilio. Clerk lists SMS codes with per-SMS fees on its paid plans.
For most B2B products, I would ship TOTP and passkeys first and add SMS only if your users ask for it.
## How should enrollment and sign-in work?
Enrollment should require the current password or a recent sign-in, show a QR code and a secret, and only mark 2FA as active once the user enters a valid code.
A typical TOTP enrollment flow:
- The user opens Security settings and chooses "Set up authenticator app".
- The server asks for the current password (or re-authentication for passwordless users), then generates a secret and returns an otpauth URI.
- The page shows the URI as a QR code, plus the text secret for manual entry.
- The user types a six-digit code. The server verifies it, allowing one 30-second step either side for clock drift, and only then saves the factor as verified.
- The server generates recovery codes and shows them once.
At sign-in, after the password or magic link succeeds, the session sits at a partial level. The app shows the code screen, verifies the code, and upgrades the session. Better Auth's plugin follows this pattern: twoFactorEnabled stays false until the user verifies a TOTP code, and enabling it requires the password for email and password accounts.
Rate limit the code step. NIST requires verifiers to limit consecutive failed attempts with one authenticator to no more than 100 and allows lower limits; a few attempts per minute and a lockout after a small number of failures is a reasonable product choice.
> Offer "Remember this device for 30 days" only on the second-factor screen, store it as a signed, expiring cookie tied to the user, and clear it when the user changes their password or removes a factor.
## How do recovery codes work, and how should you store them?
Recovery codes are a short list of single-use secrets the user saves at enrollment, which you store hashed like passwords and delete as each one is used.
NIST describes saved recovery codes as look-up secrets used to recover an account when the user can no longer authenticate. The implementation details that matter:
- Generate about ten random codes with enough length, for example ten characters each from an unambiguous alphabet.
- Show them once, with buttons to copy, download and print. Do not email them.
- Store only a hash of each code, and mark or delete each one as it is used.
- When the user regenerates, delete the entire old set. Better Auth's backup codes behave this way.
- Tell the user how many codes remain, and prompt them to regenerate when they are low.
Then decide what happens when someone has lost both device and codes. That is a support process, not a code path: verify identity through a channel you already trust, such as an organization admin confirming the person, and log every manual reset. "Audit logs for a SaaS app" covers what to record.
## How do you enforce 2FA per organization?
Store a "require 2FA" setting on the organization, check it on the server for every request in that workspace, and send members who have not enrolled to the setup screen before they can continue.
For B2B products, this is the feature customers actually ask for. An admin wants every member of their workspace to use a second factor, regardless of what the members choose for themselves.
A simple model:
- organizations.require_mfa as a boolean, editable only by owners or admins.
- On each request scoped to an organization, the server checks the session's assurance level. If the organization requires MFA and the session is not at the second-factor level, return 403 with a code like mfa_required, and have the client redirect to enrollment or the code screen.
- Give a grace period for existing members, for example seven days with a banner, rather than locking everyone out at once.
- Exempt nothing silently. If you need a break-glass account, make it visible to the owner and logged.
For your own team, require 2FA on every staff and admin account from day one. Internal admin tools are the most valuable target in the product, as "SaaS admin dashboard features" explains.
## What do Clerk, Supabase, Firebase and Better Auth offer?
At the time of writing, all four support TOTP, but they differ on passkeys, recovery codes, SMS cost and how enforcement works.
### Clerk
MFA with authenticator apps, SMS codes and backup codes is included on Pro and Business, not on the free Hobby plan; passkeys are also on Pro and Business. Pro is listed at $20 a month billed annually or $25 monthly. Clerk added a setting in 2026 to require MFA across the whole application with one toggle, which prompts existing users at their next sign-in. That toggle applies to the entire app, so per-organization requirements still need a check in your own code.
### Supabase Auth
Supabase supports TOTP and phone factors. After a second factor, the JWT carries an aal claim of aal2, and the docs show restrictive row level security policies that block queries unless the session is at aal2, either for everyone or only for users who have enrolled. Supabase's MFA docs do not include recovery codes, so plan to build them or allow users to enroll two factors. Phone MFA is the paid add-on mentioned above.
### Firebase Authentication
TOTP and SMS MFA require upgrading to Firebase Authentication with Identity Platform, verified email addresses and the modular Web SDK from v9.19.1. The TOTP docs do not cover recovery codes or passkeys, so those are your work.
### Better Auth
The twoFactor plugin provides TOTP, OTP by email or SMS through your own sendOTP function, backup codes and trusted devices for 30 days. A separate passkey plugin, built on SimpleWebAuthn, adds passkeys with browser autofill. Because it runs in your own app and database, enforcement per organization is code you write next to the rest of your permissions.
## A worked example: adding 2FA to a small B2B SaaS
As an illustration, take a project management SaaS on Next.js and Supabase with about 40 customer workspaces, where one enterprise prospect requires MFA.
- Week one: add TOTP enrollment in Security settings, recovery codes stored hashed in a recovery_codes table, and the code screen at sign-in. Add a restrictive RLS policy that requires aal2 only for users who have a verified factor, so nobody is locked out yet.
- Week two: add organizations.require_mfa, a server check that returns mfa_required, a seven-day grace banner, and an admin view showing which members have enrolled. Add an audit log entry for enroll, remove and reset events.
- Later: add passkeys as a second option once the team has time, and skip SMS unless customers ask.
For a team that already has working auth, this is a contained job of one to two weeks of developer time, and most of the effort goes into recovery and support flows rather than the TOTP check itself.
## What mistakes should you avoid?
The costly mistakes are enforcing in the interface only, forgetting recovery, and letting a password reset bypass the second factor.
- Hiding pages behind a client check while the API still accepts a partial session.
- Letting "forgot password" sign the user in fully. A reset should still require the second factor, or should remove it only through a logged recovery path.
- Showing the TOTP secret again after enrollment, or storing it unencrypted next to the password hash.
- Not re-checking 2FA for sensitive actions, such as changing the email address, removing a factor or exporting data.
- Shipping SMS as the only option and hearing about SIM swaps from a customer.
- Forgetting your own admin and support accounts, which can see every customer.
## The bottom line
To add two-factor authentication to a SaaS app, offer TOTP as the default, passkeys as the phishing-resistant option NIST now expects at AAL2, and recovery codes for everyone who enrolls, with SMS only as a fallback. Make enrollment verify before it activates, store secrets and codes carefully, rate limit the code step, and enforce the result on the server through a session level or database policy. Then give organization admins a "require 2FA" setting with a grace period. Clerk, Supabase, Firebase and Better Auth all cover the basics at the time of writing; the differences are in passkeys, recovery codes, SMS cost and how much of the enforcement you write yourself.`,
  },
  {
    slug: 'saas-user-impersonation',
    title: 'User impersonation in SaaS ("login as user"): design, audit logs, consent and read-only mode',
    description: 'How to build user impersonation in a SaaS so support can log in as a user safely: permissions, consent, read-only mode, audit logs and what Clerk and Better Auth offer.',
    date: d,
    keywords: ['user impersonation in SaaS', 'login as user', 'impersonate user support tool', 'Clerk impersonation', 'Better Auth impersonation'],
    service: 'saas-mvp-development',
    shortAnswer: 'User impersonation lets a support or admin user see the app as a specific customer, and it is safe only when the session records who is really acting, is short-lived, is limited to named staff roles, defaults to read-only, and writes an audit log entry for every start, stop and action. Clerk and Better Auth provide impersonation sessions out of the box, while Supabase offers impersonation in Studio for testing row level security, not as an in-app support feature.',
    takeaways: [
      'An impersonation session must always carry two identities, the customer being viewed and the staff member acting, and your code should check both.',
      'Default to read-only impersonation and require a separate, logged step for any write, so support can look without changing data.',
      'At the time of writing, Clerk includes 5 impersonations a month free, adds an act claim to the session token, and ends impersonated sessions after 10 minutes of inactivity by default.',
      'Better Auth\'s admin plugin creates impersonation sessions with an impersonatedBy field, a one-hour default duration, and blocks impersonating other admins unless you grant a permission.',
      'For sensitive data, such as therapy or health records, ask for the customer\'s consent first or avoid impersonating those accounts at all.',
    ],
    faqs: [
      { q: 'Is it legal to log in as a user in my SaaS?', a: 'Generally it depends on your terms of service, privacy policy, contracts and the data involved, so disclose support access in your terms and get advice for regulated data; this is general information, not legal advice.' },
      { q: 'Should impersonation be read-only?', a: 'Read-only should be the default, because most support questions are answered by seeing what the user sees, and writes during impersonation are hard to explain later.' },
      { q: 'Does Supabase support user impersonation?', a: 'Supabase Studio can impersonate a user or role in the Table Editor, SQL Editor and GraphiQL to test row level security, but in-app support impersonation is something you build yourself.' },
      { q: 'How long should an impersonation session last?', a: 'Keep it short, such as 10 to 60 minutes, end it on inactivity, and require a new start with a new reason after it expires.' },
      { q: 'Can Thomas Osayi build support tools like impersonation into my SaaS?', a: 'Yes, multi-role permissions, admin tools and audit logging are part of the Full SaaS Platform package from $3,000.' },
    ],
    sources: [
      { title: 'User impersonation', publisher: 'Clerk', url: 'https://clerk.com/docs/guides/users/impersonation' },
      { title: 'Clerk pricing', publisher: 'Clerk', url: 'https://clerk.com/pricing' },
      { title: 'Admin plugin', publisher: 'Better Auth', url: 'https://better-auth.com/docs/plugins/admin' },
      { title: 'User Impersonation', publisher: 'Supabase', url: 'https://supabase.com/features/user-impersonation' },
    ],
    body: `Sooner or later, a customer writes in with "it shows the wrong total on my dashboard" and a screenshot that answers nothing. The fastest way to understand the problem is to see the app exactly as that customer sees it, with their data, their role and their settings. That is user impersonation, often called "login as user", and almost every SaaS ends up wanting it.
It is also one of the most dangerous features you can add. A support tool that lets staff become any customer is, by design, a way around every permission you built. This post covers how to design impersonation so it helps support without becoming a liability: who can use it, consent, read-only mode, session design, audit logging, and what Clerk, Supabase and Better Auth give you at the time of writing.
## What is user impersonation, and when do you need it?
User impersonation is a session in which a staff member sees and uses the app as a specific customer, while the system still knows which staff member is really acting.
You need it when the bug or question depends on that customer's data and permissions, and you cannot reproduce it from logs or a test account. Typical cases:
- A customer's dashboard shows numbers that look wrong.
- A user in a restricted role cannot see something they should.
- Onboarding is stuck in a state no test account reaches.
- A customer asks for help setting something up and would rather you do it.
You do not need it for every support ticket. Many questions are answered faster by an admin view that shows the customer's records, plan and recent errors. "SaaS admin dashboard features" covers that view, and I would build it before impersonation. Impersonation is for when "show me what they see" is the only way to answer.
## How should an impersonation session be designed?
An impersonation session should carry both identities, the customer and the real actor, be short-lived, and be visibly different from a normal session.
The data model is simple. The session gets the customer's user ID as the subject, plus an actor field holding the staff member's ID. Clerk does exactly this with an act claim on the session token; Better Auth adds an impersonatedBy column to the session table. Your own code should read that field everywhere it matters:
- Show a fixed banner on every page: "You are viewing as Jane Doe. Stop impersonating."
- Attribute writes and audit entries to the actor, not only the customer.
- Block actions that should never happen on someone else's behalf, such as changing the email address, password or 2FA settings, viewing payment details, or deleting the account.
- Skip product analytics and "last active" updates, so the customer's usage data is not polluted.
- Avoid sending the customer notification emails triggered by the staff member's clicks.
Expiry matters. A forgotten impersonation tab is a session as the customer that nobody is watching. Set a short maximum duration, end it on inactivity, and require a fresh start with a reason each time.
## Who should be allowed to impersonate, and whom?
Only named staff roles should be able to start impersonation, and some accounts, such as other admins and the most sensitive customer roles, should be off limits by default.
Make it a permission, not a side effect of being an admin. In your roles model, add something like support.impersonate and grant it to a small group. "Roles and permissions in a SaaS app" explains how to structure those checks so they live on the server. Then decide what a support agent can target:
- Customer users in normal roles: allowed, with a reason.
- Organization owners: allowed, with stricter logging.
- Your own staff and admins: blocked. Better Auth blocks admins impersonating other admins unless you grant an impersonate-admins permission, which is the right default.
- Roles that hold sensitive personal data: blocked or consent-only.
Guardian MindCare, the therapy practice platform I built, is a good example of why that last line exists. It has five roles (therapists, supervisors, trainees, clients and admins), and each role sees only what it should. A client account belongs to someone in therapy. If I were designing support access for a platform like that, I would not let support staff become a client by default. I would answer most questions from help content and an admin view, and treat any session as a client as an exception that needs the client's consent and a clear record.
![The Guardian MindCare client help center, with searchable article collections for clients.](/shots/guardian-help.jpg)
## Should you ask the customer for consent first?
For most B2B SaaS, disclose support access in your terms and ask per ticket for anything sensitive; for health, financial or other regulated data, ask for consent every time or avoid impersonation entirely.
There are three common levels:
- Disclosed access: your terms and privacy policy say support may access accounts to resolve issues, and every session is logged. Common for low-sensitivity B2B tools.
- Per-ticket consent: the customer clicks "Allow support access for 24 hours" in settings or replies yes in the ticket, and the grant is stored with an expiry.
- Organization-controlled: the customer's admin decides whether your support team can ever access the workspace, which enterprise buyers often ask for.
Health data raises the stakes. If your app handles protected health information, staff access is part of your HIPAA access controls and audit requirements, and "HIPAA basics for a health app MVP" covers the basics. This is general information, not legal advice; get advice for your situation.
## How does read-only mode work?
Read-only mode lets staff see everything the customer sees while the server rejects any write made during an impersonation session.
Do this on the server, not by greying out buttons. A practical approach in a Next.js app is a single helper that every mutation calls, for example assertWritable(session), which throws a 403 with a code like impersonation_read_only when the session has an actor and no write grant. Put it in your Server Actions, API routes and any background job triggered from a request. In Postgres with row level security, you can also expose the actor in the JWT and add a restrictive policy that blocks inserts, updates and deletes when it is present.
When support genuinely needs to change something, such as fixing a misconfigured setting with the customer's permission, make that an explicit step: the staff member clicks "Enable changes", gives a reason, and the session is upgraded for a few minutes. Every write after that is logged with the actor.
> Read-only answers every ticket that boils down to "why does it look like this for me", so make it the default and treat the write grant as the exception.
## What should the audit log record?
The audit log should record who started impersonation, whom they impersonated, why, when it started and ended, and every write made during it.
At minimum, write an entry for impersonation.started, impersonation.write_enabled, each mutation during the session, and impersonation.ended, with these fields:
- actor_id and actor_email (the staff member)
- target_user_id and target_organization_id
- reason or ticket ID, required to start
- started_at, ended_at and how it ended (manual, timeout, expired)
- for writes: the action, the record and before and after values where practical
Store it where staff cannot edit it, and let customer admins see the impersonation entries for their own organization. That visibility builds trust: an enterprise customer can see that support viewed their workspace twice last month, by whom and for which ticket. "Audit logs for a SaaS app" covers the schema, retention and access rules in more depth.
## What do Clerk, Supabase and Better Auth provide?
At the time of writing, Clerk and Better Auth provide working impersonation sessions, and Supabase provides impersonation in its dashboard for testing, not for in-app support.
### Clerk
You can impersonate from the Users page in the Clerk Dashboard, or create actor tokens through the Backend API at /v1/actor_tokens with the target user, an expiry and the actor's ID. The session token gets an act claim, and useAuth on the frontend or auth on the server returns an actor object when a session is impersonated. Impersonated sessions end after 10 minutes of inactivity, and their maximum duration defaults to 30 minutes. The docs say you can do 5 impersonations a month for free, and the pricing page lists unlimited impersonations as a paid add-on at $100 a month.
### Better Auth
The admin plugin adds impersonateUser and stopImpersonating. The session lasts until the browser session ends or one hour passes by default, configurable with impersonationSessionDuration. The session row stores impersonatedBy, and impersonating other admins requires an explicit permission. Read-only mode, reasons and audit logging are yours to add.
### Supabase
Supabase Studio can impersonate a user or role in the Table Editor, SQL Editor and GraphiQL to check row level security, listed as a public beta feature. For support staff inside your own app, you build the session handling yourself, usually through your own admin backend.
## A worked example: impersonation for a small B2B SaaS
As an illustration, take a scheduling SaaS with 60 customer organizations, built on Next.js with Better Auth and Postgres.
- Add a support.impersonate permission for two support staff, and an organization setting that lets customer admins turn support access off.
- Use the admin plugin's impersonateUser behind a form that requires a ticket ID, and set impersonationSessionDuration to 30 minutes.
- Add a banner component that reads impersonatedBy from the session, and an assertWritable helper called by every mutation.
- Write impersonation.started and impersonation.ended entries, and show them to customer admins in their audit log page.
- Block email, password, 2FA and billing changes during impersonation, even with the write grant.
For a team with working roles and an audit log, that is a few days of work. Without them, build those first, because impersonation depends on both.
## The bottom line
User impersonation is worth building once support needs to see what a customer sees, but only with guardrails. Give the session two identities, keep it short, limit it to named staff, default to read-only on the server, block sensitive account changes, and log every start, stop and write somewhere customer admins can see. Ask for consent where the data is sensitive, and for roles like therapy clients, prefer not to impersonate at all. Clerk and Better Auth give you the session mechanics at the time of writing; Supabase gives you a Studio tool for testing policies. The permissions, consent, read-only mode and audit trail are the parts you design yourself.`,
  },
  {
    slug: 'saas-waitlist-page',
    title: 'SaaS waitlist page: what to collect, double opt-in, referrals, email tools and turning signups into beta users',
    description: 'How to build a SaaS waitlist page that turns into beta users: fields to collect, double opt-in, referral waitlists, email tool costs and CAN-SPAM basics.',
    date: d,
    keywords: ['SaaS waitlist page', 'waitlist landing page', 'referral waitlist', 'double opt-in waitlist', 'beta waitlist'],
    service: 'saas-mvp-development',
    shortAnswer: 'A good SaaS waitlist page states who the product is for and what it does in one line, asks for an email plus one or two qualifying questions, confirms the address with double opt-in, and sends a welcome email the same day. Then invite people in small batches, starting with the best-fit signups, and treat every email you send as subject to CAN-SPAM rules when it promotes the product.',
    takeaways: [
      'Collect an email plus one or two qualifying questions, such as role and the problem they want solved, so you can choose who to invite first.',
      'Double opt-in costs some signups but leaves you with real, reachable addresses and a record of consent.',
      'Referral waitlists work when the reward is earlier access to something people already want, not when they replace a clear pitch.',
      'At the time of writing, Kit is free up to 10,000 subscribers and Loops is free for up to 1,000 subscribed contacts, which covers most pre-launch waitlists.',
      'Under CAN-SPAM, promotional emails need accurate headers and subject lines, a physical postal address and a working opt-out honored within 10 business days.',
    ],
    faqs: [
      { q: 'What should a SaaS waitlist form ask for?', a: 'Ask for an email and one or two short qualifying questions, such as role or company size and the main problem, and leave everything else for onboarding.' },
      { q: 'Do I need double opt-in for a waitlist?', a: 'CAN-SPAM does not require double opt-in in the US, but it improves list quality and gives you a record of consent, which helps if you have signups from places with stricter consent rules.' },
      { q: 'Does CAN-SPAM apply to waitlist emails?', a: 'Promotional emails to your waitlist must follow CAN-SPAM, including a postal address and an opt-out, while purely transactional messages such as a confirmation link are exempt from most of its provisions; this is general information, not legal advice.' },
      { q: 'How many people should I invite from the waitlist at once?', a: 'Start with a small batch you can talk to personally, such as 10 to 20 best-fit signups, fix what breaks, then invite larger groups.' },
      { q: 'Can Thomas Osayi build a waitlist page and the first version of my SaaS?', a: 'Yes, the MVP Starter package from $250 delivers a working first version of one workflow in 7 days, and a waitlist page can launch alongside it.' },
    ],
    sources: [
      { title: 'CAN-SPAM Act: A Compliance Guide for Business', publisher: 'Federal Trade Commission', url: 'https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business' },
      { title: 'Kit pricing', publisher: 'Kit', url: 'https://kit.com/pricing' },
      { title: 'Free plan', publisher: 'Loops', url: 'https://loops.so/docs/account/free-plan' },
      { title: 'Loops pricing', publisher: 'Loops', url: 'https://loops.so/pricing' },
    ],
    body: `A waitlist page is often the first thing a SaaS founder ships, before there is a product to sign in to. Done well, it becomes a list of people who want what you are building, ranked by how well they fit, ready to become your first beta users. Done badly, it is a form that collects a few hundred emails nobody ever writes to, and by launch day most of those people have forgotten they signed up.
This post covers the page itself, what to collect, double opt-in, referral waitlists, which email tools fit, the legal basics, and how to turn the list into active beta users. It assumes you have already decided the idea is worth testing. If you have not, "How to validate a SaaS idea before you build it" covers the interviews and smoke tests that should come first, and a waitlist is one of those tests.
## What should a SaaS waitlist page say?
A waitlist page should say who the product is for, what problem it solves and what happens after someone joins, all above the fold.
Visitors give you about one screen to decide. The page needs:
- A headline that names the audience and the outcome, such as "Invoicing for freelance video editors that chases late clients for you."
- One supporting line on how it works or why it is different.
- The form, visible without scrolling.
- What happens next: "We are inviting the first 50 people in March. You will get an email when your spot opens."
- One product image or short clip, even an honest mockup labeled as a preview.
- A short FAQ: price expectations, timeline, who is behind it.
Avoid vague hype like "The future of work is coming." It brings signups who do not know what they signed up for, which makes the list worse, not bigger. "Landing page vs website" covers why a single focused page beats a multi-page site at this stage.
## What should the form collect?
Collect an email and one or two qualifying questions, because those answers decide who you invite first and what you build first.
Every extra field lowers completion, so each one has to earn its place. Good qualifying questions are short and mostly multiple choice:
- Role or business type: "I am a: freelancer, agency, in-house team."
- Size: team size or number of clients.
- The main problem: a short list plus "Other".
- Current tool: what they use today, which tells you who you are replacing.
Skip name, phone and company on the first form. You can ask in the welcome email or in onboarding. Store the source too (the referrer and any utm_source parameter), so you know which channel brings the best-fit people.
The Serenity Institute site I built for a live Zoom certification program shows the same pattern outside SaaS: the format section explains evening and weekend sessions with 12 seats, and the waitlist form sits right there with the details a reader needs to decide.
![Serenity Institute format section: live Zoom, evenings and weekends, 12 seats, with the waitlist form.](/shots/serenity-home-s3.jpg)
## Should you use double opt-in?
Yes for most SaaS waitlists, because a confirmed list is smaller but reachable, and the confirmation gives you a record that the person asked to hear from you.
Double opt-in means the form sends a confirmation email and the person counts as subscribed only after clicking the link. CAN-SPAM does not require it in the US. The reasons to use it anyway:
- Typos and fake addresses never enter your list, so your sender reputation stays healthy.
- Bots that fill forms do not become subscribers.
- You get a timestamped record of consent, which matters if you have signups from places with stricter consent laws such as the EU.
The cost is that some people never click. Reduce that by sending the confirmation from a real domain with SPF, DKIM and DMARC set up, making the subject line obvious ("Confirm your spot on the waitlist"), and showing a page after submit that says "Check your inbox to confirm." If deliverability is new to you, "Resend vs SendGrid vs Postmark" covers sending domains and providers.
> Put a single, specific question in the welcome email, such as "What made you sign up?" The replies are some of the best customer research you will get, and replies also help your future emails reach the inbox.
## Do referral waitlists work?
Referral waitlists work when people already want early access and the reward is moving up the queue or getting extra time free, but they do not fix a weak pitch.
The mechanics: each signup gets a unique link, every confirmed signup through that link moves the referrer up, and the confirmation page shows their position and a share button. A minimal version needs three things in your database: a referral_code on each signup, a referred_by column, and a position calculated from signup time minus a bonus per confirmed referral.
Rules that keep it honest:
- Count only confirmed referrals, or bots will game it.
- Cap the rewards, for example the first three referrals each move you up 100 places.
- Show the position as a range ("You are in the first 200") rather than a precise number that barely changes.
- Do not make the referral prompt the main thing on the page.
For a B2B tool with a narrow audience, referrals add less. Your buyers might not have many peers to share with, and a personal email from you to each signup does more.
## Which email tool should you use, and what does it cost?
For most pre-launch waitlists, a free plan from an email marketing tool is enough, and at the time of writing both Kit and Loops have free tiers that cover a typical list.
- Kit: free up to 10,000 subscribers at the time of writing, with paid Creator plans from $33 a month. Its built-in newsletter referral system is on the Pro plan, not Free or Creator.
- Loops: built for SaaS, with marketing and product emails in one tool. The free plan covers up to 1,000 subscribed contacts and 4,000 emails in a rolling 30 days, with Loops branding in the footer; paid Growth starts at $49 a month for 5,000 contacts at the time of writing.
- Your own table plus a transactional provider: store signups in your app's database and send through Resend or Postmark. More work, but the list is already where your product lives.
I lean toward keeping the signups in your own database, with an email tool synced from it, because the waitlist becomes your first users table. When someone gets invited, you already have their answers, their source and their referral count.
## What are the legal basics?
In the US, promotional emails to your waitlist must follow CAN-SPAM: honest headers and subject lines, a valid physical postal address, a clear way to opt out, and opt-outs honored within 10 business days.
The FTC's compliance guide also says the opt-out must keep working for at least 30 days after you send, and that each violating email can carry penalties of up to $53,088 at the time of writing. Transactional or relationship messages, like the confirmation link itself, are exempt from most provisions but must not have false routing information. Once an email promotes the product, treat it as commercial.
A few more basics:
- Add a short privacy notice under the form: what you collect, why, and that people can unsubscribe at any time.
- If you might email people in the EU or UK, record when and how they consented, and do not pre-tick boxes.
- Do not buy lists or import contacts from other tools into your waitlist.
- Use a business address or a mailbox service for the postal address, not your home if you would rather keep it private.
This is general information, not legal advice. If your product or audience is regulated, get advice before you start emailing.
## How do you turn the waitlist into beta users?
Invite in small batches, best fit first, with a personal note and a clear first task, and learn from each batch before you invite the next.
A launch plan that works for a small team:
- Score signups from the form answers: right role, right size, the problem you solve.
- Invite the top 10 to 20 by personal email, offering a 20-minute onboarding call.
- Give them one clear first win in the product. "How to design a SaaS onboarding flow that gets users to their first win" covers how to choose it.
- Ask for feedback a week later, fix the top issues, then invite the next 50.
- Email everyone else on the list every few weeks with honest progress, so they still remember you when their invite arrives.
As an illustration, a scheduling tool for tutoring centers collects 400 confirmed signups over two months. The founder filters to the 60 who run centers with five or more tutors, invites 15 with a personal note, and gets 9 to complete setup in the first week. Those 9 shape the next month of work, and the next batch of 40 arrives to a better product. The list is the start of a process, not a launch day event.
## What mistakes make a waitlist go cold?
Most waitlists go cold because of silence: people sign up, hear nothing for months, and no longer recognize the sender when the invite finally arrives.
The other common mistakes are easy to avoid once you name them:
- No welcome email, so the first message anyone receives is the launch announcement months later.
- Promising a date you then miss without explaining why. A short honest update keeps more goodwill than a polished one that arrives late.
- Treating every signup the same, so your best-fit users wait behind people who will never pay.
- Sending from a new domain with no authentication, so the confirmation lands in spam and the list never fills.
- Collecting emails on a form tool that nobody exports, so the list lives in a forgotten dashboard instead of next to your users table.
- Opening the doors to everyone at once, then drowning in support while the product is still rough.
## The bottom line
A SaaS waitlist page earns its keep when it leads to real beta users, not when it collects the most emails. Say who the product is for and what happens next, ask for an email plus one or two qualifying questions, confirm addresses with double opt-in, and send a welcome email that asks one question. Use referrals only if people already want access, pick a free tier from a tool like Kit or Loops or keep the list in your own database, and follow CAN-SPAM in every promotional email. Then invite in small, best-fit batches and let each batch shape what you build next.`,
  },
];
