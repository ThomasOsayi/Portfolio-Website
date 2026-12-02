// Generated articles, batch 29 (Dec 2 2026). Prices come only from the packages in seo.ts.
import type { Post } from '../seo';

const d = '2026-12-02';

export const postsGen29: Post[] = [
  {
    slug: 'supabase-realtime-not-working',
    title: 'Supabase Realtime not working? Publication, RLS, replica identity and React cleanup fixes',
    description: 'Supabase Realtime not working? Fix the publication, RLS, replica identity, subscribing before auth, duplicate React channels and limits, with steps to test each one.',
    date: d,
    keywords: ['Supabase realtime not working', 'Supabase postgres_changes not firing', 'supabase_realtime publication', 'Supabase realtime RLS', 'Supabase replica identity full'],
    service: 'fix-ai-built-app',
    shortAnswer: 'When Supabase Realtime stays silent, the table is usually missing from the supabase_realtime publication or a row level security policy is hiding the changed row from the subscriber, and neither case produces an error. Check the publication with one SQL query, then run the same select as the logged-in user, then look at your React effect cleanup and the subscribe status callback.',
    takeaways: [
      'A table only sends Postgres Changes events after it is added to the supabase_realtime publication, which is a separate step from creating it.',
      'Realtime checks row level security as the subscribing user, so a row that user cannot select never arrives, and no error is shown.',
      'By default the old record on UPDATE and DELETE contains only the primary key, and replica identity full does not fully change that on tables with RLS.',
      'A channel that is not removed in the React effect cleanup keeps running, which causes duplicate events and events for the wrong room.',
      'For many subscribers on the same changes, Supabase recommends Broadcast instead of Postgres Changes, because every change is authorized once per subscriber.',
    ],
    faqs: [
      { q: 'Why does my Supabase channel say SUBSCRIBED but no events arrive?', a: 'SUBSCRIBED only means the websocket joined the channel, so the usual causes are a table missing from the supabase_realtime publication or an RLS policy that hides the row from that user.' },
      { q: 'How do I enable Realtime on a Supabase table?', a: 'Turn the table on under the supabase_realtime publication in the dashboard, or run alter publication supabase_realtime add table followed by your table name in the SQL editor.' },
      { q: 'Why is payload.old empty on UPDATE events?', a: 'Postgres only sends the primary key for the old row by default, so you need replica identity full, and on tables with RLS enabled the old record still only carries the primary key.' },
      { q: 'Why do I get every Realtime event twice in React?', a: 'An earlier channel was never removed, so add a cleanup function to the effect that calls supabase.removeChannel on the channel you created.' },
      { q: 'Does Supabase Realtime guarantee delivery?', a: 'No, Supabase says Realtime does not guarantee every message is delivered, so treat an event as a signal to refetch data rather than as the only copy of it.' },
      { q: 'Can Thomas Osayi fix Realtime in my AI-built app?', a: 'Yes, a single Realtime bug usually fits the Quick Fix from $60 in about 2 days, and I test it with two real logged-in users before handing it back.' },
    ],
    sources: [
      { title: 'Realtime: Postgres Changes troubleshooting', publisher: 'Supabase', url: 'https://supabase.com/docs/guides/troubleshooting/realtime-postgres-changes-troubleshooting' },
      { title: 'Postgres Changes', publisher: 'Supabase', url: 'https://supabase.com/docs/guides/realtime/postgres-changes' },
      { title: 'Supabase pricing', publisher: 'Supabase', url: 'https://supabase.com/pricing' },
    ],
    body: `Supabase Realtime is one of those features that either works on the first try or fails in total silence. You open two browser tabs, insert a row, and nothing happens. No error in the console, no red text in the network tab, and the channel even reports SUBSCRIBED. Apps built with Lovable, Bolt or Cursor hit this constantly, because the AI writes the client code but rarely touches the database settings that Realtime depends on.
I check things in a fixed order. This post walks through it: the publication, row level security, replica identity, auth timing, React cleanup, and when you should not be using Postgres Changes at all. Facts about Supabase behavior come from the Supabase docs at the time of writing.
## Why is Supabase Realtime not working when the channel says SUBSCRIBED?
Because SUBSCRIBED only confirms the websocket joined the channel, not that the database will send you anything.
Supabase's own troubleshooting guide is direct about this: a SUBSCRIBED status says nothing about whether the user can read the rows that change. Postgres Changes has to pass through three gates before an event reaches your browser. The table must be in the publication Realtime listens to. The change must be visible to the subscribing user under row level security. And your filter, table name and schema must match the change exactly.
Any one of those gates failing produces the same symptom: silence. That is why guessing is slow. The faster path is to log every status your subscribe callback receives, then work down the gates in order.
- SUBSCRIBED: the socket is connected and the channel joined.
- CHANNEL_ERROR: something went wrong on join, so read the error payload.
- TIMED_OUT: a connection problem, often network or a firewall that blocks websockets.
- CLOSED: the channel was shut down, often by your own cleanup code.
If you never see SUBSCRIBED at all, the problem is connection level, and the rest of this post can wait. If you see SUBSCRIBED and nothing else, keep reading.
## Is the table actually in the supabase_realtime publication?
Check this first, because creating a table and enabling Realtime on it are two separate steps, and AI tools often do only the first.
Realtime reads changes from a Postgres publication named supabase_realtime. A table that is not in it sends nothing, no matter what the client code says. Run this in the SQL editor:
- select * from pg_publication_tables where pubname = 'supabase_realtime';
If your table is missing from the results, add it with alter publication supabase_realtime add table messages; (using your table name), or open Database, then Publications, in the dashboard and switch the table on under supabase_realtime.
Two related checks while you are there. Confirm Realtime itself is enabled in the project settings. And if the project was paused (free projects pause after a week of inactivity at the time of writing), the Supabase guide notes the replication connection may need to reconnect after it restarts, so give it a moment and test again.
> If your app was generated by an AI builder, search the migrations folder for "supabase_realtime". If no migration adds your table, that is almost certainly the bug, and the fix belongs in a migration so it survives a fresh database.
## Is row level security hiding the change from the subscriber?
Very often yes, and Supabase calls it the most common cause, because Realtime applies your RLS policies as the user who subscribed.
Every Postgres Changes event is checked against the select policies for the subscribing user's role. If that user could not select the row with a normal query, they will not get the event. There is no error and no warning. The event is simply dropped for them.
The quickest test is to run the exact select your client would run, as that logged-in user, for the id of the row that changed. In the browser console that looks like a supabase.from('messages').select().eq('id', theId) call. If it returns an empty array, RLS is the problem, not Realtime.
A few patterns I see in AI-built apps:
- RLS is enabled with no select policy at all, so nobody receives anything.
- The policy checks auth.uid() against a column the insert never fills, such as a user_id left null.
- The policy joins through a membership table, and the subscriber is not actually a member in the test data.
On UPDATE events there is one more catch: the row has to pass the policy in both its old and new state. An update that moves a row out of what the user may see, such as archiving a message, can suppress the event for that user.
Also note that Supabase documents that RLS policies are not applied to DELETE events, because Postgres cannot check access to a row that no longer exists. If you write policies with the help of AI, the post "Is your Lovable or Bolt app leaking data? Check Supabase row level security" covers the policy side in more depth.
## Why is payload.old missing fields on UPDATE and DELETE?
Because Postgres only sends the primary key of the old row by default, which is a replica identity setting rather than a Realtime bug.
If your code compares payload.old.status with payload.new.status, you will find old.status is undefined, so the comparison is true on every update and your "status changed" logic fires constantly. The fix Supabase gives is to set the table's replica identity to full: alter table messages replica identity full;
There is an important limit. On tables with RLS enabled, Supabase notes that payload.old still contains only the primary key even with replica identity full. So on most real tables, which should have RLS, do not design logic that depends on old values. Instead:
- Treat the event as a signal and refetch the row, or the list, from the database.
- Store the previous value yourself in client state and compare against that.
- If you really need a history of changes, write it to an audit table with a trigger.
Replica identity full also matters for filters. The Supabase docs state that you can only filter DELETE events when the table has replica identity full, so a filter like room_id=eq.123 on deletes needs that setting before it will match.
## Are you subscribing before the user is logged in?
This is a common timing bug: the channel joins while the session is still loading, so it joins as an anonymous user and RLS hides everything.
In a typical React app, the component mounts, the effect runs, and the subscription starts before supabase-js has restored the session from storage. The channel is authorized with whatever token it had at that moment. If that was the anon key, your policies that rely on auth.uid() see no user, and the subscriber receives nothing.
The reliable fix is boring: wait until you have a session before you subscribe. Gate the effect on the session (or user id) being present, and include it in the effect's dependency list so the channel is recreated when the user signs in or out. If you manage tokens yourself, for example with a custom auth provider, supabase-js exposes supabase.realtime.setAuth so you can hand the new access token to Realtime when it changes.
A second timing gap trips up automated tests. Supabase's guide notes there is a short window between the client reporting SUBSCRIBED and the server's replication listener being ready. A write made in that window can be missed. Real users rarely notice, but a test that inserts a row the instant the channel subscribes will be flaky. Waiting a second after SUBSCRIBED is the simple workaround the guide mentions.
## Why do I get duplicate events in React or Next.js?
Because an old channel was never removed, so two or more subscriptions are running at once.
This one does not look like "Realtime not working" at first. It looks like messages appearing twice, notifications firing three times, or a chat showing messages from the room you just left. Supabase's guide describes exactly this pattern: when a parameter like roomId changes and the previous channel is not removed, the old subscription keeps running against the old value.
The fix is to create the channel inside useEffect and return a cleanup function that removes it:
- Create the channel with a name that includes the parameter, such as room-42.
- Attach the postgres_changes listener and call subscribe.
- Return a function that calls supabase.removeChannel(channel).
- List the parameter (roomId, user id) in the dependency array.
React's Strict Mode in development mounts components twice on purpose, which makes missing cleanup show up immediately as duplicates. That is useful. If you see doubles only in development, do not turn Strict Mode off. Fix the cleanup, because the same leak happens in production every time a user navigates between rooms.
## Should you use Broadcast or Presence instead of Postgres Changes?
Often yes: Postgres Changes is the easiest to start with, but Supabase itself recommends Broadcast once many people listen to the same changes.
Supabase Realtime has three features, and AI-generated code tends to use Postgres Changes for everything:
- Postgres Changes streams inserts, updates and deletes from tables. Simple, but each event is authorized against every subscriber.
- Broadcast sends messages to everyone on a channel. Good for chat messages, cursor positions and "something changed, refetch" pings, and it can be fed from the database.
- Presence tracks who is online in a channel and syncs that shared state.
The scaling reason is in the Supabase docs. Postgres Changes authorizes every event for each subscriber, so one change with 100 subscribers means 100 authorization checks, and changes are processed on a single thread to keep their order. The docs say that if you expect more than about 3,000 concurrent subscribers on the same changes, you should use Broadcast to stream database changes instead.
For an online indicator, use Presence rather than writing a last_seen column every few seconds. For a broader look at the options, including Firestore and plain polling, see "Realtime in a web app: Firestore listeners vs Supabase Realtime vs websockets vs polling".
## Could you be hitting Realtime limits?
Possibly, if it works in testing and fails with real traffic, because each plan includes a set number of connections and messages.
At the time of writing, the Supabase pricing page lists these Realtime allowances:
- Free: 200 concurrent peak connections, 2 million messages per month, 256 KB maximum message size.
- Pro: 500 concurrent peak connections included, then $10 per 1,000, and 5 million messages included, then $2.50 per million, with a 3 MB maximum message size.
Hitting the connection quota can look exactly like a broken subscription. Leaked channels from missing cleanup make it worse, because each open tab can hold several channels that should have been closed. The Realtime section of the Logs page in the dashboard shows connection drops, replication errors and rate limiting, so check it before you assume the code is wrong.
Also remember that Supabase states Realtime does not guarantee every message is delivered. If a user's laptop sleeps or their phone backgrounds the app, events are missed. Refetch when the tab regains focus or the channel resubscribes, so the screen catches up.
## A worked example: the chat that only worked for the admin
Here is an illustration with a made-up business. A tutoring company built a parent and tutor chat in Lovable. Messages appeared live for the owner, who tested with an admin account, but parents had to refresh to see replies.
Working down the list:
- The messages table was in the supabase_realtime publication, so gate one passed.
- Running the client's select as a parent returned nothing for new messages. The select policy checked room membership through a room_members table, and the AI had inserted members only for tutors.
- The component subscribed on mount, before the session loaded, so even after fixing membership, the first channel joined as anon.
- The effect had no cleanup, so switching between two students' chats doubled every message.
The fix was a migration adding parent rows to room_members, gating the subscription on the session, adding removeChannel in the cleanup, and refetching messages on focus. That is a Quick Fix sized job, from $60 over about 2 days, mostly spent testing with two real accounts in two browsers.
## The bottom line
When Supabase Realtime is not working, check the gates in order: the supabase_realtime publication, then RLS as the real user, then filters and replica identity, then auth timing and React cleanup. Most silent failures are one SQL statement or one missing policy away from working.
Design for missed events by refetching on focus and reconnect, and move to Broadcast if many users watch the same data. If you would rather hand it off, my Quick Fix covers one bug like this from $60, and Fix Plus Features from $200 covers Realtime plus the RLS and auth problems that usually travel with it. You can also read "Supabase storage upload not working? Fix RLS, bucket, size and file type errors", since the same RLS testing approach applies there.`,
  },
  {
    slug: 'lovable-cloud-vs-supabase',
    title: 'Lovable Cloud vs Supabase: cost, control, and which backend to pick for your app',
    description: 'Lovable Cloud vs your own Supabase project: what Lovable Cloud is, how its usage credits work, Supabase plan costs, migrating between them, and a pick per founder.',
    date: d,
    keywords: ['Lovable Cloud vs Supabase', 'Lovable Cloud pricing', 'what is Lovable Cloud', 'Lovable connect own Supabase', 'migrate Lovable Cloud to Supabase'],
    service: 'fix-ai-built-app',
    shortAnswer: 'Lovable Cloud is a Lovable-managed backend built on Supabase\'s open-source foundation, billed from the same credit balance you use to build, while connecting your own Supabase project gives you a separate account, direct dashboard access and Supabase\'s own pricing. Pick Lovable Cloud for prototypes and simple apps you will keep inside Lovable, and your own Supabase for anything with paying customers, a developer joining later, or data you need full control over.',
    takeaways: [
      'Lovable Cloud runs on Supabase technology but is managed by Lovable, not a Supabase project in your own account.',
      'At the time of writing, Lovable Cloud usage draws on the same credit balance as building, with a temporary 20-credit monthly Cloud grant on Free, Pro and Business.',
      'Your own Supabase project starts free and moves to Pro from $25 a month, billed by Supabase separately from Lovable.',
      'Lovable says there is no automatic migration between Lovable Cloud and your own Supabase in either direction, so choose early.',
      'Moving later means exporting the database, moving files, and setting up auth, secrets and integrations again.',
    ],
    faqs: [
      { q: 'Is Lovable Cloud the same as Supabase?', a: 'Not quite: Lovable describes Cloud as built on Supabase\'s open-source foundation, but it is a backend Lovable manages for you rather than a Supabase project in your own account.' },
      { q: 'How much does Lovable Cloud cost?', a: 'At the time of writing, Cloud usage draws from your Lovable credit balance, with a temporary 20-credit monthly Cloud grant on Free, Pro and Business, and Pro plans starting at $25 a month for 100 credits.' },
      { q: 'Can I connect my own Supabase project to Lovable?', a: 'Yes, Lovable supports connecting an external Supabase project on all plans, either when you create the project or later under Settings for projects that do not have a backend yet.' },
      { q: 'Can I move from Lovable Cloud to my own Supabase project?', a: 'Yes, but manually: Lovable says there is no automatic migration, so you export the database, restore it into your Supabase project, move files, and set up auth and secrets again.' },
      { q: 'Which is cheaper, Lovable Cloud or Supabase?', a: 'For a small prototype Lovable Cloud\'s included grant may cost nothing extra, while a production app usually has a more predictable bill on Supabase Pro from $25 a month.' },
      { q: 'Can Thomas Osayi move my Lovable app to my own Supabase?', a: 'Yes, a small app usually fits Fix Plus Features from $200 over about 5 days, and apps getting ready for real users fit Finish and Launch from $600.' },
    ],
    sources: [
      { title: 'Lovable Cloud', publisher: 'Lovable documentation', url: 'https://docs.lovable.dev/features/cloud' },
      { title: 'Usage and costs', publisher: 'Lovable documentation', url: 'https://docs.lovable.dev/features/usage-and-costs' },
      { title: 'Subscription plans', publisher: 'Lovable documentation', url: 'https://docs.lovable.dev/introduction/subscription-plans' },
      { title: 'Supabase integration', publisher: 'Lovable documentation', url: 'https://docs.lovable.dev/integrations/supabase' },
      { title: 'Supabase pricing', publisher: 'Supabase', url: 'https://supabase.com/pricing' },
    ],
    body: `When you start a project in Lovable today, it offers to turn on Lovable Cloud, and most people click yes without knowing what they agreed to. That is fine for a weekend prototype. It matters more when the app starts holding customer data, or when you bring in a developer and they ask where the database lives.
This post compares Lovable Cloud with connecting your own Supabase project. I checked Lovable's documentation and Supabase's pricing page on December 2, 2026, and Lovable labels several of its included amounts as temporary, so check them again before you decide. This is about the backend choice only. If you want to host the frontend elsewhere, "How to move a Lovable app to Vercel and your own domain" covers that separately.
## What is Lovable Cloud, exactly?
Lovable Cloud is Lovable's built-in backend: a managed database, auth, storage and server functions, built on Supabase's open-source foundation but run by Lovable for you.
Lovable's docs describe it as a backend that "utilizes Supabase's open-source foundation". The practical meaning is that the pieces will feel familiar if you know Supabase (Postgres tables, row level security, edge functions), but the project does not live in a Supabase account you own. You manage it from inside Lovable.
What you get, according to the docs at the time of writing:
- A database you can browse and edit from Lovable's More menu.
- Authentication with sign-up and sign-in methods managed under Users.
- File storage.
- Edge functions for server-side code.
- Realtime, scheduled jobs, secrets, logs and a usage view.
- An AI section for AI features inside your published app.
It is enabled by default on new projects. If your workspace setting is "Ask each time", you can choose Skip, or Never allow so Lovable stops enabling it on later requests.
## How does Lovable Cloud pricing work?
At the time of writing, Lovable Cloud usage is paid from the same credit balance you spend on building, with a small monthly Cloud grant included.
Lovable's docs say it uses one credit balance for building the app, running the backend, and the AI features in your published app. Backend usage counts toward what Lovable calls run credits. The usage docs list what drives Cloud usage: the database server, database storage, network, file storage, compute and realtime.
The included amounts at the time of writing:
- A 20-credit monthly Cloud grant on Free, Pro and Business workspaces, for hosting and backend usage.
- A 4-credit monthly AI grant for AI gateway usage in deployed apps.
- Grants do not roll over, and Lovable calls them "a temporary offering and subject to change".
Pro plans start at $25 a month for 100 credits and Business at $50 a month for 100 credits, scaling up through larger credit tiers. Larger database instances use more credits per hour, and Lovable shows an estimated monthly cost per size before you resize. Pro and Business can also set up auto top-up with a monthly spend limit.
The catch is that building and running share one pool. A heavy week of prompting and a busy week of users draw from the same balance. If credits already feel tight, "Lovable credits running out? Why bugs burn them and what to do next" is worth reading first.
## What do you get by connecting your own Supabase project?
You get a Supabase project in your own account, with Supabase's full dashboard, its own billing, and no dependency on Lovable to reach your data.
Lovable supports this on all plans. The docs say the option appears on projects that do not have a backend yet, either when you create the project or later under Settings, then General, then External Supabase. Lovable still writes the code and the migrations. The difference is where the database lives and who holds the keys.
With your own project you can open the SQL editor, read the logs, manage backups, invite a developer, and connect other tools directly. If you ever stop using Lovable, the backend keeps running.
## Lovable Cloud vs Supabase compared, option by option
Here are the two choices side by side, with a third path that many founders end up on.
### Option one: Lovable Cloud
- Best for: prototypes, internal tools, demos and simple apps you plan to keep building inside Lovable.
- Cost range: within the 20-credit monthly Cloud grant for light use, then usage drawn from your Lovable credits, on plans starting at $25 a month at the time of writing.
- Pros: nothing to set up, one bill, one place to manage everything, and the AI can see and change the backend directly.
- Cons: the backend is not in your own account, building and running share one credit pool, and leaving later is a manual migration.
### Option two: your own Supabase project, connected to Lovable
- Best for: apps with paying customers or sensitive data, teams that will hire a developer, and anyone who wants a separate, predictable infrastructure bill.
- Cost range: $0 on the Supabase Free plan (2 active projects, 500 MB database per project, 50,000 monthly active users, and projects pause after a week of inactivity), then Pro from $25 a month with $10 of compute credits, at the time of writing.
- Pros: full dashboard and SQL access, your data in your own account, standard Supabase docs and tooling apply, and you can keep the backend if you leave Lovable.
- Cons: one more account and bill to manage, and you are responsible for settings Lovable would otherwise handle, such as auth redirect URLs and email.
### Option three: start on Lovable Cloud, migrate later
- Best for: founders validating an idea quickly who accept a migration cost once it works.
- Cost range: Cloud usage while prototyping, then a one-time migration job, then Supabase plan costs.
- Pros: the fastest start, and you only pay for setup work once the idea has proven itself.
- Cons: Lovable says there is no automatic migration, so the move takes real work, and it gets harder as data and users grow.
## Can you move from Lovable Cloud to your own Supabase later?
Yes, but only by hand, and Lovable's docs say plainly that there is no automatic migration between the built-in backend and your own Supabase project in either direction.
The steps the docs describe, and what they mean in practice:
- Export your database from Lovable Cloud and restore it into your Supabase project.
- Move stored files to Supabase Storage buckets, keeping the same paths if the code expects them.
- Connect the new project and have the schema, policies and functions rebuilt or replayed against it.
- Set up authentication again, including providers, redirect URLs and email settings.
- Re-enter secrets such as Stripe and email API keys, and point webhooks at the new functions.
Remixing does not help here. The docs note that a remix creates another project on the built-in backend, so it does not switch where the data lives. Users are the sensitive part. Plan for the possibility that people will need to sign in again or reset passwords unless you confirm their auth records can move with them, and tell them before the switch.
> Before any migration, export the database and download stored files first, and keep that copy somewhere outside both platforms. The post "How to back up your Supabase or Firebase database (and test the restore)" covers how to check that a backup actually restores.
## Which should you choose? A recommendation per reader
The honest answer depends on what the app is for and who will touch it next.
- You are testing an idea this month: use Lovable Cloud. Speed matters more than control, and the included grant may cover the cost.
- You are building an internal tool for a small team: Lovable Cloud is reasonable, as long as you export data on a schedule.
- You are about to charge customers or store health, financial or personal data: use your own Supabase project from the start, so you own the account, the backups and the access controls.
- You plan to hand the code to a developer or an agency: use your own Supabase. Developers expect direct dashboard and SQL access, and it saves them time.
- You already launched on Lovable Cloud and it works: do not migrate for its own sake. Move when you have a concrete reason, such as a developer joining, compliance questions, or costs you cannot predict.
One rule holds for everyone: decide early. Because switching is manual in both directions, the cheapest moment to choose your own Supabase is before the first real user signs up.
## A worked example: the booking app that outgrew its prototype
Here is an illustration with a made-up business. A mobile dog groomer built a booking app in Lovable on Cloud. It handled a few dozen bookings a month and cost nothing beyond the owner's Pro plan.
Six months later the owner wanted a developer to add SMS reminders and a Stripe deposit flow, and the developer asked for database access to write a reporting query. That was the trigger to move. The job looked like this:
- Export the bookings, customers and services tables and restore them into a new Supabase project.
- Move pet photos from Cloud storage into a Supabase bucket with the same folder structure.
- Recreate RLS policies and test them as a customer and as the owner.
- Reconfigure email sign-in and redirect URLs, and ask customers to reset their passwords once.
- Re-enter the Stripe secret and point its webhook at the new edge function.
For an app that size, that is a Fix Plus Features job from $200 over about 5 days. If it also needs the new features finished and launched, Finish and Launch from $600 over about 10 days fits better. Neither number is about Supabase being hard. The time goes into testing auth and policies with real accounts.
## What should you check before deciding?
Check four things: who needs access, how sensitive the data is, how predictable you need costs to be, and how long the app will live.
- Access: will anyone besides you need the database? If yes, your own Supabase is easier.
- Data: does the app hold personal, payment or health information? You want it in an account you control, with backups you can test.
- Costs: one shared Lovable credit pool, or a separate Supabase bill that does not move when you prompt more?
- Lifespan: a throwaway demo can stay on Cloud. Something you plan to run for years should start where it will finish.
If you already have a Lovable app and are unsure what state the backend is in, the "fix your Lovable app" page explains how I review one before launch, and "Your Lovable or Bolt app works locally. Here is what breaks at launch." lists the usual problems.
## The bottom line
Lovable Cloud vs Supabase is mostly a question of control. Lovable Cloud is the fastest way to get a working backend, billed from the same credits you build with, and it is a sensible default for prototypes. Your own Supabase project costs a little setup and a separate bill, from $0 and then $25 a month on Pro at the time of writing, but you own the account, the data and the exit.
Since Lovable offers no automatic migration in either direction, choose before real users arrive. If you are already on Cloud and need to move, I can do it as Fix Plus Features from $200 for a small app, or Finish and Launch from $600 if it also needs to be made ready for real customers.`,
  },
  {
    slug: 'nextjs-middleware-not-running',
    title: 'Next.js middleware not running? proxy.ts in Next.js 16, file location, matcher and runtime fixes',
    description: 'Next.js middleware not running? Fix the Next.js 16 rename to proxy.ts, src folder placement, matcher mistakes, static asset exclusions, runtime errors and redirect loops.',
    date: d,
    keywords: ['Next.js middleware not running', 'Next.js 16 proxy.ts', 'middleware.ts to proxy.ts', 'Next.js middleware matcher not working', 'Next.js proxy runtime'],
    service: 'fix-ai-built-app',
    shortAnswer: 'In Next.js 16 the middleware file convention is deprecated and renamed to proxy.ts, and the file must sit at the same level as your app or pages folder, which means inside src when you use a src directory. If the file is in the right place, the next suspects are a matcher that does not match your paths, a non-constant matcher value, or a runtime config setting that breaks the build.',
    takeaways: [
      'Next.js 16 renamed middleware.ts to proxy.ts, and a codemod renames both the file and the exported function.',
      'The file must sit at the same level as app or pages, so a project with src/app needs src/proxy.ts, not a file in the project root.',
      'Matcher values must be constants that Next.js can read at build time, and every source pattern must start with a slash.',
      'Proxy always uses the Node.js runtime, and setting runtime in a proxy file fails the build, so projects that need Edge keep middleware.ts.',
      'Next.js recommends checking auth inside each Server Function and data access point, because a matcher change can silently remove proxy coverage.',
    ],
    faqs: [
      { q: 'Is middleware.ts deprecated in Next.js 16?', a: 'Yes, the middleware file convention is deprecated and renamed to proxy, and Next.js provides the codemod npx @next/codemod@canary middleware-to-proxy to migrate.' },
      { q: 'Where does proxy.ts go in a Next.js project?', a: 'In the project root, or inside src if you use a src directory, so that it sits at the same level as the app or pages folder.' },
      { q: 'Why is my Next.js middleware not running on some pages?', a: 'Usually the matcher does not match those paths, the matcher uses a variable instead of a constant, or a redirect in next.config.js runs first, because config redirects execute before proxy.' },
      { q: 'Can proxy.ts use the Edge runtime?', a: 'No, proxy always runs on the Node.js runtime and setting the runtime option in a proxy file fails the build, so a project that depends on Edge keeps using middleware.ts for now.' },
      { q: 'Should I do authentication in Next.js middleware or proxy?', a: 'Use proxy for quick redirects of signed-out users, but verify the session again where data is read and inside every Server Function, as the Next.js docs recommend.' },
      { q: 'Can Thomas Osayi fix my Next.js proxy or middleware?', a: 'Yes, one proxy bug usually fits the Quick Fix from $60 in about 2 days, and auth reworks that touch several routes fit Fix Plus Features from $200.' },
    ],
    sources: [
      { title: 'proxy.js file convention', publisher: 'Next.js documentation', url: 'https://nextjs.org/docs/app/api-reference/file-conventions/proxy' },
      { title: 'Renaming Middleware to Proxy', publisher: 'Next.js documentation', url: 'https://nextjs.org/docs/messages/middleware-to-proxy' },
      { title: 'Upgrading to version 16', publisher: 'Next.js documentation', url: 'https://nextjs.org/docs/app/guides/upgrading/version-16' },
    ],
    body: `"My middleware is not running" is one of the most common messages I get about Next.js apps, especially ones generated by Cursor, v0 or Bolt. Sometimes the file is simply in the wrong folder. Sometimes it is running, just not on the paths you expected. And since Next.js 16, there is a new reason: the file convention itself has been renamed.
This post covers each cause in the order I check them, with the exact file names and settings. Version-specific details come from the Next.js documentation at the time of writing (the proxy reference page was last updated in November 2026).
## Why is my Next.js middleware not running at all?
The most common reasons are that the file is in the wrong folder, it has the wrong name for your Next.js version, or it exports the wrong function.
Start by confirming your version in package.json. Then check three things:
- Location: the file must be at the same level as your app or pages folder. With a src directory, that means src/proxy.ts (or src/middleware.ts on older versions), not a file in the project root.
- Name: in Next.js 16 the convention is proxy.ts. Before 16 it was middleware.ts.
- Export: the file must export a single function, either as a default export or under the matching name (proxy in Next.js 16).
A quick way to know whether it runs at all is a console.log at the top of the function with the pathname. Proxy runs on the server, so the log appears in your terminal during next dev, or in your host's function logs in production, never in the browser console. If you added the file while the dev server was running and see nothing, restart the dev server before you debug anything else.
## What changed in Next.js 16: middleware.ts is now proxy.ts
In Next.js 16 the middleware file convention is deprecated and renamed to proxy, and the exported function is renamed from middleware to proxy.
The Next.js docs give two reasons. The word "middleware" kept being confused with Express middleware, which encouraged people to use it for far more than it is meant for. And the team wants it to be a last resort, with better APIs replacing most of what people used it for. The name proxy describes what it actually is: a network boundary in front of your app.
The migration is a codemod:
- npx @next/codemod@canary middleware-to-proxy .
It renames middleware.ts to proxy.ts and changes export function middleware to export function proxy. If you rename by hand, change both. A file named proxy.ts that still exports a function called middleware, and has no default export, does not match what Next.js expects.
AI coding tools add to the confusion here, because much of their training data predates Next.js 16. It is common to see an assistant create middleware.ts in a version 16 project, or the reverse, proxy.ts in a version 15 project where it does nothing. Match the file name to the version in package.json.
## Is the file in the right folder?
It must sit beside app or pages: in the project root normally, or inside src when your app lives in src/app.
This is the single most common cause I see in generated projects. The tool scaffolds with src/app, then later creates proxy.ts at the root, or the reverse. Next.js only looks in one place, and a file in the other location is silently ignored.
Other placements that never run:
- Inside the app folder, such as app/proxy.ts or app/(auth)/middleware.ts.
- Inside a lib or utils folder.
- Several files for different sections. Next.js supports one proxy file per project, so split the logic inside that one function by pathname instead.
If you customized pageExtensions in next.config, for example to .page.tsx, the docs say the file must follow it too, as proxy.page.ts.
## Why does it run on some routes but not others?
Usually because the matcher does not match those paths the way you think it does.
The config export lets you limit where proxy runs. The rules from the Next.js docs that trip people up most:
- Every source pattern must start with a slash.
- Patterns are anchored to the start of the path, so /about matches /about and /about/team but not /blog/about.
- /dashboard/:path matches /dashboard/a but not /dashboard/a/b. Use /dashboard/:path* to include nested paths.
- Matcher values must be constants. Next.js reads them at build time, and the docs state that dynamic values such as variables are ignored. Building the matcher from an array of routes in another file is a classic way to end up with no matcher at all.
Execution order matters too. According to the docs, headers and redirects from next.config.js run before proxy. If a config redirect sends /account to /dashboard, your proxy never sees /account. If a page seems to skip proxy, look for a next.config redirect on that path first.
Also note the platform support table. Proxy does not run with a static export (output: export), because there is no server to run it. If your project is a static export, nothing you change in the file will make it run.
> Next.js ships an experimental helper, unstable_doesMiddlewareMatch in next/experimental/testing/server, that tells you whether a given URL would match your config. It is faster than guessing with console logs.
## Why are my CSS, images or fonts broken after adding proxy?
Because without a matcher, proxy runs on every request, including _next/static files, image optimization and everything in public, and an auth redirect then blocks them.
The Next.js docs warn about exactly this: auth logic or redirects can unintentionally block CSS, JavaScript or images. The page loads as unstyled HTML, or the login page renders without its logo, because the request for the logo was redirected to the login page too.
The fix is a negative matcher that excludes framework files. The pattern the docs use excludes api, _next/static, _next/image, favicon.ico, sitemap.xml and robots.txt by wrapping them in a negative lookahead inside the single pattern. Add your own public folders to that list if you serve images from public/images.
One behavior surprises people in the other direction. The docs state that even when _next/data is excluded in a negative matcher, proxy still runs for _next/data routes. That is intentional, so protecting a page also protects its data request. If you see proxy logs for _next/data paths you excluded, that is why.
## Did a runtime change break it?
Possibly: in Next.js 16 proxy always runs on Node.js, and setting runtime in the proxy file fails the build.
The history, from the Next.js docs version table:
- Before 15.2, middleware ran on the Edge runtime only.
- 15.2 added the Node.js runtime as experimental, and 15.5 made it stable.
- 16.0 renamed middleware to proxy, which defaults to Node.js.
The migration guide is explicit that proxy always runs on the Node.js runtime and cannot be configured otherwise. Setting runtime in a proxy file causes next build to fail, even when the value is 'nodejs'. The codemod removes it, but generated code often adds it back. If your build fails right after the rename, search the file for runtime.
The guide also says that if your middleware relies on the Edge runtime, you should keep using middleware.ts rather than migrating for now. And because proxy is meant to run separately from your render code, the docs advise against relying on shared modules or global variables. Pass information to the app with headers, cookies, rewrites or the URL.
## Is proxy causing a redirect loop?
If the browser shows ERR_TOO_MANY_REDIRECTS, the usual cause is a proxy that redirects to a page it also matches.
The textbook case: proxy redirects every signed-out user to /login, and the matcher includes /login, so /login redirects to /login forever. Fixes:
- Return early with NextResponse.next() for public paths like /login, /signup and /auth/callback.
- Or exclude those paths in the matcher.
- Check that the cookie your proxy reads is the one your auth library actually sets, with the same name and domain.
Loops also happen between proxy and the host. A proxy forcing www while the domain settings force the bare domain will bounce forever. I wrote a whole post on tracking these down, "Too many redirects in Next.js (ERR_TOO_MANY_REDIRECTS): find the loop and fix it".
## Why should auth not live only in proxy?
Because proxy is easy to bypass by accident: a matcher change or a moved function can silently remove protection, and Next.js says so in its own docs.
Server Functions are not separate routes. The docs explain that they are handled as POST requests to the route where they are used, so a matcher that excludes a path also skips Server Function calls on that path. Their advice is to verify authentication and authorization inside each Server Function rather than relying on proxy alone.
In practice, I treat proxy as the fast, friendly layer and the data layer as the real lock:
- Proxy: redirect signed-out users away from /dashboard so they see a login page instead of a broken screen.
- Data access: check the session and the user's permission in every Server Function, route handler and server-side query.
- Database: row level security or security rules as the last line.
If your Server Actions fail in other ways, "Next.js Server Actions not working? Causes and fixes for Next.js 16" covers the rest.
## A worked example: the dashboard anyone could open
Here is an illustration with a made-up business. A property manager had a tenant portal generated with an AI tool and upgraded to Next.js 16. After the upgrade, signed-out visitors could open /dashboard.
- middleware.ts was still at the project root, but the app lived in src/app, so it had never run, even before the upgrade. The old login redirect worked only because a client-side check hid the page after it loaded.
- The matcher was built from an imported array, so even in the right place it would have been ignored.
- The Server Actions that loaded tenant data had no session check.
The fix: run the codemod, move the file to src/proxy.ts, write the matcher as a constant with a negative lookahead for static files, return early for /login, and add a session check to every Server Action. That is a Quick Fix from $60 if it is only the file, or Fix Plus Features from $200 over about 5 days when the auth checks need adding across several actions.
## The bottom line
When Next.js middleware is not running, check the name, the folder and the export first: proxy.ts in Next.js 16, next to your app folder (inside src if you use one), exporting proxy or a default function. Then check that the matcher is a constant that actually matches your paths, that static files are excluded, and that no runtime setting is breaking the build.
Treat proxy as a convenience layer, not your only security, and verify the session where data is read. If you would rather hand it over, I fix these as a Quick Fix from $60, and the "Vercel build failed? The most common Next.js deploy errors and fixes" post helps if the rename broke your deploy.`,
  },
  {
    slug: 'firebase-bill-too-high',
    title: 'Firebase bill too high? Find what is driving it and fix reads, listeners, storage and functions',
    description: 'Firebase bill too high? How AI-built apps run up Firestore reads, listeners, Storage egress and Cloud Functions costs, how to find the cause and how to set budget alerts.',
    date: d,
    keywords: ['Firebase bill too high', 'Firestore reads too high', 'reduce Firebase costs', 'Firebase budget alerts', 'Firestore listener cost'],
    service: 'fix-ai-built-app',
    shortAnswer: 'A high Firebase bill in an AI-built app almost always comes from Firestore reads: listeners on whole collections, queries without limits, and listeners that resubscribe on every React render, with Storage egress and looping Cloud Functions as the next suspects. Find the cause in the Cloud Billing reports grouped by SKU, fix the query or listener, and set a budget alert, remembering that budgets only alert and do not stop spending.',
    takeaways: [
      'Firestore charges a read for every document a query returns, and a listener is charged again each time a document in its results is added or updated.',
      'A listener created inside a React effect with unstable dependencies resubscribes on every render, and each new subscription reads the whole result set again.',
      'At the time of writing the Firestore free quota is 50,000 reads, 20,000 writes and 20,000 deletes per day, with reads listed at $0.03 per 100,000 beyond that.',
      'Cloud Billing budgets send alerts but do not pause services, and spend caps cover only a few Firebase services and are in Preview.',
      'The Cloud Billing reports page grouped by SKU shows which product and operation the money went to, which is the fastest way to find the cause.',
    ],
    faqs: [
      { q: 'Why is my Firestore read count so high?', a: 'Usually a listener or query returns far more documents than the screen shows, or a listener is recreated on every render, and each new subscription reads every matching document again.' },
      { q: 'Does a Firebase budget stop charges when it is reached?', a: 'No, alerts-only budgets send emails at the thresholds you set but do not pause any services, so you still pay for usage above the budget.' },
      { q: 'Are Firestore listener updates billed?', a: 'Yes, Firebase charges a read each time a document in a listener\'s result set is added or updated, and a listener that reconnects after more than 30 minutes offline is charged like a new query.' },
      { q: 'How much does Firestore charge per read?', a: 'At the time of writing the Firestore pricing page lists document reads at $0.03 per 100,000 beyond the daily free quota of 50,000 reads, with rates varying by location.' },
      { q: 'Can I put a hard spending cap on Firebase?', a: 'Not across everything: spend caps are in Preview and cover only Firebase AI Logic, App Hosting, Cloud Functions for Firebase and Extensions, and Firebase says they are not hard caps.' },
      { q: 'Can Thomas Osayi find what is driving my Firebase bill?', a: 'Yes, finding and fixing one cost leak usually fits the Quick Fix from $60, and a wider cleanup of listeners, queries and functions fits Fix Plus Features from $200.' },
    ],
    sources: [
      { title: 'Understand Cloud Firestore billing', publisher: 'Firebase', url: 'https://firebase.google.com/docs/firestore/pricing' },
      { title: 'Firestore pricing', publisher: 'Google Cloud', url: 'https://cloud.google.com/firestore/pricing' },
      { title: 'Set up budget alerts for Firebase services', publisher: 'Firebase', url: 'https://firebase.google.com/docs/projects/billing/budget-alerts' },
      { title: 'Avoid surprise bills', publisher: 'Firebase', url: 'https://firebase.google.com/docs/projects/billing/avoid-surprise-bills' },
      { title: 'Spend caps', publisher: 'Firebase', url: 'https://firebase.google.com/docs/projects/billing/spend-caps' },
    ],
    body: `Most Firebase apps cost almost nothing until, one month, they do. The pattern I see with apps built in Lovable, Bolt, Cursor or Firebase Studio is a bill that jumps with only a handful of users, and an owner who has no idea which part of the app did it. The free tier hides the problem during testing, then the app moves to the Blaze plan and every inefficient query starts costing money.
This post explains where the money usually goes, how to find the exact cause in the billing reports, how to fix each one, and how to set up alerts. Prices and limits come from the Firebase and Google Cloud docs at the time of writing.
## Why is my Firebase bill so high when I have few users?
Because Firestore charges per document read, and a badly written screen can read thousands of documents for every visit, so user count matters far less than query shape.
Firestore does not charge for the number of queries or the size of your app. It charges for each document a query returns, each write and each delete, plus storage and network. At the time of writing, the Firestore pricing page lists the default Standard edition rates at $0.03 per 100,000 document reads, $0.09 per 100,000 writes and $0.01 per 100,000 deletes beyond the free quota, and rates vary by location.
The free quota is generous for a prototype: 50,000 reads, 20,000 writes and 20,000 deletes per day, 1 GiB of stored data and 10 GiB of outbound data per month, reset daily around midnight Pacific time. That is exactly why problems hide. A screen that reads 2,000 documents per load is invisible with three testers, and expensive with three hundred users.
The Firebase "Avoid surprise bills" guide names the two classic causes directly: forgetting to add a limit to a query with millions of results, and Cloud Functions that fan out or loop. Those two, plus listener mistakes, account for most bills I look at.
## How do Firestore listeners run up reads?
Every listener reads every matching document once when it starts, then charges a read each time a document in its results is added or updated.
The Firebase docs put it plainly: when you listen to a query's results, you are charged a read each time a document in the result set is added or updated. So a listener on an entire collection is a standing order to pay for every change anyone makes to it.
Three listener patterns drive most of the cost:
- Listening to a whole collection, such as all orders or all messages, when the screen shows the latest twenty.
- Listening to data that changes constantly, such as a document updated with a counter or a last_seen time every few seconds, so every open client pays for every update.
- Listeners that reconnect often. Firebase notes that if a listener is disconnected for more than 30 minutes, you are charged as if you had issued a brand-new query, and without offline persistence you are charged that way every time it reconnects.
A related cost hides in security rules. Firebase charges for reads needed to evaluate rules that call get() or exists(), so a rule that looks up a user's role document adds a read to every request it checks.
## Why do reads explode in React useEffect?
Because a listener created in an effect with unstable dependencies is torn down and recreated on every render, and each new subscription reads the full result set again.
This is the costliest bug I find in AI-generated React code. It usually looks like one of these:
- The query object is built in the component body and listed as an effect dependency. It is a new object on every render, so the effect reruns every render.
- The effect has no dependency array at all, so it runs after every render.
- The effect has no cleanup, so old listeners keep running while new ones stack up.
- The listener callback sets state, the state change re-renders, and the re-render creates a new listener. That is a loop.
Here is the math as an illustration. Say a dashboard listens to a collection of 2,000 documents, and a render loop recreates the listener every 10 seconds. That is 12,000 reads a minute, 720,000 an hour, and about 5.8 million over an eight-hour workday, for one user with one tab open. At the listed $0.03 per 100,000, that is roughly $1.73 per user per day. With a hundred staff users, around $170 a day, from one component.
The fix is to depend on stable primitive values (a user id string, not a query object), return the unsubscribe function from the effect, and never create listeners inside callbacks that run on every change.
## Are your queries missing limits or pagination?
Very likely, because AI tools tend to fetch a whole collection and filter or slice it in JavaScript, which bills you for every document fetched.
A screen that shows ten products but calls getDocs on the entire products collection pays for all of them. The same goes for search done in the browser, counts computed by downloading every document, and "load all, then sort" patterns.
I built LACEUP, a basketball apparel storefront with colorway filters and a Firebase admin dashboard, and a product listing like this is exactly where a missing limit would quietly multiply reads on every visit.
![The LACEUP shop-all page I built, with category filters over a Firebase-backed catalog](/shots/laceup-shop.jpg)
What to change:
- Add where, orderBy and limit to the query itself, and paginate with a cursor (startAfter) instead of loading everything.
- Use aggregation queries for counts rather than downloading documents to count them.
- If a query needs a composite index, Firestore returns an error with a link to create it. Create the index rather than rewriting the query to fetch more and filter in the browser, which is what AI fixes often do.
- Cache data that rarely changes, such as a product catalog, instead of re-querying it on every page.
## Could Storage downloads or Cloud Functions be the cause?
Yes: large images served without caching or resizing drive Storage network costs, and functions that retry or trigger themselves can multiply every other cost.
Storage usually shows up when an app displays full-size phone photos as thumbnails, or loads the same images on every visit. The fixes are to resize images on upload, serve smaller versions in lists, and set cache headers so browsers and CDNs do not download the same file again.
Cloud Functions problems are sneakier:
- A function triggered by writes to a document that also writes to that same document can trigger itself over and over.
- Fan-out functions that update many documents on each event turn one write into hundreds.
- Event-driven functions with retries enabled keep running when they throw an error, so a bug that crashes every time can run again and again.
The Firebase guide notes that Cloud Functions usage is calculated monthly, while Firestore and Storage usage are calculated daily, so a function loop may not show up in the console as quickly as you would like. Before deploying changes to triggers, the guide recommends testing locally with the Firebase Local Emulator Suite.
## How do I find what is actually driving the bill?
Open the Cloud Billing reports, group costs by SKU, and narrow the date range to when the bill jumped; that tells you which product and which operation to look at.
My order of steps:
- In the Firebase console, open Settings, then Usage and billing, for a project-wide view against the no-cost quota.
- Open the Firestore usage tab and look for the day the reads line jumped. Match it against your deploy history. A sudden step usually lines up with a specific release.
- In the Google Cloud console, open Billing, then Reports, filter to the project, and group by SKU. You will see whether the money is Firestore reads, Storage network, Cloud Functions compute, or something else.
- Remember that the plan covers the whole project. Firebase points out that pricing applies to the entire project, not each app, so a forgotten test app or admin tool in the same project counts too.
Once you know the SKU, the code search is short. Firestore reads means searching for onSnapshot and getDocs. Storage network means looking at image components. Functions means reading the triggers.
## How do I set up budget alerts, and what do they actually do?
Create a budget from the Firebase console's Usage and billing settings, but understand that alerts-only budgets send emails and do not pause anything.
In the Firebase console, go to Settings, then Usage and billing, then Details and settings, and create a budget. That opens Budgets and alerts in the Cloud console. You need the Billing Account Administrator role on the linked billing account. Firebase suggests, for production apps, thresholds at 50 percent and 100 percent of actual spend plus 150 percent of forecasted spend. Emails go to billing admins and users by default, and alerts can arrive hours or even a couple of days after the threshold, so they are a smoke alarm, not a circuit breaker.
For a real stop, there are two options:
- Spend caps, in Preview at the time of writing, cover only Firebase AI Logic, App Hosting, Cloud Functions for Firebase and Extensions. They pause the service at 100 percent for the rest of the month, and Firebase says they are not hard caps because enforcement can lag by several minutes.
- Budget notifications can trigger code that disables billing for the project. That stops spending, but it can also take your app offline, so treat it as an emergency brake.
> Set a low test budget first, around a few dollars, so you see an alert arrive and know who receives it. An alert nobody reads is the same as no alert.
## A worked example: the booking app with a $0 budget and a big bill
Here is an illustration with a made-up business. A small fitness studio launched a class booking app built with an AI tool on Firebase. Testing was free. In the second month, the bill jumped well beyond what the owner expected, with about 150 active members.
Grouped by SKU, nearly all of it was Firestore reads. The causes:
- The schedule screen listened to the entire bookings collection, every booking ever made, to show this week's classes.
- The listener's query object was a dependency of its effect, so it resubscribed on every render.
- A security rule called get() on the user's profile document for every booking read.
- A function updated a class's spots-left count on every booking write, and that update triggered the same function again.
The fix: query only this week's bookings with a limit, depend on a stable class id, store the role in a custom claim instead of a get() in the rule, and guard the function so it ignores its own writes. One leak like this fits a Quick Fix from $60. All four together fit Fix Plus Features from $200 over about 5 days.
## The bottom line
When your Firebase bill is too high, look at reads first: whole-collection listeners, queries without limits, and React effects that resubscribe on every render. Find the cause with the billing report grouped by SKU, fix the query shape, then check Storage and Cloud Functions for loops.
Set a budget alert today, knowing it warns rather than stops. If you want a broader pre-launch pass, my post "Firebase best practices: the 2026 pre-launch checklist (rules, costs, App Check)" covers rules and App Check, and "Firebase vs Supabase for your MVP: how to choose" helps if you are rethinking the backend. If you would rather hand it off, I can trace and fix the leak as a Quick Fix from $60.`,
  },
];
