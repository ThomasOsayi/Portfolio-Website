// Generated articles, batch 54 (Dec 24 2026). Prices come only from the packages in seo.ts.
// Third-party prices, versions, licenses, legal and platform facts verified on Dec 24 2026 against the pages listed in each post's sources.
import type { Post } from '../seo';

const d = '2026-12-24';

export const postsGen54: Post[] = [
  {
    slug: 'appwrite-vs-supabase',
    title: 'Appwrite vs Supabase (and Firebase) for a SaaS MVP: pricing, free tiers and which to pick',
    description: 'Appwrite vs Supabase for a SaaS MVP, with Firebase as a third option: free tier limits and plan prices at the time of writing, pros, cons and a pick per team type.',
    date: d,
    keywords: ['Appwrite vs Supabase', 'Appwrite pricing', 'Supabase pricing', 'Appwrite vs Firebase', 'backend as a service for SaaS'],
    service: 'saas-mvp-development',
    shortAnswer: 'Pick Supabase when your SaaS is relational (accounts, teams, invoices, reports) and you want real Postgres with SQL, row level security and a large ecosystem. Pick Appwrite when you want one open source backend with auth, a document style database, storage, functions and realtime behind one SDK, and generous usage limits on the $25 a month Pro plan at the time of writing. Firebase still fits mobile-first apps that live on Google Cloud.',
    takeaways: [
      'At the time of writing, both Appwrite Pro and Supabase Pro start at $25 a month and both include $10 a month of compute credit.',
      'Both free tiers pause projects after one week of inactivity at the time of writing, so neither is a safe home for a paying customer.',
      'Supabase gives you a real Postgres database, which matters most for SaaS data with joins, reports and strict per-tenant access rules.',
      'Appwrite bundles more usage into Pro (for example 2TB of bandwidth and 200K monthly active users at the time of writing), which helps media-heavy or high-traffic apps.',
      'Firebase remains the default for mobile apps that need offline sync, but Cloud Functions requires the pay-as-you-go Blaze plan.',
    ],
    faqs: [
      { q: 'Is Appwrite cheaper than Supabase?', a: 'At the time of writing both Pro plans start at $25 a month, so the difference comes from overages: Appwrite includes more bandwidth and users per project, while Supabase includes more database disk per dollar for relational data.' },
      { q: 'Is Appwrite a good Supabase alternative?', a: 'Yes, if your data is mostly documents and you want auth, storage, functions and realtime in one SDK, but Supabase is the stronger choice when you need SQL joins, views and Postgres extensions.' },
      { q: 'Do Appwrite and Supabase free projects pause?', a: 'Yes, at the time of writing both free plans pause projects after one week of inactivity, and paid plans do not pause.' },
      { q: 'Can I self-host Appwrite or Supabase?', a: 'Both are open source and can be self-hosted with Docker, but you then own upgrades, backups, email delivery and security patches yourself.' },
      { q: 'Can Thomas Osayi build my SaaS on Appwrite or Supabase?', a: 'Yes, the SaaS MVP package from $1,200 (21 days) covers auth, a dashboard, the database and payments on either backend.' },
    ],
    sources: [
      { title: 'Appwrite Cloud pricing', publisher: 'Appwrite', url: 'https://appwrite.io/pricing' },
      { title: 'Supabase pricing', publisher: 'Supabase', url: 'https://supabase.com/pricing' },
      { title: 'Firebase pricing plans', publisher: 'Google Firebase', url: 'https://firebase.google.com/docs/projects/billing/firebase-pricing-plans' },
    ],
    body: `Appwrite and Supabase look almost identical from a distance. Both are open source backends you can run in their cloud or host yourself, both give you auth, a database, file storage, serverless functions and realtime, and both have a $25 a month Pro plan at the time of writing. Founders pick one, build for three weeks, and only then discover the difference that actually matters: the shape of the database underneath.

This post is about that choice for a SaaS MVP, with Firebase included as a third option because it is still the backend most people compare against. I have already written "Firebase vs Supabase for your MVP: how to choose" and "Convex vs Supabase for a SaaS", so I will not repeat those head to heads here. The focus is Appwrite, which comes up more and more when founders want something like Firebase that they can also self-host.

## What is the real difference between Appwrite and Supabase?

Supabase is a managed Postgres database with services built around it, while Appwrite is a set of backend services with its own database API on top.

With Supabase, the center of everything is a real Postgres instance. You write SQL, create tables with foreign keys, add views and functions, and protect rows with row level security policies. Auth, storage and Edge Functions all integrate with that database. If you outgrow Supabase, you can take a pg_dump and move to any Postgres host.

Appwrite is organized around services: Auth, Databases, Storage, Functions, Messaging and Realtime, all reached through one SDK and one console. Its database is accessed through Appwrite's own API with permissions set per collection or per document, rather than through raw SQL. That makes common app tasks quick and approachable, especially for developers coming from Firebase, but complex reporting queries and multi-table joins take more work.

So the deciding question is simple: is your product mostly relational data that you will slice and report on, or mostly documents, files and users that you read and write by ID?

## How much do Appwrite, Supabase and Firebase cost at the time of writing?

At the time of writing, Appwrite Pro and Supabase Pro both start at $25 a month per project with $10 of compute credit included, and Firebase is free on Spark and pay-as-you-go on Blaze.

### Appwrite

- Best for: teams that want auth, storage, functions and realtime in one SDK, apps with lots of file traffic, and anyone who may self-host later.
- Cost range: Free at $0 (2 projects, 75K monthly active users, 5GB bandwidth, 2GB storage, 500K database reads and 250K writes a month). Pro from $25 a month with 2TB bandwidth, 150GB storage, 200K monthly active users and 3.5M function executions per project, plus $10 a month of database compute credit. Extra projects are $15 each at the time of writing.
- Pros: generous Pro limits, one consistent SDK across web and mobile, permissions that are easy to reason about, and an open source codebase you can run yourself.
- Cons: no raw SQL for the hosted database, fewer third-party tutorials than Supabase, and reporting style queries need more application code.

### Supabase

- Best for: B2B and data-heavy SaaS products with teams, roles, invoices and dashboards.
- Cost range: Free at $0 (2 active projects, 500MB database, 50,000 monthly active users, 1GB storage, 5GB egress). Pro from $25 a month with 8GB of disk per project, 100,000 monthly active users, 100GB storage, 250GB egress and $10 of compute credit. Team is from $599 a month at the time of writing.
- Pros: real Postgres, SQL and migrations, row level security, a huge ecosystem, and an easy exit to any Postgres host.
- Cons: row level security is easy to get wrong (I cover this in "Is your Lovable or Bolt app leaking data? Check Supabase row level security"), and egress beyond the included amount is billed per GB.

### Firebase (third option)

- Best for: mobile-first apps that need offline sync and push notifications, and teams already on Google Cloud.
- Cost range: Spark is free, and at the time of writing the docs give an example of 50,000 Firestore reads and 20,000 writes per day at no cost. Blaze is pay-as-you-go and is required for Cloud Functions.
- Pros: excellent mobile SDKs, offline persistence, and mature realtime listeners.
- Cons: NoSQL data modeling for relational SaaS data, per-read billing that can surprise you, and the strongest lock-in of the three.

## How do the free tiers compare for an MVP?

All three free tiers are fine for building and demos, but none is a safe home for paying customers.

At the time of writing, both Appwrite Free and Supabase Free pause a project after one week of inactivity. That is fine while you are building every day and dangerous the week you go on vacation before launch. I wrote a whole post on recovering from it, "Supabase project paused? How to restore it", and the same lesson applies to Appwrite.

The limits also bite in different places:

- Supabase Free caps the database at 500MB, which a text-only SaaS will not hit for a while, but 1GB of storage disappears fast if users upload images.
- Appwrite Free gives more monthly active users (75K) but counts database reads and writes, so a chatty dashboard that refetches on every render can burn through 500K reads.
- Firebase Spark counts reads per day, and any project that needs server code has to move to Blaze anyway.

> Treat the free tier as your staging environment. The day you take the first payment, move production to a paid plan so it never pauses.

## Which one has the better database for a SaaS?

For most SaaS products Supabase has the better database, because SaaS data is relational and Postgres is built for exactly that.

Think about a typical B2B schema: organizations, members, roles, projects, invoices, audit events. You will want queries like "total paid invoices per organization last quarter, excluding archived projects". In Postgres that is one SQL statement with a join and a group by, and you can put it in a view that your dashboard reads. Supabase also lets you add indexes, check constraints and database functions, so the database itself enforces rules like "an organization must have exactly one owner".

In Appwrite you would model the same thing as collections with relationship attributes and query them through the API. It works, and for CRUD screens it is pleasant, but aggregation and reporting usually end up as code in a function that loops over documents. That is more code to write and more reads to pay for.

Where Appwrite's model is genuinely nicer is permissions on individual records. Granting read access on one document to one user or one team is a first-class concept, while in Supabase you express the same idea as a row level security policy in SQL.

If you are weighing Supabase against other Postgres hosts rather than against Appwrite, "Neon vs Supabase for a SaaS MVP" covers that angle.

## How do auth, storage and functions compare?

Auth and storage are roughly equal for an MVP, while functions differ in runtime choice and how they connect to the database.

Both platforms offer email and password, magic links, OAuth providers, and team or organization concepts. Appwrite has built-in Teams with roles, which maps nicely to a multi-tenant SaaS. Supabase leaves teams to your own tables, which is more work but gives you full control.

For storage, Appwrite buckets support per-file permissions and built-in image previews. Supabase Storage uses the same row level security policies as your tables, which is consistent but is a common source of "new row violates row-level security policy" errors on upload.

For server code, Appwrite Functions support several language runtimes and can be triggered by events, schedules or HTTP. Supabase Edge Functions run on Deno and are usually paired with database triggers or webhooks. In a Next.js app you can often skip both and put server logic in route handlers on Vercel, using the backend only for data, auth and files.

## Can you self-host, and does that matter?

Both can be self-hosted with Docker, but for an MVP the managed cloud is almost always the better use of your time.

Self-hosting sounds like free infrastructure. In practice it means you own upgrades, backups, SMTP for auth emails, TLS, monitoring and security patches. That is real work every month. Where self-hosting matters is later: for regulated customers who require data in their own cloud account, or for cost control at a scale where usage billing gets expensive.

Appwrite's self-hosted version is close to its cloud product, which is one of its strongest selling points. Supabase can also be self-hosted, and because the core is Postgres, you also have the option to move only the database to another host. Firebase cannot be self-hosted at all.

## A worked example: a scheduling SaaS for small clinics

Here is an illustration with a made-up business. A founder wants a scheduling SaaS for small physical therapy clinics: clinic accounts, staff roles, patients, appointments, reminders and a monthly report of visits per therapist.

Clinics, staff, patients and appointments are four related tables, and the monthly report is a classic join plus group by. That points to Supabase. Row level security keeps each clinic's rows private, a view powers the report, and a scheduled job sends reminders.

Now change the product: a mobile app where personal trainers upload workout videos for clients, with comments and likes. The data is mostly media and documents read by ID, bandwidth is the main cost, and per-document permissions matter. Appwrite's included 2TB of bandwidth on Pro at the time of writing and its document permissions make it the better fit. If the same app needs heavy offline use on phones, Firebase becomes a fair third choice.

For either version, a first working product fits my SaaS MVP package from $1,200 over 21 days: auth, dashboard, database and payments. If you only need one workflow proven first, MVP Starter from $250 over 7 days is enough.

## Which should you pick for your team?

Pick based on your data shape and your team's background, not on the free tier.

- Solo founder building a B2B SaaS with reports: Supabase.
- Team coming from Firebase that wants an open source alternative with similar ergonomics: Appwrite.
- Mobile-first consumer app with offline needs: Firebase, or Appwrite if you want to avoid Google lock-in.
- Product that must be self-hostable for customers: Appwrite first, Supabase second.
- Founder using an AI builder like Lovable or Bolt: Supabase, because those tools generate Supabase code by default.

Switching later is possible but costly. Moving from Firebase or Appwrite to Postgres means remodeling data, rewriting queries and migrating users, and that usually costs more than any monthly fee difference.

## The bottom line

Appwrite and Supabase cost the same to start at the time of writing, so decide on the database model. If your SaaS lives on joins, reports and strict tenant rules, choose Supabase and its real Postgres. If your product is mostly users, files and documents, and you value one SDK or the option to self-host, Appwrite is a strong and often more generous choice. Firebase is still the pick for offline-heavy mobile apps. Whatever you choose, move production off the free tier before your first paying customer.`,
  },
  {
    slug: 'vercel-ai-sdk-vs-langchain',
    title: 'Vercel AI SDK vs LangChain (vs calling the provider SDK) for a Next.js SaaS',
    description: 'Vercel AI SDK vs LangChain.js and LangGraph for adding AI to a Next.js SaaS, plus calling the provider SDK directly: versions, licenses, pros, cons and a pick per team.',
    date: d,
    keywords: ['Vercel AI SDK vs LangChain', 'Vercel AI SDK', 'LangChain.js', 'LangGraph.js', 'AI SDK Next.js'],
    service: 'saas-mvp-development',
    shortAnswer: 'For most Next.js SaaS products, use the Vercel AI SDK: it is a small, Apache-2.0 TypeScript library (version 7 at the time of writing) with streaming, tool calls and React chat hooks that fit the App Router. Reach for LangChain.js with LangGraph when you need long-running, stateful agents with persistence and human approval steps. Call the provider SDK directly when you only use one model for one or two simple features.',
    takeaways: [
      'At the time of writing, the ai package is on major version 7 under the Apache-2.0 license, with AI SDK 7 announced by Vercel on June 25, 2026.',
      'At the time of writing, LangChain.js and LangGraph.js are both on 1.x releases, and createAgent in LangChain is built on top of LangGraph.',
      'All three options are free libraries, so the real costs are model tokens and the developer time spent wiring and maintaining them.',
      'The AI SDK is strongest at streaming chat UIs and provider switching inside Next.js, while LangGraph is strongest at durable, multi-step agent workflows.',
      'Calling the OpenAI or Anthropic SDK directly is the simplest choice when you have one model and no plans to switch.',
    ],
    faqs: [
      { q: 'Is the Vercel AI SDK free?', a: 'Yes, the AI SDK is an open source library under the Apache-2.0 license at the time of writing, and you only pay your model provider or gateway for tokens.' },
      { q: 'Do I need LangChain to build an AI agent?', a: 'No, the AI SDK has its own agent and tool loop abstractions, and many SaaS agents are short tool loops that do not need LangGraph.' },
      { q: 'Can I use the AI SDK without deploying on Vercel?', a: 'Yes, the AI SDK is a normal npm package that runs in any Node.js environment, including other hosts and your own servers.' },
      { q: 'Can I use LangChain and the AI SDK together?', a: 'Yes, some teams run LangGraph agents on the server and use the AI SDK hooks for the chat interface, though it adds a second abstraction to maintain.' },
      { q: 'Can Thomas Osayi add AI features to my Next.js SaaS?', a: 'Yes, one AI workflow fits the MVP Starter package from $250 (7 days), and a full product with auth, payments and AI fits the SaaS MVP package from $1,200 (21 days).' },
    ],
    sources: [
      { title: 'AI SDK 7', publisher: 'Vercel', url: 'https://vercel.com/blog/ai-sdk-7' },
      { title: 'ai package on jsDelivr (version and license)', publisher: 'jsDelivr', url: 'https://www.jsdelivr.com/package/npm/ai' },
      { title: 'What is new in LangChain v1 (JavaScript)', publisher: 'LangChain', url: 'https://docs.langchain.com/oss/javascript/releases/langchain-v1' },
      { title: 'LangChain and LangGraph agent frameworks reach v1.0 milestones', publisher: 'LangChain', url: 'https://blog.langchain.com/langchain-langgraph-1dot0' },
    ],
    body: `Once you decide to add AI to a Next.js SaaS, the next question is which library sits between your code and the model. The two names that come up most are the Vercel AI SDK and LangChain, and the third option, which people forget, is to skip both and call the OpenAI or Anthropic SDK yourself.

I already cover what to build in "How to add AI to your SaaS app: practical features, server routes, costs and guardrails", and which model provider to choose in "OpenAI API vs Claude API for a SaaS". This post sits between those two. It is only about the code layer: which library you should install, and what you give up with each.

## What does each option actually do?

The AI SDK is a TypeScript toolkit for calling models and streaming results into a UI, LangChain.js is a framework for building agents and chains, and the provider SDK is a thin client for one vendor's API.

The AI SDK, published as the ai package, gives you functions like generateText and streamText, a tool helper for function calling, structured output, an agent class for tool loops, and React hooks like useChat for chat interfaces. Provider packages let you swap OpenAI for Anthropic or Google by changing one line.

LangChain.js gives you a standard model interface, tools, and since version 1 a createAgent function with middleware for things like summarization, PII redaction and human approval. It is built on LangGraph, a lower-level library for stateful graphs of steps with persistence, streaming and the ability to pause and resume.

The provider SDK, such as the official openai or @anthropic-ai/sdk packages, maps one to one onto the vendor's HTTP API. Nothing is abstracted, so nothing is hidden either.

## How do the three compare at the time of writing?

At the time of writing, all three are free open source libraries, the AI SDK is on version 7 under Apache-2.0, and LangChain.js and LangGraph.js are on 1.x under MIT.

### Vercel AI SDK

- Best for: Next.js SaaS products with chat, streaming text, structured extraction and short tool loops.
- Cost range: free library. You pay tokens to your provider. Build time for a first feature is usually days, not weeks.
- Pros: designed for TypeScript and React, first-class streaming into the App Router, the useChat hook, simple provider switching, and an agent abstraction that covers most SaaS needs. AI SDK 7, announced June 25, 2026, added tool approvals, typed tool context, durable workflow agents and OpenTelemetry integration.
- Cons: major versions arrive often, and each one has a migration guide you will need to follow. Very complex, branching agent graphs are not its main focus.

### LangChain.js and LangGraph

- Best for: long-running agents with many steps, checkpoints, human review in the middle, and teams that also use LangChain in Python.
- Cost range: free libraries under the MIT license at the time of writing. LangChain also sells hosted tooling, which is optional and priced separately.
- Pros: createAgent plus middleware covers common agent patterns, LangGraph gives persistence and time travel for debugging, and the same concepts exist in Python.
- Cons: more abstraction to learn, a history of breaking changes (version 1 moved chains, retrievers and community integrations into the separate @langchain/classic package), and a heavier dependency tree in a serverless function.

### Calling the provider SDK directly

- Best for: one or two AI features, one model vendor, and teams that want zero abstraction.
- Cost range: free library, lowest maintenance for simple cases.
- Pros: every new vendor feature is available on day one, nothing between you and the API, and debugging is straightforward.
- Cons: switching providers means rewriting calls, and you build streaming to the browser, tool loops and retries yourself.

## Which is easiest to wire into the Next.js App Router?

The AI SDK is the easiest, because it was built around route handlers, streaming responses and React.

A typical AI SDK feature is a route handler at app/api/chat/route.ts that calls streamText and returns its stream as the response, plus a client component that uses useChat to render messages as they arrive. That is the whole loop. Auth, rate limiting and saving messages to your database go in the same route handler.

With LangChain you can do the same thing, but you usually stream the agent's events yourself and convert them into something the browser understands, or add an adapter. It is not hard, but it is more glue code.

With a provider SDK directly, you call the streaming endpoint, read chunks, and write them into a ReadableStream that your route returns. Then you write your own client code to read that stream and update state. For a single text box that is fine. For a full chat with tool calls and partial messages, you will end up rebuilding part of the AI SDK.

> Whatever you pick, keep model calls on the server. Never put a provider API key in a NEXT_PUBLIC_ variable, because anything with that prefix is shipped to the browser.

## Which handles agents and tool calls better?

For short tool loops both are good, and for long, stateful workflows LangGraph is stronger.

Most SaaS agent features are short: the model reads a request, calls two or three tools (look up the customer, check the order, draft a reply) and stops. The AI SDK's tool loop handles this well, and version 7 adds tool approvals so a user can confirm before a tool that changes data actually runs.

LangGraph shines when a workflow spans minutes or days: an onboarding agent that waits for a document upload, pauses for a manager's approval, then resumes from the exact step where it stopped. Its checkpointing and graph model were built for that. The AI SDK now has durable workflow agents too, so the gap is narrower than it was, but LangGraph has more depth here.

If you are connecting the model to internal company data, also read "How to connect Claude to your business data with MCP". Both libraries can use MCP tools, and that choice often matters more than the framework.

## What about lock-in, licensing and upgrade churn?

All three are permissively licensed, so lock-in comes from your code structure, not the license.

At the time of writing, the ai package is Apache-2.0 and LangChain.js and LangGraph.js are MIT. Both permit commercial use without paying anyone. The provider SDKs are also open source.

The real cost is churn. The AI SDK moved through several major versions in a short time, and each brought renamed functions and changed message formats. LangChain's move to version 1 also required import changes for older code. Neither is a reason to avoid them, but it is a reason to:

- Wrap model calls in your own small module, such as lib/ai.ts, so the rest of the app never imports the library directly.
- Pin versions in package.json and upgrade on purpose, with tests.
- Store messages in your database in your own format, not the library's internal format.

Doing this means a future switch between libraries touches one folder rather than the whole app.

## How do you test and monitor AI features with each option?

The AI SDK and LangChain both give you hooks for tracing, while with a raw provider SDK you log everything yourself.

AI features fail in quieter ways than normal code. A prompt change makes summaries longer, a tool starts returning errors the model politely ignores, or token use doubles after a release. You only notice if you record what happened on each call.

With the AI SDK, version 7 added a registerTelemetry function with an OpenTelemetry integration, per-step performance stats and lifecycle callbacks, so each model call and tool call can be traced into whatever observability tool you already use. With LangChain, LangGraph's persistence lets you replay a run step by step, and LangChain's own hosted tracing is available as an optional paid product. With a provider SDK, you wrap each call and log the model, input size, output size, latency and errors to your own table.

Whichever route you take, store at least these fields per call: user or organization ID, feature name, model, tokens in and out, duration, and whether the user accepted the result. That table answers both "why is our AI bill up?" and "is this feature actually useful?". For unit tests, mock the model layer behind your lib/ai.ts module so tests do not spend tokens.

## A worked example: a support ticket summarizer

Here is an illustration with a made-up product. A helpdesk SaaS wants a "Summarize and suggest reply" button on every ticket, streaming the answer into a side panel, and later a chat where agents can ask questions about a customer's history.

With the AI SDK: one route handler calls streamText with the ticket thread and a system prompt, the panel uses useChat, and a tool called getCustomerHistory reads from Postgres when the agent asks follow-up questions. This is a few days of work, and switching from one provider to another for cost reasons is a one-line change.

With LangChain: createAgent with the same tool and a summarization middleware for long threads. It works well, with more setup and more concepts for the next developer to learn.

With the provider SDK: the first button is simple, but the streaming chat with tools means writing your own loop and stream parser.

For this product I would choose the AI SDK. A single feature like this fits my MVP Starter package from $250 over 7 days, and a full product around it fits the SaaS MVP package from $1,200 over 21 days.

## Which should you pick?

Pick the smallest tool that covers the features you are actually building this quarter.

- Next.js SaaS adding chat, summaries, extraction or a short agent: Vercel AI SDK.
- Product built around a long-running, multi-step agent with approvals and resumable state: LangChain.js with LangGraph.
- One feature, one vendor, no plans to switch: the provider SDK directly.
- Team that already runs LangChain in Python: LangChain.js, so concepts carry over.
- Founder who is not sure yet: start with the AI SDK and keep it behind your own lib/ai.ts module.

None of these choices fixes prompt quality, cost limits or data privacy for you. Those are covered in my posts on adding AI features and on choosing between OpenAI and Claude.

## The bottom line

For adding AI to a Next.js SaaS, the Vercel AI SDK is the default I recommend: it is free, Apache-2.0, on version 7 at the time of writing, and it makes streaming UIs and tool calls short to write. Choose LangChain.js and LangGraph when your product is a durable, multi-step agent rather than a few AI features. Call the provider SDK directly when your needs are small and you are committed to one vendor. Whichever you choose, wrap it in your own module so the next major version is a small change instead of a rewrite.`,
  },
  {
    slug: 'stripe-proration',
    title: 'Stripe proration explained: upgrades, downgrades, proration_behavior, billing_cycle_anchor and seat changes',
    description: 'How Stripe proration works for SaaS upgrades, downgrades and seat changes: create_prorations, always_invoice and none, billing_cycle_anchor and previewing the invoice.',
    date: d,
    keywords: ['Stripe proration', 'Stripe proration_behavior', 'Stripe always_invoice', 'Stripe billing_cycle_anchor', 'Stripe preview invoice proration'],
    service: 'saas-mvp-development',
    shortAnswer: 'Stripe proration charges or credits a customer for the part of the billing period left after a subscription change, calculated to the second by default. You control it with proration_behavior: create_prorations (the default) adds the adjustment to the next invoice, always_invoice bills it immediately, and none skips it. Preview the result with the Create Preview Invoice endpoint and pass the same proration_date when you apply the change.',
    takeaways: [
      'Stripe calculates prorations down to the second by default, so the amount changes slightly between preview and update unless you pin proration_date.',
      'The default proration_behavior is create_prorations, which creates proration items but usually does not bill them until the next invoice.',
      'Use always_invoice for upgrades you want paid immediately, and none when you want no adjustment at all.',
      'Negative prorations from downgrades are not automatically refunded to the card, so decide and document your downgrade policy.',
      'From API version 2026-09-30.endive, billing_cycle_anchor on subscription updates is an object with a type field, such as type now.',
    ],
    faqs: [
      { q: 'What is the default proration behavior in Stripe?', a: 'The default is create_prorations, which creates proration line items when a change affects the current period, and those items are usually collected on the next invoice.' },
      { q: 'Does Stripe refund the difference on a downgrade?', a: 'No, Stripe creates a credit proration but does not automatically refund it to the card, and you can issue a refund manually if your policy requires one.' },
      { q: 'How do I show the customer the prorated amount before they upgrade?', a: 'Call the Create Preview Invoice endpoint with the subscription and the new items in subscription_details, then pass the same proration_date when you update the subscription.' },
      { q: 'Are usage-based prices prorated?', a: 'No, according to Stripe docs usage-based billing is not subject to proration, because usage is charged after it happens.' },
      { q: 'Can Thomas Osayi set up upgrades and seat billing in my SaaS?', a: 'Yes, Stripe subscriptions with plan changes and seat quantities are part of the SaaS MVP package from $1,200 (21 days).' },
    ],
    sources: [
      { title: 'Prorations', publisher: 'Stripe Docs', url: 'https://docs.stripe.com/billing/subscriptions/prorations' },
      { title: 'Set the subscription billing renewal date', publisher: 'Stripe Docs', url: 'https://docs.stripe.com/billing/subscriptions/billing-cycle' },
      { title: 'Unifies the billing cycle anchor format across Subscriptions and Invoices', publisher: 'Stripe Changelog', url: 'https://docs.stripe.com/changelog/endive/2026-09-30/polymorphic-billing-cycle-anchor' },
    ],
    body: `The first time a customer upgrades mid-month, most SaaS founders find out what proration means from a support email: "Why was I charged $13.42?" Stripe did exactly what it was told. The problem is that nobody decided what it should be told.

This post is the deep dive on that one topic. The general setup of products, prices, Checkout and webhooks is in "Setting up Stripe subscriptions for a SaaS MVP", and letting customers switch plans themselves is in "Stripe customer portal for a SaaS MVP". Here I focus on what happens to money when a subscription changes in the middle of a billing period, and how to control it from your own code.

## What is Stripe proration?

Proration is Stripe charging or crediting a customer for the unused or remaining part of a billing period when their subscription changes.

Stripe's own example is the clearest. A customer on a $10 monthly plan upgrades to a $20 plan exactly halfway through the month. Stripe credits $5 for the unused half of the old plan and charges $10 for the remaining half of the new plan, so the customer owes an extra $5. By default the invoice shows these as two separate line items, a credit and a debit.

Prorations are created by changes that affect what the customer owes for the current period. According to the Stripe docs, that includes:

- Changing the price on a subscription item
- Changing the quantity, for example seats
- Adding or removing subscription items
- Adding a trial to an active subscription
- Changing the billing cycle anchor
- Setting cancel_at to a date inside the current period

Changing metadata, the default payment method or a coupon on its own does not create prorations.

![SQWAD pricing tiers: Starter $99/month, Pro $399/month, Scale $999/month plus 1%, first month free](/shots/sqwad-home-s4.jpg)

Tiered plans like the ones I set for SQWAD, Starter at $99, Pro at $399 and Scale at $999 a month plus 1%, are exactly where this matters: a mid-month move between tiers needs a clear rule about what the customer pays today.

## How does Stripe calculate a proration?

Stripe calculates prorations to the second by default, using the current billing period's start and end times.

The math is time based. Stripe takes the fraction of the period remaining, credits that fraction of the old price, and debits that fraction of the new price. A few details are worth knowing:

- Proration uses the subscription's discounted price, and proration line items are marked discountable false, so coupons are not applied twice.
- Because the calculation runs to the second, the amount you show in a preview can differ by a few cents from the actual update unless you pin the time with proration_date.
- If you want daily or monthly granularity instead of seconds, Stripe offers proration customizations.
- Usage-based prices are not prorated at all, because usage is billed after the fact. If you meter usage, see "Stripe usage-based billing".

There is also a trap with unpaid invoices. Stripe assumes earlier invoices will be paid, so a customer with an unpaid invoice who downgrades can receive a credit for time they never paid for. Stripe's docs suggest setting proration_behavior to none in that situation.

## What do create_prorations, always_invoice and none do?

These are the three values of proration_behavior, and they decide when, or whether, the adjustment is billed.

### create_prorations

This is the default. Stripe creates the proration line items and leaves them pending, so they normally appear on the customer's next regular invoice. The customer gets the new plan right away and pays the difference at renewal. It is the friendliest option for the customer and the riskiest for you, because someone can upgrade, use the higher tier for weeks and churn before paying.

### always_invoice

Stripe calculates the proration and immediately generates an invoice for it. For upgrades, this is usually what a SaaS wants: the customer pays the difference now, and if the card fails your normal failed-payment handling kicks in. I cover that in "Stripe failed payment retries for SaaS".

### none

No proration items are created. The customer simply pays the new price at the next invoice. This is useful for downgrades that take effect without credits, for internal corrections, and for the unpaid invoice case above. There is no setting that disables prorations for a subscription permanently, so you pass none on every request where you want it.

> Pick one rule for upgrades and one for downgrades, write them on your pricing page or terms, and enforce them in a single server function. Mixed behavior is what generates confused support emails.

## How should you handle upgrades and downgrades?

The common SaaS pattern is to bill upgrades immediately and apply downgrades at the end of the period.

For an upgrade, update the subscription item to the new price with proration_behavior set to always_invoice. The customer gets access now and pays the prorated difference now.

For a downgrade, you have two reasonable options:

- Apply it immediately with create_prorations. Stripe creates a credit for unused time on the higher plan. Stripe's docs are clear that negative prorations are not automatically refunded, so you refund manually if your policy promises money back.
- Schedule it for renewal so the customer keeps the higher plan until the period ends, then switches with no proration. A subscription schedule is the clean way to do this in the API.

Changing to a price with a different interval, such as monthly to yearly, resets the billing cycle anchor to the current time according to the Stripe docs, so the customer is invoiced for the new period straight away, with a credit for unused monthly time if prorations are on.

## What does billing_cycle_anchor change?

The billing cycle anchor sets the date future invoices align to, and resetting it starts a new billing period.

When you create a subscription, the anchor defaults to the creation date or the end of a trial. You can set it explicitly to bill everyone on the first of the month, in which case Stripe creates a prorated invoice for the partial period up to the first full invoice. Pass proration_behavior none at creation if you want that first partial period to be free.

On an existing subscription, you can reset the anchor to now. In current API versions this changed shape: from API version 2026-09-30.endive, Stripe's changelog says billing_cycle_anchor on a subscription update is an object with a type field, so you send billing_cycle_anchor[type]=now instead of the older string value now. Check which API version your SDK pins before copying an old snippet.

On classic billing mode, resetting to now sends an invoice immediately, and you should keep create_prorations so the customer is credited for days already paid. On flexible billing mode, the docs note that resetting to now does not automatically create an invoice unless you also set always_invoice. Setting the anchor to a specific timestamp on update was in preview at the time of writing and requires flexible billing mode.

## How do you preview the upcoming invoice before the customer confirms?

Call the Create Preview Invoice endpoint with the proposed change, show the total, then apply the change with the same proration_date.

The flow in a Next.js app looks like this:

- When the customer opens the change plan dialog, your server reads the subscription and calls invoices.createPreview with the customer, the subscription, and subscription_details containing the new items and a proration_date set to the current Unix time.
- You show the amount due and the proration lines to the customer, and keep the proration_date in the dialog state.
- When they confirm, your server calls subscriptions.update with the same items, the proration_behavior you chose, and the same proration_date.

Because Stripe prorates to the second, pinning proration_date is what makes the confirmed amount match the previewed amount. The preview call does not change the subscription, so it is safe to call every time the dialog opens.

## How do mid-cycle seat changes work?

Seat changes are quantity changes on a subscription item, and they prorate exactly like price changes.

If a team plan is $15 per seat a month and a customer adds two seats with ten days left in a thirty day period, Stripe debits roughly a third of $30 for the new seats. Removing seats creates a credit in the same way.

Here is an illustration with a made-up company. A project management SaaS charges per seat. The rules it settles on:

- Adding seats: update the quantity with always_invoice, so new seats are paid the moment they are added.
- Removing seats: update the quantity with proration_behavior none, so the lower price starts at renewal and no credits pile up.
- Bulk invites: change the quantity once for the whole batch, not once per invite, so the customer sees one charge instead of five.

Where the seat count lives in your database and how invites consume seats is covered in "Team accounts and invites in a SaaS app". Billing should follow that count from a single server function, and your webhook handler should treat Stripe as the source of truth for what was paid.

## What mistakes cause wrong proration amounts?

Most proration bugs come from defaults nobody chose and from changes made in more than one place.

- Leaving create_prorations on upgrades, so customers use the higher tier for weeks before paying.
- Previewing without proration_date, so the confirmed amount is a few cents off.
- Crediting downgrades while the last invoice is still unpaid.
- Letting both the customer portal and your own settings page change plans, with different proration settings in each.
- Copying an old billing_cycle_anchor snippet onto a newer API version.
- Testing only full-month changes. Use test clocks in a sandbox to jump to mid-period and check real numbers before going live, as described in "Stripe test mode vs live mode".

Setting this up properly, with previews, upgrade and downgrade rules, seat billing and webhooks, is part of my SaaS MVP package from $1,200 over 21 days.

## The bottom line

Stripe proration is simple once you make the decisions Stripe leaves open. Use always_invoice so upgrades are paid immediately, apply downgrades at renewal or with none, preview every change with the Create Preview Invoice endpoint, and pin proration_date so the customer pays exactly what they were shown. Treat seats as quantity changes with the same rules, and check your API version before touching billing_cycle_anchor.`,
  },
  {
    slug: 'saas-account-deletion',
    title: 'SaaS account deletion: how to design a delete-account flow (grace periods, Stripe, backups, GDPR, CCPA and Apple)',
    description: 'How to build SaaS account deletion: grace periods, what to delete in Stripe, auth, storage, analytics and backups, plus GDPR, CCPA and Apple rules at the time of writing.',
    date: d,
    keywords: ['SaaS account deletion', 'delete account flow', 'GDPR right to erasure SaaS', 'CCPA deletion request', 'Apple account deletion requirement'],
    service: 'saas-mvp-development',
    shortAnswer: 'A good SaaS account deletion flow lets the user start deletion from settings, confirms intent, cancels billing, locks the account for a short grace period, then permanently deletes the account record and personal data from your database, auth provider, file storage, Stripe and third-party tools, with backups expiring on a schedule. GDPR and CCPA set response deadlines, and Apple requires in-app deletion for any App Store app that supports account creation.',
    takeaways: [
      'Under the GDPR, an erasure request must be answered without undue delay and at the latest within one month, extendable by two further months for complex cases.',
      'At the time of writing, the California Privacy Protection Agency says businesses must confirm a deletion request within 10 business days and respond within 45 calendar days, extendable once by 45 days.',
      'Apple requires apps that support account creation to let people start account deletion inside the app, and only offering deactivation is not enough.',
      'Deleting a customer in Stripe is permanent and immediately cancels any active subscriptions, so cancel and reconcile billing before you call it.',
      'Backups usually cannot be edited, so put deleted data beyond use and let it expire on your normal backup retention schedule.',
    ],
    faqs: [
      { q: 'Should a SaaS delete accounts immediately?', a: 'Lock the account immediately but run the permanent deletion after a short grace period, often 7 to 30 days, so accidental or malicious requests can be reversed.' },
      { q: 'Do I have to delete data from backups?', a: "UK regulator guidance says backup data must be put beyond use and kept only until it is overwritten on your established schedule, and you should tell users how that works." },
      { q: 'Does Apple allow deactivating an account instead of deleting it?', a: 'No, Apple says offering only temporary deactivation is insufficient, though you can offer it as an extra option next to full deletion.' },
      { q: 'Can I keep invoices after a user deletes their account?', a: 'Usually yes, because tax and accounting rules often require keeping billing records, but you should keep only what is required and tell the user what you retain.' },
      { q: 'Does deleting an account also delete team data?', a: 'Not automatically, so you need a rule for workspaces the user owns, such as requiring ownership transfer or deleting the workspace after warning other members.' },
      { q: 'Can Thomas Osayi build an account deletion flow?', a: 'Yes, a delete-account flow with grace period, Stripe cleanup and a deletion job fits the Fix Plus Features package from $200 (5 days) for an existing app.' },
    ],
    sources: [
      { title: 'Offering account deletion in your app', publisher: 'Apple Developer', url: 'https://developer.apple.com/support/offering-account-deletion-in-your-app' },
      { title: 'Frequently Asked Questions', publisher: 'California Privacy Protection Agency', url: 'https://cppa.ca.gov/faq' },
      { title: 'Right to erasure', publisher: "Information Commissioner's Office (UK)", url: 'https://ico.org.uk/for-organisations/guide-to-dp/guide-to-the-uk-gdpr/individual-rights/right-to-erasure' },
      { title: 'The right to erasure (Articles 17 and 19 of the GDPR)', publisher: 'Data Protection Commission (Ireland)', url: 'https://dataprotection.ie/individuals/know-your-rights/right-erasure-articles-17-19-gdpr' },
      { title: 'Delete a customer', publisher: 'Stripe API Reference', url: 'https://docs.stripe.com/api/customers/delete' },
    ],
    body: `Most SaaS products launch without a delete account button. Then the first request arrives by email, someone runs a few DELETE statements by hand, forgets the Stripe customer and the uploaded files, and the user keeps getting marketing emails for months. Account deletion is one of those features that looks like a single button and is really a small distributed job.

This post is about designing that flow end to end. The database side, deleted_at columns, unique indexes and restores, is covered in "Soft delete vs hard delete in a SaaS database", and giving users a copy of their data first is covered in "How to add data export to a SaaS app". Here I connect those pieces into one user-facing feature, and summarize the legal and App Store rules that shape it. This is general information, not legal advice; check your obligations with a lawyer for your situation.

## What should a delete-account flow include?

A complete flow has five parts: a visible entry point, a confirmation step, billing cleanup, a grace period with a locked account, and a permanent deletion job.

From the user's side it should feel like this:

- A "Delete account" option in account settings, not hidden behind a support email.
- A screen that explains what will be deleted, what will be kept (for example invoices), what happens to shared workspaces, and offers a data export first.
- A confirmation, such as retyping the email or re-entering a password, so a stolen session or a misclick cannot wipe an account.
- An email confirming the request, with the date deletion becomes final and a way to cancel before then.
- A final email confirming deletion is complete.

On your side, the request creates a deletion record with the user ID, the requested time, and the scheduled time. Everything after that is a background job, not a single API request, because deleting from five systems in one request is how half-deleted accounts happen.

## Should you delete immediately or after a grace period?

Lock the account immediately, then hard delete after a short grace period, often somewhere between 7 and 30 days.

The grace period protects against regret and against attackers. If someone takes over an account and requests deletion, the real owner gets an email and can cancel. During the grace period:

- The user cannot sign in except to cancel deletion.
- Sessions and API keys are revoked.
- Billing is already cancelled, so no charges happen.
- The account is excluded from emails, search and team member lists.

Keep the window short and say how long it is. Under the GDPR you must still answer within the legal deadline (more on that below), and Apple's guidance says to keep people informed if deletion takes additional time. A soft delete with deleted_at is a good way to implement the lock, as long as a scheduled job really performs the hard delete afterwards. A soft delete that never becomes a hard delete is not deletion.

> Put the scheduled deletion date in the confirmation email and in the database. Support can then answer "when will my data be gone?" with a date, not a guess.

## What exactly has to be deleted, and where?

Personal data has to be removed from every system that holds it, not only your main database.

### Your database

Delete or anonymize the user row and every row that is personal to them: profile, preferences, messages, uploads metadata, sessions, API keys and audit entries that contain their name or email. Rows that other users depend on, such as comments in a shared project, can be anonymized to "Deleted user" instead of removed, but Apple's guidance says user-generated content shared with others, like posts and reviews, is part of what deletion covers for App Store apps, so check your case.

### Stripe

Cancel subscriptions first, settle or void open invoices, then decide whether to delete the customer. Stripe's API reference says deleting a customer is permanent, cannot be undone, and immediately cancels any active subscriptions. It also removes stored card details. Many businesses keep the invoice history for accounting, which is a retention decision you should state in your privacy policy.

### Your auth provider

Delete the user there too, for example with supabase.auth.admin.deleteUser, the Firebase Admin SDK deleteUser method, or the Clerk backend deleteUser call. If you support Sign in with Apple, Apple says to use its REST API to revoke the user's tokens.

### File storage

List and delete every object under the user's prefix in S3, Supabase Storage or Firebase Storage. This only works cleanly if uploads were stored under a predictable path like users/USER_ID/ from day one.

### Analytics, email and support tools

Remove or suppress the person in your email platform, analytics, error tracking and helpdesk. Most of these tools have a deletion API or a user deletion request feature. Keep a list of every vendor that receives personal data; it doubles as your subprocessor list.

### Backups

You usually cannot edit a backup. Guidance from the UK regulator says the key is to put backup data beyond use, keep it only until it is overwritten on your established schedule, and be clear with people about what happens to it. If you ever restore a backup, re-run pending deletions afterwards.

## What does the GDPR say about account deletion?

The GDPR gives people a right to erasure under Article 17, and you must respond without undue delay and at the latest within one month.

The right applies in several situations, including when the data is no longer needed, when consent is withdrawn and there is no other lawful basis, and when the data was processed unlawfully. It does not apply where you need the data to comply with a legal obligation or to establish or defend legal claims, which is why invoices can often be kept.

On timing, UK regulator guidance says the one month deadline can be extended by two further months for complex or multiple requests, as long as you tell the person within the first month and explain why. Article 19 also means telling recipients you shared the data with about the erasure, unless that is impossible or involves disproportionate effort.

In practice, a self-service delete button with a grace period well under one month satisfies the timing for most SaaS products, as long as the background job really finishes. Again, this is general information, not legal advice.

## What do the CCPA and CPRA require?

California's law, as amended by the CPRA, gives consumers a right to delete personal information a business collected from them, with exceptions.

According to the California Privacy Protection Agency's FAQ at the time of writing:

- The law covers for-profit businesses doing business in California that meet a threshold, such as gross annual revenue of $26,625,000 or more (effective January 1, 2025), or buying, selling or sharing the personal information of 100,000 or more California residents or households.
- A business must confirm receipt of a deletion request within 10 business days and respond within 45 calendar days, with one 45 day extension if it notifies the consumer.
- Consumers can have the business tell its service providers to delete the data too.
- Exceptions include completing a transaction, security, legal obligations and certain internal uses consistent with reasonable expectations.

Many early-stage SaaS companies are below those thresholds, but building the flow now costs far less than retrofitting it when a larger customer's security review asks for it. This is not legal advice.

## What does Apple require for apps with account creation?

Apple requires every App Store app that supports account creation to let people start deleting their account inside the app.

From Apple's "Offering account deletion in your app" page:

- The option should be easy to find, typically in account settings.
- You must offer to delete the entire account record and associated personal data. Offering only temporary deactivation is insufficient.
- If deletion is finished on a website, link directly to the page where it is completed.
- Apps outside highly regulated industries should not require a phone call, email or support chat to delete an account.
- Confirmation steps are fine, but making deletion unnecessarily difficult will not pass review.
- If the user has an auto-renewable subscription, tell them billing continues through Apple and ask them to cancel it first.
- If deletion takes time, say how long, and confirm when it is complete.

If your SaaS has a React Native or Expo companion app, this applies even if most users sign up on the web.

## How do you build it in a Next.js SaaS?

Build it as a request endpoint plus an idempotent background job that walks a checklist of systems.

- A server action or route handler verifies the session and re-authentication, cancels the Stripe subscription, revokes sessions, sets deleted_at and a scheduled_deletion_at date, and sends the confirmation email.
- A cancel endpoint clears those fields if the user changes their mind during the grace period.
- A scheduled job, run by a cron on Vercel or a queue worker, picks up accounts whose date has passed and runs each step: storage, auth provider, Stripe customer, third-party tools, then the database rows.
- Each step records success in a deletion_steps table, so a failure halfway through can be retried without repeating finished steps.
- When all steps pass, the job writes a minimal log entry (an internal ID and timestamp, no personal data) and sends the final email.

Workspaces need their own rule. If the user owns a team workspace, require ownership transfer first, or warn that the workspace and its data will be deleted for every member. "Team accounts and invites in a SaaS app" covers ownership in more detail. If deletion follows a subscription cancellation, "SaaS cancellation flow" covers the billing side.

## A worked example: a small invoicing SaaS

Here is an illustration with a made-up product. An invoicing SaaS has around 2,000 users, Supabase for auth and data, Supabase Storage for uploaded logos, Stripe for billing, and an email platform for newsletters.

Its rules: 14 day grace period. On request, the subscription is cancelled at once with no proration, sessions are revoked, and the user can only see a "Cancel deletion" screen. After 14 days, the job deletes the logo folder, deletes the auth user, deletes the Stripe customer, suppresses the email contact, then deletes the user's invoices and clients from the database, keeping only the company's own billing records for the user's past payments. Database backups roll off after the provider's retention period, and the privacy policy says so.

For an existing app, building this flow is a good fit for my Fix Plus Features package from $200 over 5 days. In a new product, I include it in the SaaS MVP package from $1,200.

## The bottom line

SaaS account deletion is a small job system, not a button. Give users a clear entry point in settings, confirm intent, cancel billing, lock the account for a short grace period, then delete from your database, auth provider, storage, Stripe and every vendor, and let backups expire on schedule. That design meets GDPR and CCPA timing for most products and Apple's in-app deletion rule, and it saves you from deleting accounts by hand. This is general information, not legal advice.`,
  },
];
