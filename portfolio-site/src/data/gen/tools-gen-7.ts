// AI-tool fix pages, generated batch 7 (Dec 4 2026).
import type { ToolFix } from '../landing';

export const toolFixesGen7: ToolFix[] = [
  {
    slug: 'softgen',
    tool: 'Softgen',
    h1: 'Fix your Softgen app and launch it properly',
    metaTitle: 'Softgen Developer: Fix, Secure & Launch Your Softgen App | Thomas Osayi',
    description: 'Built a Next.js app on Softgen (softgen.ai) that breaks on Vercel, leaks Supabase data or loses Stripe payments? I fix the code, secure it and launch it.',
    whatItBuilds: 'Softgen (softgen.ai, by Softgen Labs) is an AI app builder that generates standard Next.js apps. Its site lists Next.js, Supabase, Vercel, GitHub, Stripe and Resend as the core stack, with managed Supabase included or your own Supabase project connected, code in a GitHub repository you own on paid plans, and deploys to your own Vercel account.',
    problems: [
      { title: 'Works in Softgen, breaks on Vercel', text: 'Missing environment variables, a build error the preview never hit, or server code that only ran in the workspace. I read the Vercel build log, fix the cause and redeploy.' },
      { title: 'Supabase tables open to every user', text: 'Row level security missing, or policies so strict nothing loads. I write policies that tie each row to its owner and test them as two different users.' },
      { title: 'Stripe checkout succeeds but nothing unlocks', text: 'The webhook is missing, unverified or pointed at the wrong URL. I set up a verified webhook route and make sure each payment updates the right account.' },
      { title: 'Emails never arrive', text: 'Resend needs a verified sending domain and a server-side API key. I set up the domain records and move the key out of browser code.' },
      { title: 'Credits disappear on one bug', text: 'Each prompt fixes one thing and breaks another. I fix it directly in the GitHub repository in small, reviewable commits.' },
    ],
    process: ['Get access to the GitHub repository, the Supabase project, Vercel and Stripe', 'Reproduce each issue and read the build, console and network errors behind it', 'Fix data security and secrets first, then payments and email, then everything else', 'Deploy to your Vercel account and connect your domain', 'Hand over notes on what changed and how to keep building in Softgen safely'],
    faqs: [
      { q: 'What does Softgen build with?', a: 'Softgen\'s site says it generates standard Next.js apps and lists Supabase, Vercel, GitHub, Stripe and Resend in its core stack.' },
      { q: 'Where is a Softgen app hosted?', a: 'Softgen says you deploy to your own Vercel account, so the hosting, domain and SSL sit in an account you control rather than with Softgen.' },
      { q: 'Can I get my code out of Softgen?', a: 'Yes. Softgen says projects live in a GitHub repository you own, with GitHub export on paid plans, and that you can open the project in Cursor, VS Code or any other editor.' },
      { q: 'How much does Softgen cost?', a: 'At the time of writing, Softgen\'s pricing page lists Starter at $25 a month with 500 credits and Pro at $49 a month with 1,500 credits, and its site mentions 75 free credits on signup.' },
      { q: 'Do I need to move off Supabase to fix my Softgen app?', a: 'No. Supabase is a solid backend, and most problems come from missing row level security, misplaced keys or configuration, which can be fixed in place.' },
      { q: 'What does it cost to fix a Softgen app?', a: 'Thomas Osayi fixes one bug from $60, handles up to three fixes plus a small feature from $200, and takes an app whose core features already work to launch from $600.' },
    ],
    guide: `## What does Softgen build, and who owns the code?
Softgen builds standard Next.js apps backed by Supabase and deployed to your own Vercel account, and on paid plans the code sits in a GitHub repository you own.
Softgen's site describes the core stack as Next.js, Supabase, Vercel, GitHub, Stripe and Resend. It includes a managed Supabase project, or you can connect your own, and it says your data never passes through Softgen. It also says you can open the project in Cursor, VS Code or anything else, which matters when something breaks: a Next.js app with a Supabase database is a mainstream setup that most developers can read, run locally and fix.
That ownership model is the best thing about Softgen from a repair point of view. There is no proprietary runtime to work around. Once I have access to the repository, the Supabase project and the Vercel account, I can treat the app like any other Next.js project and keep the Softgen workflow intact for you afterwards.
## Why does my Softgen app work in the preview but fail on Vercel?
Usually because something the preview had is missing in production, most often environment variables, or because the production build is stricter than the preview.
Vercel runs a full next build, which type checks and compiles every page. Code that rendered in the workspace can still fail that build because of a type error, an import that only works locally or a page that reads data at build time from a database it cannot reach. The first step is always the build log in the Vercel dashboard, which names the file and line.
Environment variables are the other common cause. The Supabase URL and key, the Stripe keys and the Resend key all have to exist in Vercel's project settings for the right environment. In Next.js, any variable prefixed with NEXT_PUBLIC_ is bundled into browser code, so only values that are safe to publish should use that prefix. My post on environment variables undefined on Vercel walks through every cause.
## Is my Supabase data safe in a Softgen app?
Not automatically: whether one user can read another user's data depends on row level security policies, and those need checking by someone reading the code.
In Supabase, the public anon key ships to the browser by design. What protects your data is row level security on each table, with policies that say which rows a signed-in user may read or change. A table with security switched off is readable by anyone who has the public key, and the preview looks exactly the same either way.
I check every table, write policies that tie rows to their owner, and test by signing in as two separate accounts and trying to read each other's records. The service role key, which bypasses those policies, must only ever be used in server code and never in a NEXT_PUBLIC_ variable. If it has already shipped to the browser, it gets rotated.
> Before you share your Softgen app with real users, create two test accounts and try to see one account's data from the other. If you can, stop and fix the policies first.
## Why do Stripe payments go through but the app never updates?
Because the part that tells your app a payment succeeded is a webhook, and it is often missing, unverified or pointing at the wrong URL.
Stripe Checkout can succeed on Stripe's side while your database never hears about it. A webhook route on your server receives events such as checkout.session.completed, verifies the signature with the webhook secret, and then marks the user as paid. If that route was never deployed, uses the test mode secret in production, or fails signature verification because the request body was parsed first, the payment is taken and nothing unlocks.
The fix is a verified webhook route on your Vercel deployment, the live webhook secret in the production environment variables, and handling that is safe if Stripe sends the same event twice. My post on Stripe payment went through but your app did not update covers the details.
Email has a similar hidden step. Resend only delivers reliably from a domain you have verified with the DNS records it gives you, and its API key belongs in server code, not in a NEXT_PUBLIC_ variable. When welcome emails or receipts never arrive, I check the domain status in Resend, the key in Vercel's production settings and the server logs for the failed send, then test the full flow from a real inbox.
## How do I get my code out of Softgen and keep building?
Connect GitHub on a paid plan, then clone the repository and run it like any Next.js project, with the same environment variables in a local .env.local file.
Softgen's homepage says Starter is the plan to upgrade to when you want GitHub, publishing and full model choice. Once the repository exists, a developer can run the app locally, fix problems in small commits and deploy through Vercel. You can keep prompting in Softgen for new screens afterwards, as long as each change lands in the repository and gets reviewed before it reaches the live site.
Before anyone takes over, collect what lives outside the code: the Supabase project (managed by Softgen or your own), the Stripe account, the Resend account and its sending domain, and the Vercel project. Missing access to any one of those is the most common reason a handover stalls.
## What does Softgen cost, and when is a developer cheaper?
At the time of writing, Softgen's pricing page lists Starter at $25 a month with 500 credits and Pro at $49 a month with 1,500 credits, and its site mentions 75 free credits on signup and top-ups from $5.
Credits are good value for building screens and flows. They get expensive when one bug survives a dozen prompts, because each attempt costs credits and can change code you did not ask it to touch. When you have spent a week and a top-up or two on the same problem, a fixed price for the fix usually costs less.
Signs it is time for a developer:
- Sign-in, payments or emails work in the preview but not on your domain
- One test account can see another account's data
- You are about to take real payments or store personal information
- Every fix in one area breaks something in another
## The bottom line
Softgen gives you a mainstream stack you own: Next.js, Supabase, Stripe and Resend, deployed to your own Vercel account. What it leaves for a person is what the preview cannot show you, such as row level security, secret keys, webhooks and production builds. One stubborn bug fits the Quick Fix, a few fixes plus a small feature fit Fix Plus Features, and an app whose core works but needs a proper launch fits Finish and Launch. If you also tried other builders, the fix your Lovable app page covers a very similar Supabase setup.`,
  },
  {
    slug: 'blink',
    tool: 'Blink',
    h1: 'Fix, export and launch your Blink app',
    metaTitle: 'Blink.new Developer: Fix, Export & Launch Your Blink App | Thomas Osayi',
    description: 'Built an app on Blink (blink.new) that keeps breaking, needs a custom domain or has to move off Blink hosting? I fix the React code, data and auth, then launch it.',
    whatItBuilds: 'Blink (blink.new) is an AI app builder for full-stack web and mobile apps. Its docs list React with Vite on the front end, React Native with Expo for mobile, Blink Backend built on Hono, a Turso SQLite-compatible database (or Supabase for Postgres), built-in Blink Auth, Google Cloud Storage for files and hosting on the Blink Edge Network, with two-way GitHub sync.',
    problems: [
      { title: 'Try to fix keeps failing', text: 'The same error survives every attempt and version history only takes you back. I read the code directly, fix the cause and leave you with a clean version.' },
      { title: 'Moving off Blink hosting breaks the app', text: 'Secrets, database data and edge functions do not come with the export. I recreate the environment, move the data and convert functions for the new host.' },
      { title: 'Users can see each other\'s data', text: 'Queries that do not filter by the signed-in user, or roles that were never enforced on the server. I add checks on the backend and test as different users.' },
      { title: 'Payments that never unlock access', text: 'Stripe Checkout succeeds but the webhook is missing or unverified. I set up a verified webhook and make sure each payment updates the right account.' },
      { title: 'Custom domain or email not working', text: 'DNS records that never verified, or a free plan that does not allow custom domains. I fix the records and confirm sign-in emails and links use your domain.' },
    ],
    process: ['Connect the Blink project to a GitHub repository you own and get access to any Stripe or Supabase accounts', 'Reproduce each issue and read the console, network and backend errors behind it', 'Fix data access and secrets first, then payments and sign-in, then everything else', 'Keep the app on Blink with your domain, or move it to a host you choose', 'Hand over notes on what changed and how to keep prompting safely'],
    faqs: [
      { q: 'What does Blink build with?', a: 'Blink\'s tech stack page lists React with Vite for web apps, React Native with Expo for mobile, Blink Backend built on Hono, a Turso SQLite-compatible database, Blink Auth and the Blink Edge Network for hosting.' },
      { q: 'Can I export my Blink app to GitHub?', a: 'Yes. Blink\'s docs describe two-way GitHub sync, so changes made in Blink push to your repository and changes made in an editor such as VS Code or Cursor can be pulled back in.' },
      { q: 'What is not included when I export a Blink app?', a: 'Blink\'s export guide says secrets such as API keys and database credentials are not exported, database data has to be exported separately as an SQL dump, and edge functions need a Deno runtime.' },
      { q: 'Can I use a custom domain with Blink?', a: 'Yes, on paid plans. Blink\'s FAQ says custom domains require Starter or above, and the blinkpowered.com address stays active as a backup.' },
      { q: 'How much does Blink cost?', a: 'At the time of writing, Blink lists a free plan with 5 daily credits capped at 30 a month, Starter at $25 a month, Pro at $50 a month and Max tiers from $200 to $5,000.' },
      { q: 'What does it cost to fix a Blink app?', a: 'Thomas Osayi fixes one bug from $60, handles up to three fixes plus a small feature from $200, and takes an app whose core features already work to launch from $600.' },
    ],
    guide: `## What does Blink build, and where does it run?
Blink builds React and Vite web apps, or React Native apps with Expo, on top of its own backend, database, auth and hosting, so by default everything runs inside Blink.
Blink's tech stack page lists the pieces: React with Vite on the front end, Blink Backend built on Hono, a Turso database that is SQLite-compatible, Blink Auth, Google Cloud Storage for files and the Blink Edge Network for hosting. Its FAQ adds that you can connect Supabase if you want Postgres instead, and that sign-in can include email and password, Google, Apple, GitHub and magic links.
That is convenient while you build, because nothing needs setting up. It also means the app leans on Blink services, which shapes every repair decision: whether to fix the app where it is, or move it somewhere else. Both are reasonable, and the answer depends on how much you rely on Blink's backend and how much control you need.
## Why does Try to fix keep failing on my Blink app?
Because the AI sees the error message, not always the cause, and when the cause sits in data, auth or a backend function, each attempt tends to patch the symptom.
Blink's FAQ suggests clicking Try to fix on an error, describing the problem in chat if that fails, and restoring an earlier version from version history if a change makes things worse. Those are the right first moves. When the same error comes back after several rounds, though, more prompts mostly cost credits and can change code that was working.
At that point I connect the project to GitHub, run it locally and read the actual error in the browser console, the network tab or the backend logs. Common causes include a query that assumes a field exists on every record, a backend function that throws on a missing secret, and a React component that reads data before it has loaded.
## Can users see each other's data in a Blink app?
They can if queries and backend functions do not check who is asking, so it needs testing with two real accounts before launch.
Blink's FAQ says data is encrypted in transit and at rest, which protects it from outsiders on the network. It does not decide which signed-in user may read which record. That is application logic: every query for private data should filter by the current user, and every backend function that changes data should confirm the user is allowed to. Roles such as admin and staff have to be enforced on the server, not only hidden in the interface.
I test this the simple way. Create two customer accounts and one staff account, then try to load one customer's records while signed in as the other. If you connected Supabase instead of the default database, row level security policies on each table do the same job, and my post on Supabase row level security covers how to check them.
> Hiding a button is not the same as protecting the data behind it. If a page is for staff only, the backend must refuse anyone else, even if they type the URL.
## How do I export a Blink app and move it to my own host?
Connect GitHub from the project header, then plan for the parts the export leaves behind: secrets, database data and edge functions.
Blink's export guide says the code syncs to your repository automatically, with source folders and config files such as package.json and tsconfig.json included. It also lists what is not exported: API keys and database credentials, which you set up again; database data, which you export separately as an SQL dump; and edge functions, which need a Deno runtime. The guide names Vercel, Netlify, Railway, Render and self-hosting with Docker as options, and says to verify auth, payments and core flows after moving.
In practice the move means recreating environment variables on the new host, loading the database dump into a database the new backend can reach, converting or redeploying the functions, replacing any calls that depend on Blink services, and pointing your domain at the new host. A React and Vite app also needs a rewrite rule so routes do not 404 on refresh, which my post on fixing 404 on refresh in a React Vite app covers.
## Should I stay on Blink or move off it?
Stay if the app works, the costs suit you and you mainly need bugs fixed; move if you need full control of the backend, the data or the hosting bill.
Blink's docs say you own what it generates, with full commercial rights, and that GitHub sync works both ways, so changes made in VS Code or Cursor can be pulled back into Blink. That makes a middle path possible: keep hosting on Blink, keep a GitHub copy as a backup, and have a developer fix problems in the repository while you keep prompting. Moving is a bigger job, closer to the Finish and Launch package than a Quick Fix, because data, auth and functions all move together.
## What does Blink cost, and when is a developer cheaper?
At the time of writing, Blink's pricing docs list Free with 5 daily credits capped at 30 a month, Starter at $25 a month with 100 plan credits, Pro at $50 with 200, and Max tiers from $200 to $5,000.
Starter and Pro plan credits reset each billing cycle without rolling over, while Max credits roll over. Custom domains need Starter or above, ZIP downloads cost 5 credits on Starter and Pro, and publishing a mobile app to the App Store or Google Play needs Max or above. When a single bug has eaten a month of credits, a fixed price for the fix is usually cheaper.
Signs it is time for a developer:
- The same error survives Try to fix and several fresh prompts
- One test account can see another account's records
- Payments succeed in Stripe but access never unlocks
- You need to move the app, the data or the domain off Blink
## The bottom line
Blink gets a full-stack app running quickly with hosting, auth and a database built in, and two-way GitHub sync means a developer can work on the code without taking it away from you. The work it leaves for a person is data access, payments, stubborn errors and any move off Blink's backend. One stubborn bug fits the Quick Fix, a few fixes plus a small feature fit Fix Plus Features, and an app whose core works but needs a proper launch or a move to your own host fits Finish and Launch. If you also built in another tool, the fix your Bolt app page covers a similar React and Vite setup.`,
  },
];
