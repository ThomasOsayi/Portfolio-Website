// Generated articles, batch 32 (Dec 4 2026). Prices come only from the packages in seo.ts.
import type { Post } from '../seo';

const d = '2026-12-04';

export const postsGen32: Post[] = [
  {
    slug: 'bolt-supabase-connection-error',
    title: 'Bolt Supabase not connecting? Fix the wrong project, missing env vars, keys and RLS',
    description: 'Bolt Supabase not connecting? Check which database Bolt is using, missing env vars after export, publishable vs secret keys, RLS empty arrays and migrations.',
    date: d,
    keywords: ['Bolt Supabase not connecting', 'Bolt.new Supabase error', 'Bolt Database vs Supabase', 'supabaseUrl is required', 'Supabase returns empty array'],
    service: 'fix-ai-built-app',
    shortAnswer: 'When a Bolt app stops talking to Supabase, it is usually pointed at a different database than you think (Bolt Database instead of your own Supabase project), the Supabase URL and key never made it into the exported or deployed build, or row level security is quietly returning empty arrays. Check those three in that order before touching the code.',
    takeaways: [
      'New Bolt projects use Bolt Database by default, and its Supabase project does not appear in your own Supabase dashboard until you claim it.',
      'Vite only exposes variables that start with VITE_ to the browser, and it bakes them in at build time, so a deploy without them ships a broken client.',
      'The publishable or anon key belongs in the browser, and the secret or service role key never does.',
      'With row level security on and no matching policy, Supabase returns an empty array with no error, which looks exactly like a connection problem.',
      'A free Supabase project pauses after about a week of low activity, and Bolt then shows the database as disconnected.',
    ],
    faqs: [
      { q: 'Why does my Bolt project not show up in my Supabase dashboard?', a: 'By default Bolt creates the database under its own organization as Bolt Database, so you only see it in your Supabase account after you claim it from the Advanced database settings.' },
      { q: 'What does supabaseUrl is required mean in a Bolt app?', a: 'The Supabase client was created with an undefined URL, which almost always means the VITE_SUPABASE_URL variable was missing when the app was built.' },
      { q: 'Why does my Supabase query return an empty array but no error?', a: 'Row level security is on and no policy lets the current user read those rows, so Postgres returns zero rows instead of an error.' },
      { q: 'Can I connect my own Supabase project to Bolt on the free plan?', a: 'Not at the time of writing: Bolt says connecting or claiming a Supabase database requires a Pro or Teams plan, while Bolt Database is included on every plan.' },
      { q: 'Should I put the Supabase service role key in my Bolt app?', a: 'No, the service role or secret key bypasses every RLS policy and must only live on a server or in an edge function secret.' },
      { q: 'Can Thomas Osayi fix a Bolt app that will not connect to Supabase?', a: 'Yes, a single connection bug usually fits the Quick Fix from $60 in about 2 days, and a connection problem plus missing policies fits Fix Plus Features from $200.' },
    ],
    sources: [
      { title: 'Supabase integration', publisher: 'Bolt', url: 'https://support.bolt.new/integrations/supabase' },
      { title: 'Advanced database settings', publisher: 'Bolt', url: 'https://support.bolt.new/cloud/database/advanced' },
      { title: 'Supabase project provisioned via Bolt not visible in dashboard', publisher: 'Supabase', url: 'https://supabase.com/docs/guides/troubleshooting/supabase-project-provisioned-via-bolt-not-visible-in-dashboard-7188fc.md' },
      { title: 'Understanding API keys', publisher: 'Supabase', url: 'https://supabase.com/docs/guides/api/api-keys' },
      { title: 'Env variables and modes', publisher: 'Vite', url: 'https://vite.dev/guide/env-and-mode' },
    ],
    body: `A Bolt app that worked yesterday and now shows a blank list, a spinner that never ends, or a login button that does nothing is one of the most common things people send me. The code usually looks fine. The problem is almost always one layer down: which database the app is pointed at, which key it is holding, and whether that database is willing to hand over rows to this particular user.
This post is the order I check things in when the complaint is "Bolt Supabase not connecting". Facts about Bolt and Supabase come from their own docs at the time of writing, and Bolt changes quickly, so if a menu has moved, the logic still holds.
## Why is my Bolt app not connecting to Supabase?
Most of the time it is connecting fine, just to the wrong place, with the wrong key, or into a policy that hides every row.
A real network failure is the rarest cause. What I see far more often is one of these:
- The project uses Bolt Database, and you are looking for data in a separate Supabase project you created yourself.
- The app was exported to GitHub or deployed to Netlify or Vercel, and the Supabase URL and key were never added there.
- The browser is using the wrong key, or a key from a different project.
- Row level security is enabled and no policy matches, so every query returns an empty array.
- The tables exist in Bolt's preview database but the migrations were never run on the database the live site uses.
- A free Supabase project paused itself after a quiet week.
Each of these produces the same symptom in the UI, which is why guessing wastes days. Open the browser console and the network tab first. A request that never fires points at configuration. A request that returns 401 points at keys. A request that returns 200 with an empty array points at row level security. That one observation removes half of the list before you change anything.
## Is Bolt using Bolt Database or your own Supabase project?
New Bolt projects use Bolt Database by default, so the data may live in a Supabase project that does not belong to your account.
According to Bolt's help center, Bolt Database is included on every plan, and Supabase is an alternative for Pro and Teams plans. Supabase's own troubleshooting article explains the confusing part: a database Bolt provisions is linked to Bolt's organization, not yours, so it will not show up when you log in to supabase.com. People create a fresh Supabase project, paste its keys somewhere, and then wonder why the tables are empty. They are looking at a different database.
To see which one you have, open the database icon in Bolt and go to the Advanced tab. From there Bolt offers two moves:
- Claim moves the Bolt Database into your own Supabase organization and keeps the data. You must be an owner of that organization.
- Connect points the project at an existing or new Supabase database instead. Bolt warns this replaces the current connection and may cause data loss.
Both options are greyed out unless you are on a Pro or Teams plan, which is the answer to a lot of "the button does nothing" messages. Bolt also notes it cannot move a Supabase database back into Bolt Database, so claim on purpose, not as an experiment.
## Are the Supabase environment variables missing after export or deploy?
If the app broke the moment it left Bolt, the Supabase URL and key were almost certainly not set where the new build runs.
Bolt projects are usually Vite apps, and Vite has two rules that cause this. Only variables whose names start with VITE_ are exposed to browser code, and those values are replaced into the bundle at build time. So a Supabase client that reads VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY (or a publishable key variable) works inside Bolt, where those values exist, and breaks on Netlify or Vercel, where nobody added them.
The tell is an error on page load: the Supabase client throws supabaseUrl is required. when it is created with an undefined URL.
The fix:
- Open the .env file in the Bolt project or the exported repo and copy the variable names exactly.
- Add each one in your host's environment variable settings, for the production environment.
- Trigger a fresh deploy. Changing a variable does nothing to a bundle that was already built.
> Search the built JavaScript in the browser for your Supabase project URL. If it is not there, the variable was missing at build time, no matter what the dashboard shows now.
If you are still moving the project out, How to export a Bolt project to GitHub, run it locally and deploy it covers that path end to end.
## Are you using the right key: publishable, anon or secret?
The browser should hold the publishable key (or the legacy anon key), and the secret or service role key should never be in front end code.
Supabase now has two sets of keys. The newer publishable key starts with sb_publishable_ and the secret key starts with sb_secret_. The legacy anon and service_role keys are long JWTs that start with eyJ. At the time of writing, Supabase says the legacy keys still work alongside the new ones until you disable them, with deprecation planned for early 2027.
The rules from Supabase's API keys guide are simple:
- Publishable or anon: safe in the browser, limited by row level security.
- Secret or service_role: bypasses every RLS policy, and Supabase blocks browser requests that use a secret key with a 401.
Three key mistakes come up again and again in AI-built apps. A key from an old project pasted next to a URL from a new one, which returns Invalid API key. Legacy keys disabled in the dashboard while the app still uses them. And the worst one: someone hits an RLS wall, the AI suggests the service role key, and now the "fix" exposes the whole database to anyone who opens dev tools. If you find a secret key in client code, rotate it in the dashboard before doing anything else.
## Why does Supabase return an empty array instead of an error?
Because row level security filters rows silently: a policy that does not match returns zero rows, not an error.
Supabase's docs put it directly: once RLS is enabled, no data is accessible through the API with a publishable key until you create policies. A missing grant raises error 42501. A policy that simply does not match raises nothing. Your app receives an empty array, renders an empty state, and it looks exactly like a broken connection.
To confirm it, open the SQL editor in the Supabase dashboard and run the same select. The SQL editor runs with elevated rights, so if the rows appear there and not in the app, the connection is fine and the policy is the problem. Then check:
- Is RLS enabled on the table, and does it have a select policy at all?
- Does the policy compare auth.uid() to the right column, such as user_id?
- Is the user actually logged in when the query runs, or does the request fire before the session loads?
- For inserts, is there an insert policy with a with check clause?
Writing policies well is its own topic, and I cover it in Is your Lovable or Bolt app leaking data? Check Supabase row level security. The short version: never fix an empty array by disabling RLS.
## Have the migrations actually been applied to this database?
If the error mentions a missing table or column, the schema Bolt generated never reached the database the app is talking to.
Bolt writes database changes as SQL migration files, typically in a supabase/migrations folder. Inside Bolt they run against the connected database. The trouble starts when the connection changes. If you connect a new Supabase project, or claim one and later point the app at another, the new database starts empty and the old migrations do not replay themselves.
The errors are specific, which helps. PostgREST returns messages such as relation "public.bookings" does not exist, or Could not find the table 'public.bookings' in the schema cache. A column error reads like column bookings.status does not exist.
To fix it:
- Open the migrations folder and list the files in order. The timestamps in the names are the order.
- Compare against the Table Editor in the Supabase dashboard for the project the app uses.
- Run the missing files in order in the SQL editor, or with the Supabase CLI if you have the repo locally.
- If you just ran a new table, reload the schema cache, or give it a minute, before testing again.
For anything beyond a one-off catch-up, How to change your Supabase database safely with migrations walks through doing this without damaging live data.
## Is the Supabase project paused?
If nothing has changed in your code and the app suddenly cannot reach the database, check whether a free project paused itself.
Bolt's help center calls this out: on Supabase's Free plan, databases pause after a week of low activity, even for published projects. When that happens, Bolt shows the database as disconnected, and every request from your live site fails. The fix Bolt gives is to open the project in the Supabase dashboard and click Resume project.
This catches people out because the app looked finished. It was built, tested, deployed, and then left alone for a week while the owner waited for launch day. The first visitor hits a dead backend.
Resuming takes a few minutes and keeps the data. If the project has real users, the honest fix is a paid Supabase plan rather than a scheduled ping, and I explain that trade-off in the post on paused Supabase projects. For a demo or side project, resuming when needed is fine.
## A worked example: a booking app that broke after export
Here is an illustration of how these causes stack up, using a made-up business.
A small yoga studio builds a class booking app in Bolt. It works in preview: classes load, members sign up, bookings save. The owner exports it to GitHub, deploys to Netlify, and the live site shows a white screen.
Step one is the console, which says supabaseUrl is required. The Netlify site has no environment variables. Adding VITE_SUPABASE_URL and the key, then redeploying, brings the page back.
Step two: classes now load, but My bookings is always empty. The network tab shows a 200 response with an empty array. In the SQL editor, the bookings rows are there. The bookings table has RLS enabled and only an insert policy, no select policy. A select policy matching auth.uid() to member_id fixes it.
Step three: the owner had also created a separate Supabase project months ago and pasted its keys into a test branch. Those keys were for an empty database. Deleting that branch removes the last source of confusion.
None of these were code bugs in the usual sense. Each took minutes once the symptom was read correctly.
## When should you hire someone to fix it?
Bring in help when you have checked the database, keys, policies and migrations and the app still fails, or when you are about to paste a secret key into the browser to make it work.
Connection problems are usually quick once diagnosed, which is why I price them as small jobs. A single broken connection or missing set of variables is a Quick Fix from $60, delivered in about 2 days. If it is the connection plus missing policies plus a migration that never ran, that is Fix Plus Features from $200 over 5 days. If the app's core features already work and you want it production ready on your own Supabase account with your own domain, Finish and Launch from $600 covers it in about 10 days.
Whoever you hire, ask them to show you where each value lives: which Supabase project, which variables on the host, which policies on which tables. You should finish the job understanding your own setup, not just with a working app.
## The bottom line
A Bolt app that will not connect to Supabase is almost never a mystery. Find out which database it is really using, confirm the URL and publishable key exist in the environment where the app is built, and run the failing query in the SQL editor to tell a policy problem from a connection problem. Apply any migrations that never ran, resume the project if it paused, and keep the secret key off the front end no matter how tempting the shortcut looks.`,
  },
  {
    slug: 'replit-database-not-working-after-deploy',
    title: 'Replit database not working after deploy? Dev vs production databases, secrets and missing data',
    description: 'Replit database not working after deploy? How development and production databases differ, why secrets do not carry over, where data went and how to fix it.',
    date: d,
    keywords: ['Replit database not working after deploy', 'Replit production database', 'Replit secrets deployment', 'Replit data disappeared after publish', 'Replit DATABASE_URL'],
    service: 'fix-ai-built-app',
    shortAnswer: 'A published Replit app uses a separate production database with its own DATABASE_URL, and secrets you set in the workspace do not carry over, so the live app often looks empty or fails to connect even though preview works. Check which database the published app reads, add production secrets in the Publishing pane, and never write data to the app filesystem, which resets on every publish.',
    takeaways: [
      'Every Replit app gets a development database, and the published app uses a separate production database created when you publish.',
      'Both databases are reached through DATABASE_URL, but each environment gets a different value, so the same code reads different data.',
      'Secrets set in the Project Editor do not carry over to the published app and must be added in the Publishing pane.',
      'Data written to files or a SQLite file in a published app disappears, because the published filesystem resets on every publish.',
      'Choosing create new instead of rename in a migration drops the old column or table and its data.',
    ],
    faqs: [
      { q: 'Why is my published Replit app empty when preview has data?', a: 'Preview reads the development database and the published app reads a separate production database, so the test data you created in preview is not there unless you copied it.' },
      { q: 'Do Replit secrets work in deployments automatically?', a: 'No, Replit says secrets set in the Project Editor do not carry over to the published app, so you add production values in the Publishing pane.' },
      { q: 'Why did my Replit app lose data after I republished?', a: 'Either the app stored data on the filesystem, which resets on every publish, or a migration dropped a table or column, often because create new was chosen instead of rename.' },
      { q: 'Can the Replit Agent change my production database?', a: 'Not directly: Replit says the Agent reads production through a read-only replica and applies schema changes only through the publish flow after you approve them.' },
      { q: 'How do I recover a deleted Replit production database?', a: 'Replit keeps a removed production database in a seven-day soft-delete period, and you contact Replit Support within that window to recover it.' },
      { q: 'Can Thomas Osayi fix a Replit app whose database broke after deploy?', a: 'Yes, a single production database issue usually fits the Quick Fix from $60, and moving the app to a setup you control fits Finish and Launch from $600.' },
    ],
    sources: [
      { title: 'Development and production databases', publisher: 'Replit Docs', url: 'https://docs.replit.com/features/data-and-storage/development-and-production' },
      { title: 'Publish database changes', publisher: 'Replit Docs', url: 'https://docs.replit.com/features/data-and-storage/publish-database-changes.md' },
      { title: 'Deployment troubleshooting', publisher: 'Replit Docs', url: 'https://docs.replit.com/cloud-services/deployments/troubleshooting' },
    ],
    body: `Replit makes publishing feel like one button, which is exactly why the database surprises people. The app works in the workspace, you click Publish, and the live version shows no data, throws a connection error, or loses records every time you ship an update. Nothing is broken in the way you think. The published app is running in a different environment, against a different database, with a different set of secrets.
Below is how that setup works today, based on Replit's own docs at the time of writing, and how I track down which part is failing. Replit has changed its database infrastructure more than once, so I note where older apps behave differently.
## Why does my Replit database work in preview but not after deploy?
Because preview and the published app use two different databases, and the published one starts out separate from everything you tested.
Replit's docs describe two environments. Every Replit app gets a development database automatically. You and the Agent use it while building, and the Agent can create and change tables there. When you publish, Replit creates a production database that stores the live data for the published app. The Agent can only read production through a read-only replica, and you are billed for its compute and storage.
After publishing, the Project Editor keeps using development, and the published app uses production. That separation is a good thing, since experiments cannot wreck live data, but it explains most "it worked in preview" reports:
- Test accounts and sample rows you created live in development, not production.
- Schema changes reach production only when you publish and approve them.
- Secrets you added in the workspace are not automatically available to the published app.
- Any manual edit you make in production is invisible to preview.
So the first question is never "why is the database broken". It is "which database is this request hitting, and what is in it".
## Which database is my published app actually using?
It uses whatever DATABASE_URL, or other connection variable, the published environment provides, and that may not be the database you expect.
Both environments read a variable called DATABASE_URL, but each gets its own value. In the workspace, Shell and Agent sessions it points at development. On Replit's current infrastructure it is managed for you and often does not appear in Secrets at all. The published app receives a separate DATABASE_URL pointing at production, and production secrets live under Publishing.
Things go wrong when the code does not read the variable you think it reads. If you added your own DATABASE_URL by hand, or the app connects through something like SUPABASE_DATABASE_URL, the published app may be talking to a third database entirely. Replit's docs suggest comparing the endpoint ID, the part of the host starting with ep-, between the production database Settings tab and the production secrets in Publishing.
A few more details from the docs that matter here:
- The Shell shows REPLIT_ENVIRONMENT=production, but that describes the platform. Published apps run with REPLIT_DEPLOYMENT=1.
- Development databases created before December 4, 2025 were on Neon. When the app is upgraded to Replit's newer Helium infrastructure, the old string is saved as NEON_DATABASE_URL, and code that hardcodes it keeps pointing at the old database.
> Never paste a full connection string into a chat, a ticket or a screenshot. It contains the password. Compare the ep- part only, and regenerate credentials if one leaks.
## Did my secrets carry over to the deployment?
Probably not: Replit says secrets set in the Project Editor do not carry over to the published app.
This is the single most common cause I see of a published Replit app that fails right away. Your API keys, your Stripe key, your session secret and any external database URL all sit in the workspace Secrets tab. The published app does not inherit them. Replit's troubleshooting page lists the symptoms: errors about undefined values, failed API calls and database connection failures.
The fix is mechanical:
- Open the Secrets tab in the workspace and list every key name your code reads.
- Open the Publishing pane and add each one for production, with production values where they differ.
- Republish, then open the Logs tab in the Publishing pane and look for the first error after startup.
Two traps are worth checking. First, a session or JWT secret that differs between environments will log every user out, which is expected, but it surprises people. Second, if your code throws on startup when a variable is missing, that is good: it fails loudly. If it falls back to a default, the published app may run quietly against nothing. I would rather an app crash with "DATABASE_URL is not set" than limp along.
## Why did my data disappear after publishing?
Usually one of three things: you were looking at the other database, the app wrote data to the filesystem, or a migration dropped a table or column.
Start with the first, because it is the most common and the least scary. Open the Database tool, switch between development and production, and look at the same table in each. If the rows are in development, nothing was lost. They were never in production. On Replit's current infrastructure, a production database is created automatically on publish if development contains data. On the older Neon setup there was a Create production database toggle with an option to copy development data. Replit's docs warn to copy only data that is safe for live users, because development usually holds test accounts and half-finished content.
The second cause is files. Replit states that the filesystem of a published app is not persistent and resets every time you publish. Anything the app saved to disk at runtime, such as uploaded images, a JSON file used as a database, or a SQLite file, is gone after the next publish.
The third cause is a migration that removed data, which the next sections cover. If you deleted the production database itself, Replit keeps it in a seven-day soft-delete period, and you contact support within that window to get it back.
## Why did my schema changes not reach production, or break it?
Schema changes reach production only through the publish flow, and that flow has limits on what it copies.
When you publish, Replit compares the development and production schemas, generates SQL to make production match, validates that SQL on a temporary copy of production, and applies it after the build. Under the hood it uses drizzle-kit. The docs list what it handles: tables, columns, indexes, constraints, views and row level security policies. It does not copy domains, functions, procedures, triggers or grants, and its role support is limited. It also only compares the public schema, so tables in a custom schema can be missed.
That explains a classic failure: the Agent added a Postgres function or trigger in development, everything works in preview, and in production the function simply does not exist. The error is a plain function does not exist message in the logs.
Two more rules from the docs:
- Do not put schema changes such as drizzle-kit push or CREATE TABLE IF NOT EXISTS in build commands or startup code, because they bypass the review step.
- A column you add by hand in production becomes part of the next comparison, so the next publish will propose dropping it unless development has it too.
If you need functions or triggers in production, add them deliberately and keep a copy of the SQL in the repo.
## What do the Replit migration warnings mean?
They mean the publish would change data in production, and the rename versus create new question is the one most likely to cost you rows.
Replit shows a few specific messages in the Publish pane. Development database changes detected means it found schema differences and is generating a migration. Detected potential conflicts, please review means it needs an answer from you before continuing. Migrations failed validation, please review means the SQL failed on the test copy of production.
The conflict question is the dangerous one. When you rename a column or table, Replit cannot always tell whether you renamed it or deleted one and created another. If you choose create new, the old column or table is dropped along with its data. Replit's docs call this the most common cause of lost production data. The same care applies to unique constraints added to tables that already have rows, required columns added without defaults, and column type changes that existing values may not survive.
When a change could remove data from a populated table, the pane turns orange and lists the affected tables with row counts. Read the SQL anyway: the warning only covers tables with production rows, so dropping an empty table shows nothing. Approved migrations cannot be recalled from the Publish pane. Undoing one means a reverse change and a new publish, or Replit's data recovery process.
## What if the app stores data in files or SQLite?
Move that data into the database or a storage service, because a published Replit app loses anything written to its filesystem on the next publish.
AI agents sometimes take the shortest path to "save this": write a JSON file, or use SQLite because it needs no setup. In the workspace that appears to work forever. In a published app, Replit's troubleshooting docs are clear that the filesystem resets on every publish and recommend a database or storage service instead.
The signs are easy to spot once you know them:
- A file named something like data.json, db.json or database.sqlite in the project.
- Imports of better-sqlite3, sqlite3 or a JSON file read and written with fs.
- Uploaded images saved to an uploads folder rather than object storage.
The fix is to move the records into the Postgres database Replit already gives you and move uploads into object storage. That is real work, since every place that reads or writes the file has to change, but it is the only version that survives a publish. If you are planning to leave Replit anyway, How to move a Replit app to Vercel: code, env vars, database and build settings covers doing the move and this cleanup together.
## A worked example: an inventory app that kept forgetting
Here is an illustration with a made-up business.
A small print shop builds an inventory tracker in Replit with the Agent. In the workspace it is perfect. After publishing, staff report that new items vanish every few days, and the owner's test products appear nowhere on the live site.
First, the Database tool. The test products are in development and production is nearly empty. That part is expected: they were test data, and nobody should copy them over.
Second, the vanishing items. The code shows the Agent saved product photos to an uploads folder and kept a running stock count in a stock.json file. Every time someone republished a small text change, the filesystem reset and the count went back to the version in the repo. Moving the count into a Postgres table and the photos into object storage stops the losses.
Third, a supplier column renamed in development was published with create new selected, which dropped the old column. The data came back through Replit's recovery process, and from then on the owner reads the migration SQL before approving.
## The bottom line
When a Replit database stops working after deploy, treat it as two environments, not one. Confirm which DATABASE_URL the published app reads, add every secret again in the Publishing pane, and check whether the data you are missing ever existed in production. Keep runtime data out of the filesystem, answer rename questions carefully, and read the migration SQL before you approve it. If you would rather hand it off, a single production database problem fits my Quick Fix from $60 in about 2 days, and a fuller cleanup before launch fits Fix Plus Features from $200.`,
  },
  {
    slug: 'lovable-vs-base44',
    title: 'Lovable vs Base44: pricing, backend, code ownership and which one to build in',
    description: 'Lovable vs Base44 compared: pricing at the time of writing, backend and database, GitHub sync and code ownership, hosting, and an honest pick for each type of builder.',
    date: d,
    keywords: ['Lovable vs Base44', 'Base44 vs Lovable pricing', 'Base44 export code', 'Lovable or Base44 for non-technical founders'],
    service: 'fix-ai-built-app',
    shortAnswer: 'Lovable and Base44 both build full apps from a prompt, but Lovable gives you Git sync on every plan and a Supabase-based backend you can swap for your own Supabase project, while Base44 bundles its own managed backend and starts cheaper, with GitHub sync from its Builder plan. Pick Lovable if you expect to hand the code to a developer later, and Base44 if you want the most built in and plan to stay on the platform.',
    takeaways: [
      'At the time of writing, Lovable Pro starts at $25 a month and Base44 paid plans start at $16 a month billed annually.',
      'Lovable offers Git sync on every plan, while Base44 offers two-way GitHub sync on its Builder plan and above.',
      'Lovable Cloud runs on a Supabase instance managed by Lovable, and you can connect your own Supabase project instead.',
      'Base44 apps talk to a managed Base44 backend through the Base44 SDK, which ties the backend to the platform.',
      'The right choice depends less on which tool builds faster and more on whether you plan to leave the platform later.',
    ],
    faqs: [
      { q: 'Is Base44 cheaper than Lovable?', a: 'At the entry level yes: at the time of writing Base44 Starter is $16 a month billed annually and Lovable Pro starts at $25 a month, but the right comparison is credits you will actually use.' },
      { q: 'Can I export my code from Base44?', a: 'Yes, Base44 offers two-way GitHub sync on the Builder plan and above, though the app still uses the Base44 SDK to reach its managed backend.' },
      { q: 'Does Lovable use Supabase?', a: 'Lovable Cloud runs on a Supabase instance that Lovable manages, and you can connect your own Supabase project if you want dashboard access and your own keys.' },
      { q: 'Which is better for a non-technical founder, Lovable or Base44?', a: 'Both work for a first version, so choose Base44 if you want everything bundled and expect to stay, and Lovable if you expect a developer to take over the code.' },
      { q: 'Can I move a Lovable app to my own hosting?', a: 'Yes, because the code syncs to your Git repository, a Lovable app can be deployed to hosts such as Vercel or Netlify with your own domain.' },
      { q: 'Can Thomas Osayi fix an app built in Lovable or Base44?', a: 'Yes, a single bug fits the Quick Fix from $60, and an app whose core features already work can be finished with Finish and Launch from $600.' },
    ],
    sources: [
      { title: 'Lovable pricing', publisher: 'Lovable', url: 'https://lovable.dev/pricing' },
      { title: 'Subscription plans', publisher: 'Lovable Docs', url: 'https://docs.lovable.dev/introduction/subscription-plans' },
      { title: 'Base44 pricing', publisher: 'Base44', url: 'https://base44.com/pricing' },
      { title: 'GitHub integration', publisher: 'Base44 Docs', url: 'https://docs.base44.com/developers/app-code/local-development/github' },
      { title: 'Identifying Lovable backend: Lovable Cloud or Supabase', publisher: 'Supabase', url: 'https://supabase.com/docs/guides/troubleshooting/identify-lovable-cloud-or-supabase-backend' },
    ],
    body: `Lovable and Base44 get compared constantly because they promise the same thing: describe an app, get a working app with logins and a database, and publish it without touching a server. Both deliver on that for a first version. Where they really differ is what happens six months later, when you want a feature the AI keeps fumbling, a developer to take over, or a bill you can predict.
I fix apps built in tools like these, so I tend to judge them by how easy they are to pick up after the AI stops making progress. Prices and plan details below come from each company's pricing and docs pages at the time of writing. Both change often, so check them before you commit.
## What is the real difference between Lovable and Base44?
Lovable generates a standard React codebase on a Supabase-based backend you can swap out, while Base44 bundles a managed backend of its own that the app reaches through the Base44 SDK.
That one difference drives most of the trade-offs. With Lovable, your app's backend is either Lovable Cloud, which Supabase's own docs describe as a Supabase instance managed entirely by Lovable, or a Supabase project in your own account. Either way it is Postgres, row level security and a widely used client library, so any developer who knows Supabase can work on it.
Base44's docs describe its generated apps as React with Vite, using TanStack Start, Tailwind and shadcn/ui, with a fully managed backend: a managed NoSQL database, built-in authentication, serverless functions on the Deno runtime and realtime updates. The Base44 SDK is the interface to all of it. That is convenient, since you never configure a database, but the backend is Base44's, and the docs I read do not describe running it anywhere else.
Neither approach is wrong. One optimizes for portability, the other for having everything in one place.
## How do Lovable and Base44 compare option by option?
Here is each one on its own terms, with who it suits and what it costs at the time of writing.
### Lovable
- Best for: founders who want a real codebase from day one and expect a developer, or themselves, to keep working on it outside the tool.
- Cost range: Free at $0, Pro from $25 a month for 100 credits ($21 a month billed annually), Business from $50 a month ($42 billed annually), and Enterprise on a contract.
- Pros: Git sync on every plan, a Supabase-based backend you can replace with your own project, custom domains on paid plans, and free hosting for published apps.
- Cons: Lovable Cloud gives no Supabase dashboard access or service role key, Cloud usage is metered separately, and credits go quickly when the AI is stuck on a bug.
### Base44
- Best for: non-technical builders who want auth, database, functions and hosting bundled and do not plan to leave the platform soon.
- Cost range: Free at $0 with 25 message credits and up to 5 apps, then Starter $16, Builder $40, Pro $80 and Elite $160 a month, all shown billed annually.
- Pros: the lowest paid entry price of the two, a backend that needs no setup, backend functions and integrations included on every plan, and a free domain for a year on paid plans.
- Cons: GitHub sync starts at Builder, the backend is reached through the Base44 SDK, and the backend was still labeled beta in its docs at the time of writing.
## How much do Lovable and Base44 cost in practice?
At the time of writing Base44 is cheaper to start, but what you will really pay depends on how many credits your project burns, not the sticker price.
On paper the entry points are $16 a month for Base44 Starter billed annually against $25 a month for Lovable Pro billed monthly. Base44 lists only annual prices on its pricing page and says yearly billing saves 20 percent. Lovable describes yearly billing as two months free.
The credit systems are not directly comparable. Base44 splits usage into message credits (100 a month on Starter, 250 on Builder, 500 on Pro) and integration credits, which its docs say backend operations draw on. Lovable counts AI work in credits too, plus daily build credits and separate monthly grants for Cloud, AI and connectors. Lovable's pricing page gives examples: changing a button color costs about 0.5 credits, and adding sign-up and login about 1.2.
What actually drives the bill in both is bugs. A clean feature costs little. A bug the AI cannot see, such as a row level security policy or a redirect URL, can eat a month of credits in an afternoon of "please fix it" prompts. I wrote about that pattern in Lovable credits running out? Why bugs burn them and what to do next. Budget for at least one plan step above what the first week suggests.
## Can you export your code and own it?
Both let you sync code to GitHub, but Lovable includes Git sync on every plan while Base44 requires Builder or higher, and the backend story differs.
Lovable's subscription docs list Git sync on Free, Pro, Business and Enterprise, and code editing and download on paid plans. The code is a React app that talks to Supabase. If you connected your own Supabase project, the database is in your account too, so leaving Lovable means pointing a host at the repo and adding environment variables. With Lovable Cloud you would first need to move the data to a Supabase project you control, which I cover in Lovable Cloud vs Supabase: cost, control, and which backend to pick for your app.
Base44's docs describe two-way GitHub sync on Builder and above. Changes sync automatically, you can edit locally or in Base44, and only app owners can connect a repo. There is also an eject option that makes a one-time local copy. What the docs do not promise is a backend that runs outside Base44: the app's data, auth and functions are reached through the Base44 SDK. So you own the front end code, but rebuilding the backend elsewhere would be a real project.
> Before choosing, ask yourself one question: if this tool disappeared next year, could a developer run my app from the GitHub repo alone? Your answer will tell you which trade-off matters to you.
## Which backend does each one use?
Lovable uses Supabase, either managed by Lovable as Lovable Cloud or in your own account, while Base44 uses its own managed backend with a NoSQL database.
For most first versions you will not notice the difference. Both give you sign-up and login, a place to store records and a way to run server code. The differences show up at the edges:
- Data model: Supabase is Postgres, so relations, joins and SQL reports work the way most developers expect. Base44 describes a managed NoSQL database, which is simpler to start with and different to query.
- Security: in a Supabase app, row level security policies decide who sees what, and getting them wrong is the classic data leak in AI-built apps. Base44 handles access inside its own platform, so the rules live there rather than in SQL.
- Server code: Supabase edge functions in Lovable, Deno serverless functions in Base44.
- Visibility: with your own Supabase project you get the full dashboard, logs and SQL editor. Lovable Cloud and Base44 both keep you inside their own interfaces.
If you think you will want reporting, integrations with other tools or a developer writing SQL, Postgres is the easier long-term home. If you want to never think about the database, Base44's bundle is appealing.
## Where is the app hosted, and can you move it?
Both host your app for you, but a Lovable app moves to another host more easily because its backend is not tied to the builder.
Lovable's plans page says hosting a published app is free, and custom domains come with paid plans. Because the code is in your Git repo and the backend is Supabase, you can deploy the same project to Vercel or Netlify instead. That is a common move when a business wants its own domain setup, analytics or server-side rendering for SEO. How to move a Lovable app to Vercel and your own domain covers the steps.
Base44 also hosts the app and includes custom domains on paid plans, plus a free domain for a year. With GitHub sync you have the code, and Base44's docs mention deployment through that integration, but the app still depends on Base44's backend services. In practice that means you can change where you edit, while the platform remains part of how the app runs.
If moving off the platform someday matters to you, Lovable is the easier path. If it does not, that difference may never cost you anything.
## Which should you pick, depending on who you are?
Choose by how long you expect to stay on the platform and who will maintain the app, not by which demo looked better.
### You are a non-technical founder testing an idea
Either works. If you want the lowest entry price and everything bundled, start on Base44. If you think a successful test will lead to hiring a developer, start on Lovable so the handoff is a repo and a Supabase project.
### You are a small business replacing a spreadsheet or internal tool
Base44 is a reasonable choice for internal tools that will stay small and stay on the platform. If the tool will need reports, exports or links to accounting software, Lovable with your own Supabase project gives you more room.
### You are building a product you hope to sell
Lovable, connected to your own Supabase project from the start. Owning the database and the code makes due diligence, hiring and scaling simpler.
### You are a developer who wants a fast scaffold
Lovable, or skip both and use a code editor tool. I compare that path in Lovable vs Cursor: which one should you build your app in?
## What tends to break in each once real users arrive?
In both, the problems show up at the edges the AI cannot see: permissions, auth redirects, email delivery and data that real users enter in ways nobody tested.
In Lovable apps the repeat offenders are Supabase row level security policies that are missing or too loose, auth redirect URLs still pointing at a preview domain, and confirmation emails that never arrive. These are fixable in a day or two each, and they are covered in posts like Supabase auth redirect URL not working? Fix localhost, preview and production redirects.
In Base44 apps the platform handles more of that for you, which is the point. The limits you hit tend to be the ones the platform sets: credit budgets, how far you can customize behavior through prompts, and what the SDK exposes. When something cannot be done through prompts, your options are editing code yourself on a plan that allows it, or working within the platform's boundaries.
Neither tool removes the need for testing with real accounts before launch. Create two users, try to see each other's data, sign up from a phone, and reset a password. Those four checks catch most launch-day surprises in either tool.
## The bottom line
Lovable vs Base44 comes down to portability against convenience. Base44 is cheaper to start at the time of writing and bundles a managed backend that asks nothing of you, which suits builders who plan to stay. Lovable costs a little more, but Git sync on every plan and a Supabase-based backend you can move into your own account make it the safer bet if a developer will take over or the app might outgrow the platform. Whichever you choose, test permissions and logins with real accounts before launch, and if the AI gets stuck on a bug, a Quick Fix from $60 is usually cheaper than another month of credits.`,
  },
  {
    slug: 'supabase-project-paused',
    title: 'Supabase project paused? How to restore it, what happens to your data and how to stop it',
    description: 'Supabase project paused? Why free projects pause after a quiet week, how to resume, what happens to your data, the restore window, and when to upgrade instead.',
    date: d,
    keywords: ['Supabase project paused', 'Supabase resume project', 'Supabase free plan inactivity', 'restore paused Supabase project', 'Supabase keep project active'],
    service: 'fix-ai-built-app',
    shortAnswer: 'Supabase pauses Free plan projects that see too little database activity over about a week, and you restore one by opening it in the dashboard and clicking Resume project, which brings back its data and settings. At the time of writing, Studio can restore a paused project for up to a year, and projects with real users belong on a paid plan, which is never paused for inactivity.',
    takeaways: [
      'Only Free plan projects are paused for inactivity, after roughly a week of too little database activity.',
      'Supabase emails the owner about a week before a pause and again when the project is paused.',
      'Resume project in the dashboard brings back the data and configuration, and a paused project keeps all of its data.',
      'At the time of writing the docs give a one-year window to restore from Studio, after which you download the backup and storage files and restore into a new project.',
      'A scheduled ping can keep a hobby project awake, but Supabase says a few requests a day is not a guarantee, so live apps should be on a paid plan.',
    ],
    faqs: [
      { q: 'Why did Supabase pause my project?', a: 'Free plan projects that get too little database activity over about a week are paused automatically, and paid plan projects are not.' },
      { q: 'Will I lose my data when a Supabase project is paused?', a: 'No, Supabase says a paused project keeps all of its data and settings, and resuming brings them back.' },
      { q: 'How long can a Supabase project stay paused before I cannot restore it?', a: 'At the time of writing the docs give a one-year window to restore from Supabase Studio, after which you download the backup and recreate the project.' },
      { q: 'How do I stop my Supabase project from pausing?', a: 'Upgrade the organization to a paid plan, which is never paused for inactivity, or for a hobby project keep real activity going, knowing Supabase does not guarantee that works.' },
      { q: 'Does visiting the Supabase dashboard count as activity?', a: 'Yes, Supabase says dashboard access and real app requests both count as activity.' },
      { q: 'Can Thomas Osayi move my paused project onto a safer setup?', a: 'Yes, restoring a project and fixing what broke usually fits the Quick Fix from $60, and getting an app production ready fits Finish and Launch from $600.' },
    ],
    sources: [
      { title: 'Project pausing', publisher: 'Supabase Docs', url: 'https://supabase.com/docs/guides/platform/free-project-pausing' },
      { title: 'Do Supabase projects pause when they are inactive?', publisher: 'Supabase', url: 'https://supabase.com/kb/faqs/platform/free-project-pausing' },
      { title: 'How to restore a project paused for more than 1 year', publisher: 'Supabase Docs', url: 'https://supabase.com/docs/guides/troubleshooting/restore-project-after-90-days-pause' },
      { title: 'Supabase pricing', publisher: 'Supabase', url: 'https://supabase.com/pricing' },
    ],
    body: `You open your app and nothing loads. Logins fail, lists are empty, and the console is full of network errors. Then you find an email from Supabase you ignored last week: your project has been paused. If you built on the Free plan and the app had a quiet stretch, this is normal behavior, not an outage, and it is almost always fully recoverable.
Here is what pausing is, how to bring a project back, what happens to your data while it sleeps, how long you have, and the honest options for making sure it does not happen again. Everything about Supabase's rules and prices comes from its docs and pricing page at the time of writing.
## Why was my Supabase project paused?
Because it is on the Free plan and saw too little database activity over roughly a week.
Supabase's docs describe a Free plan project as inactive when it gets too little user database activity over a 7-day period. The pricing page says it more simply: free projects are paused after 1 week of inactivity. Projects on paid plans are never paused for inactivity, which covers Pro, Team and Enterprise.
The owner gets two emails. One arrives about a week before the pause as a warning, and a second confirms the project has been paused. Those emails go to the account owner, which is often why nobody notices. The developer who set it up, an AI tool's account, or an old personal email address receives them, and the business owner never sees them.
It happens most often in a few situations:
- An app built in Lovable, Bolt or a similar tool, tested, and then left alone before launch.
- A demo or portfolio project nobody visits for a week.
- A seasonal business whose booking form sees no use in the off months.
- An internal tool used only once a month for reporting.
Bolt's help center even calls out that databases on Supabase's Free plan pause after a week of low activity, including for published projects. A published front end does not count as activity if nobody uses it.
## How do I restore a paused Supabase project?
Open the project in the Supabase dashboard and click Resume project, then confirm.
The steps from Supabase's docs:
- Log in to the Supabase dashboard.
- Select the organization, then the paused project.
- Click Resume project and confirm.
The project returns to its previous state, including its data and configuration. Your project URL and API keys stay the same, so in most cases the app starts working again without any code change once the database is up. Give it a few minutes before deciding it did not work, and then test the app with a real login rather than just loading the homepage.
A few things to check after resuming:
- Log in as a real user and load a page that reads data. That exercises auth and the database together.
- Run anything that depends on scheduled jobs or webhooks, since events sent while the project was paused will have failed.
- If you use Stripe or another service that sends webhooks, look at its dashboard for failed deliveries during the pause and retry them.
> Before you resume, add a second email address to the Supabase organization, one that the business owner actually reads. The next warning email then reaches someone who can act on it.
## What happens to my data while the project is paused?
Nothing is deleted: Supabase says a paused project keeps all of its data and settings.
While paused, the database is not running, so it cannot accept reads or writes. Your rows, users, storage files, policies and configuration remain, and resuming restores them. What you lose is everything that tried to happen during the pause:
- Sign-ups, bookings, orders or form submissions from visitors during the pause failed, and those visitors saw errors.
- Webhooks from payment providers or other services got errors and may or may not have been retried, depending on the sender.
- Scheduled jobs and edge functions that needed the database did not run.
One more limit to know about: Supabase's pricing page shows automatic backups are not included on the Free plan. Pausing itself does not destroy data, but a free project has no automatic backup if something else goes wrong, such as a bad migration or an accidental delete. If the data matters, make your own exports. How to back up your Supabase or Firebase database (and test the restore) walks through that.
## Can I restore a project that has been paused for a long time?
Yes, within a window: at the time of writing Supabase's docs say there is a one-year window to restore a paused project from Supabase Studio.
Supabase gives the reason for the limit. Backups are kept for a limited time, and platform changes may not be compatible with older backups, which cannot be modified to fit newer versions the way an active project can. Older guidance and a changelog entry mentioned a 90-day window, and you may still see that figure quoted, but the current docs say one year.
If you are past the window, Supabase has a troubleshooting guide for it. While the paused project still exists, you can still download its data from the project overview:
- The database backup, a .backup file, from the Backups section.
- The files in your Storage buckets.
Then you create a new project, restore the backup into it with psql over the Session pooler connection string, copy the storage files back with the Supabase CLI, and recreate settings such as Auth, Realtime and extensions. Supabase notes that errors like object already exists are expected during the restore, and its configuration copy script skips secrets, so you re-enter those by hand.
The new project has a new URL and new keys, so the app's environment variables must change. And once a project is deleted, Supabase says its data and backups are gone for good. Do not delete an old paused project until you have the backup file safely downloaded.
## How do I tell if a pause is what broke my app?
Check the dashboard first: a paused project shows its status on the project page with a Resume project button.
From the app side, a paused project does not usually produce a helpful message. The browser often reports a generic network error such as TypeError: Failed to fetch, and the app shows whatever its loading or empty state is. That looks the same as a wrong URL, a CORS problem or a deleted project, which is why people lose time.
A quick way to narrow it down:
- Paused: the dashboard shows the project as paused. Every request fails, including auth.
- Wrong URL or key: the dashboard shows the project as healthy, but requests fail with 401 or Invalid API key, or go to an unexpected URL.
- Row level security: requests succeed with a 200 status but return empty arrays.
- Bolt apps: Bolt shows the database as disconnected, and its help center says the fix is to resume the project in Supabase.
If the app was built with an AI tool and you are not sure which Supabase project it uses, look for the project reference in the URL your app calls. It is the subdomain before supabase.co, and it matches the project's settings page. If you cannot find that project in your dashboard at all, the database may belong to the builder's organization, as with Lovable Cloud or a Bolt Database that was never claimed.
## Can I keep a free Supabase project awake?
You can reduce the chance of a pause with genuine activity, but Supabase says a few requests a day is usually enough and not a guarantee.
Supabase's docs say both dashboard visits and real app requests count, and that visiting the project or generating API activity after the warning email will prevent the pause. That has led to a whole category of keep-alive tricks: a scheduled job that queries the database once a day, or a third-party service that does it for you.
My honest view:
- For a hobby project, a demo, or a portfolio piece, a daily scheduled query is a reasonable way to avoid the annoyance. It is still not guaranteed, and if it fails you simply resume the project.
- For an app with real users, real bookings or real payments, do not rely on it. A pause there means lost orders and failed webhooks, and a keep-alive script is one more thing that can break silently.
- Do not build something that fakes heavy usage. The Free plan is meant for projects that are early or small, and the clean way to say a project matters is to pay for it.
The question to ask is not "how do I stop pausing for free". It is "what would one week of downtime cost this business".
## When should I upgrade to Pro instead?
Upgrade as soon as the project has real users or you would be upset to find it down, because paid projects are never paused for inactivity.
At the time of writing, Supabase's Pro plan starts at $25 a month, and paid plans include $10 a month in compute credits, which Supabase says covers one Micro instance. The Free plan is $0 with a limit of 2 active projects and 500 MB of database per project. You upgrade from the organization's Billing settings. Supabase's docs also note you can move a project you want to pause into a Free plan organization, which is handy for keeping old projects around without paying for them.
A simple rule I use with small business apps: if the app takes bookings, orders, payments or customer sign-ups, it goes on a paid plan before launch. That covers sites like a restaurant ordering page or a studio booking flow, where a week of silent failures would cost far more than the plan.
For an internal tool used once a month, the Free plan plus a habit of resuming it when needed may be perfectly sensible. Just make sure someone who will act gets the warning emails.
## How do I stop this happening again?
Make the warning emails reach the right person, back up the data yourself, and put any live app on a paid plan.
A short checklist:
- Confirm who owns the Supabase organization and add the business owner as a member with an email they read.
- Decide, in writing, which projects are allowed to pause and which must stay on.
- For live apps, upgrade before launch day, not after the first outage.
- Export the database regularly, especially on the Free plan, and test that the export restores.
- Add a basic uptime check on a page that reads from the database, so you hear about a failure from a monitor rather than from a customer.
- Keep the project URL and keys in your host's environment variables, so a restore into a new project means changing two values rather than editing code.
If you inherited an AI-built app and do not know who owns which account, that tidy-up is worth doing once. I fold this kind of cleanup into launch work, because it prevents exactly the 9 a.m. "the site is broken" message that pausing tends to produce.
## The bottom line
A paused Supabase project is almost always recoverable. Open the dashboard, click Resume project, and test with a real login. Your data stays intact while it is paused, and at the time of writing you have up to a year to restore it from Studio, with a backup download route after that. A keep-alive ping is fine for a hobby project, but any app with real users belongs on a paid plan, starting at $25 a month at the time of writing. If restoring it uncovers other problems, a Quick Fix from $60 usually gets you back up within about 2 days.`,
  },
];
