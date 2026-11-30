// AI-tool fix pages, generated batch 5 (Nov 30 2026).
import type { ToolFix } from '../landing';

export const toolFixesGen5: ToolFix[] = [
  {
    slug: 'hostinger-horizons',
    tool: 'Hostinger Horizons',
    h1: 'Fix your Hostinger Horizons app and get it working for real users',
    metaTitle: 'Hostinger Horizons Developer: Fix, Export & Launch Your App | Thomas Osayi',
    description: 'Hostinger Horizons app stuck in an Ask to Fix loop, showing Failed to deploy or hard to export? I fix the code, secure the data and launch it where it belongs.',
    whatItBuilds: 'Hostinger Horizons is Hostinger\'s AI app builder. In August 2026 Hostinger brought it together with its Website Builder as Hostinger AI Builder, where the prompt-driven side is called agentic mode. Hostinger\'s docs say it typically builds a React and Vite front end with a Node.js backend, runs data, sign-in, user accounts and file storage on Hostinger\'s own infrastructure, can connect an external database such as Supabase, and lets you download the code as a zip, though backend data stays with Hostinger and exported code cannot be imported back.',
    problems: [
      { title: 'Ask to Fix keeps going in circles', text: 'Each fix attempt changes something else and the error comes back. I read the console and network errors directly and fix the cause instead of the symptom.' },
      { title: 'A Failed to deploy banner over a blank preview', text: 'Hostinger ties this error to a preview that is blank or stuck loading. I find the code error that breaks rendering and get the app displaying again.' },
      { title: 'Changes the AI says it made are not live', text: 'The live site shows the last published version, not the latest preview. I check what actually changed, fix what did not, and publish cleanly.' },
      { title: 'Supabase data open to every user', text: 'Tables connected without row level security, or policies so strict nothing loads. I write policies that scope each row to its owner and test them as different users.' },
      { title: 'Stuck when you want to leave', text: 'The export covers front end and logic files, not the backend data, and raw files will not run on shared hosting as is. I plan and run the move without losing data.' },
    ],
    process: ['Get access to your Hostinger project, the exported code and any connected Supabase project', 'Reproduce each issue and read the console and network errors behind it', 'Fix rendering and deploy errors first, then data security, then the remaining bugs', 'Publish and test real user flows on your domain, or move the app to a new host if that is the plan', 'Hand over notes on what changed and how to keep prompting safely'],
    faqs: [
      { q: 'Is Hostinger Horizons still available?', a: 'Yes, in a new form. In August 2026 Hostinger announced Hostinger AI Builder, which brings Horizons and its Website Builder together, and the prompt-driven way of building is called agentic mode.' },
      { q: 'Can I export my Hostinger Horizons code?', a: 'Yes. Hostinger\'s docs say you can export a React and Vite project as a zip from the Code tab, but the export covers front end and logic files only, backend data stays with Hostinger, and you cannot import the edited code back.' },
      { q: 'Why does my Horizons app show Failed to deploy?', a: 'Hostinger links this error to a preview that is blank or stuck loading, so the real fix is usually a code error that stops the app from rendering.' },
      { q: 'Is Ask to Fix free?', a: 'At the time of writing, Hostinger\'s troubleshooting guide says Ask to Fix is free for up to 10 fixes per day, even with zero credits, and later fixes use Hostinger Credits.' },
      { q: 'Can I connect a custom domain with an A record?', a: 'No. Hostinger\'s technical specifications say custom domains work through nameservers or CNAME records, and A records are not supported.' },
      { q: 'What does it cost to fix a Hostinger Horizons app?', a: 'Thomas Osayi fixes one bug from $60, handles up to three fixes plus a small feature from $200, and takes an app whose core features already work to launch from $600.' },
    ],
    guide: `## What is Hostinger Horizons now, and what does it build?
Hostinger Horizons is Hostinger's AI builder for web apps and sites, and since August 2026 it lives inside Hostinger AI Builder as the prompt-driven agentic mode.
Hostinger announced AI Builder on August 18, 2026, describing it as one platform that brings Horizons and its Website Builder together. In agentic mode the AI creates and develops the project as you describe it. In manual mode you edit sections and elements directly. Hostinger says data, sign-in, user accounts, file storage and application logic run on its own infrastructure, and that changes reach the public only when you publish.
Hostinger's technical specifications say projects typically use React and Vite for the front end and Node.js for the backend, and that changing that default stack can cause compatibility issues. You can connect external databases such as Supabase or Firebase and custom APIs by prompting. There is no FTP, SFTP, SSH or File Manager access, no file-level actions like renaming a single file, and no cron jobs, though scheduled tasks can be added by prompt.
That shapes every fix. Inside Horizons, you work through prompts and the Code tab. Outside it, you work from an exported copy of the code. Knowing which one you are in decides what is possible.
## Why does Ask to Fix keep going in circles?
Because the AI is guessing from a short error description, and each guess changes code that was not broken.
Hostinger's own troubleshooting guide says not to resend the same request when a fix fails, and instead to add context or undo the change. Its suggested context is exactly what a developer would look at: open the preview's Inspect tools, check the Console and Network tabs, and share the failing request's URL, payload and server response with the latest console errors and the steps you took. If buttons do nothing and the console shows ERR_BLOCKED_BY_CLIENT, the guide points to an ad blocker and suggests a private window.
At the time of writing, the guide says Ask to Fix is free for up to 10 fixes per day even with zero credits, and fixes after that use Hostinger Credits. When the same error survives several rounds, use Undo last change or restore an earlier version, and stop spending credits until someone has read the actual error.
> Split big requests into one change per message. The troubleshooting guide recommends it, and it makes it obvious which change broke the app.
## What does the "Failed to deploy" error mean?
It usually means the app does not render in the preview, so there is nothing healthy to publish.
Hostinger's support article on this error says the banner is expected when the preview is a white blank page or stuck loading, and that some errors are known issues in a product at an early stage. If the preview works and the banner still appears, Hostinger asks you to screenshot the console error and contact its Customer Success team.
When the preview is blank, the cause is almost always a JavaScript error early in rendering: a component importing something that no longer exists, a variable that is undefined on first load, or data code that throws before the page draws. The first error in the console names the file. Fixing that one error often clears the banner.
## Why are my changes not showing on the live site?
Because the live site shows the last published version, while the AI's changes land in the preview first, and sometimes the AI reports work it did not do.
The troubleshooting guide lists three checks: read the summary at the end of the AI's reply for requested changes it skipped, look for the change in the editor preview and publish if it is there, then refresh the live page. If the change is missing from the preview too, resend the request naming the exact page and element, with a screenshot. Paste text into the chat instead of asking the AI to copy it from a PDF.
## Can I export my Horizons app and host it somewhere else?
Yes, you can download the code, but the export does not include your backend data and cannot be brought back into Horizons.
Hostinger's export guide says you open the Code tab, choose Export code and download a zip. The export is a Node.js project built with React and Vite, and it covers front end and logic files only. Integrated backend data stays managed inside Hostinger AI Builder, and there is no way to import the edited version back to keep prompting. Running it as a Node.js app needs a host that supports Node.js, and plain shared hosting needs the static build output from npm run build, not the raw files.
So a move is a real project: export the code, rebuild the backend the app relied on, such as a database, auth and file storage in Supabase or Postgres, migrate the data, set environment variables, then point the domain. The specifications also warn that if hosting is not renewed and is canceled, all data is permanently deleted, so export before anything lapses.
## Is my Horizons app's data secure?
Not automatically, especially when it uses Supabase, because who can read each row depends on policies the AI may not have written.
Hostinger's Supabase tutorial says row level security lets you create access rules, and recommends policies so users can only view and change their own data, plus regular reviews of user roles. In practice I check every table for row level security, test with two accounts to confirm neither can see the other's data, confirm the service role key never appears in front end code, and look at any payment or admin action to make sure the server checks who is asking. The same checklist applies to Horizons' built-in backend.
## When is it time to hire a developer instead of prompting?
When the same bug survives several Ask to Fix rounds, when you are about to take real payments or personal data, or when you need something the platform does not support.
Examples of the last one: a cron job, a server you can SSH into, an A record for your domain (Hostinger supports nameservers or CNAME only), or a stack other than the default. A single bug in a working app is usually a Quick Fix. A few broken flows plus one missing feature fit Fix Plus Features. An app whose core works but needs security, payments and a clean launch is what Finish and Launch is for.
## The bottom line
Horizons, now agentic mode in Hostinger AI Builder, gets a React and Node.js app running fast, and most stuck projects are recoverable. Read the console before prompting again, fix the first rendering error behind a Failed to deploy banner, publish deliberately, lock down Supabase with row level security and remember that an export leaves your backend data behind. If you would rather hand it over, I can take the project from where the AI left it.`,
  },
  {
    slug: 'rocket',
    tool: 'Rocket',
    h1: 'Fix your Rocket app and launch it with working logins and payments',
    metaTitle: 'Rocket.new Developer: Fix, Finish & Deploy Your Rocket App | Thomas Osayi',
    description: 'Rocket.new app stuck on Supabase errors, social login redirects, Stripe webhooks or a credit-burning loop? I fix the code and launch it on your own domain.',
    whatItBuilds: 'Rocket (rocket.new) builds web apps, mobile apps, SaaS and e-commerce from prompts. Its changelog says websites, landing pages and e-commerce projects default to Next.js since February 2026, its docs cover Flutter for mobile apps, Supabase for the database, auth, storage and edge functions through an OAuth connector, and a Stripe connector for payments. Rocket hosts launched web apps on its own Vercel account unless you connect your own Netlify, supports custom domains, lets you download the code as a zip, and on paid plans syncs to GitHub, two ways for Next.js TypeScript projects.',
    problems: [
      { title: 'Empty pages after adding Supabase', text: 'Row level security blocks every query, or migrations were never applied. I write policies scoped to auth.uid() and apply the schema properly.' },
      { title: 'Social login fails with a redirect URL mismatch', text: 'Supabase does not recognize the callback URL for your domain. I set the redirect URLs and site URL for development and production.' },
      { title: 'Payments succeed but the app never updates', text: 'The Stripe webhook is missing, unverified or not handling subscription events. I wire it up and test it with real Stripe events.' },
      { title: 'A loop that eats credits', text: 'Each prompt fixes one thing and breaks another. I read the code and error logs directly and fix the cause once.' },
      { title: 'Moving off Rocket hosting', text: 'You want the app on your own GitHub and Vercel with your own domain. I move the code, environment variables and DNS without downtime surprises.' },
    ],
    process: ['Get access to the code through GitHub sync or a download, plus the Supabase and Stripe projects', 'Reproduce each issue and list everything broken', 'Fix data security and auth first, then payments, then everything else', 'Deploy to your domain on Rocket or your own Vercel account and test real user flows', 'Hand over a short write-up of what changed and how to keep prompting safely'],
    faqs: [
      { q: 'What does Rocket.new build with?', a: 'Rocket\'s changelog says websites, landing pages and e-commerce projects default to Next.js since February 2026, its mobile apps use Flutter, with Supabase for the backend and Stripe for payments through built-in connectors.' },
      { q: 'Can I download my Rocket code?', a: 'Yes. Rocket\'s migration guide says you can download the code as a zip from the Code view, upload it to your own GitHub repository and deploy it on Vercel with your environment variables.' },
      { q: 'Does Rocket sync with GitHub?', a: 'Yes, on paid plans. At the time of writing, Rocket\'s docs say code sync requires Pro or above, with two-way sync and automatic pull requests only for Next.js TypeScript projects and push only for other stacks.' },
      { q: 'Where does Rocket host my app?', a: 'Rocket\'s docs say launched web apps run on Rocket\'s own Vercel account, and if you connect your own Netlify account, Rocket deploys there instead.' },
      { q: 'Why does my Rocket app show no data after connecting Supabase?', a: 'Usually row level security is blocking the queries or the migration scripts were never pushed, and Rocket\'s docs say migrations are applied with the Push to Supabase button, not through chat.' },
      { q: 'What does it cost to fix a Rocket app?', a: 'Thomas Osayi fixes one bug from $60, handles up to three fixes plus a small feature from $200, and gets a Rocket app whose core already works launched from $600.' },
    ],
    guide: `## What does Rocket build, and where does my app live?
Rocket builds web and mobile apps from prompts, with Next.js for the web by default, Supabase for the backend, Stripe for payments and hosting on Rocket's own Vercel account.
Rocket describes itself as a platform for production-ready web apps, mobile apps, SaaS and e-commerce. Its changelog says landing pages and websites default to Next.js since February 10, 2026, with e-commerce projects following a day later in TypeScript, and its mobile apps are built with Flutter, with docs for Android APKs, the App Store and Google Play. The Supabase connector signs in with OAuth and gives the app a Postgres database, email and social login, storage buckets, edge functions and realtime. The Stripe connector takes your publishable and secret keys through a popup.
When you launch, Rocket's docs say the app runs on Rocket's own Vercel account, or on your Netlify account if you connect one. You can publish to a staging URL, connect or buy a custom domain and publish to production. That matters for fixing: the code is a normal Next.js project you can download, and the data sits in your Supabase project.
## Why does my Rocket app show empty data after adding Supabase?
Usually because row level security blocks the queries, the migrations were never applied, or the client is reading the wrong environment variables.
Rocket's troubleshooting page covers all three. If the app hangs after adding Supabase, check that the client uses the right SUPABASE_URL and SUPABASE_ANON_KEY values. Migration scripts are applied with the Push to Supabase button in the popup, not by asking in chat, so a schema the AI wrote may simply not exist yet. If queries return empty results or policy errors, row level security is doing its job without the right policies, and the fix is a policy that lets users access rows where user_id matches auth.uid().
The opposite problem is worse and quieter: tables with no row level security at all, where any signed-in user, or anyone with the public anon key, can read everything. I test every table with two accounts to make sure each sees only its own rows.
> Before inviting real users, open the Supabase dashboard and check that row level security is enabled on every table. It takes a few minutes and catches the most damaging mistake.
## Why does Google or GitHub login fail with a redirect URL mismatch?
Because Supabase only sends users back to URLs on its allow list, and your preview, staging and production domains are different URLs.
Rocket's docs say to add the callback URL, such as http://localhost:[PORT]/auth/callback in development, under Authentication, URL Configuration, Redirect URLs in the Supabase dashboard. The same applies to every real domain: the staging URL, the custom domain, and the www and non-www versions if both work. Set the Site URL to your production domain so confirmation and password reset emails link to the right place. Remember that Google and GitHub also keep their own list of authorized callback URLs in their developer consoles, and that list should point at your Supabase project's callback, not at your app. If the provider still fails, check that the provider name passed to signInWithOAuth is correct and that the callback route actually exchanges the code for a session.
## Why do Stripe payments succeed but the app never updates?
Because the app only learns about a payment through a webhook, and if the webhook is missing, unverified or ignores the right events, nothing changes.
Rocket's troubleshooting guide points to the endpoint at /api/webhooks/stripe, says the raw request body is needed for signature verification, and says subscription status depends on handling checkout.session.completed and customer.subscription.updated and writing the result to the database. Its Stripe connector docs say to start with test mode keys, that each Rocket task connects to one set of keys, and that edge functions calling Stripe need the secret key, usually as STRIPE_SECRET_KEY in Supabase, updated by hand if Rocket cannot push it.
When moving to live mode, check four things: live keys in every environment, a live webhook endpoint with its own signing secret, absolute success_url and cancel_url values on your real domain, and a test purchase that changes the user's access.
## How do I stop burning credits on the same bug?
Stop prompting after two or three failed attempts on the same error, roll back to a version that worked, and get someone to read the code and logs.
Reviews of Rocket on Trustpilot mention credits running out quickly and issues that loop despite repeated prompts. Rocket has its own answers: a Versions feature to roll back and redeploy, and an Advisor Agent its docs describe as resolving error loops. Use them first. If the loop continues, the cause is usually something the AI cannot see from the preview, such as a missing environment variable, a webhook secret, a policy in the database or a server error only visible in logs.
## How do I move a Rocket app to my own GitHub and Vercel?
Download the code or sync it to GitHub, add your environment variables in Vercel, deploy, then point your domain.
Rocket's migration guide says to open Preview, then the three-dot menu, then Code, download the zip, upload the extracted files to a new private repository, add the variables from Rocket's .env file, import the repo into Vercel and set NEXT_PUBLIC_SITE_URL to your domain. Then add your domain in Vercel, add the DNS records it gives you at your registrar and remove the old records that point to Rocket.
If you want to keep prompting in Rocket afterward, GitHub code sync is the better path. At the time of writing, it requires a Pro plan or above, and two-way sync with automatic pull requests only works for Next.js TypeScript projects. Other stacks are push only, so changes made in GitHub do not flow back.
## When is hiring a developer cheaper than more prompts?
When the same bug survives several attempts, when you are about to take real money or personal data, or when the problem lives in Supabase, Stripe or DNS rather than in the screens.
A single broken flow is usually a Quick Fix. Login, payments and one missing feature together fit Fix Plus Features. An app whose core works but needs security, live payments and a clean launch on your domain is what Finish and Launch is for.
## The bottom line
Rocket gives you a real Next.js and Supabase app, which means a stuck project is usually fixable. Apply migrations with Push to Supabase, enable row level security with owner-scoped policies, add every domain to the redirect URLs, verify Stripe webhooks before going live, and roll back instead of looping. If you would rather hand it over, I can pick up the code where Rocket left it.`,
  },
];
