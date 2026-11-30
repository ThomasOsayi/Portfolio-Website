// Generated articles, batch 27 (Nov 30 2026). Prices come only from the packages in seo.ts.
import type { Post } from '../seo';

const d = '2026-11-30';

export const postsGen27: Post[] = [
  {
    slug: 'postgres-vs-mongodb-for-saas',
    title: 'Postgres vs MongoDB for SaaS: multi-tenant data, transactions, schema changes and cost',
    description: 'Postgres vs MongoDB for SaaS, compared on multi-tenant data, transactions, schema changes, JSONB, and Atlas vs Supabase and Neon pricing, with a pick per reader.',
    date: d,
    keywords: ['Postgres vs MongoDB for SaaS', 'Postgres vs MongoDB', 'MongoDB Atlas pricing', 'Postgres JSONB vs MongoDB', 'best database for SaaS MVP'],
    service: 'saas-mvp-development',
    shortAnswer: 'For most SaaS products, Postgres is the safer default, because SaaS data is relational (organizations, users, plans, invoices) and Postgres gives you foreign keys, transactions and JSONB for the flexible parts. MongoDB is the better fit when your core data really is a document, such as varied content, event payloads or catalog items that rarely join to anything.',
    takeaways: [
      'SaaS data is mostly relational, so Postgres foreign keys and joins match the shape of the problem better than collections do.',
      'Both databases support multi-document or multi-row transactions today, but Postgres makes constraints the default rather than something you remember to add.',
      'Postgres JSONB covers most of the flexible-schema cases that push teams toward MongoDB in the first place.',
      'At the time of writing, a small production app costs roughly the same on Supabase Pro, Neon Launch or MongoDB Atlas Flex, so price rarely decides this.',
      'Pick MongoDB when your main records are self-contained documents with varied shapes, and your team already knows it well.',
    ],
    faqs: [
      { q: 'Is MongoDB good for a SaaS app?', a: 'It can be, especially for document-shaped data, but most SaaS apps have users, organizations, roles and billing records that relate to each other, which is the shape Postgres was designed for.' },
      { q: 'Does MongoDB support transactions?', a: 'Yes, MongoDB supports multi-document transactions, but the schema-less default means constraints like unique keys and required fields are things you opt into rather than things the database enforces by design.' },
      { q: 'How much does MongoDB Atlas cost compared with Supabase?', a: 'At the time of writing, Atlas Flex runs from about $8 to $30 a month and dedicated M10 clusters start at $56.94 a month, while Supabase Pro starts at $25 a month with $10 of compute credits included.' },
      { q: 'Can Postgres store JSON like MongoDB?', a: 'Yes, the JSONB column type stores and indexes JSON documents, so you can keep flexible fields next to strict relational columns in the same table.' },
      { q: 'Can Thomas Osayi build my SaaS on Postgres?', a: 'Yes, the SaaS MVP package from $1,200 over about 21 days covers auth, a dashboard, the database and payments, and I usually reach for Postgres when the data is relational.' },
    ],
    sources: [
      { title: 'MongoDB Atlas pricing', publisher: 'MongoDB', url: 'https://www.mongodb.com/pricing' },
      { title: 'Supabase pricing', publisher: 'Supabase', url: 'https://supabase.com/pricing' },
      { title: 'Neon pricing', publisher: 'Neon', url: 'https://neon.com/pricing' },
      { title: 'Partial indexes', publisher: 'PostgreSQL documentation', url: 'https://www.postgresql.org/docs/current/indexes-partial.html' },
    ],
    body: `Every few months a founder asks me whether they should build their SaaS on MongoDB because a tutorial used it, or because they heard it is easier to change later. It is a fair question. The two databases are both mature, both have generous managed hosting, and both will run a small product without trouble.
The difference shows up in the shape of your data and in what the database refuses to let you do wrong. This post compares Postgres and MongoDB for a SaaS specifically: multi-tenant data, transactions, schema changes, JSONB, and what Atlas, Supabase and Neon cost at the time of writing (prices checked on November 30, 2026). Then I give a recommendation for each kind of reader.
## Which is better for a SaaS, Postgres or MongoDB?
For most SaaS products Postgres is the better default, because the data is relational and Postgres enforces the relationships for you.
Think about what a typical B2B SaaS stores. Organizations have members. Members have roles. Organizations have a subscription, the subscription has invoices, and every project, file or record belongs to exactly one organization. Those are relationships, and they are the core of the product, not an edge case.
Postgres models that directly with tables and foreign keys. If you try to create a project for an organization that does not exist, the database rejects it. If you delete an organization, you decide in the schema whether its projects are deleted too or whether the delete is blocked.
MongoDB models the same thing with collections and references, or by embedding child records inside a parent document. Embedding is fast and natural when the child only ever belongs to the parent and you always read them together. It gets awkward when the same record needs to be reached from several directions, which is exactly what happens in admin dashboards, reports and billing.
The portal I build and maintain for TheHoopGang runs on Next.js, Prisma and Postgres, and the reason is the data: creators, applications, orders, videos and payouts all point at each other, and the reports need to join them.
![The TheHoopGang creator portal I built: apply, get free gear, post one video, earn on every sale.](/shots/hoopgang-home-s1.jpg)
## How do multi-tenant data and tenant isolation compare?
Both can isolate tenants with an organization ID on every record, but Postgres adds row level security, so the database itself can refuse cross-tenant reads.
The common pattern in both is a shared database where every tenant-owned row or document carries an org_id, and every query filters on it. The risk is the one query where someone forgets the filter.
In Postgres you can push that rule into the database with row level security policies. Supabase is built around this: a policy says a user may read a row only when the row's org_id is one of the organizations they belong to. A forgotten filter in application code then returns nothing instead of another customer's data.
MongoDB has no row level security in the same sense. Isolation lives in your application code or in a data access layer that adds the tenant filter for you. That works, and plenty of products run that way, but it puts the safety net in code rather than in the database.
If you plan to sell to larger companies who ask how tenant data is separated, being able to say the database enforces it is a stronger answer.
## What about transactions and data integrity?
Both support transactions today, but Postgres treats constraints and transactions as the default way of working, while MongoDB treats them as tools you reach for.
SaaS has a few moments where several writes must succeed or fail together: creating an organization plus its owner membership plus a trial subscription, or recording a payment and unlocking a plan. In Postgres you wrap those in a transaction and add constraints (unique, not null, foreign keys, check constraints) so bad data cannot get in even if your code has a bug.
MongoDB has supported multi-document transactions for years, so this is no longer a reason to avoid it. The practical difference is culture and defaults. A MongoDB collection accepts any document unless you add schema validation, and unique indexes are something you have to remember to create.
> Whatever you pick, put a unique constraint on the things that must be unique, like one membership per user per organization and one active subscription per organization. Most of the billing bugs I fix trace back to a duplicate row that should never have existed.
## How painful are schema changes in each?
MongoDB lets you change shape without a migration, while Postgres asks for a migration up front, and on a growing SaaS the migration is usually the cheaper of the two.
The pitch for MongoDB is that you can add a field without altering a table. That is true, and it feels fast in week one. The cost moves to read time: old documents lack the new field, so every piece of code that reads them has to handle both shapes, sometimes for years.
In Postgres, adding a nullable column or a column with a default is a quick migration with Prisma or Drizzle, and from then on every row has the same shape. Renaming or splitting columns takes more care (add the new column, backfill, switch reads, drop the old one), but it is a well-understood process. I cover the comparison of the two ORMs in Prisma vs Drizzle for a SaaS MVP.
For a SaaS where the data outlives many versions of the app, I prefer paying the migration cost once over paying the "maybe this field is missing" cost on every read.
## Can Postgres JSONB replace a document database?
For most SaaS needs, yes: JSONB lets you keep flexible fields inside a strict table, and you can index them.
The usual reason teams want MongoDB is one part of the data that genuinely varies: custom fields per customer, integration settings, webhook payloads, form answers. In Postgres you put that in a JSONB column on an otherwise normal table. The organization, owner and timestamps stay as real columns with constraints, and the variable part lives in the JSON.
You can query inside JSONB, index specific keys, and add a GIN index when you need to search across many keys. You can also use partial indexes, which index only the rows that match a condition, a feature I lean on for soft deletes and status filters.
Where JSONB stops being enough is when nearly all of your data is variable documents with deep nesting and you rarely join anything. At that point you are using Postgres as a document store and MongoDB's query language and tooling are built for that job.
## Postgres or MongoDB: how do the two options compare side by side?
Prices below are from the vendors' pricing pages at the time of writing and will change, so check them before you commit.
### Postgres (managed on Supabase or Neon)
- Best for: B2B SaaS with organizations, roles, billing and reporting, and anything where data integrity matters more than shape flexibility.
- Cost range: free tiers exist on both. Supabase Free includes a 500 MB database per project and pauses free projects after a week of inactivity; Supabase Pro starts at $25 a month with $10 of compute credits, enough for one Micro instance. Neon Free gives 100 CU-hours and 1 GB of storage per project; Neon Launch is usage-based at $0.106 per CU-hour and $0.35 per GB-month with no monthly minimum.
- Pros: foreign keys, constraints, transactions by default, row level security, JSONB for flexible fields, SQL that every analytics tool understands.
- Cons: schema changes need migrations, serverless apps need connection pooling, and you have to learn some SQL.
### MongoDB (managed on Atlas)
- Best for: products whose core records are self-contained documents with varied shapes, such as content, catalogs or event data, and teams with strong MongoDB experience.
- Cost range: the Free M0 tier includes 512 MB of storage. Flex starts at about $8 a month and is capped at $30 a month with 5 GB of storage. Dedicated clusters start at M10, listed at $0.08 an hour, which the page shows as starting at $56.94 a month.
- Pros: flexible documents, natural fit for nested data, good developer experience in JavaScript, no migrations for new fields.
- Cons: no row level security, constraints are opt-in, reports that join many collections are harder, and BI tools speak SQL more fluently.
If you are also weighing hosts, I compare the two Postgres options directly in Neon vs Supabase for a SaaS MVP, and the Firebase side in Firebase vs Supabase for your MVP.
## When is MongoDB the better fit?
MongoDB is the better choice when your data is document-shaped at its core and relationships are the exception.
Good examples: a headless content tool where every content type has different fields, a product catalog importer that stores whatever each supplier sends, an event or logging product that writes millions of varied records and reads them back by one key, or a form builder where each submission is its own shape.
It is also a reasonable choice when the team already knows it deeply. A team that has run MongoDB in production for years will build a safer SaaS on it than on a Postgres setup nobody understands. Familiarity with indexing, schema validation and backups beats theoretical fit.
What I would avoid is choosing MongoDB only because "we might change the schema a lot." Every early SaaS changes its schema a lot, and Postgres handles that fine with migrations and JSONB.
## A worked example: which would I pick for this product?
Here is an illustration with a made-up business. A founder wants to build a scheduling SaaS for physical therapy clinics: clinics, therapists, patients, appointments, a plan per clinic, and a monthly usage report.
Every entity relates to others. Appointments belong to a therapist and a patient inside one clinic. The report joins appointments to therapists and plans. Billing needs one subscription per clinic and must never double count. That is relational, so I would use Postgres, add row level security keyed on clinic ID, and use a JSONB column for each clinic's custom intake questions.
Now change the product to a tool that ingests patient intake PDFs, extracts whatever fields appear, and lets staff search them. The core record is a variable document. I would still lean Postgres with JSONB for the first version because the account and billing side is relational, but this is the case where MongoDB becomes a reasonable alternative.
## Which should you choose for your situation?
The answer depends less on the database and more on who you are and what you are building.
- Non-technical founder hiring help: choose Postgres on Supabase or Neon. It is the default most developers will be comfortable maintaining, and it is easy to hand off.
- Solo developer building a B2B SaaS: Postgres, with Prisma or Drizzle and row level security if you are on Supabase.
- Team with deep MongoDB experience: stay on MongoDB, add schema validation and unique indexes from day one, and build a tenant-scoped data access layer.
- Content, catalog or event-heavy product: MongoDB is a strong option, or Postgres with JSONB if accounts and billing dominate the data.
- Already on Firebase: you are in the document world already; read Firebase vs Supabase for your MVP before deciding whether to move.
## The bottom line
Postgres is the right default for most SaaS products because SaaS data is relational and Postgres enforces those relationships, isolates tenants with row level security, and still handles flexible fields through JSONB. MongoDB earns its place when your core data is documents with varied shapes or when your team already runs it well. Price will not decide this for a small product, since Supabase Pro, Neon Launch and Atlas Flex all land in a similar monthly range at the time of writing. Decide by the shape of your data, then put constraints on everything that must be unique.`,
  },
  {
    slug: 'inngest-vs-trigger-dev',
    title: 'Inngest vs Trigger.dev for background jobs in a Next.js SaaS: pricing, limits and how each runs',
    description: 'Inngest vs Trigger.dev for background jobs in a Next.js SaaS: how each runs your code, pricing and limits at the time of writing, and which to pick per team.',
    date: d,
    keywords: ['Inngest vs Trigger.dev', 'Inngest pricing', 'Trigger.dev pricing', 'background jobs Next.js SaaS', 'durable workflows Next.js'],
    service: 'saas-mvp-development',
    shortAnswer: 'Inngest calls your own app over HTTP and runs each step of a function inside your existing hosting, so it fits a Next.js app on Vercel with almost no new infrastructure. Trigger.dev deploys your task code to its own compute with no execution timeout, so it fits long jobs like video processing, large imports and AI pipelines. Pick by how long your jobs run and where you want them to execute.',
    takeaways: [
      'Inngest orchestrates functions that run inside your app, calling your serve endpoint and saving the result of each step.',
      'Trigger.dev builds your tasks into a container and runs them on its own machines, with no execution timeout.',
      'At the time of writing, Inngest Free includes 50,000 executions a month and Pro starts at $99 a month with 1 million executions.',
      'At the time of writing, Trigger.dev bills per run plus compute seconds, with Free, Hobby ($10) and Pro ($50) plans that include matching usage credit.',
      'Short, frequent steps favor Inngest; long, heavy jobs favor Trigger.dev.',
    ],
    faqs: [
      { q: 'Does Inngest run my code on its servers?', a: 'No, with the standard serve setup Inngest calls an endpoint in your own app, so your functions run on your existing host while Inngest handles scheduling, retries and saved step results.' },
      { q: 'Does Trigger.dev have a timeout?', a: 'Its documentation says there is no execution timeout for tasks, and long waits are checkpointed so you are not charged compute while a task waits on a subtask.' },
      { q: 'How does Inngest count executions?', a: 'At the time of writing, Inngest counts one execution per function run plus one per step, so a function with five steps uses six executions.' },
      { q: 'Is Trigger.dev free?', a: 'At the time of writing there is a Free plan with $5 of monthly usage credit, 20 concurrent runs and one day of log retention.' },
      { q: 'Can Thomas Osayi set up background jobs in my Next.js SaaS?', a: 'Yes, background jobs for emails, syncs and billing are part of the Full SaaS Platform package from $3,000 over about 45 days, and smaller setups fit the SaaS MVP package from $1,200.' },
    ],
    sources: [
      { title: 'Inngest pricing', publisher: 'Inngest', url: 'https://www.inngest.com/pricing' },
      { title: 'How Inngest functions are executed', publisher: 'Inngest', url: 'https://www.inngest.com/docs/learn/how-functions-are-executed' },
      { title: 'Trigger.dev pricing', publisher: 'Trigger.dev', url: 'https://trigger.dev/pricing' },
      { title: 'How it works', publisher: 'Trigger.dev', url: 'https://trigger.dev/docs/how-it-works' },
    ],
    body: `A Next.js SaaS reaches a point where some work cannot happen inside the request that started it. A customer uploads a 40 MB CSV, a webhook needs to fan out to three systems, a nightly sync has to pull data from Shopify, or an AI step takes two minutes. You need background jobs, and two tools come up in almost every conversation: Inngest and Trigger.dev.
They solve the same problem from opposite directions. I covered the basics of scheduling and queues on Vercel in Cron jobs and background jobs in Next.js on Vercel, so this post assumes you already know you need a job system and are choosing between these two. Pricing and limits were checked on November 30, 2026, from each vendor's own pages.
## What is the real difference between Inngest and Trigger.dev?
Inngest runs your job code inside your own app and coordinates it from outside, while Trigger.dev runs your job code on its own machines.
That one difference drives almost everything else: timeouts, cost, deployment, and what happens when your app is down.
With Inngest, you write functions in your Next.js project and expose them through a serve route. When an event arrives, Inngest calls your handler. Your code runs on whatever hosts your app, which for most of my clients means Vercel functions.
With Trigger.dev, you also write tasks in your codebase, but you deploy them separately with the Trigger.dev CLI. Your Next.js app calls tasks.trigger with a payload and gets a handle back immediately. The task runs in an isolated environment that Trigger.dev provides, not in your Vercel function.
Neither is better in general. Inngest is lighter to adopt because nothing new has to be deployed. Trigger.dev removes the time limits of your host because the work is not happening there.
## How does Inngest run your functions?
Inngest calls your app over HTTP, replays your function, and skips steps it has already completed by returning their saved results.
The docs describe this as durable execution. Each function is broken into steps with step.run. In standard orchestration, each step runs in a separate request to your app. When a step finishes, Inngest saves its result. On the next call it sends the event payload plus the saved state of earlier steps, and the SDK returns those saved results instead of running the code again. In TypeScript SDK v4, the default checkpointing lets steps run back to back in the same handler, falling back to separate requests for retries and parallel steps.
Two practical consequences matter for a SaaS:
- A failed step is retried on its own, and completed steps are not repeated, so a payment or email sent in step two is not sent again when step four fails.
- Each request still runs inside your host's limits, so one step that takes longer than your Vercel function timeout will fail. Long work has to be split into steps that each fit.
There is also a Connect option for persistent worker-style deployments, but the serve setup is what most Next.js apps use.
## How does Trigger.dev run your tasks?
Trigger.dev packages your task code into a container, runs it on its own compute, and has no execution timeout.
Running the deploy command builds your tasks into a Docker image and deploys them to your Trigger.dev project. When your app triggers a task, scheduling happens on Trigger.dev's servers and the code runs in an isolated environment with the machine size you choose. In development, the dev command runs task code on your own machine while scheduling still goes through Trigger.dev.
The docs state there is no execution timeout, which is why it suits video conversion, large imports and multi-step AI work. You can still set a maxDuration as a guardrail. When a task waits on a subtask or a long pause, it is checkpointed, its resources are released, and it resumes later; waits shorter than 60 seconds are not checkpointed, and on Trigger.dev Cloud you are not charged for the time spent waiting on subtasks.
The trade-off is a second deployment target. Your tasks need their environment variables set in Trigger.dev, and a deploy of your Next.js app does not automatically deploy your tasks unless you wire that into CI.
> Whichever tool you choose, pass IDs in the job payload, not whole records. Load the current row inside the job. Payloads go stale, and a job that retries an hour later should act on today's data.
## Inngest or Trigger.dev: how do the options compare?
Here are the two side by side, using the pricing pages at the time of writing.
### Inngest
- Best for: Next.js apps on Vercel that need event-driven workflows, fan-out, retries and scheduled functions made of short steps.
- Cost range: Free is $0 with 50,000 executions a month and 5 concurrent steps, and execution pauses once you hit the quota. Pro starts at $99 a month with 1 million executions and 100 concurrent steps, then $50 per additional million. An execution is counted per function run and per step, so a five-step function uses six.
- Pros: nothing new to deploy, step-level retries and memoized results, works with your existing hosting and environment variables.
- Cons: each step is bound by your host's timeout, heavy CPU work still runs on your functions, and the jump from free to paid is a fixed $99 base.
### Trigger.dev
- Best for: long-running or compute-heavy jobs such as file processing, media, scraping, large syncs and AI pipelines.
- Cost range: Free is $0 with $5 of monthly usage credit, 20 concurrent runs and 1 day of log retention. Hobby is $10 a month with $10 credit, 50 concurrent runs and 7 days of logs. Pro is $50 a month with $50 credit, 200 or more concurrent runs and 30 days of logs. Usage is $0.000025 per run plus compute per second, where the default Small 1x machine (0.5 vCPU, 0.5 GB) costs $0.0000338 a second.
- Pros: no execution timeout, choose machine size per task, checkpointed waits, keeps heavy work off your web functions.
- Cons: a second deploy target, separate environment variables, and compute billing that you need to estimate.
## What does each cost for a typical SaaS workload?
For light event-driven work both are free or close to it; the gap appears when jobs are long or very frequent.
Here is rough math for an illustration, using the published rates. Say a SaaS runs 10,000 jobs a month and each one is a three-step function: fetch data, transform it, write results.
On Inngest that is four executions per run (one for the run, one per step), so 40,000 executions, which fits inside the free 50,000. Double the volume and you pass the free quota, so you would move to Pro at $99 a month.
On Trigger.dev, if each job takes 30 seconds on the default Small 1x machine, compute is 30 times $0.0000338, about $0.001, plus $0.000025 for the run. Ten thousand of those is roughly $10.40, which fits inside the Hobby plan's $10 credit with a small overage, or comfortably inside Pro's $50 credit.
Now change the job to a ten-minute video render. On Inngest, that work would have to run inside your Vercel functions in pieces that each fit the timeout, and you pay Vercel for that compute. On Trigger.dev, you choose a larger machine and pay per second. That is where Trigger.dev's model is clearly simpler.
## How do retries, concurrency and failures differ?
Both retry failed work automatically; the difference is what gets retried and where concurrency limits apply.
Inngest retries at the step level. If step three fails, steps one and two return their saved results and only step three runs again. Concurrency on Inngest is counted in concurrent steps, 5 on Free and 100 on Pro at the time of writing, and you can add limits per function or per customer key so one big tenant cannot starve the others.
Trigger.dev retries at the task level, with subtasks for breaking work up. Concurrency is counted in concurrent runs per plan, and you can set queues with their own limits.
For a multi-tenant SaaS, per-tenant concurrency is the feature I check first. A customer importing 50,000 rows should not delay every other customer's welcome email. Both tools let you key concurrency on an organization ID; set it up on day one rather than after the first incident.
Whichever you pick, make the job itself idempotent. Store a processed flag or a unique key in your database, because at-least-once delivery means a job can run twice.
## What do I use background jobs for in real projects?
Most SaaS jobs fall into a short list, and the list tells you which tool fits.
THG Brain, the internal data platform I built for The Hoop Gang, keeps sales, email, ads, support inbox and creator portal data synced and queryable. That kind of product is mostly recurring syncs: pull from an API, normalize, upsert, repeat on a schedule. Jobs like that are short and frequent, which is the profile where a step-based tool shines.
Other common jobs in a SaaS:
- Sending emails and notifications after an action (short, event-driven).
- Processing Stripe webhook events beyond the quick acknowledgement (short, must be idempotent).
- Nightly usage rollups and reports (medium, scheduled).
- CSV imports and exports (can be long if files are big).
- AI summarization, transcription or media processing (often long and compute-heavy).
If your list is mostly the first three, Inngest is the easy pick. If the last two are core to the product, Trigger.dev is.
## Which should you choose?
Choose by job length and by how much infrastructure you want to own.
- Non-technical founder with a Next.js MVP on Vercel: Inngest. It runs where your app already runs and the free tier covers early volume.
- SaaS with heavy AI, media or import jobs: Trigger.dev, so long work never hits a function timeout.
- Team that wants both short workflows and long jobs: either can work; many teams start with one. I lean toward the tool that matches the most expensive job in the product.
- Very early prototype with one scheduled task: neither yet. A cron route is enough, as covered in Cron jobs and background jobs in Next.js on Vercel.
- Strict budget with occasional long jobs: Trigger.dev Hobby at $10 a month is a low fixed cost, as long as you estimate compute first.
## The bottom line
Inngest and Trigger.dev both give a Next.js SaaS durable background jobs with retries, schedules and observability. Inngest coordinates functions that run inside your own app, which makes it the lightest option for short, event-driven steps. Trigger.dev runs your tasks on its own compute with no execution timeout, which makes it the better fit for long, heavy work. Check both pricing pages before you commit, estimate your monthly runs and seconds, and make every job idempotent whichever tool you pick.`,
  },
  {
    slug: 'soft-delete-vs-hard-delete',
    title: 'Soft delete vs hard delete in a SaaS database: deleted_at, unique indexes, restores and erasure requests',
    description: 'Soft delete vs hard delete for a SaaS database: deleted_at columns, partial unique indexes, query filters, restore windows, cascades and GDPR or CCPA erasure.',
    date: d,
    keywords: ['soft delete vs hard delete', 'soft delete SaaS', 'deleted_at column', 'partial unique index soft delete', 'GDPR erasure SaaS database'],
    service: 'saas-mvp-development',
    shortAnswer: 'Use soft delete (a deleted_at timestamp) for things users delete by accident and might want back, like projects and documents, with a restore window and a scheduled purge. Use hard delete for personal data covered by an erasure request and for anything with no reason to keep it. Most SaaS apps need both, plus partial unique indexes so deleted rows do not block new ones.',
    takeaways: [
      'Soft delete marks a row with deleted_at instead of removing it, which makes undo and support easy but means every query must filter it out.',
      'A partial unique index (unique where deleted_at is null) stops deleted rows from blocking a user who wants to reuse a name or email.',
      'Database cascades only run on a real delete, so soft deleting a parent needs its own logic for child records.',
      'Soft delete alone does not satisfy an erasure request under GDPR Article 17 or the CCPA; the personal data has to actually go, apart from legal exceptions.',
      'A restore window, a purge job and a backup expiry policy turn soft delete from a data hoard into a predictable lifecycle.',
    ],
    faqs: [
      { q: 'Is soft delete better than hard delete?', a: 'Neither is better everywhere; soft delete suits user content that may need restoring, while hard delete suits personal data, secrets and anything you have no reason to keep.' },
      { q: 'How do I keep a unique email working with soft deletes in Postgres?', a: 'Create a partial unique index on the email column with a condition that deleted_at is null, so uniqueness applies only to rows that are not deleted.' },
      { q: 'Does soft delete comply with GDPR?', a: 'Not on its own, because Article 17 requires erasure without undue delay when a valid request applies, so flagged rows that still hold personal data need to be purged or anonymized; this is general information, not legal advice.' },
      { q: 'How long should a SaaS keep soft-deleted data?', a: 'A 30-day restore window is a common product choice, after which a scheduled job permanently deletes or anonymizes the rows.' },
      { q: 'Can Thomas Osayi add soft delete and data deletion requests to my app?', a: 'Yes, deletion flows, restore windows and purge jobs fit inside the SaaS MVP package from $1,200 over about 21 days, or the Full SaaS Platform package from $3,000 for multi-role apps.' },
    ],
    sources: [
      { title: 'Art. 17 GDPR: Right to erasure', publisher: 'gdpr-info.eu (text of Regulation (EU) 2016/679)', url: 'https://gdpr-info.eu/art-17-gdpr/' },
      { title: 'California Consumer Privacy Act (CCPA)', publisher: 'State of California Department of Justice', url: 'https://oag.ca.gov/privacy/ccpa' },
      { title: 'Partial indexes', publisher: 'PostgreSQL documentation', url: 'https://www.postgresql.org/docs/current/indexes-partial.html' },
    ],
    body: `The first time a customer emails "I deleted the wrong project, can you get it back?" you find out which kind of delete your app does. If the answer is "it is gone," you are now restoring a backup for one customer, which is slow and risky. If the answer is "yes, one click," you probably built soft delete, and you will soon meet its own problems: duplicate-name errors, deleted data showing up in reports, and an erasure request that a flag does not satisfy.
This post compares soft delete and hard delete for a SaaS database, with the patterns I use: deleted_at columns, partial unique indexes, query filters and row level security, restore windows, cascades, archive tables, backups, and what GDPR and CCPA erasure requests mean for all of it.
## What is the difference between soft delete and hard delete?
A hard delete removes the row from the database, while a soft delete keeps the row and marks it as deleted, usually with a deleted_at timestamp.
With a hard delete, a DELETE statement runs, foreign key rules fire, and the data is gone from the live database. It still exists in backups until they expire, but your app cannot see it.
With a soft delete, the "delete" button runs an UPDATE that sets deleted_at to the current time (and often deleted_by to the user's ID). Every normal query then adds a condition that deleted_at is null. Restoring is setting deleted_at back to null.
Some teams use a boolean is_deleted instead. I prefer the timestamp because it answers when, which you need for restore windows and purge jobs, and a null check works as well as a boolean check.
The choice is not one per app. It is one per table. Projects, documents and comments are good soft delete candidates. Sessions, API tokens, invites and uploaded files that hold personal data are usually better hard deleted.
## Soft delete, hard delete or archive table: how do the options compare?
There are three practical patterns, and most SaaS products end up mixing them.
### Soft delete with deleted_at
- Best for: user-created content that people delete by mistake, such as projects, boards, documents and records.
- Cost range: a few hours per table to add the column, filters and restore action, more if you add a trash view in the interface.
- Pros: instant undo, easy support, history stays intact for reports and audit.
- Cons: every query must filter, unique constraints need partial indexes, tables grow, and it does not meet erasure obligations by itself.
### Hard delete
- Best for: personal data under an erasure request, secrets and tokens, temporary records, and anything with no business reason to keep.
- Cost range: the cheapest to build, since the database already does it; the real cost is designing cascades carefully.
- Pros: simple queries, smaller tables, clear compliance story.
- Cons: no undo except a backup restore, and mistakes are permanent.
### Archive table (move, then delete)
- Best for: records you must keep for accounting or legal reasons but never show in the app, such as closed invoices or a departed organization's billing history.
- Cost range: a day or two to build the copy and delete in one transaction, plus a purge schedule for the archive.
- Pros: live tables stay clean, no filter needed in app queries, the archive can have stricter access.
- Cons: schema changes have to be mirrored, and restoring means copying back.
## How do you keep unique constraints working with soft deletes?
Use a partial unique index that only applies to rows where deleted_at is null.
Here is the bug. A workspace has a project named Marketing. The user deletes it (soft), then creates a new project named Marketing, and gets a duplicate key error, because the old row is still there and the unique constraint covers it.
Postgres solves this with a partial index, which indexes only rows matching a condition. The PostgreSQL documentation shows a partial unique index as a way to enforce uniqueness among rows that satisfy a predicate without constraining the rest. For this case the index is on org_id and name, with the condition WHERE deleted_at IS NULL. Live projects stay unique per organization, and deleted ones are ignored.
The same pattern applies to user emails, slugs and memberships. If you use Prisma, partial indexes are created in a SQL migration rather than in the schema file, so keep a comment next to the model so the next developer knows it exists.
Firestore has no partial unique indexes. There, I enforce uniqueness with a lookup document whose ID is the unique value, created and deleted in the same transaction as the record.
## How do you stop deleted rows leaking into queries?
Filter in one place, not in every query, and back it up in the database where you can.
The classic soft delete bug is a report, export or search that forgets the filter and shows deleted items. Options, from weakest to strongest:
- A shared data access function per table that always adds deleted_at is null.
- An ORM extension or middleware that adds the filter automatically for soft-deleted models.
- A database view of live rows that the app reads from.
- Row level security in Postgres (for example on Supabase), where the select policy includes deleted_at is null.
With row level security, test the soft delete itself. A select policy that hides deleted rows can make the update that sets deleted_at fail or return nothing, depending on how your query asks for the result, and that is a confusing error to meet in production.
> Give admins and support a separate, explicit path to see deleted rows (an "include deleted" option on the admin query). Never make the normal query path optional, because optional filters get forgotten.
## What should a restore window look like?
Pick a fixed window, show it in the interface, and run a purge job when it ends.
A trash view that says "deleted items are permanently removed after 30 days" sets expectations and limits how long you hold data. Thirty days is a common choice; the number matters less than being consistent and honest about it.
The purge is a scheduled job that hard deletes rows where deleted_at is older than the window, in batches so it does not lock large tables. I run this as a nightly background job and log how many rows it removed. If you are choosing a job runner, I compare two in Inngest vs Trigger.dev for background jobs in a Next.js SaaS.
Record who deleted and who restored. The details of what to log and how long to keep it are in my post Audit logs for a SaaS app: what to record, the schema, retention and who can see them. An audit entry that says "project deleted by user X" should survive the purge of the project itself, so store a name or ID in the log rather than relying on a foreign key that will disappear.
## What happens to related records when you delete a parent?
Database cascades only fire on a real DELETE, so a soft-deleted parent needs its own plan for children.
If projects have tasks and you hard delete a project with ON DELETE CASCADE, the tasks go too. If you soft delete the project, nothing happens to the tasks. You have two choices: soft delete the children in the same transaction (with the same deleted_at value so a restore can bring back exactly that set), or leave children untouched and hide them because their parent is deleted.
I usually do the first for small trees and the second for large ones, where updating thousands of rows on every delete is slow.
Organization deletion is the big case. When a customer closes their account, I soft delete the organization, revoke sessions and API keys immediately (hard delete), cancel the subscription, and let the purge job remove the tree after the window. Guardian MindCare, a therapy practice platform I built, has five roles (therapists, supervisors, trainees, clients and admins); in a multi-role app like that, deciding who may delete what, and what disappears with it, is as much a permissions question as a database one.
## Does soft delete satisfy GDPR and CCPA erasure requests?
No, a deleted_at flag alone does not erase personal data, so erasure requests need a real delete or anonymization path. This is general information, not legal advice; talk to a lawyer about your obligations.
Article 17 of the GDPR gives people the right to have personal data erased without undue delay when one of its grounds applies, such as the data no longer being needed or consent being withdrawn. It also lists exceptions, including compliance with a legal obligation and the establishment or defense of legal claims.
The California Attorney General's CCPA page says businesses must respond to deletion requests within 45 calendar days, extendable by another 45 days with notice, must offer at least two ways to submit requests, and must tell their service providers to delete the data too. It also lists exceptions, such as completing a transaction or complying with a legal obligation.
In practice, I build an erasure flow that hard deletes or anonymizes the person's records (replacing name and email with a placeholder where the row must stay for accounting), deletes their files from storage, and removes them from third parties like your email provider.
## What about backups and archives?
Backups keep deleted data until they expire, so set a retention period and document it.
A hard delete removes data from the live database, but daily backups still contain it. The usual approach is a fixed backup retention, such as a few weeks, so erased data ages out on a known schedule, plus a note in your process that a restored backup must have pending erasures re-applied. I cover the backup side in How to back up your Supabase or Firebase database (and test the restore).
## Which should you choose?
Choose per table, based on whether users need undo and whether the data is personal.
- Non-technical founder at MVP stage: soft delete for the two or three main content tables, hard delete everywhere else, and a manual erasure checklist.
- B2B SaaS selling to larger companies: soft delete with a visible trash and restore window, a purge job, an archive table for billing records, and a documented erasure flow.
- Apps holding sensitive personal data: hard delete by default, soft delete only where restore is truly needed, and short purge windows.
## The bottom line
Soft delete and hard delete are both tools, and a healthy SaaS uses each where it fits. Soft delete user content with a deleted_at timestamp, keep uniqueness working with partial indexes, filter deleted rows in one enforced place, and purge after a fixed restore window. Hard delete secrets, sessions and personal data that someone asks you to erase, because a flag is not erasure. Write the retention rules down, including backups, and your next "can you get it back?" and "please delete my data" emails will both have easy answers.`,
  },
  {
    slug: 'stripe-customer-portal',
    title: 'Stripe customer portal for a SaaS MVP: setup, plan switching, cancellations and webhooks',
    description: 'How to set up the Stripe customer portal for a SaaS MVP: Dashboard settings, portal sessions, return URLs, plan switching, proration, cancellations and webhooks.',
    date: d,
    keywords: ['Stripe customer portal', 'Stripe billing portal setup', 'Stripe customer portal session', 'Stripe portal proration', 'Stripe portal deep links'],
    service: 'saas-mvp-development',
    shortAnswer: 'The Stripe customer portal is a Stripe-hosted page where your customers update payment methods, view invoices, switch plans and cancel, so you do not build billing settings yourself. You configure it in the Dashboard, create a short-lived portal session on your server for the signed-in customer, redirect them to its URL, and keep your database in sync with subscription webhooks.',
    takeaways: [
      'The portal handles payment methods, invoices, billing details, plan changes, pauses and cancellations on a Stripe-hosted page.',
      'Plan switching and proration are off by default, and you choose them in the portal settings in the Dashboard.',
      'Portal sessions are created server-side for an authenticated user and expire quickly, so create a new one on every click.',
      'Your app must listen to customer.subscription.updated and customer.subscription.deleted, because changes in the portal happen outside your app.',
      'Deep links (portal flows) send customers straight to one action, such as updating a card or confirming an upgrade.',
    ],
    faqs: [
      { q: 'Is the Stripe customer portal free?', a: 'Stripe does not list a separate fee for the portal in its customer portal docs; it is part of Stripe Billing, so check Stripe pricing for your Billing plan.' },
      { q: 'Can I embed the Stripe customer portal in an iframe?', a: 'No, Stripe lists iframe embedding as a limitation, so you redirect customers to the portal URL and back with a return URL.' },
      { q: 'How long does a Stripe portal session last?', a: 'According to Stripe, a new portal session expires after 5 minutes if unused, and once used it expires within 1 hour of the most recent activity.' },
      { q: 'Why can my customer cancel but not change plans in the portal?', a: 'Stripe only allows cancellation, not updates, for subscriptions with multiple products, usage-based prices, trial offers or invoice collection, and plan switching must also be turned on with a product catalog.' },
      { q: 'Can Thomas Osayi set up Stripe billing and the customer portal for my SaaS?', a: 'Yes, payments with subscriptions, webhooks and a billing settings page are part of the SaaS MVP package from $1,200 over about 21 days.' },
    ],
    sources: [
      { title: 'Provide a customer portal to your customers', publisher: 'Stripe', url: 'https://docs.stripe.com/customer-management' },
      { title: 'Integrate the customer portal with the API', publisher: 'Stripe', url: 'https://docs.stripe.com/customer-management/integrate-customer-portal' },
      { title: 'Configure the customer portal', publisher: 'Stripe', url: 'https://docs.stripe.com/customer-management/configure-portal' },
      { title: 'Deep links in the customer portal', publisher: 'Stripe', url: 'https://docs.stripe.com/customer-management/portal-deep-links' },
    ],
    body: `Billing settings are the least exciting screen in a SaaS and one of the most expensive to build well. Update a card, handle 3D Secure, show invoices, switch plans with proration, cancel at period end, offer a coupon before they go. Stripe's customer portal does all of that on a hosted page, and for an MVP I almost always use it instead of building a custom billing screen.
This guide covers what the portal lets customers do, how to configure it in the Dashboard, how to create portal sessions from a Next.js server, plan switching and proration settings, cancellations, the webhooks that keep your database correct, and deep links. I checked every setting against Stripe's documentation on November 30, 2026. If you have not set up subscriptions yet, start with Setting up Stripe subscriptions for a SaaS MVP: what you actually need.
## What is the Stripe customer portal?
It is a Stripe-hosted, co-branded page where a customer manages their own subscription, payment methods and invoices, reached through a temporary link your server creates.
Your app shows a "Manage billing" button. When it is clicked, your server asks Stripe for a portal session for that customer, Stripe returns a URL, and you redirect the browser there. The customer makes their changes, then clicks the link back to your app.
Stripe offers two ways in. The no-code option is activated in the Dashboard and gives you a login link where customers sign in with their email. The API option creates sessions from your server for customers who are already signed in to your app. For a SaaS, the API route is the right one, because your user is authenticated already and should not need a second login.
The portal is localized automatically based on the customer's browser language, supports a long list of payment methods, and uses your branding from the Dashboard. One limitation shapes the design: you cannot display it inside an iframe, so it is always a redirect.
## What can customers do in the portal?
Customers can update billing details and payment methods, view and pay invoices, change plans or quantities, pause, and cancel, depending on what you enable.
From Stripe's feature list, the portal can let customers:
- Update billing information, including tax IDs.
- Update payment methods.
- Update, pause and resume subscriptions.
- Cancel immediately or at the end of the current billing period.
- Pay, download and view current and past invoices.
There are limits worth knowing before you design your pricing. If a subscription uses multiple products, usage-based billing, trial offers, or sends invoices for collection, the customer can cancel it in the portal but cannot update it. Subscriptions with a subscription schedule update already queued cannot be updated or canceled. When you allow plan switching, you can offer at most 10 products. You also cannot have two prices with the same product and the same billing interval, so a student price needs its own product.
If your pricing is usage-based, read Stripe usage-based billing first, since portal plan switching will not cover those subscriptions.
## How do you configure the portal in the Dashboard?
Open the customer portal settings under Billing in the Dashboard, configure sandbox and live mode separately, and preview before saving.
The settings group into a few areas:
- Subscriptions: switch plan, update quantities, prorate updates, manage downgrades, pause, and promotion codes.
- Cancellations: allow cancel, collect a reason, show lost benefits, and offer retention coupons.
- Customer information: which billing fields a customer can edit (name, email, billing address, phone, shipping address, tax ID) and whether they can manage payment methods.
- Invoice history: visible or hidden.
- Business information: a headline (required), a terms of service link, a default redirect link, and an optional custom domain.
Two things trip people up. First, sandbox and live mode keep separate portal configurations, so a perfect test setup does nothing in production until you configure live mode too. Second, branding (logo, colors, font) lives in the branding settings, not on the portal page, and the business name comes from your public business details.
Use the Preview button while configuring, then open the portal for a sandbox customer from the customer's page under Actions to test it end to end.
## How do you create a portal session from your server?
Create the session in an authenticated server route using the Stripe customer ID stored in your database, then redirect to the URL Stripe returns.
In a Next.js App Router app, I use a route handler such as app/api/billing/portal/route.ts that accepts a POST from a "Manage billing" form. The handler:
- Reads the signed-in user from the session and finds their organization.
- Checks they are allowed to manage billing (owner or billing admin, not every member).
- Loads the organization's stripe_customer_id from the database.
- Calls the billing portal sessions create method with that customer and a return_url, such as your app's billing settings page.
- Redirects to the session's url.
Never accept a customer ID from the browser. If the client can send any customer ID, anyone can open anyone's billing. The ID comes from your database, keyed on the authenticated user.
The return_url is required unless you set a default redirect link in the Dashboard. I always pass it explicitly so it points at the right environment, and I build it from an environment variable like NEXT_PUBLIC_SITE_URL.
Sessions are short-lived: Stripe says a new session expires after 5 minutes if unused, and within 1 hour of the last activity once used. Create a fresh one on every click; do not cache the URL.
> If you need different portal settings for different customers (for example, an enterprise plan that should not see self-serve downgrades), create extra configurations with the API and pass the configuration ID when creating the session.
## How should plan switching and proration be set up?
Turn on switch plan, list the products customers may move between, and choose proration and downgrade behavior deliberately, because all of it defaults to off or immediate.
Switch plan works best for good, better, best pricing, where each tier is a product with monthly and yearly prices. You must set up a product catalog in the portal settings listing which products and prices are available. The portal shows product name and description, while price amount, currency and interval are fixed once a price is created.
Prorate subscription updates is off by default. Turned on, it credits customers for unused time when they change plan or quantity, and you can apply the proration immediately or at the end of the billing period. My usual choice for an MVP: prorate upgrades immediately so customers pay the difference and get access now, and schedule downgrades for the end of the period with the manage downgrades setting, so nobody loses features they already paid for.
Scheduled downgrades work by attaching a subscription schedule, so follow Stripe's guidance on not overwriting it from your own code.
Watch trials: by default, changing a trialing subscription ends the trial and invoices immediately. To keep the trial, set the subscription update trial behavior to continue the trial in your configuration.
![SQWAD pricing tiers: Starter $99 a month, Pro $399 a month, Scale $999 a month plus 1%, with the first month free.](/shots/sqwad-home-s4.jpg)
Tiered pricing like the SQWAD plans I set up is the shape the portal's switch plan feature is designed for: a small number of products, each with a clear set of features.
## How do cancellations work in the portal?
Customers can cancel immediately or at the end of the period, and you can collect a reason, show lost benefits and offer a retention coupon first.
Cancel subscription is on by default, along with collecting a cancellation reason and showing lost benefits. Retention coupons are off by default. If you cancel at period end, customers can renew until the period ends.
For most SaaS products I set cancellation to the end of the billing period. The customer keeps what they paid for, you get a chance to win them back, and your app gets a clear date to remove access. Store the cancellation reason from the webhook; it is free product research.
Here is how that plays out in an illustration with a made-up product. A team on a $49 monthly plan cancels on the 10th. The portal sets the subscription to cancel at period end, Stripe sends customer.subscription.updated, and my webhook handler stores the end date and reason on the organization. The app shows a banner with the date access ends and a button to resume. On the renewal date Stripe sends customer.subscription.deleted, and the handler moves the organization to a read-only free state rather than deleting anything, so a returning customer finds their data intact.
## Which webhooks keep your database in sync?
Listen to the subscription and customer events, because every change in the portal happens outside your app.
The events I handle at minimum:
- customer.subscription.updated: plan, quantity and status changes, and cancellations scheduled for period end.
- customer.subscription.deleted: the subscription has ended, so revoke access.
- customer.subscription.paused and customer.subscription.resumed: suspend and restore access when the pause actually starts and ends.
- customer.updated: billing details or default payment method changed.
- payment_method.attached and payment_method.detached, if you show card details in your app.
To detect a scheduled cancellation, check cancel_at_period_end on classic billing mode subscriptions, or cancel_at on flexible billing mode, as Stripe's docs describe. Stripe also warns not to use the billing email as a login credential, since customers can change it in the portal.
If events are not arriving or your app is not updating, the usual causes are in Stripe payment went through but your app did not update? Fix the webhook.
## When should you use portal deep links?
Use deep links (flows) when you want customers to complete one specific action without seeing the rest of the portal.
Flows are created by adding flow data to the session. The types are payment_method_update, subscription_cancel, subscription_pause, subscription_update, subscription_update_confirm and customer_update. Navigation to the rest of the portal is hidden, and you can set after completion behavior to redirect back to your app.
Two I use often: a payment method update link inside a "your payment failed" banner, and subscription_update_confirm behind my own pricing page, so my page picks the plan and Stripe shows the proration preview, handles 3D Secure and confirms.
## The bottom line
The Stripe customer portal saves an MVP weeks of billing work. Configure it in the Dashboard for both sandbox and live mode, turn on plan switching with a clear product catalog, decide proration and downgrade timing on purpose, and cancel at period end. Create sessions only on the server from the customer ID in your database, pass an explicit return URL, and treat webhooks as the source of truth for access. Add deep links where a single action matters, and you will rarely need a custom billing screen before product-market fit.`,
  },
  {
    slug: 'saas-email-notifications',
    title: 'SaaS email notifications: transactional vs product vs marketing, preferences, queues and an in-app inbox',
    description: 'How to design SaaS email notifications: transactional vs product vs marketing email, preferences and unsubscribe, digests, queues, retries and in-app inboxes.',
    date: d,
    keywords: ['SaaS email notifications', 'SaaS notification system', 'notification preferences SaaS', 'in-app notification center', 'Knock vs Novu'],
    service: 'saas-mvp-development',
    shortAnswer: 'Split SaaS email into three streams (transactional, product notifications and marketing), give each its own rules for preferences and unsubscribe, and send everything through a queue with retries rather than inside the request. Add an in-app notification center when users get more than a few notifications a week, and consider a service like Knock or Novu once you need many channels, digests and per-user preferences.',
    takeaways: [
      'Transactional emails like password resets are largely exempt from CAN-SPAM, but marketing emails need an opt-out, a postal address and to honor opt-outs within 10 business days.',
      'Store notification preferences per user, per category and per channel, and never let users turn off security emails.',
      'Write every notification to your database first, then send it from a background job with retries and an idempotency key.',
      'Digests replace bursts of similar notifications and protect both the user and your sender reputation.',
      'Knock and Novu earn their cost when you add channels, digests and preference centers faster than you can build them.',
    ],
    faqs: [
      { q: 'Do transactional emails need an unsubscribe link?', a: 'Under the FTC CAN-SPAM guidance, messages whose primary purpose is transactional or relationship content are exempt from most rules, but anything promotional needs an opt-out; this is general information, not legal advice.' },
      { q: 'What does Gmail require from bulk senders?', a: 'For senders of more than 5,000 messages a day to Gmail, Google requires SPF, DKIM and DMARC, one-click unsubscribe for marketing and subscribed messages, and a reported spam rate below 0.3 percent.' },
      { q: 'How much does Knock cost?', a: 'At the time of writing, Knock is free for up to 10,000 messages a month, and its Starter plan is $250 a month with 50,000 messages, then $0.005 each.' },
      { q: 'Should notifications be sent inside the API request?', a: 'No, save the notification and enqueue a job, so a slow or failing email provider never slows down or breaks the action the user just took.' },
      { q: 'Can Thomas Osayi build email notifications into my SaaS?', a: 'Yes, transactional emails and a basic notification setup fit the SaaS MVP package from $1,200 over about 21 days, and multi-channel notifications with an in-app inbox suit the Full SaaS Platform package from $3,000.' },
    ],
    sources: [
      { title: 'CAN-SPAM Act: A Compliance Guide for Business', publisher: 'Federal Trade Commission', url: 'https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business' },
      { title: 'Email sender guidelines', publisher: 'Google', url: 'https://support.google.com/mail/answer/81126' },
      { title: 'Knock pricing', publisher: 'Knock', url: 'https://knock.app/pricing' },
      { title: 'Novu pricing', publisher: 'Novu', url: 'https://novu.co/pricing' },
    ],
    body: `Most SaaS apps start sending email the same way: a call to the email provider right inside the route that created the account, the invite, or the comment. It works until the provider has a slow minute, a user asks to stop getting comment emails but still wants password resets, or someone gets 40 emails in an hour because their team imported a spreadsheet.
A notification system is the layer that prevents those problems. This post covers the architecture I use: the three kinds of email a SaaS sends, preferences and unsubscribe rules (checked against the FTC's CAN-SPAM guide and Google's sender guidelines on November 30, 2026), queues and retries, digests, an in-app notification center, templates, deliverability basics, and when a service like Knock or Novu makes sense. If you are choosing an email provider, that is a separate decision covered in Resend vs SendGrid vs Postmark: transactional email for your AI-built app.
## What kinds of email does a SaaS send?
A SaaS sends three kinds of email, transactional, product notifications and marketing, and each needs different rules.
- Transactional: password resets, magic links, email verification, receipts, invoices, payment failed notices, security alerts. The user triggered them or needs them to use the account.
- Product notifications: someone commented, a task was assigned, a report is ready, an import finished, a teammate joined. Useful, but the user should control them.
- Marketing: newsletters, feature announcements, promotions, trial nudges that sell an upgrade. These are commercial messages with the strictest rules.
The line between the last two matters. "Your export is ready" is a notification. "Upgrade to Pro to export faster" is marketing, even if it is sent by the same system. A subject line or opening that reads like an ad can turn a message into a commercial one.
I keep the three streams separate in code (a category field on every notification), in preferences, and often in sending infrastructure, so a marketing campaign that gets spam complaints does not drag down password reset deliverability.
## Which emails need an unsubscribe link, and what does the law require?
Marketing email needs a working opt-out under CAN-SPAM, transactional email is largely exempt, and product notifications should have an easy off switch anyway. This is general information, not legal advice.
The FTC's CAN-SPAM compliance guide lists the core rules for commercial email: accurate header information, a subject line that reflects the content, clear disclosure that the message is an advertisement, your valid physical postal address, and a clear way to opt out. Opt-outs must be honored within 10 business days, the mechanism must work for at least 30 days after sending, and you cannot charge a fee or ask for more than an email address. You also cannot contract away responsibility to a vendor. The guide puts penalties at up to $53,088 per violating email.
Messages whose primary purpose is transactional or relationship content are exempt from most of those provisions, though they still cannot have false or misleading routing information.
Google adds its own requirements for Gmail. All senders need SPF or DKIM and a reported spam rate below 0.3 percent. Senders of more than 5,000 messages a day need SPF and DKIM, DMARC, and one-click unsubscribe for marketing and subscribed messages, plus a visible unsubscribe link in the body.
## How should notification preferences be modeled?
Store preferences per user, per notification category and per channel, with sensible defaults and a few categories users cannot turn off.
A simple model that scales a long way:
- notification_categories: a fixed list in code, such as comments, assignments, billing, product_updates, marketing.
- notification_preferences: user_id, category, channel (email, in_app, push), enabled, updated_at.
- A default per category and channel, used when no row exists.
Security and billing emails (password reset, new sign-in, payment failed) are not optional, so the settings page shows them as always on. Marketing defaults to whatever your consent flow collected. In multi-tenant apps, decide whether preferences are per user or per user per organization; someone in three workspaces may want comments from one and silence from the others.
The unsubscribe link in each email should go to a signed URL that turns off that category without requiring a login, plus a link to the full preferences page.
## How do you queue and retry notification sends?
Write the notification to your database first, then send it from a background job with retries and an idempotency key.
The flow I use:
- The action (comment created) writes a notification row in the same transaction: recipient, category, payload, status pending.
- A background job picks it up, checks preferences, renders the template, and calls the email provider with the notification ID as an idempotency key where the provider supports one.
- On success the status becomes sent with the provider's message ID; on failure the job retries with backoff, and after the final attempt the row is marked failed for review.
This is an outbox pattern. The user's action never waits on the email provider, a provider outage delays emails instead of losing them, and you can always answer "did we send it?" from your own data.
For the job runner, compare the options in Inngest vs Trigger.dev for background jobs in a Next.js SaaS. Short sends like these suit a step-based runner well. I also cover scheduled sends in Cron jobs and background jobs in Next.js on Vercel.
SQWAD works this way in spirit: when a brand adds tracking to a creator's sample order, SQWAD stores the order number, moves the creator to Shipped and emails them, and the posting deadline starts on delivery. The email is one consequence of a state change, not the state change itself.
![The SQWAD product seeding page I built: applications, Shopify sample orders, delivery and posting deadlines.](/shots/sqwad-product-seeding.jpg)
> Record the provider's message ID on every sent notification. When a customer says they never got an email, that ID is how you find out in seconds whether it bounced, landed in spam, or was never sent.
## When should you send a digest instead of instant emails?
Send a digest when the same kind of notification can arrive many times in a short window and none of them is urgent.
Comments on a busy document, activity in a shared workspace, new applications to review: one email per event turns into noise, and noise turns into spam complaints. A digest collects pending notifications for a user and category over a window (an hour, or a daily send at a local time) and sends one summary.
Implementation: instead of sending immediately, mark eligible notifications as digest-pending, and run a scheduled job that groups them by user and category, renders one email, and marks them all sent. Let users choose instant or daily for noisy categories in their preferences.
Keep urgent things instant: security alerts, payment failures, direct mentions.
## Do you need an in-app notification center?
Add one when users receive more than a handful of notifications a week, or when some events matter only while the user is in the app.
An in-app center is a bell icon with an unread count and a list. The data model reuses the same notification rows, with a read_at column and a channel of in_app. Users mark items read, and clicking one goes to the thing it is about.
In a Firebase app, a realtime listener on the user's notifications makes the count update live, which is part of why I built SQWAD on Firebase: creator portals need status changes to show up without a refresh. In a Postgres app, polling every 30 to 60 seconds or a realtime subscription works fine at MVP scale.
The in-app center also lets you send fewer emails. Low-value events can go in-app only, with an email digest for anything unread after a day.
## How should you manage email templates?
Keep templates in code, versioned with the app, with a plain text version and a preview for every one.
Templates in your repository go through code review, can be tested, and change with the features they describe. I keep each template as a component that takes typed props, render it to HTML and plain text, and keep a local preview route listing every template with sample data.
Rules that save trouble later: one primary action per email, the reason the user is receiving it in the footer ("you are getting this because you are assigned to Project X"), a preferences link, and no images for essential information.
I also keep a short list of every template with its category, trigger and whether it can be turned off. It sounds like paperwork, but it is the document you reach for when a customer asks why they got an email, when you write the preferences page, and when a new developer needs to add a notification without breaking the rules above. With a dozen templates it fits on one screen, and it keeps the product notification and marketing lines from blurring.
## What deliverability basics matter for a SaaS?
Authenticate your domain, separate streams, and keep complaints low.
- Set up SPF, DKIM and DMARC on your sending domain, as Google's guidelines require at volume.
- Send transactional and marketing mail from different subdomains or streams so one cannot damage the other.
- Remove hard bounces and complainers automatically, using your provider's webhooks.
- Watch your spam rate in Google Postmaster Tools and stay well under 0.3 percent.
- Never buy lists, and use double opt-in for marketing if your audience is cold.
## When does a service like Knock or Novu make sense?
Use a notification service when you need several channels, digests, preferences and an in-app feed faster than you can build them.
At the time of writing, Knock is free for up to 10,000 messages a month, and Starter is $250 a month with 50,000 messages, then $0.005 each. Novu's free plan includes 10,000 workflow runs a month, Pro starts from $30 a month with 30,000 or more workflow runs, and Team starts from $250 a month.
For an MVP with a few emails and one channel, the outbox pattern above is a few days of work and costs nothing extra. Once you add push, SMS, Slack, digests and a preference center across many categories, a service usually costs less than the time to build and maintain it.
## The bottom line
Treat SaaS email as three streams with different rules: transactional mail that always sends, product notifications users control, and marketing with a working opt-out and a postal address. Save every notification before sending, send from a queue with retries, record the provider's message ID, and use digests and an in-app center to cut noise. Authenticate your domain and keep complaints low. Build this yourself for an MVP, and reach for Knock or Novu when channels and preferences start multiplying.`,
  },
];
