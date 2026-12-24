// Generated articles, batch 53 (Dec 24 2026). Prices come only from the packages in seo.ts.
// Third-party prices, versions and error messages verified on Dec 24 2026 against the pages listed in each post's sources.
import type { Post } from '../seo';

const d = '2026-12-24';

export const postsGen53: Post[] = [
  {
    slug: 'cursor-vs-github-copilot',
    title: 'Cursor vs GitHub Copilot (plus Claude Code): cost, workflow and which to pick',
    description: 'Cursor vs GitHub Copilot at the time of writing: Cursor is now Grok Build, Copilot bills in AI credits, and Claude Code is a third path. Prices, pros, cons and a pick.',
    date: d,
    keywords: ['Cursor vs GitHub Copilot', 'Grok Build vs GitHub Copilot', 'GitHub Copilot pricing', 'Cursor pricing', 'Copilot vs Cursor for founders'],
    service: 'fix-ai-built-app',
    shortAnswer: 'Pick GitHub Copilot if you already work in VS Code or JetBrains and on GitHub and want the cheapest solid assistant, starting at $10 a month for Copilot Pro at the time of writing. Pick Cursor, now renamed Grok Build, if you want an editor built around agents and are willing to pay $30 a month or more for third-party models. Claude Code is the better third option for large, multi-file fixes driven from the terminal.',
    takeaways: [
      'Cursor was renamed Grok Build on November 30, 2026 after SpaceX acquired it, and the company says the core editor experience is unchanged.',
      'At the time of writing, GitHub Copilot Pro costs $10 a month with 1,500 monthly GitHub AI Credits, Pro+ costs $39 and Max costs $100.',
      'At the time of writing, Grok Build plans run from free to $200 a month, and third-party models such as Claude and GPT start on the $30 Premium tier, billed at API rates from prepaid credit.',
      'Claude Code is included in every paid Claude plan at the time of writing, from Pro at $20 a month billed monthly.',
      'For a founder fixing an AI-built app, the tool matters less than reading each diff, testing on a branch and never letting an agent touch auth or payments unreviewed.',
    ],
    faqs: [
      { q: 'Is GitHub Copilot cheaper than Cursor?', a: 'Usually yes: at the time of writing Copilot Pro is $10 a month, while the Grok Build (formerly Cursor) tier that includes third-party models starts at $30 a month plus API-rate usage.' },
      { q: 'Is Cursor still called Cursor?', a: 'The desktop app was renamed Grok Build on November 30, 2026 after SpaceX completed its acquisition, though most people still search for it as Cursor.' },
      { q: 'Can I use GitHub Copilot inside Cursor?', a: 'Cursor began as a fork of VS Code, so many VS Code extensions install in it, but paying for both tools rarely makes sense because their AI features overlap.' },
      { q: 'Is Claude Code better than Copilot for fixing bugs?', a: 'For bugs that span many files, Claude Code tends to be stronger because it reads and edits across the whole repository from the terminal, while Copilot is better at quick in-editor help and pull request work on GitHub.' },
      { q: 'Can Thomas Osayi fix an app I built with Cursor or Copilot?', a: 'Yes, a single bug fits the Quick Fix from $60 (2 days), and an app whose core features already work but needs finishing fits Finish and Launch from $600 (10 days).' },
    ],
    sources: [
      { title: 'Plans for GitHub Copilot', publisher: 'GitHub Docs', url: 'https://docs.github.com/en/copilot/get-started/plans' },
      { title: 'Claude pricing', publisher: 'Anthropic', url: 'https://claude.com/pricing' },
      { title: 'Cursor rebrands as Grok Build following SpaceX acquisition', publisher: 'Tech Startups', url: 'https://techstartups.com/2026/11/30/cursor-rebrands-as-grok-build-following-spacex-acquisition-unveils-3-10x-faster-ai-coding-platform-to-challenge-claude-code-and-codex/' },
      { title: 'Cursor folds into the X Subscription', publisher: 'The New Stack', url: 'https://thenewstack.io/x-subscription-cursor-pricing/' },
    ],
    body: `Cursor vs GitHub Copilot used to be a simple comparison. One was a full AI code editor, the other was an assistant that sat inside the editor you already had. During 2026 both changed. Cursor was renamed Grok Build at the end of November after SpaceX completed its acquisition, and GitHub Copilot now measures usage in GitHub AI Credits across several individual tiers. Most of the comparisons you will find in search results describe plans that no longer exist.

This post compares the two head to head, with Claude Code as a third option because it is what many people end up using next to them. If you want the wider field for finishing an AI-built app, including Windsurf, I covered that in "Cursor vs Claude Code vs Windsurf for finishing an AI-built app". Here the question is narrower: Cursor or Copilot, which one should you pay for, and who should pick which.

## What is the actual difference between Cursor and GitHub Copilot?

Cursor is a standalone editor built around AI agents, while GitHub Copilot is an AI layer that plugs into the editor and the GitHub workflow you already use.

Cursor started as a fork of VS Code with AI wired into every part of it: inline edits, a chat that can read your whole project, and an agent mode that plans a change, edits several files and runs commands. You switch editors to use it. Your extensions and settings mostly come with you, but your daily tool is now Cursor.

Copilot works the other way around. You keep VS Code, a JetBrains IDE or another supported editor, and Copilot adds completions, chat and agent features inside it. Its biggest advantage is that it also lives on github.com: it can review pull requests, and its coding agent can take an issue and open a pull request for you to review. If your team already runs on GitHub, that integration is the reason to choose it.

In practice the gap has narrowed. The real differences now are where you work, how each one charges you, and how much control you want over model choice.

## What happened to Cursor, and is it still called Cursor?

Cursor is now called Grok Build, but the editor you used before is still there and works the same way.

According to the rebrand coverage from November 30, 2026, the Cursor desktop app became the Grok Build desktop application about four months after SpaceX closed its acquisition. The company says the core experience is unchanged, including the IDE and existing agent sessions, and that existing command-line and API automations keep working. The rebuilt Agents Window moved off VS Code internals and entered open beta, and a terminal companion called the Grok Build TUI was added.

Two things matter for you as a user. First, the name "Grok Build" does not mean Grok only: third-party models such as Claude and GPT are still available. Second, the integrations changed handles: from December 7, Slack, GitHub, Linear and Jira mentions switch from @Cursor to @Build, so any team workflow that tags the bot needs updating.

The pricing also moved into a new bundle called the X Subscription, covered below. Existing Cursor subscribers can keep their old plan for now and will be migrated later with advance notice. My page "fix your Cursor app" covers the same tool under its old name.

## How do Cursor, Copilot and Claude Code compare option by option?

Each one suits a different kind of person, so here is the honest breakdown with prices at the time of writing.

### Cursor (Grok Build)

- Best for: developers and technical founders who want an AI-first editor and like steering an agent through a change while watching it happen.
- Cost range: at the time of writing, Free, Plus at $8 a month, Premium at $30, Super at $100 and Ultra at $200. Third-party models like Claude and GPT start on Premium and are billed at API rates from prepaid credit, from the first request. Team seats start at $30 per user per month. Legacy Cursor plans (Pro at $20, Pro+ at $60, Ultra at $200) can be kept for now.
- Pros: strong multi-file agent, fast inline edits, project-wide context, choice of models, and the familiar VS Code layout.
- Cons: the cheapest paid tier is limited to its own Grok models, so using Claude or GPT costs more and the bill depends on usage. Plans and names have changed twice this year, which makes budgeting harder.

### GitHub Copilot

- Best for: working developers who already live in VS Code or JetBrains and on GitHub, and teams who want one admin console and predictable seats.
- Cost range: at the time of writing, Copilot Free (with 2,000 inline completions a month and a small credit allowance), Pro at $10 a month with 1,500 monthly AI credits, Pro+ at $39 with 7,000, and Max at $100 with 20,000. Business is $19 per seat and Enterprise $39 per seat, with pooled credits, and organization usage beyond the pool is charged at $0.01 per AI credit.
- Pros: cheapest serious entry point, no editor switch, pull request review and an issue-to-PR coding agent inside GitHub.
- Cons: the agent experience inside the editor is less central than in Cursor, and credit-based billing means heavy use of premium models can still run past the included amount.

### Claude Code

- Best for: anyone fixing an app across many files, people comfortable in a terminal, and founders who want one tool that reads the whole repository and explains what it is doing.
- Cost range: at the time of writing, included in every paid Claude plan: Pro at $20 billed monthly ($17 a month billed annually), Max at $100 and Ultra at $200. The free plan does not include it.
- Pros: very good at large refactors and multi-step debugging, works with any editor, and the same subscription covers the Claude chat app.
- Cons: terminal-first, which is a learning curve for non-developers, and usage limits on Pro arrive quickly during long sessions.

## How do the prices compare for a real month of work?

For light use Copilot is cheapest, and for heavy agent use the three end up closer than the sticker prices suggest.

Here is an illustration, not a real client. Maya runs a booking app for dog groomers that she generated in Lovable and exported to GitHub as a Next.js project. She wants to fix a broken reschedule flow, add a cancellation email and clean up some types before launch. She works on it about ten hours a week.

- On GitHub Copilot Pro she pays $10 a month at the time of writing. Completions and basic chat cover most of her needs, and her 1,500 credits go toward agent runs on stronger models. If she leans hard on the agent, she may need Pro+ at $39.
- On Grok Build Plus at $8 she only gets the first-party Grok models at fixed settings. To use Claude inside the editor she needs Premium at $30 plus API-rate charges for those requests, so her real cost depends on how much she asks of it.
- On Claude Pro at $20 she gets Claude Code in the terminal. For a fix that spans the reschedule page, a server action and the email template, that is often the most effective of the three, but long sessions can hit the usage limit and push her toward Max at $100.

The lesson is that the monthly fee is only part of the cost. What actually burns money is an agent going in circles on a bug it does not understand, which is the same pattern I described in "Lovable credits running out?".

> Start on the cheapest plan that includes the model you want, track usage for two weeks, and only upgrade when you hit a limit you can name.

## Which one writes better code for an existing app?

None of them is reliably better on every task; the model you choose and the context you give matter more than the editor.

All three can use top models from more than one company, so "Cursor code" and "Copilot code" are not really different things anymore. What differs is how well each tool gathers context. Cursor indexes your project and pulls related files into a request. Copilot uses your open files, the repository and, on GitHub, the issue and pull request history. Claude Code reads files on demand as it explores, which is slower to start but good at following a bug through several layers.

For an existing app, the deciding factors are boring ones. Does the tool see your types, your database schema and your environment variable names? Does it run your tests and your type check after a change? Can you review every edit as a diff before it lands? A tool that shows clear diffs and runs npm run build or your test command after each step will produce better results than a smarter model editing blind.

My rule for any of them: keep a short project notes file in the repo (stack, folder layout, how to run tests, what not to touch), point the tool at it in every session, and work on a branch so a bad run is one git command away from gone.

## What goes wrong when founders use these tools to fix an AI-built app?

The same few mistakes show up regardless of the tool, and most come from trusting the agent with areas it cannot verify.

- Letting an agent rewrite auth or payments. A one-line prompt like "fix login" can change session handling across the app. Auth, Stripe webhooks and database security rules deserve a human review every time.
- Accepting large diffs unread. If a change touches thirty files to fix one button, stop and ask why.
- Fixing symptoms in a loop. When the same error comes back three times, the agent is guessing. Read the actual error and stack trace yourself, or paste them in full.
- Mixing tools mid-change. Running Copilot, then Cursor, then Claude Code on the same half-finished fix creates conflicting edits. Finish or revert one change before switching.
- Skipping the production check. Code that works in the dev server can still fail during next build or on Vercel. Posts like "Type error during next build" and "Environment variables undefined on Vercel" cover the usual follow-up failures.

## Which should you pick?

Pick by who you are and where you already work, not by which tool is trending this month.

- A non-technical founder fixing an AI-built app: Claude Code on Claude Pro, or Copilot Pro if you prefer clicking inside VS Code. Either way, keep changes small and get auth and payments reviewed.
- A working developer on a GitHub team: GitHub Copilot. The price is low, there is no editor switch, and pull request review and the coding agent fit the way your team already ships.
- A developer who wants the most agent-driven editor: Cursor (Grok Build) on Premium, accepting that third-party model usage is billed on top.
- Someone doing big refactors or migrations: Claude Code, alongside whichever editor you like.
- A small team watching costs: Copilot Business at $19 per seat is the most predictable line item at the time of writing.

If you are torn, run the same real task through two of them on separate branches and compare the diffs.

## When should you stop prompting and hire someone?

Stop when the same bug survives several honest attempts, or when the fix touches auth, payments or data you cannot afford to lose.

AI editors are good at changes you can describe clearly and verify quickly. They are weak at problems where the cause is outside the code they can see: a misconfigured environment variable on the host, a database policy, a webhook secret, a caching layer. Those are exactly the bugs that eat credits.

If you reach that point, I can help. A single broken flow fits my Quick Fix from $60 (2 days, one bug). Up to three fixes plus one small feature fits Fix Plus Features from $200 (5 days). If the core features already work and you need everything finished and launched, Finish and Launch starts at $600 (10 days). I work in your repository, so it does not matter which tool wrote the code.

## The bottom line

Cursor vs GitHub Copilot is now a choice between an agent-first editor that has been renamed Grok Build and an assistant that plugs into the editor and GitHub workflow you already use. At the time of writing Copilot is the cheapest serious option at $10 a month, Grok Build costs $30 or more once you want Claude or GPT models, and Claude Code from $20 is the strongest third path for multi-file fixes. Pick the one that fits where you work, start on the lowest plan that includes the model you need, read every diff, and bring in help before an agent loop costs more than the fix.`,
  },
  {
    slug: 'nextjs-params-should-be-awaited',
    title: 'params should be awaited in Next.js: what the error means and how to fix it in 15 and 16',
    description: 'Fix "params should be awaited before using its properties" in Next.js: why params, searchParams, cookies and headers are async, the codemod, and AI-generated code traps.',
    date: d,
    keywords: ['params should be awaited Next.js', 'params should be awaited before using its properties', 'Next.js 15 async params', 'next-async-request-api codemod', 'searchParams should be awaited'],
    service: 'fix-ai-built-app',
    shortAnswer: 'Since Next.js 15, params, searchParams, cookies(), headers() and draftMode() are Promises, so reading params.slug directly triggers "params should be awaited before using its properties". Make the component or handler async and write const { slug } = await params, or use React use() in a Client Component. In Next.js 16 synchronous access is fully removed, so the warning becomes broken code.',
    takeaways: [
      'Next.js 15 made params, searchParams, cookies, headers and draftMode asynchronous, with temporary synchronous access that logs a warning in development.',
      'Next.js 16 fully removes synchronous access, so code that only warned in version 15 breaks after the upgrade.',
      'The official codemod is npx @next/codemod@canary next-async-request-api . and it marks cases it cannot fix with an @next-codemod-error comment.',
      'In Server Components and Route Handlers you await the value; in Client Components you unwrap it with React use().',
      'AI tools often generate the old synchronous pattern because much of their training data predates Next.js 15.',
    ],
    faqs: [
      { q: 'Why does Next.js say params should be awaited?', a: 'Because since Next.js 15 the params prop is a Promise, and reading a property like params.slug without awaiting it uses a temporary compatibility path that logs this warning.' },
      { q: 'Is the params warning an error in Next.js 16?', a: 'Yes in practice: Next.js 16 removed synchronous access entirely, so params, searchParams, cookies and headers can only be used asynchronously.' },
      { q: 'How do I use params in a Client Component?', a: 'Pass the params Promise from the page and unwrap it with use() from React, or read the route values with the useParams hook instead.' },
      { q: 'Does the codemod fix everything?', a: 'No, the next-async-request-api codemod handles common patterns and leaves an @next-codemod-error comment where it cannot migrate the code, and Next.js errors until you resolve those spots.' },
      { q: 'Can Thomas Osayi fix params errors in my AI-built Next.js app?', a: 'Yes, a single failing route fits the Quick Fix from $60 (2 days), and a full Next.js 15 or 16 migration of an app with several broken pages fits Fix Plus Features from $200 (5 days).' },
    ],
    sources: [
      { title: 'Dynamic APIs are Asynchronous', publisher: 'Next.js', url: 'https://www.nextjs.org/docs/messages/sync-dynamic-apis' },
      { title: 'How to upgrade to version 15', publisher: 'Next.js', url: 'https://nextjs.org/docs/app/guides/upgrading/version-15' },
      { title: 'How to upgrade to version 16', publisher: 'Next.js', url: 'https://nextjs.org/docs/app/guides/upgrading/version-16' },
    ],
    body: `The message usually looks like this in your terminal: Error: Route "/blog/[slug]" used params.slug. params should be awaited before using its properties. In the real output the names are wrapped in code quotes and the line ends with a "Learn more" pointer to the Next.js page on sync dynamic APIs. The page often still renders, which makes it tempting to ignore. That is a mistake, because the same code stops working on Next.js 16.

I see this one constantly in apps generated by Lovable, Bolt, v0, Cursor and Claude, because the old synchronous pattern is all over the internet. This post explains what changed, the exact fix for each place params shows up, how to use the official codemod, and what to check after.

## What does "params should be awaited" actually mean?

It means the params value Next.js passes to your page, layout or route handler is a Promise, and your code is reading a property from it as if it were a plain object.

Before Next.js 15, a dynamic page received params as an object. For a route like app/blog/[slug]/page.tsx you could write const { slug } = params and move on. In Next.js 15, the team made request-time APIs asynchronous so the framework can start rendering before it knows everything about the request. That lets more of a page be prepared ahead of time and streamed.

To avoid breaking every app at once, version 15 kept a temporary compatibility layer: synchronous access still works, but it logs this warning in development. The warning names the route and the property you touched, so "/blog/[slug]" used params.slug tells you exactly which file and which line pattern to fix.

The same rule applies to more than params. Spreading the object ({...params}) or calling Object.keys(params) triggers the warning too, because enumerating the value counts as synchronous access.

## Which APIs became async in Next.js 15?

Five request-time APIs changed, and the warning can come from any of them.

According to the Next.js 15 upgrade guide, these are now asynchronous:

- cookies() from next/headers
- headers() from next/headers
- draftMode() from next/headers
- params in layout.js, page.js, route.js, default.js, opengraph-image, twitter-image, icon and apple-icon
- searchParams in page.js

So the sibling messages you may see are "searchParams should be awaited", or a warning that cookies() or headers() should be awaited. They all have the same cause and the same shape of fix. If you are already chasing a related build failure, "useSearchParams() should be wrapped in a suspense boundary" is a different error about the client hook, not the page prop, and has its own fix.

## How do I fix it in a page or layout?

Make the function async and await params (and searchParams) before reading anything from them.

For a Server Component page, the fix is two small changes. The type becomes a Promise, and the read gets an await:

- Before: export default function Page({ params }: { params: { slug: string } }) { const { slug } = params }
- After: export default async function Page({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params }

searchParams works the same way: type it as a Promise of a record of string, string array or undefined values, then const query = await searchParams.

generateMetadata needs the same treatment. It is easy to miss because it sits at the top of the file and AI tools often copy an older version of it. Make it async, await params inside it, and the warning for that route goes away.

Layouts follow the same rule. A layout at app/[locale]/layout.tsx that reads params.locale to set the html lang attribute is one of the most common sources of this warning in multi-language apps. If that is your setup, my post "How to add multiple languages to a Next.js app" walks through the async version.

> Await params once at the top of the function and pass plain values (slug, locale) down to child components, rather than passing the Promise around and awaiting it in five places.

## How do I fix it in a route handler?

In a route.ts file, params arrives on the second argument and must be awaited the same way.

A dynamic API route such as app/api/orders/[id]/route.ts receives the request first and a context object second. The old pattern was const id = context.params.id. Now you write const { id } = await context.params, with the type set to { params: Promise<{ id: string }> }.

Next.js also provides a typed helper here. Running npx next typegen (available since Next.js 15.5, and types are also generated during next dev and next build) creates globally available helpers: PageProps, LayoutProps and RouteContext. With them a handler can be typed as GET(request: NextRequest, ctx: RouteContext<'/api/orders/[id]'>) and then const { id } = await ctx.params, with the id property checked against your folder name. That stops a whole class of typos where an agent names the folder [orderId] but reads params.id.

cookies() and headers() inside handlers follow the same rule: const cookieStore = await cookies(), then cookieStore.get('token'). Many Supabase and auth helpers call cookies() for you, so if the warning points at a helper file, update that helper rather than every caller. The Supabase side of this is covered in "AuthSessionMissingError in Supabase".

## What about Client Components?

Client Components cannot be async, so you unwrap the Promise with React use() instead of await.

If a page is marked 'use client' and receives params, import use from react and write const { slug } = use(params). That suspends until the value is ready, which works inside Next.js without extra setup.

Often a cleaner fix is to keep the page as a Server Component, await params there, and pass the plain value into a client child. Another option is the useParams hook from next/navigation, which returns the current route values directly in a Client Component and has never been a Promise.

One mistake I see in AI-generated code is the agent "fixing" the warning by adding 'use client' to the page and then calling await at the top level. That fails differently: Client Components cannot be async functions. Use use() or move the await to a server parent.

## How do I run the codemod?

Run npx @next/codemod@canary next-async-request-api . from your project root, then review every change it makes.

This is the official codemod named in the Next.js docs. It rewrites the common patterns: adds async and await in pages, layouts, metadata functions and route handlers, and updates types. It cannot handle every case. When it finds something it cannot migrate safely, it leaves a comment starting with @next-codemod-error, and Next.js errors in dev and build until you fix that code or change the prefix to @next-codemod-ignore.

In some places the codemod inserts temporary casts such as UnsafeUnwrappedCookies to keep synchronous code compiling. The version 15 and 16 upgrade checklists both say to resolve those casts and the error comments instead of treating them as finished. Search the repo for UnsafeUnwrapped and @next-codemod-error after it runs.

Note that the general upgrade codemod (npx @next/codemod@canary upgrade latest) does not run this migration for you when moving to version 16. The version 16 guide says to run next-async-request-api separately if your app still has synchronous access left over from the version 15 compatibility period.

## Why do AI tools keep generating the old pattern?

Because most Next.js examples written before late 2024 use synchronous params, and AI models learned from that code.

When you ask Lovable, Bolt, v0, Cursor or Claude for "a dynamic product page", you often get const { id } = params with an object type. The page still works on Next.js 15 because of the compatibility layer, so the agent sees no error and moves on. Then the app is upgraded to 16, or a stricter build runs on Vercel, and every dynamic route breaks at once.

Here is an illustration. A made-up boutique, Juniper Thread, has an AI-built shop with app/products/[handle]/page.tsx, a matching generateMetadata, an opengraph-image for each product, and app/api/reviews/[id]/route.ts. After an upgrade to Next.js 16, the shop shows errors on every product page. The fix took four edits: await params in the page, in generateMetadata, in the image function (whose params became a Promise in version 16), and in the reviews handler. The hard part was finding all four, which is what the codemod and a search for "params." are for.

To stop it recurring, add a line to the notes file your AI tool reads: "Next.js 16: params, searchParams, cookies and headers are async; always await them." The version 16 guide also suggests pointing an AGENTS.md file at version-matched docs with npx @next/codemod@canary agents-md.

## What else changed in Next.js 16 that looks like this?

Version 16 extended the same async rule to image and sitemap functions, so check those files too.

- opengraph-image, twitter-image, icon and apple-icon: the default image function now receives params and id as Promises. generateImageMetadata still receives synchronous params.
- sitemap: when you use generateSitemaps, the sitemap function now receives id as a Promise, so await it and convert it to a number if you use it in a calculation.
- middleware.ts is now proxy.ts in version 16. That is not an async change, but it often lands in the same upgrade and causes its own confusion. See "Next.js middleware not running?".

After any of these fixes, run a full production build locally, not just the dev server. Type errors that the dev server tolerates show up in next build, as I explain in "Type error during next build".

## The bottom line

"params should be awaited before using its properties" means your code treats a Promise as a plain object. Since Next.js 15, params, searchParams, cookies(), headers() and draftMode() are async, and Next.js 16 removed the synchronous fallback, so the warning is really a deadline. Make the function async and await the value, use React use() in Client Components, run the next-async-request-api codemod, then clear every @next-codemod-error comment and UnsafeUnwrapped cast it leaves. If your AI-built app has a pile of broken routes after an upgrade, my Quick Fix from $60 covers one failing route and Fix Plus Features from $200 covers a wider cleanup.`,
  },
  {
    slug: 'supabase-auth-session-missing',
    title: 'AuthSessionMissingError in Supabase: fix "Auth session missing!" in Next.js',
    description: 'Fix AuthSessionMissingError ("Auth session missing!") with Supabase and @supabase/ssr in Next.js: cookies, proxy refresh, server and browser clients, getUser vs getSession.',
    date: d,
    keywords: ['AuthSessionMissingError Supabase', 'Auth session missing Supabase', 'supabase getUser returns null Next.js', '@supabase/ssr auth session missing', 'Supabase server client cookies'],
    service: 'fix-ai-built-app',
    shortAnswer: 'AuthSessionMissingError ("Auth session missing!") means the Supabase client you called had no session to read, usually because the session lives in browser storage or cookies that never reached your server code. Use @supabase/ssr with a browser client and a cookie-based server client, run the proxy (or middleware) that refreshes the session, and check auth with getClaims() or getUser() on the server.',
    takeaways: [
      'AuthSessionMissingError has the message "Auth session missing!" and a 400 status in supabase-js, and it is expected for a visitor who is not signed in.',
      'The most common cause in AI-built apps is a plain supabase-js client that stores the session in localStorage, which server code can never see.',
      'With @supabase/ssr you need a browser client, a server client with getAll and setAll cookie methods, and a proxy.ts (Next.js 16) or middleware.ts (Next.js 15 and earlier) that refreshes the session.',
      'Supabase docs say never to trust getSession() in server code; use getClaims() to protect pages and getUser() when you need the fresh user record.',
      'Treat AuthSessionMissingError as "not signed in" in your code instead of logging it as a crash.',
    ],
    faqs: [
      { q: 'What does Auth session missing mean in Supabase?', a: 'It means the Supabase client found no stored session when you called a method like getUser() or updateUser(), so as far as that client knows nobody is signed in.' },
      { q: 'Why does getUser work in the browser but fail on the server?', a: 'Usually because the browser client keeps the session in localStorage or in cookies the server client is not reading, so the server has no session to send to Supabase Auth.' },
      { q: 'Is AuthSessionMissingError a bug?', a: 'Not always: for a logged-out visitor it is the normal result, and you can detect it with isAuthSessionMissingError and treat it as signed out.' },
      { q: 'Should I use getSession or getUser in Next.js server code?', a: 'Use getClaims() or getUser() on the server, because getSession() reads the cookie without revalidating it and Supabase docs warn not to trust it in server code.' },
      { q: 'Can Thomas Osayi fix Supabase auth in my Lovable or Bolt app?', a: 'Yes, a single broken sign-in or session bug fits the Quick Fix from $60 (2 days), and a full move to cookie-based auth with protected routes fits Fix Plus Features from $200 (5 days).' },
    ],
    sources: [
      { title: 'Setting up Server-Side Auth for Next.js', publisher: 'Supabase Docs', url: 'https://supabase.com/docs/guides/auth/server-side/nextjs?router=app' },
      { title: 'auth-js errors.ts (AuthSessionMissingError)', publisher: 'Supabase, via jsDelivr', url: 'https://cdn.jsdelivr.net/npm/@supabase/auth-js@2.105.4/src/lib/errors.ts' },
      { title: 'Auth error codes', publisher: 'Supabase Docs', url: 'https://supabase.com/docs/guides/auth/debugging/error-codes' },
    ],
    body: `You sign in, the dashboard loads, and then a server action or API route logs AuthSessionMissingError: Auth session missing!. Or your server component calls getUser() and gets back a null user even though you are clearly logged in. This is one of the most common Supabase errors in Next.js apps, and it is especially common in apps generated by Lovable, Bolt or v0 and then moved to Next.js.

This post is about that specific error: why the session is missing, and how to wire @supabase/ssr so the browser and the server see the same session. If your problem is instead that sessions exist but expire too soon, read "Supabase JWT expired". If sign-in links send users to the wrong place, read "Supabase auth redirect URL not working?". Those are different failures with different fixes.

## What does AuthSessionMissingError mean?

It means the Supabase client you called looked for a stored session and found none.

In the supabase-js auth library, AuthSessionMissingError is a custom error with the message "Auth session missing!", the name AuthSessionMissingError and a 400 status. The library raises it when you call a method that needs the current user, such as getUser(), updateUser() or reauthenticate(), and that particular client instance has no access token in its storage. The client never even reaches Supabase; it fails locally.

That last point is the key to debugging. The error does not mean Supabase rejected your token. It means the code path you are in has no token at all. So the question is always: where does this client read its session from, and why is it empty there?

For a visitor who is genuinely not signed in, this is the correct result. The library exports a helper, isAuthSessionMissingError(error), so you can check for it and treat it as "signed out" instead of throwing a 500 or logging it as a crash. A lot of noisy error logs come from apps that call getUser() on every public page and treat the logged-out case as a failure.

## Why does the session exist in the browser but not on the server?

Because the browser and server are often using two different storage locations, and only one of them has the session.

The plain createClient from supabase-js stores the session in localStorage by default when it runs in a browser. That works for a single-page app. But localStorage never travels with a request, so a Server Component, Server Action or Route Handler cannot see it. When server code creates its own client and calls getUser(), its storage is empty and you get AuthSessionMissingError.

This is the classic pattern in AI-built apps. Lovable and Bolt projects start as Vite single-page apps with a lib/supabase.ts that calls createClient with the URL and key. When the app is moved to Next.js, or someone adds a server route, that file is reused on the server and the session is suddenly missing.

The fix is to switch to @supabase/ssr, which stores the session in cookies. Cookies are sent with every same-origin request, so the server can read the same session the browser has. The older auth-helpers packages did a similar job but are replaced by @supabase/ssr; if your project still imports from auth-helpers, migrate rather than mixing both.

## How should the Supabase clients be set up in Next.js?

You need three pieces: a browser client, a server client that reads and writes cookies, and a proxy that refreshes the session on each request.

The current Supabase guide for the App Router uses these files:

- lib/supabase/client.ts: a browser client made with createBrowserClient, used only in Client Components.
- lib/supabase/server.ts: a server client made with createServerClient, used in Server Components, Server Actions and Route Handlers. It is given a cookies object with getAll() to read request cookies and setAll() to write them.
- lib/supabase/proxy.ts: an updateSession helper that the root proxy file calls.
- proxy.ts (Next.js 16 and later) or middleware.ts (Next.js 15 and earlier) at the same level as your app folder.

Both clients use the same two environment variables in the current docs: NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY. If your browser and server read different project URLs (for example a stale value in .env.local versus Vercel), the cookie written by one is named for a different project ref than the one the other looks for, and the server sees no session. My post "Supabase publishable key vs anon key" covers the key rename.

> Create a new server client inside each request (inside the function), never as a module-level singleton, so it always reads the current request's cookies.

## What does the proxy (or middleware) have to do?

It refreshes the session on every matching request and copies the updated cookies onto both the request and the response.

Access tokens are short-lived. Server Components cannot write cookies, so if a token expires during a page render, the server client cannot save the refreshed token. The Supabase guide solves this with the proxy: it creates a server client, calls supabase.auth.getClaims() to refresh the token if needed, sets the refreshed cookies on the request so Server Components see them, and sets them on the response so the browser stores the new token.

Three details from the docs cause most of the bugs I fix:

- Do not run code between createServerClient and supabase.auth.getClaims(). The docs warn that doing so can make users randomly logged out and very hard to debug.
- Return the supabaseResponse object the helper built. If you create a different response (for a redirect, say), copy its cookies and cache headers onto it first, or the refreshed session is thrown away.
- Put the file in the right place. Next.js only runs proxy.ts or middleware.ts at the project root or inside src, next to app, and shows no error if it is elsewhere. If yours never runs, read "Next.js middleware not running?".

Also check the matcher. A matcher that excludes /api means API routes never get a refreshed session, so they fail exactly when tokens expire.

## Should I use getUser, getSession or getClaims on the server?

Use getClaims() to protect pages and data on the server, getUser() when you need the fresh user record, and never trust getSession() in server code.

The Supabase docs are direct about this. getSession() returns whatever session is in the cookie without revalidating it, so a forged or stale cookie would pass. getClaims() verifies the token signature on every call (locally with asymmetric signing keys, or by asking the Auth server with symmetric ones). getUser() makes a network call to Supabase Auth to fetch the up-to-date user.

How this relates to the error: getUser() and getClaims() both start by reading the stored session. If there is none, you get the missing-session result. So switching from getSession() to getUser() does not cause AuthSessionMissingError; it reveals that the server never had a session. getSession() just returned null quietly.

A good server pattern is: call getClaims(), and if there are no claims (or isAuthSessionMissingError is true), redirect to /login or return a 401. Do not log it as an error.

## Why does it fail only in Route Handlers or after sign-out?

Usually because cookies are not reaching that request, or the code calls a user method after the session was cleared.

- Server-to-server fetch: if a Server Component calls fetch('https://yourapp.com/api/me'), that request comes from your server, not the browser, and carries no cookies. Call the shared function directly instead of fetching your own API.
- Different domain: if your frontend runs on one domain and your API on another, the browser will not send the first domain's cookies. Keep auth and API on the same site, or pass the access token in an Authorization header.
- Client fetch with a token from localStorage: some generated code reads a token from localStorage and sends it, while the server client ignores headers and only reads cookies. Pick one approach.
- After signOut(): calling updateUser() or getUser() right after sign-out produces the error by design. Redirect first.
- Wrong client in the wrong place: importing lib/supabase/client.ts in server code gives you a client with no cookies.
- Cached responses: if a CDN caches a page or response that set session cookies, other visitors can get stale or missing sessions. In the current guide, setAll receives Cache-Control, Expires and Pragma headers alongside the cookies, and the proxy should apply them so session responses are not cached.

If none of these match, add a temporary log right before the failing call that prints which client file was imported and how many sb- cookies it can see. That single line usually shows where the session is lost.

## How do I debug it step by step?

Check where the session lives, then follow one request from the browser to the server client.

- Open DevTools, Application, Cookies. After sign-in you should see Supabase auth cookies (named after your project ref, starting with sb-). If they are only in Local Storage, the browser client is the plain supabase-js one.
- Open the Network tab, select the failing request and confirm the Cookie header includes those cookies.
- In the server code, log whether cookies().getAll() returns any sb- cookies. Remember that cookies() must be awaited in Next.js 15 and 16, as explained in "params should be awaited in Next.js".
- Confirm the proxy runs for that path by logging inside it once.
- Compare NEXT_PUBLIC_SUPABASE_URL in local and production environments.

Here is an illustration with a made-up studio, Northside Pilates. Its Bolt-generated booking app worked in the browser, but the new "cancel booking" Server Action always failed with Auth session missing!. The browser client was the plain createClient with localStorage. Switching to createBrowserClient, adding lib/supabase/server.ts with getAll and setAll, and adding proxy.ts fixed it. The users had to sign in once more, because their old sessions were in localStorage.

## The bottom line

AuthSessionMissingError ("Auth session missing!") means the client you called had no session to read, not that Supabase rejected you. In Next.js it almost always comes from a session stored in localStorage, cookies that never reach the server code, a proxy that is not running or not returning its cookies, or a call made after sign-out. Use @supabase/ssr with separate browser and server clients, refresh the session in proxy.ts or middleware.ts, protect server code with getClaims() or getUser(), and treat the missing-session case as signed out. If your AI-built app still loses sessions after that, my Quick Fix from $60 covers one auth bug, and Fix Plus Features from $200 covers a full move to cookie-based auth.`,
  },
  {
    slug: 'nextjs-route-handler-405-method-not-allowed',
    title: '405 Method Not Allowed in a Next.js route handler: every cause and the fix',
    description: 'Fix 405 Method Not Allowed in a Next.js route handler: missing method exports in route.ts, Pages Router API routes, trailing slash and redirects, static export and proxy.',
    date: d,
    keywords: ['405 Method Not Allowed Next.js route handler', 'Next.js 405 POST route.ts', 'Next.js API route method not allowed', 'route handler POST not working Next.js', 'Next.js static export POST 405'],
    service: 'fix-ai-built-app',
    shortAnswer: 'Next.js returns 405 Method Not Allowed when a route.ts file does not export a function named after the HTTP method you sent, such as POST. Check that the file exports async function POST with that exact uppercase name, that the request really arrives as POST (redirects can turn it into GET), and that the app is not a static export, which only supports GET handlers.',
    takeaways: [
      'Route handlers support GET, POST, PUT, PATCH, DELETE, HEAD and OPTIONS, and Next.js returns 405 for any method the route.ts file does not export.',
      'Handlers must be named exports with uppercase method names; a default export or a lowercase post function does not count.',
      'Next.js uses 307 and 308 redirects to keep the method, but a 301 or 302 from a host or domain redirect can turn a POST into a GET.',
      'With output: export, only GET route handlers work, prerendered at build time, so form posts must go to a server somewhere else.',
      'In the Pages Router, a 405 usually comes from your own req.method check inside pages/api, not from Next.js.',
    ],
    faqs: [
      { q: 'Why does my Next.js API route return 405?', a: 'Most often because the route.ts file does not export a function with the exact uppercase name of the method you sent, for example POST, so Next.js answers 405 Method Not Allowed.' },
      { q: 'Can a redirect cause a 405 in Next.js?', a: 'Yes, if a 301 or 302 redirect sits in front of your API, many browsers resend the request as GET, which hits a route that only exports POST and returns 405.' },
      { q: 'Do route handlers work with static export?', a: 'Only GET handlers do, and they are rendered to static files at build time, so POST, PUT and DELETE handlers cannot run in an output: export build.' },
      { q: 'Can I use a default export in route.ts?', a: 'No, route handlers are matched by named exports such as GET and POST, so a default export does not register a handler for any method.' },
      { q: 'Can Thomas Osayi fix a broken API route in my AI-built app?', a: 'Yes, one failing endpoint fits the Quick Fix from $60 (2 days), and several broken routes plus a small new feature fit Fix Plus Features from $200 (5 days).' },
    ],
    sources: [
      { title: 'Route Handlers', publisher: 'Next.js', url: 'https://nextjs.org/docs/app/getting-started/route-handlers' },
      { title: 'redirects (next.config.js)', publisher: 'Next.js', url: 'https://nextjs.org/docs/app/api-reference/config/next-config-js/redirects' },
      { title: 'How to create a static export of your Next.js application', publisher: 'Next.js', url: 'https://nextjs.org/docs/app/guides/static-exports' },
      { title: 'trailingSlash', publisher: 'Next.js', url: 'https://nextjs.org/docs/pages/api-reference/config/next-config-js/trailingSlash' },
    ],
    body: `A form submits, the browser console shows POST /api/contact 405 (Method Not Allowed), and nothing reaches your database or inbox. The route file is right there in the project, so it feels like Next.js is ignoring it. It is not. A 405 is a very specific answer: the server found something at that URL, but it does not accept the method you used.

That narrows the search a lot. This post walks through every cause I have found in real Next.js projects, roughly in order of how often each one shows up in AI-built apps, with the exact check for each. If your error is a CORS failure instead, that is a different problem covered in "How to fix a CORS error on a Next.js API route".

## What does 405 Method Not Allowed mean in a Next.js route handler?

It means Next.js matched your URL to a route.ts file, but that file has no handler for the HTTP method in the request.

In the App Router, a route handler lives in a route.js or route.ts file inside app, for example app/api/contact/route.ts. Instead of one function that handles everything, you export one function per HTTP method. The Next.js docs list the supported methods as GET, POST, PUT, PATCH, DELETE, HEAD and OPTIONS, and state that if an unsupported method is called, Next.js returns a 405 Method Not Allowed response.

So a file that exports only GET will answer GET requests and return 405 for POST. That is the whole mechanism. Every cause below is a variation on one of two things: the handler for your method is not exported in a way Next.js recognizes, or the request arriving at the server is not using the method you think it is.

That second category is the sneaky one. Your fetch call might say method: 'POST', but if something in between redirects the request, what finally reaches the route can be a GET.

## Is the method exported with the right name?

Check this first: the handler must be a named export whose name is the method in uppercase.

These all fail to register a POST handler:

- export default async function handler(req) { ... } in route.ts. Default exports are a Pages Router habit. In a route handler they do not map to any method.
- export async function post(request) { ... }. Lowercase names are not recognized.
- A function called POST that is defined but never exported.
- Exporting from a file named route.tsx inside a folder that also has page.tsx. The docs say a route file cannot sit at the same route segment as a page file, because each one takes over all HTTP verbs for that route.

The correct shape is export async function POST(request: Request) { const body = await request.json(); return Response.json({ ok: true }) }. If one function should handle several methods, define it once and export it under each name, for example export { handler as GET, handler as POST }, which is the pattern Auth.js uses.

> After editing route.ts, stop and restart the dev server once. A stale build sometimes keeps serving the old exports.

## Is the file in the right place?

The URL your frontend calls must match the folder path of the route file exactly.

A request to /api/contact is handled by app/api/contact/route.ts (or src/app/api/contact/route.ts if your project uses a src folder). Common mismatches:

- The file is at app/contact/route.ts while the form posts to /api/contact.
- There is both a pages/api/contact.ts and an app/api/contact/route.ts. The docs say you do not need API Routes and Route Handlers together; having both for the same path invites confusion about which one answered.
- A dynamic folder such as app/api/orders/[id]/route.ts is called without the id segment.

A mismatch usually gives a 404, not a 405, but a path that partially matches a page can return a 405 instead. If you get a 404 after deploying, "Vercel 404 NOT_FOUND after deploy" covers that side.

## Is it a Pages Router API route returning its own 405?

If your endpoint lives in pages/api, the 405 is almost certainly coming from your own code, not from Next.js.

In the Pages Router, a file like pages/api/contact.ts default-exports one handler(req, res) function that receives every method. Next.js does not filter methods for you. AI tools very often generate a guard like if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' }). That is good practice, but it means any GET (from a browser visit, a redirect or a prefetch) gets a 405 that looks like a framework error.

So open the handler and search for 405. If the guard is there, the real question becomes why the request is arriving as something other than POST, which brings us to redirects. Also check for a typo in the comparison, such as checking for 'post' in lowercase: req.method is uppercase.

## Could a redirect be turning your POST into a GET?

Yes, and this is the cause people most often miss, because the code itself is correct.

Next.js uses 307 and 308 redirects specifically to preserve the method. The redirects documentation explains why: with a traditional 301 or 302, many browsers changed the method to GET regardless of the original, so a POST to /v1/users could end up as GET /v2/users. A 307 or 308 keeps it a POST.

The trouble starts with redirects that Next.js does not control:

- A host or DNS-level redirect from the bare domain to www (or the reverse) that uses a 301. Your form posts to https://example.com/api/contact, gets a 301 to https://www.example.com/api/contact, and the browser follows with GET.
- An http to https redirect at a proxy in front of the app.
- A login redirect in your own code that uses a 302 when a session is missing, sending the request to a page.

Trailing slashes play into this. By default Next.js redirects /about/ to /about, and with trailingSlash: true it does the opposite. Those redirects are 308s inside Next.js, but they add a hop where another layer can interfere. The simplest fix is to call your API with a relative URL (/api/contact) that already matches your trailing slash setting.

To see the chain, run curl -i -X POST https://yourdomain.com/api/contact and read the status and location headers. If anything answers 301 or 302, that is your culprit. "Too many redirects in Next.js" covers redirect chains in more depth.

## Is the app built as a static export?

If next.config has output: 'export', POST handlers cannot work, because there is no Next.js server running at request time.

The static export docs are explicit. Route handlers render a static response during next build, only the GET verb is supported, and you must mark them with export const dynamic = 'force-static'. Route Handlers that rely on Request, cookies, redirects, rewrites, proxy and Server Actions are all listed as unsupported.

So a contact form in a statically exported site posts to a URL that is just a folder of files on a static host. Many static hosts answer a POST to a static path with 405, and that is exactly what you see.

The fixes, in order of effort:

- Remove output: 'export' and deploy to a host that runs Next.js, such as Vercel, so route handlers run on the server.
- Keep the static site and send the form to a separate endpoint: a serverless function, a form service, or a Supabase edge function.
- Move the logic into the client and call a third-party API directly, only if no secret keys are involved. "API key exposed in your frontend?" explains which keys are safe.

## Could proxy or middleware be intercepting the request?

Yes, if your proxy.ts or middleware.ts rewrites or redirects API requests, the request may land on a route that does not accept POST.

A typical AI-generated auth proxy has a matcher that catches every path except static files, and redirects anyone without a session to /login. When a signed-out user (or a webhook from Stripe) posts to /api/webhook, the proxy redirects it to a page. Depending on the status code used and how the client follows it, you get a 405, a 404 or an HTML login page where JSON was expected.

The fix is to exclude public API paths from the matcher, or return a JSON 401 for /api requests instead of redirecting. Webhooks in particular should never pass through a login redirect. If you are not sure whether your proxy file runs at all, "Next.js middleware not running?" covers file location and the Next.js 16 rename.

## How do I see which method actually reaches the route?

Log it on the server and watch the full request chain in the browser, instead of trusting what the frontend code says it sends.

- In the browser Network tab, click the failing request and read Request Method and Status. If you see a 301, 302, 307 or 308 row before it, the request was redirected; click that row and read its Location header.
- Temporarily add a GET export to the same route.ts that returns Response.json({ method: 'GET reached' }). If your POST now gets that JSON back, something converted it to GET on the way.
- Add console.log(request.method, request.url) at the top of the POST handler. If nothing prints in your server logs (or Vercel function logs), the request never reached this file.
- Test without the frontend: curl -i -X POST -H 'Content-Type: application/json' -d '{}' https://yourdomain.com/api/contact. If curl gets a 200 and the browser gets a 405, the difference is in the URL or redirect the browser uses.

Here is an illustration with a made-up print shop, Harbor Signs. Its quote form posted to /api/quote and got 405 in production only. Locally everything worked. The cause was a domain redirect from the bare domain to www set up as a 301 at the registrar, plus a form that used the full bare-domain URL. Switching the fetch to a relative /api/quote and setting the redirect at the host fixed it in minutes.

## The bottom line

A 405 Method Not Allowed in a Next.js route handler means the route was found but has no handler for the method that arrived. Check, in order: that route.ts has a named, uppercase export for the method (POST, not post or a default export), that the file path matches the URL and does not collide with a page, that a Pages Router guard is not rejecting the request, that no 301 or 302 redirect turns POST into GET, that the app is not a static export, and that proxy.ts is not redirecting API calls. If you have checked all of that and the endpoint still fails, my Quick Fix from $60 covers one broken route, and Fix Plus Features from $200 covers several plus a small feature.`,
  },
];
