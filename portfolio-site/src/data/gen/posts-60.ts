// Generated articles, batch 60 (Jan 1 2027). Prices come only from the packages in seo.ts.
// Third-party prices, limits, versions and platform facts verified on Jan 1 2027 against the pages listed in each post's sources.
import type { Post } from '../seo';

const d = '2027-01-01';

export const postsGen60: Post[] = [
  {
    slug: 'saas-usage-dashboard',
    title: 'Customer usage dashboard for SaaS: what to show, the metering table, rollups, limit warnings and matching Stripe',
    description: 'How to build a customer usage dashboard for SaaS: what to show, a usage events table, rollups, near-limit warnings and keeping numbers in line with Stripe meters.',
    date: d,
    keywords: ['customer usage dashboard for SaaS', 'SaaS usage metering', 'usage limits dashboard', 'Stripe meter event summaries', 'usage rollups'],
    service: 'saas-mvp-development',
    shortAnswer: 'A customer usage dashboard should show current period usage against the plan limit, a daily trend, a breakdown by the thing the customer controls, and when the period resets. Record every billable action in your own usage events table, roll it up into hourly or daily totals for the dashboard, warn at 80% and 100%, and reconcile your totals against Stripe meter event summaries if Stripe bills the usage.',
    takeaways: [
      'Your own database, not Stripe, should be the live source for the numbers a customer sees mid-period.',
      'Store raw usage events with a unique idempotency key, then roll them up into hourly or daily totals for fast dashboard queries.',
      'Show usage against the limit, the reset date, a trend and a breakdown, and warn customers at 80% and again at 100%.',
      'At the time of writing, Stripe processes meter events asynchronously, so summaries and upcoming invoices can lag behind recent usage.',
      'Send Stripe the same idempotency identifier you store locally so the two totals can be reconciled line by line.',
    ],
    faqs: [
      { q: 'What should a SaaS usage dashboard show?', a: 'Current period usage against the plan limit, the date the period resets, a daily trend, and a breakdown by project, seat or API key so the customer can see what is driving usage.' },
      { q: 'Can I read live usage from Stripe for my dashboard?', a: 'You can read meter event summaries from Stripe, but at the time of writing Stripe processes meter events asynchronously, so recent usage can be missing; your own database should drive the live view.' },
      { q: 'When should I warn customers about limits?', a: 'A common pattern is an in-app banner and email at 80% of the limit and another at 100%, with each warning sent once per billing period.' },
      { q: 'How far back can I send usage to Stripe?', a: 'At the time of writing, Stripe accepts meter event timestamps within the past 35 calendar days and up to 5 minutes in the future, but usage must arrive before the invoice finalizes to be billed.' },
      { q: 'Can Thomas Osayi build a usage dashboard into my SaaS?', a: 'Yes, a usage table, rollups, limit warnings and a customer-facing dashboard fit inside the SaaS MVP package from $1,200 (21 days) alongside auth, the database and payments.' },
    ],
    sources: [
      { title: 'Record usage for billing with the API', publisher: 'Stripe', url: 'https://docs.stripe.com/billing/subscriptions/usage-based/recording-usage-api' },
      { title: 'List billing meter event summaries', publisher: 'Stripe', url: 'https://docs.stripe.com/api/billing/meter-event-summary/list' },
      { title: 'How usage-based billing works', publisher: 'Stripe', url: 'https://docs.stripe.com/billing/subscriptions/usage-based/how-it-works' },
    ],
    body: `If you charge by usage or cap usage by plan, customers will eventually ask one question: how much have I used? If the answer lives only in your admin panel or in Stripe, they will find out at invoice time, and surprise invoices are how usage-based products lose trust. A customer usage dashboard answers the question before it turns into a support ticket.

This post is about the customer-facing side: what to show, how to store and aggregate usage, how to warn people before they hit a limit, and how to keep your numbers in line with what Stripe bills. I covered the billing setup itself (meters, metered prices and the edge cases) in "Stripe usage-based billing: meters, meter events, metered prices and the edge cases", so I will not repeat it here.

## What should a customer usage dashboard show?

It should show how much of the plan the customer has used this period, when it resets, how fast usage is growing and what is driving it.

Most good usage pages have the same few blocks. Start with these and add more only when customers ask.

- Current period usage against the limit, as a number and a progress bar, for example 7,420 of 10,000 API calls.
- The period dates, with the reset date stated plainly: "Resets on February 1".
- A daily trend for the current period, ideally with the previous period as a faint comparison line.
- A breakdown by the thing the customer controls: project, workspace, seat, API key or feature.
- For pay-as-you-go usage, an estimated charge so far, labelled as an estimate.
- A link to upgrade or adjust limits right next to the bar, not buried in settings.

Keep the units the same ones your pricing page uses. If the pricing page says "AI credits", do not show "tokens" on the dashboard. If you have several metered dimensions, show each one as its own card with its own limit, rather than one combined number the customer has to decode.

> Put the reset date next to every limit. Half of "why am I blocked?" messages disappear once people can see when the counter goes back to zero.

## Where should usage numbers come from?

They should come from your own database, with Stripe used for billing and for reconciliation, not as the live source.

It is tempting to skip storage and read usage straight from your billing provider. At the time of writing, Stripe's documentation says it processes meter events asynchronously, so aggregated usage in meter event summaries and on upcoming invoices might not reflect recent events. Stripe's own "how it works" page also notes that its basic Billing Meters integration reconciles usage at invoice time rather than giving live totals mid-cycle, and it points new integrations toward Metronome, its dedicated usage billing platform. Either way, a dashboard that lags by minutes or hours feels broken to someone watching a counter during a big import.

Your database already knows the moment a billable action happens, because your code performed it. Record it there first, in the same request or job that did the work. Then send it to Stripe from a background job. That order gives you a live dashboard, a retry path when Stripe is slow, and an audit trail you control.

This also matters for limit enforcement. If your plan limits check a number that updates late, customers can blow past the limit before the check catches up. I wrote more about enforcing limits in "SaaS plan limits and entitlements: data model, server checks, Stripe Entitlements, upgrade prompts and grandfathering".

## What does the usage events table look like?

It is an append-only table with one row per billable event, keyed by an idempotency identifier so retries never double count.

Here is a shape that works in Postgres. Each column is plain and boring on purpose.

- id: primary key.
- org_id: the customer account the usage belongs to, indexed.
- metric: a short name such as api_calls, ai_credits or storage_gb.
- quantity: a numeric value, which can be a decimal.
- occurred_at: when the usage happened, in UTC.
- idempotency_key: unique, generated by the code that did the work (for example the request ID or job ID plus a step name).
- dimensions: optional JSON for breakdowns such as project_id or api_key_id.
- synced_to_billing_at: null until the event has been sent to Stripe.

Put a unique constraint on idempotency_key and insert with "on conflict do nothing". If a job retries, the second insert is ignored and the customer is never charged twice. Never update or delete rows to correct mistakes. Insert a correcting row with a negative quantity and a reason in dimensions, so the history stays explainable.

For high-volume products, writing one row per tiny action can get expensive. In that case, batch inside the worker: count 500 calls in memory for a few seconds and insert one row with quantity 500, still with a unique key for that batch.

## How do I aggregate usage without slow queries?

Roll raw events up into hourly or daily totals per customer and metric, and let the dashboard read only the rollups.

Summing millions of raw rows on every page load will get slow. A rollup table fixes that. It has org_id, metric, bucket_start (the hour or day), and total, with a unique key on those first three columns. A scheduled job runs every few minutes, sums new events since the last run, and upserts into the right buckets.

There are two common approaches.

### Scheduled rollups

A cron job or background worker aggregates new rows every one to five minutes. It is easy to reason about and easy to re-run for a time range if something goes wrong. I covered scheduling options in "Cron jobs and background jobs in Next.js on Vercel: setup, security, limits and queues".

### Increment on write

Each time you insert an event, you also increment the rollup row in the same transaction. The dashboard is always current, but hot customers can cause row contention. I use this only when customers genuinely need second-by-second counters.

For the current-period number, add up the daily buckets since the period started, then add any raw events newer than the last rollup run. That gives you a live total while keeping the query small. Store buckets in UTC and convert only in the browser, otherwise a customer in Tokyo and one in Los Angeles will argue about which day a spike happened.

## How do I warn customers before they hit a limit?

Check usage against the limit after each rollup and send one warning at 80% and one at 100%, tracked so each fires once per period.

Warnings need their own small table: org_id, metric, period_start, threshold, sent_at. After each rollup run, compute the percentage for every customer with recent activity. If it crosses a threshold that has no row for this period, insert the row and send the email and in-app banner. The unique row stops repeat emails every five minutes.

Decide what happens at 100% before launch and say it in the warning itself.

- Hard stop: new actions are blocked until the reset or an upgrade. Safest for costly resources like AI calls.
- Soft limit: actions continue and overage is billed. Only do this if the pricing page says so.
- Grace buffer: allow a small percentage over, then block. Kind to customers without unlimited exposure for you.

Send the warning to the account owner and billing contacts, not every member. Include the current number, the limit, the reset date and one button to upgrade. If Stripe bills the usage, Stripe also offers usage alerts on its side, but I still send warnings from the app because I control the wording and the timing.

## How do I make the dashboard match what Stripe bills?

Send Stripe the same events you store, with the same identifier, and run a daily reconciliation that compares your totals to Stripe's meter event summaries.

When your sync job sends a meter event, pass your idempotency_key as the meter event identifier. At the time of writing, Stripe documents that every meter event has an identifier you can specify, and it uses it to prevent the same usage being reported twice. Then the same event has the same ID in both places.

Stripe's meter event summaries endpoint returns a customer's aggregated usage for a meter between a start and end time, optionally grouped by hour or day. At the time of writing, start and end times must align with minute boundaries, hourly grouping needs hour boundaries, and daily grouping needs UTC day boundaries. That is one more reason to store your buckets in UTC. A nightly job can pull yesterday's daily summary for each active customer and compare it with your rollup. Differences go to an alert, not to the customer.

Watch the timing rules. At the time of writing, Stripe accepts meter event timestamps within the past 35 calendar days and no more than 5 minutes in the future, and accepted usage only lands on an invoice if it arrives before that invoice finalizes. If your sync job falls behind around a period boundary, the dashboard can show usage that is never billed, or billed next month. Subscribe to Stripe's meter error events so invalid events, such as a missing customer mapping, reach you quickly.

## What does this look like for a real product?

The pattern is the same whether you meter API calls or revenue, because the customer wants to see the number that drives their bill.

SQWAD, the creator program software I built for Shopify brands, has pricing that follows the revenue creators drive, with a Scale tier that adds 1% on top of the monthly fee. Any product priced like that needs a screen where the customer can see the number the percentage applies to, in the same units as the pricing page.

![SQWAD pricing page explaining that price follows the revenue creators drive](/shots/sqwad-pricing.jpg)

Here is an illustration with a made-up business. Say an AI writing tool sells a $49 plan with 10,000 credits and charges overage per 1,000 credits. Every generation inserts a row with metric ai_credits and the credits used. A worker rolls rows into hourly buckets every two minutes. The dashboard shows 8,130 of 10,000, resets March 1, with a daily chart and a breakdown by workspace. At 8,000 the owner got an email. A sync job sends events to Stripe every minute with the same identifiers, and a nightly job compares daily totals. When the numbers differ, the team sees it before the invoice goes out.

## What mistakes make customers distrust the numbers?

Numbers that change after the fact, disagree with the invoice or use different units are what destroy trust.

- Showing Stripe's lagging total on one page and your live total on another.
- Rounding differently on the dashboard and on the invoice.
- Mixing time zones, so a day's usage moves between days depending on who looks.
- Deleting events to fix bugs instead of adding correcting rows.
- Counting failed requests on the dashboard but not billing them, or the reverse. Decide and document it.
- Forgetting deleted projects, so the breakdown does not add up to the total.
- No reset date, so customers guess.

I also recommend a CSV export of the usage rows behind the chart. Finance teams will ask for it, and being able to say "here is every event" ends most billing disputes quickly.

## How long does this take and what does it cost?

A solid first version is a few days of work inside a larger build, and the ongoing cost is a background job and some database rows.

For a single metric with one limit, the events table, rollups, warnings and dashboard page take me roughly three to five days, plus a day for the Stripe sync and reconciliation if usage is billed. Several metrics, per-project breakdowns and a CSV export add a few more days. In my packages, that scope fits inside the SaaS MVP package from $1,200 (21 days), which already includes auth, the dashboard, the database and payments. For a product with many roles, admin tools and integrations, the Full SaaS Platform package from $3,000 (45 days) is the better fit. If you want to prove one metered workflow first, MVP Starter from $250 (7 days) covers a working first version of one workflow.

## The bottom line

Record usage in your own table first, with a unique key per event. Roll it up into UTC buckets so the dashboard is fast. Show usage against the limit, the reset date, a trend and a breakdown, and warn at 80% and 100%. If Stripe bills the usage, send it the same identifiers and compare totals every night. Customers rarely complain about paying for usage they could see coming. They complain about the usage they could not.`,
  },
  {
    slug: 'soc-2-for-startups',
    title: 'Do I need SOC 2 for my SaaS startup? Type I vs Type II, when buyers ask and what an MVP can do now',
    description: 'Do you need SOC 2 for your SaaS startup? What SOC 2 is, Type I vs Type II, when buyers ask, and the access control, audit log and backup basics an MVP can start now.',
    date: d,
    keywords: ['do I need SOC 2 for my SaaS startup', 'SOC 2 Type I vs Type II', 'SOC 2 for startups', 'security questionnaire SaaS', 'trust services criteria'],
    service: 'saas-mvp-development',
    shortAnswer: 'Most SaaS startups do not need SOC 2 before their first customers, but B2B startups selling to mid-size and larger companies usually get asked for it once deals reach procurement. Until then, build the controls an auditor will look for (access control, audit logs, backups, written policies) and answer security questionnaires honestly, then pursue a Type I or Type II report when a real deal depends on it.',
    takeaways: [
      'SOC 2 is an examination by an independent CPA firm of a service organization\'s controls against the AICPA Trust Services Criteria.',
      'Security is required in every SOC 2 report; availability, processing integrity, confidentiality and privacy are optional additions.',
      'A Type I report looks at control design at a point in time, while a Type II report tests whether controls operated over a period.',
      'An MVP can start now with least-privilege access, MFA, audit logs, tested backups and short written policies.',
      'Compliance automation tools help collect evidence, but only a licensed CPA firm can issue the report.',
    ],
    faqs: [
      { q: 'Is SOC 2 legally required?', a: 'No, SOC 2 is not a law; it is an attestation report that customers, usually larger businesses, ask vendors for as part of their own risk reviews.' },
      { q: 'What is the difference between SOC 2 Type I and Type II?', a: 'A Type I report evaluates whether controls are designed and in place at a specific point in time, and a Type II report also tests whether they operated effectively over a period of time.' },
      { q: 'Who can perform a SOC 2 audit?', a: 'A SOC 2 examination is performed by an independent, licensed CPA firm under AICPA attestation standards; software tools and consultants can help you prepare but cannot issue the report.' },
      { q: 'Which Trust Services Criteria do I need?', a: 'Security is included in every SOC 2 report, and the other categories (availability, processing integrity, confidentiality and privacy) are added when customers or your product need them.' },
      { q: 'Can Thomas Osayi build SOC 2 friendly controls into my MVP?', a: 'Yes, the Full SaaS Platform package from $3,000 (45 days) covers multi-role access, admin tools and integrations, and I build audit logs, role checks and backups in from the start; the audit itself still needs a CPA firm.' },
    ],
    sources: [
      { title: 'System and Organization Controls: SOC Suite of Services', publisher: 'AICPA & CIMA', url: 'https://aicpa-cima.com/resources/landing/system-and-organization-controls-soc-suite-of-services?amp=&amp=' },
      { title: 'AICPA Exposure Drafts: Proposed 2027 SOC 2 Trust Services Criteria and Description Criteria', publisher: 'AICPA & CIMA', url: 'https://www.aicpa-cima.com/resources/download/aicpa-exposure-drafts-proposed-2027-soc-2-trust-services-criteria-and-description-criteria' },
      { title: 'The 5 SOC 2 Trust Services Criteria Explained', publisher: 'Cloud Security Alliance', url: 'https://cloudsecurityalliance.org/blog/2023/10/05/the-5-soc-2-trust-services-criteria-explained' },
      { title: 'What is SOC 2 (System and Organization Controls 2)?', publisher: 'TechTarget', url: 'https://www.techtarget.com/searchsecurity/definition/Soc-2-Service-Organization-Control-2' },
    ],
    body: `A founder building a B2B product usually hears "do you have SOC 2?" for the first time from a prospect's procurement team, often after the demo went well. It feels like a wall. It is not, as long as you understand what SOC 2 actually is, when it really blocks a deal, and what you can build into the product now so the eventual audit is mostly paperwork.

This is general information from a developer's point of view, not legal, audit or compliance advice. For your specific situation, talk to a licensed CPA firm that performs SOC 2 examinations.

## What is SOC 2, in plain terms?

SOC 2 is a report from an independent CPA firm that says how well a service company's controls protect the systems and data it handles for customers.

It comes from the AICPA (the American Institute of Certified Public Accountants), which sets the professional standards for SOC engagements. According to the AICPA, SOC reports help the users of a service organization assess and address the risks of outsourcing to it. In practice, your customer's security team reads your SOC 2 report so they do not have to audit you themselves.

The report is measured against the AICPA Trust Services Criteria, which cover five categories:

- Security: protection against unauthorized access. Included in every SOC 2 report.
- Availability: the system is up and usable as committed.
- Processing integrity: processing is complete, accurate and timely.
- Confidentiality: information marked confidential is protected.
- Privacy: personal information is handled according to your commitments.

The Cloud Security Alliance describes security as required and the other four as optional, added when there is a business need or a customer asks. Most early SaaS reports start with security alone, sometimes adding availability or confidentiality.

The criteria themselves change over time. At the time of writing, the AICPA has published exposure drafts of proposed 2027 Trust Services Criteria and Description Criteria, dated November 16, 2026. If you start preparing this year, ask your auditor which version of the criteria your report will use.

## What is the difference between Type I and Type II?

A Type I report checks that your controls are designed properly at a single point in time, while a Type II report also tests that they actually operated over a period.

A Type I is a snapshot. The auditor looks at your policies, access settings and processes on a given date and reports whether they are suitably designed. It is quicker and simpler, and it is often the first report a startup gets.

A Type II covers an observation period. The auditor samples evidence across that period: were access reviews done when the policy said, were departing employees removed promptly, were changes reviewed before deploy. It takes longer and gives buyers more assurance, which is why larger buyers often ask specifically for Type II.

A common path is a Type I to unblock early deals, followed by a Type II once the observation period has run. Your auditor will recommend the period length, so I will not guess at one here.

## When will buyers actually ask for SOC 2?

Usually when you sell to companies with a security or procurement team, and almost never when you sell to individuals or very small businesses.

You will typically meet it in these situations:

- Your buyer is a mid-size or enterprise company with a vendor risk process.
- You store their customer data, employee data or anything regulated.
- You connect to their systems, for example via SSO, SCIM or an API integration.
- Your own customers are in finance, healthcare or other heavily reviewed industries.

If you sell a booking tool to salons or a storefront to a streetwear brand, nobody will ask. If you sell an HR platform to a 2,000-person company, they will, probably along with SSO. I cover that side in "SSO and SAML for B2B SaaS: when buyers ask, SAML vs OIDC, SCIM and what to build or buy".

Health data is its own topic. A SOC 2 report is not HIPAA compliance; for that, see "HIPAA basics for a health app MVP: BAAs, access controls and audit logs".

## Do I need SOC 2 before my first customer?

No, in most cases you need it only when a specific deal you want requires it, and buying it earlier mostly costs time and money you could spend on the product.

A report describes controls that operate in a real company. Before you have customers, there is often little to describe: no access reviews, no incident history, no change process. What you should do early is avoid building things that make an audit painful later. Shared admin passwords, production databases everyone can reach, no record of who changed what: all of these are cheap to prevent now and expensive to unwind after a year of customer data.

A reasonable trigger is when two or three serious prospects ask, or one deal big enough to matter says it is a hard requirement. At that point, ask the buyer what they will accept in the meantime. Many will proceed with a completed security questionnaire, a written commitment to a report date, or a Type I while the Type II period runs.

## What can an MVP do now so the audit is easier later?

Build the handful of controls that every SOC 2 security review touches, and keep evidence that they are working.

### Access control

Give each person their own account everywhere, require MFA on your cloud, code host, database and email, and grant the least access each role needs. Inside the product, check roles on the server for every action, not just by hiding buttons. On Guardian MindCare, a therapy practice platform I built with five roles (therapists, supervisors, trainees, clients and admins), each role only sees what it should, and that check lives on the server.

### Audit logs

Record who did what to which record and when, for sign-ins, permission changes, exports and admin actions. I walk through the schema in "Audit logs for a SaaS app: what to record, the schema, retention and who can see them".

### Backups and recovery

Turn on automated database backups with point-in-time recovery, and actually test a restore into a separate environment. Write down when you did it. An untested backup is a hope, not a control.

### Change management

Protect the main branch, require pull requests, and deploy through CI. The pull request history becomes your evidence that changes were reviewed.

### Written policies

Short, honest documents: access control, incident response, backups, vendor management, acceptable use. One page each is fine at first, as long as you follow what they say.

> Keep a simple evidence folder from day one: screenshots of MFA settings, a restore test, an access review. Auditors ask for exactly this kind of proof.

## How do I answer a security questionnaire honestly without a report?

Answer every question truthfully, describe the controls you actually have, and say clearly what is planned and when.

Security questionnaires are long spreadsheets asking about encryption, access, backups, incident response, subprocessors and more. Without a SOC 2 report, they are how buyers judge you. A few rules help:

- Never claim a control you do not have. A false answer is worse than a "not yet".
- Describe what your providers cover. If your database host encrypts data at rest and holds its own SOC 2 report, say so and offer to share the provider's documentation where allowed.
- List your subprocessors (hosting, database, email, payments, analytics) and what data each one sees.
- Write standard answers once and reuse them, updating them when things change.
- For "no" answers, add the planned date or the compensating control.

Many startups publish a short security page covering the same ground. It answers half of the questionnaire before it arrives.

## Do compliance automation tools replace the auditor?

No, compliance automation tools help you prepare and collect evidence, but the report itself must come from an independent, licensed CPA firm.

A category of software exists for this, with well-known names such as Vanta, Drata and Secureframe. They typically connect to your cloud provider, code host, identity provider and HR system, check settings automatically, provide policy templates, and track employee tasks like security training. Many also help you find an audit firm. I have not listed prices because they are quote based and change, so get current quotes directly.

These tools save a lot of manual screenshot work, especially for a Type II where evidence has to exist across the whole period. They do not make your controls good, and they do not replace the audit. The AICPA notes that SOC engagements must be performed by licensed CPAs enrolled in peer review, so a dashboard turning green is not the same as a report.

## What does the path from MVP to report look like?

It usually moves from good habits, to a readiness check, to a Type I, to a Type II, with the product barely changing along the way.

Here is an illustration with a made-up company. A two-person team sells a contract review tool to law firms. During the build, they put MFA everywhere, role checks on the server, audit logs, daily backups with a tested restore, and protected branches. Six months in, a larger firm asks for SOC 2. The team answers the questionnaire honestly, marking SOC 2 as "in progress", adopts a compliance automation tool, runs a readiness assessment, fixes the few gaps it finds (an access review schedule and a vendor list), and gets a Type I. The Type II follows after the observation period. Because the controls were in the product from the start, none of this required rebuilding anything.

## The bottom line

You probably do not need SOC 2 yet, but you do need the habits it checks. Build least-privilege access, MFA, audit logs, tested backups and reviewed changes into your MVP now, keep evidence, and answer security questionnaires honestly. When a real deal depends on a report, engage a CPA firm, start with a Type I if the buyer accepts it, and let the Type II follow. Again, this is general information, not legal or audit advice; your auditor has the final word on what your report needs.`,
  },
  {
    slug: 'custom-domains-for-saas-customers',
    title: 'Custom domains for SaaS customers: subdomains first, CNAME vs apex, TXT verification, SSL and routing in Next.js',
    description: 'How to offer custom domains for SaaS customers: wildcard subdomains first, CNAME vs apex records, TXT verification, automatic SSL, host routing in Next.js, Vercel limits.',
    date: d,
    keywords: ['custom domains for SaaS customers', 'multi-tenant custom domains', 'Vercel for Platforms', 'wildcard subdomains SaaS', 'Next.js host based routing'],
    service: 'saas-mvp-development',
    shortAnswer: 'Start with wildcard subdomains (customer.yourapp.com), then let customers bring their own domain by adding it to your hosting project through an API, showing them the CNAME or A record to add, verifying ownership with a TXT record when needed, and letting the host issue SSL automatically. In Next.js, a proxy file reads the host header, looks up the tenant and rewrites the request to that tenant\'s pages.',
    takeaways: [
      'Ship wildcard subdomains first; custom domains are a second step built on the same host-based routing.',
      'Subdomains use a CNAME record and apex domains use A records, and on Vercel you should read the exact values from the domain config API.',
      'At the time of writing, Vercel asks for a TXT record at _vercel on the apex only when the domain is already used by another Vercel account.',
      'At the time of writing, Vercel Hobby allows 50 custom domains per project, Pro and Enterprise are unlimited subject to soft limits, and domain additions are limited to 100 per hour per team.',
      'Use host-only session cookies on tenant domains and keep your dashboard on a separate domain.',
    ],
    faqs: [
      { q: 'Should customers use a CNAME or an A record?', a: 'A subdomain such as app.customer.com uses a CNAME record, while a bare apex domain such as customer.com needs A records, because most DNS providers do not allow a CNAME at the apex.' },
      { q: 'Do I need to buy SSL certificates for customer domains?', a: 'Not on hosts like Vercel: at the time of writing, Vercel issues SSL certificates automatically for every verified domain, and custom uploaded certificates are an Enterprise feature.' },
      { q: 'How many customer domains can I add on Vercel?', a: 'At the time of writing, Hobby allows up to 50 custom domains per project, and Pro and Enterprise are unlimited subject to soft limits of 100,000 and 1,000,000 domains per project.' },
      { q: 'Do wildcard subdomains need special DNS on Vercel?', a: 'Yes, at the time of writing Vercel must be able to answer the DNS challenge for the wildcard certificate, so you either use Vercel nameservers or delegate certificate validation.' },
      { q: 'Can Thomas Osayi add custom domains to my multi-tenant SaaS?', a: 'Yes, tenant subdomains, customer domains, verification screens and host-based routing fit inside the Full SaaS Platform package from $3,000 (45 days).' },
    ],
    sources: [
      { title: 'Configuring Custom Domains', publisher: 'Vercel', url: 'https://vercel.com/docs/platforms/multi-tenant-platforms/configuring-domains' },
      { title: 'Multi-tenant Limits', publisher: 'Vercel', url: 'https://vercel.com/docs/platforms/multi-tenant-platforms/limits' },
      { title: 'Vercel for Platforms', publisher: 'Vercel', url: 'https://vercel.com/docs/multi-tenant' },
    ],
    body: `Once a SaaS hosts something public for each customer (a booking page, a help center, a storefront, a portal), someone will ask to put it on their own domain. It is one of those features that looks like a checkbox and turns out to touch DNS, certificates, routing, cookies and support. It is very buildable, though, if you do it in the right order.

This post covers the whole flow on Next.js and Vercel: subdomains first, then customer domains, verification, SSL, routing and the limits to know about. For how to separate tenant data underneath, see "Multi-tenant Postgres for SaaS: row level security, schemas or separate databases" and "Multi-tenant SaaS with Firestore: data layout, security rules and custom claims".

## Should I start with subdomains before custom domains?

Yes, ship wildcard subdomains first, because custom domains reuse the same routing and most customers are happy with a subdomain at launch.

With a wildcard, every customer gets an address like acme.yourapp.com without any DNS work on their side. You add one wildcard domain to your project and every tenant name resolves to your app. At the time of writing, Vercel's docs say it issues one wildcard certificate that covers every tenant subdomain at that level, so you do not need a certificate per tenant. A wildcard only covers one level, so docs.acme.yourapp.com would need its own wildcard for that level.

There is one DNS requirement. At the time of writing, Vercel needs to answer the DNS challenge to issue and renew wildcard certificates, so you either point your domain at Vercel's nameservers (ns1.vercel-dns.com and ns2.vercel-dns.com) or delegate certificate validation if you cannot move nameservers.

Subdomains also force you to build host-based routing early. Once that works, a custom domain is just another host that maps to the same tenant.

> Put your dashboard and sign-in on a different domain from tenant pages, for example app.yourapp.net for the product and the wildcard on yourapp.com for tenants. It avoids a whole class of cookie problems.

## How do customer custom domains work end to end?

The customer enters a domain, your app adds it to your hosting project through an API, the customer adds a DNS record, your app checks it, and the host issues a certificate.

Here is the sequence I build:

- The customer types book.theirbusiness.com in a "Custom domain" settings screen.
- Your server saves it against the tenant with a status of pending and calls the host's API to add the domain to your project.
- Your server reads the DNS records the customer needs and shows them in the screen, with copy buttons.
- The customer adds the records at their registrar.
- Your app polls (or offers a "Check now" button) until the domain is configured and verified.
- The host issues SSL, your status flips to active, and the tenant's pages now answer on that host.

On Vercel, adding the domain is projectsAddProjectDomain in the Vercel SDK, and removing it later is projectsRemoveProjectDomain. Store the domain in your own database too, because your routing needs a fast lookup from host to tenant, and the host's API is not something you want to call on every request.

## CNAME or A record: what do customers add?

Subdomains get a CNAME record and apex domains get A records, and you should read the exact values from your host rather than hard-coding them.

A subdomain like book.theirbusiness.com can point at your app with a CNAME. A bare domain like theirbusiness.com usually cannot have a CNAME, because DNS rules and most providers do not allow it at the apex, so it needs A records pointing at IP addresses.

At the time of writing, Vercel's multi-tenant docs say record values can differ per project, so you should call the domain configuration endpoint (domainsGetDomainConfig in the SDK) and show the recommended values. For an apex domain, you show the top-ranked recommended IPv4 value as an A record. For a subdomain, you show the top-ranked recommended CNAME. When the response reports misconfigured as false, the DNS is right and the certificate can be issued.

Product advice: nudge customers toward a subdomain such as book.theirbusiness.com. It is easier to set up, it does not touch their main website, and it will not break their email. If they want the apex, also add the www version and set up a redirect between the two so only one address is canonical.

## How do I verify that a customer owns the domain?

You confirm ownership with a TXT record when the domain is already used elsewhere on the same host, and by checking DNS otherwise.

On Vercel, at the time of writing, if another Vercel account or team already uses the domain, adding it returns verified as false with a verification array. That array contains a TXT record the customer must add, with the name _vercel on the apex domain and a value starting with vc-domain-verify. The docs note the name is always on the apex, so www.theirbusiness.com also verifies through _vercel.theirbusiness.com. After the customer adds it, you call projectsVerifyProjectDomain, which returns verified as true, or a 400 error such as missing_txt_record.

In your UI, show the TXT record only when the API asks for it. Showing every customer a verification record they do not need creates support tickets. Also set an expiry on pending domains (for example, remove them after 14 days unverified), so abandoned attempts do not hold domains other customers might legitimately want.

## How does SSL work for customer domains?

On a platform host, SSL is automatic: once DNS is correct and the domain is verified, the host issues and renews a certificate for it.

At the time of writing, Vercel's limits page says certificates are automatically issued for all verified domains, and each custom domain gets its own certificate, separate from your wildcard certificate. Custom uploaded certificates are listed as an Enterprise-only feature.

The usual failure is a domain that never finished verification, in which case no certificate is issued. Show certificate status in the customer's settings screen so they are not guessing. DNS changes can also take time to spread. Vercel's docs say propagation typically takes 24 to 48 hours globally, so tell customers that in the UI, right next to the "Check now" button.

## How do I route requests by host in Next.js?

Read the host header in a proxy file, look up which tenant owns that host, and rewrite the request to a tenant route.

In Next.js 16 the middleware file is called proxy.ts, as I covered in "Next.js middleware not running? proxy.ts in Next.js 16, file location, matcher and runtime fixes". The logic is short:

- Read the host header and lowercase it. Strip the port in development.
- If the host is your main app domain, continue normally.
- If it ends with your tenant wildcard domain, take the first label as the tenant slug.
- Otherwise, treat it as a custom domain and look it up in a fast store (a cache or key-value store synced from your database).
- Rewrite to an internal path like /sites/[tenant]/ followed by the original path, so your pages receive the tenant as a route parameter.
- If no tenant matches, rewrite to a friendly "site not found" page with a 404 status.

Never trust the tenant from the URL alone in your data layer. Pages should load the tenant from the route parameter and still filter every database query by tenant ID. Set a canonical URL in metadata so search engines index the custom domain, not both addresses.

## What limits does Vercel have for this?

At the time of writing, Vercel limits custom domains by plan and rate-limits domain operations per team, which matters more for bulk imports than day to day.

From Vercel's multi-tenant limits page at the time of writing:

- Hobby: up to 50 custom domains per project.
- Pro and Enterprise: unlimited, with soft limits of 100,000 domains per project on Pro and 1,000,000 on Enterprise, which can be raised on request.
- Wildcard domains: supported on all plans, with the DNS challenge requirement above.
- Domain addition: 100 API requests per hour per team. Verification: 50 per hour. Removal: 100 per hour.
- Multi-tenant preview URLs and custom SSL certificates: Enterprise only.

The rate limits mean a migration that moves 500 existing customer domains needs a queue that spreads calls over hours. For normal sign-ups, they are rarely an issue.

## What goes wrong in production?

Most problems come from cookies shared across tenants, duplicate content, and customers breaking their own DNS.

- Cookies: if tenants can publish content on your subdomains, a cookie set for the parent domain reaches every tenant. Vercel's docs recommend submitting your shared tenant domain to the Public Suffix List, and in the meantime using host-only session cookies (no Domain attribute) with Secure, HttpOnly and SameSite set, and checking the Origin header on writes.
- Duplicate content: the same site on acme.yourapp.com and book.acme.com. Redirect one to the other or set canonical tags.
- Sign-in: auth providers often need every domain on an allow list. Plan sign-in on the main app domain, not on tenant domains.
- Customer DNS changes: a customer moves registrars and drops your record. A daily job that rechecks active domains and emails the owner saves a support fire.
- Typos: validate domain format before calling the API.

## How much work is this to build?

Subdomain routing is a day or two, and a full custom domain flow with verification screens, status polling and cleanup is roughly one to two weeks of focused work.

Much of that time goes into the customer-facing settings screen and edge cases, not the API calls. In my packages, a multi-tenant product with tenant subdomains and customer domains fits the Full SaaS Platform package from $3,000 (45 days), which covers multi-role access, admin tools and integrations. If you only need tenant subdomains for a first version, that can fit inside the SaaS MVP package from $1,200 (21 days).

## The bottom line

Start with wildcard subdomains and host-based routing in proxy.ts. Add custom domains through your host's API, show customers the exact CNAME or A records from the config endpoint, ask for a TXT record only when verification requires it, and let the host issue SSL. Keep a host-to-tenant lookup in a fast store, scope cookies to the host, set canonical URLs, and plan around the per-hour API limits. Done in that order, custom domains feel like a premium feature instead of a support burden.`,
  },
  {
    slug: 'clerk-vs-workos',
    title: 'Clerk vs WorkOS for B2B auth: organizations, SSO, SCIM, pricing and which to pick',
    description: 'Clerk vs WorkOS for B2B SaaS auth: how organizations, SSO/SAML and SCIM work in each, pricing at the time of writing, plus Better Auth as a third option and a pick.',
    date: d,
    keywords: ['Clerk vs WorkOS', 'Clerk enterprise SSO pricing', 'WorkOS AuthKit pricing', 'B2B SaaS authentication', 'SCIM directory sync'],
    service: 'saas-mvp-development',
    shortAnswer: 'Pick Clerk if you want the fastest path to polished sign-in, organizations and a first enterprise SSO connection on a low monthly plan, and pick WorkOS if enterprise SSO and SCIM are central to your sales and you want a large free user allowance with per-connection pricing. At the time of writing, Clerk Pro is $25 a month with one SSO connection included, and WorkOS AuthKit is free up to 1 million monthly active users with SSO listed at $125 per connection.',
    takeaways: [
      'At the time of writing, Clerk Pro costs $25 a month ($20 billed annually) and includes 50,000 monthly retained users, one enterprise SSO connection and one Directory Sync connection.',
      'At the time of writing, extra Clerk SSO connections start at $75 each, and the B2B Authentication add-on is $100 a month.',
      'At the time of writing, WorkOS AuthKit is free up to 1 million monthly active users, with SSO and Directory Sync listed at $125 per connection for the first 15.',
      'Clerk is strongest for prebuilt UI and fast setup; WorkOS is strongest for enterprise features and IT admin self-service.',
      'Better Auth is an open-source option with SSO and SCIM plugins if you would rather own auth in your own database.',
    ],
    faqs: [
      { q: 'Is WorkOS cheaper than Clerk?', a: 'It depends on your mix: at the time of writing WorkOS has a larger free user allowance, while Clerk has a lower price per extra SSO connection and includes one connection on its $25 Pro plan.' },
      { q: 'Does Clerk support SAML SSO?', a: 'Yes, at the time of writing Clerk includes one enterprise SSO connection on Pro and charges for additional connections in tiers starting at $75 each.' },
      { q: 'Does Clerk support SCIM?', a: 'At the time of writing, Clerk says Directory Sync was free until January 1, 2027, after which Pro and Business include one Directory Sync connection per app and additional connections are billed.' },
      { q: 'Can I switch from Clerk to WorkOS later?', a: 'Yes, but it is a migration of user records, sessions and SSO connections, so keep your own users and organizations tables keyed by your own IDs to make it easier.' },
      { q: 'Can Thomas Osayi set up B2B auth with organizations and SSO?', a: 'Yes, the Full SaaS Platform package from $3,000 (45 days) covers multi-role access, admin tools and integrations such as Clerk, WorkOS or Better Auth.' },
    ],
    sources: [
      { title: 'Clerk Pricing Explained', publisher: 'Clerk', url: 'https://clerk.com/articles/clerk-pricing-explained' },
      { title: 'AuthKit', publisher: 'WorkOS', url: 'https://workos.com/authkit' },
      { title: 'WorkOS vs Clerk', publisher: 'WorkOS', url: 'https://workos.com/compare/clerk' },
      { title: 'How to estimate what SSO and SCIM will cost before you pick a provider', publisher: 'WorkOS', url: 'https://workos.com/blog/estimate-sso-scim-costs' },
      { title: 'Single Sign-On (SSO) plugin', publisher: 'Better Auth', url: 'https://better-auth.com/docs/plugins/sso' },
    ],
    body: `Clerk and WorkOS both sell auth to SaaS teams, but they grew up solving different problems. Clerk started with beautiful drop-in sign-in components and added organizations and enterprise features. WorkOS started with enterprise SSO and directory sync and added a full user management product called AuthKit. For a B2B startup, that history shows up in pricing, in setup and in who each one suits.

I have compared neighbouring pairs before in "WorkOS vs Auth0 (and Clerk) for adding SSO to a B2B SaaS: pricing, trade-offs and a pick per team" and "Better Auth vs Clerk for a SaaS: cost, control, organizations and which to pick". This post is only about Clerk vs WorkOS, with Better Auth as the do-it-yourself alternative. Prices are as published at the time of writing; both companies change them, so check before you commit.

## Clerk or WorkOS: which should a B2B SaaS pick?

Pick Clerk for speed and polish in an early B2B product, and pick WorkOS when enterprise SSO and SCIM are already a regular part of your deals.

If you are pre-revenue or have a few customers, and one of them might ask for SAML, Clerk gets you sign-in, organizations, invites and a first SSO connection in a day or two for a small monthly fee. If you sell to companies with IT departments and expect many SSO and SCIM connections, WorkOS's per-connection model, IT admin self-service and very large free user allowance line up better with that sales motion. Both are good products. The wrong choice is mostly about fit, not quality.

## How do Clerk and WorkOS differ in approach?

Clerk is a full auth product with prebuilt UI at its center, while WorkOS is an enterprise identity platform with a hosted sign-in layer on top.

With Clerk in Next.js, you typically add the provider, drop in sign-in, user and organization switcher components, and protect routes with its helpers. Much of the UI is done for you and themeable. Users, sessions and organizations live in Clerk, and you sync what you need into your database with webhooks.

With WorkOS, AuthKit gives you a hosted sign-in page, user management, organizations and roles. The enterprise pieces (SSO, Directory Sync, an Admin Portal where your customer's IT admin configures their own SAML connection) are the heart of the product. You usually build more of your own in-app UI around it, and you get a very capable enterprise setup in return.

The difference shows up most on the day a customer's IT team gets involved. With Clerk, you usually set up the SAML connection with them, exchanging metadata URLs and certificates over email or a call. With WorkOS, you can send the IT admin a link to the Admin Portal and let them configure their identity provider themselves, which matters once you have several connections a month. On the other side, Clerk's components mean your sign-up, profile and organization screens look finished on day one, while with WorkOS you will spend more time designing those screens in your own app.

## How do organizations work in each?

Both model a customer company as an organization with members and roles, but their limits and add-ons differ.

In Clerk, at the time of writing, every plan includes basic organizations: 100 monthly retained organizations with up to 20 members each. The B2B Authentication add-on, $100 a month, adds unlimited organization members, verified domains and custom roles. Organizations beyond 100 monthly retained cost $1 a month each.

In WorkOS, at the time of writing, the AuthKit page lists organizations, the Admin Portal and role-based access control as included features, without separate prices.

Whichever you pick, keep your own organizations table with your own IDs and store the provider's ID beside it. I explain why in "Multi-tenant Postgres for SaaS: row level security, schemas or separate databases": your data should not depend on an auth vendor's identifiers.

## What does SSO and SCIM cost with each?

At the time of writing, Clerk includes one SSO connection on Pro and charges from $75 for more, while WorkOS lists SSO and Directory Sync at $125 per connection with volume discounts.

Clerk, from its own pricing explainer at the time of writing (it asks readers to confirm current figures on its pricing page):

- Pro: $25 a month, or $20 billed annually, with 50,000 monthly retained users, MFA, passkeys, one enterprise SSO connection and one Directory Sync connection per app.
- Extra SSO connections: $75 each for connections 2 to 15, $60 for 16 to 100, $48 for 101 to 250.
- Directory Sync: free until January 1, 2027; from then, one connection is included on Pro and Business, with extras billed.
- Users beyond 50,000: from $0.02 each, in graduated tiers.

WorkOS, at the time of writing:

- AuthKit: free for the first 1 million monthly active users, then $2,500 a month per additional million.
- SSO and Directory Sync: each listed at $125 per connection for 1 to 15 connections, $100 for 16 to 30, $80 for 31 to 50, and $65 for 51 to 100.
- No platform fee, per WorkOS's own cost guide.

> Count connections, not users. For most B2B startups the auth bill is driven by how many customers need SSO and SCIM, not by the number of people signing in.

## The options compared

Each option below has a clear best fit, and the third one exists for teams that would rather own auth entirely.

### Clerk

Best for: early B2B products that want polished sign-in, organizations and a first SSO customer without building UI.

Cost range: at the time of writing, $0 on the free plan, $25 a month on Pro, plus $100 a month for B2B Authentication if you need unlimited members or custom roles, plus $75 per extra SSO connection.

Pros: fastest setup I know in Next.js, prebuilt components for sign-in, profiles and org switching, one SSO and one SCIM connection included on Pro, low price for a second or third SSO connection.

Cons: add-ons stack up as you grow into B2B features, user data lives in Clerk so you sync via webhooks, and the monthly retained user model starts charging above 50,000 users.

### WorkOS

Best for: B2B products selling to IT-led buyers where SSO and SCIM show up in most deals.

Cost range: at the time of writing, $0 for AuthKit up to 1 million monthly active users, plus $125 per SSO or Directory Sync connection for the first 15, with lower per-connection prices beyond that.

Pros: enterprise SSO and directory sync are the core product, an Admin Portal lets customer IT admins configure their own connection, huge free user allowance, and per-connection prices fall with volume.

Cons: each connection costs more than Clerk's at low volume, less prebuilt in-app UI so you build more yourself, and features such as custom domains are priced separately.

### Better Auth or roll your own

Best for: teams that want users, sessions and organizations in their own database with no per-user or per-connection fee.

Cost range: the library is open source, so the cost is your hosting and developer time rather than a subscription.

Pros: full control and data ownership, an organization plugin, and SSO and SCIM plugins listed in its docs at the time of writing.

Cons: you own security updates, SAML debugging with each customer's identity provider, and there is no vendor Admin Portal for IT admins unless you build one. Rolling auth completely from scratch is something I do not recommend for a startup.

## Which should you pick for your team?

Match the choice to who buys your product and how many SSO connections you expect in the next year.

- Solo founder, pre-revenue, might need SSO someday: Clerk free or Pro.
- B2B startup with a few mid-size customers, one or two asking for SAML: Clerk Pro, adding B2B Authentication when you need custom roles.
- Selling to enterprises where SSO and SCIM are in most contracts: WorkOS.
- Consumer-heavy product with very large user counts and a few enterprise customers: WorkOS, because of the 1 million free monthly active users.
- Team with strong backend skills that wants data in its own Postgres and no vendor fees: Better Auth.

## What does the math look like for a typical B2B startup?

For a small B2B product with three SSO customers, the two vendors land in the same few-hundred-dollar range per month at list prices, so features should decide.

Here is an illustration with a made-up company: a project management tool with 2,000 users across 60 customer organizations. Three customers need SAML SSO and one of them also needs SCIM.

- Clerk at the time of writing: Pro at $25, plus B2B Authentication at $100 if some organizations exceed 20 members, plus two extra SSO connections at $75 each ($150). SCIM uses the included connection. About $275 a month.
- WorkOS at the time of writing: AuthKit free at this user count, plus three SSO connections and one Directory Sync connection at $125 each, about $500 at list price. Confirm the billing period and current prices on the WorkOS pricing page before you budget.

At 20 SSO customers, the gap changes shape, because WorkOS volume pricing kicks in above 15 connections. Model your own numbers for the next 12 months rather than today.

## Can I switch later?

Yes, but it is a real migration, so design for it on day one.

Both vendors support exporting users, but password hashes, sessions, MFA enrollments and SSO connections each need a plan, and customers may have to reconfigure their identity provider. To keep the door open: store your own user and organization IDs, keep roles in your own database, wrap the vendor SDK in a small auth module instead of calling it everywhere, and record which SSO connection belongs to which organization. I cover how SSO and provisioning fit together in "SCIM vs SAML: sign-in vs provisioning, how they work together, and when a B2B SaaS needs SCIM".

## The bottom line

Clerk is the faster, cheaper start for an early B2B SaaS that wants great sign-in and its first SSO customer. WorkOS is the better long-term fit when enterprise SSO and SCIM are a routine part of selling, thanks to its Admin Portal and large free user allowance. Better Auth is the choice if you would rather own everything. Check current prices on both pricing pages, count the SSO and SCIM connections you expect, and keep your own IDs so you can change your mind later.`,
  },
  {
    slug: 'react-native-vs-flutter',
    title: 'React Native vs Flutter for an MVP: speed, cost, hiring, current versions and when a PWA is enough',
    description: 'React Native vs Flutter for an MVP: current Expo SDK and Flutter versions, how each works, cost and time to ship, hiring, and when a PWA is the smarter first step.',
    date: d,
    keywords: ['React Native vs Flutter for an MVP', 'Expo vs Flutter', 'cross-platform mobile MVP', 'React Native Expo MVP cost', 'Flutter MVP'],
    service: 'saas-mvp-development',
    shortAnswer: 'Both can ship a solid iOS and Android MVP from one codebase. Pick React Native with Expo if your team or web app already uses JavaScript or TypeScript and React, and pick Flutter if your team knows Dart or you want pixel-identical custom UI on every platform. If you do not need app store presence or deep device features yet, a PWA can be a cheaper first step.',
    takeaways: [
      'At the time of writing, Expo SDK 58 (October 2026) ships React Native 0.88, and the SDK 59 beta with React Native 0.89 began in December 2026.',
      'At the time of writing, Flutter 3.50 with Dart 3.14 is the latest release, announced November 11, 2026.',
      'React Native renders native platform components from JavaScript, while Flutter draws its own widgets with its own rendering engine.',
      'Choose by team skills and existing code first; both frameworks are capable enough for almost any MVP.',
      'A PWA skips app stores and can be the fastest way to test demand before building a native app.',
    ],
    faqs: [
      { q: 'Is React Native or Flutter faster to build an MVP with?', a: 'For a team that already knows React and TypeScript, React Native with Expo is usually faster; for a team that knows Dart, Flutter is; the framework matters less than familiarity.' },
      { q: 'What is the latest Expo SDK?', a: 'At the time of writing, Expo SDK 58 is the latest stable release with React Native 0.88, and the SDK 59 beta with React Native 0.89 started on December 16, 2026 with stable planned for early January.' },
      { q: 'What is the latest version of Flutter?', a: 'At the time of writing, Flutter 3.50 is the latest release, announced on November 11, 2026 alongside Dart 3.14.' },
      { q: 'Can I share code between a Next.js web app and a React Native app?', a: 'You can share TypeScript types, validation and API client code, and some teams share UI through libraries, but screens usually still need mobile-specific layouts.' },
      { q: 'Can Thomas Osayi build my mobile MVP in React Native?', a: 'Yes, I built NOM in React Native with Expo and Firebase, and a mobile MVP can be scoped against the SaaS MVP package from $1,200 (21 days) or MVP Starter from $250 for a single workflow.' },
    ],
    sources: [
      { title: 'Expo SDK 58', publisher: 'Expo', url: 'https://expo.dev/changelog/sdk-58' },
      { title: 'Expo SDK 59 Beta is now available', publisher: 'Expo', url: 'https://expo.dev/changelog/sdk-59-beta' },
      { title: 'What\'s new in Flutter 3.50', publisher: 'Flutter', url: 'https://flutter.dev/blog/whats-new-in-flutter-3-50' },
    ],
    body: `If you have decided your MVP really needs to be a mobile app, the next question is almost always React Native or Flutter. Both let you write one codebase for iOS and Android. Both are mature, used in large production apps and actively developed. So the honest answer depends less on which framework is "better" and more on your team, your existing code and what the app needs to do in its first six months.

I build mobile apps in React Native with Expo, so I will say that upfront and keep the comparison fair. If you have not yet decided between web and mobile at all, start with "Web app vs mobile app for your MVP: which to build first".

## Which should I pick for an MVP?

Pick React Native with Expo if you or your developers work in TypeScript and React, pick Flutter if your team knows Dart or wants fully custom UI, and consider a PWA if you do not need the app stores yet.

For most startups I talk to, the deciding fact is that their web app, landing page or admin panel is already in Next.js and TypeScript. React Native lets the same people, types and API code carry over. If instead a co-founder is a Flutter developer, building in Flutter is the right call, because familiarity will save more time than any framework feature.

## What are the current versions and what changed?

At the time of writing, Expo SDK 58 with React Native 0.88 is the current stable Expo release, and Flutter 3.50 with Dart 3.14 is the latest Flutter release.

Expo's changelog lists SDK 58 on October 15, 2026, with React Native 0.88. Its highlights include support for the iOS 27 SDK, an Expo Modules 2.0 beta with faster native calls, prebuilt Android modules core to cut clean build time, and Expo Router data loaders and native tabs. The SDK 59 beta started on December 16, 2026 with React Native 0.89, and Expo planned the stable release for early January.

Flutter 3.50 was announced on November 11, 2026 alongside Dart 3.14. Its post highlights Impeller renderer improvements on desktop, WebAssembly enabled for newer Safari and Firefox versions, stable direct native interop through FFIgen, JNIgen and Pigeon, lower touch latency on iOS, and new default design packages (material_ui and cupertino_ui) for new projects.

Both ship releases several times a year, so whichever you pick, budget time for upgrades. If an Expo build breaks after an upgrade, "EAS build failed? How to read Expo build logs and fix the usual causes" walks through the usual fixes.

## How do they differ under the hood?

React Native drives real native platform components from JavaScript, while Flutter draws every pixel itself with its own rendering engine.

In React Native, a button on iOS is a native iOS view. Your app follows platform conventions more or less automatically, and accessibility and text input behave like the rest of the phone. Expo wraps the native build tooling, gives you a large set of ready modules (camera, notifications, file system, secure storage), and runs cloud builds through EAS.

Flutter paints its own widgets, so your app looks identical on iOS and Android unless you choose platform-specific widgets. That is great for heavily branded, animation-rich interfaces and harder when you want something to feel exactly like the native platform. You write Dart, which is pleasant but is a separate language from your web stack.

## The options compared

Each option below suits a different kind of team and product, including one that skips the app stores.

### React Native with Expo

Best for: teams already using React, TypeScript or Next.js, and apps built around standard screens, lists, forms, camera and notifications.

Cost range: with me, a mobile MVP is scoped against my SaaS MVP packages, from MVP Starter at $250 (7 days, one working workflow) to SaaS MVP at $1,200 (21 days, auth, dashboard, database, payments), or Full SaaS Platform at $3,000 (45 days) for multi-role apps with admin tools. Add the Apple and Google developer account fees.

Pros: one language across web, mobile and backend, a huge JavaScript ecosystem, platform-native components, and Expo's managed builds and over-the-air updates for JavaScript changes.

Cons: some advanced native features need custom native modules, upgrades between SDK versions take real time, and performance-heavy custom graphics can need extra care.

### Flutter

Best for: teams that know Dart, and products where a custom, identical look on every platform matters more than native feel.

Cost range: I do not build in Flutter, so I will not quote it. Expect a Flutter developer to scope a comparable feature set in a similar range of days, since the work (screens, auth, data, payments, store submission) is the same.

Pros: consistent rendering everywhere, strong performance for animation-heavy UI, a single toolkit from Google with good tooling, and targets beyond mobile such as web and desktop.

Cons: Dart is another language to hire for, code sharing with a TypeScript web app is limited to API contracts, and matching exact native platform behaviour takes deliberate work.

### A PWA first

Best for: validating demand when you do not need app store presence, background features or deep device access.

Cost range: a PWA is a web app, so it fits my website and SaaS packages, from the Business Site at $450 (14 days) for a simple app-like site up to SaaS MVP at $1,200 (21 days).

Pros: no app review, instant updates, one codebase that also serves desktop, and installable to the home screen.

Cons: weaker on iPhone for some features, less discoverable than an app store listing, and some users simply expect a "real app". I cover the details in "PWA vs native app in 2026: do PWAs work on iPhone, and when to build native".

> If you are not sure the idea works yet, a PWA or mobile-friendly web app can get answers in weeks. You can always build the native app once people are asking for it.

## Which is faster to ship an MVP in?

Whichever your developer knows best is faster, and the gap between the frameworks themselves is small for typical MVP screens.

The slow parts of a mobile MVP are rarely the framework. They are auth flows, onboarding, image uploads, push notifications, store screenshots, privacy forms and App Store review. Expo helps with several of those (cloud builds, config-driven permissions, over-the-air updates), which is a real advantage for small teams. Flutter's hot reload and widget library are equally productive in experienced hands.

A real example: NOM, a food discovery app I built at LMU Tech & Digital Ventures in React Native with Expo and Firebase, has an 11-screen onboarding flow and camera uploads for sharing restaurant reviews with photos, ratings and comments in a social feed. Those screens, the camera flow and the Firebase wiring made up most of the work, and Expo's camera and build tooling made them straightforward.

![NOM, a food discovery app I built in React Native with Expo and Firebase](/work/nom-poster.jpg)

## Do device features or performance ever decide it?

Rarely for an MVP, but a few specific needs can tip the choice, so check your feature list against them before you start.

Most MVP features are well covered in both: camera, photo library, push notifications, location, maps, biometrics, in-app purchases and secure storage all have mature packages. Where the decision can change:

- Heavy custom animation or a game-like interface: Flutter's own rendering engine makes this very consistent across devices.
- An app that should look and behave exactly like the platform (native navigation, system text input, accessibility defaults): React Native's native components give you more of this for free.
- Code shared with an existing React web app: React Native, because types, validation and API clients carry over directly.
- Desktop and web from the same codebase: Flutter targets these officially, though for a web product I would still build the web side in Next.js.
- Unusual hardware such as Bluetooth devices or specialised sensors: check for a maintained library in your chosen framework first, since both may need custom native code.

Performance is usually a non-issue for list, form and feed screens in either framework. Slow apps are more often caused by oversized images, too many re-renders or chatty network calls than by the framework itself. Profile on a mid-range Android phone, not just your own recent iPhone, before you decide something is slow.

## What about hiring and maintenance?

React Native draws on the very large JavaScript and React talent pool, while Flutter needs Dart experience, which is a smaller but committed community.

For a startup, the practical question is who will maintain the app in a year. If your web developers can fix a React Native screen, you have more people who can help. If you hire a dedicated mobile developer, either framework works. Either way, plan on at least one or two framework upgrades a year, dependency updates, and re-testing on new iOS and Android versions. Keep native modules to a minimum, prefer well-maintained libraries, and write down your build and release steps so the next person can ship.

## What does a mobile MVP cost in each?

The build cost is driven by features, not framework, so a React Native and a Flutter MVP with the same scope land in a similar range.

Here is an illustration with a made-up product: a dog walking app where owners book walks, walkers accept jobs, and both get push notifications. Sign-up, two roles, a booking flow, a map view, payments and an admin screen. With me, in React Native and Expo, that scope sits in the SaaS MVP package from $1,200 (21 days) if it stays at one role plus a simple walker view, or in the Full SaaS Platform package from $3,000 (45 days) with full multi-role admin tools. A single proof of concept, such as just the booking flow, fits MVP Starter from $250 (7 days). Ongoing costs are store accounts, the backend (Firebase, Supabase or Postgres), push notification services and maintenance time.

## The bottom line

React Native and Flutter are both good enough for almost any MVP, so choose by team and code. If you work in React and TypeScript, use React Native with Expo; it is what I build with and what I used for NOM. If your team knows Dart or wants fully custom visuals, use Flutter. If you are still testing whether anyone wants the product, a PWA may be the cheapest way to find out. Whatever you choose, keep scope to one core workflow, budget for upgrades, and ship something people can try.`,
  },
];
