// Generated articles, batch 41 (Dec 11 2026). Prices come only from the packages in seo.ts.
// Third-party prices and facts verified on Dec 11 2026 against the pages listed in each post's sources.
import type { Post } from '../seo';

const d = '2026-12-11';

export const postsGen41: Post[] = [
  {
    slug: 'nextjs-window-is-not-defined',
    title: 'window is not defined in Next.js: why it happens in the App Router and how to fix it',
    description: 'Fix "ReferenceError: window is not defined" in Next.js: why server rendering breaks on window, document and localStorage, and when to use useEffect or ssr: false.',
    date: d,
    keywords: ['window is not defined Next.js', 'document is not defined Next.js', 'localStorage is not defined Next.js', 'Next.js ssr false', 'use client window undefined'],
    service: 'fix-ai-built-app',
    shortAnswer: 'Next.js renders your components on the server, where window, document and localStorage do not exist, so any code that touches them during render or at the top of a module throws "ReferenceError: window is not defined". Move browser-only code into useEffect or an event handler, and for libraries that read window when imported, load them with next/dynamic and ssr: false from inside a Client Component.',
    takeaways: [
      'Adding "use client" does not stop a component from rendering on the server, so it does not fix this error on its own.',
      'Code inside useEffect and event handlers only runs in the browser, which makes it the safest place for window, document and localStorage.',
      'In the App Router, next/dynamic with ssr: false is only allowed inside Client Components, not Server Components.',
      'A typeof window check during render stops the crash but can cause a hydration mismatch if the server and browser output differ.',
      'If the error appears during next build, look for a module that reads window at the top level, often a chart, map or editor library.',
    ],
    faqs: [
      { q: 'Why does "use client" not fix window is not defined?', a: 'Client Components are still prerendered on the server to produce the first HTML, so any window access during render or at module load runs on the server and throws.' },
      { q: 'Can I use ssr: false in a Server Component?', a: 'No, the Next.js docs say ssr: false is not supported in Server Components and will error, so put the dynamic import inside a file marked "use client".' },
      { q: 'Is checking typeof window safe?', a: 'It is safe inside effects and handlers, but using it to render different output during render makes the server HTML differ from the browser output and can trigger a hydration error.' },
      { q: 'Why does the error only show up on next build?', a: 'The build prerenders static pages on the server, so code paths that never ran on the server in development, such as a page you never refreshed, can throw for the first time there.' },
      { q: 'Can Thomas Osayi fix this in my AI-built Next.js app?', a: 'Yes, a single window or document error is usually a Quick Fix from $60 over about 2 days, and several related build errors fit Fix Plus Features from $200.' },
    ],
    sources: [
      { title: 'How to lazy load Client Components and libraries', publisher: 'Next.js', url: 'https://nextjs.org/docs/app/guides/lazy-loading' },
      { title: 'How to build single-page applications with Next.js (Rendering components only in the browser)', publisher: 'Next.js', url: 'https://nextjs.org/docs/app/guides/single-page-applications' },
      { title: 'Prerender Error with Next.js', publisher: 'Next.js', url: 'https://nextjs.org/docs/messages/prerender-error' },
      { title: 'Text content does not match server-rendered HTML', publisher: 'Next.js', url: 'https://nextjs.org/docs/messages/react-hydration-error' },
    ],
    body: `"ReferenceError: window is not defined" is one of the first errors people hit when an AI tool moves their app from plain React to Next.js. The code worked in a Vite project. It worked in the AI builder preview. Then next build fails, or the page throws a 500 on the first request, and the stack trace points at a line that looks completely normal: localStorage.getItem, document.querySelector, window.innerWidth.
The code is not wrong. It is running in the wrong place. This post explains where that place is, why the common quick fixes only work some of the time, and the fixes I actually reach for, checked against the current Next.js documentation for the App Router in Next.js 15 and 16.
## Why does Next.js say window is not defined?
Because Next.js runs your component code on the server first, and the server is Node.js, which has no window, no document and no localStorage.
A plain React app built with Vite sends an almost empty HTML file and builds the whole page in the browser. Every line of your code runs where window exists. Next.js works differently. To send real HTML on the first request (good for speed and SEO), it renders your components on the server, either at build time for static pages or per request for dynamic ones. Only after that HTML arrives does the browser load JavaScript and hydrate it.
So any line that touches a browser global during that server pass throws. The same family of errors shows up with different names:
- ReferenceError: window is not defined
- ReferenceError: document is not defined
- ReferenceError: localStorage is not defined
- ReferenceError: navigator is not defined, or self is not defined, usually from a third-party library
If the error appears during next build, the build output will usually say it happened while prerendering a specific page, which is the clue to which route to look at. The Next.js docs page for the prerender error describes the same pattern: code that only works in the browser being run during prerendering.
## Where does the browser-only code usually hide?
It usually sits in one of four places: the render body of a component, the top level of a module, a custom hook, or a library you imported.
### In the render body
Something like reading localStorage to decide the initial theme, or reading window.innerWidth to pick a mobile layout, directly inside the component function. This runs on every render, including the server one.
### At the top level of a module
A line outside any function, such as a constant that stores window.location.origin, or a storage helper that grabs localStorage when the file loads. This runs as soon as the file is imported, before any component renders. AI tools write this often because it looks tidy.
### Inside a hook or state initializer
A useState initializer that reads localStorage runs during the first render, which happens on the server. The same goes for custom hooks like useWindowSize that read the window size immediately instead of in an effect.
### Inside a library
Chart libraries, map libraries, rich text editors, some analytics snippets and older animation packages read window or document the moment they are imported. Your code may be fine and the import alone breaks the build. The stack trace will point into node_modules, which is the giveaway.
## Why doesn't adding "use client" fix it?
Because "use client" changes where a component can run, not whether it renders on the server; Client Components are still prerendered to produce the first HTML.
This is the most common misunderstanding I see in AI-generated Next.js code. The AI sees the error, adds "use client" to the top of the file, and the error stays. In the App Router, "use client" marks a boundary: it lets the component use state, effects and event handlers, and it ships the component's JavaScript to the browser. But Next.js still renders that component on the server once to build the initial HTML, and the current Next.js docs say this plainly in the section on rendering components only in the browser: Client Components can render on the server during prerendering and request-time rendering.
So "use client" is necessary for the fixes below (you cannot use useEffect without it), but it is not a fix by itself. If the component reads window during render, it will still crash.
## Fix one: move the code into useEffect or an event handler
The simplest and most reliable fix is to only touch browser globals inside useEffect or inside event handlers, because neither ever runs on the server.
useEffect runs after the component has mounted in the browser. Event handlers like onClick only run when a real user clicks. Both are guaranteed to have window available.
For a component that needs a value from localStorage, the pattern looks like this in words: start state with a neutral default that the server can also produce (for example, theme set to light, or saved draft set to an empty string), then in a useEffect read localStorage and update state. The server renders the default, the browser renders the default on its first pass (so hydration matches), and a moment later the effect swaps in the stored value.
The same approach fixes window size hooks. Initialize width as undefined or a sensible default, then set the real value and attach the resize listener inside useEffect, removing the listener in the cleanup function.
For top-level module code, move the access into a function that is only called from an effect or handler. A storage helper becomes a getSavedCart function instead of a constant that reads localStorage on import.
> If a value only matters after the user does something (opening a modal, clicking share, submitting a form), read window inside that handler. It is the cheapest fix and needs no extra state.
## Fix two: next/dynamic with ssr: false, only from a Client Component
When a library reads window the moment it is imported, load it with next/dynamic and the ssr: false option, and make that call inside a file marked "use client".
useEffect cannot help when the crash happens at import time, because the import runs before any of your code. Here you need to keep the module out of the server render entirely. The Next.js lazy loading guide describes exactly this case: with ssr: false, Next.js leaves the component's module out of the server render, which suits libraries that read window or document when imported.
The catch, and the source of a second error people hit right after the first, is where you write it. The docs state that ssr: false is not supported in Server Components and that you will see an error if you use it there, with the message telling you to move it into a Client Component. In the App Router, pages and layouts are Server Components by default, so writing the dynamic import directly in page.tsx fails.
The working structure:
- Create a small wrapper file, for example components/map-client.tsx, with "use client" at the top.
- Inside it, use next/dynamic to import the real map component with ssr: false and an optional loading placeholder.
- Import that wrapper from your Server Component page as normal.
The placeholder becomes part of the server HTML. Give it the same height as the final component so the page does not jump when the real thing loads.
## Fix three: typeof window checks, and the hydration risk
Checking typeof window is safe inside effects, handlers and module-level helpers, but using it to render different output during render trades one error for another.
A common AI-generated fix is a guard like: if typeof window equals 'undefined', return null, otherwise render the chart. It stops the server crash. But now the server sends HTML without the chart and the browser's first render includes it. React compares the two during hydration, finds a difference, and throws a hydration error. Hydration mismatches have their own Next.js docs page and their own set of causes, which I cover in detail in "How to fix "Hydration failed" errors in Next.js".
Where typeof window checks are fine:
- Inside a utility that might be called on either side, to return early on the server.
- Inside module-level code that sets something up only in the browser, as long as it does not change what renders.
- As a defensive check inside an effect in shared code.
Where they cause trouble: anywhere the result changes the JSX on the first render. For that case, use the useEffect pattern above, or the newer approach in the current Next.js docs: calling use(browser()) inside a Client Component wrapped in a Suspense boundary, which the docs describe as a React API for components whose first browser render cannot match server HTML. Note the docs also warn that it guards only the render, so a library that reads window at import time still needs ssr: false.
## How do I find the exact line when the stack trace is unclear?
Read the first frame of the stack trace that points at your own code, then work backwards through imports until you find the module that touches window on load.
My process on an unfamiliar codebase:
- Run next build locally, not just next dev. The build prerenders every static page and surfaces errors that dev mode hides until you visit the right URL.
- Note which route the build says failed. Open that page file and list every component and library it imports.
- Search the project for window., document., localStorage, sessionStorage and navigator. Anything at the top level of a file or in a render body is a suspect.
- If the trace points into node_modules, note the package name. That package goes behind ssr: false.
- Comment out imports one at a time if the trace is truly useless. It is slow but it always works.
AI tools tend to fix the line in the error and miss the three other places with the same problem, so I search the whole project before declaring it fixed.
## A worked example
As an illustration, picture a small booking app generated with an AI builder and moved to Next.js. It has a header that remembers dark mode in localStorage, a dashboard page with a chart library, and a "copy link" button.
The build fails on the dashboard route with "window is not defined". Here is how each piece gets fixed:
- The header reads localStorage in a useState initializer. I change the initial state to light and read the saved value in useEffect. Because a visible theme flash bothers people, I also set the theme class with a tiny inline script in the layout, which is a separate topic in the docs.
- The chart library touches window on import. I create a chart-client.tsx file with "use client", import the chart with next/dynamic and ssr: false, and give it a fixed-height loading box.
- The copy link button reads window.location.href at the top of the file. I move that read into the onClick handler.
After that, next build passes, the dashboard HTML contains everything except the chart placeholder, and there are no hydration warnings in the console. On a codebase like this the actual edits take well under an hour. Finding every occurrence is most of the work.
## When should I get help with this?
Get help when the error keeps moving to new files, when fixing it produces hydration errors, or when the build only fails on your hosting provider.
Those three signs usually mean the app mixes server and client code in a way that needs restructuring rather than patching. AI tools are especially prone to marking everything "use client" and fetching data in effects, which works until a library or a static page exposes the problem. Untangling that is still a modest job. A single error like this is what my Quick Fix from $60 (about 2 days) is for, and a handful of related build and hydration errors fit Fix Plus Features from $200. If the app needs a broader pass before launch, there is a "fix your AI-built app" page that explains the Finish and Launch package.
## The bottom line
"window is not defined" means browser-only code is running during the server render that every Next.js page goes through. "use client" alone does not change that. Move window, document and localStorage access into useEffect or event handlers, put libraries that touch window on import behind next/dynamic with ssr: false inside a Client Component, and avoid typeof window checks that change what renders, because they lead straight to a hydration error. Run next build locally before every deploy and you will catch these before your users do.`,
  },
  {
    slug: 'firestore-query-requires-an-index',
    title: 'The query requires an index in Firestore: what it means and how to fix it for good',
    description: 'Fix the Firestore "The query requires an index" FAILED_PRECONDITION error: composite indexes, the console link, firestore.indexes.json, deploys, build time and limits.',
    date: d,
    keywords: ['The query requires an index Firestore', 'Firestore FAILED_PRECONDITION index', 'Firestore composite index', 'firestore.indexes.json', 'firebase deploy firestore indexes'],
    service: 'fix-ai-built-app',
    shortAnswer: 'Firestore throws "FAILED_PRECONDITION: The query requires an index" when a query combines filters or sorts on more than one field and no composite index covers that exact combination. Click the link in the error to create the index in the Firebase console, wait for it to finish building, then add the same index to firestore.indexes.json so every environment gets it on deploy.',
    takeaways: [
      'Firestore indexes every single field automatically, but queries that combine fields need a composite index you create.',
      'The error message includes a direct link that opens the Firebase console with the missing index already filled in.',
      'Index builds take at least a few minutes even on an empty database, and longer when there is existing data to backfill.',
      'Keep every index in firestore.indexes.json and deploy it with the Firebase CLI, or staging and production will drift apart.',
      'At the time of writing, a database allows 200 composite indexes without billing enabled and 1,000 with billing.',
    ],
    faqs: [
      { q: 'Why does my Firestore query work in one project but not another?', a: 'Indexes belong to a specific database, so an index created by clicking the console link in development does not exist in production until you create or deploy it there.' },
      { q: 'How long does a Firestore index take to build?', a: 'Firebase says setup takes at least a few minutes even for an empty database, plus backfill time that grows with how much existing data belongs in the index.' },
      { q: 'Does creating more indexes cost money?', a: 'Index entries count toward stored data and every write updates each index that covers the document, so unused indexes add storage and write work without any benefit.' },
      { q: 'What is a single-field index exemption?', a: 'It is a setting that turns off automatic indexing for a field, useful for large text or fast-changing timestamps you never query, and it counts toward the same field configuration limit.' },
      { q: 'Can Thomas Osayi sort out my Firestore indexes?', a: 'Yes, fixing a missing index and setting up firestore.indexes.json is usually a Quick Fix from $60, and a broader query and rules cleanup fits Fix Plus Features from $200.' },
    ],
    sources: [
      { title: 'Manage indexes in Cloud Firestore', publisher: 'Firebase', url: 'https://firebase.google.com/docs/firestore/query-data/indexing' },
      { title: 'Index types in Cloud Firestore', publisher: 'Firebase', url: 'https://firebase.google.com/docs/firestore/query-data/index-overview' },
      { title: 'Cloud Firestore Index Definition Reference', publisher: 'Firebase', url: 'https://firebase.google.com/docs/reference/firestore/indexes' },
      { title: 'Usage and limits', publisher: 'Firebase', url: 'https://firebase.google.com/docs/firestore/quotas' },
      { title: 'Firebase CLI reference', publisher: 'Firebase', url: 'https://firebase.google.com/docs/cli' },
    ],
    body: `The page that lists orders by newest first works on your laptop. You push to production, open the same page, and it stays empty. In the browser console there is a long red message: "FAILED_PRECONDITION: The query requires an index. You can create it here:" followed by a link to the Firebase console. Apps built with Lovable, Bolt, Replit or FlutterFlow on top of Firebase are prone to it, because the AI writes the query but cannot create the index for you.
The good news is that this is one of the friendliest errors in Firebase. It tells you exactly what is missing and hands you a link to fix it. The bad news is that clicking the link only fixes one database, once. Here is what the error actually means and how to fix it so it does not come back on the next environment.
## What does "The query requires an index" mean in Firestore?
It means your query filters or sorts on a combination of fields that no existing index covers, so Firestore refuses to run it rather than scan the whole collection.
Firestore is built so that query speed depends on the size of the result, not the size of the collection. To make that possible, every query must be answered from an index. By default Firestore creates single-field indexes for every field in every document automatically, in both ascending and descending order. That covers simple queries: all orders where status equals paid, or all orders sorted by createdAt.
The moment you combine fields, the automatic indexes are not enough. Typical queries that need a composite index:
- where status equals paid, ordered by createdAt descending
- where userId equals the current user and where createdAt is after last week
- where category equals shoes, ordered by price
- an array-contains filter combined with an orderBy on another field
Each of these needs an index that stores documents sorted by both fields together. Firestore does not guess which combinations you need, so it returns the FAILED_PRECONDITION error the first time the query runs. In client code this usually surfaces as a rejected promise or an error in your onSnapshot error callback, which many AI-generated apps never log, so the symptom is simply an empty list.
## How do I fix it right now with the console link?
Copy the full link from the error message, open it while signed in to the right Google account, check the prefilled fields, and click Create.
The Firebase docs describe this flow directly: the error message includes a direct link to create the missing index in the Firebase console, with the details already filled in. A few practical notes from doing this many times:
- Make sure you are signed in to the account that owns the Firebase project. If not, the console opens a different project or an access error.
- Check the project name and database at the top of the console before clicking Create. If you use separate development and production projects, the link points at whichever project threw the error.
- If the error appears in a mobile app or a server log, the link may be cut off by line wrapping. Copy the whole thing, including everything after the long index ID.
- Do not click the link several times while waiting. One index build per query shape is enough.
After you click Create, the index shows in the Indexes tab with a building status. Your query will keep failing until the build finishes.
## How long does a Firestore index take to build?
At least a few minutes, even on an empty database, and longer the more existing documents belong in the new index.
Firebase splits build time into two parts: setup time, which takes at least a few minutes regardless of data size, and backfill time, which depends on how much existing data has to be written into the new index. A collection with a few hundred documents usually finishes quickly. A collection with millions of documents can take much longer.
While the index builds, the console shows a progress status. For long builds you can also check the operation with gcloud, which the docs mention for teams that script their infrastructure.
> Create indexes before you launch the feature that needs them, not after users report an empty screen. A deploy that adds a new query should ship its index first, wait for it to show as enabled, then ship the code.
If the build fails, the console shows an error state. The most common reasons are hitting the index limit for your project or trying to index a field whose values are too large. Delete the failed index and fix the cause before trying again.
## How do I keep indexes in code with firestore.indexes.json?
Define every composite index in firestore.indexes.json, commit it to your repository, and deploy it with the Firebase CLI so every environment ends up with the same indexes.
This is the step AI-built Firebase apps tend to skip. Indexes get created by clicking error links in development, nobody records them, and production breaks one query at a time. The fix is to treat indexes like code.
### Getting the file
Running firebase init firestore creates a firestore.indexes.json file alongside your firestore.rules. If you already created indexes by clicking links, run firebase firestore:indexes to print the indexes that exist in a project, and paste that output into the file so your repository matches reality.
### What goes in it
The file holds an indexes array and an optional fieldOverrides array. Each index entry names a collectionGroup (for example orders), a queryScope (COLLECTION for a single collection, or COLLECTION_GROUP for collection group queries), and a fields list. Each field has a fieldPath plus either an order (ASCENDING or DESCENDING) or an arrayConfig of CONTAINS, never both.
### Deploying it
The Firebase CLI reference lists firebase deploy --only firestore as deploying Cloud Firestore security rules and indexes. Recent versions of the CLI also accept firebase deploy --only firestore:indexes to deploy indexes without touching rules, which is handy when someone else owns the rules. Run it against each project, or add it to the same CI step that deploys your hosting.
One warning: when the CLI notices indexes in the project that are not in your file, it asks whether to delete them. Read that prompt carefully. Saying yes removes indexes that live queries may still depend on.
## Why does it work in development but fail in production?
Because indexes belong to one database in one project, and the index you created by clicking the link only exists where you clicked it.
This is the version of the error that confuses people most. The developer, or the AI tool, ran the app against a development project, hit the error, clicked the link, and moved on. Production is a separate Firebase project with its own database and its own empty set of composite indexes. The same applies to named databases inside one project: an index on the default database does nothing for a second database.
There are a few related traps:
- Collection group queries need an index with COLLECTION_GROUP scope. An index with COLLECTION scope on the same fields does not satisfy them.
- Changing the sort direction changes the index. An index on createdAt ascending does not cover a query sorted by createdAt descending when it is combined with another field.
- Adding one more where clause to an existing query creates a new query shape, which may need a new index.
If the error mentions permissions rather than an index, you are looking at a different problem, which I cover in "FirebaseError: Missing or insufficient permissions in Firestore: 7 causes and the fix for each". The two often appear together in apps that were never tested against a production project.
## What are single-field index exemptions and when should I use them?
An exemption turns off the automatic single-field index for a field you never query, which saves storage and write work and helps you stay under per-document index limits.
Because Firestore indexes every field by default, a document with a long description, a large map of settings, or a timestamp updated on every write creates index entries you will never use. Firebase lets you exempt a field from automatic indexing, and the index overview notes an exemption only affects automatic indexes, so an exempted field can still appear in a composite index you define.
Good candidates for exemptions:
- Large text fields such as notes, descriptions and message bodies that you never filter on.
- Large maps or arrays used only for display.
- Timestamps that update on every write, such as a lastSeen field, when you never filter or sort by them.
Exemptions go in the fieldOverrides section of firestore.indexes.json, so they deploy alongside your composite indexes.
## What are the Firestore index limits?
At the time of writing, Firebase lists 200 composite indexes per database without billing enabled and 1,000 with billing, a maximum of 100 fields in a composite index, and 40,000 index entries per document.
The same 200 and 1,000 limits apply to single-field index configurations, and Firebase notes that an exemption and a TTL policy on the same field count as one configuration. Most small apps never get close to 200 composite indexes. The limit that actually bites is index entries per document: a document with many fields, large arrays and several composite indexes can exceed it, and writes to that document start failing. That is another reason to add exemptions for fields you do not query.
If you find yourself creating dozens of near-identical indexes, it is usually a sign the query design is off. Often a single extra field (for example a combined statusAndOwner key) or a restructured collection removes the need for most of them.
## A worked example
As an illustration, take a small online store built on Firebase, with a shop page that filters by category and sorts by price or newest. The AI builder wrote queries like category equals hoodies, ordered by price ascending.
This is the same shape as the category filters on LACEUP, a basketball apparel storefront I built with a Firebase admin, where a shopper narrows the catalog and expects the sort to still work.
![The shop-all page with category filters on LACEUP, a basketball apparel storefront I built with a Firebase admin](/shots/laceup-shop.jpg)
In the illustration, the fix looks like this:
- Open the shop page in each sort mode and filter, and collect every index error from the console.
- Create each index through its link in the development project and wait for them to finish.
- Run firebase firestore:indexes, paste the output into firestore.indexes.json, and commit it.
- Deploy the indexes to production with the CLI before deploying the code that uses them.
- Add an error callback to every onSnapshot and catch to every get, so a missing index shows an error state instead of an empty grid.
Total work is usually an hour or two. The last step is the one that prevents the next silent failure.
## The bottom line
"The query requires an index" means a query combines fields that no composite index covers. Click the link in the error to create the index, wait for the build, then record every index in firestore.indexes.json and deploy it to each project so development and production match. Add exemptions for big fields you never query, keep an eye on the per-document index limit, and log query errors instead of swallowing them. Indexes are only half of a healthy Firestore setup, so before launch also work through "Firebase best practices: the 2026 pre-launch checklist (rules, costs, App Check)". If you would rather hand it off, a missing index and a clean indexes file is a Quick Fix from $60.`,
  },
  {
    slug: 'blank-white-screen-after-deploy',
    title: 'Blank white screen after deploy: why your React or Vite app shows nothing in production',
    description: 'Fix a blank white screen after deploy in a React or Vite app from Lovable or Bolt: read the console, then check env vars, base path, runtime errors, case and caching.',
    date: d,
    keywords: ['blank white screen after deploy', 'React app blank page production', 'Vite blank page after build', 'Lovable app blank screen', 'white screen of death React'],
    service: 'fix-ai-built-app',
    shortAnswer: 'A blank white screen after deploy almost always means the JavaScript bundle either failed to load or threw an error before React could render anything. Open the browser console on the live site: a 404 on a JS file points to a wrong base path or stale cached HTML, and a red runtime error usually points to a missing VITE_ environment variable, a case-sensitive import or a blocked script.',
    takeaways: [
      'A blank page is a symptom, and the browser console almost always names the real cause within a minute.',
      'Vite only exposes environment variables prefixed with VITE_ to client code, and it bakes them in at build time.',
      'A 404 on an assets file means the HTML is pointing at the wrong path, often a base setting or a stale cached index.html.',
      'Imports that work on Mac or Windows can fail on Linux build servers because file names there are case-sensitive.',
      'One uncaught error at startup blanks the whole app unless you add an error boundary that shows a fallback.',
    ],
    faqs: [
      { q: 'Why does my app work in the Lovable or Bolt preview but show a blank page when deployed?', a: 'The preview injects its own environment variables and serves files from the root, so a deploy that is missing those variables or uses a different path breaks only in production.' },
      { q: 'Do I need to redeploy after adding an environment variable?', a: 'Yes, Vite replaces import.meta.env values at build time, so the new value only appears after a fresh build and deploy.' },
      { q: 'Why do some users see a blank page and others do not?', a: 'Users with an old cached index.html request JavaScript chunks that the new deploy deleted, so they get import errors until they reload, while new visitors get the current files.' },
      { q: 'Is a blank page the same as a 404 on refresh?', a: 'No, a 404 on refresh is the host returning a not-found page for a deep link, while a blank white screen means the HTML loaded but the JavaScript failed.' },
      { q: 'Can Thomas Osayi fix a blank screen on my deployed app?', a: 'Yes, a single blank-screen cause is usually a Quick Fix from $60 over about 2 days, and several deploy issues together fit Fix Plus Features from $200.' },
    ],
    sources: [
      { title: 'Env Variables and Modes', publisher: 'Vite', url: 'https://vite.dev/guide/env-and-mode' },
      { title: 'Building for Production (Public Base Path, Load Error Handling)', publisher: 'Vite', url: 'https://vite.dev/guide/build' },
    ],
    body: `You click deploy, the build goes green, you open the live URL, and there is nothing. No error page, no layout, not even a loading spinner. Just white. The same app works perfectly in the Lovable or Bolt preview and on your laptop with npm run dev. It is a frustrating way for an AI-built React app to fail, and it is less mysterious than it looks.
A blank white screen means the HTML file loaded but the JavaScript that builds your interface either never arrived or crashed before drawing anything. The page is not empty because of a styling problem. It is empty because React never mounted. Every fix below starts from that one fact.
## What does a blank white screen after deploy actually mean?
It means the browser loaded your index.html, but the JavaScript bundle failed to load or threw an error before React rendered the first component.
A Vite app (which is what Lovable and Bolt generate for most React projects) ships an index.html with an empty div, usually with the id root, and a script tag pointing at a bundled JavaScript file in an assets folder. React fills that div when the script runs. If anything goes wrong between the browser requesting that script and React calling render, the div stays empty and you see white.
That narrows the causes to two groups:
- The script did not load: wrong path, file deleted, blocked by a security policy.
- The script loaded and crashed: missing environment variable, failed import, a bug that only shows with production data.
Both groups leave clear evidence in the browser console. Guessing is slower than looking.
## How do I read the browser console to find the cause?
Open the live site, press F12 (or Cmd+Option+I on a Mac), look at the Console tab for red errors, then check the Network tab for any request that failed.
Do this on the deployed URL, not in the preview. Then reload the page with the console open so you catch errors that happen during startup.
### What the common messages mean
- Failed to load module script, or a 404 on a file under /assets/: the HTML points at a JavaScript file that is not there. Think base path or stale cache.
- Uncaught TypeError: Cannot read properties of undefined: your code ran and crashed. Click the file link beside the error to see which line.
- supabaseUrl is required, or an API client complaining about a missing key: an environment variable is undefined in the build.
- Refused to load the script because it violates the following Content Security Policy directive: a security header is blocking your own code or a third-party script.
- Failed to fetch dynamically imported module: a lazy-loaded chunk is missing, usually after a new deploy.
If the production error is minified and unreadable, build locally with npm run build, then run npm run preview. That serves the production build on your machine, and the same error usually appears there with a clearer path to the source.
> Take a screenshot of the first red error before you change anything. Later errors are often side effects of the first one, and the first one is the real cause.
## Is it a missing environment variable?
Very often, yes: Vite only exposes variables that start with VITE_ to browser code, and it writes their values into the bundle at build time, so a variable missing at build time is undefined forever in that deploy.
The Vite docs are specific about both points. Variables prefixed with VITE_ are exposed in client-side source code after bundling, while something like DB_PASSWORD is not. And import.meta.env values are statically replaced at build time. In practice that gives you three ways to end up with a blank page:
- The variable is not set on the host at all. Lovable and Bolt set it in their own environment, so the preview works, but Vercel or Netlify never received it.
- The variable is set but without the VITE_ prefix, so Vite deliberately leaves it out of the bundle.
- The variable was added after the last build. Because values are baked in, you must trigger a new build after adding or changing it.
The crash happens because the first file that runs usually creates a client, such as a Supabase or Firebase client, with that value. An undefined URL throws immediately, and nothing after it runs.
I go much deeper on host settings, preview versus production scopes and server-side variables in "Environment variables undefined on Vercel? Every cause and fix". For the blank page specifically, the quick check is to search the console error for the name of a client library and then look at the variable it needs.
## Is the base path wrong?
If the console shows 404 errors for files in the assets folder, the HTML is pointing at the wrong place, which usually means the Vite base option does not match where the app is served.
By default Vite assumes the app lives at the root of the domain and writes asset paths starting with a slash. That breaks when the app is deployed under a sub-path, such as GitHub Pages serving it at a repository name, or a site mounted under /app. The Vite build guide explains the fix: set the base option in vite.config to that sub-path, and every asset path is rewritten to match. In code that builds URLs at runtime, use import.meta.env.BASE_URL rather than a hard-coded slash.
The opposite mistake also happens. An AI tool sets base to a relative value like ./ to make a preview work, and then the app loads fine on the home page but breaks on nested routes, because the browser resolves the relative asset path against the current URL.
Do not confuse this with the 404 you get when refreshing a deep link, where the host itself returns a not-found page instead of index.html. That is a routing rewrite problem, covered in "Why your React app shows 404 on refresh on Vercel, and how to fix it". A blank white page with 404s for script files is a different issue.
## Is an uncaught runtime error crashing the app?
If the console shows a TypeError or ReferenceError from your own code, a bug is crashing the app during the first render, and without an error boundary React unmounts everything and leaves the screen white.
Production differs from the preview in ways that expose bugs: real data instead of seed data, a logged-out visitor instead of your logged-in session, an empty table instead of sample rows. Common culprits in AI-generated code:
- Reading a property of something that has not loaded yet, such as user.profile.name before the user fetch finishes.
- Calling map on a value that is null when the API returns nothing.
- Parsing localStorage data saved by an older version of the app.
- A route component that assumes a URL parameter exists.
Fix the specific line, then add a top-level error boundary. React does not ship one by default, but a small component (or the react-error-boundary package) catches render errors and shows a friendly message with a reload button. That turns the next unknown bug into a visible message instead of white, which also makes users more likely to tell you about it.
## Could a case-sensitive import or a security header be the problem?
Yes: imports that differ only in capital letters work on Mac and Windows but fail on Linux build servers, and a strict Content Security Policy can block your own scripts.
### Case-sensitive file names
If a file is named Header.tsx and an import says ./header, a Mac or Windows laptop usually finds it anyway. Most build servers run Linux, where those are different files. Usually this fails the build loudly, which I cover in "Vite build works locally but fails on Vercel: the causes and fixes". It becomes a blank screen when the bad import is inside a lazy-loaded route: the main bundle builds, and the chunk fails only when that route is visited. Rename the file through git so the change is recorded, rather than only in your editor.
### Content Security Policy
If someone added security headers in vercel.json, netlify.toml or a _headers file, a strict script-src or connect-src rule can block your own bundle, inline scripts or your API domain. The console message names the blocked URL and the directive. Add the missing source to that directive rather than removing the policy.
## Why do only some users see a blank page after a new deploy?
Because their browser cached the old index.html, which points at JavaScript chunks with old hashed file names that your new deploy deleted.
Vite gives every built file a hashed name so browsers can cache them forever. That only works if index.html itself is never cached for long. When a host or CDN caches the HTML, returning visitors load the old HTML, which requests old chunk names. If the host no longer serves those files, the request fails and the app goes white, while new visitors are fine. This one is maddening because it never reproduces on your machine.
The Vite docs describe both halves of the fix:
- Serve index.html with a Cache-Control header of no-cache so the browser always checks for a fresh copy. Most static hosts do this by default, but custom headers or a CDN in front can override it.
- Listen for the vite:preloadError event, which Vite fires when a dynamic import fails, and reload the page once so the user picks up the new HTML.
## A worked example
As an illustration, picture a booking app built in Lovable, connected to Supabase, then exported to GitHub and deployed on Vercel. The preview works. The live URL is white.
The console shows one red line: supabaseUrl is required. The project's Supabase client reads import.meta.env.VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY. On Vercel, the owner added SUPABASE_URL and SUPABASE_ANON_KEY, without the prefix, because that is how they appeared in the Supabase dashboard.
The fix:
- Rename both variables on Vercel to the VITE_ names the code expects, for the production environment.
- Trigger a new deploy, since the old build has undefined baked in.
- Add an error boundary so any future startup crash shows a message instead of white.
- Check the Network tab once more to confirm no 404s on assets.
Twenty minutes of work once the console is open. Three days of frustration before it.
## The bottom line
A blank white screen after deploy means your JavaScript failed to load or crashed before React rendered. Open the console on the live site and read the first red error: missing VITE_ variables and rebuilds, a wrong base path, an uncaught runtime error, a case-sensitive import, a blocking security header, or stale cached HTML account for nearly every case. Add an error boundary so the next failure is visible. If you would rather have someone else read the console, my Quick Fix from $60 covers one cause like this, and the "fix your Lovable app" page explains how I take on AI-built apps.`,
  },
  {
    slug: 'replit-vs-cursor',
    title: 'Replit vs Cursor (now Grok Build): which one should you use to build your app?',
    description: 'Replit vs Cursor compared at the time of writing: Replit Agent in the browser vs an AI code editor now called Grok Build, with current prices and a pick for each reader.',
    date: d,
    keywords: ['Replit vs Cursor', 'Replit Agent vs Cursor', 'Cursor Grok Build', 'Replit pricing vs Cursor pricing', 'best AI coding tool for founders'],
    service: 'fix-ai-built-app',
    shortAnswer: 'Replit is a browser workspace where Replit Agent builds, runs, hosts and stores data for your app, which suits non-developers who want everything in one place. Cursor, renamed Grok Build in late 2026, is a desktop code editor with AI agents that suits people who can read code and want full control over a project they host elsewhere.',
    takeaways: [
      'Replit bundles building, a database and hosting in one browser tab, while Cursor is an editor that works on code you host yourself.',
      'At the time of writing, Replit Core costs $20 a month and Pro costs $100 a month, each including that amount toward AI usage.',
      'Cursor was renamed Grok Build after its acquisition, and its paid plans now sit inside the X Subscription from $8 to $200 a month.',
      'Non-developer founders usually get further with Replit, and developers usually get more control and less lock-in with Cursor.',
      'Neither tool checks that your auth, data rules and payments are correct, so plan a review before real users arrive.',
    ],
    faqs: [
      { q: 'Is Cursor still called Cursor?', a: 'Its desktop app was renamed Grok Build at the end of November 2026 after SpaceX completed its acquisition of Cursor maker Anysphere, though the core editor experience is described as unchanged.' },
      { q: 'Can I move a Replit app into Cursor later?', a: 'Yes, you can download or push the Replit project to GitHub and open it in Cursor, but you will need to move the database, secrets and hosting yourself.' },
      { q: 'Which is cheaper, Replit or Cursor?', a: 'At the time of writing, Replit Core is $20 a month and Cursor plans run from a free tier to $200 a month, but Replit also covers hosting while Cursor needs a separate host.' },
      { q: 'Do I need to know how to code to use Cursor?', a: 'You can prompt it without coding, but you need to review diffs, run commands and deploy the app yourself, which is hard without some development experience.' },
      { q: 'Can Thomas Osayi finish an app I started in Replit or Cursor?', a: 'Yes, if the core features already work, the Finish and Launch package from $600 over about 10 days covers fixes, a security pass and deployment.' },
    ],
    sources: [
      { title: 'Replit pricing', publisher: 'Replit', url: 'https://replit.com/pricing' },
      { title: 'Pricing (Grok Build, formerly Cursor)', publisher: 'SpaceXAI', url: 'https://docs.grok.com/build/agents-window/help/account-and-billing/pricing' },
      { title: 'Introducing The X Subscription', publisher: 'SpaceXAI', url: 'https://grok.com/news/x-subscription' },
      { title: 'SpaceX folds Cursor into Grok Build after $60B deal', publisher: 'Dealroom', url: 'https://dealroom.co/news/177300-spacex-folds-cursor-into-grok-build-after-60b-deal/' },
    ],
    body: `Replit vs Cursor is really a question about who you are, not which AI is smarter. Replit is a place: you open a browser tab, describe your app to Replit Agent, and it builds, runs, stores data and hosts it without you installing anything. Cursor is a tool: a desktop code editor with AI agents built in, which works on code that lives on your computer and gets hosted wherever you choose.
There is also a news item you need before comparing them. At the time of writing, Cursor no longer goes by that name. After SpaceX completed its acquisition of Cursor maker Anysphere in August 2026, the desktop app was renamed Grok Build at the end of November, and its plans moved into a new X Subscription. The editor itself is reported as unchanged, and most people still search for it as Cursor, so I use both names below.
I have already written "Lovable vs Cursor: which one should you build your app in?", "Bolt vs Replit: pricing, credits, hosting and which one fits your app" and "Cursor vs Claude Code vs Windsurf for finishing an AI-built app". This post sticks to the head-to-head between Replit and Cursor and does not repeat those.
## What is the main difference between Replit and Cursor?
Replit is an all-in-one browser platform that writes, runs and hosts your app; Cursor is a desktop editor that helps you write code you run and host yourself.
That one sentence drives almost every trade-off:
- With Replit, the database, secrets, preview and deployment are part of the same workspace. You never touch a terminal unless you want to.
- With Cursor, you bring the rest: a framework, a database provider such as Supabase or Firebase, a host such as Vercel, and GitHub for version control.
- Replit decides a lot for you. Cursor decides almost nothing for you.
- Replit is built for building from a prompt. Cursor is built for working inside an existing codebase, including one an AI started somewhere else.
Neither is better in general. A founder with no coding background and a developer with ten years of experience will reach opposite conclusions, and both will be right.
## How do they compare at a glance?
Here are the two main options, plus the third path many people end up taking.
### Replit Agent
Best for: non-developer founders and small teams who want to go from idea to a hosted, working app without setting up any tools.
Cost range: at the time of writing, Replit's pricing page lists Core at $20 a month (or $18 a month billed annually) and Pro at $100 a month (or $90 billed annually), with Enterprise priced on request. Core includes $20 toward the more powerful models, and Pro includes $100 in credits, premium support, up to 15 collaborators and database rollback up to 28 days. The pricing page also refers to effort-based, pay-as-you-go pricing for usage beyond what a plan includes, so heavy months can cost more.
Pros:
- Nothing to install, and the app is live at a URL from day one.
- Database, secrets and deployment are built into the same screen.
- Agent can run the app, see errors and try again without you copying logs around.
Cons:
- Spending is harder to predict once you go past the usage a plan includes.
- You are tied to Replit's hosting and database until you deliberately move off.
- When Agent gets stuck in a loop, a non-developer has few tools to get it unstuck.
### Cursor (Grok Build)
Best for: developers, technical founders and anyone who can read code and wants to steer every change.
Cost range: at the time of writing, the Grok Build pricing page lists Free, Plus at $8 a month (first-party Grok models at fixed settings only), Premium at $30, Super at $100 and Ultra at $200. Third-party models such as Claude and GPT start at Premium and are billed at API list price from prepaid credit. Team seats are $30, $100 or $200 per seat per month. Existing Cursor subscribers can keep their legacy plan and price for now, according to the X Subscription announcement.
Pros:
- Works on any codebase, including apps started in Replit, Lovable or Bolt.
- You see every diff before it lands, and can undo with git.
- No lock-in: your code, database and host are yours.
Cons:
- You set up and pay for hosting, a database and deployment separately.
- Plans moved into the new X Subscription in October 2026, so check the current page before you budget.
- Much less useful if you cannot judge whether a diff is correct.
### Hiring a developer to finish
Best for: founders whose app mostly works in either tool but who are stuck on the last stretch: auth, payments, data rules, deployment.
Cost range: my own packages run from a Quick Fix at $60 for one bug to Finish and Launch from $600 over about 10 days for apps whose core features already work.
Pros: someone checks the parts AI tools rarely get right. Cons: it costs more than a subscription and you still need a tool for future changes.
## Which is better for a non-developer founder?
Replit, in most cases, because it removes the setup that stops non-developers before they write a single feature.
If you have never used a terminal, Cursor asks you to learn a lot at once: installing Node, running a dev server, connecting a database, pushing to GitHub, configuring a host. Each step is small, but together they are where most non-technical projects stall. Replit hides all of that. You describe the app, Agent builds it, and you can share a working link the same afternoon.
The trade-off arrives later. When your Replit app needs something Agent keeps getting wrong, such as a payment webhook or role-based access, you are working inside a platform you cannot fully see. That is usually the moment to either bring in help or move the code somewhere more flexible, which I describe in "How to move a Replit app to Vercel: code, env vars, database and build settings".
My honest advice for this reader: start in Replit, keep a written list of every feature and every secret, connect GitHub early, and set a monthly spending cap before you start a big Agent session.
## Which is better for a developer?
Cursor, because it fits into the tools you already use and never takes control of your hosting, database or repository.
A developer gets the most from AI when it speeds up work they could do themselves. Cursor does exactly that: it reads your repository, proposes changes as diffs, runs commands in your terminal, and leaves every decision to you. You choose Next.js or Vite, Postgres or Firestore, Vercel or a VPS, and the AI follows.
Replit can still be useful to a developer for quick prototypes, demos or teaching, where having a live URL in minutes matters more than architecture. But for a product you will maintain for years, most developers prefer to own the setup.
> If you are a developer evaluating Cursor right now, check whether the plan you need includes the model you want. At the time of writing, third-party models start at the Premium tier and are billed from prepaid credit, which changes the real monthly cost.
## Which is better for a team?
For a team of developers, Cursor usually wins on control and review; for a mixed team with non-technical people building, Replit is easier to share.
Team considerations that matter more than the AI itself:
- Version control: Cursor teams work through GitHub branches and pull requests by default. Replit supports Git, but many Replit teams edit the same workspace, which makes review harder.
- Access: Replit Pro allows up to 15 collaborators at the time of writing. Grok Build team seats are priced per person at $30, $100 or $200.
- Billing: both tools mix a subscription with usage charges. Agree on who can start long agent runs, and set caps.
- Security: with Replit, secrets live in Replit. With Cursor, they live with whatever host and secret store you choose. Either way, make sure nobody pastes keys into prompts or commits them to the repository.
## What does each one cost in a realistic month?
For a typical small app, expect roughly $20 to $100 a month on Replit including hosting, or $30 to $100 a month on Cursor plus separate hosting and database costs.
These ranges come from the plan prices above, at the time of writing, and assume you stay on a single paid plan:
- Replit: Core at $20 covers a small app with light Agent use. A busy build month can push you to Pro at $100 or into usage charges beyond your included credits. Hosting and the database live in the same Replit account, so check how your deployment is billed on the pricing page.
- Cursor: Premium at $30 is the first tier with third-party models, plus whatever those models cost from prepaid credit. Add hosting (often free at low traffic on Vercel or Netlify) and a database (often free at small scale on Supabase or Firebase).
The hidden cost in both cases is time spent fixing things the AI built quickly but not correctly. That does not show on any pricing page.
## What do both tools get wrong?
Both write code that looks finished long before it is safe: open database rules, missing server-side checks, unverified payment webhooks and secrets in client code.
This is the part of the comparison that does not depend on which tool you choose. In apps I review, the same issues show up regardless of the builder:
- Authorization done only in the interface, so any logged-in user can read other users' data through the API.
- Payment success handled in the browser instead of a verified webhook.
- Environment variables that work in the editor or preview but are missing in production.
- No error handling, so a single failure produces a blank page.
Cursor makes it easier for a developer to find and fix these. Replit makes it easier to get to the point where they matter. Neither one checks them for you.
## The bottom line
Replit vs Cursor comes down to who is building. If you cannot code and want a working, hosted app quickly, start with Replit Agent and plan your exit to GitHub early. If you can read code and want control, use Cursor, now called Grok Build, and pick your own host and database. Teams of developers should lean toward Cursor for review and ownership. Whatever you choose, confirm current prices on each pricing page, because both changed during 2026, and get auth, data rules and payments reviewed before real users arrive. If your app already works and needs that last push, that is what my Finish and Launch package from $600 is for.`,
  },
];
