// Generated articles, batch 39 (Dec 9 2026). Prices come only from the packages in seo.ts.
// Third-party prices and facts verified on Dec 9 2026 against the pages listed in each post's sources.
import type { Post } from '../seo';

const d = '2026-12-09';

export const postsGen39: Post[] = [
  {
    slug: 'saas-in-app-notifications',
    title: 'In-app notifications for SaaS: notification center design, data model, realtime and read state',
    description: 'How to build in-app notifications for a SaaS: the notification center, the database model, realtime vs polling, read state, preferences, and build vs Knock or Novu.',
    date: d,
    keywords: ['in-app notifications for SaaS', 'notification center design', 'in-app notification data model', 'realtime notifications Next.js', 'Knock vs Novu vs MagicBell'],
    service: 'saas-mvp-development',
    shortAnswer: 'In-app notifications for a SaaS are rows in a notifications table (one per recipient) shown in a bell-icon notification center, with seen, read and archived timestamps and a realtime or polling channel that updates the unread count. Build it yourself when you only need an in-app feed, and look at Knock, Novu or MagicBell once you need in-app, email and other channels with shared preferences.',
    takeaways: [
      'Store one notification row per recipient, not one per event, so read state and deletion stay simple.',
      'Track seen and read separately: seen clears the badge, read marks the item as handled.',
      'Polling every 30 to 60 seconds is enough for most MVPs, and realtime is worth it when users act on notifications within minutes.',
      'Every notification needs a link to the exact place in the app where the user can act on it.',
      'At the time of writing, Knock, Novu and MagicBell all have free tiers, with paid plans starting between $30 and $250 a month.',
    ],
    faqs: [
      { q: 'What is the difference between in-app notifications and push notifications?', a: 'In-app notifications appear inside your product, usually in a bell-icon feed, while push notifications are delivered by the browser or phone operating system even when the app is closed.' },
      { q: 'Do I need websockets for in-app notifications?', a: 'No, polling the unread count every 30 to 60 seconds works well for most early SaaS products, and you can add realtime later without changing the data model.' },
      { q: 'How long should I keep old notifications?', a: 'Most products keep 30 to 90 days in the feed and archive or delete older rows with a scheduled job, because nobody scrolls back further and the table keeps growing.' },
      { q: 'Should in-app notifications also send an email?', a: 'Only for events that matter when the user is away, and ideally with a delay so the email is skipped if the user already read the item in the app.' },
      { q: 'Can Thomas Osayi build an in-app notification center?', a: 'Yes, a basic in-app feed fits the SaaS MVP package from $1,200 over about 21 days, and multi-role, multi-channel notifications suit the Full SaaS Platform package from $3,000.' },
    ],
    sources: [
      { title: 'Knock pricing', publisher: 'Knock', url: 'https://knock.app/pricing' },
      { title: 'Novu pricing', publisher: 'Novu', url: 'https://novu.co/pricing' },
      { title: 'MagicBell pricing', publisher: 'MagicBell', url: 'https://magicbell.com/pricing' },
    ],
    body: `The bell icon in the top corner of a SaaS app looks like a small feature. It is not. Behind it sits a table that grows with every user action, a counter that has to be right on every page load, rules about who should hear about what, and a quiet promise that clicking an item takes you somewhere useful. When it is built well, users stop asking "did anyone see my request?" When it is built badly, they learn to ignore it within a week.
This post is about the in-app side only: the notification center, the data model behind it, how new items reach the browser, and how read state works. The email side (transactional vs product email, unsubscribe rules, queues and digests) is covered in "SaaS email notifications: transactional vs product vs marketing, preferences, queues and an in-app inbox", and the two posts are meant to be read together.
## What counts as an in-app notification, and when does a SaaS need one?
An in-app notification is a message stored by your app and shown inside it, telling one user that something happened that they may need to act on.
The test I use is simple: is there an event caused by someone or something other than the user, that the user would want to know about next time they open the app? Typical examples:
- A teammate assigned you a task, mentioned you or replied to your comment.
- A record you own changed state: an application was approved, an order shipped, a payment failed.
- A background job finished: an import completed, a report is ready to download.
- An admin action affected you: your role changed, a workspace invite was accepted.
If your product is single-player (one person, their own data, no background jobs), you probably do not need a notification center yet. A toast after an action and an email for anything important is enough.
Multi-user and multi-role products are different. On Guardian MindCare, the therapy practice platform I built, there are five roles: therapists, supervisors, trainees, clients and admins. In a product shaped like that, the hard part is not the bell icon. It is deciding which role should hear about which event, and that decision belongs in the design phase, not the week before launch.
## What should a notification center look like?
A good notification center is a short, scannable list where each item says who did what to which thing, when, and takes you straight to it on click.
The pieces I include:
- A bell icon with an unread badge. Cap the number at 9+ or 99+ so it never breaks the layout.
- A dropdown or side panel listing the newest 20 to 30 items, with "load more" below.
- Each item: an avatar or icon, one line of text ("Maya approved your expense report"), a relative time, and a dot for unread.
- A "mark all as read" action at the top.
- An empty state that says something useful, like "You are all caught up".
- A link to notification settings.
Two tabs (All and Unread) help once volume grows. Grouping ("Maya and 3 others commented") helps in collaborative products but adds real complexity, so I leave it for version two.
A common mistake is notifications with no destination. If an item says "Your report is ready" and clicking it does nothing, users stop clicking. Every notification row should carry a URL or a route plus an ID, and the click should land on the exact record, not a dashboard.
## How should you model notifications in the database?
Store one row per recipient per event, with the text inputs, a link, and nullable timestamps for seen, read and archived.
A table I use in Postgres looks like this, written out as fields:
- id: primary key.
- recipient_id: the user who should see it. Index this together with created_at.
- workspace_id: for multi-tenant apps, so a user in two workspaces sees the right feed.
- type: a short key like comment.mention or invoice.failed.
- actor_id: who caused it, nullable for system events.
- subject_type and subject_id: what it is about, such as task 482.
- data: a small JSON object with the values the template needs (task title, amount).
- url: where clicking it goes.
- created_at, seen_at, read_at, archived_at.
Why one row per recipient instead of one row per event with a join table? Because almost every query is "this user's feed, newest first, with read state", and per-recipient rows make that a single indexed query. Fan-out to ten teammates means ten inserts, which is fine.
Store data and type rather than a finished sentence when you can. That lets you change wording later, translate it, or render it differently on mobile without rewriting old rows. In Firestore the same idea works as a subcollection per user, users/{uid}/notifications, which also makes security rules easy: a user can only read their own subcollection.
> Write the notification in the same transaction as the event that caused it. If the task update commits and the notification insert fails, users miss things and nobody knows why.
## Realtime or polling: how should new notifications reach the browser?
Polling is enough for most MVPs, and realtime becomes worth it when users need to react within a minute or two.
### Polling
Your app calls an endpoint such as /api/notifications/unread-count every 30 to 60 seconds while the tab is visible, and fetches the list when the panel opens. It is cheap, it works on any host, and it survives deploys and flaky networks without special handling. Pause it when document.visibilityState is hidden so background tabs do not hammer your server.
### Realtime
The server pushes new items over a websocket or server-sent events, or you subscribe to database changes. If you are already on Firebase, a Firestore listener on the user's notifications subcollection gives you realtime with very little code. Supabase offers a similar subscription on Postgres changes. On a plain Next.js and Postgres stack on Vercel, long-lived connections need a separate service, which is one reason I start with polling there.
### The hybrid I usually ship
Poll the unread count, refresh the count immediately after any action the user takes, and re-fetch when the window regains focus. That covers almost everything users notice. If the product is a live collaboration tool or a support inbox where minutes matter, I add realtime on top, and the data model does not change either way.
## How do you track read, seen and archived state?
Keep three separate timestamps: seen clears the badge, read marks one item as handled, and archived hides it from the feed.
They sound similar, but they answer different questions:
- seen_at: set for every visible item when the user opens the panel. The badge counts rows where seen_at is null. This matches how people think: "I looked at the bell, stop shouting at me."
- read_at: set when the user clicks the item or marks it read. The unread dot shows rows where read_at is null.
- archived_at: set when the user dismisses it. Archived rows drop out of the default feed but stay available for history or support questions.
"Mark all as read" should be a single update scoped to the recipient and workspace, not a loop over rows from the browser. Also mark an item read automatically when the user reaches the same record another way (opens the task from a list, for example), or the feed fills with stale unread dots.
Finally, add retention. A scheduled job that deletes or archives rows older than 60 or 90 days keeps the table and its index small. Nobody scrolls back three months in a bell dropdown.
## How do in-app notifications fit with email and user preferences?
Treat in-app as the default channel and email as an escalation for events that matter when the user is away.
A pattern that works well: create the in-app notification immediately, then schedule an email for 10 to 15 minutes later that is cancelled if read_at is set by then. Users who are active in the app never get the email; users who are away still hear about it. This needs a queue or scheduled job, which is the same infrastructure described in the email post.
Preferences should be per notification type and per channel, stored as a small table of user_id, type, channel and enabled. Keep the defaults sensible so most users never open the settings page. Some events should not be optional in-app (security changes, billing failures), and the settings page should say so rather than show a toggle that does nothing.
For a deeper look at roles and who can see which records, "Roles and permissions in a SaaS app: a practical guide for founders" covers the permission side, and those rules should decide notification recipients too. Never notify someone about a record they cannot open.
## Should you build it yourself or use Knock, Novu or MagicBell?
Build it yourself for a single in-app feed, and consider a notification service when you need several channels, shared preferences and workflows like digests.
### Build it yourself
Best for: MVPs and products with one or two channels. Cost: your build time, roughly two to four days for the feed, read state, polling and basic preferences. Pros: no extra vendor, data stays in your database, full control of the design. Cons: digests, batching, multi-channel preferences and delivery logs are all yours to build later.
### Knock
Best for: teams that want a mature workflow engine across in-app, email, SMS, push and chat. Cost at the time of writing: free up to 10,000 messages a month, then the Starter plan at $250 a month with 50,000 messages and $0.005 per extra message. Pros: strong workflow builder, prebuilt in-app feed components, preferences handled for you. Cons: the jump from free to $250 a month is steep for an early product.
### Novu
Best for: teams that want an open source option or a low first paid tier. Cost at the time of writing: free with 10,000 workflow runs a month, Pro at $30 a month with 30,000 runs, Team at $250 a month with 250,000 runs, and extra runs at $1.20 per 1,000 on paid plans. Pros: an open source Community Edition you can run yourself, an inbox component, affordable entry plan. Cons: self-hosting with enterprise features requires the Enterprise Edition, and running any self-hosted service is ongoing work.
### MagicBell
Best for: products focused on in-app and push notifications. Cost at the time of writing: a free Builder plan with 1,000 deliveries a month, and a Startup plan at $249 a month with 50,000 deliveries and $0.0025 per extra delivery. Pros: in-app inbox and push are the core product. Cons: deliveries count per user per channel, so one notification sent to 100 users in-app and 50 by email counts as 150.
My rule: if the roadmap says "in-app feed and a few emails", build it. If it says "in-app, email, Slack and SMS with per-user preferences and daily digests", the service usually pays for itself in saved development time.
## What does it cost to build in-app notifications, and how long does it take?
A solid in-app notification center adds about two to four days to a SaaS build, and a multi-channel system with preferences and delayed email takes about one to two weeks.
Here is an illustration, not a client project. A small B2B scheduling tool wants managers notified when a staff member requests time off, and staff notified when the request is approved or denied. That is two event types, one channel, and two roles. The work is the table, two insert points inside existing transactions, the bell and panel, polling, read state and a settings toggle. That fits comfortably inside an MVP build.
In my packages, a basic in-app feed like that fits the SaaS MVP package from $1,200 over 21 days, alongside auth, the dashboard, the database and payments. A product with several roles, email escalation, preferences per type and channel, and admin tools belongs in the Full SaaS Platform package from $3,000 over 45 days. If you are still deciding what the first version needs, "How much does an MVP cost? SaaS MVP prices and what drives them" walks through what drives the budget.
## The bottom line
In-app notifications work when every item is about something the user cares about and links to the place they can act on it. Start with one row per recipient, separate seen, read and archived timestamps, polling for the unread count, and preferences per type. Add realtime when minutes matter, delayed email when users are often away, and a service like Knock, Novu or MagicBell when channels and workflows multiply faster than you can build them.`,
  },
  {
    slug: 'monthly-vs-annual-pricing-saas',
    title: 'Monthly vs annual pricing for a SaaS: monthly only, annual only, or both with a discount?',
    description: 'Monthly vs annual pricing for SaaS compared: monthly only, annual only, or both with an annual discount, real discount examples, retention data and the Stripe setup.',
    date: d,
    keywords: ['monthly vs annual pricing SaaS', 'annual plan discount SaaS', 'annual vs monthly billing', 'Stripe monthly and yearly prices', 'SaaS billing interval'],
    service: 'saas-mvp-development',
    shortAnswer: 'Most SaaS products should offer monthly billing first and add an annual option with a modest discount once customers stay longer than a few months. Monthly lowers the barrier to buying, while annual brings cash up front and, according to ChartMogul data, better retention.',
    takeaways: [
      'Monthly only is the right start for a new SaaS because it lets you change prices quickly and learn why people cancel.',
      'Offering both is the most common setup, with annual discounts in the published examples here ranging from about 8 percent to 25 percent.',
      "ChartMogul's 2025 SaaS Billing Report found annual plans retain customers better than monthly plans at every ARR and ARPA level it measured.",
      'In Stripe, monthly and annual are two prices on the same product, each with its own recurring interval.',
      'Switching a customer from monthly to annual in Stripe moves their billing date to the day of the switch.',
    ],
    faqs: [
      { q: 'How much should an annual plan discount be?', a: 'There is no single right number, but the published examples I checked ranged from about 8 percent (Novu Pro) to 25 percent (Instatus), with "two months free" (about 17 percent) a common middle ground.' },
      { q: 'Should a new SaaS offer annual plans at launch?', a: 'Usually not in the first month or two, because you want the freedom to change prices and you do not yet know how long customers stay; add annual once monthly customers are renewing.' },
      { q: 'Do annual plans reduce churn?', a: "ChartMogul's 2025 SaaS Billing Report found annual plans had stronger retention than monthly plans across all ARR and ARPA levels it measured, with the biggest gap at low price points." },
      { q: 'Can a customer switch from monthly to annual in Stripe?', a: 'Yes, you update the subscription item to the annual price, and Stripe starts the new yearly billing period on the day of the switch and handles proration for the unused monthly time.' },
      { q: 'Can Thomas Osayi set up monthly and annual plans in my SaaS?', a: 'Yes, Stripe subscriptions with monthly and annual prices and a pricing toggle are part of the SaaS MVP package from $1,200 over about 21 days.' },
    ],
    sources: [
      { title: 'The SaaS Billing Report 2025', publisher: 'ChartMogul', url: 'https://chartmogul.com/reports/saas-billing-report/' },
      { title: 'Change the price of existing subscriptions', publisher: 'Stripe Docs', url: 'https://docs.stripe.com/billing/subscriptions/change-price' },
      { title: 'Sentry pricing', publisher: 'Sentry', url: 'https://sentry.io/pricing' },
      { title: 'Novu pricing', publisher: 'Novu', url: 'https://novu.co/pricing' },
      { title: 'Instatus pricing', publisher: 'Instatus', url: 'https://instatus.com/pricing' },
    ],
    body: `The monthly or yearly toggle on a pricing page takes a designer ten minutes to draw. The decision behind it affects your cash, your churn, your refund policy and how quickly you can change prices, so it deserves more than ten minutes.
I will compare the three realistic setups (monthly only, annual only, and both with an annual discount), show real discounts from SaaS pricing pages I checked this week, look at what retention data says, and explain how the setup works in Stripe. This post assumes you already chose a pricing model; if you have not, start with "SaaS pricing models compared: flat, per-seat, tiered, usage-based and revenue-based", and if you are deciding how people try the product before paying, read "Free trial vs freemium for a SaaS: trial length, card up front and how to build it".
## What is the difference between monthly and annual SaaS pricing?
Monthly pricing charges the customer every month and lets them cancel at the end of any month, while annual pricing charges once for a full year, usually at a lower effective monthly price.
The customer sees a price and a commitment. You see something different:
- Cash timing. Annual brings twelve months of revenue on day one. For a bootstrapped product that cash can fund the next feature or a contractor.
- Churn exposure. A monthly customer can leave twelve times a year. An annual customer can leave once.
- Price agility. With monthly plans you can test a new price next week. Annual customers are locked in at their price until renewal.
- Refunds and support. Annual plans bring refund requests in month two, card expiry questions at renewal, and invoices that finance teams want in a specific format.
None of these is good or bad on its own. They just pull in different directions depending on your stage.
## Which billing option should a SaaS offer?
Offer monthly first, add annual as an option once people stick around, and reserve annual only for products sold to businesses with real onboarding.
### Monthly only
Best for: new products, low-priced tools and anything you are still learning to price. Discount: none. Pros: lowest barrier to the first payment, fastest feedback when people cancel, and you can change prices without grandfathering a year of contracts. Cons: no cash up front, higher churn exposure, and revenue swings month to month.
### Annual only
Best for: B2B products with setup work, training or data migration, where a month is not enough to get value. Discount: not applicable, because there is no monthly price to compare against. Pros: predictable revenue and cash up front; customers commit long enough to finish onboarding. Cons: a much harder first sale for small buyers, more pressure to offer refunds, and slow price learning.
### Both, with an annual discount
Best for: most SaaS products after the first few months. Discount: in the pricing pages I checked at the time of writing, from about 8 percent to 25 percent (details in the next section). Pros: buyers choose, committed customers self-select into annual, and you still keep a low-barrier monthly entry. Cons: two prices to maintain, upgrade and downgrade paths between intervals to handle, and a little more Stripe and UI work.
## How big should the annual discount be?
Big enough that the annual option feels like a reward for commitment, and small enough that you are not giving away revenue to customers who would have stayed anyway.
I do not have a universal benchmark to quote, so here are real published examples I checked on December 9, 2026, at the time of writing:
- Sentry Team plan: $29 a month billed monthly, $26 a month billed annually, about 10 percent off.
- Novu Pro: $30 a month, or $330 a year, which works out to $27.50 a month, about 8 percent off.
- OpenStatus: annual billing gives two months free, so Starter is $30 a month or $300 a year, about 17 percent off.
- Instatus: advertises 25 percent off yearly.
"Two months free" is the easiest discount to explain on a pricing page, and it lands in the middle of that range. If your margins are thin or your product costs real money per user (AI calls, SMS, storage), stay toward the low end.
> Show the annual price as a monthly equivalent with "billed yearly" right under it, and the yearly total in smaller text. Hiding the total feels sneaky and drives refund requests.
## Do annual plans really improve retention?
Yes, according to ChartMogul's 2025 SaaS Billing Report, which found that annual plans consistently drive stronger retention across all ARR and ARPA levels it measured.
A few specific findings from that report (based on 2024 data, medians):
- For customers paying under $25 a month on average, median customer retention was 62 percent on annual plans versus 41 percent on monthly plans.
- Above $100 average revenue per account, the gap shrank to about 10 percentage points.
- At $250 to $500 per account, median net revenue retention was 88 percent on annual plans versus 76 percent on monthly.
Two cautions. First, some of that gap is selection: customers who choose annual are often already more committed. Second, retention on an annual plan is only measured at renewal, so a customer who stopped using the product in month three still counts as retained until month twelve. Annual billing helps, but it does not fix a product people stop using. Watch usage, not just billing status.
## How do you set up monthly and annual prices in Stripe?
Create one product per plan and give it two recurring prices, one with interval month and one with interval year.
For a Pro plan the setup looks like this:
- Product: Pro.
- Price one: $49, recurring, interval month, lookup key pro_monthly.
- Price two: $490, recurring, interval year, lookup key pro_yearly (two months free in this illustration).
Use lookup keys in your code instead of hard-coding price IDs. Then the pricing page toggle just switches between pro_monthly and pro_yearly, and you can create new prices later without a deploy.
When the user clicks subscribe, your server creates a Checkout Session in subscription mode with the chosen price. When the subscription webhook arrives, store the plan, the interval and the current period end on the account. Your feature gates should check the plan, never the interval: an annual Pro customer gets exactly what a monthly Pro customer gets.
The full subscription flow, including webhooks and the customer portal, is in "Setting up Stripe subscriptions for a SaaS MVP: what you actually need". If you prefer to let customers switch intervals themselves, the Stripe customer portal can be configured to show both prices for each product.
## What happens when a customer switches from monthly to annual?
In Stripe, switching to a price with a different billing period starts the new period on the day of the switch, and Stripe attempts the payment right away.
According to Stripe's documentation on changing prices, if both prices have the same billing period the billing dates stay the same, but switching from a monthly to a yearly subscription moves the billing date to the date of the switch. By default Stripe prorates, crediting the unused part of the current month against the new annual charge.
Practical details I handle on every build:
- Update the existing subscription item with its item ID. If you pass a new price without the item ID, Stripe adds a second item and the customer pays for both.
- Preserve quantity for per-seat plans, because changing the price resets quantity to 1 unless you pass it.
- Decide your policy for annual to monthly. Most products schedule that change for the end of the paid year rather than refunding, and Stripe subscription schedules handle that.
- Show the customer what they will pay today before they confirm. Stripe can preview the proration.
## How should the monthly and annual toggle look on a pricing page?
Default the toggle to the option you most want people to pick, label the saving in plain words, and keep plan features identical across both.
On my own product, SQWAD, the pricing section lists monthly prices: Starter at $99 a month, Pro at $399 a month and Scale at $999 a month plus 1 percent, with the first month free. Monthly pricing with a free first month fits a product where brands want to see results from their creators before committing to more.
![SQWAD pricing tiers I built: Starter $99/month, Pro $399/month, Scale $999/month plus 1%, first month free](/shots/sqwad-home-s4.jpg)
If you add annual, a few UI rules help:
- Put the saving on the toggle itself: "Yearly (2 months free)".
- Keep the same plan cards; only the price and the "billed yearly" line change.
- Make the annual refund policy visible near the button, not only in the terms.
- Remember the toggle state if the user goes to sign up and comes back.
## Which billing option fits each stage of a SaaS?
Pick based on how much you still need to learn about price and how long customers stay.
- Pre-launch to roughly the first 20 paying customers: monthly only. You want to change prices, talk to people who cancel, and avoid refunding annual payments for a product that is still moving.
- Customers renewing month after month: add annual at a "two months free" style discount, defaulted to monthly, and see who chooses it.
- B2B with onboarding, team rollouts or invoices: default the toggle to annual and offer invoiced annual plans for larger accounts.
- Usage-heavy or AI-heavy products: keep the annual discount small, or apply it to the base fee only, because your costs scale with usage regardless of interval.
In my packages, Stripe subscriptions with monthly and annual prices, a pricing toggle and the webhook handling fit the SaaS MVP package from $1,200 over 21 days. If you want to model what the build costs before deciding, "How much does an MVP cost? SaaS MVP prices and what drives them" breaks it down.
## The bottom line
Start monthly so you can learn and change prices freely. Add an annual option with a clear, modest discount once customers stay, because annual plans bring cash up front and, in ChartMogul's data, better retention. In Stripe it is two prices on one product, a toggle on the pricing page, and careful handling of interval switches. Keep features identical across intervals, show the yearly total honestly, and watch usage, not just renewals.`,
  },
  {
    slug: 'stripe-idempotency-keys',
    title: 'Stripe idempotency keys: how they work, how long they last and how to use them in Next.js',
    description: 'Stripe idempotency keys explained: the Idempotency-Key header, 24-hour retention, generating keys, safe retries, 409 errors, webhook dedup and a Next.js example.',
    date: d,
    keywords: ['Stripe idempotency keys', 'Idempotency-Key header Stripe', 'Stripe duplicate charge prevention', 'Stripe retry requests', 'Stripe webhook duplicate events'],
    service: 'saas-mvp-development',
    shortAnswer: 'A Stripe idempotency key is a unique value you send in the Idempotency-Key header of a POST request so that retrying the same request returns the original result instead of creating a second charge or object. Stripe keeps keys for at least 24 hours, so retries must happen within that window, using the same key and the same parameters.',
    takeaways: [
      "For API v1, Stripe saves the status code and body of the first request with a key once the endpoint starts executing, and replays it for retries, including 500 errors.",
      'Stripe retains idempotency keys for at least 24 hours and can remove them after that, so a reused old key may run a new request.',
      'Keys can be up to 255 characters; Stripe suggests V4 UUIDs or a key derived from your own object, such as an order ID.',
      'Reusing a key with different parameters returns an error, and a 409 means a request with that key is still running.',
      'Idempotency keys protect your calls to Stripe, while webhook handlers need their own deduplication by event ID.',
    ],
    faqs: [
      { q: 'How long do Stripe idempotency keys last?', a: 'Stripe retains idempotency keys for at least 24 hours and can remove them after that, so a retry with the same key after that window may be treated as a brand new request.' },
      { q: 'Do I need idempotency keys for GET requests?', a: 'No, Stripe says GET and DELETE requests are idempotent by definition and sending a key with them has no effect.' },
      { q: 'What happens if I reuse a key with different parameters?', a: 'Stripe compares the parameters with the original request and returns an error if they do not match, which protects you from accidentally reusing a key for a different operation.' },
      { q: 'Does the Stripe SDK add idempotency keys automatically?', a: 'Stripe SDKs can generate idempotency keys and retry failed requests automatically when retries are configured, but if your own code retries across separate calls or restarts you should generate and store the key yourself.' },
      { q: 'Can Thomas Osayi fix duplicate charges in my Stripe integration?', a: 'Yes, adding idempotency keys and webhook deduplication to an existing app is usually a Quick Fix from $60 or part of Fix Plus Features from $200, depending on how many flows need it.' },
    ],
    sources: [
      { title: 'Idempotent requests (API reference)', publisher: 'Stripe Docs', url: 'https://docs.stripe.com/api/idempotent_requests' },
      { title: 'Advanced error handling', publisher: 'Stripe Docs', url: 'https://docs.stripe.com/error-low-level' },
      { title: 'Manage webhook endpoints', publisher: 'Stripe Docs', url: 'https://docs.stripe.com/events/manage-webhook-endpoints' },
    ],
    body: `A customer clicks "Pay" on a slow connection, nothing seems to happen, and they click again. Or your server calls Stripe, the network drops before the response comes back, and your retry logic sends the call a second time. Without protection, both stories can end with two charges, two subscriptions or two customers in Stripe, and an awkward refund email.
Idempotency keys are Stripe's answer to that problem. This post explains what they are, what Stripe actually does with them (checked against Stripe's API reference and error handling guide on December 9, 2026), how to generate them, how to use them in a Next.js server action, and why your webhook handler needs a separate kind of protection.
## What is a Stripe idempotency key?
It is a unique string you send with a POST request in the Idempotency-Key header, which tells Stripe "if you see this key again, this is the same request, not a new one".
Idempotent means doing something twice has the same result as doing it once. Reading data is naturally idempotent. Creating a charge is not: each call normally creates a new one. The key gives Stripe a way to recognise a retry.
For API v1, here is what Stripe's reference says happens. Once the endpoint starts executing, Stripe saves the status code and body of the first request made with a given key. Any retry with the same key gets that saved response back, including 500 errors. Stripe also marks replayed responses with the header Idempotent-Replayed: true, which is handy when you are debugging.
Two details matter. Stripe only saves the result after execution begins, so if the request fails validation, or collides with another request with the same key that is still running, nothing is saved and you can retry. And Stripe compares the incoming parameters with the original request; if they differ, it returns an error instead of guessing.
Stripe's newer API v2 handles retries differently (it tries to complete failed work and uses a 30-day window), so everything in this post refers to v1, which is what most Stripe integrations still call.
## Why do duplicate charges happen without one?
Duplicates happen when the same intent reaches Stripe twice and nothing tells Stripe that the second call is a retry.
The usual causes:
- Double clicks. The button stays enabled while the request runs, and a second submit fires.
- Network timeouts. Your server's request reached Stripe and succeeded, but the response never came back, so your code assumed failure and tried again.
- Serverless retries. A function times out or crashes after calling Stripe, and a queue or a job runner retries the whole function.
- Client retries in AI-built apps. Generated code often wraps fetch calls in a retry helper without thinking about side effects.
Disabling the button helps with the first cause and does nothing for the others. The fix that covers all of them is a key that identifies the operation, generated once and reused on every attempt.
## How long does Stripe keep idempotency keys?
Stripe retains idempotency keys for at least 24 hours and may remove them after that, so a key only protects retries within that window.
Stripe's error handling guide is direct about it: limit retries of an unresolved operation to the first 24 hours after the original request, using the same key and parameters. If the outcome is still unknown after that, do not retry with the old key or a new one. Instead, retrieve the relevant object, check the request in the Dashboard, and use webhook events to work out what happened.
In practice this rarely bites, because most retries happen within seconds or minutes. It matters for background jobs that can sit in a dead letter queue for days. If a job that creates a charge is retried on day three, the old key may be gone, and Stripe will treat it as new. Jobs like that should check your own database (or Stripe) for an existing result before calling again.
> Store the idempotency key next to the operation in your own database. When something goes wrong, you can search Stripe's request logs for that exact key and see what happened.
## How should you generate idempotency keys?
Use a random V4 UUID per operation, or derive the key from your own record, such as an order or invoice ID, and keep it under 255 characters.
Stripe's reference suggests V4 UUIDs or another random string with enough entropy to avoid collisions, and says keys can be up to 255 characters. It also says to avoid sensitive data such as email addresses in keys.
The two strategies behave differently:
- Random UUID per operation. Generate it when the user starts the action (for example when the checkout form renders or the order row is created), store it, and send it on every attempt. Good for general API calls.
- Derived from your record. For example, order_8421_charge or invoice_552_refund. If the same order is submitted twice, both submissions produce the same key, so Stripe returns the first result. This is the simplest protection against double submits.
The mistake to avoid is generating a new UUID inside the function that calls Stripe. Then every retry has a fresh key and you are back to no protection at all.
## Does the Stripe Node library add idempotency keys for you?
Stripe SDKs can generate idempotency keys and retry failed requests automatically when you enable retries, but that only covers retries inside a single SDK call.
In stripe-node you configure this with the maxNetworkRetries option when you create the client; Stripe's guide shows a maximum of two retries as its example. The SDK then retries network failures with exponential backoff, reuses the same key for those retries, and respects the Stripe-Should-Retry response header.
What the SDK cannot see is your own retry layer. If your server action fails, the user clicks again, or a queue re-runs the job, that is a new SDK call and gets a new automatic key. Stripe's guide says it plainly: if your application retries across separate SDK calls or process restarts, generate and persist a key for the operation and pass it to every attempt.
## How do you use idempotency keys in a Next.js server action?
Create the key when the operation is created, save it with your record, and pass it as the idempotencyKey request option on every Stripe call for that operation.
Here is the flow I use, described step by step for a one-off order:
- When the user reaches the checkout step, create an order row in your database with status pending and a column stripe_idempotency_key set to a new UUID (crypto.randomUUID() in Node).
- The form posts the order ID to a server action, for example createPayment(orderId).
- The server action loads the order, checks it belongs to the signed-in user, and returns early if the order already has a payment intent ID stored.
- It calls stripe.paymentIntents.create with the amount and currency from the order (never from the browser), and passes a second argument with idempotencyKey set to order.stripe_idempotency_key.
- It saves the returned payment intent ID on the order and returns the client secret.
If the action runs twice for the same order, both calls send the same key with the same parameters, and Stripe returns the same payment intent. If you change the amount between attempts, Stripe returns an error, which is what you want: a changed amount is a new operation and needs a new key.
Two more habits help. Put metadata on the Stripe object with your order ID, so a webhook can find the right record even if your server never got the response. And keep amounts on the server; the browser sends an ID, not a price.
## What errors can idempotency keys cause, and how do you handle them?
The two you will see are a parameter mismatch error and a 409 conflict, and both mean your retry logic needs a small adjustment rather than a new key.
- Parameters do not match. You reused a key with a different body. Usually the code built the request slightly differently on retry (a new timestamp in metadata is a common culprit). Make retries send exactly the same parameters, or use a new key for a genuinely different operation.
- 409 Conflict. Another request with the same key is still executing. Stripe's guidance is to wait and retry with that same key and parameters. Switching to a new key can start a second operation.
- Cached errors. If the first attempt returned a 400 after execution began, retrying with the same key returns the same 400. Fix the cause, confirm nothing was created, and then use a new key.
- 500 errors. Treat the outcome as unknown. Stripe caches the 500 for that key; before trying again with a new key, check whether the object was created.
## Do Stripe webhooks need idempotency too?
Yes, but webhooks need deduplication on your side, because idempotency keys only cover requests you send to Stripe, not events Stripe sends to you.
Stripe's webhook documentation says endpoints might occasionally receive the same event more than once, and recommends logging the event IDs you have processed and skipping ones already logged. In some cases two separate events are generated for the same change, and Stripe suggests using the object ID in data.object together with the event type to spot those. Stripe also retries undelivered events for up to three days.
My pattern is a processed_events table with the event ID as a unique key. The handler verifies the signature, tries to insert the event ID, and if the insert fails on the unique constraint it returns 200 and stops. The fulfillment itself should also be safe to repeat: "set order status to paid" is safe, "add one credit" is not unless it checks first.
If your webhook is not firing at all, or fires but your app does not update, that is a different problem, covered in "Stripe payment went through but your app did not update? Fix the webhook".
## The bottom line
Send an Idempotency-Key with every Stripe POST that creates or changes something, generate the key once per operation and store it, and reuse it with identical parameters on every retry within 24 hours. Enable SDK retries for network blips, handle 409s by waiting rather than switching keys, and deduplicate webhooks by event ID. Together these make double clicks, timeouts and job retries harmless instead of expensive.`,
  },
  {
    slug: 'saas-status-page',
    title: 'Status page for SaaS: Atlassian Statuspage vs Better Stack vs Instatus vs open source',
    description: 'Choosing a status page for SaaS: Atlassian Statuspage, Better Stack, Instatus, OpenStatus and Upptime compared on cost, monitoring, subscribers and fit by stage.',
    date: d,
    keywords: ['status page for SaaS', 'Statuspage vs Instatus', 'Better Stack status page', 'open source status page', 'SaaS incident communication'],
    service: 'saas-mvp-development',
    shortAnswer: 'A status page for SaaS is a public page, usually at status.yourdomain.com, that shows whether your app and its key parts are working and posts updates during incidents. Early products can start free with Better Stack, Instatus, OpenStatus or Upptime, and teams with many subscribers or enterprise buyers often move to Atlassian Statuspage or a paid tier.',
    takeaways: [
      'A status page earns its place once paying customers depend on your app during their working day.',
      'List the parts customers recognise (app, API, login, payments, email), not your internal services.',
      'At the time of writing, Atlassian Statuspage public pages start free and paid plans run from $29 to $1,499 a month.',
      'Better Stack, Instatus and OpenStatus combine uptime monitoring with the status page, which saves wiring two tools together.',
      'Upptime is free and open source but runs on GitHub Actions with checks every five minutes.',
    ],
    faqs: [
      { q: 'Does a small SaaS need a status page?', a: 'Once paying customers rely on your app during their workday, yes, because a status page answers "is it just me?" without a support ticket and shows you are on top of problems.' },
      { q: 'What is the cheapest status page for a SaaS?', a: 'At the time of writing, Better Stack, Instatus, OpenStatus and Atlassian Statuspage all have free tiers, and Upptime is free and open source if you already use GitHub.' },
      { q: 'Should my status page be on my own domain?', a: 'Use a subdomain like status.yourdomain.com that points to the status page provider, so it stays up even when your main app and hosting are down.' },
      { q: 'Should the status page update automatically?', a: 'Automatic monitoring should alert you and can mark components down, but the incident text should be written by a person who knows what is happening.' },
      { q: 'Can Thomas Osayi set up monitoring and a status page for my SaaS?', a: 'Yes, connecting uptime monitoring, a status page on your subdomain and alerting is a small add-on that fits into the SaaS MVP package from $1,200 or Fix Plus Features from $200 for an existing app.' },
    ],
    sources: [
      { title: 'Statuspage pricing', publisher: 'Atlassian', url: 'https://www.atlassian.com/software/statuspage/pricing' },
      { title: 'Uptime pricing', publisher: 'Better Stack', url: 'https://betterstack.com/uptime/pricing' },
      { title: 'Instatus pricing', publisher: 'Instatus', url: 'https://instatus.com/pricing' },
      { title: 'OpenStatus pricing', publisher: 'OpenStatus', url: 'https://openstatus.dev/pricing' },
      { title: 'Upptime on GitHub', publisher: 'Upptime', url: 'https://github.com/upptime/upptime' },
    ],
    body: `When your app goes down, the first wave of damage is not the outage itself. It is the support inbox filling up with "is it just me?", customers refreshing a broken page, and nobody knowing whether you are even aware. A status page fixes that part. It gives customers one place to check, and it gives you one place to say "we know, we are on it, next update in 30 minutes".
This post compares the main options for a growing SaaS (Atlassian Statuspage, Better Stack, Instatus, OpenStatus and the self-hosted Upptime), with prices I checked on December 9, 2026. It also covers what to put on the page, how to wire monitoring to it, and how to write incident updates people actually read.
## What is a status page, and does an early SaaS need one?
A status page is a public page showing the current health of your product and a history of incidents, and you need one once paying customers rely on your app during their working day.
For a side project with a handful of free users, a status page is mostly decoration. For a B2B tool where a sales team, a clinic or an operations team uses your app all day, it becomes part of the product. Larger buyers often ask for it during procurement, along with uptime history.
A status page does three jobs:
- Answers "is it just me?" instantly, which cuts support load during incidents.
- Lets customers subscribe to updates by email, SMS or webhook, so they hear about problems before they notice.
- Builds a track record. A history of incidents handled clearly is more reassuring than a page that claims 100 percent forever.
It is not a replacement for monitoring. Monitoring tells you something broke; the status page is how you tell customers. Some tools do both, which is one reason the options below differ so much in price.
## What should go on a SaaS status page?
List the parts of the product customers recognise and depend on, show current status for each, and keep a dated incident history.
Good components for a typical SaaS:
- Web app (the dashboard people log into).
- Login and authentication.
- API, if customers integrate with you.
- Payments and billing, if checkout is part of the flow.
- Email and notifications.
- Third-party dependencies customers notice, named plainly: "File uploads" rather than your storage vendor's name.
Avoid internal service names like "worker-queue-2". Customers cannot interpret them and they reveal more of your architecture than necessary.
Each incident should have a title, affected components, a status (investigating, identified, monitoring, resolved) and timestamped updates. Scheduled maintenance gets its own notice ahead of time. Uptime bars per component are nice to have, and most tools generate them from monitoring data.
> Write one sentence on the page saying how customers can reach support during an incident. The status page should reduce tickets, not block people who have an urgent problem.
## Which status page tool should you use?
Pick based on whether you need monitoring included, how many subscribers you expect, and whether you want to run anything yourself.
### Atlassian Statuspage
Best for: established SaaS companies, larger subscriber lists and teams already on Atlassian tools. Cost at the time of writing: a free public page with 100 subscribers, 2 team members and 25 components; paid public pages at $29 a month (Hobby, 250 subscribers), $99 (Startup, 1,000 subscribers), $399 (Business, 5,000 subscribers) and $1,499 (Enterprise, 25,000 subscribers). Pros: widely recognised, mature subscriber notifications, and familiar to enterprise buyers. Cons: monitoring is not the core of the product, so you usually pair it with a separate uptime tool, and costs rise with subscribers.
### Better Stack
Best for: teams that want uptime monitoring, on-call alerting and a status page in one place. Cost at the time of writing: a free plan with 10 monitors and heartbeats and 1 status page; paid usage adds responder licenses at $34 a month (or $29 a month on the lower listed rate), extra public status pages at $15 a month, and extra subscribers at $40 per 1,000 a month beyond the 1,000 included. Pros: monitoring and status in one tool, polished pages, a branded subdomain. Cons: many extras are priced per page (removing the "Powered by" footer is $250 a month per page), so read the add-ons before promising a white-label page.
### Instatus
Best for: small teams that want a fast, inexpensive status page with monitoring built in. Cost at the time of writing: a free Starter plan with 15 monitors, 2-minute checks and 200 subscribers; a Pro plan listed at $15 to $20 a month (the pricing page showed both figures when I checked) with 50 monitors, 30-second checks and 5,000 subscribers; and a Business plan at $225 a month with three status pages. Instatus also advertises 25 percent off yearly. Pros: generous free tier, simple setup, custom domain on Pro. Cons: private pages are an add-on on Pro, and SAML SSO is Business and above.
### OpenStatus
Best for: developers who like open source and want monitoring plus a status page with a self-host option. Cost at the time of writing: a free Hobby plan with 1 monitor and 10-minute checks, Starter at $30 a month (20 monitors, 1-minute checks), Pro at $100 a month and Scale at $500 a month, with two months free on annual billing. Pros: AGPL-3.0 open source code you can inspect or self-host, and a managed option if you would rather not. Cons: the free tier is minimal, and self-hosting means running the monitoring infrastructure yourself.
### Upptime
Best for: technical founders already on GitHub who want a free, simple page. Cost: free and MIT licensed; it runs on GitHub Actions and GitHub Pages. Pros: no server or subscription, incidents are GitHub issues, and history is committed to the repo. Cons: checks run every five minutes, and incident updates happen in GitHub issues, which non-technical teammates may find awkward.
## Should the status page live on your own domain?
Yes, use a subdomain like status.yourdomain.com that points at the status provider, never a page hosted inside your main app.
The whole point of a status page is to stay up when your app is down. If it is a route inside your Next.js app on the same hosting, a bad deploy or a platform incident takes both down at once. A hosted provider on a subdomain avoids that, because only a DNS record ties them together.
Practical setup: add a CNAME record for status pointing at the provider's hostname, verify it in the provider's dashboard, and let them issue the SSL certificate. Then link to the status page from your app footer, your help center and your login error screen. The login screen matters most, because "I can't log in" is the moment customers look for it.
If your DNS provider itself goes down, everything goes down together, and no status page can fix that. For most early SaaS products that is an acceptable risk.
## How do you connect monitoring to the status page?
Point uptime checks at a few real endpoints, link each check to a component, and let alerts reach a person before the page changes.
A setup I like:
- A health endpoint such as /api/health that checks the database connection and returns 200 or 503. Keep it fast and unauthenticated, and do not leak details in the response.
- Separate checks for the marketing site, the app login page and the API, because they can fail independently.
- A heartbeat for background jobs: the job pings the monitor every time it runs, and you get an alert if the ping stops.
- Alerts to email and phone for the person on call, even if that is just the founder.
Let monitoring mark a component as degraded automatically if you want, but have a human write the incident text. Automated messages like "Endpoint returned 503" confuse customers.
For error-level visibility inside the app (which pages throw, for which users), pair this with an error tracker; my setup for that is in "Sentry Next.js setup: wizard, instrumentation files, source maps and sample rates".
## How should you write incident updates?
Write short, plain, dated updates that say what users experience, what you are doing, and when the next update will be.
A pattern that works:
- Investigating: "Some users cannot log in. We are investigating and will update within 30 minutes."
- Identified: "The issue is with our login provider. Existing sessions still work. Next update in 30 minutes."
- Monitoring: "A fix is live and logins are working. We are monitoring."
- Resolved: "Resolved. Logins were affected for about 40 minutes. We will add a summary."
Promise the next update time and keep it, even if the update is "no change yet". For bigger incidents, post a short follow-up: what happened, what users saw, what you changed so it does not repeat. Do not blame vendors by name in public updates; describe the effect and your fix.
## Which status page option fits each stage of a SaaS?
Match the tool to your subscriber count, your buyers and whether you already have monitoring.
- First paying customers: Instatus free, Better Stack free or Upptime. Get a page on status.yourdomain.com and a health check running.
- Growing B2B product with a few hundred customers: a paid tier of Better Stack or Instatus, so you get faster checks, more subscribers and on-call alerts in one place.
- Enterprise buyers asking about it in security reviews: Atlassian Statuspage or a higher tier of the others, chosen by subscriber count, private pages and SSO needs.
- Teams with a strong open source preference: OpenStatus managed, or self-hosted if someone will own the infrastructure.
For hosting decisions that affect how often you need this page, "Vercel vs Railway vs Render for hosting a SaaS: servers, workers, databases and cost" covers the trade-offs.
## The bottom line
A status page is a cheap way to look professional during the worst hour of your month. Put it on a subdomain, list components customers recognise, connect real monitoring to it, and write human updates with a promised next update time. Start on a free tier, and move to a paid plan when subscriber counts, buyers or on-call needs make it worth it.`,
  },
  {
    slug: 'sentry-nextjs-setup',
    title: 'Sentry Next.js setup: wizard, instrumentation files, source maps and sample rates',
    description: 'Sentry Next.js setup for the App Router: the wizard, instrumentation files, global-error, source map upload, environments, sample rates, privacy and pricing.',
    date: d,
    keywords: ['Sentry Next.js setup', 'Sentry instrumentation.ts Next.js', 'Sentry source maps Next.js', 'Sentry tracesSampleRate', 'Sentry pricing'],
    service: 'saas-mvp-development',
    shortAnswer: 'To set up Sentry in a Next.js App Router project, run npx @sentry/wizard@latest -i nextjs, which installs @sentry/nextjs, creates the client, server and edge config files plus instrumentation.ts, and wraps next.config with withSentryConfig. Then add SENTRY_AUTH_TOKEN to your build environment for readable stack traces and lower the trace sample rate for production.',
    takeaways: [
      "Sentry's Next.js docs list Next.js 14 or higher and Node.js 20.19.0 or higher as prerequisites, and the guide targets the App Router with Turbopack.",
      'The setup uses instrumentation-client.ts for the browser, sentry.server.config.ts and sentry.edge.config.ts for the server, and instrumentation.ts to load them.',
      'Source maps upload only during production builds and need SENTRY_AUTH_TOKEN in your build environment, including Vercel.',
      "Sentry's example config samples 100 percent of traces in development and 10 percent in production.",
      'At the time of writing, the free Developer plan includes 5,000 errors for one user, and the Team plan is $29 a month billed monthly.',
    ],
    faqs: [
      { q: 'What is the Sentry wizard command for Next.js?', a: 'Run npx @sentry/wizard@latest -i nextjs in your project root, and it installs the SDK, creates the config files and adds an example page at /sentry-example-page for testing.' },
      { q: 'Why are my Sentry stack traces minified in Next.js?', a: 'Usually because source maps were not uploaded, most often because SENTRY_AUTH_TOKEN is missing from the build environment on your host or CI.' },
      { q: 'Does Sentry work with Next.js server actions and route handlers?', a: 'Yes, the server config captures errors on the server, and the onRequestError export in instrumentation.ts reports errors from server components, route handlers and server actions on Next.js 15 and newer.' },
      { q: 'Is Sentry free for a small Next.js app?', a: 'At the time of writing, the Developer plan is free for one user with 5,000 errors a month, which is enough for many early products.' },
      { q: 'Can Thomas Osayi add Sentry to my Next.js app?', a: 'Yes, adding Sentry with source maps, environments and sensible sampling to an existing Next.js app is usually a Quick Fix from $60, and it is included as standard in a SaaS MVP build.' },
    ],
    sources: [
      { title: 'Sentry for Next.js', publisher: 'Sentry Docs', url: 'https://docs.sentry.io/platforms/javascript/guides/nextjs/' },
      { title: 'Manual setup for Next.js', publisher: 'Sentry Docs', url: 'https://docs.sentry.io/platforms/javascript/guides/nextjs/manual-setup/' },
      { title: 'Source maps for Next.js', publisher: 'Sentry Docs', url: 'https://docs.sentry.io/platforms/javascript/guides/nextjs/sourcemaps' },
      { title: 'Configuration options for Next.js', publisher: 'Sentry Docs', url: 'https://docs.sentry.io/platforms/javascript/guides/nextjs/configuration/options/' },
      { title: 'Sentry pricing', publisher: 'Sentry', url: 'https://sentry.io/pricing' },
    ],
    body: `Without error tracking, you learn about bugs from customers, usually days late and with a screenshot of a blank page. With Sentry wired into a Next.js app, you see the error, the stack trace pointing at the right line, the browser, the route and often the steps that led there, minutes after it happens.
The catch is that a Next.js app runs in three places (the browser, the Node.js server and the edge runtime), and the setup has to cover all three. This post walks through the current setup for the App Router, checked against Sentry's Next.js documentation on December 9, 2026: the wizard, the files it creates, source maps, environments, sample rates, privacy settings, pricing and alternatives. The site you are reading runs on Next.js 16; Sentry's docs list Next.js 14 or higher as the prerequisite.
## What does Sentry do in a Next.js app?
Sentry captures errors and performance data from the browser, the server and the edge runtime, groups them into issues, and alerts you when something new breaks.
In a typical SaaS that means:
- Client errors: a component throws on render, a click handler fails, a chunk fails to load after a deploy.
- Server errors: a server component throws, a server action fails on a database call, a route handler returns 500.
- Edge errors: middleware or edge route handlers throw.
- Performance traces: which routes and requests are slow, sampled so you do not pay for every request.
- Session replay (optional): a privacy-masked recording of what the user did before the error.
- User feedback (optional): a small widget users can use to report a problem.
For a solo founder or small team, the first two are the reason to install it. I set it up before launch, because the first week of real users is when the most surprising errors appear.
## How do you install Sentry in Next.js with the wizard?
Run npx @sentry/wizard@latest -i nextjs in the project root and follow the prompts, which log you in, pick the project and write the config for you.
The wizard installs the @sentry/nextjs package, creates the config files described in the next section, wraps your next.config file with withSentryConfig, and adds an example page. To test it, run the dev server, open localhost:3000/sentry-example-page and click "Throw Sample Error". You should see a client error and a server error in Sentry within a minute.
Before you run it, check the prerequisites in Sentry's docs: Next.js 14 or newer and Node.js 20.19.0 or newer. The current guide targets Next.js 15 and later with Turbopack and the App Router.
After the wizard finishes, I always review its changes before committing:
- Confirm the auth token was written to a local env file that is in .gitignore, not into source code.
- Delete the example page and its API route once you have confirmed events arrive.
- Check the sample rates it set (covered below) before the first production deploy.
If you prefer to know every line, Sentry also documents a manual setup, which produces the same files by hand.
## Which files does the Sentry Next.js setup create?
It creates one config per runtime plus an instrumentation file that loads them, and a global error component for the App Router.
### instrumentation-client.ts
Runs in the browser. It calls Sentry.init with your DSN, the trace sample rate and, if you want them, the replay and feedback integrations. It also exports onRouterTransitionStart so client-side navigations are traced.
### sentry.server.config.ts and sentry.edge.config.ts
Run on the server and edge runtimes. Each calls Sentry.init with the DSN and a trace sample rate.
### instrumentation.ts
A Next.js convention file that sits next to your app folder (or inside src if you use one). Its register function imports the server config when the runtime is nodejs and the edge config when it is edge. It also exports onRequestError set to Sentry.captureRequestError, which reports errors from server components, route handlers and server actions. Sentry's docs say onRequestError needs @sentry/nextjs 8.28.0 or later and Next.js 15.
### app/global-error.tsx
A client component that catches errors in the root layout, calls Sentry.captureException, and renders a fallback. Without it, some render errors never reach Sentry.
### next.config with withSentryConfig
Wraps your Next.js config with your org and project slugs, the auth token for source maps, and build options.
> If server errors are missing but client errors arrive, check that instrumentation.ts is in the right folder. In a project with a src directory it belongs in src, next to app.
## How do you get readable stack traces with source maps?
Set SENTRY_AUTH_TOKEN in your build environment so withSentryConfig can upload source maps during production builds.
Next.js ships minified JavaScript, so without source maps a stack trace points at something like a single-letter function in a chunk file. Sentry's source map guide explains how the upload works:
- Uploads happen during next build for production builds only; next dev does not upload.
- With Turbopack (the default in recent Next.js versions) the upload runs after the build completes.
- If you have not configured source maps yourself, the SDK enables them, uploads them, and removes the client-side maps from the build output so you do not serve them publicly. Server-side maps stay.
- widenClientFileUpload uploads more files, which fixes frames that show up as native code.
A common failure is a token that exists on the developer's laptop but not on the host. On Vercel, add SENTRY_AUTH_TOKEN as an environment variable for Production (and Preview if you want readable preview errors). Sentry's guide says the same: if traces are still minified, check the token in CI first. Treat the token as a secret and never commit it.
## What sample rates should you use?
Start with 10 percent of traces in production, all errors, 10 percent of replays for normal sessions and 100 percent of replays for sessions with an error.
Sentry's manual setup uses these defaults in its example config:
- tracesSampleRate: 1.0 in development and 0.1 in production.
- replaysSessionSampleRate: 0.1.
- replaysOnErrorSampleRate: 1.0.
Errors are not sampled by tracesSampleRate; it only controls performance traces. For an early product with modest traffic, 10 percent of traces is plenty to spot slow routes. If quotas become a concern, use tracesSampler instead, which lets you return 0 for health checks and bots and a higher rate for important routes like checkout.
To reduce noise, use ignoreErrors for known harmless messages (some browser extension errors, for example), and beforeSend to drop or scrub events before they leave the app. Keep these lists short and reviewed. Ignoring too much hides real bugs.
## How do you separate environments and releases?
Set the environment so preview and production errors do not mix, and set a release so you can see which deploy introduced a bug.
According to Sentry's configuration docs, if you do not set environment, the SDK uses SENTRY_ENVIRONMENT, then the Vercel environment when deployed on Vercel, before falling back to NODE_ENV. On Vercel that usually gives you production and preview without extra code, but I still set it explicitly so local runs do not report as production.
For releases, the SDK reads SENTRY_RELEASE on the server. Tying releases to your Git commit lets Sentry show "first seen in this release", which turns "something broke this week" into "this deploy broke checkout".
A simple alert rule that works well: alerts go out only for production, new issues only, and a weekly digest covers everything else. Alert fatigue is how teams end up ignoring Sentry entirely.
## How do you avoid sending private data to Sentry?
Collect only what you need to debug, mask replays, and scrub sensitive fields before events leave the app.
Sentry's docs note that, by default, the SDK sends user identity data such as IP address and ID, and filters sensitive keys like auth or password. Newer SDK versions use a dataCollection option to control this (for example turning off userInfo), with the older sendDefaultPii option still controlling collection in version 10 when dataCollection is not set. Check which version you installed before copying settings from a tutorial.
For products that handle health, financial or children's data, be conservative: turn off user info collection, keep replay masking on (or skip replay entirely), and use beforeSend to remove anything sensitive from request bodies. If you are under a regulation such as HIPAA, check what agreements your vendors offer before sending any user data. This is general information, not legal advice.
## How much does Sentry cost?
At the time of writing, Sentry's Developer plan is free for one user with 5,000 errors a month, and the Team plan is $29 a month billed monthly or $26 a month billed annually.
From Sentry's pricing page on December 9, 2026:
- Developer: free, 1 user, 5,000 errors, 50 replays, 5 million spans, 5 GB of logs, 30-day lookback.
- Team: $29 a month (or $26 a month annually), unlimited users, 50,000 errors, up to 90-day lookback.
- Business: $89 a month (or $80 a month annually), with the same included volumes as Team and more retention and features.
For a solo founder, the free plan is usually enough until the first team member joins. Sampling and ignoreErrors keep you inside quotas longer.
## What are the alternatives to Sentry for Next.js?
Sentry is the default for good reason, but there are alternatives if you want self-hosting or fewer vendors.
- Your host's logs: Vercel's runtime logs show server errors without any setup, but they do not group issues or capture browser errors.
- Self-hosted Sentry-compatible trackers: Bugsink, for example, is compatible with the Sentry SDKs and can run on your own server, which trades event pricing for infrastructure and maintenance.
- All-in-one observability tools: some uptime and logging platforms now include error tracking, which can mean one less vendor if you already use them.
If you are also choosing how to tell customers about outages, "Status page for SaaS: Atlassian Statuspage vs Better Stack vs Instatus vs open source" covers that side.
## The bottom line
Run the wizard, review its files, delete the example page, and add SENTRY_AUTH_TOKEN to your host so production stack traces are readable. Keep 10 percent trace sampling in production, set the environment and release, and limit the personal data you send. The free plan covers most early products, and the hour it takes to set up pays for itself the first time a customer hits a bug you would never have reproduced.`,
  },
];
