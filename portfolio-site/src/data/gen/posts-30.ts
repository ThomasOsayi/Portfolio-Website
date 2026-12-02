// Generated articles, batch 30 (Dec 2 2026). Prices come only from the packages in seo.ts.
import type { Post } from '../seo';

const d = '2026-12-02';

export const postsGen30: Post[] = [
  {
    slug: 'better-auth-vs-clerk',
    title: 'Better Auth vs Clerk for a SaaS: cost, control, organizations and which to pick',
    description: 'Better Auth vs Clerk for a Next.js SaaS: current Clerk pricing, what Better Auth costs to run, organizations, SSO, lock-in, and an honest pick per reader.',
    date: d,
    keywords: ['Better Auth vs Clerk', 'Better Auth', 'Clerk pricing', 'Clerk alternative open source', 'Next.js authentication library'],
    service: 'saas-mvp-development',
    shortAnswer: 'Clerk is a hosted auth service with polished prebuilt screens and a free tier up to 50,000 monthly retained users, so it is the fastest route to a working login. Better Auth is an open source TypeScript library that stores users in your own database, so it costs nothing per user and gives you full control, in exchange for more setup and more responsibility.',
    takeaways: [
      'Clerk charges per monthly retained user above the included amount, while Better Auth has no per-user fee because it runs inside your app and database.',
      'At the time of writing, Clerk Pro is $25 a month and includes 50,000 monthly retained users per app, with organizations beyond 100 active ones needing a $100 a month add-on.',
      'Better Auth keeps users, sessions and organizations in your own Postgres or other database, which makes queries, joins and data export simple.',
      'Clerk is faster to a polished sign-in on day one; Better Auth is cheaper and more flexible once you have many organizations or unusual auth rules.',
      'Moving off either later is possible but painful, so pick based on where your product will be in a year, not only on launch week.',
    ],
    faqs: [
      { q: 'Is Better Auth free?', a: 'The library itself is open source and free to use, so your costs are the database and hosting you already pay for, plus any email or SMS provider you connect.' },
      { q: 'How much does Clerk cost for a small SaaS?', a: 'At the time of writing, Clerk has a free Hobby plan and a $25 a month Pro plan, each including 50,000 monthly retained users per app, with users who never return after their first day not billed.' },
      { q: 'Does Better Auth support organizations and teams?', a: 'Yes, it has an organization plugin for multi-tenant apps, plus plugins for two-factor authentication, passkeys, SSO and API keys.' },
      { q: 'Can I migrate from Clerk to Better Auth later?', a: 'Yes, but you need to export users, handle password hashes or force resets, and rewrite every place your code reads the session, so it is a real project rather than a config change.' },
      { q: 'Can Thomas Osayi set up auth for my SaaS?', a: 'Yes, auth is part of the SaaS MVP package from $1,200 over about 21 days, which also covers the dashboard, database and payments.' },
    ],
    sources: [
      { title: 'Clerk pricing', publisher: 'Clerk', url: 'https://clerk.com/pricing' },
      { title: 'Better Auth 1.7 release', publisher: 'Better Auth', url: 'https://better-auth.com/blog/1-7' },
      { title: 'Better Auth changelog', publisher: 'Better Auth', url: 'https://better-auth.com/changelog' },
    ],
    body: `When I start a SaaS build, auth is the first real decision, because everything else (roles, billing, the database schema) hangs off the user and organization model you choose. In 2026 the two names founders ask me about most for Next.js are Clerk and Better Auth. They solve the same problem from opposite directions: Clerk runs auth for you as a hosted service, and Better Auth is a library that runs inside your own app.
If you are also weighing Supabase Auth or Firebase Auth, I covered those in "Clerk vs Supabase Auth vs Firebase Auth for a SaaS MVP: cost, trade-offs and picks". This post goes deeper on just Better Auth and Clerk: what each costs at the time of writing (checked on December 2, 2026), how setup feels, how organizations and SSO work, what lock-in looks like, and which one I would pick for different kinds of founders.
## What is the actual difference between Better Auth and Clerk?
Clerk is a hosted identity service, and Better Auth is an open source TypeScript library that you install and run yourself.
With Clerk, your users live in Clerk's system. You drop in their components, protect routes with their helper, and read the current user from their SDK. Password hashing, email verification, sign-up bot protection and sessions are their job, and a dashboard lets you manage users and social logins without code.
With Better Auth, your users live in your database. You install the package, point it at your database through an adapter (it ships adapters for Prisma, Drizzle, Kysely and MongoDB, among others), run a migration that creates user, session, account and verification tables, and mount a route handler at /api/auth. You build or copy the sign-in screens yourself. Features like two-factor, passkeys, organizations and SSO come as plugins you add to the config.
That single difference drives everything else. Clerk trades control for speed and convenience. Better Auth trades setup time for ownership and zero per-user cost.
## How much does Clerk cost at the time of writing?
Clerk is free up to 50,000 monthly retained users per app, then $25 a month on Pro, with extra charges for growth in users, organizations and enterprise SSO.
Here is what the Clerk pricing page lists at the time of writing:
- Hobby: free, 50,000 monthly retained users per app, up to 3 dashboard seats, no MFA and no enterprise SSO.
- Pro: $25 a month ($20 billed annually), 50,000 monthly retained users included, then $0.02 per user from 50,001 to 100,000, with lower volume tiers after that. MFA is included, and one SSO connection is included, then $75 a month each.
- Business: $300 a month ($250 billed annually), with 10 dashboard seats and the same user pricing as Pro.
- Enterprise: custom pricing, with a 99.99% uptime SLA and HIPAA compliance with a BAA.
Two details matter more than the headline price. First, Clerk bills on monthly retained users, and a user only counts if they come back at least 24 hours after signing up, so sign-ups that never return are not billed. Second, organizations: every plan includes 100 monthly retained organizations per app, with up to 20 members each. Past that, you need the B2B Authentication Enhanced add-on at $100 a month ($85 annually), which includes 100 organizations and then charges $1 a month each from 101 to 1,000.
> If you are building B2B software where every customer is a team, model the organization count, not just the user count. That is the line that grows first.
## What does Better Auth cost to run?
Better Auth has no license fee or per-user charge, so the cost is the database rows, the hosting you already pay for, and the email or SMS service that sends verification codes.
In practice that means a few extra tables in the Postgres you already have, plus a transactional email provider, and for most MVPs both are already in the budget.
The real cost is time. You own the sign-in UI, the email templates, the rate limiting on login routes (I wrote about that in "Rate limiting a Next.js API: Upstash, Vercel WAF, Redis or database counters"), the session cookie settings, and the upgrade path when a new version lands. Better Auth moves quickly. At the time of writing the latest release in the changelog is v1.7.29 from November 28, 2026, and the 1.7 release in August 2026 included breaking changes to how external accounts are linked. That is healthy for an active project, but it means someone has to read release notes and test upgrades.
## Better Auth vs Clerk: each option on its own terms
Both are good tools with different centers of gravity, so here is each one with who it suits, what it costs and where it falls short.
### Clerk
- Best for: founders who want a polished, secure login in a day, consumer apps with lots of sign-ups who never return, and teams with no backend engineer.
- Cost range: $0 on Hobby; $25 to $300 a month for Pro or Business at small scale, plus $100 a month if you need more than 100 active organizations, plus $75 a month per extra SSO connection.
- Pros: prebuilt components that look finished, a user management dashboard, bot protection on sign-up, MFA on Pro, organizations and invitations out of the box, and good Next.js App Router support.
- Cons: your user data lives with a vendor, per-organization pricing can climb for B2B products with many small customers, and customizing flows beyond what the components allow takes work.
### Better Auth
- Best for: B2B SaaS with many organizations, products that need unusual auth rules, teams that want users in the same database as everything else, and founders sensitive to per-user pricing.
- Cost range: $0 for the library; your database and email provider costs, plus developer time to build screens and maintain upgrades.
- Pros: users and sessions are rows you can join against, no per-user or per-organization fee, plugins for organizations, two-factor, passkeys, SSO (including SAML), SCIM, API keys and Stripe, and it runs in Next.js, Expo and other frameworks.
- Cons: you build the UI, you own security configuration and upgrades, and the release pace means more breaking changes to track than a hosted API.
## Which is faster to set up in a Next.js app?
Clerk is faster to a finished-looking sign-in, usually by a day or more, while Better Auth is faster to a sign-in that matches unusual requirements.
A typical Clerk setup in the App Router looks like this: create an application in the Clerk dashboard, add NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY and CLERK_SECRET_KEY to .env.local, wrap the app in ClerkProvider, add Clerk's helper to proxy.ts (the file Next.js 16 uses in place of middleware.ts) to protect routes, and render the SignIn component on a page. Social logins are toggles in the dashboard. You can have Google sign-in working on a preview deployment the same afternoon.
A typical Better Auth setup: install the package, create lib/auth.ts with your database adapter and the providers you want, set BETTER_AUTH_SECRET and BETTER_AUTH_URL, run the CLI to generate or apply the schema, mount the handler at app/api/auth/[...all]/route.ts, create a client in lib/auth-client.ts, and then build your sign-in and sign-up forms. The forms are where the time goes, along with email verification and password reset templates.
On TheHoopGang creator portal, the creator sign-in screen is one page in a much larger flow that starts with an application and a verified email. Screens like this look simple, but the edge cases (expired links, wrong provider, an email already in use) are where a hosted service saves you hours.
![The creator sign-in screen on TheHoopGang creator portal.](/shots/hoopgang-login.jpg)
## How do organizations, roles and SSO compare?
Both support organizations, member roles and invitations, but Clerk charges as organizations grow while Better Auth stores them as ordinary tables at no extra cost.
In Clerk, an organization is a first-class object with members, roles and invitations, and the prebuilt OrganizationSwitcher component handles switching. The 100 free organizations count only organizations with at least two members where at least one member was active that month, which is generous for an early product. A B2B tool with 400 small customer teams, though, needs the $100 a month add-on plus $1 per organization above 100.
In Better Auth, the organization plugin adds organization, member and invitation tables to your database, with roles and permissions you define in code. Because those tables sit next to your projects and invoices, a query like "every project in organizations on the paid plan" is a single join. That is the main reason I lean toward Better Auth for B2B products, and it ties into data layout decisions I describe in "Multi-tenant Postgres for SaaS: row level security, schemas or separate databases".
For enterprise SSO, Clerk Pro includes one SAML or OIDC connection and charges $75 a month for each additional one at the time of writing. Better Auth has an SSO package with SAML support, including certificate rotation added in 1.7, and you pay nothing per connection, but you are the one debugging an identity provider's metadata when a customer's IT team configures it wrong.
## What does lock-in look like with each?
Clerk lock-in is mostly about data and code, and Better Auth lock-in is mostly about code, because your users already sit in your own database.
Leaving Clerk means exporting users, deciding how to handle passwords (import hashes or force a reset), mapping Clerk user IDs to new IDs, and replacing every call that reads the session. That last part is the big one in a mature codebase.
Leaving Better Auth means replacing the library, but the user rows, password hashes and organization tables are already yours. That is a meaningfully easier exit.
> Whichever you choose, never use the auth provider's user ID as the foreign key across your whole schema. Keep your own users table and reference that.
## A worked example: auth for a B2B scheduling MVP
For a made-up example, picture a scheduling tool for cleaning companies: each company is an organization with an owner, dispatchers and field staff, and the founder expects 300 paying companies within a year, each with three to eight users.
With Clerk, users are not the issue: roughly 300 companies times six users is under 2,000 monthly retained users, well inside the included 50,000. Organizations are the issue. Three hundred active organizations is past the 100 included, so the bill at the time of writing would be Pro at $25 a month plus the B2B add-on at $100 a month plus about $200 a month for organizations 101 to 300, so roughly $325 a month before any SSO. That is fine for a business charging each company $50 a month, but it is a cost that scales with customers.
With Better Auth, the auth bill is effectively zero, and the organization, member and invitation tables sit in the same Postgres as jobs and schedules. The trade-off is about two to four extra days of build time for sign-in screens, invitation emails, role checks and testing, plus a few hours each quarter for upgrades.
For this founder I would pick Better Auth, because the product is organization-heavy and the data model benefits from owning those tables. For a consumer app with the same user count and no organizations, I would pick Clerk without much debate.
## Which should you pick?
Pick Clerk when speed and polish matter most and your growth is in users rather than organizations; pick Better Auth when you are B2B, organization-heavy or want your users in your own database.
- Non-technical founder validating an idea: Clerk. You get a secure, good-looking login without anyone owning auth code.
- Consumer app or marketplace with many one-time sign-ups: Clerk, because users who never return are not billed and the free tier is large.
- B2B SaaS with many small customer teams: Better Auth, because organization pricing is where Clerk costs grow and owning those tables helps your queries.
- Product with unusual rules (custom roles per organization, API keys for customers, device login for a CLI): Better Auth, since its plugins and code-first config bend further.
- Team that needs a HIPAA BAA from the auth vendor: Clerk Enterprise lists one; with Better Auth, the obligations sit with your own database and hosting providers instead. This is general information, not legal advice.
## The bottom line
Clerk and Better Auth are both solid choices in 2026, and the right one depends on your growth shape. Clerk gets you a secure, polished login fastest and charges as users and organizations grow. Better Auth costs nothing per user, keeps every auth table in your own database and fits organization-heavy B2B products, but you build the screens and own the upgrades. Model your organization count, decide who maintains the code, and keep your own users table either way so the choice stays reversible. If you want it built for you, auth, roles, the dashboard, the database and Stripe are all part of my SaaS MVP package from $1,200 over about 21 days.`,
  },
  {
    slug: 'cloudflare-r2-vs-s3-vs-uploadthing',
    title: 'Cloudflare R2 vs S3 vs UploadThing for file uploads: storage, egress and which to pick',
    description: 'Cloudflare R2 vs S3 vs UploadThing for app file storage: current storage and egress prices, Next.js upload flows, Supabase and Firebase notes, and a pick per reader.',
    date: d,
    keywords: ['Cloudflare R2 vs S3', 'Cloudflare R2 vs S3 vs UploadThing', 'UploadThing pricing', 'S3 egress cost', 'file storage for Next.js app'],
    service: 'saas-mvp-development',
    shortAnswer: 'Cloudflare R2 and Amazon S3 both store files through the same S3 API, but R2 charges nothing for egress while S3 charges per GB served after a small free allowance, so R2 is usually cheaper for apps that serve a lot of files. UploadThing is a managed upload service on top of storage that trades some flexibility for the fastest setup in a Next.js app.',
    takeaways: [
      'At the time of writing, R2 Standard storage is $0.015 per GB-month with free egress, while S3 Standard in us-east-1 is $0.023 per GB-month with internet egress around $0.09 per GB after the first 100 GB.',
      'Egress, not storage, decides most file storage bills once users are viewing images or downloading files at volume.',
      'UploadThing gives you a typed upload route and React components in an afternoon, with plans from free up to $25 a month for 250 GB at the time of writing.',
      'Supabase Storage and Firebase Storage make sense when you already use that platform, because files share its auth and access rules.',
      'Whatever you pick, upload directly from the browser to storage with signed URLs or a managed route, and never stream large files through a serverless function.',
    ],
    faqs: [
      { q: 'Is Cloudflare R2 cheaper than S3?', a: 'For most apps that serve files to users, yes, because at the time of writing R2 has free egress and a lower per-GB storage price, while S3 charges for data transferred out to the internet.' },
      { q: 'Is R2 compatible with the AWS S3 SDK?', a: 'Yes, R2 exposes an S3-compatible API, so you can use the AWS SDK with an R2 endpoint and R2 access keys for uploads and signed URLs.' },
      { q: 'How much does UploadThing cost?', a: 'At the time of writing, UploadThing has a free plan with 2 GB, a $10 a month plan with 100 GB, and a $25 a month usage-based plan with 250 GB included and $0.08 per GB after that.' },
      { q: 'Should I use Supabase Storage instead?', a: 'If your app already runs on Supabase, its storage is a sensible default because files use the same auth and row level security, and the Pro plan includes 100 GB of storage at the time of writing.' },
      { q: 'Can Thomas Osayi add file uploads to my app?', a: 'Yes, uploads with signed URLs, size limits and access rules are part of a SaaS MVP build, which starts from $1,200 over about 21 days.' },
    ],
    sources: [
      { title: 'R2 pricing', publisher: 'Cloudflare', url: 'https://developers.cloudflare.com/r2/pricing' },
      { title: 'Amazon S3 pricing', publisher: 'Amazon Web Services', url: 'https://aws.amazon.com/s3/pricing/' },
      { title: 'AWS S3 Pricing Explained (2026): Storage, Requests and Data Transfer Costs', publisher: 'Upstash', url: 'https://upstash.com/blog/aws-s3-pricing-explained-2026' },
      { title: 'UploadThing pricing', publisher: 'UploadThing', url: 'https://uploadthing.com/pricing' },
      { title: 'Supabase pricing', publisher: 'Supabase', url: 'https://supabase.com/pricing' },
    ],
    body: `Almost every SaaS ends up storing files: profile photos, PDFs, invoices, product images, video clips, CSV imports. The storage choice feels small at the start, because a few gigabytes cost pennies anywhere. It stops feeling small the month your app starts serving those files to thousands of people and the bill shows a line for data transfer you never thought about.
This post compares Cloudflare R2, Amazon S3 and UploadThing for a web app, with a note on Supabase Storage and Firebase Storage for apps already on those platforms. Prices are as listed on each vendor's pricing page at the time of writing (checked December 2, 2026). I cover how uploads actually work in Next.js, a worked cost example, the mistakes I see most, and which option I would pick for different founders.
## What is the real difference between R2, S3 and UploadThing?
R2 and S3 are object storage services you build on directly, while UploadThing is a managed upload layer that handles the upload flow for you.
Amazon S3 is the original object storage service and the API most tools speak. You create a bucket, generate access keys with IAM, and your server signs upload and download URLs. It has many storage classes, lifecycle rules, event notifications and deep integration with the rest of AWS.
Cloudflare R2 is object storage that speaks the same S3 API, so the AWS SDK works against it once you change the endpoint and keys. Its headline difference is pricing: no charge for egress, meaning data served from R2 to the internet. It also connects naturally to Cloudflare Workers and custom domains on Cloudflare.
UploadThing sits a layer above. You define a file router in your app that says which file types and sizes each upload slot accepts and what to do when an upload finishes, and its React components and hooks handle the browser side. You do not manage buckets, IAM policies or CORS settings yourself.
## How much does each option cost at the time of writing?
R2 is the cheapest of the three for apps that serve files heavily, S3 is cheap to store in but charges for egress, and UploadThing is a flat monthly plan with included storage.
### Cloudflare R2
- Best for: apps that serve lots of images, downloads or media to users, and teams already using Cloudflare.
- Cost range: free up to 10 GB-month of Standard storage, 1 million Class A operations and 10 million Class B operations a month. After that, $0.015 per GB-month for Standard storage, $0.01 for Infrequent Access, $4.50 per million Class A operations (writes and lists) and $0.36 per million Class B operations (reads). Egress to the internet is free.
- Pros: free egress, S3-compatible API, simple pricing, custom domains and caching through Cloudflare.
- Cons: fewer advanced features and integrations than S3, and you still build the upload flow, signed URLs and CORS configuration yourself.
### Amazon S3
- Best for: teams already on AWS, apps that process files inside AWS (Lambda, transcoding, analytics), and anyone needing S3's lifecycle rules and storage classes.
- Cost range: S3 Standard in US East is listed at about $0.023 per GB-month for the first 50 TB, $0.005 per 1,000 PUT requests and $0.0004 per 1,000 GET requests. Data transferred out to the internet is free for the first 100 GB a month across AWS, then about $0.09 per GB for the first 10 TB.
- Pros: the most mature ecosystem, every tool supports it, fine-grained IAM, events that trigger processing, and many storage classes for archives.
- Cons: egress costs grow with traffic, IAM policies are easy to get wrong, and the pricing page takes real effort to model.
### UploadThing
- Best for: Next.js founders who want uploads working today without touching buckets or IAM.
- Cost range: free with 2 GB shared across apps, $10 a month for 100 GB, or $25 a month usage-based with 250 GB included and $0.08 per GB after that. The pricing page does not list a separate bandwidth fee at the time of writing.
- Pros: a typed file router, ready React components, file type and size limits in one place, private files and regions on paid plans.
- Cons: another vendor between you and your files, less control over storage layout and processing, and costs per GB stored above R2 or S3 rates at larger scale.
## Why does egress decide the bill?
Because files are usually stored once but downloaded many times, the per-GB price of serving them outgrows the storage price quickly.
Imagine a product photo of 500 KB. Storing it costs a fraction of a cent a month anywhere. Show it to 10,000 visitors and you have served 5 GB. Do that for a catalog of 2,000 images across a busy month and you are into terabytes of transfer. On S3, transfer past the free 100 GB is billed per GB. On R2, it is not billed at all.
Two caveats keep this honest. First, if you put a CDN in front of S3, such as CloudFront, the pricing changes and caching reduces how often S3 itself serves the file, so model the full path rather than S3 alone. Second, R2 still charges for operations, so an app that reads millions of tiny files can see Class B charges even with free egress. For typical SaaS uploads (documents, avatars, images), egress is the line that moves.
> Before choosing, estimate monthly GB served, not just GB stored. Multiply average file size by expected views per file. That one number usually picks the provider for you.
## How do uploads work in a Next.js app with each one?
With R2 and S3 you sign a short-lived upload URL on the server and the browser uploads directly to the bucket; with UploadThing the library does that handshake for you.
For R2 or S3, the flow I use looks like this:
- The browser asks a route handler, say app/api/uploads/route.ts, for permission to upload a file, sending the name, type and size.
- The server checks the session, validates type and size, builds a key such as org_123/invoices/uuid.pdf, and returns a presigned PUT URL that expires in a few minutes.
- The browser uploads straight to the bucket with that URL, then tells your API the upload finished, and you save the key in your database.
- Downloads of private files use a presigned GET URL generated after another permission check.
For R2 you create an API token with object read and write permission, use the account's S3 endpoint with the AWS SDK, and add a CORS rule on the bucket allowing PUT from your domain. Missing CORS is the most common reason the upload fails in the browser while working from a script.
For UploadThing, you create a file router in app/api/uploadthing/core.ts, declare slots like imageUploader with maxFileSize and maxFileCount, add a middleware function that checks the user, and an onUploadComplete callback that saves the file record. Then render its UploadButton or UploadDropzone. It is genuinely quick.
Never send the file body through your own serverless function. Vercel functions have request body limits and time limits, and you pay for the function time while bytes trickle in.
## What about Supabase Storage and Firebase Storage?
If your app already runs on Supabase or Firebase, their storage is usually the right first choice, because files share the same auth and access rules as the rest of your data.
Supabase Storage uses Postgres row level security policies on the storage objects table, so "users can read files in their organization's folder" is a policy you write once. At the time of writing, the Free plan includes 1 GB of storage and 5 GB of egress, and Pro (from $25 a month) includes 100 GB of storage, then $0.0213 per GB, and 250 GB of egress, then $0.09 per GB uncached or $0.03 per GB for cached egress. If uploads fail with policy errors, "Supabase storage upload not working? Fix RLS, bucket, size and file type errors" walks through the fixes.
Firebase Storage uses security rules that can read the user's auth token. On the Blaze plan, the default firebasestorage.app bucket includes 5 GB-months of storage, 100 GB a month of downloads, 5,000 upload operations and 50,000 download operations at no cost, then Google Cloud Storage pricing applies, and those no-cost amounts only apply in us-central1, us-west1 and us-east1. The pricing page lists Cloud Storage as not applicable on the free Spark plan.
NOM, the React Native food discovery app I built with Expo and Firebase, is a good example of where staying inside one platform pays off: camera uploads go to Firebase Storage and the same signed-in user and rules protect them.
![NOM, a food discovery app I built in React Native, Expo and Firebase, with camera uploads for restaurant photos.](/work/nom-poster.jpg)
## A worked example: 200 GB stored, 2 TB served a month
As an illustration, take a made-up course platform that stores 200 GB of PDFs and images and serves 2 TB a month to students, ignoring request charges to keep it readable.
- R2: about 190 GB billable after the free 10 GB, at $0.015, is roughly $2.85 a month. Egress is free. Total around $3 a month plus operations.
- S3 without a CDN: 200 GB at $0.023 is about $4.60. Egress of 2,000 GB minus the free 100 GB is 1,900 GB at about $0.09, roughly $171. Total around $176 a month.
- UploadThing: the $25 usage-based plan includes 250 GB, so 200 GB fits. The pricing page lists no separate bandwidth charge at the time of writing, so check their terms for heavy download volumes.
- Supabase Pro: 100 GB over the included amount at $0.0213 is about $2.13 on top of the $25 plan. Egress of 1,750 GB over the included 250 GB costs about $157 uncached or about $52.50 if served from the cache.
The point is not the exact dollars, which will move. It is the shape: once serving volume dwarfs stored volume, free egress changes the bill by an order of magnitude.
## What mistakes should you avoid with file uploads?
Most upload problems come from trusting the browser, skipping access checks on downloads, or making buckets public by default.
- Making the whole bucket public because signed URLs felt complicated. Invoices and ID documents end up indexable.
- Trusting the client's content type. Check the type and size on the server before signing, and set a size limit on the signed URL or route.
- Using the original filename as the key. Use your own key with a UUID so names cannot collide or be guessed.
- Forgetting CORS on R2 or S3, then debugging an opaque browser error for an hour.
- Saving the file URL instead of the key. Store the key and generate URLs when needed, so you can switch domains or providers later.
- Never deleting files when a record or tenant is deleted, which leaves orphaned storage and personal data behind.
## Which should you pick?
Pick R2 for apps that serve a lot of files, S3 if you live in AWS, UploadThing if you want the fastest Next.js setup, and your platform's own storage if you are already on Supabase or Firebase.
- Non-technical founder on a deadline with a Next.js app: UploadThing. It is the least code and the fewest ways to misconfigure access.
- SaaS serving images, media or downloads at volume: Cloudflare R2, because free egress keeps the bill flat as usage grows.
- Team already on AWS or processing files with Lambda: S3, and put CloudFront in front if files are public and popular.
- App built on Supabase or Firebase: start with their storage, and move heavy public media to R2 later if egress grows.
## The bottom line
R2 and S3 share an API, so the main difference for most apps is egress: R2 does not charge for it and S3 does. UploadThing buys you speed and a clean upload flow for a flat monthly price. Supabase and Firebase storage are the natural choice inside those platforms. Estimate GB served before you choose, upload directly from the browser with signed URLs, and store keys rather than URLs so you can move later. If you want this built properly from the start, file uploads with access rules are part of my SaaS MVP package from $1,200.`,
  },
  {
    slug: 'rate-limiting-nextjs-api',
    title: 'Rate limiting a Next.js API: Upstash, Vercel WAF, Redis or database counters',
    description: 'How to add rate limiting to a Next.js API: why it matters for abuse, AI costs and logins, Upstash vs Vercel WAF vs Redis, where to check, keys, and 429 responses.',
    date: d,
    keywords: ['rate limiting Next.js API', 'Next.js rate limit', 'Upstash Ratelimit', 'Vercel WAF rate limiting', '429 Too Many Requests'],
    service: 'saas-mvp-development',
    shortAnswer: 'To rate limit a Next.js API, count requests per key (an IP address or a user ID) in a fast shared store such as Upstash Redis, check the count at the top of each route handler or server action, and return a 429 status with a Retry-After header when the limit is hit. For broad protection by IP before requests reach your code, add a Vercel WAF rate limiting rule as well.',
    takeaways: [
      'Rate limits protect three things: your AI and email bills, your login and sign-up forms from brute force and spam, and your database from runaway scripts.',
      'Counters must live in a shared store like Redis, because serverless functions do not share memory between instances.',
      'Vercel WAF rate limiting is available on all plans at the time of writing and blocks traffic by IP or JA4 digest before it reaches your functions.',
      'Key by user ID for signed-in features and by IP for anonymous routes like login, and use both on expensive endpoints.',
      'Return 429 with a Retry-After header and a clear message so your own frontend can back off gracefully.',
    ],
    faqs: [
      { q: 'Can I rate limit in memory in a Next.js API route?', a: 'Not reliably on serverless hosting, because each function instance has its own memory and instances come and go, so counts reset and are never shared across instances.' },
      { q: 'Is Vercel WAF rate limiting free?', a: 'At the time of writing it is available on all plans, with Hobby including one rule and 1,000,000 allowed requests, and Pro priced by usage per region.' },
      { q: 'How much does Upstash cost for rate limiting?', a: 'At the time of writing, Upstash Redis has a free tier of 500,000 commands a month and pay as you go pricing of $0.20 per 100,000 commands, and a fixed window check uses two or three commands.' },
      { q: 'What status code should a rate limited request return?', a: 'Return 429 Too Many Requests with a Retry-After header in seconds, and a short JSON body your frontend can show to the user.' },
      { q: 'Can Thomas Osayi add rate limiting to my app?', a: 'Yes, as part of a Fix Plus Features job from $200 for an existing app, or built in from the start in the SaaS MVP package from $1,200.' },
    ],
    sources: [
      { title: 'Ratelimit algorithms', publisher: 'Upstash', url: 'https://upstash.com/docs/redis/sdks/ratelimit-ts/algorithms' },
      { title: 'Ratelimit costs', publisher: 'Upstash', url: 'https://upstash.com/docs/redis/sdks/ratelimit-ts/costs' },
      { title: 'Upstash Redis pricing', publisher: 'Upstash', url: 'https://upstash.com/pricing/redis' },
      { title: 'WAF Rate Limiting', publisher: 'Vercel', url: 'https://vercel.com/docs/vercel-firewall/vercel-waf/rate-limiting' },
      { title: 'Usage and pricing for Vercel WAF', publisher: 'Vercel', url: 'https://vercel.com/docs/vercel-firewall/vercel-waf/usage-and-pricing' },
    ],
    body: `Most apps I am asked to fix have no rate limiting at all. Nothing goes wrong for months, and then one day a script finds the sign-up form, or someone loops the AI endpoint, and the founder wakes up to a provider bill or a database full of junk accounts. Rate limiting is one of the cheapest pieces of insurance you can add to a Next.js app, and it takes an afternoon, not a sprint.
This guide covers why you need it, the four realistic ways to do it (Upstash Ratelimit, Vercel WAF rules, your own Redis, and database counters), where the check belongs in the App Router, what to key on, and how to respond. Vendor limits and prices are as listed in their docs at the time of writing (checked December 2, 2026).
## Why does a Next.js API need rate limiting?
Because every public endpoint can be called in a loop, and some of those calls cost you money, spam your users or let someone guess passwords.
The three cases I see most:
- AI API cost. A route that calls a language model or image model costs real money per request. Without a per-user limit, one bad actor or one buggy client can run up hundreds of dollars overnight.
- Login and sign-up abuse. A login route without limits invites credential stuffing and password guessing. A sign-up or contact form without limits fills your database with fake accounts and burns your email sending reputation with bounces.
- Runaway scripts and scrapers. Even friendly traffic, like a customer's integration with a retry bug, can hammer an expensive query until your database slows down for everyone.
Rate limiting does not replace authentication, validation or bot protection. It caps the damage when those are bypassed or when legitimate clients misbehave. I treat it as part of the launch checklist alongside the items in "API key exposed in your frontend? Which keys are safe and how to fix the rest".
## Why can't I just count requests in memory?
Because on serverless hosting each function instance has its own memory, and instances start, stop and scale independently, so an in-memory counter is neither shared nor durable.
A Map in a route file looks like it works in development, where one Node process handles everything. On Vercel, ten concurrent requests may hit ten instances, each with a count of one. A cold start resets everything. That is why every real approach stores counters somewhere shared: Redis, the edge network, or your database.
## What are the options for rate limiting in Next.js?
There are four practical options, and most production apps combine an edge rule with an application-level limiter.
### Upstash Ratelimit
Upstash publishes an open source library, @upstash/ratelimit, that runs on top of their serverless Redis over HTTP, which suits serverless and edge runtimes. You create a limiter such as Ratelimit.slidingWindow(10, "10 s") and call limit(identifier) at the top of a route. The docs describe three algorithms: fixed window (cheapest, but bursts can slip through at window boundaries), sliding window (smooths the boundary problem at higher cost) and token bucket (allows controlled bursts, more computation). Per the Upstash cost docs, a fixed window check uses three Redis commands on the first call and two after that, and an in-runtime cache can reject an already-blocked identifier without calling Redis at all. At the time of writing, Upstash Redis is free up to 500,000 commands a month, then $0.20 per 100,000 commands on pay as you go.
### Vercel WAF rate limiting
Vercel's firewall can rate limit before your code runs. At the time of writing it is available on all plans. Hobby allows one rate limit rule per project with 1,000,000 allowed requests included, Pro allows 40 rules with usage-based regional pricing, and both use a fixed window between 10 seconds and 10 minutes keyed on IP or JA4 digest. Token bucket and custom header keys are Enterprise features. The default action is 429, with Log, Deny (403) and Challenge as alternatives. Vercel notes counters are tracked per region, so a client hitting several regions can exceed a single region's limit. Traffic the WAF blocks does not count toward CDN requests or data transfer.
### Your own Redis
If you already run Redis (on Railway, Render, a VPS or a managed provider), you can implement the same algorithms with INCR and EXPIRE, or use a library built for ioredis. This makes sense when you already pay for Redis and run long-lived servers. On serverless, watch connection counts, a problem I cover in "Too many connections in Postgres on serverless", which applies to TCP Redis clients too.
### Database counters
For low-traffic endpoints, a table with key, window_start and count, updated with an upsert, works. It is free if you already have Postgres. It is slow compared with Redis and adds write load, so I use it only for things like "five password reset emails per account per hour", where the volume is tiny and the audit trail is useful.
## Where should the rate limit check go in the App Router?
Put the check at the top of each route handler or server action that does expensive or sensitive work, and use the proxy file only for coarse, cheap checks.
- Route handlers: in app/api/generate/route.ts, call the limiter first, before parsing a large body or calling any external API. This is where most limits belong.
- Server actions: they are public POST endpoints even though they look like function calls. A server action that sends email or calls an AI model needs the same check at its top. Read the user from the session inside the action, never from its arguments.
- proxy.ts (named middleware.ts before Next.js 16): it runs before matching routes, so it is tempting to put everything there. It is fine for a cheap IP-based limit on /api paths, but it does not know about your business logic, and it runs on every matched request, which adds Redis calls you may not need.
- Vercel WAF: in front of all of it, for broad IP-based protection of paths like /api/auth or /api/contact, configured in the dashboard with no code.
> Start the WAF rule in Log mode for a few days. It records what would have been limited without blocking anyone, so you can pick a threshold from real traffic instead of guessing.
## Should you key the limit by IP address or user ID?
Use user ID for anything a signed-in user does, IP for anonymous routes, and both for expensive endpoints.
IP keys are the only option before someone logs in, so login, sign-up, password reset and contact forms are limited by IP. The weakness is that many people can share one IP (offices, schools, mobile carriers), and attackers rotate through many IPs. Keep IP limits generous enough not to lock out a whole office, and add a second limit keyed by the email address being attempted on login, which stops slow guessing against one account from many IPs.
User ID keys are fairer and harder to dodge for authenticated features. An AI endpoint keyed by user ID gives every user the same budget no matter where they connect from. For B2B products, a third key by organization ID caps a whole customer, which lines up with plan limits.
On Vercel, read the client IP from the x-forwarded-for header set by the platform, or use the ipAddress helper from @vercel/functions. Never trust an IP or user ID sent in the request body.
Public forms are the first place I look. The creator application on TheHoopGang portal, for example, starts from a verified email, and any public form like that is exactly the kind of endpoint that deserves a limit on how often one source can submit.
![The creator application start screen on TheHoopGang creator portal.](/shots/hoopgang-apply.jpg)
## What should a rate limited response look like?
Return HTTP 429 Too Many Requests with a Retry-After header in seconds and a short JSON body, so both browsers and your own client code know what happened.
A good response from a route handler includes:
- Status 429.
- Retry-After set to the seconds until the window resets. Upstash returns a reset timestamp you can convert.
- Optionally X-RateLimit-Limit, X-RateLimit-Remaining and X-RateLimit-Reset headers, which are a common convention, not a standard.
- A body like error: rate_limited with a human message such as "You have used your 20 generations for this hour. Try again in 12 minutes."
On the client, handle 429 explicitly: disable the button, show the message, and do not auto-retry in a tight loop, which is how many apps make their own limits worse. For login, keep the message vague enough not to confirm whether an account exists.
## A worked example: limits for an AI writing assistant
As an illustration, picture a made-up SaaS where signed-in users generate marketing copy through app/api/generate, the free plan allows 20 generations an hour, and the paid plan allows 200.
The layers I would add:
- A Vercel WAF rule on /api/auth paths: 30 requests per 60 seconds per IP, action 429. That blunts credential stuffing with no code.
- In app/api/generate/route.ts: read the session, return 401 if missing, then call a sliding window limiter keyed by user ID with a limit chosen by plan, 20 or 200 per hour. On failure, return 429 with Retry-After.
- A second limiter on the same route keyed by user ID at 5 per 10 seconds, which stops a stuck client from firing all 20 at once.
- On the login server action: a limiter keyed by IP at 10 per 15 minutes and another keyed by the submitted email at 5 per 15 minutes.
With Upstash, each generate call runs two limiters at two or three commands each. At 50,000 generations a month that is roughly 250,000 commands, inside the free tier at the time of writing. The AI provider bill it protects is far larger than the Redis bill. Setup time for this is about half a day including tests.
## What mistakes do people make with rate limiting?
The common mistakes are limiting in memory, limiting in the wrong place, and limits so tight that real users get blocked.
- Counting in a module-level variable on serverless, which silently does nothing in production.
- Running the limiter after the expensive work, such as after calling the model.
- Forgetting server actions, which bypass any check written only in API routes.
- Using one global limit for every endpoint instead of tight limits on expensive or sensitive routes.
- Trusting a user ID from the request body as the key.
- Never logging 429s, so you cannot tell whether limits are catching attackers or annoying customers.
If you built your app with an AI tool, these gaps are common. "How to review AI-generated code: a practical checklist" lists the other checks I run alongside this one.
## When should you get help?
Get help when an endpoint costs real money per call, when you have already seen abuse, or when limits need to follow plan tiers and billing.
Adding a limiter to a couple of routes in an existing app fits my Fix Plus Features package from $200 over about 5 days. If you are building a new product, rate limits by plan sit naturally inside the SaaS MVP package from $1,200, alongside auth, the dashboard, the database and payments.
## The bottom line
Rate limiting a Next.js API comes down to counting requests per key in a shared store and saying no politely. Use a Vercel WAF rule for cheap IP-based protection in front, Upstash Ratelimit or your own Redis inside route handlers and server actions for per-user limits, and database counters only for rare, low-volume actions. Key by user ID when you can and IP when you must, return 429 with Retry-After, and start new limits in log mode so you tune them from real traffic.`,
  },
  {
    slug: 'multi-tenant-postgres-saas',
    title: 'Multi-tenant Postgres for SaaS: row level security, schemas or separate databases',
    description: 'Multi-tenant Postgres for a SaaS: tenant_id with row level security vs schema per tenant vs database per tenant, plus indexes, migrations and tenant deletion.',
    date: d,
    keywords: ['multi-tenant Postgres', 'Postgres row level security multi-tenant', 'schema per tenant Postgres', 'tenant_id SaaS database', 'multi-tenant SaaS database design'],
    service: 'saas-mvp-development',
    shortAnswer: 'For most SaaS products, multi-tenant Postgres should use shared tables with a tenant_id column on every tenant-owned row, protected by row level security policies as a second line of defense. Schema per tenant or database per tenant only pays off when customers demand hard isolation, custom data residency or very different workloads.',
    takeaways: [
      'Shared tables with a tenant_id column are the simplest model to build, migrate, index and report on, and they scale further than most founders expect.',
      'Postgres row level security makes the database itself filter rows by tenant, but table owners and roles with BYPASSRLS skip policies unless you use FORCE ROW LEVEL SECURITY and a separate app role.',
      'Put tenant_id first in composite indexes and unique constraints, because almost every query filters by it.',
      'Schema per tenant multiplies migration work by the number of tenants, and database per tenant multiplies connections, backups and cost.',
      'Design tenant export and deletion from day one, because a tenant_id on every table makes both a set of simple queries.',
    ],
    faqs: [
      { q: 'What is the best way to do multi-tenancy in Postgres?', a: 'For most SaaS apps, shared tables with a tenant_id column and row level security policies are the best balance of simplicity, cost and safety.' },
      { q: 'Does row level security slow Postgres down?', a: 'A simple policy like tenant_id equals a session setting adds little overhead when tenant_id is indexed, but policies that run subqueries on every row can get slow and need care.' },
      { q: 'When should I use a separate database per tenant?', a: 'When a customer contractually requires physical isolation, a specific region, or their own backup and restore schedule, and the contract value covers the extra operations work.' },
      { q: 'Does Prisma support Postgres row level security?', a: 'Prisma does not manage RLS policies for you, but you can create them in a migration and set the tenant for each request inside a transaction with set_config before running queries.' },
      { q: 'Can Thomas Osayi design a multi-tenant database for my SaaS?', a: 'Yes, a multi-role, multi-tenant build with admin tools fits the Full SaaS Platform package from $3,000 over about 45 days.' },
    ],
    sources: [
      { title: 'Row Security Policies', publisher: 'PostgreSQL documentation', url: 'https://www.postgresql.org/docs/18/ddl-rowsecurity.html' },
      { title: 'Setting parameters', publisher: 'PostgreSQL documentation', url: 'https://www.postgresql.org/docs/17/config-setting.html' },
    ],
    body: `Multi-tenancy is the decision every B2B SaaS makes, whether or not anyone says the word out loud. The moment your second customer signs up, you need a way to make sure customer A never sees customer B's data, that one big customer cannot slow everyone else down, and that you can hand a customer their data or delete it when they leave.
I already wrote about this for Firestore in "Multi-tenant SaaS with Firestore: data layout, security rules and custom claims". This post is the Postgres version: the three common models, how row level security actually behaves (with details from the PostgreSQL documentation), indexes, migrations, noisy neighbors, and per-tenant export and deletion. If you are still choosing a database, "Postgres vs MongoDB for SaaS" covers that decision first.
## What are the three ways to do multi-tenancy in Postgres?
You can share tables and tag every row with a tenant_id, give each tenant its own schema in one database, or give each tenant its own database.
- Shared tables with tenant_id: one projects table holds every customer's projects, and each row has an organization_id or tenant_id. Isolation comes from your queries and, ideally, row level security.
- Schema per tenant: each customer gets a Postgres schema (tenant_acme.projects, tenant_globex.projects) with identical tables. Your app sets search_path per request.
- Database per tenant: each customer gets their own database, sometimes on their own server. Your app picks a connection string per request.
Think of these as a sliding scale. Moving right buys stronger isolation and per-tenant flexibility, and costs more in migrations, connections, monitoring and money. Most products should start on the left and move individual large customers right only when a contract pays for it.
## Why are shared tables with tenant_id the default for most SaaS?
Because they are the simplest to build, migrate and query, and they handle thousands of tenants in one database without special tooling.
With shared tables, there is one schema, one set of migrations and one connection pool. Cross-tenant reporting for your own admin dashboard (how many projects were created this week across all customers) is a normal query. Onboarding a new customer is an insert into an organizations table, not a provisioning job.
The risk is obvious: one missing WHERE tenant_id clause leaks data across customers. That is the bug I look for first when reviewing AI-generated SaaS code, and it is why I pair shared tables with row level security rather than trusting every query to remember the filter.
SQWAD is a good example of the shape: one product serving many Shopify brands, where each brand's creators, orders and payouts have to stay with that brand, while the platform still needs views across all of them, like the brand directory creators browse.
![The SQWAD brand directory, where creators apply to brands, featuring TheHoopGang.](/shots/sqwad-brands.jpg)
## How does Postgres row level security work for tenants?
Row level security lets you attach policies to a table so Postgres itself filters which rows each query can see or change, based on an expression you define.
You enable it per table with ALTER TABLE projects ENABLE ROW LEVEL SECURITY, then create a policy. A common tenant pattern looks like this in plain terms: a policy on projects using the condition tenant_id = current_setting('app.tenant_id')::uuid. Your app sets app.tenant_id at the start of each request, and every query on projects only sees that tenant's rows, even if the code forgot the filter.
The PostgreSQL documentation spells out details that matter in practice:
- Once RLS is enabled and no policy exists, a default-deny policy applies, so no rows are visible or modifiable. Enabling RLS before writing policies will look like your data vanished.
- Superusers and roles with the BYPASSRLS attribute always bypass RLS, and table owners normally bypass it too unless you run ALTER TABLE ... FORCE ROW LEVEL SECURITY.
- USING controls which existing rows are visible to SELECT, UPDATE and DELETE, and WITH CHECK controls which rows can be inserted or updated into. If you omit WITH CHECK, the USING expression is used for both.
- Policies are permissive by default and combine with OR; restrictive policies combine with AND and all must pass.
- Unique, primary key and foreign key checks bypass RLS, so a unique constraint can reveal that a value exists in another tenant.
The practical lesson: connect your app as a role that does not own the tables and does not have BYPASSRLS, and run migrations as a separate owner role. Otherwise your policies exist but never apply.
> Set the tenant with set_config('app.tenant_id', value, true) inside a transaction. The true makes it local to that transaction, so a pooled connection cannot carry one tenant's setting into the next request.
## How do you use RLS with Prisma or Supabase?
With Supabase, policies usually read the signed-in user from the JWT; with Prisma or Drizzle on your own server, you set the tenant per request inside a transaction.
On Supabase, the client talks to Postgres with the user's JWT, so policies can look up the user's organization memberships with auth.uid(). Be careful with policies that query the same table they protect, which is the cause of the error explained in my post on the Supabase "infinite recursion detected in policy for relation" error. A security definer function that returns the user's organization IDs is the usual fix.
With Prisma (the stack I work in at The Hoop Gang is Next.js, TypeScript, Prisma and Postgres), the app usually connects as a single database role. The pattern is to wrap each request's queries in an interactive transaction that first runs select set_config('app.tenant_id', ..., true), then performs the queries. A Prisma client extension can do this automatically for every query. Read the tenant from the verified session, never from a URL parameter or request body.
## How should you index and constrain a tenant_id schema?
Put tenant_id on every tenant-owned table and make it the leading column in composite indexes and unique constraints.
Almost every query filters by tenant first, then by something else: projects in this tenant ordered by created_at, the invoice with this number in this tenant. So the indexes that help are (tenant_id, created_at) and (tenant_id, number), not created_at alone.
Uniqueness should be scoped too. An invoice number or a project slug is usually unique per tenant, not globally, so the constraint is unique (tenant_id, slug). A global unique on slug will block a second customer from naming a project "marketing".
Two more habits pay off:
- Add tenant_id even to child tables (tasks under projects), not only top-level ones. It makes RLS policies simple equality checks rather than joins, and makes export and deletion straightforward.
- Use composite foreign keys, such as (tenant_id, project_id) referencing projects (tenant_id, id), so a task can never point at another tenant's project.
## What about schema per tenant and database per tenant?
They give stronger isolation and per-tenant flexibility, but every migration, connection and backup multiplies by the number of tenants.
### Schema per tenant
- Best for: a modest number of larger customers who want some customization, or where a regulator or contract asks for logical separation.
- Pros: a missing filter cannot leak across tenants because each request uses its own search_path; dropping a tenant is DROP SCHEMA.
- Cons: migrations must run once per schema, and a failure halfway leaves tenants on different versions. Thousands of schemas strain catalogs and tooling. Cross-tenant reporting needs unions or a separate warehouse.
### Database per tenant
- Best for: enterprise customers with contractual isolation, data residency in a specific region, or their own backup and restore schedule.
- Pros: the strongest isolation, per-tenant performance tuning, and noisy neighbors stop being a problem.
- Cons: connection pools per database, migrations orchestrated across a fleet, monitoring and backups per database, and cost that grows linearly with customers. Even a modest managed instance per tenant adds up quickly, so price it into the contract.
A hybrid is common in mature products: shared tables for most customers and a dedicated database for the few enterprise accounts that pay for it.
## How do you handle noisy neighbors, migrations and tenant deletion?
Watch per-tenant query load, migrate shared tables carefully with backwards-compatible steps, and write tenant export and deletion as tested scripts from the start.
Noisy neighbors: one customer importing two million rows can slow everyone. Use pg_stat_statements to find expensive queries, push heavy imports to background jobs (see "Cron jobs and background jobs in Next.js on Vercel"), and apply per-tenant rate limits on expensive endpoints.
Migrations: with shared tables you run each migration once, but the tables are bigger. Add columns as nullable first, backfill in batches, then add constraints. "How to change your Supabase database safely with migrations" walks through that pattern.
Export and deletion: with tenant_id on every table, exporting a tenant is one query per table filtered by tenant_id, and deletion is the same set of deletes in dependency order, or ON DELETE CASCADE from the organizations table. Remember files in storage and rows in third-party tools too. "Soft delete vs hard delete in a SaaS database" covers grace periods and erasure requests. Privacy law obligations vary by jurisdiction, so treat this as general information, not legal advice.
## A worked example: a field service SaaS
As an illustration, picture a made-up job scheduling SaaS for HVAC companies, starting with 40 customers and aiming for 500.
I would create organizations, memberships, customers, jobs, job_notes and invoices tables, each with organization_id. Indexes lead with organization_id. Invoice numbers are unique per organization. RLS is enabled and forced on every tenant table, with a policy comparing organization_id to the transaction-local setting, and the app connects as an app_user role without BYPASSRLS. Export and deletion scripts are written and tested in week one against seed data.
Build time for that foundation is two to three days inside a larger MVP. If a large franchise later demands a dedicated database, the same schema can be deployed to a separate database for them alone.
## The bottom line
For multi-tenant Postgres, start with shared tables, a tenant_id on every tenant-owned row, indexes and unique constraints that lead with tenant_id, and row level security forced on with a non-owner app role. Move individual customers to their own schema or database only when a contract requires it and pays for the extra operations. Write export and deletion early. If you want this designed with you, a multi-role, multi-tenant build with admin tools is my Full SaaS Platform package from $3,000, and a simpler single-workflow product starts with the SaaS MVP from $1,200.`,
  },
  {
    slug: 'postgres-full-text-search-vs-algolia-vs-typesense',
    title: 'Postgres full text search vs Algolia vs Typesense vs Meilisearch: cost, quality and which to pick',
    description: 'Postgres full text search vs Algolia, Typesense and Meilisearch for a SaaS or store: how each works, current pricing, typo tolerance, sync work and a pick per reader.',
    date: d,
    keywords: ['Postgres full text search vs Algolia', 'Postgres full text search', 'Algolia vs Typesense', 'Meilisearch vs Algolia', 'search for SaaS app'],
    service: 'saas-mvp-development',
    shortAnswer: 'Postgres full text search is free, lives next to your data and is good enough for most SaaS search boxes, but it has no built-in typo tolerance and ranking takes tuning. Algolia, Typesense and Meilisearch give instant, typo-tolerant search out of the box, at the cost of a separate service, a monthly bill and keeping an index in sync with your database.',
    takeaways: [
      'Postgres full text search uses tsvector columns, a GIN index and websearch_to_tsquery, and handles stemming and ranking without another service.',
      'Hosted search engines win on typo tolerance, instant search as you type, faceting and relevance tuning without SQL.',
      'At the time of writing, Algolia Grow includes 10,000 search requests a month and then charges $0.50 per 1,000, so cost scales with traffic.',
      'Typesense Cloud bills hourly for a dedicated cluster sized by RAM, and Meilisearch Cloud starts at $20 a month, and both engines can be self-hosted.',
      'The hidden cost of any external engine is syncing it with your database on every create, update and delete.',
    ],
    faqs: [
      { q: 'Is Postgres full text search good enough?', a: 'For searching your own records inside a SaaS (projects, customers, notes, help articles), usually yes, especially with a GIN index and websearch_to_tsquery for user input.' },
      { q: 'Does Postgres full text search handle typos?', a: 'Not by itself; full text search matches normalized words, so for typo tolerance you add the pg_trgm extension for similarity matching or use a dedicated engine.' },
      { q: 'How much does Algolia cost?', a: 'At the time of writing, the free Build plan lists 50,000 records and 10,000 search requests a month, and the Grow plan charges $0.50 per 1,000 search requests and $0.40 per 1,000 records beyond its included amounts.' },
      { q: 'Is Typesense or Meilisearch cheaper than Algolia?', a: 'Often at high search volume, because Typesense Cloud bills for a dedicated cluster by the hour and Meilisearch Cloud by instance size, rather than per search request, and both can be self-hosted for free.' },
      { q: 'Can Thomas Osayi add search to my app?', a: 'Yes, Postgres search or an external engine with syncing can be added as part of a SaaS MVP build from $1,200, or as a feature on an existing app.' },
    ],
    sources: [
      { title: 'Introduction to full text search', publisher: 'PostgreSQL documentation', url: 'https://www.postgresql.org/docs/18/textsearch-intro.html' },
      { title: 'Controlling text search', publisher: 'PostgreSQL documentation', url: 'https://www.postgresql.org/docs/current/interactive/textsearch-controls.html' },
      { title: 'Algolia Grow plan', publisher: 'Algolia', url: 'https://www.algolia.com/pricing/grow-plan' },
      { title: 'Billing process', publisher: 'Typesense Cloud', url: 'https://cloud-help.typesense.org/article/billing-process' },
      { title: 'Meilisearch pricing', publisher: 'Meilisearch', url: 'https://meilisearch.com/pricing' },
    ],
    body: `At some point every app gets a search box. Sometimes it is a quick filter over a few hundred records, and sometimes it is the main way customers find products or articles. The question I get is whether to just use the database or to pay for a search engine like Algolia, Typesense or Meilisearch.
The honest answer depends on what people are searching, how forgiving the search needs to be, and how much traffic it gets. This post compares Postgres full text search with the three hosted engines: how each works, what they cost at the time of writing (checked December 2, 2026), what syncing involves, a worked example, and which I would pick for different kinds of products.
## Which is better, Postgres full text search or Algolia?
Postgres full text search is better when you are searching your own app data and want zero extra services, and Algolia is better when search is a core customer experience that must feel instant and forgive typos.
They are built for different jobs. Postgres search runs inside the database you already have, so results respect your existing permissions, joins and tenant filters, and there is nothing to sync. Algolia is a dedicated search service tuned for search-as-you-type, typo tolerance, synonyms, faceted filters and analytics, with client libraries that render a fast search UI.
For an internal SaaS tool where a user searches their own projects, clients or notes, Postgres is usually plenty. For a store with thousands of products where a misspelled "hoodei" has to still find hoodies, a dedicated engine earns its cost.
## How does Postgres full text search actually work?
Postgres converts text into a tsvector of normalized words, converts the user's query into a tsquery, and matches them with the @@ operator, using an index to stay fast.
The PostgreSQL docs explain why plain LIKE or regex is not enough: it has no linguistic support (searching "satisfy" will not find "satisfies"), no ranking, and no index support for this kind of matching, so every search scans every row. Full text search fixes all three.
The pieces you use:
- A tsvector column, often a generated column built from title and body with to_tsvector('english', ...), and setweight to make title matches count more than body matches.
- A GIN index on that column so matching does not scan the table.
- websearch_to_tsquery for user input. The docs note it never raises syntax errors and supports quoted phrases, OR, and a minus sign to exclude words, so it is safe for a raw search box.
- ts_rank or ts_rank_cd to order results. The docs warn ranking can be expensive because it reads the tsvector of every matching row, so limit the candidate set first.
- ts_headline for highlighted snippets. The docs warn its output is not guaranteed safe from cross-site scripting and it reads the original document, so sanitize it and use it sparingly.
What it does not do by itself is typo tolerance. "Invocie" will not match "invoice". The pg_trgm extension adds trigram similarity for fuzzy matching on short fields like names and titles, and many apps combine both.
> Scope every search query by tenant before you rank. In a multi-tenant app the tenant filter is both a security rule and the biggest performance win.
## How do the options compare, one by one?
Each option suits a different kind of product, so here is who each is best for, what it costs and where it falls short.
### Postgres full text search
- Best for: SaaS apps searching their own records, help centers, admin tools, and any product already on Postgres, Supabase or Neon.
- Cost range: $0 beyond the database you already pay for, though heavy search load may push you to a larger instance.
- Pros: no sync, results always current, permissions and tenant filters in the same query, stemming and stop words in many languages, phrase search.
- Cons: no built-in typo tolerance, ranking needs tuning, no ready-made instant search UI, and faceted counts across large result sets can get slow.
### Algolia
- Best for: stores and content sites where search drives revenue, and teams that want relevance tuning and analytics in a dashboard.
- Cost range: at the time of writing, the free Build plan lists 50,000 records and 10,000 search requests a month. Grow includes 10,000 search requests and 100,000 records, then $0.50 per 1,000 searches and $0.40 per 1,000 records. Grow Plus adds AI synonyms and AI ranking at $1.75 per 1,000 searches. Elevate is custom.
- Pros: very fast hosted search, strong typo tolerance and synonyms, faceting, merchandising rules, analytics, and polished UI libraries.
- Cons: per-request pricing grows with traffic, and search-as-you-type can send a request per keystroke unless you debounce. Your data lives in a second system you must keep in sync.
### Typesense
- Best for: teams that want Algolia-style instant, typo-tolerant search with predictable infrastructure pricing, or the option to self-host.
- Cost range: Typesense Cloud bills an hourly fee for a dedicated cluster sized by RAM and CPU, with no limits on records or operations, plus bandwidth that its billing guide describes as typically about 9 to 12 cents per GB depending on region. Their calculator shows the exact hourly price for each configuration. Self-hosting the open source engine costs only your server.
- Pros: fast, typo tolerant, faceting and filtering built in, pricing that does not climb per search, self-hosting option.
- Cons: you size the cluster yourself, the whole index must fit in RAM, and you still build and maintain syncing.
### Meilisearch
- Best for: small teams that want a friendly developer experience and a low starting price, or open source self-hosting.
- Cost range: at the time of writing, Meilisearch Cloud starts at $20 a month for an XS instance (0.5 vCPU, 1 GB RAM) with a 14-day free trial, rising to about $259 a month for XL, and the open source engine is free to self-host.
- Pros: easy setup, typo tolerance and filters by default, good documentation, MIT-licensed engine.
- Cons: same sync work as other engines, and larger datasets need larger instances.
## What does keeping a search engine in sync involve?
Every create, update and delete in your database has to reach the search index, and that sync is where most of the ongoing work and bugs live.
The patterns, from simplest to most robust:
- Write to both in the request: after saving a product, call the engine's API to upsert it. Simple, but if the second call fails, the index drifts.
- Queue a background job on every change, retried until it succeeds. This is what I usually build, using the job tools covered in "Inngest vs Trigger.dev for background jobs in a Next.js SaaS".
- Rebuild the whole index on a schedule as a safety net, so any drift is corrected nightly.
Also decide what goes into the index. Only send fields you search, filter or display, and never send private fields to a client-searchable index. For multi-tenant apps, add a tenant ID to every record and use scoped or secured API keys so one customer's search key cannot query another customer's records. The data design behind that is covered in "Multi-tenant Postgres for SaaS: row level security, schemas or separate databases".
## How fast does search need to be, and does it need to forgive typos?
If users type into a search box and expect results per keystroke with misspellings handled, use a dedicated engine; if they search and press enter for exact terms, Postgres is enough.
A lot of app "search" is really filtering. On Guardian MindCare, the homepage search lets clients narrow therapists by therapy type, insurance and session format. That kind of search is mostly structured filters on known values, which any database handles with ordinary WHERE clauses and indexes.
![Guardian MindCare homepage with search by therapy type, insurance and session format.](/shots/guardian-home.jpg)
Free-text search over long content, like a help center, is where full text search starts to matter. The Guardian MindCare client help center has searchable article collections, and a help center of a few hundred articles is a comfortable fit for Postgres full text search with weighted titles.
![The Guardian MindCare client help center with searchable article collections.](/shots/guardian-help.jpg)
Product catalogs searched by shoppers on mobile are the opposite case: short, misspelled queries typed fast. That is where typo tolerance and instant results justify a separate engine.
## A worked example: a parts catalog with 40,000 products
As an illustration, picture a made-up industrial parts distributor with 40,000 products and about 60,000 searches a month from customers, most typed as part numbers or loose descriptions.
- Postgres: a generated tsvector over name, description and part number, a GIN index, and a pg_trgm index on part numbers for near-misses. Extra cost is about zero. Build time is one to two days including ranking tweaks.
- Algolia Grow: 40,000 records fits the 100,000 included. Searches beyond the included 10,000 are 50,000 at $0.50 per 1,000, about $25 a month at the time of writing, more if the UI searches on every keystroke without debouncing. Build time is two to four days including sync jobs.
- Typesense Cloud or Meilisearch Cloud: a small instance likely holds 40,000 product records, so cost is the fixed instance price regardless of search count, from $20 a month on Meilisearch Cloud at the time of writing. Build time is similar to Algolia.
For this business I would start with Postgres plus pg_trgm on part numbers, measure what people search for, and move to Typesense or Algolia only if logs show many zero-result searches caused by typos.
## Which should you pick?
Start with Postgres unless search is a core shopping or discovery experience, then choose Algolia for the most polished hosted option or Typesense or Meilisearch for flatter pricing and self-hosting.
- SaaS founder adding search over customer records: Postgres full text search. It respects tenants and permissions with no sync.
- Store or marketplace where search drives sales: Algolia if you want the richest hosted features and dashboards, Typesense if you want predictable cluster pricing.
- Small team or side project wanting instant typo-tolerant search cheaply: Meilisearch Cloud or self-hosted Meilisearch or Typesense.
- High-traffic public search with tight budgets: Typesense or Meilisearch, since per-request pricing grows with traffic.
## The bottom line
Postgres full text search covers most SaaS search with zero extra services: a tsvector column, a GIN index, websearch_to_tsquery and some ranking tuning, plus pg_trgm when typos matter. Algolia, Typesense and Meilisearch shine when search is the product experience and must be instant and forgiving, and each prices that differently: per request for Algolia, per cluster hour for Typesense Cloud, per instance for Meilisearch Cloud. Whichever engine you choose, budget for sync work. If you want search built into your product, it fits inside my SaaS MVP package from $1,200.`,
  },
];
