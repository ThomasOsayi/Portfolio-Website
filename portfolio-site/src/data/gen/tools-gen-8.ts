// AI-tool fix pages, generated batch 8 (Dec 7 2026).
import type { ToolFix } from '../landing';

export const toolFixesGen8: ToolFix[] = [
  {
    slug: 'macaly',
    tool: 'Macaly',
    h1: 'Fix your Macaly app and launch it with confidence',
    metaTitle: 'Macaly Developer: Fix, Secure & Launch Your Macaly App | Thomas Osayi',
    description: 'Built a site or app on Macaly (macaly.com) that leaks data, fails on live payments or will not connect to your domain? I fix the code, secure it and launch it.',
    whatItBuilds: 'Macaly (macaly.com) is an AI builder for websites, apps and internal tools. Its docs say each project gets its own Convex database hosted in the EU (Ireland), published projects are served from Vercel in Frankfurt on a macaly.app address or your own domain, Stripe payments start in a test sandbox, and the GitHub integration (Pro plan and above) backs projects up to a private repository with two-way sync.',
    problems: [
      { title: 'Users can see or change data they should not', text: 'Convex functions are public by default, so any function without an identity and ownership check can be called by anyone. I add the checks on the server and test as two different users.' },
      { title: 'Payments work in preview but not live', text: 'Live Stripe payments only process on the published site, after live keys are added and Live mode is switched on. I trace where the flow stops and fix it.' },
      { title: 'Custom domain or SSL stuck', text: 'Conflicting A or AAAA records, a missing www record or a plan without custom domains. I clean up the DNS and confirm the certificate is issued.' },
      { title: 'The agent keeps breaking working features', text: 'Each prompt fixes one thing and changes another. I fix the code directly through GitHub in small, reviewable changes.' },
      { title: 'No backups before a big change', text: 'Database backups need the Max plan or above, and they never cover code or secrets. I make sure code lives in GitHub and data can be restored.' },
    ],
    process: ['Get access to the Macaly project, connect GitHub (Pro plan or above) and get access to Stripe and your domain registrar', 'Reproduce each issue and read the console, network and function errors behind it', 'Fix data access and secrets first, then payments, then everything else', 'Publish to your domain and test real user flows on the live site', 'Hand over notes on what changed and how to keep prompting safely'],
    faqs: [
      { q: 'Where is a Macaly app hosted?', a: 'Macaly\'s docs say published projects are served from Vercel\'s EU region in Frankfurt and each project\'s Convex database runs in EU West (Ireland), with a free macaly.app address or your own domain on paid plans.' },
      { q: 'Can I connect a Macaly project to GitHub?', a: 'Yes, on the Pro plan or above. Macaly backs the project up to a private repository, sends its changes as a pull request titled Updates from Macaly, and can pull changes made in GitHub back in.' },
      { q: 'What database does Macaly use?', a: 'Macaly\'s databases page says it uses Convex, with an isolated database per project, and automatic backups on the Max plan or higher.' },
      { q: 'How much does Macaly cost?', a: 'At the time of writing, Macaly\'s pricing page lists Free at $0, Starter at $10 a month with a custom domain, Pro at $30 a month with 10M credits, five published projects and GitHub, and Max at $90 a month, with larger team plans above that.' },
      { q: 'Why are my Macaly payments not working on the live site?', a: 'Macaly starts payments in a Stripe test sandbox, and live payments only process on the published site after you add live keys and switch to Live mode, so a flow that works in preview can still fail live.' },
      { q: 'What does it cost to fix a Macaly app?', a: 'Thomas Osayi fixes one bug from $60, handles up to three fixes plus a small feature from $200, and takes an app whose core features already work to launch from $600.' },
    ],
    guide: `## What does Macaly build, and where does it run?
Macaly builds websites, apps and internal tools from a description, runs each project on its own Convex database in Ireland, and serves published projects from Vercel in Frankfurt.
Macaly's docs describe built-in hosting, databases, SEO and analytics. Each published project gets a macaly.app address, and custom domains are available from the Starter plan up. The database is Convex, a hosted backend where your data and server functions live together, with one isolated database per project. Payments run through Stripe, starting in a test sandbox Macaly sets up for you.
The docs I read do not name the front-end framework, so the first thing I do on a Macaly repair is read the project's package.json and folder structure in GitHub. That tells me exactly what I am working with before I touch anything. The important point for a repair is that the backend is Convex, a mainstream platform with public documentation, so the logic that protects your data is readable code, not a black box.
## Can I get my code out of Macaly?
Yes, on the Pro plan or above Macaly backs your project up to a private GitHub repository and syncs in both directions.
According to Macaly's GitHub page, pushing sends your latest Macaly version to GitHub as a pull request titled Updates from Macaly, which you review and merge. Pulling replaces the project files in Macaly with the GitHub version after you confirm, while keeping your .env and .env.local files. Pushing does not change your live site.
That two-way flow is how I work on Macaly projects: I make fixes in the repository, you pull them into Macaly, and you can keep prompting afterwards. The Starter plan does not include GitHub, so a repair usually starts with a short upgrade or with connecting through a paid workspace you belong to, which Macaly allows even if your personal workspace is on Free.
The docs I read do not cover moving a Macaly app to another host. If that is your goal, plan it as a migration: the code from GitHub, the Convex data, secrets and Stripe settings all need to be recreated on the new setup.
## Why can users see data they should not in a Macaly app?
Usually because a Convex function returns or changes records without checking who is asking, and Convex functions are public by default.
Convex's own documentation says functions are public and accessible to clients by default, and that public functions may be called by malicious users in ways that cause surprising results. A page that only shows a user their own orders is not protection if the function behind it accepts any user ID and returns whatever was asked for.
I go through every public query and mutation and add two checks: who is signed in, and whether that person owns or may see the record. Logic that should never be called from the browser, such as marking an account as paid, moves into internal functions that only other server functions can call. Then I test by signing in as two accounts and trying to read and change each other's data. Macaly's own security guide recommends telling the agent about accounts and roles up front, which helps, but it does not replace testing.
> Before you invite real users, sign in as two test accounts and try to open one account's records from the other. If anything shows up, fix it before launch.
## Why do Stripe payments work in preview but fail live?
Because Macaly only processes live payments on the published site, after you verify your Stripe business, add live keys and switch to Live mode.
Macaly sets up a Stripe test sandbox automatically, so checkout works with the test card from day one. To go live, Macaly's Stripe page says you paste your pk_live_ and sk_live_ keys into the Payments tab, switch to Live mode and publish. It also says unclaimed sandboxes expire after 60 days, and that webhooks are managed automatically.
When payments still fail, the cause is usually one of these:
- Testing live payments in preview, where they never process
- Live mode switched on but the site not republished
- A Stripe account still under verification
- App logic that updates the wrong record, or never updates it, after a successful payment
I check the Stripe dashboard events, the function that grants access after payment and the published build, then run a real low-value purchase end to end.
## Why will my custom domain not connect to Macaly?
Most of the time a conflicting DNS record, a missing www record or a plan without custom domains is the cause.
Macaly's domains page says custom domains need the Starter plan or higher. You enter the domain under Settings, then Domains, and add the records Macaly shows, typically an A record for the root domain pointing to 216.150.1.1 and a CNAME for www, after removing any conflicting A or AAAA records for the root. DNS can take up to 24 hours, and if SSL shows as missing you can retry the certificate once an hour.
The usual mistakes are an old A record from a previous host left in place, records added at the wrong provider when nameservers point somewhere else, or a www record that was never created. I check where the domain's DNS actually lives, fix the records and confirm the certificate.
## What does Macaly cost, and when is a developer cheaper?
At the time of writing, Macaly's pricing page lists Free at $0, Starter at $10 a month, Pro at $30 a month, Max at $90 a month and larger team and agency plans above that.
Free includes one published project on a macaly.app address. Starter adds a custom domain but not GitHub. Pro includes 10M credits a month, five published projects and GitHub. Database backups need Max or above, and they cover tables and optionally file storage, but not your code, secrets or scheduled jobs.
Credits are good value for building pages and flows. They get expensive when one bug survives a dozen prompts. Signs it is time for a developer:
- One test account can see another account's data
- Live payments fail while preview works
- Every fix in one area breaks another
- You are about to take real money or store personal information
## The bottom line
Macaly gives you hosting, a Convex database and Stripe wired together, which is a real head start. What it leaves for a person is what the preview cannot show you: access checks in your Convex functions, live payment setup and DNS. One stubborn bug fits the Quick Fix, a few fixes plus a small feature fit Fix Plus Features, and an app whose core works but needs a proper launch fits Finish and Launch. If you used other builders too, the fix your Lovable app page covers a similar workflow with a different backend.`,
  },
  {
    slug: 'leap',
    tool: 'Leap',
    h1: 'Fix, deploy and launch your Leap app',
    metaTitle: 'Leap.new Developer: Fix & Deploy Your Leap (Encore) App | Thomas Osayi',
    description: 'Built a backend app on Leap (leap.new) that fails to deploy, breaks auth in production or loses Stripe events? I fix the Encore.ts code and deploy it to your cloud.',
    whatItBuilds: 'Leap (leap.new, by the team behind Encore) is an AI agent that builds full-stack apps with backends in Encore.ts, the open-source framework where each encore.service.ts file defines a service with its APIs and database. Its docs describe GitHub integration on every app, deploys to a free Encore Cloud environment or your own AWS or GCP account, and integrations such as Clerk auth, Stripe, Resend and Prisma.',
    problems: [
      { title: 'Works in preview, fails when deployed', text: 'Secrets set for one environment but not another, a failing migration or an API that only worked against preview data. I read the deploy logs and traces and fix the cause.' },
      { title: 'Sign-in breaks after launch', text: 'Leap starts Clerk on a development instance. Production needs its own instance, keys and allowed domains. I move it over and test sign-in on your domain.' },
      { title: 'Stripe events lost or unverified', text: 'Webhooks pointed at the wrong environment, a test secret in production or events handled twice. I set up a verified endpoint that is safe to retry.' },
      { title: 'Hitting built-in hosting limits', text: 'Leap\'s built-in hosting has usage limits. I connect your own AWS or GCP account through Encore Cloud and move the app over.' },
      { title: 'Services that call each other in circles', text: 'Generated microservices with duplicated tables or tangled calls. I simplify the service boundaries without changing what users see.' },
    ],
    process: ['Get access to the GitHub repository, the Leap project, Encore Cloud and any Stripe or Clerk accounts', 'Reproduce each issue and read the logs and traces behind it', 'Fix secrets and access control first, then auth and payments, then everything else', 'Deploy to Encore Cloud or your own AWS or GCP account and connect your domain', 'Hand over notes on what changed and how to keep building in Leap'],
    faqs: [
      { q: 'What does Leap build with?', a: 'Leap builds backends in Encore.ts, where each encore.service.ts file defines a service with its APIs, database connections and business logic, and Encore provisions the databases and endpoints.' },
      { q: 'Do I own the code from Leap?', a: 'Yes. Leap\'s docs say every app comes with GitHub integration, and its launch post says you can move to your regular editor through that integration and edit code by hand.' },
      { q: 'Can I deploy a Leap app to my own AWS or GCP account?', a: 'Yes. Leap deploys to a free Encore Cloud environment by default, and connecting your own AWS or GCP account requires an Encore Cloud Pro subscription, according to Leap\'s deployment docs.' },
      { q: 'How much does Leap cost?', a: 'At the time of writing, Leap\'s plans page lists a free tier with 15 monthly credits and a daily limit of 5, Pro plans from $30 a month for 100 credits up to $750 a month for 2,500, and Team plans from $500 of monthly credits.' },
      { q: 'Why does Clerk sign-in fail after I launch my Leap app?', a: 'Leap uses a Clerk development instance while you build, and its docs recommend creating a Production instance before public release, with its own keys and your real domain.' },
      { q: 'What does it cost to fix a Leap app?', a: 'Thomas Osayi fixes one bug from $60, handles up to three fixes plus a small feature from $200, and takes an app whose core features already work to launch from $600.' },
    ],
    guide: `## What does Leap build, and who owns the code?
Leap builds apps with real backends in Encore.ts, keeps every app connected to GitHub, and deploys to Encore Cloud or your own AWS or GCP account.
Leap comes from the team behind Encore, an open-source framework for backend services. In a Leap app, each encore.service.ts file defines a service with its APIs, database connections and business logic. Declaring a SQLDatabase in a service creates a database for it, with migrations loaded from a folder, and Encore provisions the database, HTTP endpoints and connections. Services call each other with type-safe calls, and tracing, metrics and logging are built in.
Leap's docs say every app comes with GitHub integration and version control, and that you own your infrastructure and data when you deploy to your own cloud. Encore's launch post adds that changes work like pull requests, revisions work like commits, and you can move to your regular editor. From a repair point of view, that is excellent: the code is ordinary TypeScript in a public framework, and the traces show exactly which request failed and why.
## Why does my Leap app work in preview but fail when deployed?
Usually because something the preview had is missing in the deployed environment, most often secrets, data or a database migration that never ran cleanly.
Encore keeps secrets per environment, so an API key set for local development or preview does not automatically exist in production. The Stripe key, the Clerk secret key, the Resend key and any AI provider keys each need setting for the environment you deploy to. A migration that worked against an empty preview database can fail against real data. An endpoint that assumed a record always exists can crash on the first real user who does not have one.
I start with the deploy logs and Encore's traces, which show each request, the services it touched and the database queries it ran. That usually points straight at the cause. Leap's own debugging guide is worth reading too, but when the same error survives several prompts, reading the trace directly is faster and cheaper.
> Before you launch, list every secret your app uses and confirm each one is set for the production environment. It takes ten minutes and prevents the most common deploy failure.
## Can I deploy a Leap app to my own AWS or GCP account?
Yes. Leap deploys to a free Encore Cloud environment by default, and you can connect your own AWS or GCP account with an Encore Cloud Pro subscription.
Leap's deployment docs say the built-in hosting comes with usage limits, which you remove by deploying to your own cloud, and that Encore Cloud handles CI/CD and provisioning in your account. Encore's launch post also mentions packaging an app as a Docker container to run anywhere.
Moving to your own cloud is often the right step once real users arrive, because the bill, the data and the logs then sit in accounts you control. I connect the account, check that databases and secrets come across, run the migrations, test every main flow on the new environment and only then point your domain at it.
## Why does sign-in break after I launch my Leap app?
Because Leap sets up Clerk on a development instance while you build, and production needs its own instance with its own keys and your real domain.
Leap's authentication tutorial describes the setup: a Clerk provider on the client, server routes or middleware that verify the session with the secret key, and protected routes that check for a signed-in user. It also recommends creating a Production instance in Clerk before public release. Development instances behave differently from production ones, so an app can work perfectly in preview and fail the moment real users arrive on your domain.
The fix is a Clerk Production instance, the production keys set as secrets for the production environment, your domain configured in Clerk and every protected endpoint checking the session on the server, not only hiding buttons in the interface. I test sign-up, sign-in, sign-out and password reset on the live domain, then try to call protected endpoints without a session to confirm they refuse.
## Why do Stripe payments go through but the app never updates?
Because the part that tells your app a payment succeeded is a webhook, and it is often pointed at the wrong environment, using the wrong secret or not handling repeats.
Leap's Stripe page says it adds your API keys as secrets and generates the integration, including webhook verification. In practice the trouble starts after deploy: the webhook in Stripe still points at a preview URL, the production environment has the test mode webhook secret, or the handler grants access twice when Stripe retries an event. Any of those means a customer pays and nothing unlocks, or unlocks twice.
I set the webhook endpoint for the production URL, put the live signing secret in production secrets, make the handler safe to run twice for the same event, and run a real low-value purchase end to end. My post on Stripe payment went through but your app did not update covers the general pattern.
## What does Leap cost, and when is a developer cheaper?
At the time of writing, Leap's plans page lists a free tier with 15 monthly credits and a daily limit of 5, Pro plans from $30 a month for 100 credits up to $750 a month for 2,500 credits, and Team plans from $500 of monthly credits.
Pro adds no daily limits and custom domains. Deploying to your own AWS or GCP account also needs an Encore Cloud Pro subscription, which is billed separately from Leap credits. Credits are good value for generating services and screens. They get expensive when a single deploy error eats a day of prompts.
Signs it is time for a developer:
- Deploys fail and the error keeps coming back
- Sign-in or payments work in preview but not on your domain
- You need to move to your own cloud before real users arrive
- Services have grown tangled and every change breaks another one
## The bottom line
Leap gives you something most AI builders do not: a real backend in a mainstream open-source framework, GitHub from day one and a path to your own cloud. What it leaves for a person is the production side: secrets per environment, a production Clerk instance, verified Stripe webhooks and a clean move off the built-in hosting. One stubborn bug fits the Quick Fix, a few fixes plus a small feature fit Fix Plus Features, and an app whose core works but needs a proper launch fits Finish and Launch. If you also tried other builders, the fix your Bolt app page covers a front-end-first workflow for comparison.`,
  },
];
