// Generated articles, batch 33 (Dec 4 2026). Prices come only from the packages in seo.ts.
import type { Post } from '../seo';

const d = '2026-12-04';

export const postsGen33: Post[] = [
  {
    slug: 'send-webhooks-from-your-saas',
    title: 'How to send webhooks from your SaaS: events, signing, retries and delivery logs',
    description: 'How to send webhooks from your SaaS to customers: event design, HMAC signing, retries with backoff, idempotency, delivery logs, and build vs Svix or Hookdeck.',
    date: d,
    keywords: ['how to send webhooks from your SaaS', 'outgoing webhooks', 'webhook signing HMAC', 'webhook retries exponential backoff', 'Svix vs Hookdeck Outpost'],
    service: 'saas-mvp-development',
    shortAnswer: 'To send webhooks from your SaaS, define a small set of named events, sign every request with HMAC-SHA256 using a per-endpoint secret, deliver from a queue with exponential backoff retries, give each event a stable ID customers can use for idempotency, and keep a delivery log with a replay button. You can build this yourself in a few days or use a service such as Svix or Hookdeck Outpost.',
    takeaways: [
      'Outgoing webhooks are a product feature, so treat event names and payloads as a public API you will have to keep stable.',
      'Sign the message ID, timestamp and raw body together with HMAC-SHA256 so customers can reject forged or replayed requests.',
      'Deliver from a background queue and retry failures with exponential backoff and jitter over hours or days, never inline in the user request.',
      'Every event needs one ID that stays the same across retries, because webhook delivery is at least once and duplicates will happen.',
      'At the time of writing, Svix has a free plan with 50,000 messages a month and Hookdeck Outpost charges $10 per million events after the first 50,000.',
    ],
    faqs: [
      { q: 'What is the difference between sending and receiving webhooks?', a: 'Receiving means your app accepts events from a service like Stripe, while sending means your SaaS pushes events about its own data to URLs your customers register.' },
      { q: 'How should I sign outgoing webhooks?', a: 'Use HMAC-SHA256 with a random secret per customer endpoint, sign the event ID, timestamp and raw body together, and send the result in a header the customer can verify in constant time.' },
      { q: 'How many times should a failed webhook be retried?', a: 'A common pattern is several attempts spread over one to three days with exponential backoff and random jitter, then disabling the endpoint and emailing the customer if it keeps failing.' },
      { q: 'Do I need Svix or Hookdeck to send webhooks?', a: 'No, a queue, a signing function, a deliveries table and a retry worker are enough for an MVP, but a service saves you building the customer portal, logs and replay tools.' },
      { q: 'Can Thomas Osayi add outgoing webhooks to my SaaS?', a: 'Yes, integrations like customer webhooks fit the Full SaaS Platform package from $3,000 over about 45 days, or a scoped add-on to an existing build.' },
    ],
    sources: [
      { title: 'Standard Webhooks specification', publisher: 'Standard Webhooks', url: 'https://raw.githubusercontent.com/standard-webhooks/standard-webhooks/main/spec/standard-webhooks.md' },
      { title: 'Svix pricing', publisher: 'Svix', url: 'https://www.svix.com/pricing/' },
      { title: 'Outpost pricing', publisher: 'Hookdeck', url: 'https://hookdeck.com/outpost/pricing' },
      { title: 'Webhook Security Cheat Sheet', publisher: 'OWASP', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Webhook_Security_Cheat_Sheet.html' },
    ],
    body: `Sooner or later a customer asks the question every B2B SaaS hears: "Can you notify our system when something changes?" They do not want to poll your API every minute. They want your app to call their URL the moment an invoice is paid, a booking is made or a report finishes. That is an outgoing webhook, and it looks simple until the first customer endpoint goes down for six hours and you have to decide what happens to the events you could not deliver.
This post is about the sending side. If your problem is a Stripe event your own app is not handling, I wrote "Stripe payment went through but your app did not update? Fix the webhook" for that. Here I will walk through how I design outgoing webhooks: what events to send, how to sign them, how retries and idempotency work, what the delivery log needs, and when a service like Svix or Hookdeck Outpost is worth paying for.
## What does it actually take to send webhooks from a SaaS?
It takes five pieces: an event catalog, a way for customers to register endpoints, signed delivery from a background queue, retries, and a log customers and your support team can read.
The naive version is one line of code: when a booking is created, POST the booking to the customer URL. That breaks quickly. The customer server is slow, so your own request hangs. It returns a 500, so the event is lost. Someone points a URL at an internal address, so your server becomes a probe into private networks. And nobody can see what happened, so every support ticket becomes guesswork.
The version that holds up separates the moment an event happens from the moment it is delivered. Your app writes an event row (ID, type, timestamp, payload) in the same database transaction as the change itself. A worker picks it up, finds every endpoint subscribed to that event type, and creates one delivery per endpoint. Each delivery is signed, sent with a short timeout, recorded, and retried on failure.
- Endpoints table: customer, URL, secret, subscribed event types, enabled flag.
- Events table: ID, type, created time, JSON payload, API version.
- Deliveries table: event ID, endpoint ID, attempt number, status code, response snippet, duration, next attempt time.
That is the whole data model. Everything else is policy.
## Which events should my SaaS send, and what goes in the payload?
Send a small set of events that map to things customers already care about, named as object and past-tense action, such as booking.created, invoice.paid or report.completed.
Start with five to ten events, not fifty. Every event you publish becomes a contract, because a customer will build automation on it and get upset if its shape changes. Use one consistent envelope for every event:
- id: a unique event ID such as evt_ followed by a random string, which never changes across retries.
- type: the event name.
- created: a Unix timestamp.
- data: the object itself, or a reference to it.
Then decide between fat and thin payloads. A fat payload includes the full object, which is convenient but can leak fields a customer should not see and goes stale if the event is delivered late. A thin payload sends only the type and object ID, and the customer calls your API to fetch the current state. I usually send the full object for small records and a thin payload for anything large or sensitive, and I document which is which.
Version the payload from day one. Store the API version on the endpoint when it is created, and render events in that version. Adding a field is safe; renaming or removing one is a breaking change that needs a new version.
## How do I sign webhooks so customers can trust them?
Generate a random secret for each endpoint and send an HMAC-SHA256 signature of the event ID, timestamp and raw body in a header, so the customer can recompute it and reject anything that does not match.
Rather than inventing a scheme, copy the Standard Webhooks specification. It uses three headers: webhook-id, webhook-timestamp (Unix seconds) and webhook-signature. The signed content is the ID, the timestamp and the payload joined by periods, and the signature is a base64 HMAC-SHA256 prefixed with v1. Because the timestamp is part of the signed content, customers can reject old requests and stop replay attacks. Because the header can hold several space-separated signatures, you can rotate a secret without downtime by signing with both the old and new secret for a while.
A few details matter more than they look:
- Sign the exact bytes you send. If you serialize JSON once for signing and again for sending, key order can change and every signature fails.
- Tell customers to compare signatures in constant time and to reject timestamps more than a few minutes old.
- Validate endpoint URLs when they are saved and again at send time: require HTTPS and block private and loopback addresses so webhooks cannot be aimed at internal services.
> Publish a short verification snippet in your docs for Node and Python. Most integration bugs I see on the receiving side come from customers parsing the body before verifying it.
## How should retries and backoff work?
Treat any non-2xx response or timeout as a failure and retry it on an exponential schedule with random jitter, spread over a day or more, before disabling the endpoint.
Delivery runs in a worker, never inside the request that created the event. Use a timeout of roughly 15 to 30 seconds, which is the range the Standard Webhooks spec recommends. On failure, schedule the next attempt further out each time: something like 5 seconds, 5 minutes, 30 minutes, 2 hours, 5 hours, 10 hours, then a few more over the next day. Add random jitter so a customer coming back online is not hit by thousands of retries in the same second.
Respond to status codes sensibly:
- 2xx: success, stop.
- 410 Gone: the customer has removed the endpoint, so disable it.
- 429 or 503 with a Retry-After header: wait at least that long.
- Anything else, or a timeout: retry on the schedule.
When an endpoint has failed every attempt for an event, mark the delivery as failed and keep it for manual replay. If an endpoint fails continuously for several days, disable it and email the account owner with a link to the log. Silently retrying forever wastes your workers, and silently giving up loses customer data. Neither is acceptable for a paid product.
## How do idempotency keys prevent duplicate processing?
Give each event one ID that stays the same across every retry, and tell customers to store processed IDs and skip any they have already seen.
Webhook delivery is at least once, not exactly once. Your worker can send an event, the customer can process it, and the connection can drop before the 200 comes back. From your side that looks like a failure, so you retry, and the customer receives the same event twice. You cannot fully prevent this, so you design around it.
The fix is on both sides. On yours, the event ID and the webhook-id header must be identical on every attempt; generate them when the event is created, not when it is sent. On the customer side, the receiver writes the event ID to a table with a unique constraint before doing the work, and if the insert fails because the ID exists, it returns 200 and does nothing.
Two related promises to be honest about in your docs:
- Order is not guaranteed. A retry of an older event can arrive after a newer one, so include an updated timestamp or version number on the object.
- Events can be delayed. If a customer needs the current state, they should fetch it from your API rather than trust a payload from three hours ago.
## What should a webhook delivery log show?
It should show every attempt for every event: when it was sent, the status code, how long it took, the first part of the response body, and a button to resend.
This is the feature that saves support time. When a customer says "we never got the booking", you or they open the log and see the answer in seconds: delivered with 200, or failing with 401 because their verification code is wrong, or timing out because their server is slow.
For an MVP the log can live in your own admin panel. A better version gives customers a self-serve page inside their account settings with:
- A list of endpoints with on and off toggles and subscribed event types.
- Recent deliveries filterable by status and event type.
- A "send test event" button that fires a sample payload.
- Replay for a single failed delivery, or all failures in a time range.
Keep the full payload for a limited window (seven to thirty days is common) and the metadata longer. Truncate stored response bodies, since some customer servers return entire HTML error pages.
## Should I build webhooks myself or use Svix or Hookdeck?
Build it yourself when you have a handful of customers and simple needs; pay for a service when customers expect a polished portal, replay and long log retention without you maintaining it.
### Building it yourself
Best for: an MVP or early SaaS with a few dozen endpoints at most. Cost range: no vendor bill, just your queue, database and a few days of development. Pros: no per-message fees, full control, no extra vendor holding customer data. Cons: you own the retry worker, URL validation, secret rotation, portal and log cleanup forever.
### Svix
Best for: B2B SaaS that wants a ready-made customer portal and broad SDK support. Cost range: at the time of writing, a Free plan with 50,000 messages a month and up to 7 days of payload retention, Basic from $20 a month and Professional from $490 a month, with $0.0001 per message over the included amount on paid plans and retries not billed. Pros: mature, with an embeddable customer portal. Cons: another vendor in the data path, and costs grow with volume.
### Hookdeck Outpost
Best for: teams that may want to self-host later. Cost range: at the time of writing, a free self-hosted option (Apache 2.0), or managed Starter at $10 per million events after the first 50,000 with 7 days of retention, and Growth at $499 a month plus usage. Pros: open source core, usage pricing that stays cheap at low volume. Cons: newer than Svix, and self-hosting means you run it.
## How long does it take, and what does it cost to add?
A solid self-built version with signing, retries, a deliveries table and an admin log is roughly three to five days of work; a customer-facing portal with replay adds a few more.
Here is an illustration with a made-up product: a booking SaaS for salons wants to send booking.created, booking.canceled and payment.succeeded to customers who use their own CRM. Day one is the events and endpoints tables and writing events in the same transaction as each change. Day two is the worker, signing and retry schedule. Day three is the admin log, the test event button and documentation with a verification snippet. A fourth day goes to URL validation, secret rotation and auto-disable with an email. If they would rather not maintain it, swapping the worker for Svix or Outpost takes a day or so, and the event catalog work is the same either way.
For my packages, customer webhooks are an integration, so they fit the Full SaaS Platform from $3,000 over about 45 days, which covers multi-role apps, admin tools and integrations. On a SaaS MVP from $1,200 I would usually ship without outgoing webhooks and add them when the first customer asks, because by then you know which events they actually need.
## The bottom line
Sending webhooks is easy to start and easy to get wrong. Treat events as a public API, sign the ID, timestamp and raw body with a per-endpoint secret, deliver from a queue with backoff and jitter, keep one stable ID per event, and give people a log they can read. Build it yourself while volume is small and your needs are simple, and move to Svix or Hookdeck Outpost when the portal, retention and replay tooling start eating your week. Either way, write the event catalog first, because that is the part customers will build on.`,
  },
  {
    slug: 'stripe-tax-for-saas',
    title: 'Stripe Tax for SaaS: when you must collect sales tax, what it costs, and what it will not do',
    description: 'Stripe Tax for SaaS: when a US SaaS must collect sales tax, whether Stripe can register you in nexus states and how long it takes, current pricing, and what is on you.',
    date: d,
    updated: '2027-01-01',
    keywords: ['Stripe Tax for SaaS', 'Stripe Tax pricing', 'SaaS sales tax economic nexus', 'is SaaS taxable by state', 'merchant of record vs Stripe Tax', 'Stripe Tax register for me'],
    service: 'saas-mvp-development',
    shortAnswer: 'A US SaaS has to collect sales tax in a state only when it has nexus there (physical presence or crossing that state\'s economic nexus threshold) and the state taxes SaaS. Stripe Tax calculates and collects the right tax on Stripe invoices and checkouts once you add a registration, but registering with each state, and filing unless you pay for a filing plan, stays your job.',
    takeaways: [
      'Sales tax for SaaS depends on two separate questions: do you have nexus in the state, and does that state tax SaaS at all.',
      'Since the 2018 Supreme Court decision in South Dakota v. Wayfair, states can require out-of-state sellers to collect tax once they cross an economic threshold, even with no physical presence.',
      'At the time of writing, Stripe Tax Basic costs 0.5% per transaction on no-code integrations and 50 cents per transaction through the API, charged only where you are registered.',
      'Stripe Tax only collects tax in places where you have added a registration, and its threshold alerts do not register you; the Register for me service that files registrations for you comes only with Tax Complete.',
      'A Merchant of Record such as Paddle becomes the legal seller and handles tax for you, at a higher fee of 5% plus 50 cents per transaction at the time of writing.',
    ],
    faqs: [
      { q: 'Does Stripe Tax register my business with states?', a: 'Stripe Tax Basic does not; with a Tax Complete plan, Stripe\'s Register for me service can prepare and submit US registrations for eligible remote sellers, which Stripe says typically takes 30 days or less, or up to 60 days in December through February.' },
      { q: 'Is SaaS taxable in every US state?', a: 'No, SaaS taxability varies by state, and according to Stripe\'s guide about 25 states tax SaaS, with several more taxing it when the software is downloaded.' },
      { q: 'How much does Stripe Tax cost?', a: 'At the time of writing, pay-as-you-go Stripe Tax Basic is 0.5% per transaction for Billing, Checkout, Invoicing and Payment Links, or 50 cents per API transaction, and Tax Complete subscriptions start at $90 a month on a one-year contract.' },
      { q: 'When do I need to start collecting sales tax as a new SaaS?', a: 'Usually in your home state if it taxes SaaS, and in other states once your sales there cross their economic nexus threshold, so check with a tax professional before you launch paid plans.' },
      { q: 'Should I use a Merchant of Record instead of Stripe Tax?', a: 'A Merchant of Record like Paddle is simpler if you sell to many states or countries and do not want to register anywhere, but it costs more per sale and gives you less control over billing.' },
    ],
    sources: [
      { title: 'Stripe Tax pricing', publisher: 'Stripe', url: 'https://stripe.com/tax/pricing' },
      { title: 'Monitor your obligations', publisher: 'Stripe Docs', url: 'https://docs.stripe.com/tax/monitoring' },
      { title: 'Use Stripe to register for sales tax (United States)', publisher: 'Stripe Docs', url: 'https://docs.stripe.com/tax/use-stripe-to-register/united-states' },
      { title: 'Introduction to SaaS taxability in the US', publisher: 'Stripe', url: 'https://stripe.com/guides/introduction-to-saas-taxability-in-the-us' },
      { title: 'South Dakota v. Wayfair, Inc., 585 U.S. (2018)', publisher: 'Justia', url: 'https://law.justia.com/cases/federal/us/585/17-494' },
      { title: 'Paddle pricing', publisher: 'Paddle', url: 'https://paddle.com/pricing' },
    ],
    body: `Most founders I build SaaS products for set up Stripe, launch a $29 or $49 plan, and only think about sales tax when a customer in another state asks why their invoice has no tax line, or when Stripe sends an email about a threshold. By then you may have months of sales to untangle. Sales tax for software is not hard to understand, but it is spread across 50 different sets of rules, and the tools only solve part of it.
This is general information from a developer who wires up Stripe Billing, not tax or legal advice. Rules change and depend on your facts, so confirm your situation with a CPA or sales tax specialist. What I can do is explain how the pieces fit, what Stripe Tax actually does and costs at the time of writing (first checked December 4, 2026 and rechecked January 1, 2027), and where the work that software cannot do still lands on you.
## Does a US SaaS have to collect sales tax at all?
Only in states where you have nexus and where SaaS is taxable; if either is missing, you generally do not collect tax there.
Nexus is the connection to a state that lets it require you to collect its tax. Physical presence nexus comes from having an office, employees or property in a state, so your home state is usually the first place you need to look. Economic nexus comes from sales volume alone.
Taxability is the second question. Even with nexus, you only collect if that state taxes the thing you sell. States treat SaaS very differently: some tax it as a digital product or software, some as a service, and some not at all.
So for each state the question is a small grid:
- Nexus and taxable: register, collect and file.
- Nexus but not taxable: usually nothing to collect, though some states still want a registration or returns.
- Taxable but no nexus: nothing to collect yet, but watch your sales there.
- Neither: ignore for now.
## What is economic nexus, in plain terms?
Economic nexus means a state can require you to collect its sales tax once your sales into that state cross a threshold it sets, even if you have never set foot there.
This comes from South Dakota v. Wayfair, the 2018 Supreme Court case that ended the old rule requiring physical presence. Since then, states with a sales tax have adopted their own thresholds. They are usually a dollar amount of sales into the state over a period, sometimes combined with or replaced by a number of transactions, and each state picks its own measurement window.
The practical takeaway is that you should track sales by customer state from your first paid invoice. That requires collecting at least a country and state or a US postal code. Stripe's own docs say that a country alone is not enough to attribute a US sale to a state, so those sales land in an unattributed bucket that tells you nothing.
## Is SaaS taxable in every state?
No, and this is where SaaS differs from selling physical products, because whether software as a service is taxable at all varies from state to state.
Stripe's guide to SaaS taxability says 25 states tax SaaS, and seven more tax it if customers have to download the software. It gives two useful examples of why the answers differ: Hawaii taxes SaaS because it taxes services broadly, and Washington taxes it because it treats it like tangible software. States that do not tax services in general are less likely to tax SaaS.
That is why Stripe Tax asks you to choose a product tax code for each product. The code tells it what you sell, and it applies each jurisdiction's rules to that code. Pick the code that genuinely describes your product, and if you sell a bundle, ask a professional how to classify it.
> Do not guess a tax code just to make a tax line go away. A wrong code is worse than none, because it creates a record that you knowingly classified the product.
## How does Stripe Tax actually work?
Stripe Tax looks up the customer location, applies the rules for your product tax code in that place, and adds the tax to the invoice or checkout, but only in places where you have told Stripe you are registered.
The setup, in the order I do it on a Stripe Billing integration:
- Set your head office address and a preset product tax code in Tax settings.
- Set each price as tax exclusive (tax added on top) or tax inclusive (tax included in the price). Most US SaaS uses exclusive.
- Add each registration you hold under Tax, Locations. Without a registration, Stripe calculates zero for that state.
- Turn on automatic tax for Checkout Sessions and for subscriptions, and collect a billing address (at least postal code for US customers).
- Test in a sandbox with addresses in a few states, then check the tax lines on the resulting invoices.
Stripe Tax also emails threshold alerts as your sales in a state approach and cross its threshold, but the docs are clear that these alerts only indicate potential obligations.
## What does Stripe Tax cost at the time of writing?
At the time of writing, pay-as-you-go Stripe Tax Basic costs 0.5% per transaction for no-code integrations, or 50 cents per transaction through the API, charged only on transactions where you are registered to collect.
There are two families of pricing on Stripe's Tax pricing page.
### Tax Basic (pay as you go)
- No-code integrations (Billing, Checkout, Invoicing, Payment Links): 0.5% per transaction where you are registered.
- API integration: 50 cents per transaction where you are registered, which includes 10 calculation calls, then 5 cents per extra call.
- No registrations or filings included.
### Tax Complete (subscription)
Monthly plans on a one-year contract that bundle registrations and filings:
- $90 a month: 2 registrations a year, 200 transactions a month, 4 filings a year.
- $430 a month: 4 registrations, 1,000 transactions, 12 filings.
- $1,000 a month: 6 registrations, 2,500 transactions, 20 filings.
- $1,500 a month: 10 registrations, 5,000 transactions, 32 filings.
For an early SaaS, Basic is almost always the right start. Here is an illustration with made-up numbers: a SaaS charging $49 a month with 40 subscribers in a state where it is registered pays 0.5% of $1,960, which is $9.80 a month in Stripe Tax fees for that state, on top of normal processing fees.
## What is still my job, even with Stripe Tax?
Registering with each state, filing returns and paying the tax you collected stay your responsibility unless you buy a plan or service that does them for you.
Stripe Tax Basic is a calculation and collection engine. It does not apply for a sales tax permit in any state, and it does not file returns or send money to the state. Collecting tax just means the customer paid it to you. You still owe it to the state on the schedule they assign, which might be monthly, quarterly or annually.
The list I give founders:
- Register before you collect. Collecting tax without a permit is a problem in most states.
- Add each registration in Stripe the day it is approved, so tax starts on the next invoice.
- File every return on time, including zero returns where required.
- Keep exemption certificates from customers who claim they are exempt, and mark those customers as exempt in Stripe.
- Download Stripe Tax reports each period and reconcile them with your filings.
- Look back at past sales when you first cross a threshold, since some states want tax from the date you crossed.
You can file yourself, hire a firm, use Stripe Tax Complete or a partner filing service, but someone has to own it.
## Can Stripe register my company in the states where I crossed nexus, and how long does it take?
Yes, if you are on a Tax Complete plan and count as an eligible remote seller: Stripe's Register for me service prepares and submits the US state registration for you, and Stripe says it typically takes 30 days or less, or 60 days or less in the busy months of December through February.
### Who can use it
- You need a Tax Complete subscription. Registrations are not part of pay-as-you-go Tax Basic.
- You must be a remote, out-of-state seller with no physical presence in that state. An office, employees, contractors, inventory or even trade show attendance can count as presence, so your home state usually has to be registered another way.
- You need a US bank account in states that charge a fee or ask for banking details.
### What the process looks like
- In the Dashboard, open Tax, then the Needs attention tab or Locations, choose Add registration for the state and select Register for me.
- Have your EIN, business address, owner and representative details, and state extras such as prior year sales and the effective date you want.
- Pay any state fee; Stripe lists a handful of states that charge one, such as Connecticut at 100 dollars.
- When the registration is done, Stripe adds it to your Dashboard with the right effective date, and collection starts on that date, or immediately if the date is already in the past.
### What it does not do
Register for me ends once you are registered. It does not prepare or file returns or send tax to the state, so you still choose automated filing with Stripe, a filing partner or filing yourself. If you are already late, Stripe's docs describe two paths: register now with a past effective date and catch up on returns, or work with a tax advisor on a voluntary disclosure agreement. That choice is one for your accountant, not your developer.
> Many states expect you to register from the date you crossed the threshold, and Stripe's docs list each state's grace period. Start the registration the week the alert arrives, not at the end of the quarter.
## Should I use a Merchant of Record instead?
A Merchant of Record makes sense if you want to avoid registering anywhere, because the MoR is legally the seller and handles sales tax, VAT and filings, in exchange for a higher fee and less billing control.
With Paddle, for example, the pricing page lists 5% plus 50 cents per checkout transaction at the time of writing, and says Paddle collects the correct tax, tracks filing deadlines and files returns. Compare that with Stripe's standard processing fee plus 0.5% for Stripe Tax Basic and whatever you pay for filing help. On a $49 plan, the MoR costs a few dollars more per sale, but you never register in a state or a foreign country.
I compared the options in more depth in "Stripe vs Paddle vs Lemon Squeezy for SaaS billing: fees, tax and who should use what".
My rule of thumb: if most customers are US businesses and you are comfortable registering where you have nexus, Stripe with Stripe Tax is cheaper and more flexible. If you sell to consumers in many countries from day one, an MoR saves a lot of paperwork.
## When should I set this up, and what does it cost to build?
Set up Stripe Tax when you launch paid plans, even if you are registered only in your home state, because collecting addresses and tax codes from day one makes every later decision easier.
The engineering part is small. On a Stripe Billing build it is mostly configuration plus a few code changes: collect a billing address at checkout, enable automatic tax on Checkout Sessions and subscriptions, show tax lines in your own invoice emails or receipts, and let customers fix their address in the portal. For an app already on Stripe, this is usually under a day of work, plus testing.
I include Stripe Billing in the SaaS MVP package from $1,200 over about 21 days, and turning on Stripe Tax properly is part of setting up payments. The tax decisions themselves (which states, which code, when to register) belong with your accountant. I build what they decide. If you want a broader look at billing setup first, "Setting up Stripe subscriptions for a SaaS MVP: what you actually need" covers the rest of the flow.
## The bottom line
Stripe Tax for SaaS is a good calculation and collection engine at a fair price, 0.5% per transaction on no-code integrations at the time of writing, but it is not a tax department. It only collects where you have told it you are registered, and registering, filing and paying are still yours unless you buy a plan or service that covers them. Work out where you have nexus, check whether those states tax SaaS, collect addresses from your first invoice, and get a professional to confirm your plan. If you would rather never register anywhere, pay the higher fee for a Merchant of Record instead.`,
  },
  {
    slug: 'convex-vs-supabase',
    title: 'Convex vs Supabase for a SaaS: realtime, data model, auth, lock-in and cost',
    description: 'Convex vs Supabase for a SaaS: how realtime, the data model, auth and lock-in differ, current pricing for both, and which one to pick for your kind of product.',
    date: d,
    keywords: ['Convex vs Supabase', 'Convex pricing', 'Supabase pricing', 'Convex database review', 'best backend for a realtime SaaS'],
    service: 'saas-mvp-development',
    shortAnswer: 'Convex is a reactive backend where queries are TypeScript functions that update the UI automatically, which makes realtime apps fast to build. Supabase is hosted Postgres with auth, storage and realtime around it, which suits relational data, SQL reporting and teams that want a standard database they can move. Pick Convex for live collaborative apps built by TypeScript developers, and Supabase for most data-heavy SaaS.',
    takeaways: [
      'In Convex every query is reactive by default, while in Supabase realtime is a separate feature you subscribe to and configure.',
      'Supabase gives you real Postgres with SQL, joins and constraints, while Convex stores documents and you write queries as TypeScript functions with indexes.',
      'At the time of writing, Convex Professional is $25 per developer a month and Supabase Pro is $25 a month per organization plus usage.',
      'Supabase includes its own auth with 50,000 monthly active users free, while Convex uses Convex Auth or a provider such as Clerk, WorkOS or Auth0.',
      'Both can be self-hosted, but your code is tied more closely to Convex, while Supabase data leaves as a standard Postgres dump.',
    ],
    faqs: [
      { q: 'Is Convex better than Supabase?', a: 'Neither is better overall: Convex is faster to build live, reactive features with, and Supabase is stronger for relational data, SQL and portability.' },
      { q: 'Is Convex free?', a: 'At the time of writing, Convex has a free plan with 1 million function calls and 0.5 GB of database storage a month, with pay-as-you-go pricing beyond that on Starter.' },
      { q: 'Does Convex use SQL?', a: 'No, Convex stores JSON-like documents in tables and you write queries and mutations as TypeScript functions, using indexes instead of SQL joins.' },
      { q: 'Can I self-host Convex or Supabase?', a: 'Yes, both publish their backends as open source and document self-hosting, though Convex uses a fair source license that limits building a competing hosted service.' },
      { q: 'Which backend does Thomas Osayi use for a SaaS MVP?', a: 'It depends on the product, and the SaaS MVP package from $1,200 over about 21 days includes choosing and setting up the database, auth and payments for your case.' },
    ],
    sources: [
      { title: 'Convex pricing', publisher: 'Convex', url: 'https://www.convex.dev/pricing' },
      { title: 'Supabase pricing', publisher: 'Supabase', url: 'https://supabase.com/pricing' },
      { title: 'Self Hosting', publisher: 'Convex Docs', url: 'https://docs.convex.dev/self-hosting' },
      { title: 'Authentication', publisher: 'Convex Docs', url: 'https://docs.convex.dev/auth' },
    ],
    body: `Convex keeps coming up in conversations with founders who started building in Cursor or another AI tool and noticed how quickly the realtime parts came together. Supabase is the default most people already know, especially if their app began in Lovable or Bolt. Both sit in the same spot in your stack, the backend and database behind a React or Next.js front end, but they make very different bets about how you should model data and write server logic.
I compared Supabase with other Postgres hosts in "Neon vs Supabase for a SaaS MVP: Postgres cost, limits and which to pick", and with Firebase in "Firebase vs Supabase for your MVP: how to choose". This post is just Convex against Supabase: how realtime, data modeling, auth, lock-in and pricing compare at the time of writing (checked December 4, 2026), and which one I would choose for different kinds of products.
## What is the real difference between Convex and Supabase?
Convex is a reactive backend where your server logic and queries are TypeScript functions running on Convex, while Supabase is a hosted Postgres database with auth, storage, realtime and functions built around it.
In Convex, you write three kinds of functions in a convex folder in your repo. Queries read data, mutations write it inside a transaction, and actions call outside services like Stripe or an AI model. Your React components call those functions through hooks, and Convex handles caching, consistency and pushing updates. You never write SQL or an API layer; the functions are the API.
In Supabase, you get a full Postgres database. You can query it directly from the browser through the auto-generated API, protected by row level security policies, or from your own server with any Postgres client or ORM such as Prisma or Drizzle. Auth, file storage, realtime subscriptions and edge functions are separate products in the same project.
The short version: Convex replaces your database and your backend code with one opinionated system. Supabase gives you a standard database and some services, and leaves the architecture to you. That one difference drives almost every trade-off below.
## How do realtime features compare?
In Convex realtime is automatic, because every query a component subscribes to re-runs and updates the UI when its data changes; in Supabase you subscribe to changes explicitly and configure them.
With Convex, if a component calls a query for the tasks in a project and another user adds a task, the first user sees it without any extra code. There is no channel to open, no publication to configure and no cache to invalidate. For collaborative tools, dashboards, chat and multiplayer features, that removes a lot of work and a lot of bugs.
With Supabase, Realtime gives you three tools: Postgres changes (listen to inserts, updates and deletes on a table), Broadcast (send messages between clients) and Presence (who is online). They work well, but you have to add the table to the realtime publication, make sure row level security allows the subscription, handle reconnects and clean up listeners in React. I wrote "Supabase Realtime not working? Publication, RLS, replica identity and React cleanup fixes" because those steps trip people up so often.
Supabase also meters realtime separately. At the time of writing the Free plan includes 200 concurrent peak connections and 2 million messages a month, and Pro includes 500 connections and 5 million messages, with overage after that.
## How different are the data models?
Supabase is relational Postgres with SQL, joins, foreign keys and constraints, while Convex stores documents in tables with an optional TypeScript schema and you query them through indexes inside functions.
Convex documents are JSON-like objects. You can define a schema in schema.ts so types flow from the database to your components, and you link records by storing IDs. To read related data you query by index and combine results in TypeScript. That feels natural for app-shaped data (a project with tasks, a chat with messages) and keeps everything type-safe end to end.
Postgres is better when the data itself is the product. Reporting, ad hoc analysis, complex filters across several tables, constraints the database enforces, and connecting a BI tool or a spreadsheet are all standard with SQL. The creator portal I work on at The Hoop Gang runs on Postgres with Prisma, and data like creators, orders, commissions and payouts is exactly the kind of relational, reported-on data where I want SQL available.
A practical test: list the five questions your team or customers will ask of the data in a year. If most of them sound like "total commission by creator by month for the last quarter", lean Postgres. If they sound like "show me what changed in this document right now", Convex will feel lighter.
## How does auth compare?
Supabase ships its own auth service in every project, while Convex offers Convex Auth or integrates with providers such as Clerk, WorkOS AuthKit and Auth0.
Supabase Auth covers email and password, magic links, OAuth providers and phone login, and stores users in an auth schema inside your own Postgres database, which makes joining users to your data simple. At the time of writing, Free includes 50,000 monthly active users and Pro includes 100,000, then $0.00325 per extra MAU. Row level security policies can read the logged-in user, so access rules live next to the data.
Convex documentation lists Convex Auth as a first-party option built into your Convex app, plus Clerk, WorkOS AuthKit (aimed at B2B), Auth0 and any OpenID Connect provider. In practice many Convex apps use Clerk, which means one more vendor and one more bill once you pass Clerk free tier, but very polished sign-in screens. Inside your functions you read the user identity and enforce access in TypeScript rather than in database policies.
If auth is the part you are most unsure about, "Clerk vs Supabase Auth vs Firebase Auth for a SaaS MVP: cost, trade-offs and picks" goes deeper on those options.
## How bad is the lock-in with each?
Both are open source and self-hostable, but Supabase data and queries move to any Postgres host, while code written for Convex has to be rewritten to leave it.
Supabase is Postgres underneath, so pg_dump gives you a portable copy of your data, and SQL queries or Prisma models work on any Postgres. The sticky parts are Supabase Auth, row level security policies that rely on its helper functions, Storage and Edge Functions. Moving those is work, but well understood.
Convex publishes its backend as open source, and its docs say you can self-host with the same code the cloud uses. The license is FSL Apache 2.0, a fair source license that allows almost anything Apache 2.0 does except building a competing hosted service, with each release becoming full Apache 2.0 after two years. So you are not trapped with one company. You are, however, writing your whole backend against the Convex functions model and reactive client, so leaving Convex for Postgres means rewriting data access everywhere, not just moving data.
> Lock-in only matters if you might leave. For a prototype that has to prove demand in six weeks, speed matters more than portability.
## What does each cost at the time of writing?
At the time of writing, both start free, Convex Professional is $25 per developer a month and Supabase Pro is $25 a month per organization, and both bill usage on top.
Convex pricing page:
- Free and Starter: $0, with 1 million function calls, 0.5 GB of database storage, 1 GB of file storage and 1 GB of egress included, then pay as you go on Starter (for example $2.20 per extra million function calls).
- Professional: $25 per developer a month, with 25 million function calls, 50 GB of database storage, 100 GB of file storage and 50 GB of egress included.
- Business and Enterprise: from a $2,500 monthly minimum.
Supabase pricing page:
- Free: $0, 500 MB database per project, 50,000 MAU, 5 GB egress, two active projects, paused after a week of inactivity.
- Pro: $25 a month, 8 GB disk per project, 100,000 MAU, 250 GB egress, $10 of compute credits, never paused.
- Team: $599 a month.
For a solo founder, both cost $25 a month once you go paid. Convex scales with team size because it is per developer, while Supabase scales with compute, storage and users.
## Convex or Supabase: which fits which product?
Each one wins clearly for a certain kind of product and team, so here is how I would describe them side by side.
### Convex
Best for: collaborative or live apps (whiteboards, chat, team task boards, live dashboards) built by a team comfortable in TypeScript. Cost range: $0 on Free, then roughly $25 to $100 a month for a small team on Professional at the time of writing, plus usage. Pros: realtime for free, end-to-end types, transactions by default, no API layer to write, AI coding tools handle its patterns well. Cons: no SQL, reporting needs exports or extra tooling, auth often means another vendor, and leaving means a rewrite.
### Supabase
Best for: data-heavy SaaS, marketplaces, internal tools, anything with reporting or complex relations, and apps started in Lovable or Bolt. Cost range: $0 on Free, then $25 a month on Pro plus usage, typically staying near that for an early product at the time of writing. Pros: real Postgres, built-in auth with a generous free tier, storage included, portable data, huge ecosystem. Cons: realtime takes setup, row level security is easy to get wrong, and free projects pause after a week of inactivity.
## Which should I pick for my situation?
Most SaaS founders should start on Supabase, and the main exception is a product where live, multi-user updates are the core experience.
My honest picks by reader:
- Non-technical founder with an AI-built app on Supabase: stay on Supabase and fix row level security, rather than migrating. See "Is your Lovable or Bolt app leaking data? Check Supabase row level security".
- TypeScript developer building a collaborative or realtime product: Convex will likely get you to a working product faster.
- B2B SaaS with billing, roles and reports: Supabase or another Postgres host, because you will want SQL within months.
- Team planning to bring in data analysts or BI tools: Supabase.
- Prototype that only needs to prove demand: whichever your team already knows. Familiarity beats features at this stage.
As an illustration, picture a made-up coaching platform where coaches and clients share a live session board. If the board is the product, Convex fits. If the product is scheduling, payments and progress reports with a small live chat on the side, Supabase with Realtime on one table is the better base.
## The bottom line
Convex vs Supabase is really reactive TypeScript backend vs standard Postgres platform. Convex makes realtime nearly free and keeps your whole stack in TypeScript, at the cost of SQL and portability. Supabase gives you a database every developer and tool understands, built-in auth and easy exits, at the cost of more realtime and security setup. At the time of writing both start free and cost about $25 a month to go paid. Pick Convex when live collaboration is the product, and Supabase for nearly everything else.`,
  },
  {
    slug: 'api-keys-for-saas-customers',
    title: 'API keys for SaaS customers: generate, hash, scope, rotate and rate limit them',
    description: 'How to issue API keys for SaaS customers: generating keys, showing them once, storing a hash, prefixes, scopes, rotation, revocation, rate limits and Unkey pricing.',
    date: d,
    keywords: ['API keys for SaaS customers', 'how to generate API keys', 'store API keys hashed', 'API key rotation', 'Unkey pricing'],
    service: 'saas-mvp-development',
    shortAnswer: 'To give SaaS customers API keys, generate a long random secret with a readable prefix, show it once, store only a hash plus the prefix and last four characters, attach scopes and an owning organization, and support rotation, instant revocation, per-key rate limits and last-used tracking. You can build this in a few days or use a service such as Unkey.',
    takeaways: [
      'Customer API keys should be long random secrets from a cryptographic generator, with a prefix that shows what kind of key it is.',
      'Show a new key exactly once and store only a SHA-256 hash, so a database leak does not hand out working keys.',
      'Keys should belong to the customer organization, carry scopes, and record who created them and when they were last used.',
      'Rotation means issuing a new key while the old one still works for a short overlap, and revocation must take effect within seconds.',
      'At the time of writing, Unkey has a free API management plan with 150,000 verifications a month and a $25 a month Pro plan.',
    ],
    faqs: [
      { q: 'Should I hash API keys like passwords?', a: 'Hash them, but a fast hash like SHA-256 is fine because a long random key cannot be guessed, unlike a human password that needs a slow hash such as bcrypt.' },
      { q: 'Why add a prefix to API keys?', a: 'A prefix such as a product short name plus live or test lets customers and secret scanners recognize your keys, and lets your support team see what kind of key it is without seeing the secret.' },
      { q: 'Should API keys belong to users or organizations?', a: 'For B2B SaaS, organizations, so a key keeps working when the employee who created it leaves, with the creator recorded for auditing.' },
      { q: 'Do I need a service like Unkey for API keys?', a: 'No, a keys table, a hashing function and a rate limiter are enough for most early products, but a service saves time when you need global rate limiting and analytics.' },
      { q: 'Can Thomas Osayi build a customer API with keys for my SaaS?', a: 'Yes, a customer-facing API with keys fits the Full SaaS Platform package from $3,000 over about 45 days, which covers integrations and admin tools.' },
    ],
    sources: [
      { title: 'Unkey pricing', publisher: 'Unkey', url: 'https://www.unkey.com/pricing' },
      { title: 'Webhook Security Cheat Sheet', publisher: 'OWASP', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Webhook_Security_Cheat_Sheet.html' },
    ],
    body: `There is a point in most B2B products where a customer stops being satisfied with your dashboard. They want to pull data into their own warehouse, push records from their CRM, or wire your product into Zapier. The usual answer is a public API, and the first thing a public API needs is a way for customers to create keys.
API keys look like a solved problem, and in a sense they are, but I still see early SaaS apps storing keys in plain text, tying them to a single user, or offering no way to revoke one without deleting the account. This post walks through how I build customer API keys: generating them, storing them safely, scopes, rotation, revocation, rate limits, and when a service like Unkey is worth it. If your worry is the opposite problem, a third-party key sitting in your own front end, see "API key exposed in your frontend? Which keys are safe and how to fix the rest".
## When does a SaaS need customer API keys?
You need customer API keys when customers or their developers want to call your API from their own servers, scripts or automation tools, without a person logging in.
A key is a long-lived credential for machine-to-machine access. It fits cases like a nightly sync job, a backend that creates records in your app, or an internal script. It is the simplest thing that works, which is why most SaaS APIs start with it.
It is not the right tool for everything:
- If a third-party app needs to act on behalf of your users (a marketplace integration, a public app other companies install), use OAuth so users grant access and can revoke it per app.
- If your own front end needs to call your backend, use the normal session or token from your auth system, never a customer API key.
- If you are sending events to customers, that is webhooks, the other half of an integration story, which I cover in "How to send webhooks from your SaaS: events, signing, retries and delivery logs".
For most B2B products the first version is simple: an admin in the customer organization opens Settings, API keys, clicks create, names the key, picks permissions and copies the secret.
## How should I generate an API key?
Generate at least 32 bytes from a cryptographically secure random generator, encode them as base62 or base64url, and put a readable prefix in front.
In Node that means crypto.randomBytes, not Math.random and not a UUID. A UUID is designed to be unique, not unguessable. Thirty-two random bytes give you far more entropy than anyone can brute force, and encoding them as base62 keeps the key copy-paste friendly with no characters that break in URLs or shells.
The prefix is what makes keys pleasant to support. A pattern I like is a short product name, then live or test, then the random part, so a key looks like acme_live_ followed by the secret. Stripe made the sk_live_ and sk_test_ style familiar, and it has real benefits:
- Customers can tell at a glance which key is which environment.
- Secret scanners, including the ones in code hosts, can match your format and flag leaked keys.
- Your support team can ask for the prefix and last four characters to identify a key without ever seeing the secret.
Some teams also add a short checksum at the end so typos can be rejected without a database lookup. That is nice to have, not essential.
## Why show the key once and store only a hash?
Because anyone who reads your database, a backup or a log should not be able to use your customers' keys, so you store a hash and the customer is the only one who ever holds the secret.
The flow is simple. When a key is created, show it once in a modal with a copy button and a clear warning that it will not be shown again. Then save:
- A SHA-256 hash of the full key, with a unique index.
- The prefix and the last four characters, for display.
- Metadata: name, organization, creator, scopes, created and expiry times.
When a request comes in, hash the key from the Authorization header, look up the hash, and check it is not revoked or expired. Because you look up by hash, you never compare secrets character by character.
Why not bcrypt like a password? Passwords are short and guessable, so they need a deliberately slow hash. A random 32-byte key cannot be guessed, so a fast hash is safe, and speed matters because you check it on every request.
> Never log full request headers in production. One verbose logger in front of your API can quietly undo all of the hashing work above.
## What should the API keys table look like?
One table per key with the hash, a display hint, the owning organization, scopes, and timestamps for creation, last use, expiry and revocation covers almost every product.
The columns I start with:
- id, organization_id and created_by_user_id.
- name, chosen by the customer, such as "Warehouse sync".
- key_prefix and last_four for display.
- key_hash, unique and indexed.
- scopes, an array or a JSON column.
- environment, live or test.
- created_at, last_used_at, expires_at and revoked_at.
Keys belong to the organization, not the user. In B2B, the person who created a key will eventually leave, and their departure should not break the customer's integration. Record the creator for auditing, and let any admin in the organization see and revoke all of its keys.
Do not delete revoked keys. Setting revoked_at keeps an audit trail of who had access and when, which matters the first time a customer asks what happened to their data.
## How should scopes and permissions work?
Give each key a list of scopes, such as read-only or read and write per resource, and check the required scope in every endpoint, so customers can hand out the least access a job needs.
A reporting script should not be able to delete records. Without scopes, every key is effectively an admin key, and customers will rightly hesitate to put one on a contractor's server.
Keep the scope list short and predictable. A pattern that works:
- One scope per resource and action, like bookings:read and bookings:write.
- A small set of presets in the UI (Read only, Full access, Custom) so non-technical admins do not face twenty checkboxes.
- A key can never have more access than the user who created it.
Enforce scopes in one place, ideally middleware that resolves the key into an organization and a set of scopes before your route handler runs. Return 403 with a clear message naming the missing scope, because "Forbidden" with no detail generates support tickets.
## How do rotation and revocation work?
Rotation means creating a new key, moving the integration to it, then revoking the old one, and revocation must stop the old key working within seconds.
Customers rotate keys for routine hygiene, when someone leaves, or when a key leaks. Make the safe path easy: a "Roll key" button that creates a replacement with the same name and scopes and lets the old key keep working for a short window you state clearly, such as 24 hours. Optional expiry dates on new keys help too.
Revocation is the emergency path, and it has one common trap: caching. If you cache key lookups to save database reads, a revoked key keeps working until the cache expires. Keep that cache short (a minute or less) or delete the entry the moment a key is revoked. Then:
- Email organization admins when a key is created, rolled or revoked.
- Show last used time and source IP on each key, so stale keys are easy to spot and delete.
- If you learn a key leaked publicly, revoke it yourself and tell the customer.
## How do I rate limit per key and track usage?
Rate limit by key ID with a counter in Redis or a similar fast store, return 429 with a Retry-After header when a key exceeds its limit, and update last-used data without writing to the database on every request.
A per-key limit protects you from one customer's runaway script taking down everyone else. A fixed window (for example 100 requests per minute per key) is easy to build and explain. A token bucket allows short bursts and is a little fairer. Either way, tie the number to the customer plan, so higher tiers get higher limits, and send headers like X-RateLimit-Limit and X-RateLimit-Remaining so developers can back off before they hit the wall.
For usage tracking, avoid updating last_used_at in Postgres on every call; at any real volume that becomes your busiest write. Update it at most once a minute per key, or batch usage counts in Redis and flush them periodically. Those counts also become your usage analytics and, if you ever charge per request, the raw material for usage-based billing.
## Should I build API keys myself or use Unkey?
Build them yourself for a single region and basic limits; consider a service like Unkey for global verification, rate limiting and analytics without running that infrastructure.
### Building it yourself
Best for: most early B2B SaaS. Cost range: no vendor fee, a few days of development, and a small Redis instance if you rate limit. Pros: keys live next to your data, no extra latency or vendor, total control of scopes and UI. Cons: you maintain caching, rate limits, analytics and rotation flows yourself.
### Unkey
Best for: API-first products, or teams that want rate limiting and usage analytics handled for them. Cost range: at the time of writing, the API management Free plan includes 150,000 valid verifications a month and up to 1,000 keys, Pro is $25 a month with 250,000 verifications and up to 1 million keys, and Enterprise is custom. Pros: creation, verification, rate limits and analytics behind one API. Cons: a network call in your auth path, another vendor holding key metadata, and costs that grow with traffic.
As an illustration, picture a made-up scheduling SaaS for cleaning companies adding an API so customers can push jobs from their CRM. A self-built version takes three to four days: table and generation, then scoped middleware, then the settings UI with create, roll and revoke, then Redis rate limits and usage counts. In my packages, a customer-facing API with keys fits the Full SaaS Platform from $3,000 over about 45 days, alongside admin tools and other integrations.
## The bottom line
API keys for SaaS customers are simple to get right if you follow a few rules: long random secrets with a clear prefix, shown once and stored as a hash, owned by the organization, limited by scopes, easy to roll, instant to revoke, rate limited per key and tracked without hammering your database. Build it yourself for an early product, and look at a service like Unkey when global rate limiting and analytics become real work. Whichever you choose, design the settings page so a customer admin can see every key, who made it and when it was last used.`,
  },
  {
    slug: 'posthog-vs-mixpanel',
    title: 'PostHog vs Mixpanel (and Amplitude): pricing, session replay, feature flags and privacy',
    description: 'PostHog vs Mixpanel compared, with Amplitude as a third option: free tiers, pricing, session replay, feature flags, self-hosting, privacy, and who should pick each.',
    date: d,
    keywords: ['PostHog vs Mixpanel', 'PostHog pricing', 'Mixpanel pricing', 'Amplitude vs Mixpanel', 'PostHog self hosted'],
    service: 'saas-mvp-development',
    shortAnswer: 'PostHog is an all-in-one product toolkit (analytics, session replay, feature flags, experiments and surveys) with usage pricing and a free self-hosted option, while Mixpanel is a focused, polished event analytics tool with replay and flags added. Pick PostHog if developers own analytics and you want fewer tools; pick Mixpanel if product or growth people will live in the reports; consider Amplitude if you want the biggest free event allowance.',
    takeaways: [
      'At the time of writing, PostHog and Mixpanel both include 1 million events a month free, and Amplitude includes 2 million.',
      'PostHog bills each product separately by usage, while Mixpanel Growth is priced by event volume tiers that start at $0.',
      'Mixpanel Free includes 10,000 session replays a month versus PostHog 5,000 recordings, but PostHog includes more feature flag and experiment depth for free.',
      'PostHog is the only one of the three you can self-host for free, under the MIT license, though paid features need PostHog Cloud.',
      'Whatever you pick, mask inputs in session replay and keep personal or health data out of event properties.',
    ],
    faqs: [
      { q: 'Is PostHog cheaper than Mixpanel?', a: 'At low volume both are free up to 1 million events a month at the time of writing; past that the cheaper one depends on your event volume and whether you also use replay, flags or surveys, so price your real numbers on both pricing pages.' },
      { q: 'Does Mixpanel have session replay and feature flags?', a: 'Yes, at the time of writing Mixpanel Free includes 10,000 session replays a month and up to 10 active feature flags, with higher limits on Growth.' },
      { q: 'Can I self-host PostHog?', a: 'Yes, PostHog offers a free self-hosted Docker Compose deployment under the MIT license, but it is unsupported and paid-plan features only run on PostHog Cloud.' },
      { q: 'Is GA4 enough instead of PostHog or Mixpanel?', a: 'GA4 is fine for marketing site traffic and lead sources, but for in-app funnels, retention by user and replay, a product analytics tool is a better fit.' },
      { q: 'Will Thomas Osayi set up analytics in my SaaS MVP?', a: 'Yes, basic product analytics and key events can be wired up as part of the SaaS MVP package from $1,200 over about 21 days.' },
    ],
    sources: [
      { title: 'PostHog pricing', publisher: 'PostHog', url: 'https://posthog.com/pricing' },
      { title: 'Mixpanel pricing', publisher: 'Mixpanel', url: 'https://mixpanel.com/pricing/' },
      { title: 'Amplitude pricing', publisher: 'Amplitude', url: 'https://amplitude.com/pricing' },
    ],
    body: `PostHog and Mixpanel are the two names I hear most when founders ask how to see what users actually do inside their app. On paper they now overlap a lot: both do event analytics, funnels and retention, both have session replay, and both have feature flags. In practice they feel very different to use, they bill differently once you grow, and only one of them can run on your own servers.
I already wrote a broader guide, "Product analytics for an MVP: PostHog vs Mixpanel vs GA4 vs Amplitude, and what to track", which covers which events to track from day one. This post goes deeper on the head-to-head: pricing past the free tier, session replay, feature flags, self-hosting and privacy, with Amplitude as a third option and a note on GA4. Prices and limits are from each vendor pricing page at the time of writing, checked December 4, 2026.
## What is the short difference between PostHog and Mixpanel?
PostHog is a developer-oriented suite that bundles analytics, replay, flags, experiments and surveys under usage pricing, while Mixpanel is a focused event analytics product built for fast, polished reports that non-technical teammates enjoy using.
PostHog started as open source product analytics and kept adding tools until it became a platform. Each product (analytics, session replay, feature flags, surveys and more) has its own free allowance and its own price per unit. The interface is dense and powerful, the SDKs are thorough, and it assumes a developer will set things up.
Mixpanel has been doing event analytics for much longer, and it shows in the report builder. Funnels, flows, retention and cohort breakdowns are quick to build and easy to read, which is why product managers and growth marketers tend to like it. Session replay and feature flags are newer additions included in its plans.
Neither is wrong. The deciding questions are who will use the tool every week, and how many separate tools you want to pay for and wire in.
## How do the free tiers compare at the time of writing?
At the time of writing, PostHog and Mixpanel both include 1 million analytics events a month free, Amplitude includes 2 million, and the differences show up in replay, flags and extras.
### PostHog free allowances (per month)
- Product analytics: 1,000,000 events.
- Session replay: 5,000 recordings.
- Feature flags and experiments: 1,000,000 flag requests.
- Surveys: 1,500 responses.
These are shared across all projects in an organization and reset monthly.
### Mixpanel Free
- Events: up to 1 million a month.
- Session replays: 10,000 a month.
- Feature flags: included, up to 10 active.
### Amplitude Free
- Events: 2 million a month, no credit card.
- Session replays: 10,000 a month.
- Feature flags: unlimited, with 1 active experiment.
For a new SaaS with a few hundred active users, all three will be free for a long time if you track deliberate events rather than autocapturing every click. Autocapture is where free tiers disappear fastest.
## What happens to the bill after the free tier?
PostHog charges a small amount per unit for each product past its free allowance, while Mixpanel Growth is priced by event volume bands, so the cheaper option depends on your mix of events and features.
PostHog lists analytics events at $0.00005 each between 1 and 2 million a month, which works out to $50 for that second million, with the rate falling at higher volume. Session replay is $0.005 per recording between 5,001 and 15,000, and feature flag requests are $0.0001 each between 1 and 2 million. You only pay for products you actually use beyond their free tier, and you can set billing limits per product.
Mixpanel Growth starts at $0 with the first million events included. Its pricing page gives examples on yearly billing: 1.5 million events a month is $100 a month, 2 million is $185, and 20 million is $1,635. Monthly billing costs more, for example $140 a month at 1.5 million events. Growth also raises replays to 20,000 a month and active flags to 50.
Amplitude Plus starts at $0 with the first 2 million events free and requires a card, up to 700,000 tracked users or 70 million events. Growth and Enterprise are custom quotes.
> Before choosing on price, count how many events one active user generates in a typical week. That single number tells you more about your future bill than any comparison table.
## Which is better for session replay?
Both are good enough for an early product; Mixpanel includes more free recordings, while PostHog ties replay more tightly to errors, flags and its other tools.
Session replay is the feature founders end up loving most, because watching five real users get stuck on your onboarding beats any funnel chart. At the time of writing Mixpanel Free gives you 10,000 replays a month and PostHog gives 5,000 recordings, so if replay volume is your main need, Mixpanel or Amplitude (also 10,000) stretch further for free.
PostHog advantage is connection. A recording can be filtered by feature flag variant, survey response or a specific event, and jumping from a funnel drop-off to the recordings of people who dropped off is quick. Mixpanel also links replays to events and funnels, and its replay player is clean and simple.
Whichever you pick, set it up carefully:
- Mask all text inputs by default, and mask any element showing personal details.
- Sample recordings if traffic is high, rather than recording everyone.
- Exclude admin and internal pages, and your own team, from recording.
## Which is better for feature flags and experiments?
PostHog is the stronger choice if you want flags and A/B tests in the same tool as analytics, because its free tier includes 1 million flag requests and experiments are a core product.
Feature flags let you ship code behind a switch, roll it out to a percentage of users, or turn it on for one customer. Experiments split users between variants and measure a goal event. PostHog treats both as first-class products, with local evaluation in server SDKs, multivariate flags and experiment results computed from the same events you already send.
Mixpanel includes flags in every plan, capped at 10 active on Free and 50 on Growth at the time of writing. That is plenty for an MVP, where you rarely have more than a handful of flags live. Amplitude offers unlimited flags but only one active experiment on Free and Plus.
If you already use a separate flag service, or your hosting platform provides flags, you may not need either vendor flags at all. For a small team, though, having flags and analytics in one place removes a lot of glue code.
## Can I self-host, and does it help with privacy?
Of the three, only PostHog offers a free self-hosted version, and self-hosting helps you control where data lives but does not by itself make you compliant with any privacy law.
PostHog pricing page describes a self-hosted Docker Compose deployment that is free under the MIT license. The catches are stated plainly: you pay for and run the infrastructure, PostHog does not support or guarantee self-hosted instances, and paid-plan features are only on PostHog Cloud. For most startups, running your own analytics cluster is a distraction, so I would only self-host if a customer contract or internal policy requires data to stay in your own infrastructure.
Mixpanel and Amplitude are hosted services. That is fine for most products, provided you are careful about what you send. The rules I follow:
- Identify users by an internal ID, not by email or name, unless you truly need it.
- Never send passwords, payment details or free-text fields as properties.
- Respect consent where the law or your privacy policy requires it.
For something like Guardian MindCare, a therapy practice platform, I would keep replay and detailed analytics off any screen that shows client or clinical information. Health data rules are strict, and you should check vendor agreements with a lawyer. This is general information, not legal advice.
## PostHog, Mixpanel or Amplitude: how do they stack up?
Each tool fits a different team, so here they are side by side with who they suit, what they cost and their main trade-offs.
### PostHog
Best for: developer-led startups that want analytics, replay, flags, experiments and surveys in one tool. Cost range: $0 for most MVPs, then usage-based per product at the time of writing, for example about $50 for a second million events. Pros: generous free tiers across many products, free self-hosting, strong flags and experiments. Cons: busy interface and per-product bills that need watching.
### Mixpanel
Best for: products where PMs, founders or growth marketers will build reports every week. Cost range: $0 on Free, then Growth from $0 with examples such as $100 a month for 1.5 million events on yearly billing at the time of writing. Pros: excellent report builder and 10,000 free replays. Cons: fewer adjacent tools, hosted only, and costs rise with volume.
### Amplitude
Best for: teams expecting heavy analysis and wanting the largest free event allowance. Cost range: $0 on Free with 2 million events, Plus from $0 with a card, and custom pricing above that at the time of writing. Pros: 2 million free events, unlimited flags, deep analysis. Cons: one active experiment on lower plans and a steeper learning curve.
And GA4: keep it for your marketing site, traffic sources and lead tracking (I covered that in "How to track website leads with Google Analytics 4: forms, calls and UTMs"), and use one of the three above inside the app.
## Which should I pick?
Pick PostHog if developers own analytics and you want one tool for everything, Mixpanel if non-technical teammates will live in the reports, and Amplitude if the free event allowance is your main concern.
By reader:
- Solo technical founder: PostHog. One SDK covers analytics, replay and flags, and the free tiers last a long time.
- Founder with a PM or growth hire: Mixpanel, because the people asking questions can answer them without a developer.
- Product with strict data residency requirements: PostHog self-hosted or a cloud region that meets your requirement, checked with counsel.
- Team expecting very high event volume early: price your real numbers on all three pricing pages before committing.
An illustration with a made-up product: a booking SaaS for gyms tracks about 15 events per active user per week. With 2,000 weekly active users that is roughly 130,000 events a month, well inside every free tier. Replay is where it would hit limits first, so the real question is how many sessions they want to watch, not event pricing.
## The bottom line
PostHog vs Mixpanel comes down to who uses the tool and how many tools you want. At the time of writing both give you 1 million free events a month, and Amplitude gives 2 million. PostHog wins on breadth, flags, experiments and self-hosting; Mixpanel wins on report polish and free replay volume. For most developer-built MVPs I start with PostHog, and I recommend Mixpanel when a product or growth person will own analytics. Track a short, named list of events, mask your replays, keep personal data out, and revisit the choice once you know your real volume.`,
  },
];
