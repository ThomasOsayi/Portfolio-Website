// Generated articles, batch 47 (Dec 16 2026). Prices come only from the packages in seo.ts.
// Third-party prices, versions and facts verified on Dec 16 2026 against the pages listed in each post's sources.
import type { Post } from '../seo';

const d = '2026-12-16';

export const postsGen47: Post[] = [
  {
    slug: 'usesearchparams-should-be-wrapped-in-a-suspense-boundary',
    title: 'useSearchParams() should be wrapped in a suspense boundary: why next build fails and how to fix it',
    description: 'Fix the Next.js build error "useSearchParams() should be wrapped in a suspense boundary": why it only fails in next build, four fixes, and what changes in Next.js 16.',
    date: d,
    keywords: ['useSearchParams should be wrapped in a suspense boundary', 'missing-suspense-with-csr-bailout', 'useSearchParams Suspense Next.js', 'Next.js build error useSearchParams', 'useSearchParams next build'],
    service: 'fix-ai-built-app',
    shortAnswer: 'Next.js stops the build because a Client Component calls useSearchParams on a page it wants to prerender, and without a Suspense boundary the whole page would fall back to client-side rendering. Move the hook into a small Client Component wrapped in Suspense, read the searchParams prop in the page instead, or make the route dynamic with connection().',
    takeaways: [
      'The error only appears in next build because dev renders every route on demand, so useSearchParams never has to suspend locally.',
      'The best fix for most pages is to wrap the smallest component that calls useSearchParams in Suspense, which keeps the rest of the page prerendered.',
      'If the page needs the query string to render its main content, read the searchParams prop in a Server Component page or call connection() to make the route dynamic.',
      'The experimental missingSuspenseWithCSRBailout switch only existed in Next.js 14, so newer versions have to fix the code rather than silence the check.',
      'With Cache Components in Next.js 16, the same mistake surfaces as "Next.js encountered URL data in a Client Component outside of Suspense", and the fix is still a Suspense boundary.',
    ],
    faqs: [
      { q: 'Why does useSearchParams work in dev but break next build?', a: 'In development every route is rendered on request, so the search params are always known, while next build tries to prerender static pages before any request exists.' },
      { q: 'Can I turn off the missing Suspense check?', a: 'Only in Next.js 14 through the experimental missingSuspenseWithCSRBailout option; in Next.js 15 and 16 you have to add a Suspense boundary or make the route dynamic.' },
      { q: 'Does export const dynamic = force-dynamic fix it?', a: 'It still works in a Server Component page or layout, but the current docs prefer calling connection() from next/server, and the export has no effect inside a file marked use client.' },
      { q: 'Why does the error name the /404 or /_not-found page?', a: 'That usually means the hook is called in a component rendered by the root layout, such as a navbar or analytics tracker, so every prerendered page inherits the problem.' },
      { q: 'Can Thomas Osayi fix this build error for me?', a: 'Yes, a single failing build like this fits the Quick Fix package from $60, which covers one bug in about 2 days.' },
    ],
    sources: [
      { title: 'Missing Suspense boundary with useSearchParams', publisher: 'Next.js', url: 'https://nextjs.org/docs/messages/missing-suspense-with-csr-bailout' },
      { title: 'useSearchParams', publisher: 'Next.js', url: 'https://nextjs.org/docs/app/api-reference/functions/use-search-params' },
      { title: 'page.js file convention', publisher: 'Next.js', url: 'https://nextjs.org/docs/app/api-reference/file-conventions/page' },
      { title: 'Next.js encountered URL data in a Client Component outside of Suspense', publisher: 'Next.js', url: 'https://nextjs.org/docs/messages/blocking-prerender-client-hook' },
    ],
    body: `The app runs perfectly with npm run dev. You push to GitHub, Vercel starts the build, and a minute later it fails with a line like this: useSearchParams() should be wrapped in a suspense boundary at page "/login". Read more: https://nextjs.org/docs/messages/missing-suspense-with-csr-bailout. Then "Error occurred prerendering page" and an exit code. Nothing in the page looks wrong, and the AI tool that wrote it insists the code is fine.
The code is mostly fine. The problem is where the hook sits relative to how Next.js wants to render that page. This post explains what the check protects, why AI-generated pages trip it so often, and the four fixes the Next.js docs list, with the trade-off of each. If your build is failing for a different reason, "Type error during next build: why it works in dev and how to fix it properly" and "Vercel build failed? The most common Next.js deploy errors and fixes" cover the other usual suspects.
## What does "useSearchParams() should be wrapped in a suspense boundary" mean?
It means a Client Component on a page Next.js wants to prerender reads the query string, and there is no Suspense boundary to show while that value is unknown.
In the App Router, Next.js tries to build pages ahead of time as static HTML. The query string (everything after the question mark in a URL like /search?q=shoes) does not exist at build time, because there is no request yet. useSearchParams is a Client Component hook that reads that query string, so during prerendering it has nothing to return.
React handles "value not ready yet" with Suspense: the component suspends and the nearest Suspense boundary shows its fallback instead. The Next.js docs describe the behavior directly: on a prerendered route, calling useSearchParams makes the Client Component tree up to the closest Suspense boundary render on the client. If there is no boundary at all, the closest one is the root, which would mean the entire page renders only in the browser and arrives blank until the JavaScript loads.
Next.js treats that as a mistake rather than letting it slip into production, so the build fails with the message named missing-suspense-with-csr-bailout. CSR bailout just means "giving up on server rendering and falling back to client-side rendering".
## Why does it only fail during next build?
It fails only in production builds because next dev renders every route on demand, when the query string is already known.
The useSearchParams docs say it plainly: in development, routes are rendered on request, so the hook does not suspend and things may appear to work without Suspense. During a production build, a static page that calls useSearchParams from a Client Component must be wrapped in a Suspense boundary, or the build fails.
That is why the error feels unfair. You tested every screen, the URLs with query strings worked, and nothing warned you. The check simply never runs until next build. Two habits catch it earlier:
- Run npm run build locally before every push, not just npm run dev. It takes a minute and shows the same error Vercel will.
- Add next build to whatever check runs on pull requests, so a broken page never reaches the main branch.
> If you cannot tell which component triggers it, run next build --debug-prerender. The Next.js docs recommend it for unminified stack traces with source maps that point at the exact component and route.
## Why do AI-generated pages hit this error so often?
AI tools tend to put useSearchParams at the top of a whole page file marked use client, which is exactly the shape the check rejects.
The typical pattern in Lovable exports, v0 output and code written by agents in an editor looks like this: app/login/page.tsx starts with use client, imports useSearchParams from next/navigation, reads something like redirect or error from the URL, and then renders the full login form. The entire page is one Client Component with the hook at the top and no Suspense anywhere. In dev it works. In a build it fails.
Other common versions:
- A search or filter page that reads q, page and sort with useSearchParams in the page component itself.
- A navbar, tab bar or analytics tracker in the root layout that reads the query string to highlight a tab or log a campaign parameter. Because the root layout wraps everything, every page fails, and the error often names "/404" or "/_not-found" first, which confuses people.
- A payment success page that reads session_id after a Stripe Checkout redirect.
AI tools learned from years of Pages Router code where reading the router query anywhere was normal, so they keep producing it. The fix is small, but it has to be made by someone who knows which part of the page really needs the URL.
## How do I fix it with a Suspense wrapper?
Move the code that calls useSearchParams into a small Client Component and render it inside a Suspense boundary with a sensible fallback.
This is the fix the docs recommend first, because it keeps the rest of the page prerendered. The steps for the login example:
- Create app/login/login-form.tsx, mark it use client, and move the form plus the useSearchParams call into it.
- Make app/login/page.tsx a Server Component again by removing use client from it.
- In the page, import Suspense from react and render the form inside a Suspense element with a fallback, for example a skeleton the same height as the form.
Now the static HTML contains the page shell, the heading and the fallback. When the JavaScript loads, the form replaces the fallback with the real redirect value.
Place the boundary as close to the hook as you can. Wrapping the entire page body in Suspense also passes the build, but then the prerendered HTML contains only your fallback, which wastes the point of static rendering and can hide real content from search engines. For a navbar in the root layout, wrap only the piece that needs the query string, such as the active tab indicator, not the whole navigation.
Pick a fallback that matches the final layout. A spinner that collapses to zero height and then jumps to a 400 pixel form causes visible layout shift.
## Should I read the searchParams prop in the page instead?
Yes, when the query string decides what the page fetches or shows, reading the searchParams prop in a Server Component page is usually the cleaner design.
Every page.tsx in the App Router receives a searchParams prop. Since Next.js 15 it is a promise, so you await it in an async Server Component, or unwrap it with React's use function in a Client Component. The page.js reference notes that searchParams is a request-time API: using it makes that page render dynamically, at request time, rather than at build time.
That makes it a good fit for:
- Search results, filtered product lists and paginated tables, where the server should fetch the right rows before sending HTML.
- Pages behind login that are dynamic anyway.
- Success pages that look up a record by an ID in the URL.
You can then pass the values down as plain props to any Client Component, which no longer needs useSearchParams at all. The docs also show passing the searchParams promise itself into a Client Component and unwrapping it with use; that suspends too, so it still needs a Suspense boundary around it.
Layouts do not receive searchParams. If a layout component needs the query string, it has to be a Client Component using the hook inside Suspense.
## When should I make the whole route dynamic instead?
Make the route dynamic when the page has no useful static version, so prerendering it buys you nothing.
The docs now recommend calling await connection() from next/server at the top of a Server Component page or layout. That tells Next.js to wait for a real request and skip prerendering for everything below it. On a dynamic route, useSearchParams has the real values during the server render, so the error goes away without any Suspense boundary.
The older way was export const dynamic = 'force-dynamic' in a Server Component page.tsx or layout.tsx. It still works, but two details catch people. First, it does nothing in a file marked use client, which is where AI tools usually put it after the first fix attempt fails. Second, putting it in the root layout makes your entire site dynamic, including marketing pages that should be static and fast.
Use this option for dashboards, admin screens and account pages that depend on the user and the URL on every request. Do not use it as a blanket fix to silence the build. And forget the old experimental missingSuspenseWithCSRBailout flag: the docs say it was only available in Next.js 14, and versions above that have to fix the code.
## What changes in Next.js 16 with Cache Components?
With Cache Components turned on, the same mistake shows up under a new error name, and the Suspense fix is still the right answer.
Next.js 16.3 introduced Instant Navigations, which validates that routes can show a static shell immediately. In an app with cacheComponents enabled, a Client Component that calls useSearchParams, usePathname or useParams outside Suspense produces "Next.js encountered URL data in a Client Component outside of Suspense". For useSearchParams, it triggers on any prerendered route, because search params always come from the request URL.
The docs list two fixes:
- Wrap the hook in Suspense or push it down to the smallest leaf component, the same approach as above.
- Export const instant = false from the page or layout to let that segment block until the server render finishes. The docs say this is rarely right for a client hook error, because navigation to that route stops being instant.
One behavior differs with Cache Components: if anything else on the route reads request data such as cookies(), the Suspense boundary around useSearchParams is rendered on the server at request time with the real params. That is fine for the URL, but do not rely on that boundary to keep browser-only code like localStorage out of the server render.
## A worked example: a booking page that would not deploy
Here is an illustration based on a made-up business, a dog grooming studio with an AI-built booking site. The page app/book/page.tsx is a single Client Component. It reads service and date from the URL with useSearchParams so links like /book?service=bath preselect a service, then renders the calendar, the service list and the contact form.
The build fails at page "/book". The tempting fixes are adding force-dynamic to the client page (no effect) or wrapping the whole page in Suspense (passes, but the static HTML is just a spinner).
The fix I would make takes about an hour including testing:
- Remove use client from page.tsx so the page heading, studio address and service descriptions are prerendered.
- Move the interactive booking widget into booking-widget.tsx with use client and the useSearchParams call.
- Wrap the widget in Suspense with a fallback that is a grey box the size of the calendar.
- Run next build locally, confirm the route is listed as static, then check /book?service=bath preselects the right service in a preview deployment.
The page now loads with real content in the HTML, search engines can read the service descriptions, and the build passes.
## When should I get help with this error?
Get help when the error keeps moving to a new page after each fix, or when the hook lives in a shared layout and you are not sure what is safe to change.
One page is usually a small, contained fix. It gets harder when the AI tool scattered useSearchParams across a dozen components, when the root layout is a Client Component, or when force-dynamic was added in several places and nobody knows which pages should be static. Each blind fix from the AI tool burns credits and often adds a new problem, like an entire site going dynamic.
If you want me to handle it, the Quick Fix package from $60 covers one bug like this in about 2 days. If the build has several errors at once or the app needs more than the build fixed, Fix Plus Features from $200 covers up to three fixes plus one small feature in about 5 days. The fix your AI-built app page explains how both work.
## The bottom line
"useSearchParams() should be wrapped in a suspense boundary" is Next.js refusing to let one hook silently turn a whole page into a blank client-rendered screen. Move the hook into a small Client Component wrapped in Suspense, keep the page itself a Server Component, read the searchParams prop when the query string decides what the page shows, and use connection() only for routes that really are dynamic. Run next build locally before you push, and you will catch this before Vercel does.`,
  },
  {
    slug: 'supabase-permission-denied-for-table',
    title: 'Supabase "permission denied for table": the 42501 error, missing grants and how to fix it',
    description: 'Fix Supabase "permission denied for table" (error 42501): missing grants vs RLS, the 2026 change to Data API exposure for new tables, migrations and sequences.',
    date: d,
    keywords: ['supabase permission denied for table', 'supabase 42501', 'permission denied for table supabase grant', 'supabase new tables not exposed Data API', 'supabase grant anon authenticated'],
    service: 'fix-ai-built-app',
    shortAnswer: 'In Supabase, "permission denied for table" (Postgres code 42501) means the anon, authenticated or service_role role has no GRANT on that table, which is a different layer from row level security. Since Supabase stopped exposing new public tables to the Data API automatically in 2026, you fix it by granting only the privileges each role needs and keeping RLS enabled with policies.',
    takeaways: [
      'Grants decide whether a role can touch a table at all, while row level security decides which rows it can see or change, and you need both.',
      'At the time of writing, new tables in the public schema no longer get automatic grants for the Data API, a change that reached all existing projects on October 30, 2026.',
      'The same 42501 code also appears for RLS violations, so read the message: "permission denied for table" is a grant problem, "new row violates row-level security policy" is a policy problem.',
      'Tables created by migrations or tools can still need grants on related sequences, schemas and functions, not just on the table itself.',
      'Never fix the error by granting everything to anon; grant the smallest set of privileges and confirm RLS is enabled with real policies.',
    ],
    faqs: [
      { q: 'Is "permission denied for table" the same as an RLS error?', a: 'No, it means the role has no privilege on the table at all, while RLS errors mention a row-level security policy and RLS denials on reads usually return empty results instead of an error.' },
      { q: 'Why does my old table work but my new table fails?', a: 'At the time of writing, tables that existed before Supabase changed the default kept their grants, while tables created after the change need an explicit GRANT before supabase-js can reach them.' },
      { q: 'Does the service_role key avoid this error?', a: 'Not by itself, because service_role bypasses RLS but still needs table privileges, and the Supabase change also stopped granting new tables to service_role automatically.' },
      { q: 'Does this affect Prisma or other direct Postgres connections?', a: 'Supabase says projects that only use a direct Postgres connection are unaffected, because the change concerns the Data API roles anon, authenticated and service_role.' },
      { q: 'Can Thomas Osayi fix Supabase permission errors in my AI-built app?', a: 'Yes, fixing grants and policies on a few tables fits the Fix Plus Features package from $200, which covers up to three fixes plus one small feature in about 5 days.' },
    ],
    sources: [
      { title: 'Breaking change: tables not exposed to Data and GraphQL API automatically', publisher: 'Supabase', url: 'https://supabase.com/changelog/45329-breaking-change-tables-not-exposed-to-data-and-graphql-api-automatically' },
      { title: 'Securing your API', publisher: 'Supabase', url: 'https://supabase.com/docs/guides/api/securing-your-api' },
    ],
    body: `You add a new table in Supabase, write the insert in your app, and the request fails with code 42501 and the message permission denied for table orders. Your older tables still work. Row level security looks fine. The AI tool that built the app suggests disabling RLS, which does nothing, and then suggests granting all privileges to everyone, which is worse.
This error is about grants, the Postgres permission layer that sits underneath row level security. It became much more common in 2026 because Supabase changed what happens when you create a table. Below is what the error means, how it differs from RLS problems, the exact fixes, and the traps with migrations and sequences. If your problem is policies rather than grants, I cover that in "Is your Lovable or Bolt app leaking data? Check Supabase row level security", and if a policy errors out with recursion, see "Supabase infinite recursion detected in policy for relation: why it happens and how to fix it".
## What does "permission denied for table" mean in Supabase?
It means the Postgres role making the request has no privilege to read or write that table, so Postgres rejects the query before row level security is even considered.
When your app calls the Supabase Data API through supabase-js, the request runs as one of three Postgres roles: anon for signed-out visitors using the publishable or anon key, authenticated for signed-in users, and service_role for server code using the secret key. Each role needs a GRANT on a table, such as grant select on public.orders to authenticated, before it can touch it.
Supabase's securing your API guide puts the split in one line: grants control whether a role can access an object, and RLS controls which rows the role can access. A missing grant returns error 42501, and Supabase notes that PostgREST includes a hint naming the exact grant statement you need. Read the hint in the error response or in the browser network tab; it often tells you the fix word for word.
## Is this a grants problem or a row level security problem?
Read the message, because both use the same 42501 code but say different things.
- "permission denied for table orders" means a missing grant. The role cannot touch the table at all.
- "new row violates row-level security policy for table orders" means the grant is there, but no insert or update policy allows that row.
- A select that returns an empty array with no error usually means RLS is on and no select policy matches. RLS filters rows silently on reads.
- "permission denied for sequence orders_id_seq" means the table grant exists but the role cannot use the sequence that generates IDs.
- "permission denied for schema" means the role lacks usage on a custom schema.
Turning RLS off never fixes a missing grant, and adding grants never fixes a missing policy. This is why AI tools loop on this error: they guess at the wrong layer.
## Why did my new table suddenly stop working?
Because at the time of writing, Supabase no longer grants new public tables to the API roles automatically.
For years, every table created in the public schema automatically gave select, insert, update and delete to anon, authenticated and service_role. Combined with RLS, that was convenient, and it was also how some AI-built apps ended up exposing tables with RLS switched off. Supabase's changelog describes the change in stages: from April 28, 2026 you could create projects with the new behavior, from May 30 it became the default for new projects, and on October 30, 2026 it applied to all existing projects.
Existing tables kept their grants. New tables now need an explicit GRANT before the Data API, GraphQL or supabase-js can see them. RLS behavior did not change. The Dashboard shows a Data API exposure badge, and the Table Editor and Security Advisor flag affected tables with remediation SQL.
That explains the classic symptom: the original tables your AI tool created months ago work, while the one you added last week fails.
## How do I fix it with GRANT statements?
Grant each role only what it needs on the new table, then enable RLS and add policies.
For a table where signed-in users manage their own rows and visitors can read nothing, run this in the SQL Editor (written here as plain text):
- grant select, insert, update, delete on public.orders to authenticated;
- grant select, insert, update, delete on public.orders to service_role;
- alter table public.orders enable row level security;
- create a select policy for authenticated using auth.uid() = user_id, and matching insert and update policies with a with check clause.
Only add grant select on public.orders to anon if signed-out visitors genuinely need to read it, such as a public menu or product list. Supabase's own example grants anon read-only access and authenticated full access, with RLS still applying.
If your table uses a serial or identity column, also grant usage and select on its sequence to the roles that insert. If you call database functions from the client, grant execute only to the roles that need them; the guide points out that RLS does not apply to functions.
> Put these grants in the same migration file that creates the table, so a fresh environment or a teammate's local database gets them too.
## Why do tables from migrations or other tools still fail?
Because grants are tied to how and by whom the table was created, and migrations often skip them.
Supabase's changelog calls out projects whose migrations or tools create public tables without explicit grants as the ones affected. If your schema lives in supabase/migrations, every new create table needs its grant lines next to it. The same goes for tables generated by Drizzle Kit or Prisma Migrate when the app still reads them through supabase-js: the ORM creates the table over a direct connection, and the Data API roles get nothing unless the migration says so.
Default privileges in Postgres are also set per creating role. Supabase's rollback SQL uses alter default privileges for role postgres in schema public, which only affects objects created by the postgres role. If a different role creates tables, those defaults do not apply.
Custom schemas are another trap. A table in a schema like app needs usage on the schema for the role, grants on the table, and the schema added to the exposed schemas in the Data API settings. "How to change your Supabase database safely with migrations" covers how to keep this repeatable.
## Should I just restore the old automatic grants?
You can, but I would only do it for a project you understand table by table.
Supabase documents a rollback: alter the default privileges for the postgres role to grant select, insert, update and delete on tables and usage and select on sequences to anon, authenticated and service_role again, then grant all existing tables created since the change. That restores the old convenience.
The cost is that every future table becomes reachable by anyone holding your public key the moment it is created, and safety depends entirely on remembering to enable RLS. That is exactly the failure behind AI-built apps that leak data. If you roll back, check every table in the Security Advisor and re-revoke any table that should stay private with revoke all on table public.your_table from anon, authenticated, service_role.
My default is the opposite: keep the new behavior, grant per table in migrations, and treat each grant as a deliberate decision about who can reach that data.
## Does the service_role key bypass this?
No, service_role bypasses row level security but still needs privileges on the table.
Many people move a failing query to an API route using the secret key, expecting it to work. Under the new behavior, new tables are not granted to service_role automatically either, so server code gets the same 42501 error. Grant service_role what your server code needs.
Projects that only use a direct Postgres connection string, for example Prisma or Drizzle connecting as postgres, are not affected, because they do not go through the Data API roles. Tables in the auth, storage and realtime schemas keep their grants, and Supabase says self-hosted projects are not affected by this change.
Never expose the secret key in client code to get around the error. It belongs only on the server, in an environment variable without the NEXT_PUBLIC_ prefix.
## A worked example: a new reviews table that will not save
Here is an illustration with a made-up café that built its ordering site in Lovable. In November the owner asks the AI tool to add a reviews table so customers can leave a rating after pickup. The table appears in the Table Editor, but every submit fails with permission denied for table reviews, while the older orders and menu_items tables work.
The fix, about an hour of work with testing:
- Confirm the message says permission denied for table, not row-level security, so it is a grant problem.
- Grant select to anon, because reviews are shown publicly on the menu page.
- Grant select and insert to authenticated, plus usage and select on the reviews_id_seq sequence.
- Enable RLS with a public select policy, an insert policy where user_id must equal auth.uid(), and no update or delete policy for customers.
- Add all of it to a migration so the staging project matches.
- Test as a signed-out visitor, as a customer and as a second customer trying to edit someone else's review.
The form works, visitors can read reviews, and nobody can change reviews that are not theirs.
## When should I get help?
Get help when you have many tables, mixed tools creating them, or you cannot tell which roles should see which data.
A single new table is a few SQL lines. It gets risky when the AI tool created tables through several paths, some with RLS off, some granted to anon, and the app mixes supabase-js calls with an ORM. The most dangerous outcome is a quick fix that grants everything to anon on a table holding customer data.
If you want me to sort it out, the Quick Fix package from $60 covers one failing table or query in about 2 days, and Fix Plus Features from $200 covers up to three fixes plus one small feature in about 5 days, which suits a grants and policy pass across several tables. The fix your Lovable app page explains what I check.
## The bottom line
"Permission denied for table" in Supabase is a grants problem, not an RLS problem. Since Supabase stopped exposing new public tables automatically, every new table needs explicit grants for the roles that use it, plus grants on its sequences, schemas and functions where relevant. Grant the minimum, keep RLS enabled with real policies, put the grants in your migrations, and read the error hint, because it usually names the exact statement you need.`,
  },
  {
    slug: 'prisma-client-error-on-vercel',
    title: 'Prisma error on Vercel: PrismaClientInitializationError, prisma generate and Prisma 7 fixes',
    description: 'Fix "Prisma has detected that this project was built on Vercel" and PrismaClientInitializationError: prisma generate, Prisma 7 changes, the Prisma 8 RC trap and pooling.',
    date: d,
    keywords: ['prisma client error on vercel', 'Prisma has detected that this project was built on Vercel', 'PrismaClientInitializationError Vercel', 'prisma generate vercel build', 'Prisma 7 Vercel deploy'],
    service: 'fix-ai-built-app',
    shortAnswer: 'Vercel caches node_modules, so Prisma\'s automatic generate step does not run and the deployed Prisma Client is missing or out of date. Add prisma generate to a postinstall script or in front of your build command, pin Prisma to the major version your schema uses, and check DATABASE_URL, the driver adapter and connection pooling if the error continues at runtime.',
    takeaways: [
      'The "built on Vercel" message means Prisma Client was not regenerated because Vercel restored cached dependencies, and adding prisma generate to postinstall or the build script fixes it.',
      'Prisma 7 requires the prisma-client generator with an explicit output path, a driver adapter for every database, and prisma.config.ts, and it no longer loads .env files automatically.',
      'At the time of writing, plain npx prisma runs the Prisma 8 release candidate, which does not read schema.prisma, so pin prisma@7 in package.json and CI commands.',
      'PrismaClientInitializationError at runtime is usually a missing or wrong DATABASE_URL, a database that rejects connections, or too many connections from serverless functions.',
      'Run prisma migrate deploy from CI rather than as the Vercel build command, and use a pooled connection string for the app.',
    ],
    faqs: [
      { q: 'Why does Prisma work locally but fail on Vercel?', a: 'Locally, npm install runs Prisma\'s generate step, but Vercel restores a cached node_modules folder, so the client is not regenerated unless your build runs prisma generate.' },
      { q: 'Should prisma be a dependency or a devDependency?', a: 'Prisma\'s Vercel guide notes the prisma CLI is a dev dependency that may need to move to a standard dependency if your build environment skips dev dependencies.' },
      { q: 'Do I still need binaryTargets on Vercel?', a: 'Only on Prisma 6 and earlier, which used a Rust query engine binary; Prisma 7 removed that engine and connects through a JavaScript driver adapter instead.' },
      { q: 'Should I upgrade to Prisma 8 now?', a: 'At the time of writing, Prisma 8 is still a release candidate and Prisma 7 is the stable line, so most production apps should pin Prisma 7 until the final release.' },
      { q: 'Can Thomas Osayi fix a Prisma deploy on Vercel?', a: 'Yes, a single failing Prisma build or connection error fits the Quick Fix package from $60, which covers one bug in about 2 days.' },
    ],
    sources: [
      { title: 'Vercel build dependency caching workaround', publisher: 'Prisma', url: 'https://prisma.io/docs/orm/more/help-and-troubleshooting/vercel-caching-issue' },
      { title: 'Upgrade to Prisma ORM 7', publisher: 'Prisma', url: 'https://www.prisma.io/docs/guides/upgrade-prisma-orm/v7' },
      { title: 'Release status', publisher: 'Prisma', url: 'https://www.prisma.io/docs/orm/release-status' },
      { title: 'Deploy to Vercel', publisher: 'Prisma', url: 'https://www.prisma.io/docs/orm/v7/prisma-client/deployment/serverless/deploy-to-vercel' },
      { title: 'Could not locate the Query Engine for runtime rhel-openssl-3.0.x', publisher: 'Vercel Community', url: 'https://community.vercel.com/t/could-not-locate-the-query-engine-for-runtime-rhel-openssl-3-0-x/7942' },
    ],
    body: `Prisma errors on Vercel tend to arrive in one of two places. Either the build log stops with "Prisma has detected that this project was built on Vercel, which caches dependencies", or the build passes and the live site throws PrismaClientInitializationError on the first page that touches the database. Both are fixable, and both have become a little more confusing in 2026 because Prisma 7 changed how the client is generated and connected, and Prisma 8 is now in release candidate.
I am a software engineer at The Hoop Gang, where the stack is Next.js, TypeScript, Prisma and Postgres, and this is the checklist I would go through on any Prisma app deployed to Vercel. If your issue is connections running out under load, "Too many connections in Postgres on serverless: why it happens and how to fix it" goes deeper, and if you are still choosing an ORM, "Prisma vs Drizzle for a SaaS MVP: versions, migrations, serverless and which to pick" compares them.
## What does "Prisma has detected that this project was built on Vercel" mean?
It means the Prisma Client in your deployment was not regenerated, because Vercel reused cached dependencies and the step that generates the client never ran.
Prisma Client is generated code. It is built from your schema.prisma by the prisma generate command, and historically Prisma ran that automatically after npm install through a postinstall hook. Vercel caches dependencies between deployments, so when nothing in package.json changed, it restores node_modules from cache and the hook does not run. Your schema may have new models, but the deployed client is from an older build, or missing entirely.
Prisma's troubleshooting page quotes the full message: Prisma has detected that this project was built on Vercel, which caches dependencies. This leads to an outdated Prisma Client because Prisma's auto-generation isn't triggered. To fix this, make sure to run the prisma generate command during the build process.
The symptoms vary. Sometimes the build fails with that message. Sometimes TypeScript fails because a model or field does not exist on the client. Sometimes it deploys and a query fails at runtime with an unknown field.
## How do I add prisma generate to the Vercel build?
Run prisma generate as part of every install or build, using one of the three methods in Prisma's docs.
- Add a postinstall script to package.json with the value prisma generate. This is Prisma's recommended option, and it also helps teammates who clone the repo.
- Prefix your build script so it reads prisma generate && next build.
- In the Vercel dashboard, open Settings, then General, then Build and Development Settings, and put prisma generate in front of the build command.
Pick one, not all three. I prefer the build script, because it is visible in the repo and runs every time even when install is skipped.
Two follow-ups matter. Prisma's Vercel guide notes that prisma is a dev dependency and may need to become a standard dependency, because a build that skips dev dependencies cannot run the CLI. And in a monorepo, point the command at the right file, for example prisma generate --schema=./packages/db/schema.prisma, and install Prisma at the root to avoid two versions fighting.
> After changing the build, redeploy once with "Use existing Build Cache" turned off in Vercel so you know the fix works from a clean install.
## What changed in Prisma 7 that breaks older deploy setups?
Prisma 7 moved the generated client out of node_modules, made driver adapters mandatory and moved database configuration into prisma.config.ts.
The Prisma 7 upgrade guide lists the changes that matter for Vercel:
- The generator provider changes from prisma-client-js to prisma-client, and the output field is now required. The client is generated into your project, for example src/generated/prisma, not node_modules.
- Creating a client requires a driver adapter for every database. For Postgres that usually means the PrismaPg adapter from @prisma/adapter-pg.
- Prisma Config, the prisma.config.ts file, is now the default place for how the CLI connects to your database.
- Environment variables are not loaded by default, so the CLI does not read .env unless you load it, for example with dotenv in prisma.config.ts.
- The Rust query engine is gone, and Prisma ships as an ES module.
- prisma migrate dev and prisma db push no longer run prisma generate automatically.
An AI tool that half-upgraded a project often leaves imports pointing at @prisma/client while the new generator writes to src/generated/prisma, or leaves the database URL in schema.prisma where the new CLI no longer looks. Both fail on Vercel even if they happened to work on one laptop.
## Why does npx prisma suddenly fail with a schema error?
Because at the time of writing, the latest tag on npm points at the Prisma 8 release candidate, which does not read schema.prisma.
Prisma's release status page says Prisma 8 is a release candidate, listing prisma at 8.0.0-rc.43 as of December 15, 2026, while @prisma/client stays on 7.10.1 and Prisma 7 remains the stable line. The page warns that plain npx prisma now runs the v8 CLI, which does not read schema.prisma.
That catches builds in three ways: a build command using npx prisma generate without prisma installed locally, a CI step that installs the latest version, and an AI tool that reinstalled packages and bumped the CLI to the RC while the client stayed on 7.
The fix from Prisma's docs:
- Set prisma to ^7 in devDependencies and @prisma/client to ^7 in dependencies.
- Run npm install --save-dev prisma@7 so the lockfile is fixed.
- In CI and one-off commands, use npx prisma@7 instead of npx prisma.
Upgrade to Prisma 8 deliberately, after the final release, not by accident during a deploy.
## What causes PrismaClientInitializationError at runtime?
It means Prisma Client could not start or connect, and the cause is usually the database URL, the database itself or the runtime environment.
Check in this order:
- DATABASE_URL is missing in Vercel for this environment. Variables set only for Production are absent in Preview deployments. "Environment variables undefined on Vercel? Every cause and fix" covers the scoping rules.
- The URL is wrong for the provider, for example missing sslmode=require for a hosted Postgres, a password with unescaped special characters, or a direct connection string where the provider expects the pooled one.
- The database blocks Vercel. IP allowlists, a paused free database or a deleted branch all show up as initialization errors.
- On Prisma 6 or earlier, the Rust engine binary is missing. That error reads "Prisma Client could not locate the Query Engine for runtime rhel-openssl-3.0.x". Adding rhel-openssl-3.0.x to binaryTargets and regenerating fixes the common case, and monorepos sometimes need the @prisma/nextjs-monorepo-workaround-plugin package. Prisma 7 removed this engine, so upgrading to 7 also removes this class of error.
Read the full error in Vercel's runtime logs, not just the browser. The message under the error name usually names the cause directly.
## How should connection pooling work on Vercel?
Use a pooled connection string for the app, keep one Prisma Client per function instance, and reserve the direct connection for migrations.
Each Vercel function instance can open its own database connections, and a traffic spike can create many instances at once. Prisma's Vercel guide says pooling connections to your database is essential. In practice:
- Use your provider's pooler URL, such as Supabase's pooler or Neon's pooled host, for the app's DATABASE_URL.
- Create the client once in a module like lib/prisma.ts and reuse it, using the global singleton pattern so hot reload in dev does not create new clients on every change.
- On Vercel Fluid compute, Prisma's guide pairs a pg Pool with the driver adapter and recommends Vercel's attachDatabasePool helper to manage idle connections.
- Run migrations with the direct, unpooled URL configured in prisma.config.ts.
## Should migrations run during the Vercel build?
No, run prisma migrate deploy from CI or by hand before the deploy, not as Vercel's build command.
It is tempting to set the build to prisma migrate deploy && next build. Prisma's Vercel guide advises running a combined migrate and build only in a CI pipeline, never as Vercel's build command. Every preview deployment would otherwise apply migrations, and if a preview points at your production database, a half-finished branch can change production tables.
A safer setup is a GitHub Action that runs prisma migrate deploy against production when main changes, before or alongside the production deploy. Previews should use a separate database or branch. With Prisma Postgres, the guide describes preview databases where production is not touched.
Also keep generate and migrate separate in your head: generate builds the client code and is safe in every build; migrate changes the database and should happen once, on purpose.
## A worked example: a booking app that deploys but cannot query
Here is an illustration with a made-up tutoring service whose AI-built booking app uses Next.js, Prisma and a hosted Postgres database. The owner asked the AI tool to "upgrade everything". The build now fails with the built-on-Vercel message, and after a quick postinstall fix it deploys but every page throws PrismaClientInitializationError.
What I would do, about half a day including testing:
- Check package.json: prisma is on the 8 RC, @prisma/client on 7. Pin both to ^7 and reinstall.
- Move to the prisma-client generator with output set to src/generated/prisma, and update imports in lib/prisma.ts.
- Add prisma.config.ts with the direct URL for the CLI and load env with dotenv.
- Create the client with the PrismaPg adapter and the pooled DATABASE_URL.
- Set the build script to prisma generate && next build, add DATABASE_URL to Preview as well as Production, and redeploy without cache.
- Move prisma migrate deploy into a GitHub Action.
## When should I get help with Prisma on Vercel?
Get help when the error changes every time you fix something, or when a half-finished upgrade touched the generator, imports and config at once.
One missing generate step is a five-minute fix. A mixed Prisma 7 and 8 install, imports pointing at two client locations, and a preview deployment writing to the production database is a different job. If you want me to handle it, the Quick Fix package from $60 covers one bug like a failing Prisma build in about 2 days, and Fix Plus Features from $200 covers up to three fixes plus one small feature in about 5 days, which suits a full Prisma 7 cleanup with pooling and a migration workflow.
## The bottom line
Most Prisma errors on Vercel come from the client not being generated in the build, a version mix between the CLI and the client, or a database URL the deployment cannot use. Add prisma generate to the build, pin Prisma 7 until Prisma 8 ships for real, follow Prisma 7's generator, adapter and config rules, use a pooled URL for the app, and run migrations from CI rather than the Vercel build.`,
  },
  {
    slug: 'gemini-cli-vs-claude-code',
    title: 'Gemini CLI vs Claude Code (plus Codex CLI): cost, access and which to use',
    description: 'Gemini CLI vs Claude Code at the time of writing: who can still use Gemini CLI after the Antigravity CLI switch, current prices, Codex CLI, and an honest pick per reader.',
    date: d,
    keywords: ['Gemini CLI vs Claude Code', 'Gemini CLI or Claude Code', 'Antigravity CLI vs Claude Code', 'Claude Code pricing', 'Codex CLI vs Gemini CLI'],
    service: 'fix-ai-built-app',
    shortAnswer: 'At the time of writing, Gemini CLI only serves paid Gemini API keys, Vertex AI and Gemini Code Assist Standard or Enterprise, because Google moved free and Google AI Pro or Ultra users to Antigravity CLI on June 18, 2026. Claude Code needs a paid Claude plan from $20 a month or API billing; it is the safer pick for most people finishing a real app, while Gemini CLI suits teams already paying for Google Cloud.',
    takeaways: [
      'Google replaced Gemini CLI with Antigravity CLI for free users and Google AI Pro and Ultra subscribers on June 18, 2026, so the old free Gemini CLI tier is gone.',
      'Gemini CLI still works with paid Gemini API keys, Vertex AI and Gemini Code Assist Standard or Enterprise, and it remains open source under Apache 2.0.',
      'At the time of writing, Claude Code is included in Claude Pro at $20 a month billed monthly, Max at $100 and Ultra at $200, and it is not included in the free plan.',
      'At the time of writing, OpenAI Codex CLI is included from ChatGPT Plus at $20 a month and is also open source under Apache 2.0.',
      'Whichever tool you pick, the review, testing and security checks matter more than the model, especially on an app with real users.',
    ],
    faqs: [
      { q: 'Is Gemini CLI still free?', a: 'At the time of writing, no, because the free Google account sign-in now routes to Antigravity CLI, and Gemini CLI itself works with paid API keys, Vertex AI and Code Assist Standard or Enterprise licenses.' },
      { q: 'Is Claude Code free?', a: 'At the time of writing, Claude Code is not included in the free Claude plan, but it is included in Pro, Max, Ultra and Team plans, or you can pay per token with an API key.' },
      { q: 'Should I switch from Gemini CLI to Antigravity CLI?', a: 'If you used Gemini CLI through a free Google account or a Google AI Pro or Ultra subscription, Google says Antigravity CLI is the replacement and publishes a migration guide.' },
      { q: 'Which is better for a non-developer, Gemini CLI or Claude Code?', a: 'Neither is ideal for someone who cannot read code, because both run commands and change files in your project, but Claude Code on a flat monthly plan is easier to budget than per-token API billing.' },
      { q: 'Can Thomas Osayi finish an app I started with Claude Code or Gemini CLI?', a: 'Yes, if the core features already work, the Finish and Launch package from $600 covers fixes, a security pass and deployment in about 10 days.' },
    ],
    sources: [
      { title: 'An important update: Transitioning Gemini CLI to Antigravity CLI', publisher: 'Google for Developers Blog', url: 'https://developers.googleblog.com/an-important-update-transitioning-gemini-cli-to-antigravity-cli/' },
      { title: 'Gemini CLI: Quotas and pricing', publisher: 'Gemini CLI', url: 'https://geminicli.com/docs/resources/quota-and-pricing' },
      { title: 'Plans and pricing', publisher: 'Claude', url: 'https://claude.com/pricing' },
      { title: 'Codex Pricing', publisher: 'OpenAI', url: 'https://learn.chatgpt.com/docs/pricing' },
      { title: 'Antigravity pricing', publisher: 'Google', url: 'https://antigravity.google/pricing' },
    ],
    body: `If you searched for Gemini CLI vs Claude Code, you probably remember Gemini CLI as the generous free option and Claude Code as the paid one that many developers preferred for serious work. That comparison changed in 2026. Google moved most individual users off Gemini CLI and onto a new tool, Antigravity CLI, so the first question is no longer which is better but whether you can still use Gemini CLI at all.
This post covers who can still run Gemini CLI, what each tool costs at the time of writing, how they compare for finishing a real app, and where OpenAI Codex CLI fits as a third option. I have already written "Claude Code vs Codex for finishing your app: cost, workflow and which to pick" and "Cursor vs Claude Code vs Windsurf for finishing an AI-built app", so this one stays on the Gemini side of the question.
## Can you still use Gemini CLI?
Yes, but only through paid API keys, Vertex AI or a Gemini Code Assist Standard or Enterprise license, because Google moved free and consumer subscribers to Antigravity CLI.
On May 19, 2026, Google's developer blog announced that Gemini CLI was being folded into Google Antigravity, with a new terminal tool called Antigravity CLI. On June 18, 2026, Gemini CLI stopped serving requests for Google AI Pro and Ultra subscribers and for free users of Gemini Code Assist for individuals. The Gemini CLI site now carries a notice that it was replaced by Antigravity CLI on that date for unpaid tier and Google One users.
Organizations on Gemini Code Assist Standard or Enterprise kept their access, and the post says Gemini CLI remains accessible with paid Gemini API keys and Google Cloud's agent platform keys. Gemini CLI itself is still open source under Apache 2.0 at the time of writing.
So the real comparison for most individuals is Claude Code against Antigravity CLI, and for companies already on Google Cloud it is still Claude Code against Gemini CLI. I cover both.
## How do Gemini CLI and Claude Code work day to day?
Both are terminal agents that read your project, plan changes, edit files and run commands, with you approving actions as they go.
You install each from npm, open a terminal in your project folder and describe the task, for example "the checkout page shows the wrong total when a discount code is applied, find out why and fix it". The agent reads the relevant files, proposes edits, runs your tests or build, and iterates. Both support a project instructions file in the repo (GEMINI.md for Gemini CLI, CLAUDE.md for Claude Code) where you describe the stack, commands and rules, plus MCP servers for connecting outside tools, custom commands and hooks.
The difference is less about features and more about the model behind it, the pricing model, and how the tool behaves on long, multi-step work in a messy codebase. Gemini CLI runs Google's Gemini models; the Gemini CLI site notes it has not been optimized for the newest Gemini 4 Neon model and points people to Antigravity for it. Claude Code runs Anthropic's Claude models.
## Gemini CLI vs Claude Code vs Codex CLI: the options side by side
Each option suits a different reader, so here is each one on its own terms, with prices as listed on the official pages at the time of writing.
### Gemini CLI
- Best for: teams already paying for Google Cloud, Vertex AI or Gemini Code Assist Standard or Enterprise, and developers who want an open source agent they can inspect or fork.
- Cost range: pay per token through a paid Gemini API key or Vertex AI, or included in a Code Assist license. The quotas page lists 1,500 requests per user per day for Code Assist Standard and 2,000 for Enterprise.
- Pros: open source under Apache 2.0, fits Google Cloud billing and compliance, extensions and MCP support, and no separate subscription if your company already has Code Assist.
- Cons: no free individual path any more, per-token billing is harder to predict, the Gemini CLI site recommends Antigravity for the newest models, and the product's long-term direction is clearly toward Antigravity CLI.
### Antigravity CLI (Gemini CLI's replacement)
- Best for: individuals who used Gemini CLI for free or through Google AI Pro or Ultra.
- Cost range: the Antigravity pricing page lists an Individual plan at $0 a month that includes the CLI with a weekly baseline quota, with higher quotas on Google AI Pro and Ultra.
- Pros: a free tier still exists, it keeps Agent Skills, hooks, subagents and extensions (now called Antigravity plugins), and Google publishes a migration guide.
- Cons: Google said at launch that it would not have full feature parity with Gemini CLI right away, and it is a newer tool with less community history.
### Claude Code
- Best for: developers and technical founders finishing or maintaining a real app who want predictable monthly cost.
- Cost range: at the time of writing, included in Claude Pro at $20 billed monthly ($17 a month on the annual plan), Max at $100 a month and Ultra at $200 a month, plus Team seats from $20. Not included in the free plan. You can also pay per token with an API key.
- Pros: strong at multi-file changes and debugging across a codebase, flat pricing on subscription plans, mature CLAUDE.md, hooks, subagents and MCP support.
- Cons: no free tier, usage limits reset every five hours and weekly on subscription plans, and it is not open source.
### OpenAI Codex CLI
- Best for: people already paying for ChatGPT who want a terminal agent without another subscription.
- Cost range: at the time of writing, the Codex CLI is included from ChatGPT Plus at $20 a month, with Pro plans from $100 and Business at $20 per user per month billed annually. The Free and Go plans include Codex in the desktop app only.
- Pros: open source under Apache 2.0, bundled with a ChatGPT plan many people already have, and usable with API billing.
- Cons: usage limits vary widely by model, and its workflow differs from Claude Code enough that switching tools mid-project costs time.
## Which is cheaper, Gemini CLI or Claude Code?
For an individual, Claude Code on a $20 plan is usually easier to budget, while Gemini CLI is only cheaper if your company already pays for Code Assist or Google Cloud.
The old reason to choose Gemini CLI was its free daily allowance through a Google account. That path now leads to Antigravity CLI instead. Gemini CLI itself bills per token through a paid API key, which means a long debugging session in a large codebase can cost more than you expect, and you only find out at the end of the month. Set a budget alert in Google Cloud if you go that route.
Claude Code on Pro costs a flat $20 a month billed monthly at the time of writing. When you hit the five-hour or weekly limit you wait or upgrade to Max, but you do not get a surprise bill. If you want a free terminal agent, Antigravity CLI's Individual plan is the option to try.
> Whatever you pick, check the official pricing page before you commit, because all three companies changed plans and limits more than once in 2026.
## Which one is better for finishing an AI-built app?
For most people finishing an app that has real users, I would start with Claude Code, and use Gemini CLI only if your organization already standardizes on Google.
Finishing an app is not writing new features from a blank page. It is reading code another tool wrote, finding why the login loop happens, fixing row level security, tightening an API route and getting the build green. That work rewards an agent that stays careful across many files and explains what it changed. Claude Code is my recommendation for that kind of long, multi-file fix, partly for the model and partly because flat monthly pricing lets you iterate without watching a token meter, though results depend heavily on how clearly you describe the task and how well you review the diff.
Gemini CLI is a reasonable tool, and a company paying for Code Assist Enterprise gets it without extra spend. But with Google steering individuals to Antigravity and the Gemini CLI site recommending Antigravity for newer models, I would not start a new personal workflow on Gemini CLI today.
## A worked example: one bug, three tools
Here is an illustration with a made-up bakery whose online ordering app was built in Lovable and exported to GitHub. The bug: orders placed after 9pm show up on the wrong day in the kitchen dashboard.
- With Claude Code, the owner's developer friend writes a CLAUDE.md with the stack, the timezone rule and the test command, describes the bug, and reviews the proposed change to how order dates are stored. Cost: inside a $20 Pro plan.
- With Gemini CLI on a paid API key, the same task works similarly, with a GEMINI.md file instead, and a per-token bill that depends on how much of the codebase the agent reads.
- With Antigravity CLI on the free Individual plan, it costs nothing until the weekly quota runs out.
In all three cases the fix is only as good as the review: checking that old orders were not shifted, that the dashboard and receipts agree, and that the build passes before deploying.
## When should you skip both and get help?
Skip the agents when you cannot judge whether the change they made is correct, especially around payments, authentication and personal data.
A terminal agent multiplies the skill of the person driving it. If you can read a diff and run the app, it saves hours. If you cannot, it can confidently rewrite your auth flow and you will not know until a customer reports seeing someone else's order. That is where a person who reads the code is worth more than a better model.
If that is where you are, the Quick Fix package from $60 covers one bug in about 2 days, and the Finish and Launch package from $600 covers apps whose core features already work, with fixes, a security pass and deployment in about 10 days. The fix your AI-built app page explains the process.
## The bottom line
Gemini CLI vs Claude Code is now partly a question of access. At the time of writing, Gemini CLI serves paid API keys, Vertex AI and Code Assist Standard or Enterprise, while free and Google AI Pro or Ultra users were moved to Antigravity CLI on June 18, 2026. Claude Code starts at $20 a month on Claude Pro and is my pick for most people finishing a real app. Gemini CLI fits teams already on Google Cloud, Antigravity CLI is the free option, and Codex CLI makes sense if you already pay for ChatGPT.`,
  },
];
