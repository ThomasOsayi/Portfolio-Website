// AI-tool fix pages, generated batch 10 (Dec 11 2026).
import type { ToolFix } from '../landing';

export const toolFixesGen10: ToolFix[] = [
  {
    slug: 'floot',
    tool: 'Floot',
    h1: 'Fix your Floot app, or take it off Floot cleanly',
    metaTitle: 'Floot Developer: Fix, Export & Launch Your Floot App | Thomas Osayi',
    description: 'Built an app with Floot from Claude or ChatGPT that loops on errors, has surprise hosting bills, broken payments or that you want to self-host? I fix it or move it to code you own.',
    whatItBuilds: 'Floot (floot.com, backed by Y Combinator) builds full-stack apps that you drive from Claude, ChatGPT, Cursor or another MCP client. Its docs describe a React and TypeScript frontend, serverless TypeScript endpoints, a managed Postgres database hosted by Neon, built-in sign-in, storage, email, Stripe payments and Shippo shipping, hosting on Floot with a live URL, and iOS and Android builds made with Capacitor.',
    problems: [
      { title: 'The assistant loops on the same error', text: 'Each attempt spends build actions and changes more files. I restore a clean checkpoint, read the logs and fix the cause directly.' },
      { title: 'Test data showing up in the live app', text: 'The preview and the published app share one database, so anything you add while testing is real. I clean the data and set up a separate copy for testing.' },
      { title: 'Hosting usage higher than expected', text: 'Polling loops, frequent scheduled jobs and crawlers keep the database awake and the meter running. I find what is querying it and fix it.' },
      { title: 'Payments that work in the preview but not live', text: 'The preview runs Stripe in test mode, and live payments need your own Stripe account connected on a paid plan. I connect it and run a real transaction.' },
      { title: 'You want to leave Floot', text: 'The code downloads as a zip, but sign-in, storage, email and AI come from Floot services. I swap them for your own providers and move the database.' },
    ],
    process: ['Get access to the Floot project, the assistant you build with and any Stripe, Shippo or domain accounts', 'Download the code and database export, and put the code in a private GitHub repository', 'Reproduce each issue on the published app, not only the preview', 'Fix data access, sign-in and payments first, then hosting costs, then everything else', 'Hand over notes on what changed and how to keep building safely from your assistant'],
    faqs: [
      { q: 'What does Floot build apps with?', a: 'Floot\'s docs say pages and components are ordinary React and TypeScript, endpoints are standard functions that take a web Request and return a Response, and the database is plain PostgreSQL hosted by Neon on AWS in the US East region.' },
      { q: 'Can I export my Floot app?', a: 'Yes. On a paid plan you can choose Download code as zip from the project menu on floot.com, and any plan can export the database as a gzipped pg_dump file. Uploaded files are not in the zip and download one at a time.' },
      { q: 'Does Floot sync with GitHub?', a: 'Floot\'s docs say it does not sync with a Git repository directly. On a paid plan you can keep a local folder in sync and commit from it, or download the zip and push it yourself.' },
      { q: 'How much does Floot cost?', a: 'At the time of writing, Floot\'s pricing page lists Free at $0, Pro at $25 a month plus tax with a $10 monthly hosting allowance, and Power at $100 a month plus tax with a $25 hosting allowance.' },
      { q: 'Why does my Floot app keep billing hosting when nobody uses it?', a: 'Floot\'s hosting docs say scheduled jobs, polling, crawlers and database compute all count, and a job running every few minutes can keep the database awake around the clock.' },
      { q: 'What does it cost to fix a Floot app?', a: 'Thomas Osayi fixes one bug from $60, handles up to three fixes plus a small feature from $200, and takes an app whose core features already work to launch from $600.' },
    ],
    guide: `## What does Floot build, and how is it different?
Floot builds and hosts full-stack apps, but you do not type prompts into Floot itself: you connect it to Claude, ChatGPT, Cursor or another MCP client and build from that conversation.
That is the unusual part. Floot is a remote MCP server, so the assistant you already pay for does the reasoning and calls Floot's tools to write files, run SQL and publish. The project view on floot.com shows a live preview, your data and the Publish button, but its docs say there is no prompt box there. Underneath, the app is mainstream: React and TypeScript pages, serverless TypeScript endpoints, and a Postgres database hosted by Neon on AWS in the US East region. Sign-in, file storage, email, payments through Stripe and shipping through Shippo are built-in services, and projects can be published as iOS and Android apps built with Capacitor 8.
For a repair, that stack is good news. A developer who knows React, TypeScript and Postgres can read a Floot project without learning a proprietary framework.
## How much does Floot cost, and what gets metered?
At the time of writing, Floot's pricing page lists Free at $0, Pro at $25 a month plus tax and Power at $100 a month plus tax, and there are three separate meters to watch.
Building is counted in build actions, each edit, read or test your assistant runs: 100 a day on Free, 1,000 on Pro and 5,000 on Power, with failed actions not counted. AI credits pay for AI features inside your app and image generation. Hosting is prepaid and metered on usage, with an allowance of $10 a month on Pro and $25 on Power, and new accounts get a one-time $3 hosting credit. Because building runs through your own assistant, the token cost of the conversation lands on your Claude or ChatGPT plan, not on Floot.
## Why does my Floot assistant keep looping on the same error?
Usually because each attempt edits more files without anyone reading the logs first, so the project drifts further from the last working state.
Floot's troubleshooting docs say to stop after three attempts and change approach: restore a checkpoint from the Checkpoints panel, ask the assistant to diagnose before editing, read the backend logs (the preview's from the last hour, production's from the last 90 days) and then contact support. They also say support handles the platform, not bugs in your own app's code. That last gap is where I come in.
I start from the last good checkpoint, run a typecheck across the whole project, read the logs and fix the cause directly, in small changes I can explain. A preview that never finishes loading is often a type error in an unrelated file, and a backend over the 250 MB deploy limit needs its heaviest packages removed.
> Ask your assistant to save a checkpoint before anything risky, like a schema change or a new payment flow. Restoring is far cheaper than a ten-prompt repair.
## Why does test data show up in my live Floot app?
Because a Floot project has one database for the preview and the published app, so anything you add or delete while testing is real data.
Floot's database docs say this directly and point to duplicating the project when you want a separate copy to test against. It catches people who are used to builders with separate development and production databases: a test order, a fake user or a deleted table in the preview is a change to the live app.
I clean up test rows, add constraints so bad data cannot get back in, and set up a duplicate project or branch for testing schema changes. Before any migration I download a database export, so there is always a way back.
## Why is my Floot hosting usage so high?
Hosting covers compute, database, CDN and storage, and traffic is not the only thing that runs the meter.
Floot's hosting docs list the usual causes: large images and video on every page load, polling loops, crawlers hitting backend endpoints, runaway client-side effects and jobs that rewrite the same rows. The database scales to zero after about a minute without a query, but anything that queries it keeps it awake, and a job that runs every few minutes can keep it awake around the clock. When the balance goes negative and stays there, apps are eventually taken offline.
I read the daily charges on Plan and usage, find which endpoint or job is responsible, cache answers that are the same for every visitor, slow down or remove unnecessary polling and resize images. Then I watch a week of real usage to confirm the change.
## Why do payments work in the preview but not in the live app?
The preview runs Stripe in test mode on an account Floot creates for you, while the published app takes real money through your own Stripe account, which needs a Pro or Power plan.
Floot's payment docs say there are no Stripe keys or webhooks to set up, and that the preview accepts the 4242 test card. Problems usually come from never connecting a real Stripe account, from the app granting access before Floot delivers the payment event to its event endpoint, or from hitting the limit of 120 Floot Payments requests per project per minute, which the preview and live app share. I connect the account, make sure access is granted only after a confirmed payment, and run a real low-value transaction end to end.
## Can I export my Floot app and host it myself?
Yes. The code and the database both export, but four things stay with Floot and need replacing before the app runs elsewhere.
On a paid plan, Download code as zip in the project menu gives you standard React and TypeScript that builds with Vite and runs on Node, with a small Hono server and a README. The database exports from the Data tab as a gzipped pg_dump file on any plan, as long as the hosting balance is paid. There is no direct GitHub sync; you can sync a local folder on a paid plan and commit from it.
What does not come along:
- Secret values, which env.json lists as placeholders
- Uploaded and generated files, which download one at a time
- Code that imports Floot services for sign-in, storage, email, push notifications and AI
- Checkpoints and history, since the zip is the project as it stands now
I swap each Floot service for your own provider while the app is still live on Floot, then export, restore the database into your own Postgres, deploy, and move the domain.
## The bottom line
Floot gives you a real React, TypeScript and Postgres app built from the assistant you already use, which is a genuine head start. What it leaves for a person is the hard middle: a single shared database, three meters to watch, live payments and the work of leaving if you outgrow it. One stubborn bug fits the Quick Fix, a few fixes plus a small feature fit Fix Plus Features, and an app that mostly works but is not ready for real users fits Finish and Launch. If you are weighing builders, my Lovable and Base44 pages cover two more.`,
  },
  {
    slug: 'vibecode',
    tool: 'Vibecode',
    h1: 'Fix your Vibecode app and get it into the App Store',
    metaTitle: 'Vibecode Developer: Fix, Publish & Launch Your Vibecode App | Thomas Osayi',
    description: 'Built an iPhone or web app on Vibecode that is stuck in App Store review, has a broken paywall or sign-in, or needs to move to GitHub? I fix the Swift or web code and ship it.',
    whatItBuilds: 'Vibecode (vibecodeapp.com, made by Not A Number Labs) builds native Swift and SwiftUI iPhone apps, native Kotlin Android apps and web apps from prompts, running Claude Code in a cloud sandbox. Its docs say Vibecode Cloud adds a Hono backend with a SQLite database through Prisma, Better Auth sign-in and file storage, iPhone apps take payments through RevenueCat and web apps through Stripe, and Pro and Max plans can download the full project.',
    problems: [
      { title: 'Rejected by App Store review', text: 'Missing privacy details, a paywall that breaks Apple\'s rules or no way to delete an account. I fix the app and the listing, then resubmit.' },
      { title: 'Paywall with no products', text: 'RevenueCat products not synced to App Store Connect, or the Paid Apps Agreement, tax and banking not finished. I set them up and test in TestFlight.' },
      { title: 'Sign-in codes that never arrive', text: 'Email codes, Google or Apple sign-in configured for the preview but not the published app. I fix the setup and test each provider.' },
      { title: 'Secrets in the code you are about to share', text: 'Older commits can hold values from .env files. I make a clean copy and push only that to your GitHub repository.' },
      { title: 'The agent keeps breaking working screens', text: 'Long chats lose context and each prompt changes something else. I fix the Swift or web code directly in small, tested changes.' },
    ],
    process: ['Get access to the Vibecode project, your Apple Developer and App Store Connect accounts, and any RevenueCat, Stripe or Supabase accounts', 'Download the code on a Pro or Max plan, or connect through the Vibecode MCP, and put a clean copy in a private GitHub repository', 'Reproduce each issue on a real device or the published site, not only the cloud preview', 'Fix sign-in, data access and payments first, then review blockers, then everything else', 'Build, test through TestFlight, submit for review and hand over notes on what changed'],
    faqs: [
      { q: 'What does Vibecode build apps with?', a: 'Vibecode\'s docs say new iPhone projects are native Swift and SwiftUI, Android apps are Kotlin with Jetpack Compose, and web apps come with a Bun backend. Older Mobile app projects are React Native and Expo, but new projects no longer start that way.' },
      { q: 'Can I download my Vibecode code?', a: 'Yes, on the Pro and Max plans, from the Code tab in the web app. The zip includes webapp and backend folders for a website and an Xcode project for an iPhone app.' },
      { q: 'Does Vibecode push to GitHub?', a: 'Vibecode\'s docs describe asking the agent to prepare a clean copy and push it with a fine-grained GitHub token stored as a backend environment variable, after checking the copy for secrets.' },
      { q: 'How much does Vibecode cost?', a: 'At the time of writing, Vibecode\'s pricing page says the first app build is free for new accounts, then Plus is $20 a month, Pro $50 and Max $200, with App Store submission from Plus and code download from Pro.' },
      { q: 'Do I need an Apple Developer account to publish a Vibecode app?', a: 'Yes. Vibecode\'s publishing guide says you need Apple\'s Developer Program at $99 a year, and the app is published under your own account, so your name or company appears as the seller.' },
      { q: 'What does it cost to fix a Vibecode app?', a: 'Thomas Osayi fixes one bug from $60, handles up to three fixes plus a small feature from $200, and takes an app whose core features already work to launch from $600.' },
    ],
    guide: `## What does Vibecode build, and what is it built on?
Vibecode builds native iPhone apps in Swift and SwiftUI, native Android apps in Kotlin, and web apps, from prompts on your phone or in the browser.
Every build runs Claude Code, Anthropic's coding agent, in a cloud sandbox, and you can pick the model per message. iPhone apps compile on cloud Macs and run in a cloud iOS Simulator streamed to your browser, so you do not need a Mac or Xcode to build one. Android apps are standard Gradle projects with Jetpack Compose. Web apps deploy to a vibecode.run address or your own domain. Older Mobile app projects were React Native and Expo; they still open, but new projects no longer start that way.
For the backend, Vibecode Cloud gives each project a Hono server, a SQLite database through Prisma, Better Auth for sign-in (passwordless email codes by default, plus Google and Apple) and file storage. You can use Supabase or Firebase instead by adding their keys.
For a repair, native Swift is good news. It is Apple's own language, so the project opens in Xcode and any iOS developer can work on it.
## How much does Vibecode cost?
At the time of writing, Vibecode's pricing page says the first app build is free for new accounts, then Plus is $20 a month, Pro $50 and Max $200, with annual billing that gives two months free.
The difference that matters for a fix is code access. App Store submission and Vibecode Cloud start at Plus. Downloading the source code and connecting Claude Code or Cursor through the Vibecode MCP with unlimited commands start at Pro. If you are on Plus and want a developer to work on the project outside Vibecode, upgrading for a month is usually the simplest route.
## Can I get my Vibecode code out and keep working on it?
Yes. On Pro and Max you can download the whole project, and the docs describe a guided push to GitHub.
Download Code lives in the Code tab of the web app, not the iPhone app. The zip holds a folder per app: webapp and backend for a website, which run with Bun, and ios for a native Xcode project. The GitHub route has the agent prepare a separate copy without the Vibecode Git history, real .env files or credentials, then push it with a fine-grained token stored as the GITHUB_PUSH_TOKEN backend variable. The docs warn that older commits can contain secrets, so review the copy before it leaves.
That is the first thing I do on every Vibecode job: get a clean copy into a private repository you own, so nothing I change can be lost and nothing secret gets published.
> Never paste API keys or tokens into the chat. Vibecode asks for secrets in a private card that saves them as environment variables, and that is the only place they belong.
## Why was my Vibecode app rejected by the App Store?
The usual reasons are incomplete privacy details, paywalls that break Apple's payment rules, and apps that let people sign up but not delete their account.
Vibecode builds, signs, uploads and submits Swift apps for you, and its guide says the agent writes the listing and asks you what it cannot know. That makes it easy to submit something that is not finished. Apple requires a privacy policy URL, a support URL and accurate App Privacy details for every app. Apps that support account creation must let people start deleting their account inside the app. Digital content and subscriptions sold inside an iPhone app must use Apple's in-app purchase system, which Vibecode's monetization docs also point out.
I read the rejection message, fix the app or the listing, add a real delete account flow that removes the user's data from the backend, and write review notes with a test account if the reviewer needs one.
## Why does my paywall show no products?
Usually because the products are not live in App Store Connect yet, or the agreements Apple needs before it sells anything are not finished.
Vibecode sets up subscriptions and in-app purchases in iPhone apps through RevenueCat, and web payments through Stripe. For an iPhone paywall to work, the products have to exist in App Store Connect, be attached to the right RevenueCat offering, and your account needs the Paid Apps Agreement, tax and banking completed. Apple purchases should be tested through TestFlight with a sandbox account, not judged from the cloud preview.
I sync the products, check that the app unlocks the right features after purchase and on restore, and test the whole flow before submission. For web apps I check that Stripe is in live mode with webhooks confirming each payment.
## Why does sign-in work in the preview but not in the published app?
Most of the time a provider is configured for one environment and not the other, or the email that carries sign-in codes is not set up to reach real users.
Better Auth sends passwordless email codes by default, and Google and Apple sign-in each need their own settings and allowed redirect addresses for the published app or domain. On iPhone, Sign in with Apple also needs the capability in the app's entitlements. I test each provider on the live app and a real device, fix redirects and email delivery, and make sure each user can only read their own rows in the database.
## When does a Vibecode app need a developer?
When the same bug survives several fresh chats, when review rejects the app twice, or when you are about to take payments or store personal data.
Vibecode's web app shows a Clear context button that turns amber when a chat gets long, and clearing it speeds up edits. When that does not help, the faster path is someone reading the Swift or TypeScript directly. Signs it is time:
- The same fix keeps getting undone
- Purchases or sign-in work for you but not for testers
- The backend needs to move to Supabase or your own server
- You need Android and iPhone to behave the same
## The bottom line
Vibecode gets you a native Swift app, or a web app, with a backend and a path to the App Store without owning a Mac, which is a genuine head start. What it leaves for a person is the part Apple and real users judge: privacy details, account deletion, purchases, sign-in on the live app and a clean copy of the code you control. One stubborn bug fits the Quick Fix, a few fixes plus a small feature fit Fix Plus Features, and an app that mostly works but is not in the store yet fits Finish and Launch. If you are weighing builders, my a0.dev and Rork pages cover two more AI mobile app builders.`,
  },
];
