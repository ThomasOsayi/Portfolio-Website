// Generated articles, batch 45 (Dec 14 2026). Prices come only from the packages in seo.ts.
// Third-party prices, versions and facts verified on Dec 14 2026 against the pages listed in each post's sources.
import type { Post } from '../seo';

const d = '2026-12-14';

export const postsGen45: Post[] = [
  {
    slug: 'react-email-vs-mjml',
    title: 'React Email vs MJML (and plain HTML or a provider template editor): which to use for SaaS email',
    description: 'React Email vs MJML for SaaS email templates, plus plain HTML and Resend or Postmark template editors: Outlook, Gmail, dark mode, cost and an honest pick per team.',
    date: d,
    keywords: ['React Email vs MJML', 'React Email', 'MJML email framework', 'email templates for SaaS', 'Resend templates vs React Email'],
    service: 'saas-mvp-development',
    shortAnswer: 'Pick React Email if your team already writes React and TypeScript and wants templates that live in the same repo as the app. Pick MJML if you want a framework-neutral markup language with long-proven Outlook output, and use a provider template editor such as Resend Templates or Postmark Templates only when non-developers need to change copy without a deploy.',
    takeaways: [
      'At the time of writing, React Email is on version 6 and ships everything from a single react-email package, with the older @react-email/components package marked as no longer supported on npm.',
      'At the time of writing, MJML is on version 5.4.1, and MJML 5 swapped its minifier, dropped Node 16 and 18, and locked down mj-include by default.',
      'Both tools compile to table-based HTML, so Outlook and Gmail rendering depends more on how you design than on which tool you choose.',
      'Dark mode media queries reach only part of the inbox market, so design emails that still read well when a client inverts your colors.',
      'Provider template editors suit copy changes by non-developers but make version control, testing and switching providers harder.',
    ],
    faqs: [
      { q: 'Is React Email better than MJML?', a: 'Neither is better for everyone: React Email fits React and TypeScript teams that want typed props and components, while MJML fits teams that want plain markup that any backend language can compile.' },
      { q: 'Does React Email work with Postmark or SendGrid, not just Resend?', a: 'Yes, React Email renders to an HTML string, so you can send that HTML through any provider API or SMTP server, even though Resend maintains the project.' },
      { q: 'Do MJML emails look right in Outlook?', a: 'MJML outputs table-based HTML with Outlook conditional comments, which handles most layout problems, but you should still test in classic Outlook for Windows because it renders with the Word engine.' },
      { q: 'Can I use Tailwind in email templates?', a: 'React Email includes a Tailwind component that converts classes to inline styles at render time, but email clients still ignore many modern CSS features, so keep layouts simple.' },
      { q: 'Can Thomas Osayi set up transactional email templates for my SaaS?', a: 'Yes, branded templates for sign-up, password reset and receipts are part of the SaaS MVP package from $1,200, which covers auth, dashboard, database and payments.' },
    ],
    sources: [
      { title: 'React Email 6.0', publisher: 'Resend', url: 'https://resend.com/blog/react-email-6' },
      { title: 'mjml 5.0.0 release notes', publisher: 'NewReleases (npm mjml)', url: 'https://newreleases.io/project/npm/mjml/release/5.0.0' },
      { title: '@media (prefers-color-scheme) support', publisher: 'Can I email', url: 'https://www.caniemail.com/features/css-at-media-prefers-color-scheme' },
      { title: 'Templates introduction', publisher: 'Resend', url: 'https://resend.com/docs/dashboard/templates/introduction' },
      { title: 'What are templates? Explained', publisher: 'Postmark', url: 'https://postmarkapp.com/support/article/what-are-templates-explained' },
    ],
    body: `Every SaaS sends email from day one: the sign-up confirmation, the password reset, the receipt, the "you were invited to a workspace" message. The first version is usually a string of HTML pasted into an API call, and it looks fine in the developer's Gmail. Then a customer opens it in Outlook at work and the button is a blue rectangle with no text, or their phone is in dark mode and your black logo disappears on a black background.
This post compares the four ways I see teams build those templates: React Email, MJML, hand-written HTML, and the template editor inside your email provider. It is about how you build and render the email. If you are still choosing who delivers it, read "Resend vs SendGrid vs Postmark: transactional email for your AI-built app" first, and if you are deciding which events deserve an email at all, "SaaS email notifications: transactional vs product vs marketing" covers that.
## What is the difference between React Email and MJML?
React Email lets you write emails as React components that render to HTML, while MJML is its own markup language that compiles to HTML, and both exist to hide the table-based layouts email clients still require.
Email HTML is stuck in the past. Many clients strip style blocks, ignore flexbox and grid, and need inline styles and nested tables to lay anything out reliably. Writing that by hand is slow and fragile, so both tools give you higher-level building blocks.
With React Email you import components such as Html, Head, Body, Container, Section, Button and Text from the react-email package, pass props like the user's name and a reset URL, and call render to get an HTML string. Your templates are TypeScript files with typed props, they sit next to your app code, and you preview them in a local dev server.
With MJML you write tags such as mj-section, mj-column, mj-text and mj-button in a .mjml file, then run the MJML compiler (from Node, the CLI or a build step) to produce HTML. You fill in data with whatever templating you already use, such as Handlebars or simple string replacement. Because the output is just HTML, a Python or Go backend can send it as easily as a Node one.
## What are the options, and what does each cost?
All four approaches are free to use or included in your provider plan, so the real cost is developer time and how painful later changes become.
### React Email
- Best for: teams already writing React and TypeScript, especially a Next.js SaaS where the templates can live in the same repo.
- Cost range: free and MIT licensed. At the time of writing, the react-email package is on version 6.11.20 and requires Node 20.19 or newer. Setup for a handful of templates is usually a day or two of developer time.
- Pros: typed props catch a missing variable at build time; reusable components for headers, footers and buttons; a Tailwind component that inlines classes; a local preview server. React Email 6, announced by Resend in April 2026, merged the components into one react-email package and added an open-source visual editor, @react-email/editor, that you can embed in your own app.
- Cons: tied to the React ecosystem; the package reshuffle means older tutorials still import from @react-email/components, which npm now marks as no longer supported; rendering adds a small step on the server for every send.
### MJML
- Best for: teams with a non-JavaScript backend, agencies that hand templates between designers and developers, and anyone who wants markup that will outlive a framework change.
- Cost range: free and MIT licensed. At the time of writing, MJML is on version 5.4.1. Expect a similar day or two to build a starter set.
- Pros: years of production use and well-understood Outlook output; framework neutral; editor plugins and an online playground. MJML 5 replaced the old minifier with htmlnano and cssnano and shrank the browser bundle.
- Cons: you need a separate templating layer for data; MJML 5 dropped Node 16 and 18, ignores mj-include unless you set an includePath, and removed the mjml-migrate tool, so upgrading a very old project takes some care.
### Plain HTML templates
- Best for: one or two very simple emails, or a team that already owns a tested HTML base template.
- Cost range: free, but every new template is slow to write and test by hand.
- Pros: no build step and no dependencies; total control over every attribute.
- Cons: you rebuild tables, inline styles and Outlook fixes yourself; small edits break layouts in ways you only notice in one client.
### Provider template editor (Resend Templates or Postmark Templates)
- Best for: a founder or marketer who needs to change wording without asking a developer for a deploy.
- Cost range: included with the provider account; you pay for sending as usual.
- Pros: Resend Templates can be built in a no-code editor or from a React Email or HTML file, keep a version history, and are sent by Template ID with variables. Postmark Templates use double curly brace variables with if blocks and each loops, plus shared Layouts for headers and footers, and are sent through the email withTemplate endpoint.
- Cons: the template lives outside Git, so code review and rollback are weaker; Postmark notes it has no drag-and-drop editor; and moving to another provider means rebuilding every template.
## How do React Email and MJML handle Outlook and Gmail?
Both compile to table-based HTML with inline styles, so either one can produce emails that render well in Outlook and Gmail, as long as your design stays inside what those clients support.
Classic Outlook for Windows is the hard one, because it renders HTML with the Word engine. It ignores many CSS properties, handles background images poorly and needs conditional comments for fixed widths. MJML's components emit those Outlook-specific wrappers for you. React Email's components are also built around tables and inline styles, and its Button component handles padding in a way Outlook accepts.
Gmail has different quirks. It strips or rewrites parts of your head styles in some situations, it clips very long messages behind a "view entire message" link, and its apps apply their own dark mode. Keep the HTML light: avoid huge inline SVGs, embedded base64 images and dozens of nested wrappers.
What breaks in practice is rarely the framework. It is a designer's mockup with overlapping elements, custom web fonts with no fallback, buttons drawn as images, or a layout that assumes the reader's screen width. Test every template in at least classic Outlook, Outlook on the web, Gmail on the web, the Gmail app and Apple Mail before you ship it.
> Send each new template to a real Outlook account and a real Gmail account before launch. A five-minute check catches the missing button text that a browser preview never shows.
## How should you handle dark mode in email?
Design for clients that invert your colors on their own, because the CSS that lets you control dark mode only works in part of the market.
At the time of writing, Can I email estimates support for the prefers-color-scheme media query at about 42 percent of clients. It lists Apple Mail as supported, Outlook as partial, and Gmail as not supported, with Yahoo Mail and AOL rewriting the query so it has no effect. That means some readers see your custom dark styles, some see an automatic inversion, and some see the light version.
Practical rules that hold up across all three cases:
- Use a logo with a transparent background and a light outline or a version that reads on both light and dark.
- Avoid pure black text on pure white; slightly off-black and off-white invert more gracefully.
- Never put important text inside an image, since inverted backgrounds can make it unreadable.
- Give buttons a solid background color and text color rather than relying on a border alone.
- Add the color-scheme and supported-color-schemes meta tags, then add your prefers-color-scheme styles as an enhancement for the clients that honor them.
React Email and MJML both let you add those meta tags and a style block. Neither can force Gmail to use your dark palette.
## How do you send these templates through Resend or Postmark?
You render the template to an HTML string in your own code and pass that HTML to the provider, or you store the template with the provider and send its ID with variables.
With React Email and Resend, the Resend Node SDK accepts a React element directly and renders it for you, or you can call render yourself and pass the html field. With Postmark, call render, then send the result as HtmlBody, and render a plain text version too. With MJML, compile once at build time into HTML files with placeholders, then fill the placeholders at send time and pass the result to either provider.
If you use the provider's stored templates instead, your app sends only the template ID or alias and a JSON object of variables. Resend lets you create stored templates from a React Email file, which is a reasonable middle ground: developers own the layout in code and can publish new versions, while the variables stay simple.
Whichever path you choose, put the send call behind one function in your codebase, such as sendEmail(type, to, data). That single choke point is where you add logging, retries, a plain text fallback and the ability to switch providers later without touching every feature.
## Which one should your team pick?
Match the tool to who will edit the emails and what your backend runs, not to what is newest.
- A solo founder or small team on Next.js and TypeScript: React Email. The templates sit beside your app code, props are typed, and the Resend SDK accepts them directly.
- A team with a Python, Ruby, Go or PHP backend: MJML, compiled at build time or by a small Node step, because it does not care what language sends the email.
- An agency or designer handing off templates: MJML, since designers can learn the tags quickly and the files are not tied to a React codebase.
- A marketer or founder who edits wording often: stored provider templates, ideally created from React Email or MJML so the layout stays tested, with only copy and variables changed in the dashboard.
- One reset email and nothing else: plain HTML from a tested open-source base template is fine, but plan to move once you have five or more emails.
## A worked example
Here is an illustration with a made-up product. A two-person team runs a Next.js scheduling SaaS called "Rota" and sends five emails: verify email, password reset, workspace invite, receipt and trial ending. They use Resend for delivery.
They choose React Email. One Layout component holds the logo, a 600 pixel container, the footer with the company address, and the dark mode meta tags. Each email is a small component with typed props, for example an InviteEmail that takes inviterName, workspaceName and acceptUrl. A lib/email.ts file exposes sendEmail, which renders the component, generates a text version, sends through Resend and logs the message ID. Before launch, they send every template to Outlook, Gmail and Apple Mail test accounts with dark mode on and off. The whole job takes about two days. Six months later the founder wants to tweak the trial ending copy weekly, so that one email moves to a Resend stored template created from the same React Email file.
## What mistakes should you avoid, and when should you get help?
The common mistakes are skipping real-client testing, putting text in images, and scattering send calls across the codebase.
Others I see: forgetting the plain text part, which hurts deliverability and accessibility; hard-coding the production URL so staging emails link to live data; copying an old tutorial that imports from @react-email/components; and leaving MJML includes broken after an upgrade to version 5 because includePath was never set.
Get help when emails are tied to billing or security flows and you are not sure they render or arrive. Setting up a tested template system with a single send function is a small part of a SaaS build, and it fits inside the SaaS MVP package from $1,200 alongside auth, payments and the dashboard. If you only need one template fixed in an existing app, the Quick Fix from $60 covers a single bug.
## The bottom line
React Email vs MJML comes down to your stack and your editors. React Email is the natural choice for a React and TypeScript SaaS, MJML is the safer choice for mixed backends and design handoffs, plain HTML works only for a tiny email set, and provider template editors are best for copy that changes often. Whatever you choose, design for Outlook and automatic dark mode inversion, test in real inboxes, and route every send through one function so you can change tools or providers later.`,
  },
  {
    slug: 'saas-time-zones',
    title: 'Handling time zones in a SaaS app: UTC storage, IANA zones, DST, Temporal and libraries',
    description: 'Handling time zones in a SaaS app: store UTC in timestamptz, save the IANA zone, schedule across DST, Temporal status, date libraries, hydration bugs and testing.',
    date: d,
    keywords: ['handling time zones in a SaaS app', 'store dates in UTC timestamptz', 'IANA time zone', 'daylight saving time recurring events', 'Temporal API browser support'],
    service: 'saas-mvp-development',
    shortAnswer: "Store every moment in time as UTC in a Postgres timestamptz column, store each user's IANA time zone name (such as America/Los_Angeles) separately, and convert to local time only when you display it. For recurring events, store the local wall-clock time plus the zone and compute each occurrence, so a 9am meeting stays at 9am after daylight saving time changes.",
    takeaways: [
      'Use timestamptz for instants and keep the user\'s IANA zone name in its own column; never store a fixed offset like minus eight.',
      'Recurring events must be stored as local time plus zone, not as a UTC timestamp, or they drift by an hour at each daylight saving change.',
      'At the time of writing, Temporal ships in Chrome and Edge 144 and Firefox 139 and is on by default in Node.js 26, but Safari does not support it yet.',
      'Render dates in a fixed zone on the server or only on the client, or you will see hydration mismatches in Next.js.',
      'Write tests for the two daylight saving transition days in every zone you care about, including a time that does not exist and one that happens twice.',
    ],
    faqs: [
      { q: 'Should I store dates in UTC in my database?', a: 'Yes for instants such as created_at or a payment time, using Postgres timestamptz, but store a future recurring local time like "every Monday at 9am" as a local time plus an IANA zone.' },
      { q: 'What is an IANA time zone?', a: 'It is a named region from the IANA time zone database, such as America/New_York or Europe/Paris, which carries the full history of offsets and daylight saving rules for that place.' },
      { q: 'Can I use the Temporal API in production today?', a: 'At the time of writing, you can use it on the server in Node.js 26 and in Chrome, Edge and Firefox, but Safari does not support it, so browser code still needs a polyfill or a library.' },
      { q: 'Which date library should I use for time zones?', a: 'date-fns with @date-fns/tz suits teams that want small functions, Luxon suits heavy time zone and recurrence logic, and Day.js with its timezone plugin suits small apps already using it.' },
      { q: 'Why does my Next.js page show a different time after it loads?', a: 'The server rendered the date in its own zone, usually UTC, and the browser re-rendered it in the user\'s zone, so render with an explicit timeZone or format the date only on the client.' },
    ],
    sources: [
      { title: 'Temporal', publisher: 'Web Platform DX (web-features explorer)', url: 'https://web-platform-dx.github.io/web-features-explorer/features/temporal' },
      { title: 'Node.js 26.0.0 release', publisher: 'Node.js', url: 'https://nodejs.org/en/blog/release/v26.0.0' },
      { title: 'Cron Jobs', publisher: 'Vercel', url: 'https://vercel.com/docs/schedules/cron-jobs' },
      { title: 'Migrating from Cron Jobs to Schedules', publisher: 'Vercel', url: 'https://vercel.com/docs/schedules/migrate-from-cron-jobs' },
    ],
    body: `Time zone bugs are quiet. Nothing crashes. A reminder arrives an hour late the week after daylight saving time ends, a booking shows 2pm on the confirmation page and 10pm in the email, or a daily report runs at 4pm for a customer in Sydney who expected it at breakfast. By the time someone reports it, the wrong data is already in your database.
I have dealt with this directly in scheduling work, including FieldOps, which syncs jobs with Outlook Calendar, and the Astiglow booking flow. This post is the set of rules I follow for handling time zones in a SaaS app, from the database column type to the tests that catch daylight saving edge cases.
## How should you store dates and times in the database?
Store moments in time as UTC in a timestamptz column, and never as local time strings or numbers with a fixed offset.
In Postgres, timestamptz (timestamp with time zone) does not actually store a zone. It converts whatever you insert to UTC and stores that single instant, then converts back to the session's TimeZone setting when you read it. That is exactly what you want for created_at, paid_at, last_login_at and any event that already happened. Plain timestamp (without time zone) stores a wall-clock value with no meaning attached, so two servers with different settings can read it differently.
Rules I apply on every project:
- Every column that records "when did this happen" is timestamptz.
- The database session and the server process run in UTC, so logs and raw queries are consistent.
- The API sends ISO 8601 strings with a Z or an explicit offset, never "12/14/2026 3:00".
- Date-only values with no time, such as a birthday or an invoice due date, use the date type, not a timestamp at midnight, because midnight UTC is the previous day in Los Angeles.
If you use Prisma, its DateTime maps to timestamp(3) by default on Postgres, so add the db.Timestamptz attribute to the field. In Supabase, the default created_at column is already timestamptz.
## Why do you need to store the user's IANA time zone?
Because UTC tells you when something happened, but only the user's named zone tells you what their clock said and how to schedule anything for them in the future.
Store a column such as time_zone on the user, and often on the organization too, containing an IANA name like America/Los_Angeles, Europe/London or Asia/Tokyo. Do not store "PST" or "UTC minus 8". Abbreviations are ambiguous (CST means different things in different countries) and fixed offsets break twice a year, because Los Angeles is UTC minus 8 in winter and UTC minus 7 in summer. The IANA name carries the full rule set, including historical changes.
Detect the zone in the browser at sign-up with Intl.DateTimeFormat().resolvedOptions().timeZone, save it, and let users change it in settings. Field teams and travelers often want a fixed work zone instead of whatever their laptop says. For a B2B product, decide which zone wins for each feature: a shared team calendar usually shows each viewer their own zone, while a business's opening hours belong to the business location's zone.
## How do you schedule recurring events across daylight saving time?
Store the rule in local time plus an IANA zone, and compute each occurrence's UTC instant from that rule, rather than storing one UTC time and adding seven days.
Picture a weekly team meeting at 9am in Los Angeles. If you store it as 17:00 UTC and add a week each time, it shows at 9am until November, then suddenly at 8am, because the offset changed and your UTC value did not. The correct data model stores the local time (09:00), the zone (America/Los_Angeles), the recurrence rule (weekly on Monday, often an RRULE string from RFC 5545), and a start date. To list upcoming occurrences, generate local dates, combine each with 09:00 in that zone, and convert to UTC.
Two daylight saving edge cases need a decision:
- Spring forward: in the US, 2:30am does not exist on the transition day. Decide whether to shift forward to 3:30am (the common choice) or skip.
- Fall back: 1:30am happens twice. Decide whether the event runs on the first or the second one.
For one-off future bookings, such as a salon appointment next month, I store both the UTC instant and the local time plus zone. If a government changes its daylight saving rules before the appointment, you can recompute from the local time the customer actually chose.
FieldOps is a good example of why this matters: it syncs jobs with Outlook Calendar, and Microsoft Graph sends and expects times paired with a zone, so the app has to keep the zone alongside every job rather than a bare UTC value.
![The FieldOps sign-in page, listing Outlook Calendar sync, documents and contacts for field teams](/shots/fieldops-login.jpg)
## What is the status of the Temporal API?
Temporal is usable on the server and in most desktop browsers, but at the time of writing it is not yet safe to rely on in browser code without a fallback, because Safari does not support it.
Temporal is the new built-in JavaScript date and time API that replaces the old Date object with types such as Temporal.Instant, Temporal.ZonedDateTime and Temporal.PlainDate, and it understands IANA zones and daylight saving natively. According to the web-features explorer at the time of writing, it shipped in Firefox 139 (May 2025) and in Chrome 144 and Edge 144 (January 2026), while Safari on macOS and iOS does not support it, so its Baseline status is still limited availability. On the server, Node.js 26, released on May 5, 2026, enables Temporal by default.
In practice that means:
- Server code on Node.js 26 can use Temporal directly for scheduling logic, which is where the hard math lives anyway.
- Browser code either uses a polyfill (at the time of writing, temporal-polyfill is on version 1.0.9 and @js-temporal/polyfill on 0.5.1) or a date library, with feature detection so you drop the polyfill once Safari ships it.
- Formatting for display can stay on Intl.DateTimeFormat, which every current browser supports.
> If your serverless platform runs an older Node.js version, check its runtime setting before writing Temporal code on the server. A version bump is cheaper than a polyfill on every function.
## Which date library should you use: date-fns-tz, Luxon or Day.js?
Use Intl.DateTimeFormat for display, and pick one library only for the arithmetic and parsing it does not cover.
### date-fns with @date-fns/tz
At the time of writing, date-fns is on version 4.4.0, and version 4 added first-class zone support through the @date-fns/tz package (version 1.5.0) and its TZDate class. The older date-fns-tz package is still on 3.2.0 and still works, but new projects should use the official package. Best for teams that like small, tree-shakable functions.
### Luxon
At the time of writing, Luxon is on version 3.7.2. Its DateTime objects carry a zone, and setZone, plus and startOf handle daylight saving correctly. Best for apps with heavy scheduling logic, and its API is close to how Temporal thinks.
### Day.js
At the time of writing, Day.js is on version 1.11.23 and needs its utc and timezone plugins for zone work. Best for small apps that already use it; for complex recurrence I find it easier to reach for Luxon or Temporal.
Whatever you choose, use one library across the codebase. Mixing three ways of parsing dates is how off-by-one-hour bugs hide.
## Why do server-rendered dates not match the browser?
Because the server formats the date in its own time zone, usually UTC, and the browser formats the same instant in the user's zone, so React sees different text and reports a hydration mismatch.
In a Next.js App Router page, a Server Component that calls toLocaleString() runs on a server set to UTC. The HTML says "5:00 PM". If a Client Component renders the same date, the browser in Los Angeles produces "9:00 AM" and React warns that the text did not match. Fixes, from best to simplest:
- Pass an explicit timeZone to Intl.DateTimeFormat using the user's saved zone, so server and client produce the same string.
- Format on the client only, inside a component that renders a placeholder on the server and the formatted date after mount.
- For relative times like "3 minutes ago", render on the client and refresh on an interval.
Also set the locale explicitly. A server whose default locale is en-US and a browser set to en-GB will disagree on day and month order even when the zone matches.
## How should cron jobs and scheduled emails handle time zones?
Run your scheduler in UTC on a short interval, and decide inside the job which users are due based on their own zones.
On Vercel, classic Cron Jobs always run in UTC, according to Vercel's docs at the time of writing. Vercel now calls Cron Jobs a legacy feature that will move to Schedules, which can set a time zone per schedule and default to UTC. A per-schedule zone helps for an internal job, but it still does not help with "send each customer their digest at 8am their time", because your customers live in many zones.
The pattern that works: run a job every 15 minutes or every hour, query users whose local time has just passed 8am and whose last_digest_sent_at is older than today in their zone, send, and record the send. That covers daylight saving, new zones and users who change their setting, and the timestamp check makes the job safe to run twice. "Cron jobs and background jobs in Next.js on Vercel" covers securing the endpoint and choosing a queue.
## How do you test daylight saving edge cases?
Freeze the clock and the zone in your tests, and write cases for the specific transition days rather than hoping a random date catches them.
For each zone you support, add tests for the spring forward day, the fall back day, a time that does not exist, a time that happens twice, a recurring event that spans a transition, and a user in a zone with no daylight saving such as Asia/Tokyo. Run the test suite with the TZ environment variable set to something other than UTC, for example TZ=America/Los_Angeles, so code that accidentally relies on the server zone fails in CI instead of in production. Vitest and Jest both support fake timers for freezing now.
A worked example, as an illustration: a made-up yoga studio app lets members book classes. The 6pm Tuesday class is stored as 18:00 America/Los_Angeles with a weekly rule. A member in Phoenix (which does not observe daylight saving) books it. The confirmation email shows 6pm Pacific and 6pm or 7pm in Phoenix depending on the season, and the reminder job, running every 15 minutes in UTC, sends two hours before the UTC instant computed for that exact date.
![The first step of the Astiglow booking flow, where clients choose a service with prices](/shots/astiglow-book.jpg)
## The bottom line
Handling time zones in a SaaS app comes down to a few rules applied everywhere: instants in UTC timestamptz, each user's IANA zone stored separately, recurring events stored as local time plus zone, display formatted with an explicit zone, schedulers in UTC that decide per user, and tests pinned to daylight saving transition days. Temporal makes the math cleaner on the server today and will help in browsers once Safari supports it. If your app already has drifting reminders or mismatched times, a focused fix is usually a Quick Fix from $60 or Fix Plus Features from $200; building scheduling into a new product fits the SaaS MVP package from $1,200.`,
  },
  {
    slug: 'saas-referral-program',
    title: 'SaaS referral program: build it yourself or use Rewardful, FirstPromoter or Tolt',
    description: 'How to run a SaaS referral program where customers refer customers: build vs Rewardful, FirstPromoter or Tolt, Stripe codes, attribution windows, fraud and payouts.',
    date: d,
    keywords: ['SaaS referral program', 'customer referral program for SaaS', 'Rewardful vs FirstPromoter vs Tolt', 'Stripe promotion codes referral', 'referral fraud self-referral'],
    service: 'saas-mvp-development',
    shortAnswer: 'A SaaS referral program gives an existing customer a unique link or code, rewards them (usually with account credit or a discount) when a referred person becomes a paying customer, and often gives the new customer a discount too. For an MVP, a simple in-house version built on Stripe promotion codes and account credit is often enough; tools such as Rewardful, FirstPromoter or Tolt make sense once you want cash payouts, dashboards or outside partners.',
    takeaways: [
      'Reward on the first successful paid invoice, not on sign-up, and hold rewards until the refund window closes.',
      'At the time of writing, Rewardful starts at $49 a month, Tolt at $99 a month plus a 2% payout fee, and FirstPromoter lists pricing from $49 a month.',
      'Account credit rewards avoid most payout and tax paperwork, which is why they suit early SaaS referral programs.',
      'Stripe promotion codes can be limited to first-time customers, a minimum spend and a maximum number of redemptions.',
      'Block self-referral by checking the payment fingerprint, email domain and billing details, not just the email address.',
    ],
    faqs: [
      { q: 'What is the difference between a referral program and an affiliate program?', a: 'A referral program rewards existing customers for bringing other customers, usually with credit or a discount, while an affiliate program pays outside partners or creators a commission, usually in cash.' },
      { q: 'What reward works best for a SaaS referral program?', a: 'Account credit or a free month for the referrer plus a first-month discount for the new customer is a common starting point, because it costs you nothing until someone pays.' },
      { q: 'How long should a referral attribution window be?', a: 'Thirty to ninety days from the click is a common range, long enough to cover a free trial and a purchase decision without rewarding sign-ups that had nothing to do with the link.' },
      { q: 'Do I have to send tax forms to people I reward?', a: 'It depends on your country, the reward type and the amounts, so cash rewards in the US can involve 1099 reporting; this is general information, not tax advice, and you should ask an accountant.' },
      { q: 'Can Thomas Osayi build a referral program into my SaaS?', a: 'Yes, a credit-based referral flow on top of Stripe fits a Fix Plus Features project from $200 for an existing app, or the SaaS MVP package from $1,200 for a new build.' },
    ],
    sources: [
      { title: 'Rewardful pricing', publisher: 'Rewardful', url: 'https://rewardful.com/pricing' },
      { title: 'Tolt pricing', publisher: 'Tolt', url: 'https://tolt.com/pricing' },
      { title: 'FirstPromoter vs PartnerStack', publisher: 'FirstPromoter', url: 'https://new.firstpromoter.com/comparison/partnerstack' },
      { title: 'Coupons and promotion codes', publisher: 'Stripe', url: 'https://docs.stripe.com/billing/subscriptions/coupons' },
    ],
    body: `Your happiest customers already talk about your product. A referral program gives them a reason to send a link, gives the person they tell a reason to try it, and gives you a way to see which customers bring in others. Done well, it is one of the cheapest acquisition channels a small SaaS has. Done badly, it becomes a coupon leak that pays people for referring themselves.
This post is about customer-refers-customer programs inside a SaaS. It is different from "How to build a creator affiliate tracking system: codes, links and ad attribution", which covers a brand paying outside creators a commission on sales they drive. Referral programs reward people who are already your customers, usually with credit, and the rules for attribution, fraud and payouts are simpler but still easy to get wrong.
## What is a SaaS referral program, and how is it different from affiliates?
A SaaS referral program rewards existing customers when someone they invite becomes a paying customer, while an affiliate program pays outside partners a commission, usually in cash and often for every payment.
The differences drive how you build it:
- Who refers: referral programs use signed-in customers, so you already know who they are. Affiliates are outsiders who need their own sign-up, terms and payout details.
- Reward type: referrals usually earn account credit, a free month or a discount. Affiliates usually earn a cash percentage.
- Duration: a referral reward is often one-time. Affiliate commissions often recur for months.
- Volume per person: a customer might refer two or three friends. A creator or partner might drive hundreds of sales, which is why affiliate tracking needs ad attribution and payout tooling.
Many tools sell to both use cases, which confuses the decision. Rewardful, FirstPromoter and Tolt are built mostly around affiliates and partners, but each can run a customer referral campaign too.
## How should a SaaS referral program work?
Give each customer a unique link and code, attach the referral to the new account at sign-up, and grant rewards only after the new customer's first successful payment clears your refund window.
The flow I build:
- The customer opens a "Refer a friend" page in their dashboard and sees a link such as yourapp.com/r/maria7 and a matching code.
- The link sets a first-party cookie with the referral code, and the sign-up form also accepts the code typed in, because many people sign up on another device.
- At sign-up, the new account stores referred_by and referred_at. That pair is your source of truth, not the cookie.
- The new customer gets their incentive at checkout, usually a Stripe promotion code limited to first-time customers.
- When Stripe sends invoice.paid for the new customer's first paid invoice, your webhook creates a pending reward for the referrer.
- After your refund window (often 14 or 30 days), a scheduled job confirms the reward and applies it.
Two-sided rewards, where both people get something, are a common pattern because the new customer has a reason to use the link instead of searching for a coupon.
## Should you build it or use a tool?
Build a simple version if rewards are account credit and you have fewer than a few hundred referrers; use a tool when you want cash payouts, outside partners, tax forms or a full dashboard without writing it.
### Build it yourself on Stripe
- Best for: early SaaS with credit or free-month rewards and a developer on hand.
- Cost range: no monthly fee. A credit-based flow with links, codes, webhook logic and a referrals page is usually a few days of work, in line with a Fix Plus Features project from $200 for an existing app.
- Pros: full control of rules and fraud checks; no per-revenue pricing; the referral data lives in your database next to everything else.
- Cons: you own edge cases such as refunds, plan changes and abuse; cash payouts and tax forms are a lot more work.
### Rewardful
- Best for: Stripe-based SaaS that want a quick, mature setup.
- Cost range: at the time of writing, Starter is $49 a month for up to $7,500 a month in affiliate-attributed revenue, Growth is $99 a month up to $15,000, and Enterprise starts at $149 a month, all with a 0% transaction fee and a 14-day trial.
- Pros: two-way Stripe sync; double-sided incentives and self-referral fraud detection on all plans.
- Cons: pricing steps up with referred revenue; one campaign on Starter.
### FirstPromoter
- Best for: SaaS teams that want referral and affiliate programs with more customization.
- Cost range: at the time of writing, FirstPromoter's own comparison page lists pricing starting at $49 a month. I could not confirm the higher tiers on a pricing page, so check them directly.
- Pros: built for SaaS billing systems, including Stripe.
- Cons: you need to confirm limits and fees for your volume before committing.
### Tolt
- Best for: teams that want built-in payouts and paperwork.
- Cost range: at the time of writing, Growth is $99 a month up to $20,000 a month in partner revenue, Pro is $199 a month up to $50,000, and Enterprise is custom, each with a 2% fee on amounts paid out and a 14-day trial with no card required.
- Pros: PayPal, Wise and bank payouts; 1099 filing included on Growth; Radar fraud protection on Pro; double-sided rewards.
- Cons: the payout fee adds up for cash programs; fraud protection sits on the higher plan.
## How do Stripe coupons and promotion codes fit in?
Use a coupon for the discount logic and a promotion code for the string the new customer types, then reward the referrer with account credit.
In Stripe, a coupon defines the discount, such as 20% off for the first three months (duration repeating with duration_in_months set to 3) or a single month off (duration once). A promotion code wraps a coupon in a customer-facing code. According to Stripe's docs at the time of writing, promotion codes can be restricted to a specific customer, to first-time purchases only and to a minimum spend, and the coupon's max_redemptions caps total uses across all customers.
For the new customer, generate one promotion code per referrer (MARIA7) pointing at a shared "referred friend" coupon, with the first-time restriction on. For the referrer, add a negative customer balance transaction equal to one month's price, which Stripe applies to their next invoice automatically. That avoids issuing cash and keeps all reward accounting inside Stripe.
> Put the referral code in the promotion code's metadata as well as in your database. When a support ticket asks "why did I not get my reward?", you can trace it from Stripe in seconds.
## How long should the attribution window be, and who gets credit?
Use a fixed window, often 30 to 90 days from the click or code entry, and give credit to the first valid referral attached to the account.
The window needs to cover your free trial plus a reasonable decision time. A 14-day trial with a 60-day window gives people room to come back later. Decide the rules before launch and put them on the referral page:
- First touch or last touch: with customers, first touch is simpler and avoids people fighting over credit.
- A typed code beats a cookie, because it is an explicit choice by the new customer.
- Existing customers cannot be referred. A person who already had an account, even a cancelled one, is not new.
- Rewards attach to an account, not a person, so a team that signs up once earns one reward.
## How do you stop fraud and self-referral?
Check whether the referrer and the new account share a payment method, email domain or billing details, and hold rewards until the first payment can no longer be refunded.
Self-referral is the main abuse: someone creates a second account with a new email, uses their own link and collects both rewards. Checks that catch most of it:
- Compare the card fingerprint Stripe returns on the payment method. The same fingerprint on both accounts means the same card.
- Flag matching billing names, addresses or company domains for review instead of auto-approving.
- Limit rewards per referrer per month, and require the new account to stay paid through the refund window.
- Watch for bursts of sign-ups from one referral link that never become active users.
Tools such as Rewardful include self-referral detection on all plans, and Tolt's Radar fraud protection is on its Pro plan. If you build it yourself, a pending rewards table that an admin can approve or reject is worth the extra hour.
## When should rewards be paid, and what about taxes?
Pay or apply rewards after the referred customer's refund window closes, and prefer account credit early on because cash payouts bring tax and payout paperwork.
Credit is simple: you apply it as a Stripe balance and it disappears into the next invoice. Cash is harder. You need payout details, a payout schedule, handling for failed payouts and possibly tax forms. In the US, paying people cash for referrals can trigger information reporting such as a 1099 depending on the amounts and who is paid. This is general information, not tax or legal advice, so check with an accountant before you offer cash. Tolt includes 1099 filing on its Growth plan, which is one reason a cash program might lean toward a tool.
A worked example, as an illustration: a made-up invoicing SaaS charges $29 a month. Each customer gets a referral link. New customers get 50% off their first month through a first-time-only promotion code. Referrers get one free month as a $29 credit, applied 30 days after the friend's first paid invoice, with a limit of five rewards per month. The founder builds it in-house over a few days, and plans to move to a tool only if partners start asking for cash commissions.
## The bottom line
A SaaS referral program works best when it is simple: a link and code per customer, a discount for the new customer, credit for the referrer after the first paid invoice clears, a clear attribution window and basic self-referral checks. Build it on Stripe promotion codes and customer balance credit while rewards are credit only, and move to Rewardful, FirstPromoter or Tolt when you want cash payouts, partners or tax handling. If what you really need is paying creators commission on sales they drive, that is an affiliate system, and the creator affiliate tracking post is the better guide.`,
  },
  {
    slug: 'stripe-multi-currency-pricing',
    title: 'Stripe multi-currency pricing: currency_options, Adaptive Pricing, fees and which currencies to add',
    description: 'Stripe multi-currency pricing for SaaS: manual currency_options Prices vs Adaptive Pricing, presentment vs settlement currency, conversion fees, tax and MVP choices.',
    date: d,
    keywords: ['Stripe multi-currency pricing', 'Stripe currency_options', 'Stripe Adaptive Pricing', 'presentment vs settlement currency', 'Stripe currency conversion fee'],
    service: 'saas-mvp-development',
    shortAnswer: 'Stripe gives you two ways to charge in local currencies: manual multi-currency Prices, where you set an exact amount per currency in currency_options, and Adaptive Pricing, where Stripe converts your price automatically and the customer pays the conversion fee. For most SaaS MVPs, start in one currency, turn on Adaptive Pricing in Checkout, and add manual prices only for the one or two markets where you want clean, fixed local numbers.',
    takeaways: [
      'Presentment currency is what the customer is charged in; settlement currency is what lands in your bank account.',
      'At the time of writing, Stripe charges US businesses an extra 1% when currency conversion is required, on top of the card fee and any 1.5% international card fee.',
      'With Adaptive Pricing, Stripe says customers pay a 2 to 4% conversion fee built into the exchange rate and you pay no extra Stripe fee for it.',
      'Manual currency prices override Adaptive Pricing for those currencies, and with Stripe Tax each currency needs a tax_behavior.',
      'An MVP rarely needs more than one currency at launch; add currencies when real customers in a market ask for them.',
    ],
    faqs: [
      { q: 'What is the difference between presentment and settlement currency in Stripe?', a: 'The presentment currency is the currency the customer is charged in, and the settlement currency is the currency Stripe pays out to your bank, with a conversion in between when they differ.' },
      { q: 'Does Adaptive Pricing work with Stripe subscriptions?', a: "At the time of writing, Stripe's docs say Adaptive Pricing supports new cross-border subscriptions in Checkout, Payment Links and Elements with Checkout Sessions, using cards, Link, Apple Pay and Google Pay." },
      { q: 'Can I set my own price in euros instead of a converted one?', a: 'Yes, add a euro amount to the Price in currency_options, and Checkout will show that exact price to customers in euro countries instead of a converted amount.' },
      { q: 'How do I test local currencies in Stripe Checkout?', a: 'Use a customer email with a location suffix such as test+location_FR@example.com, and Checkout shows the currency a customer in that country would see.' },
      { q: 'Can Thomas Osayi set up multi-currency billing for my SaaS?', a: 'Yes, Stripe billing with Checkout and multi-currency prices is part of the SaaS MVP package from $1,200, which includes auth, dashboard, database and payments.' },
    ],
    sources: [
      { title: 'Payments pricing (United States)', publisher: 'Stripe', url: 'https://stripe.com/us/payments/pricing' },
      { title: 'Adaptive Pricing', publisher: 'Stripe Support', url: 'https://support.stripe.com/questions/adaptive-pricing' },
      { title: 'Adaptive Pricing', publisher: 'Stripe Docs', url: 'https://docs.stripe.com/payments/checkout/adaptive-pricing' },
      { title: 'Manual currency prices', publisher: 'Stripe Docs', url: 'https://docs.stripe.com/payments/checkout/multi-currency-prices' },
      { title: 'Supported currencies', publisher: 'Stripe Docs', url: 'https://docs.stripe.com/payouts/conversions' },
    ],
    body: `The first international customer usually shows up before you planned for one. A designer in Berlin finds your SaaS, loves it, and then sees a price in US dollars and wonders what their bank will add on top. You do not need to rebuild your billing for that customer, but you do need to understand what Stripe already offers, what it costs, and which choices are hard to undo.
This post covers Stripe multi-currency pricing for a SaaS: the two ways to charge in local currencies, presentment versus settlement, the fees verified on Stripe's own pages at the time of writing, how tax-inclusive pricing interacts with currencies, and how I choose currencies for an MVP. It does not cover sales tax rules themselves; "Stripe Tax for SaaS: when you must collect sales tax, what it costs, and what it will not do" handles that.
## What are presentment and settlement currencies?
The presentment currency is the currency your customer is charged in, and the settlement currency is the currency Stripe pays out to your bank account.
Stripe's currency docs describe three currencies in every payment: the currency of the customer's card or bank, the currency of the charge (presentment), and the currency of your bank account (settlement). If the charge currency differs from the customer's card currency, their bank may add a foreign transaction fee. If the charge currency differs from your settlement currency, Stripe converts the money before paying you, and that conversion has a fee.
Stripe also uses the term integration currency for the currency you set on a Price or PaymentIntent. That is the currency you see in the Dashboard and the one Stripe Tax uses in its reports. At the time of writing, Stripe says you can charge customers in over 135 currencies.
A US business with a USD bank account that charges a German customer 49 EUR is presenting in EUR and settling in USD. The same business charging that customer 49 USD presents and settles in USD, and the customer's bank handles any conversion on its side.
## What does Stripe charge for currency conversion?
At the time of writing, Stripe's US pricing page lists 2.9% plus 30 cents for domestic cards, an extra 1.5% for international cards, and an extra 1% when currency conversion is required.
Those fees stack. A card issued outside the US, charged in EUR and settled in USD, can carry the standard fee, the international card fee and the conversion fee. A card issued outside the US but charged in USD avoids your conversion fee, though the customer's bank may charge them instead. Stripe also enforces minimum charge amounts by currency, for example 0.50 USD, 0.50 EUR, 0.30 GBP and 50 JPY at the time of writing, which matters if you sell very cheap add-ons.
If you are outside the US, your fees differ, so read the pricing page for your own Stripe account country. And if you want to compare whole billing setups, including merchant of record options that take on tax and currency for you, "Stripe vs Paddle vs Lemon Squeezy for SaaS billing" covers that trade.
## How do manual multi-currency Prices work?
You add an exact amount for each extra currency to a single Price using currency_options, and Checkout shows the customer the amount for their currency.
In the Dashboard, open a product, add a price in your default currency, then use "Add a price by currency" to add EUR, GBP and so on. Through the API you create the Price with currency set to usd and a unit_amount, plus currency_options entries such as eur with its own unit_amount. You still pass one Price ID to Checkout, and Checkout picks the currency based on where the customer is.
Stripe's docs list conditions for that automatic localization at the time of writing:
- Every price, shipping rate and discount in the session needs the currency in its currency_options.
- If you use Stripe Tax, each of those currencies needs a tax_behavior.
- You must not set a currency on the Checkout Session yourself, which forces one currency for everyone.
- Localization is not available with manual tax rates or with certain Connect fee parameters.
If any condition fails, the session falls back to your default currency. Every price must also share the same default currency. This is the most common reason I see a team add euro prices and still have Europeans see dollars: a coupon or second line item without the matching currency option.
## What is Stripe Adaptive Pricing?
Adaptive Pricing is a Stripe feature that converts your price into the customer's local currency automatically, with the customer paying the conversion fee inside the exchange rate.
According to Stripe's docs and support pages at the time of writing, Adaptive Pricing works in Checkout, Payment Links, hosted invoices and Elements with Checkout Sessions, in more than 150 countries. Stripe chooses the presentment currency, calculates the local price with an exchange rate it guarantees for 24 hours, and settles in your currency at the amount you set. Customers see a rate that includes a 2 to 4% conversion fee that Stripe sets, and you pay no extra Stripe fee for it. The customer can still choose to pay in your original currency. Refunds go back at the original rate at no cost to you.
Limitations worth knowing at the time of writing:
- It is always on for Payment Links and can be turned off for Checkout in the Dashboard's Adaptive Pricing settings.
- It is not available for Elements with the Payment Intents API.
- For cross-border subscriptions, it supports cards, Link, Apple Pay and Google Pay only.
- Manual currency prices override it for those currencies.
## Should you use manual prices or Adaptive Pricing?
Use Adaptive Pricing for broad coverage with no maintenance, and use manual prices only where you want a fixed, round local price and accept the exchange rate risk.
### Adaptive Pricing
- Best for: SaaS MVPs and small teams selling globally with one pricing page.
- Cost: no extra Stripe fee to you; customers pay the 2 to 4% inside the rate.
- Pros: covers many currencies with one setting; no exchange rate risk; local payment methods appear where supported.
- Cons: prices look converted (49 USD becomes something like 45.37 EUR); less control; not every integration supports it.
### Manual currency_options prices
- Best for: one or two important markets where you want 49 EUR or 39 GBP exactly.
- Cost: your normal fees, including the 1% conversion fee at settlement for US accounts at the time of writing.
- Pros: clean local prices you control; consistent with a localized pricing page.
- Cons: you carry exchange rate risk; every coupon and line item needs matching currencies; price changes mean updating every currency.
A blended setup works well: manual EUR and GBP prices for Europe and the UK, and Adaptive Pricing for everyone else.
## How does tax-inclusive pricing work across currencies?
Set tax_behavior on each Price, and for every currency in currency_options, to inclusive or exclusive, so Stripe Tax knows whether your number already contains tax.
Customers in the EU and UK are used to prices that include VAT, while US customers expect tax added at checkout. A common pattern is exclusive pricing in USD and inclusive pricing in EUR and GBP, so the European price on your page is the price they pay. With inclusive pricing, your net revenue changes by country as the VAT rate changes, so a 49 EUR price brings in less in a high-VAT country than a low-VAT one. Decide that before you publish prices, because changing tax behavior later means new Prices and migrating subscribers. Whether you must register and collect in a given country is a separate question; this is general information, not tax advice.
> Before launch, run Checkout with emails like test+location_FR@example.com and test+location_GB@example.com. Stripe uses that suffix to show you exactly what a customer in that country sees.
## How should you choose currencies for an MVP?
Launch in the one currency your bank settles in, turn on Adaptive Pricing for international visitors, and add a manual currency only when a market brings real revenue.
My own SaaS, SQWAD, prices its plans in US dollars, because its customers are Shopify brands that mostly pay in USD. That is the right call for most MVPs: one set of numbers on the pricing page, one set of Prices in Stripe, and fewer support questions.
![SQWAD pricing tiers: Starter $99 a month, Pro $399 a month and Scale $999 a month plus 1%, with the first month free](/shots/sqwad-home-s4.jpg)
A worked example, as an illustration: a made-up project management SaaS charges 29 USD a month. After launch, 20% of trials come from Europe and the UK. The founder turns on Adaptive Pricing for everyone, then adds manual prices of 27 EUR and 24 GBP, tax inclusive, to the same Price objects, adds matching currency options to the launch coupon, and tests with location emails. Payouts still settle in USD. Pricing pages show the euro and pound prices to visitors from those regions, using the visitor's country from the request headers.
## What changes in your code and webhooks?
Your app must stop assuming every amount is in dollars, and must read the currency from each Stripe object instead of hard-coding it.
The mistakes I look for when reviewing a multi-currency setup:
- Revenue dashboards that add up amount fields from invoices in different currencies as if they were all USD. Store the currency next to every amount and convert for reporting, or report per currency.
- Plan limits or entitlements keyed on a price amount instead of a Price or product ID. A 27 EUR subscriber should get the same features as a 29 USD one.
- Formatting amounts by dividing by 100 everywhere. Zero-decimal currencies such as JPY are not in cents, so use the currency code with Intl.NumberFormat and Stripe's minor unit rules.
- Ignoring presentment details. With Adaptive Pricing, Stripe's docs say subscription events include a presentment_details hash with the presentment amount and currency, which is what the customer actually saw.
- Testing only in your own currency. Run at least one full subscription, upgrade and refund in each currency you offer before you announce it.
## The bottom line
Stripe multi-currency pricing gives you two tools: manual currency_options for exact local prices you control, and Adaptive Pricing for automatic conversion where the customer pays the conversion fee. Know the difference between presentment and settlement, check Stripe's current fees for your account country, set tax_behavior per currency if you use Stripe Tax, and test with location emails. For an MVP, start with one currency, add Adaptive Pricing, and add manual prices only where a market proves it deserves them. If your setup already shows the wrong currency at checkout, it is usually a missing currency option on a coupon or line item, which is a Quick Fix from $60.`,
  },
  {
    slug: 'saas-changelog-and-release-notes',
    title: 'SaaS changelog and release notes: what to include, where to publish, tools and SEO',
    description: 'How to run a SaaS changelog: what to include, in-app vs public page vs email, Beamer, Canny, LaunchNotes or a simple MDX page, writing release notes and changelog SEO.',
    date: d,
    keywords: ['SaaS changelog', 'release notes for SaaS', 'changelog page SEO', 'Beamer vs Canny changelog', 'MDX changelog Next.js'],
    service: 'saas-mvp-development',
    shortAnswer: 'A SaaS changelog is a dated, public list of what changed in your product, written for customers rather than developers. Most small SaaS teams do well with a simple changelog page in their own app or site, a small in-app "what\'s new" badge for big changes and an occasional email roundup, and only need a tool such as Beamer, Canny or LaunchNotes once several people publish updates or they want widgets and segmentation built for them.',
    takeaways: [
      'A changelog shows prospects and customers that the product is alive and that their feedback turns into changes.',
      'Each entry needs a date, a plain title, what changed, who it affects and how to use it, with a screenshot when it is visual.',
      'Use in-app announcements for changes that affect current users, a public page for history and SEO, and email for monthly roundups.',
      'At the time of writing, Beamer has a free plan for up to 1,000 monthly active users, Canny includes a changelog on every plan, and LaunchNotes Growth costs $799 a month billed annually.',
      'Give each meaningful entry its own URL and a descriptive title so the changelog can rank for feature searches.',
    ],
    faqs: [
      { q: 'What is the difference between a changelog and release notes?', a: 'A changelog is the ongoing list of all changes over time, while release notes describe one release in more detail, and many SaaS teams publish release notes as entries in their changelog.' },
      { q: 'How often should a SaaS update its changelog?', a: 'Whenever a change matters to customers, which for a small team often means batching fixes into a weekly or biweekly entry and giving large features their own entry.' },
      { q: 'Should I include bug fixes in the changelog?', a: 'Yes, summarize fixes customers would notice, such as "exports no longer time out on large accounts," but skip internal refactors and dependency updates.' },
      { q: 'Is a changelog page good for SEO?', a: 'It can be, if each important entry has its own crawlable URL, a descriptive title and real explanation, rather than one long page of one-line bullets.' },
      { q: 'Can Thomas Osayi add a changelog to my SaaS?', a: 'Yes, a simple MDX changelog page with an in-app "what is new" badge fits a Fix Plus Features project from $200, which covers up to three fixes plus one small feature.' },
    ],
    sources: [
      { title: 'Beamer pricing', publisher: 'Beamer', url: 'https://www.getbeamer.com/pricing' },
      { title: "Canny's billing plans", publisher: 'Canny Help Center', url: 'https://help.canny.io/en/articles/9131812-canny-s-billing-plans' },
      { title: 'LaunchNotes pricing', publisher: 'LaunchNotes', url: 'https://www.launchnotes.com/pricing' },
      { title: 'How to use markdown and MDX in Next.js', publisher: 'Next.js', url: 'https://nextjs.org/docs/app/guides/mdx' },
    ],
    body: `Small SaaS teams ship more than their customers notice. A founder spends a week on faster exports, a new filter and three bug fixes, and the only people who know are the two customers who asked. Everyone else assumes nothing changed, and some of them quietly decide the product is stalled. A changelog fixes that cheaply.
This post covers what a SaaS changelog is for, what each entry should contain, where to publish it (in the app, on a public page, by email), the tools worth knowing with prices verified at the time of writing, how to write release notes people actually read, and how to make the page useful for search.
## Why does a SaaS need a changelog?
Because it shows customers and prospects that the product is improving, closes the loop on feedback, and cuts support questions about what changed.
Three groups read it. Current customers use it to find features they asked for and to understand why a screen looks different. Prospects open it during evaluation to check whether the product is maintained; a page with entries from last week reads very differently from one that stopped a year ago. Your own team uses it as a record, which helps support answer "when did that change?" and helps sales mention recent work.
A changelog also gives you a reason to reply to old feedback. When a customer's request ships, you can send them the entry link. That small step does more for retention than most email campaigns, and it pairs well with the in-app patterns in "In-app notifications for SaaS: notification center design, data model, realtime and read state."
It does not need to be elaborate. A dated list of honest, specific entries beats a polished page that is updated twice a year.
## What should each changelog entry include?
Each entry needs a date, a plain title, a short explanation of what changed and why it matters, who it affects, and how to use it.
A template I use:
- Date, written in full, such as December 14, 2026.
- A label: New, Improved or Fixed.
- A title that names the benefit, such as "Export reports to CSV" rather than "v2.4.1".
- Two to four sentences on what changed, written for the customer.
- Who gets it: all plans, a specific plan, admins only, or a gradual rollout.
- How to find it: the menu path or a link to the setting.
- A screenshot or short clip when the change is visual.
Leave out internal details: dependency upgrades, refactors, ticket numbers and the names of internal services. If a change removes or breaks something customers rely on, say so plainly at the top of the entry with a date and what to do. Hiding breaking changes in a list of improvements is how a changelog loses trust.
Version numbers matter for APIs and developer tools. For most business SaaS, dates are clearer than version numbers.
## Where should you publish: in-app, a public page or email?
Use all three for different jobs: in-app announcements for changes current users must notice, a public page as the permanent record, and email for a periodic roundup.
### In-app announcements
A small badge or "What is new" panel in the app, or a one-time banner for big changes, reaches people at the moment they can try the feature. Keep it to changes that affect what users see. Track a last_seen_changelog_at value per user so the badge clears once they open it.
### Public changelog page
A page at yourapp.com/changelog or changelog.yourapp.com, readable without signing in, is the history prospects and search engines see. It is also what you link from support replies and social posts.
### Email
A monthly or release-based email to users who opted in summarizes the best entries. It reaches people who have not logged in recently, which makes it useful for re-engagement. Keep it optional and link each item back to the public page.
> Write the public entry first, then reuse it for the in-app panel and the email. One source of truth means you never announce a feature in-app that the changelog page does not mention.
## Should you use Beamer, Canny, LaunchNotes or a simple MDX page?
Start with a simple page you own unless you need widgets, segmentation and multiple editors out of the box; then pick the tool that matches the rest of your workflow.
### A simple MDX page
- Best for: small teams already on Next.js or a similar framework.
- Cost range: no subscription; a list page, entry pages, an RSS feed and an in-app badge take a developer a day or two.
- Pros: entries live in Git next to the code; full design control; clean URLs on your own domain for SEO. The Next.js MDX guide shows how @next/mdx renders .mdx files, including in Server Components.
- Cons: non-developers need Git access or a CMS; you build the in-app widget yourself.
### Beamer
- Best for: teams that want an in-app widget, push and segmentation without building them.
- Cost range: at the time of writing, Beamer has a Free plan for up to 1,000 monthly active users (one teammate, Beamer watermark, no API access), Starter at $59 a month or $49 billed annually for 5,000 users, Pro at $119 or $99 annually for 10,000, and Scale at $299 or $249 annually for 50,000.
- Pros: purpose-built changelog widget and page; analytics.
- Cons: priced by monthly active users, so cost grows with your user base.
### Canny
- Best for: teams that already collect feature requests and want the changelog tied to them.
- Cost range: at the time of writing, Canny says every plan includes a public roadmap and a changelog. Free covers 25 tracked users without changelog emails; Pro starts at $99 a month, or $79 billed annually, for 100 tracked users.
- Pros: links shipped entries to the requests that asked for them, which closes the feedback loop.
- Cons: the free plan does not send changelog emails, and price grows with tracked users.
### LaunchNotes
- Best for: larger product teams with formal release communication.
- Cost range: at the time of writing, there is no free plan; Growth is $799 a month billed annually or $999 billed monthly, and Premium is custom.
- Pros: announcements, roadmap, feedback, in-app widget and email in one product.
- Cons: far more than a small SaaS needs at that price.
## How do you write release notes people actually read?
Lead with the benefit in plain words, keep each entry short, and show the change rather than describe it.
Customers skim. The title carries most of the weight, so name what they can now do: "Schedule reports to send every Monday" works; "Reporting improvements" does not. Then give the details in short sentences. Mention the customer who requested it only with their permission. Use the words your customers use in support tickets, not internal feature names.
A before and after helps:
- Weak: "Improved performance of the reports module."
- Better: "Reports with more than 10,000 rows now load in a few seconds instead of timing out. Nothing to change on your side."
Group small fixes into one weekly entry with a short bulleted list. Give a big feature its own entry with a screenshot and a two-line how-to. For a change that alters billing, permissions or data, add the date it takes effect and who to contact. And write in the same voice as the rest of your product, which should be plain and specific.
## How do you make a changelog page good for SEO?
Give each meaningful entry its own crawlable URL with a descriptive title, a real explanation and links to the relevant help page, rather than one long page of one-line bullets.
Changelog pages rarely rank for your brand alone, but feature entries can rank for searches like "export invoices to CSV in [product]" or "[product] SSO", and they give prospects evidence during evaluation. Practical steps:
- Server-render the page so the content is in the HTML, not loaded by a widget script after the page loads.
- Host it on your own domain or a subdomain you control, not only inside a third-party iframe.
- Give each entry a page with a unique title tag and meta description, and add it to your sitemap.
- Publish an RSS or Atom feed so customers and tools can follow updates.
- Link new entries from the relevant feature page and help article, and link back.
If you use a hosted tool, check whether it can publish on your domain with server-rendered pages. Some only render inside a widget, which is fine for in-app use but adds little for search.
## What does a simple setup look like in practice?
A worked example, as an illustration: a made-up scheduling SaaS with two founders and 300 customers ships weekly.
They add a content/changelog folder with one .mdx file per entry, each with frontmatter for title, date, label and an optional image. The /changelog route lists entries newest first, and /changelog/[slug] renders each one as its own page with a canonical URL. An RSS feed is generated at build time. In the app, a "What is new" link in the header shows a dot when the newest entry date is later than the user's last_seen_changelog_at. On the first Tuesday of each month, they send an email roundup of the top three entries to users who opted in. Total setup is about two days, and each entry takes ten to fifteen minutes to write. If they later want feature request voting, they can add Canny and keep the MDX changelog as the public record.
The mistakes they avoid are the ones I see most: letting the changelog go quiet for months, announcing features that are still behind a flag for most users, writing entries only engineers understand, and publishing breaking changes without a date. If a change is rolling out gradually, the entry says so, and "Feature flags for a SaaS MVP" covers how to manage that rollout. When the page needs to look like the rest of the product and connect to user accounts for the badge, it is a small build, not a new product, which is why I rarely recommend a paid tool to a team this size.
## The bottom line
A SaaS changelog is a cheap way to prove the product is moving, close the feedback loop and give prospects confidence. Write dated, specific entries for customers, put announcements in the app for changes users must notice, keep a public page as the permanent record, and send an optional roundup email. A simple MDX page on your own domain is enough for most small teams and is the best option for SEO; Beamer, Canny or LaunchNotes make sense when you want ready-made widgets, segmentation or a direct link to feature requests.`,
  },
];
