// Generated articles, batch 26 (Nov 30 2026). Prices come only from the packages in seo.ts.
import type { Post } from '../seo';

const d = '2026-11-30';

export const postsGen26: Post[] = [
  {
    slug: 'lovable-vs-replit',
    title: 'Lovable vs Replit for non-technical founders: building, hosting, database, pricing and code ownership',
    description: 'Lovable vs Replit compared for non-technical founders: how each builds, hosting, database, pricing at the time of writing, code export, and when to call a developer.',
    date: d,
    keywords: ['Lovable vs Replit', 'Lovable or Replit for MVP', 'Replit Agent vs Lovable', 'Lovable vs Replit pricing', 'best AI app builder for non-technical founders'],
    service: 'fix-ai-built-app',
    shortAnswer: "Lovable is the easier pick for a founder who wants a polished web app with login and a database and does not want to think about servers. Replit is the better pick when the app needs a real running backend, background jobs or a language other than JavaScript. Both are fine for a first version, and both need a developer once real users, payments or private data arrive.",
    takeaways: [
      "Lovable builds a React front end on top of a Supabase-based backend, while Replit builds and runs a full server inside its own cloud workspace.",
      "At the time of writing Lovable Pro is $25 per month and Replit Core is $20 per month, and both bill extra usage once included credits run out.",
      "Lovable syncs code to a private GitHub repository on every plan, which makes handing the project to a developer straightforward.",
      "Replit keeps development and production databases separate, which protects live data but surprises founders who expect test data to appear on the live site.",
      "The breaking point for both tools is usually the same: security rules, payments and bugs the agent keeps re-introducing.",
    ],
    faqs: [
      { q: 'Is Lovable or Replit better for a non-technical founder?', a: 'Lovable is usually easier for a first web app because the interface, login and database come together with little setup, while Replit suits founders whose idea depends on a server that runs continuously.' },
      { q: 'Can I export my code from Lovable and Replit?', a: 'Yes. Lovable syncs to a GitHub repository on all plans, and Replit lets you download a project as a zip or connect it to Git, so in both cases you own a copy of the code.' },
      { q: 'How much does Replit cost per month?', a: 'At the time of writing Replit Core is $20 per month ($18 per month billed annually) with $20 of monthly credits, and Replit Pro is $100 per month, with publishing billed by usage on top.' },
      { q: 'How much does Lovable cost per month?', a: 'At the time of writing Lovable has a free plan, Pro at $25 per month with 100 monthly credits, and Business at $50 per month, with backend usage drawing on the same credit balance.' },
      { q: 'Can Thomas Osayi finish an app I started in Lovable or Replit?', a: 'Yes. If the core features already work, the Finish and Launch package starts at $600 and takes about 10 days, and a single bug starts at $60 with the Quick Fix package.' },
    ],
    sources: [
      { title: 'Lovable pricing', publisher: 'Lovable', url: 'https://lovable.dev/en/pricing' },
      { title: 'Replit pricing', publisher: 'Replit', url: 'https://replit.com/pricing' },
      { title: 'GitHub integration', publisher: 'Lovable Documentation', url: 'https://docs.lovable.dev/integrations/github' },
      { title: 'Deployment types', publisher: 'Replit Docs', url: 'https://docs.replit.com/features/publishing/deployment-types' },
      { title: 'Projects and files: download or export a project', publisher: 'Replit Docs', url: 'https://docs.replit.com/help/projects-and-files' },
    ],
    body: `If you are a founder without a coding background, Lovable and Replit can both turn a paragraph of description into a working app in an afternoon. They get there in different ways, and those differences matter more on week six than on day one: where the app lives, where the data lives, what you pay as it grows, and how easy it is to hand to a developer when the agent gets stuck.
I fix and finish apps that started in AI builders, so I mostly meet these projects at the point where they stopped cooperating. This comparison is written from that angle. Prices and plan details were checked on November 30, 2026, and they change often, so treat every number here as "at the time of writing". If you are also weighing other tools, I have separate posts called "Lovable vs Bolt vs v0 for a startup MVP: which one to use", "Bolt vs Replit: pricing, credits, hosting and which one fits your app" and "Lovable vs Cursor: which one should you build your app in?". This one sticks to the two tools in the title.
## How does each tool actually build your app?
Lovable builds a web front end and wires it to a managed backend, while Replit builds a full application and runs it on a server inside its own cloud workspace.
In Lovable you describe a screen, the agent writes a React and TypeScript app styled with Tailwind, and you see it update in a preview. When you ask for login, a database or file uploads, Lovable turns on its built-in backend, which its documentation says is built on Supabase's open-source foundation. Server-side logic, such as sending an email or handling a payment webhook, goes into edge functions. The shape of the app is fairly fixed, which is part of why it is easy.
Replit started as an online coding environment and added an agent on top. The agent can pick a stack, often a Node or Python server with a front end, and it runs that server in a real workspace with a terminal, a file tree and logs. You can ask it for things that need a process running all the time, like a bot, a scheduled job or an API other apps call. The flexibility is real, and so is the extra surface area you are now responsible for.
## Where is the app hosted, and what happens to the database?
Both tools host the app for you, but Lovable treats hosting as included and Replit bills publishing by usage depending on the deployment type you choose.
Lovable's documentation says hosting your published app is free, and the backend (database, auth, storage, edge functions) draws on the same credit balance you use for building. You get a lovable.app address on every plan and a custom domain on paid plans. If you later want your own Supabase project, Lovable says there is no one-step move: you export the database, restore it, move files and set up auth and secrets again.
Replit offers four publishing types at the time of writing: Autoscale for web apps with variable traffic (you pay while requests are served), Static for sites with no backend (you pay for data served), Reserved VM for always-on work (a fixed monthly cost) and Scheduled for cron-style jobs (you pay per run). Its built-in database, called Helium, is managed PostgreSQL 16. Your published app gets its own production database, separate from the development database you build against.
That separation is good practice, and it is also the source of a common panic: you add products in the workspace, publish, and the live site is empty. Nothing is broken. The data is in the other database.
## How much do Lovable and Replit cost at the time of writing?
At the time of writing a solo founder will typically spend $25 to $50 per month on Lovable and $20 to $100 per month on Replit, plus usage once the included credits run out.
Lovable's pricing page lists a free plan, Pro at $25 per month with 100 monthly credits, credit rollovers and custom domains, Business at $50 per month with SSO and a team workspace, and Enterprise with custom pricing. Yearly billing is offered with "2 months free". Credits pay for building and for running the backend and AI features in the published app.
Replit's pricing page lists Core at $20 per month, or $18 per month billed annually, which includes $20 of monthly credits, and Pro at $100 per month, or $90 billed annually, with $100 of credits and database rollback up to 28 days. Replit's docs say the old Starter plan is no longer available to new builders as of November 2026. Publishing is billed on top according to the deployment type.
The bigger cost is rarely the subscription. It is the credits you burn when the agent loops on the same bug. I wrote about that in "Lovable credits running out? Why bugs burn them and what to do next", and the same pattern applies on Replit.
> Before you upgrade a plan to push through a stuck bug, export the code and ask someone to read it. One focused fix is often cheaper than a month of retries.
## Do you own the code, and can you take it somewhere else?
Yes, you own a copy of your code with both tools, but Lovable's GitHub sync is the cleaner path for a handoff.
Lovable connects to GitHub on every plan and creates a repository in the account or organization you choose. The repository is private by default, and the sync runs both ways on one branch, usually main: changes in Lovable are committed by Lovable's bot, and changes a developer pushes to that branch flow back into the editor. If you disconnect, the repository stays on GitHub with its full history. For a developer, that means I can clone the project, run it locally and work in my own tools without asking you to share a login.
Replit projects can be downloaded as a zip from the file tree menu or connected to Git as well. The catch is that a Replit app often leans on Replit-specific pieces: secrets stored in the workspace, the built-in database, and the publishing setup. Moving it elsewhere means recreating those, which I walk through in "How to move a Replit app to Vercel: code, env vars, database and build settings".
Owning the code and being able to run it without the platform are two different things. Ask that question before you have paying users, not after.
## Lovable, option by option
### Lovable
- Best for: founders building a web app with accounts, a dashboard and a database, such as a booking tool, a client portal or an internal tracker.
- Cost range: free to start, $25 to $50 per month at the time of writing for most solo founders, more if backend usage grows.
- Pros: fast, polished interfaces; login, database and storage arrive together; private GitHub sync on every plan; a predictable React and Supabase structure that most web developers can pick up quickly.
- Cons: security rules are easy to get wrong because the agent writes them for you; logic that needs a long-running server does not fit well; moving to your own Supabase project takes several manual steps.
Lovable's weak point is not the interface. It is the row level security policies and edge functions behind it, which decide who can read whose data. That is where I spend most of my time on Lovable projects, and it is why I wrote "Is your Lovable or Bolt app leaking data? Check Supabase row level security".
## Replit, option by option
### Replit
- Best for: founders whose product needs a server doing work in the background, such as a scheduled report, a chat bot, a scraper or an API used by another app, or anyone who wants Python.
- Cost range: $20 to $100 per month at the time of writing, plus publishing usage, which depends on traffic and the deployment type.
- Pros: a real server with logs and a terminal; many languages and frameworks; separate development and production databases; always-on and scheduled deployments built in.
- Cons: more moving parts for a non-technical founder to reason about; the stack varies from project to project, so handoffs take longer; usage billing is harder to predict than a flat plan.
Replit's weak point is that freedom. Two Replit apps can look nothing alike underneath, so the first hour of any fix is reading what the agent chose.
## When does each one start to break down?
Both tools start to struggle at the same moment: when the app has to be correct for strangers, not just impressive for you.
The patterns I see repeat across both:
- Data leaks between users because a policy or an API route checks that someone is logged in, but not that the row belongs to them.
- Payments that work in test mode and fail in live mode because webhook secrets or URLs were never updated.
- Emails that only reach the founder's own inbox because the sender domain was never verified.
- A fix for one bug quietly re-breaks another feature, because the agent rewrote a shared file.
- Builds that pass in the editor and fail when deployed, often over environment variables.
Lovable tends to break at the security and backend layer. Replit tends to break at configuration: secrets that exist in development but not in production, a deployment type that does not match the workload, or a database that differs between the two environments.
A worked illustration: imagine a two-person dog grooming studio that wants online booking with deposits. In Lovable, the booking screens and the calendar view come together quickly, and the risk is that any logged-in customer can read every other customer's bookings. In Replit, the same app might come back as an Express server with its own auth, and the risk is that the reminder job runs fine in the workspace but nobody chose a scheduled deployment, so reminders never send in production. Neither tool is wrong. Each just hides a different kind of work.
## Which should you choose, by type of founder?
Pick the tool that matches the shape of your product, then plan the point where a developer reviews it.
- You want a customer-facing web app with logins and a database, and nothing needs to run in the background: start with Lovable.
- Your idea depends on scheduled jobs, a bot, heavy server logic or Python: start with Replit.
- You are testing demand with a landing page and a waitlist: either works, and you may not need either. A simple site is often enough, which I cover in "Landing page vs website: which do you need?".
- You already have a developer lined up for later: Lovable, because the GitHub sync and predictable stack make the handoff shorter.
- You expect to stay non-technical for a long time and want one place for everything: Replit is closer to an all-in-one, as long as you accept usage billing.
I would not switch tools mid-project just because the agent is stuck. A stuck agent usually means the problem is specific and needs a person to read the code.
## When should you bring in a developer?
Bring in a developer before you take payments, store anything private, or launch to people you do not know.
Concretely, I would book a review when you are about to connect Stripe live mode, when you add a second role such as admin or staff, when the agent has failed at the same bug three times, or when you are ready to put a custom domain on it and tell customers. A good handoff is a GitHub repository, a list of what works and what does not, and access to the hosting and database dashboards. "How to hand off your AI-built app to a developer" lists exactly what to send.
For scale: my Quick Fix package starts at $60 for one bug over about 2 days, Fix Plus Features starts at $200 for up to three fixes and one small feature over about 5 days, and Finish and Launch starts at $600 over about 10 days for apps whose core features already work. Those prices apply whether the project started in Lovable or Replit.
## The bottom line
Lovable and Replit are both good at getting a non-technical founder to a working first version. Lovable is the smoother path for a standard web app and the easier one to hand over, thanks to private GitHub sync on every plan. Replit is the better fit when the product needs a server that runs on its own, at the cost of more configuration you have to understand. At the time of writing both start around $20 to $25 per month, and both get more expensive when the agent loops. Choose by the shape of your product, keep a copy of your code from day one, and get a human review before real users and real money show up.`,
  },
  {
    slug: 'contact-form-not-sending-email',
    title: 'Contact form not sending emails? Fixes for Next.js and Lovable, Bolt or v0 apps',
    description: 'Contact form not sending emails in your Next.js or AI-built app? Check the request, the API key, Resend or SendGrid sender verification, SPF, DKIM, DMARC and spam.',
    date: d,
    keywords: ['contact form not sending emails', 'Next.js contact form not sending email', 'Resend only send testing emails to your own email address', 'Lovable contact form email not working', 'contact form emails going to spam'],
    service: 'fix-ai-built-app',
    shortAnswer: "A contact form that does not send email almost always fails in one of five places: the form never sends a request, the email API key is missing or sitting in browser code, the sender address or domain is not verified with Resend or SendGrid, the server function errors out, or the message is delivered but filtered as spam. Check them in that order, using the browser Network tab, the provider's dashboard and your function logs.",
    takeaways: [
      "Many AI-generated forms show a success message without sending anything, so the Network tab is the first place to look.",
      "Email API keys must live on the server, in a Next.js route handler, a server action or an edge function, never in a VITE_ or NEXT_PUBLIC_ variable.",
      "Resend's resend.dev testing sender can only deliver to the email address on your own Resend account, so other recipients get a 403 until you verify a domain.",
      "Google and Yahoo require SPF or DKIM from every sender, and SPF, DKIM and DMARC from bulk senders.",
      "Send from your own domain and put the visitor's address in Reply-To, not in From.",
    ],
    faqs: [
      { q: 'Why does my contact form say sent but no email arrives?', a: 'Usually the form shows a success message without checking whether the request succeeded, or the server returned success before the email API call finished, so check the Network tab and your email provider\'s logs.' },
      { q: 'Why does Resend say I can only send testing emails to my own email address?', a: 'The resend.dev testing domain only delivers to the address on your Resend account, so you need to add and verify your own domain and change the From address to use it.' },
      { q: 'Can I put my Resend or SendGrid API key in the frontend?', a: 'No, because anything in browser code can be read by visitors and used to send mail as you, so the key belongs in a server-side environment variable.' },
      { q: 'Why do my contact form emails go to spam?', a: 'Common causes are a domain without SPF, DKIM or DMARC records, a From address that uses the visitor\'s Gmail address, or a brand-new domain with no sending history.' },
      { q: 'Can Thomas Osayi fix a contact form that is not sending email?', a: 'Yes, a single broken form is a typical Quick Fix, which starts at $60 and takes about 2 days.' },
    ],
    sources: [
      { title: '403 error using resend.dev domain', publisher: 'Resend Docs', url: 'https://resend.com/docs/knowledge-base/403-error-resend-dev-domain' },
      { title: 'Email sender guidelines', publisher: 'Google', url: 'https://support.google.com/mail/answer/81126?hl=en' },
      { title: 'Sender best practices', publisher: 'Yahoo Sender Hub', url: 'https://senders.yahooinc.com/best-practices' },
      { title: '60222: SendGrid The from address does not match a verified Sender Identity', publisher: 'Twilio Docs', url: 'https://www.twilio.com/docs/api/errors/60222' },
      { title: 'Env Variables and Modes', publisher: 'Vite', url: 'https://vite.dev/guide/env-and-mode' },
    ],
    body: `A contact form is the least exciting feature on a website and the one that costs the most when it quietly stops working. Nobody calls to say your form is broken. They just pick the next business in the search results.
I see this constantly in apps built with Lovable, Bolt and v0, and in hand-written Next.js sites too. The good news is that the failure is almost always in one of a handful of places, and you can find which one in about fifteen minutes if you check in the right order. This guide walks through that order: the request, the key, the sender, the function, the inbox. Vendor details were checked on November 30, 2026.
## Why is my contact form not sending emails?
Your form is failing at one of five points between the submit button and the inbox, and the fastest fix is to find which point before changing any code.
Here is the path a message travels. The browser collects the fields and sends a request to your server. Your server, which might be a Next.js route handler, a server action, a Supabase edge function or a Netlify or Vercel function, reads a secret API key and calls an email provider such as Resend, SendGrid or Postmark. The provider checks that you are allowed to send from the From address, signs the message and hands it to Gmail, Outlook or Yahoo. The receiving mailbox decides whether it goes to the inbox, the spam folder or nowhere.
Each hop has its own way of failing:
- The browser never sends the request, or sends it to the wrong URL.
- The server has no API key, or the key was put in browser code.
- The provider rejects the sender because the address or domain is not verified.
- The function crashes, times out or reports success before the send finishes.
- The message is delivered and then filtered as spam.
Work through them in that order. Debugging deliverability when the request never left the browser is a common way to lose an afternoon.
## Is the form actually sending a request anywhere?
Open your browser's developer tools, go to the Network tab, submit the form, and look for a request; if there is none, the form is not wired to anything.
AI builders are very good at producing a form that looks finished. The submit handler often just shows a toast that says "Thanks, we will be in touch" and clears the fields. Nothing is posted. If you see no request in the Network tab after clicking submit, that is your answer, and no amount of DNS work will help.
If you do see a request, click it and check three things. The URL should point to your own server, for example /api/contact, not to a placeholder like example.com or a localhost address left over from development. The status code should be 200 or 201; a 404 means the route does not exist in the deployed app, and a 500 means the server crashed. The response body often contains the real error message from the provider, which tells you exactly which of the next sections you need.
Also check the form's own logic. A form that calls fetch and then shows success without reading response.ok will cheerfully tell visitors their message was sent when the server returned an error.
## Is your email API key sitting in browser code?
If your email provider's key is in a variable starting with VITE_ or NEXT_PUBLIC_, it is shipped to every visitor's browser, and the send needs to move to the server.
Vite's documentation is direct about this: variables prefixed with VITE_ are exposed in client-side source code after bundling and should not contain sensitive information such as API keys. Next.js treats NEXT_PUBLIC_ the same way. Lovable and Bolt projects are Vite apps, so if the agent wrote something like VITE_RESEND_API_KEY and called Resend from a React component, two things are true: anyone can copy your key and send mail as your domain, and the call may fail anyway because most email APIs do not accept browser requests.
The fix is structural. Move the send into a server function and keep the key in a server-only environment variable such as RESEND_API_KEY:
- In Next.js, a route handler at app/api/contact/route.ts or a server action reads process.env.RESEND_API_KEY.
- In a Lovable or Supabase app, a Supabase edge function reads the key from the project's secrets, and the form calls that function.
- In a plain Vite app on Vercel, a file in the api folder becomes a serverless function that can read the key.
Then rotate the old key, because once it has been in a deployed bundle you should assume it is public. I go deeper on which keys are safe to expose in "API key exposed in your frontend? Which keys are safe and how to fix the rest".
## Are you still using a testing sender in Resend or SendGrid?
If your From address is onboarding@resend.dev or an unverified address in SendGrid, the provider will only deliver to you, or refuse to send at all.
Resend gives every new account a testing sender on the resend.dev domain. According to Resend's documentation, that domain can only send to the email address tied to your Resend account. Send to anyone else and you get a 403 with the message: You can only send testing emails to your own email address. This trips up a lot of founders, because the form works perfectly when they test it with their own address and then fails for every real visitor. In a contact form the recipient is usually you, so it may even work in production until you add an auto-reply to the visitor.
SendGrid enforces something similar. If the From address does not match a verified Sender Identity, the API returns a 403 with the error: The from address does not match a verified Sender Identity. You fix it by verifying a single sender address or, better, authenticating your whole domain.
For either provider, the lasting fix is the same: add your domain in the provider's dashboard, publish the DNS records it gives you, wait for it to show as verified, and change the From address to something like hello@yourdomain.com. If you are still choosing a provider, I compare them in "Resend vs SendGrid vs Postmark: transactional email for your AI-built app".
## Is your domain set up with SPF, DKIM and DMARC?
Your sending domain needs SPF and DKIM records that match your email provider, plus a DMARC record, or receiving servers have no reason to trust the message.
These are three DNS records, added wherever your domain's DNS lives (often GoDaddy, Namecheap, Cloudflare or Vercel):
- SPF is a TXT record that lists which services may send mail for your domain. You can only have one SPF record per domain, so if you already use Google Workspace or Microsoft 365, merge the provider's include into the existing record instead of adding a second one.
- DKIM is a public key, usually a TXT or CNAME record on a selector subdomain, that lets receivers check the message was signed by your provider and not altered.
- DMARC is a TXT record at _dmarc.yourdomain.com that tells receivers what to do when SPF and DKIM do not line up with your From domain. A starting value of p=none with a reporting address is fine.
Many providers ask you to send from a subdomain, such as send.yourdomain.com, and give you records for that subdomain. Copy them exactly. A missing character in a DKIM key is invisible until nothing is delivered.
> After you add DNS records, use the provider's verify button rather than guessing. Most dashboards show each record as pending or verified, which tells you exactly which one is wrong.
## What do Gmail and Yahoo require from senders now?
Google and Yahoo both require every sender to pass SPF or DKIM and keep spam complaints under 0.3 percent, and bulk senders must also pass DMARC and support one-click unsubscribe for marketing mail.
Google's email sender guidelines split senders into two groups. All senders need SPF or DKIM, valid forward and reverse DNS for sending IPs, TLS, properly formatted messages, and a spam rate reported in Postmaster Tools below 0.3 percent, with Google recommending below 0.1 percent. Senders of 5,000 or more messages a day to Gmail accounts need SPF and DKIM, a DMARC policy (p=none is allowed), alignment between the From domain and the SPF or DKIM domain, and one-click unsubscribe for marketing and subscribed messages. Google also says senders should not impersonate Gmail From headers.
Yahoo's sender best practices match closely: SPF or DKIM for everyone, and for bulk senders SPF and DKIM, a DMARC policy of at least p=none that passes, one-click unsubscribe honored within two days, and a spam rate below 0.3 percent.
A contact form will never be a bulk sender. But your provider sends on shared infrastructure, and following the bulk rules anyway, with SPF, DKIM and DMARC all in place, is the simplest way to stay out of spam.
## Is the serverless function failing after the form submits?
If the request reaches your server but no email appears in the provider's logs, the function is failing, and its logs will tell you why.
Look in the right place for your stack: the Logs tab for the deployment in Vercel, the function logs in Netlify, or the edge function logs in the Supabase dashboard. The usual culprits:
- The API key environment variable exists locally in .env.local but was never added in the hosting dashboard, or was added after the last deploy. Server variables are read at runtime, but you still need a redeploy for most hosts to pick up new ones.
- The code returns a response before awaiting the provider call, so the function shuts down before the email is sent. Always await the send and check its result before returning success.
- The provider call throws on a missing field, such as an empty subject or a malformed To address, and the error is caught and ignored.
- In Supabase edge functions, the secret was set in one project but the app points at another.
- A Bolt or v0 project was deployed as a static site, so the api folder never became a function at all.
Add one log line before the send and one after with the provider's response. That single change turns most of these from guesswork into a five-minute fix.
## Did the email send but land in spam?
If the provider's dashboard shows the message as delivered, it reached the receiving server, and the problem is filtering, which you fix with authentication and a sensible From address.
The most common mistake in contact forms is setting From to the visitor's email address so you can hit reply. That is impersonation: your provider cannot sign mail as gmail.com, so the message fails authentication and is likely filtered or rejected. Instead, send from your own verified domain, for example forms@yourdomain.com, and put the visitor's address in the Reply-To header. Reply still goes to them.
Other things that push form mail into spam: a brand-new domain with no history, a subject line that is identical on every message, and HTML that is just one link. Include the visitor's name and a snippet of their message in the subject, and send plain text or simple HTML.
Here is an illustration. Imagine a landscaping company whose v0-built site sends form submissions from onboarding@resend.dev to the owner's Gmail. It works for months, then the owner adds an auto-reply to the customer and those replies all fail with 403. The fix is to verify the company's domain in Resend, add the SPF, DKIM and DMARC records at the registrar, send from quotes@ the company domain, set Reply-To to the customer, and move the key out of the Vite bundle into a serverless function. About an hour of work, most of it waiting for DNS.
![The waitlist form I built for Serenity Institute, with the fields a prospective student fills in](/shots/serenity-home-s4.jpg)
## The bottom line
When a contact form stops sending email, resist the urge to rewrite it. Check whether a request leaves the browser, whether the API key is on the server, whether the provider has verified your sender domain, whether the function logs show an error, and whether the message landed in spam. Resend's testing sender and SendGrid's sender identity check explain a large share of "works for me, not for customers" reports. Then set up SPF, DKIM and DMARC once and send from your own domain with the visitor in Reply-To. If you would rather not touch DNS or server code, a single broken form is exactly the kind of job my Quick Fix package covers, from $60 over about 2 days.`,
  },
  {
    slug: 'supabase-infinite-recursion-policy',
    title: 'Supabase "infinite recursion detected in policy for relation": why it happens and how to fix it',
    description: 'Fix the Supabase error infinite recursion detected in policy for relation: why self-referencing RLS policies loop, security definer functions, JWT claims and testing.',
    date: d,
    keywords: ['infinite recursion detected in policy for relation', 'Supabase infinite recursion RLS', 'Supabase RLS security definer function', 'Lovable infinite recursion policy', 'Supabase team members RLS policy'],
    service: 'fix-ai-built-app',
    shortAnswer: "The error means a row level security policy reads from a table whose own policy reads back into it, so Postgres would have to evaluate the same check forever and stops instead. The usual fix is to move the membership or role check into a security definer function in a private schema, store the role in app_metadata and read it from the JWT, or restructure the membership table so its policy only compares user_id to auth.uid().",
    takeaways: [
      "Postgres raises this error when policy evaluation loops back to a table it is already checking, either directly or through another table.",
      "A policy on team_members that selects from team_members is the most common cause in Lovable and other AI-built Supabase apps.",
      "A security definer function owned by postgres runs without re-triggering RLS, but it must live in a schema that is not exposed through the Data API and set search_path to an empty string.",
      "Roles stored in raw_app_meta_data can be read from auth.jwt() without touching any table, while raw_user_meta_data can be changed by the user and should never decide access.",
      "Test the fixed policies as the authenticated role with real user IDs, because the SQL editor runs as postgres and bypasses RLS.",
    ],
    faqs: [
      { q: 'What does infinite recursion detected in policy for relation mean in Supabase?', a: 'It means a row level security policy depends on itself, directly or through another table, so Postgres stops the query instead of evaluating the check endlessly.' },
      { q: 'Should I disable RLS to fix infinite recursion?', a: 'No, because turning off row level security makes the table readable and writable by anyone with your public anon key, so fix the policy instead.' },
      { q: 'Is a security definer function safe in Supabase?', a: 'It is safe when it lives in a private schema that is not exposed through the Data API, sets search_path to an empty string, and only returns a yes or no answer about the current user.' },
      { q: 'Why does my policy work in the SQL editor but fail in the app?', a: 'The SQL editor runs as the postgres role, which bypasses row level security, so you need to switch to the authenticated role and set the user claims to see what the app sees.' },
      { q: 'Can Thomas Osayi fix the infinite recursion error in my Lovable app?', a: 'Yes, untangling one recursive policy is a typical Quick Fix from $60 over about 2 days, and a full review of every table\'s policies fits Fix Plus Features from $200.' },
    ],
    sources: [
      { title: 'RLS policy causes infinite recursion', publisher: 'Supabase Docs', url: 'https://supabase.com/docs/guides/troubleshooting/storage-error-database-schema-is-incompatible-when-uploading-files-988baa' },
      { title: 'Row Level Security', publisher: 'Supabase Docs', url: 'https://supabase.com/docs/guides/database/postgres/row-level-security' },
      { title: 'Row Security Policies', publisher: 'PostgreSQL Documentation', url: 'https://www.postgresql.org/docs/current//ddl-rowsecurity.html' },
    ],
    body: `You add teams to your app, the agent writes a policy so members can see their teammates, and suddenly every page that touches that table fails with the same message:
infinite recursion detected in policy for relation "team_members"
The table name in quotes changes from project to project. I have seen it on profiles, organization_members, workspace_users and project_collaborators. The cause is almost always the same, and so are the fixes. This guide explains what Postgres is complaining about, why Lovable and other AI builders produce this pattern so often, and three ways to fix it without switching row level security off. Everything here was checked against the Supabase and PostgreSQL documentation on November 30, 2026.
## What does "infinite recursion detected in policy for relation" mean?
It means a row level security policy needs to read a table whose policies, in turn, need to read the first table again, so Postgres refuses to run the query rather than loop forever.
Supabase's troubleshooting guide describes two shapes. In the first, a policy queries the same table it protects. In the second, a policy queries another RLS-enabled table whose policies eventually reference the original table. Either way, to decide whether you can see a row, Postgres has to run a query that requires deciding whether you can see a row in the same table, which requires the same query again.
The error can appear in places that do not look related. Supabase notes that Storage requests can trigger it too, when a storage policy checks a table that has self-referencing policies. So an upload that fails with this message is often a problem in your membership table, not in Storage.
The error does not mean your data is damaged, and it does not mean Supabase is down. Every row is still there. The policy definition is the only thing that needs to change.
## Why does a policy that selects from its own table recurse?
Because the sub-query inside the policy is itself subject to row level security, so Postgres applies the same policy to it, which runs the same sub-query again.
Here is the classic version. A team_members table has team_id and user_id columns. You want members to see everyone on their teams, so the policy says, in plain SQL:
create policy "members see teammates" on public.team_members for select to authenticated using ( team_id in (select team_id from public.team_members where user_id = auth.uid()) );
It reads perfectly. But the inner select from public.team_members is a normal query run by the same user, and RLS applies to it. To filter it, Postgres has to apply the "members see teammates" policy, which contains the same inner select, and so on. Postgres detects the cycle and raises the error.
The PostgreSQL documentation notes that policies which only look at values in the current row are the simplest and best-performing case, and that consulting other rows or tables through sub-selects is possible but needs care. A sub-select against the same table is the extreme version of that warning.
## Why do Lovable apps hit this error so often?
Because AI builders reach for the most readable policy, and the most readable policy for teams, organizations or admin checks is one that looks up the current user in the table being protected.
The patterns I see most often in Lovable and Bolt projects:
- A team_members policy that checks membership by selecting from team_members.
- A profiles policy that lets admins see everyone by checking whether the current user's own profile has role = 'admin', inside a policy on profiles.
- A projects policy that checks team_members, while the team_members policy checks projects to see which teams the user can access.
- A storage policy for uploads that calls into one of the tables above.
The agent often notices the error and tries to fix it by adding another sub-query, which moves the cycle without breaking it, or by suggesting that RLS be disabled. Do not accept that second suggestion. With RLS off, your table is readable and writable by anyone holding the anon key that ships in your front end. I explain that risk in "Is your Lovable or Bolt app leaking data? Check Supabase row level security", which is the broader guide to getting policies right.
## How do I fix it with a security definer function?
Move the membership check into a function marked security definer, owned by postgres, placed in a private schema, and call that function from the policy.
A security definer function runs with the privileges of the role that created it. Supabase's docs note that a function created by postgres gets bypassrls, so the lookup inside it does not trigger the policy again. The cycle is broken. In plain SQL:
create schema if not exists private;
create or replace function private.is_team_member(p_team_id uuid) returns boolean language sql stable security definer set search_path = '' as $$ select exists ( select 1 from public.team_members where team_id = p_team_id and user_id = auth.uid() ); $$;
grant usage on schema private to authenticated;
grant execute on function private.is_team_member(uuid) to authenticated;
Then replace the recursive policy:
drop policy "members see teammates" on public.team_members;
create policy "members see teammates" on public.team_members for select to authenticated using ( private.is_team_member(team_id) );
Three details matter. First, the schema. Supabase warns that a security definer function in an exposed schema is callable over the Data API with the creator's privileges, so never put it in public. Second, set search_path to an empty string and schema-qualify every table, as above, so nobody can trick the function into reading a different table. Third, keep the function narrow: it returns true or false about the current user and nothing else.
> Supabase recommends wrapping functions in a select so Postgres caches the result per statement, but that only works when the result does not depend on the row. A function that takes team_id from each row should be called directly, as in the policy above.
## Can I use JWT claims and app_metadata instead of a table lookup?
Yes, for roles that change rarely, such as admin or staff, store the role in app_metadata and read it from the JWT, so the policy never queries a table at all.
Supabase's RLS guide draws a clear line. The raw_user_meta_data column can be updated by the signed-in user through supabase.auth.update, so it is a poor place for authorization data. The raw_app_meta_data column cannot be updated by the user, which makes it a good place for a role. Both are available through auth.jwt().
An admin policy on profiles then becomes:
create policy "admins read all profiles" on public.profiles for select to authenticated using ( (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin' );
No sub-query, so no recursion, and it is fast. You set the role from the server, for example from an edge function using the service role key or from the dashboard. The trade-off is freshness: the claim lives in the user's access token, so a role change only takes effect when the token refreshes or the user signs in again. That is fine for promoting someone to admin. It is not fine for team membership that changes daily, which is why I use the function approach for teams and claims for global roles.
If your project already uses a custom access token hook, you can add claims there instead. Either way, never read a role from user_metadata.
## Should I restructure the membership table instead?
Sometimes the cleanest fix is to change what each policy is responsible for, so the membership table's own policy only compares user_id to auth.uid().
A good structure for teams looks like this:
- team_members: each user can select their own membership rows, using user_id = (select auth.uid()). No sub-query.
- teams: a user can see a team if private.is_team_member(id) returns true.
- projects, invoices, files and other team data: visible if private.is_team_member(team_id) returns true.
- Listing teammates: a security definer function or a view that returns the members of teams the caller belongs to, rather than a broad select policy on team_members.
That last point is what makes the restructure work. Showing a list of teammates is a feature, not an access rule, and it is easier to reason about as one well-tested function than as a policy that has to answer every question about the table.
For mutual recursion between two tables, such as projects checking team_members and team_members checking projects, pick one direction. Membership should never depend on the things members can access.
## How do I test that the fix works and is still secure?
Test as the authenticated role with real user IDs, because the SQL editor runs as postgres and bypasses row level security completely.
The PostgreSQL documentation states that superusers and roles with the bypassrls attribute always bypass row security, and table owners normally do too. That is why a query that works in the dashboard can fail in the app, and why a policy that looks secure in the dashboard can leak. In the SQL editor, run inside a transaction:
begin; set local role authenticated; select set_config('request.jwt.claims', '{"sub":"USER-UUID-HERE","role":"authenticated"}', true); select * from public.team_members; rollback;
Replace USER-UUID-HERE with a real user ID from Authentication, then repeat with a user from a different team. Check four things:
- The query no longer raises the recursion error.
- User A sees their own teams' rows and nothing from user B's team.
- Insert, update and delete policies still block cross-team writes, not just reads.
- A signed-out request with only the anon key returns nothing.
Then sign in as two real test users in the app and click through every screen that touches the table, including uploads.
Here is an illustration. Picture a small agency using a Lovable-built client portal, where staff belong to workspaces and clients see their own files. The workspace_members policy checked workspace_members, and the file uploads policy checked workspace_members too, so both the dashboard and uploads broke at once. One private.is_workspace_member function, a self-only policy on workspace_members and an updated storage policy fixed both.
## The bottom line
The infinite recursion error is Postgres protecting you from a policy that depends on itself. Do not disable RLS and do not let the agent stack more sub-queries on top. Move membership checks into a security definer function in a private schema with an empty search_path, read global roles from app_metadata in the JWT, and keep the membership table's own policy as simple as user_id matching auth.uid(). Then test as the authenticated role with two different users before you ship. If your project has several tables wired together this way, a review of every policy at once is usually cheaper than fixing them one error at a time.`,
  },
  {
    slug: 'vite-build-fails-on-vercel',
    title: 'Vite build works locally but fails on Vercel: the causes and fixes',
    description: 'Vite build works locally but fails on Vercel? Fix case-sensitive imports, missing VITE_ env vars, Node version, lockfile mismatches, tsc -b errors, output and memory.',
    date: d,
    keywords: ['Vite build works locally but fails on Vercel', 'Vite build failed Vercel', 'Vercel build error Vite React', 'tsc -b build error Vercel', 'Lovable app build fails on Vercel'],
    service: 'fix-ai-built-app',
    shortAnswer: "A Vite build that passes on your machine and fails on Vercel is almost always an environment difference: Vercel builds on Linux, where file names are case-sensitive, with a fresh install from your lockfile, its own Node version, and only the environment variables you added in the dashboard. Read the first real error in the build log, then check imports, VITE_ variables, Node version, lockfiles, TypeScript errors from tsc -b, the output directory and memory, in roughly that order.",
    takeaways: [
      "Vercel builds on Linux, so an import of ./components/header fails if the file is named Header.tsx, even though it works on macOS and Windows.",
      "Variables the browser needs must start with VITE_, must be added in Vercel's dashboard, and only take effect after a new build.",
      "At the time of writing Vercel offers Node.js 26.x (the default), 24.x and 22.x, selectable in project settings or through engines in package.json.",
      "The common build script tsc -b && vite build runs a full type check that vite dev never does, so type errors only appear at deploy time.",
      "A standard Vercel build container has 8 GB of memory, and builds that exceed it fail with SIGKILL or out of memory errors.",
    ],
    faqs: [
      { q: 'Why does my Vite app build locally but not on Vercel?', a: 'Vercel builds on a clean Linux machine with case-sensitive file names, a fresh install, its own Node version and only the environment variables set in the dashboard, so any difference from your machine can break the build.' },
      { q: 'Why are my Vite environment variables undefined on Vercel?', a: 'Vite only exposes variables that start with VITE_ to browser code, and it replaces them at build time, so they must be set in Vercel for the right environment before the build runs.' },
      { q: 'Which Node.js versions does Vercel support?', a: 'At the time of writing Vercel offers Node.js 26.x as the default, plus 24.x and 22.x, and you can pick one in Build and Deployment settings or with the engines field in package.json.' },
      { q: 'What output directory does Vercel expect for Vite?', a: 'With the Vite framework preset Vercel expects dist, which is Vite\'s default, so a build.outDir change in vite.config or a wrong preset will make the deployment fail to find its files.' },
      { q: 'Can Thomas Osayi fix a Vite build that fails on Vercel?', a: 'Yes, one failing build is a typical Quick Fix from $60 over about 2 days, including the deploy settings and environment variables.' },
    ],
    sources: [
      { title: 'Vite on Vercel', publisher: 'Vercel Docs', url: 'https://vercel.com/docs/frameworks/frontend/vite' },
      { title: 'Supported Node.js versions', publisher: 'Vercel Docs', url: 'https://vercel.com/docs/functions/runtimes/node-js/node-js-versions' },
      { title: 'Env Variables and Modes', publisher: 'Vite', url: 'https://vite.dev/guide/env-and-mode' },
      { title: 'Troubleshooting builds failing with SIGKILL or out of memory errors', publisher: 'Vercel Knowledge Base', url: 'https://vercel.com/kb/guide/troubleshooting-sigkill-out-of-memory-errors' },
    ],
    body: `It runs on your laptop. npm run build finishes cleanly. You push to GitHub, Vercel starts building, and a minute later the deployment is red. This is one of the most common messages I get about apps exported from Lovable, Bolt and v0, and also about Vite projects people wrote themselves.
The frustrating part is that nothing is wrong with your code in the way you would expect. Vercel builds in a different environment from your machine, and Vite projects are sensitive to exactly the things that differ. This guide covers each difference in the order I check them, with the error text you are likely to see. Vercel and Vite details were checked on November 30, 2026.
## Why does a Vite build work locally but fail on Vercel?
Because Vercel builds your project from scratch on a Linux machine, with its own Node version, a fresh install from your lockfile, and only the environment variables you added in the dashboard.
Your laptop has history. It has a node_modules folder that may have been installed months ago, a .env.local file that is not in Git, a Node version you set once and forgot, and probably a case-insensitive file system if you use macOS or Windows. Vercel has none of that. It clones the repository, installs dependencies, runs your build command, and looks for the output.
So the first step is always the same: open the failed deployment, go to the build logs, and scroll up to the first line that says error. The last lines are usually a generic "Command npm run build exited with 1". The real cause is above it, and it almost always points at one of the sections below.
If you cannot reproduce the failure, try a clean local build: delete node_modules and the dist folder, run npm ci (or the install command for your package manager), and run the build again. A surprising number of "Vercel-only" failures reproduce immediately.
## Is a case-sensitive import breaking the build?
If the log says Vite could not resolve an import that obviously exists, check the capitalization, because Linux treats Header.tsx and header.tsx as different files.
On macOS and Windows, import Header from './components/header' happily loads Header.tsx. On Vercel's Linux build machine it fails with an error along the lines of Could not resolve "./components/header" from "src/App.tsx". AI agents cause this often, because they rename files or components mid-conversation and update some imports but not all.
The fix is to make the import match the file name exactly. The trap is that Git on a case-insensitive system may not record a rename that only changes capitalization. If you rename header.tsx to Header.tsx in Finder, Git may still think the file is called header.tsx, and Vercel gets the old name. Use git mv with a temporary name, for example git mv src/components/header.tsx src/components/tmp.tsx and then git mv src/components/tmp.tsx src/components/Header.tsx, and commit.
Check folder names and asset paths too. An image referenced as /Logo.png in code but saved as logo.png in the public folder will build fine and then 404 in production.
## Are your environment variables set on Vercel with the VITE_ prefix?
Browser-side variables must start with VITE_, must be added in Vercel's Environment Variables settings for the right environment, and only apply after a new build.
Vite's documentation explains that only variables prefixed with VITE_ are exposed to your client code through import.meta.env, and that they are statically replaced at build time. That has three consequences on Vercel. A variable named SUPABASE_URL will be undefined in the browser even if it is set. A variable you added after the last deploy does nothing until you redeploy. And a variable set only for Production will be missing in Preview deployments built from branches.
Missing variables do not always fail the build. More often the build succeeds and the app shows a blank page, because code like createClient(import.meta.env.VITE_SUPABASE_URL, ...) throws on load. But if your code validates environment variables at build time, or a plugin reads them in vite.config.ts, the build itself fails.
Two cautions. Do not put secrets in VITE_ variables to make the error go away; Vite warns that they end up in the client bundle. And Lovable projects often keep their public Supabase values in a committed .env file, which is fine for the URL and anon key but worth checking. I cover the full set of causes in "Environment variables undefined on Vercel? Every cause and fix".
## Is Vercel using a different Node.js version?
Possibly, since at the time of writing Vercel builds new projects on Node.js 26.x by default, and a dependency that expects an older or newer major version can fail during install or build.
Vercel's documentation lists 26.x (the default), 24.x and 22.x as the available versions at the time of writing, and only major versions can be chosen. You set it in Settings, then Build and Deployment, then Node.js Version, or override it in package.json with an engines field such as "node": "22.x". If package.json specifies a range, Vercel uses the latest available version in that range.
Symptoms of a Node mismatch include native modules failing to compile during install, errors mentioning an unsupported engine, or a tool that worked on Node 20 behaving differently. Check what you run locally with node -v and pin the same major version on Vercel. If your project was set up long ago on an older version that Vercel no longer offers, the fix is to upgrade the dependencies that need it rather than try to hold Node back.
> Add node -v to the start of your build command once, for example node -v && npm run build. Vercel's docs suggest exactly this to confirm which version the build is really using.
## Is the lockfile or package manager different from what you use locally?
If your repository has the wrong lockfile, two lockfiles, or a lockfile out of sync with package.json, Vercel may install different packages from the ones on your machine, or refuse to install at all.
Vercel picks the package manager from the lockfile it finds: package-lock.json for npm, yarn.lock for Yarn, pnpm-lock.yaml for pnpm, and a Bun lockfile for Bun. Problems I see in AI-built projects:
- Two lockfiles in the same repository, for example package-lock.json next to a Bun lockfile, so the installer on Vercel is not the one you use.
- A package.json edited by the agent without regenerating the lockfile, which makes npm ci fail because the two files are out of sync.
- No lockfile at all, so Vercel installs the newest version of every dependency in range, which may include a breaking release.
- A peer dependency conflict that your local npm ignored because of an old setting, which fails on a clean install.
Pick one package manager, delete the other lockfiles, run a fresh install locally to regenerate the lockfile, commit it, and confirm the Install Command in Vercel's settings matches. Avoid adding --legacy-peer-deps everywhere as a habit; it hides conflicts rather than fixing them.
## Is TypeScript failing in tsc -b even though the dev server runs?
Very likely, if your build script is tsc -b && vite build, because the dev server only strips types while tsc -b performs a full type check that fails on any error.
The React and TypeScript Vite templates use a build script that runs the TypeScript compiler first. The dev server never does this. It transpiles each file without checking types, so an app can run perfectly in the browser with dozens of type errors that only appear when someone runs a production build. Agents add type errors constantly, especially unused variables when noUnusedLocals is on, props that no longer match a component, and possibly undefined values under strict mode.
Look for lines starting with error TS in the log. Fix them properly where you can. If you need a deploy today and the errors are cosmetic, you can temporarily change the build script to vite build and run tsc separately, but treat that as a debt to pay back, because those errors sometimes point at real bugs.
Run npm run build locally before every push. It is the single habit that would prevent most of the failed deploys I am asked to fix.
## Is Vercel looking in the wrong output directory?
If the build finishes and the deployment still fails with a message about a missing output directory, Vercel is looking for your files in a different folder from where Vite put them.
Vite writes to dist by default, and Vercel's Vite preset expects dist. Things go wrong when the Framework Preset was set to Other, when someone set Output Directory to build or public by habit from older tools, or when vite.config.ts sets build.outDir to something else. Check Settings, then Build and Deployment, and make sure the preset is Vite, the build command matches package.json, and the output directory matches wherever Vite writes. In a monorepo, also confirm the Root Directory points to the folder that holds the Vite app's package.json.
## Is the build running out of memory?
If the log ends with SIGKILL or an out of memory error, the build used more than the container allows, which Vercel documents as 8 GB for a standard build.
Vercel's troubleshooting guide lists the fixes: remove unused or duplicate dependencies, compress large images in the repository, redeploy without the build cache, and raise Node's heap with NODE_OPTIONS set to --max-old-space-size=6144. Pro and Enterprise teams can turn on enhanced builds with 16 GB. In Vite projects the usual culprits are huge source maps, very large images imported through JavaScript, and icon libraries imported whole rather than per icon.
## Why does the site build but then show 404 on refresh?
Because a Vite single page app needs a rewrite on Vercel so every path serves index.html, and without it any URL except the home page returns 404 when loaded directly.
Vercel's Vite guide gives the exact fix: a vercel.json at the project root with a rewrite whose source is /(.*) and destination is /index.html. This is not a build failure, but it often shows up right after you fix one. I wrote it up in detail in "Why your React app shows 404 on refresh on Vercel, and how to fix it".
Here is an illustration. Imagine a bakery's Bolt-built ordering site that deploys fine for weeks, then fails after the agent renames menu.tsx to Menu.tsx and adds a new VITE_STRIPE_KEY locally. The log shows a case-sensitive import error first; after that is fixed, the build passes but checkout is blank because the variable was never added in Vercel. Two small fixes, found by reading the log from the top.
## The bottom line
When a Vite build works locally and fails on Vercel, the code is rarely the problem. The environment is. Read the first error in the build log, then check imports for capitalization, VITE_ variables in the dashboard, the Node version (26.x, 24.x or 22.x at the time of writing), a single clean lockfile, TypeScript errors from tsc -b, the output directory and memory. Run a clean npm run build locally before you push, and most of these never reach Vercel. If you would rather hand it over, a single failing build fits my Quick Fix package, from $60 over about 2 days.`,
  },
];
