// Generated articles, batch 56 (Dec 30 2026). Prices come only from the packages in seo.ts.
// Third-party prices, limits, versions and platform facts verified on Dec 30 2026 against the pages listed in each post's sources.
import type { Post } from '../seo';

const d = '2026-12-30';

export const postsGen56: Post[] = [
  {
    slug: 'supabase-email-rate-limit-exceeded',
    title: 'Supabase email rate limit exceeded: why it happens and how to fix it with custom SMTP',
    description: 'Supabase email rate limit exceeded means Auth hit its built-in sending cap. Here is how to set up custom SMTP, raise the limit and test sign-ups without hitting it.',
    date: d,
    keywords: ['supabase email rate limit exceeded', 'over_email_send_rate_limit', 'Supabase custom SMTP', 'Supabase auth rate limits', 'Supabase 429 too many requests'],
    service: 'fix-ai-built-app',
    shortAnswer: 'The Supabase email rate limit exceeded error means Supabase Auth has used up its email allowance, which is 2 emails per hour with the built-in provider on every plan at the time of writing. The fix is to connect a custom SMTP provider such as Resend, Postmark or Amazon SES, then raise the email sending limit on the Rate Limits page under Authentication in the dashboard.',
    takeaways: [
      'At the time of writing, the built-in Supabase email service sends at most 2 Auth emails per hour per project, on every plan, and only to addresses on your organization team.',
      'The error comes back as HTTP 429 with the code over_email_send_rate_limit, and it is a project-wide cap, not a per-user one.',
      'Enabling custom SMTP in the dashboard sets the email limit to 30 per hour, which you can then raise to match your provider.',
      'There is also a 60 second minimum interval per user between confirmation, magic link and password reset emails, which can only be changed with custom SMTP.',
      'Test sign-ups against a custom SMTP sandbox or a local Supabase instance so you do not burn the production allowance.',
    ],
    faqs: [
      { q: 'What is the Supabase email rate limit?', a: 'At the time of writing it is 2 Auth emails per hour per project with the built-in email provider, on every plan, and it can change without notice.' },
      { q: 'How do I fix email rate limit exceeded in Supabase?', a: 'Connect a custom SMTP provider under Authentication in the Supabase dashboard, then raise the email sending rate limit, which defaults to 30 per hour once custom SMTP is enabled from the dashboard.' },
      { q: 'Does upgrading to Supabase Pro remove the email limit?', a: 'No, the 2 per hour cap applies to the built-in provider on every plan, so you need custom SMTP or the Send Email hook regardless of plan.' },
      { q: 'Why do I get email address not authorized from Supabase?', a: 'Without custom SMTP, Supabase only sends Auth emails to members of your organization team, so any other address is rejected with that error.' },
      { q: 'What does over_email_send_rate_limit mean?', a: 'It is the error code Supabase Auth returns with HTTP 429 when the project has reached its hourly email sending limit.' },
      { q: 'Can Thomas Osayi fix Supabase email limits in my app?', a: 'Yes, the Quick Fix package from $60 (about 2 days) covers setting up custom SMTP, domain records and the Auth rate limit for one app.' },
    ],
    sources: [
      { title: 'Auth rate limits', publisher: 'Supabase', url: 'https://supabase.com/docs/guides/auth/rate-limits' },
      { title: 'Send emails with custom SMTP', publisher: 'Supabase', url: 'https://supabase.com/docs/guides/auth/auth-smtp' },
      { title: 'Change Auth rate limits', publisher: 'Supabase', url: 'https://supabase.com/docs/guides/auth/rate-limits/change' },
      { title: 'Send emails with Supabase SMTP', publisher: 'Resend', url: 'https://www.resend.com/docs/send-with-supabase-smtp' },
      { title: 'Test auth flows', publisher: 'Supabase', url: 'https://supabase.com/docs/guides/auth/testing-auth-flows' },
    ],
    body: `You click sign up, the form spins, and the console prints "email rate limit exceeded". Ten minutes ago it worked. Nothing in your code changed. This error shows up in a lot of apps built with Lovable, Bolt or a quick Supabase starter, usually at the worst moment: the first real test with a friend, or launch morning.

The good news is that this error is not a bug in your app. It is a deliberate cap on the email service Supabase gives you for free, and the fix takes about an hour once you know where the settings live. I have already written "Supabase confirmation email not sending? Fix SMTP, rate limits and redirects", which covers the wider question of why emails never arrive, including spam folders and redirect URLs. This post stays focused on the rate limit itself: what it is, where the numbers come from, and how to raise it properly.

## What does "email rate limit exceeded" mean in Supabase?

It means Supabase Auth has already sent as many emails as your project is allowed in the current window, so it refuses to send another one.

Every Auth action that sends mail counts against the same project-wide allowance: sign-up confirmations, magic links, email one-time codes, password resets, email change confirmations and invites. When the allowance is used up, the Auth API responds with HTTP 429 Too Many Requests and the error code over_email_send_rate_limit. In supabase-js this surfaces as an AuthApiError whose message reads "email rate limit exceeded".

Two details catch people out. The cap is per project, not per user, so one tester clicking "resend" can block every other sign-up. And the request is rejected before any email is generated, so there is nothing in a provider log to look at.

You will sometimes see a closely related code, over_request_rate_limit. That one is about too many requests from the same IP address, not too many emails. The fix is different, and I cover it further down.

## What are the Supabase Auth email limits at the time of writing?

At the time of writing, the built-in email provider allows 2 emails per hour per project on every plan, and the Supabase docs say that number can change without notice.

These are the limits that matter for email flows, taken from the Supabase Auth rate limits page:

- Emails sent by Auth: 2 per hour with the built-in provider, configurable once you use custom SMTP or the Send Email hook. The setting is called rate_limit_email_sent.
- Minimum interval per user: 60 seconds between a sign-up confirmation, magic link, email code or password reset for the same user. The setting is smtp_max_frequency and it can only be changed with custom SMTP.
- Sign-ups, magic links, recovery and resends per IP address: 30 requests per 5 minutes, with bursts up to 30.
- Token verification per IP address: 30 requests per 5 minutes.

The default email service has two more restrictions on top of the hourly cap. It only sends to addresses that belong to members of your Supabase organization team, so anyone else gets "Email address not authorized". And it has no service level agreement. Supabase describes it as meant for non-production use.

Upgrading to a paid Supabase plan does not change any of this. The 2 per hour cap applies on every plan, because the expectation is that production apps bring their own sender.

## Why do you hit the limit so fast while testing?

Because two emails an hour disappears in about two minutes of normal testing.

A typical test session looks like this: sign up with your own address, wait, click resend because the email did not show up yet, sign up a second test account, then try the password reset. That is four or five emails, and the third one fails. If the app was generated by an AI builder, there is often a "resend confirmation" button that fires on every click, which drains the allowance even faster.

AI builders also tend to create duplicate sign-up calls, such as a submit handler that calls signUp while a separate effect calls it again on remount. Each call that reaches Supabase counts, and React strict mode in development can double effects.

Finally, a magic link login screen counts toward the same cap as sign-up. If your app uses magic links as the only way in, every login is an email, and two logins an hour is not an app anyone can use.

> Before changing any settings, open the browser network tab and count how many requests to /auth/v1/signup or /auth/v1/otp fire when you submit once. If it is more than one, fix that first.

## How do you set up custom SMTP in Supabase?

Get SMTP credentials from a transactional email provider, verify your sending domain there, then paste the host, port, username and password into the SMTP settings under Authentication in the Supabase dashboard.

### The fields Supabase asks for

The custom SMTP form needs a host, port, username, password, a sender email (for example no-reply@yourdomain.com) and a sender name. Supabase's own docs list Resend, Amazon SES, Postmark, Twilio SendGrid, ZeptoMail and Brevo as examples, and any standard SMTP service works.

### Resend settings

At the time of writing, Resend's Supabase guide uses host smtp.resend.com, port 465, username resend, and your Resend API key as the password. You need a verified domain in Resend first, which means adding the DNS records Resend shows you (an SPF and DKIM pair, usually on a subdomain) at your domain registrar.

### Postmark, Amazon SES and others

Each provider gives you an SMTP host, port and credentials in its own dashboard, and each has its own sending limits and account review steps, so read its Supabase or SMTP guide before launch day rather than on it. Whichever you pick, set up SPF, DKIM and DMARC for the sending domain, use a separate sending domain or address for auth mail and marketing mail, and keep promotional content out of auth emails. Supabase lists all three in its custom SMTP advice.

The sender address must be on the domain you verified. A Gmail or Outlook address as the sender will fail or land in spam.

## How do you raise the email rate limit after custom SMTP?

Go to the Rate Limits page under Authentication in the Supabase dashboard and raise the email sending limit to a number your provider and budget can handle.

When you turn on custom SMTP from the dashboard, Supabase sets the email limit to 30 per hour automatically. That is enough for a small launch, but not for a sign-up spike from a newsletter or a Product Hunt post. Pick a number based on your provider's own sending limits and the worst hour you expect, then add some headroom.

There is one trap here. If you enable custom SMTP through the Management API instead of the dashboard, the limit stays at 2 per hour until you set rate_limit_email_sent yourself. I have seen AI agents configure SMTP through the API correctly and still leave the project stuck at two emails an hour. If you scripted the setup, read the value back on the Rate Limits page.

The same page has the "Minimum interval per user" field, which is the 60 second smtp_max_frequency setting. Leave it at 60 seconds unless you have a reason to change it. It protects real users from receiving a pile of duplicate emails when they mash the resend button, and it makes it harder for someone to use your sign-up form to spam a stranger's inbox.

## What about the 429 errors that are not about email?

If the error code is over_request_rate_limit instead of over_email_send_rate_limit, you have hit a per-IP request limit, and custom SMTP will not fix it.

At the time of writing, sign-ups, magic links, recovery and resends are limited to 30 requests per 5 minutes per IP address, and sign-ins plus token refreshes share a limit of 150 per 5 minutes per IP. Requests count even if they fail validation, and failed password sign-ins count too.

Three causes come up again and again:

- A refresh loop: the app calls refreshSession or getSession in an effect that re-renders, so it hammers /auth/v1/token until the IP is blocked.
- Server-side calls from one IP: if your Next.js server or an edge function makes Auth calls on behalf of every user, they all share the server's IP address.
- Automated tests: a test suite that signs up dozens of users in a minute from your laptop or CI runner.

These limits can also be adjusted on the Rate Limits page, but fix the loop first. Raising the ceiling on a runaway request loop only moves the problem.

## How should your app handle the error when it does happen?

Catch the 429, show a clear message, and stop the user from triggering it again for a minute.

Even with custom SMTP, a busy hour or a bot can hit the cap, and a form that silently does nothing is the worst outcome. Check the error status or code returned by supabase-js, and if it is 429, show something like "We just sent you an email. Please check your inbox, or try again in a minute."

Disable the resend button for 60 seconds after each send and show a countdown. That matches Supabase's own per-user interval, so the user never sees an error for clicking too early. If your sign-up form is public, add CAPTCHA protection, which Supabase Auth supports with hCaptcha and Cloudflare Turnstile, so bots cannot drain your allowance.

Do not "fix" the error by turning off email confirmation. Supabase explicitly advises against disabling confirmations under pressure, because anyone could then sign up with an address they do not own.

## How do you test sign-up emails without burning the limit?

Use a separate environment for testing, so experiments never touch the production allowance.

- Run Supabase locally with the Supabase CLI (supabase start). Local Auth emails go to Mailpit, a mail testing server that runs with the local stack at http://127.0.0.1:54324 by default, and there is no hourly email limit locally, so you can sign up as many fake users as you like.
- Create a second Supabase project for staging with its own custom SMTP and its own limits.
- Use plus addressing (you+test1@yourdomain.com) so many test accounts land in one inbox without needing new mailboxes.
- Delete test users from the Authentication users list rather than signing up new ones each time.

For flows where you only need a logged-in user, create the user with the admin API on the server and skip email entirely.

## A worked example: a booking app on launch day

This is an illustration, not a client story. Picture a small yoga studio that built a class booking app in Lovable on Supabase. Sign-up uses a confirmation email, and login uses magic links. On launch morning, the owner posts the link to the studio's Instagram. Within five minutes, the third person to sign up sees "email rate limit exceeded", and so does everyone after them.

The fix took about an hour. They created a Resend account, verified a subdomain like mail.studioname.com with the DNS records Resend provided, and entered smtp.resend.com, port 465, username resend and the API key under SMTP settings in Supabase. The sender became no-reply@mail.studioname.com. Enabling SMTP from the dashboard moved the hourly limit to 30, and they raised it to a number that covered a busy class release. Then they added a 60 second countdown to the resend button and a friendly message on 429.

Any sign-in flow that sends email needs this sending setup before real people use it, whether the app runs on Supabase or not.

![The creator sign-in screen I built for TheHoopGang creator portal](/shots/hoopgang-login.jpg)

## When should you get help with this?

If you have set up SMTP and emails still fail, or you see the error with custom SMTP already enabled, it is time for a second pair of eyes.

The usual hidden causes are a sender address that does not match the verified domain, a port and TLS mismatch, the Management API trap that left the limit at 2, or a component that fires several sign-up calls per click. Each one takes minutes to find with the right logs and hours to find by guessing. My Quick Fix package covers one problem like this from $60 in about 2 days. If email is one of several issues before launch, Fix Plus Features from $200 covers up to three fixes plus one small feature in about 5 days. The fix your Lovable app page explains how I work through Supabase-backed apps.

## The bottom line

"Email rate limit exceeded" means you are still on Supabase's built-in sender, which allows 2 emails an hour at the time of writing and only to your own team. Connect a real SMTP provider, verify your domain, raise the email limit on the Rate Limits page, and add a countdown on resend. Then keep testing in a local or staging project so production keeps its allowance for real users.`,
  },
  {
    slug: 'upgrade-to-nextjs-16',
    title: 'Upgrade to Next.js 16: the codemod, breaking changes and a checklist that works',
    description: 'How to upgrade to Next.js 16: run the codemod, move to async request APIs, rename middleware to proxy, handle Turbopack and next/image defaults, and test it.',
    date: d,
    keywords: ['upgrade to next.js 16', 'Next.js 16 breaking changes', 'Next.js 16 codemod', 'middleware to proxy Next.js 16', 'Next.js 16 Node version'],
    service: 'fix-ai-built-app',
    shortAnswer: 'To upgrade to Next.js 16, make sure you are on Node.js 20.9 or later, run npx @next/codemod@canary upgrade latest on a new git branch, then run the async request API codemod and fix what remains: synchronous params and cookies, middleware.ts renamed to proxy.ts, custom webpack config under the new Turbopack default, and the new next/image defaults.',
    takeaways: [
      'Next.js 16 requires Node.js 20.9 or later and TypeScript 5.1 or later, and Node.js 18 is no longer supported.',
      'Synchronous access to params, searchParams, cookies, headers and draftMode is fully removed, so every one of them must be awaited.',
      'The middleware file convention is deprecated and renamed to proxy, but proxy only runs on the Node.js runtime, so edge middleware should not be renamed blindly.',
      'Turbopack is the default for next dev and next build, and a build with a custom webpack config fails unless you pass --webpack or migrate the config.',
      'Cache Components is opt-in through cacheComponents, and you do not need to enable it just to finish the upgrade.',
    ],
    faqs: [
      { q: 'What Node version does Next.js 16 need?', a: 'Next.js 16 needs Node.js 20.9.0 or later, and Node.js 18 is no longer supported.' },
      { q: 'Is there a codemod to upgrade to Next.js 16?', a: 'Yes, npx @next/codemod@canary upgrade latest updates packages and config, migrates middleware to proxy and next lint to the ESLint CLI, and you run next-async-request-api separately for leftover synchronous params and cookies.' },
      { q: 'Do I have to rename middleware.ts to proxy.ts in Next.js 16?', a: 'The middleware name is deprecated rather than removed, and you should keep it if you rely on the edge runtime, because proxy runs only on Node.js.' },
      { q: 'Why does next build fail after upgrading to Next.js 16?', a: 'The most common causes are a custom webpack config (often added by a plugin) now that Turbopack is the default, parallel route slots without a default.js file, and remaining synchronous params access.' },
      { q: 'Do I need Cache Components to use Next.js 16?', a: 'No, Cache Components is opt-in with the cacheComponents config and changes how data fetching is cached, so enable it as a separate project after the upgrade works.' },
      { q: 'Can Thomas Osayi upgrade my app to Next.js 16?', a: 'Yes, Fix Plus Features from $200 (about 5 days) suits most small App Router upgrades with a few breaking changes to fix.' },
    ],
    sources: [
      { title: 'How to upgrade to version 16', publisher: 'Next.js', url: 'https://nextjs.org/docs/app/guides/upgrading/version-16' },
      { title: 'Next.js 16', publisher: 'Next.js blog', url: 'https://nextjs.org/blog/next-16' },
      { title: 'Codemods', publisher: 'Next.js', url: 'https://nextjs.org/docs/app/building-your-application/upgrading/codemods' },
    ],
    body: `Most Next.js 15 apps can upgrade to Next.js 16 in an afternoon. The ones that take a week are usually not harder apps. They are apps where someone ran the codemod, saw a green dev server, and shipped, only to find that the build fails on Vercel, images look blurry, or the auth redirect in middleware quietly stopped running.

This guide is the order I follow on a real upgrade, using the official Next.js version 16 upgrade guide as the reference. I work in Next.js every day, including on TheHoopGang creator portal, and the pattern is always the same: prepare the environment, let the codemods do the mechanical work, then go through each breaking change on purpose instead of trusting that a passing build means a working app.

![TheHoopGang creator portal homepage, a Next.js app I work on as a software engineer](/shots/hoopgang-home.jpg)

## What actually changes when you upgrade to Next.js 16?

Next.js 16 finishes several migrations that started in version 15 and changes some defaults, so most of the work is removing old patterns rather than learning new ones.

The headline changes from the upgrade guide, at the time of writing:

- Async request APIs are now async only. Synchronous params, searchParams, cookies, headers and draftMode are gone.
- The middleware file is deprecated and renamed to proxy, which runs on the Node.js runtime.
- Turbopack is the default bundler for both next dev and next build.
- next/image has new defaults for cache time, sizes, qualities and redirects.
- Partial Prerendering moves to the new cacheComponents option, and the old experimental flags are removed.
- AMP, the next lint command and serverRuntimeConfig and publicRuntimeConfig are removed.
- The App Router uses React 19.2 features, and the React Compiler support is stable but off by default.

If your app was generated by an AI builder on Next.js 15, the async request APIs and middleware are where most of the breakage lives, because generated code often relied on the temporary synchronous compatibility that 16 removed.

## What do you need before you start?

You need Node.js 20.9 or later, TypeScript 5.1 or later, a clean git branch and a way to run a production build locally.

Check node --version on your machine and the Node version in your hosting settings. Vercel, Netlify and most hosts let you pick it per project, and a host still set to Node 18 will fail the build even though your laptop works. The browser floor also moved to Chrome 111, Edge 111, Firefox 111 and Safari 16.4.

Then do the boring preparation that makes the rest safe:

- Commit everything and create a branch such as upgrade-next-16.
- Run npm run build on the current version and write down any existing warnings, so you know which ones are new.
- List anything that touches the build: next.config.js plugins, Sentry or analytics wrappers, MDX, Sass and a custom webpack function.
- Note which routes use middleware, parallel routes (folders starting with @) and dynamic Open Graph images.

> Upgrade on a branch with a preview deployment. A preview URL shows you production behavior, including image optimization and proxy, which a local dev server does not always match.

## How do you run the Next.js 16 upgrade codemod?

Run npx @next/codemod@canary upgrade latest from the project root, then run npx @next/codemod@canary next-async-request-api . for any leftover synchronous request API access.

The upgrade codemod bumps next, react and react-dom, and it handles several mechanical changes: it moves the experimental.turbopack config to the top-level turbopack key, migrates next lint scripts to the ESLint CLI, renames middleware to proxy, removes the unstable_ prefix from stabilized APIs like cacheLife and cacheTag, and removes the experimental_ppr route segment config.

It does not run every migration. The async request API codemod is separate, and the docs call that out directly. If you skip it, you will find the remaining synchronous calls one runtime error at a time.

The guide also offers npx next@canary upgrade --agent=latest, which prepares the migration docs and the codemod for a coding agent, and npx @next/codemod@canary agents-md, which points an AGENTS.md file at version-matched docs. If you use Claude Code, Cursor or Codex, setting that up first stops the agent from "fixing" your code with Next.js 14 patterns it learned years ago.

After the codemods, search the codebase for the comments they leave behind. The async codemod marks cases it could not migrate safely, and the checklist in the guide tells you to resolve those comments and any UnsafeUnwrapped casts before calling the upgrade done.

## How do you fix async request APIs in Next.js 16?

Make every page, layout, route handler and metadata function that reads params, searchParams, cookies, headers or draftMode async, and await the value before you use it.

In Next.js 15 you could still read params.slug directly and get a warning. In 16 that access is removed. A page component becomes an async function that does const { slug } = await props.params, and a route handler does the same with its context argument. cookies() and headers() must be awaited too.

A few places are easy to miss:

- Open Graph, Twitter, icon and apple-icon image functions now receive params and id as promises.
- The sitemap function receives id as a promise when you use generateSitemaps, so convert it with Number(await id).
- default.js files in parallel routes receive async params.
- Client components cannot be async, so they read params with React's use() hook or receive the value from a server parent.

Run npx next typegen to generate the PageProps, LayoutProps and RouteContext helpers. Typing a page as PageProps with your route path turns every missed await into a TypeScript error instead of a runtime crash. My post "params should be awaited in Next.js: what the error means and how to fix it in 15 and 16" walks through the error messages in detail.

## Should you rename middleware.ts to proxy.ts?

Yes for most apps, but only after you confirm the middleware does not depend on the edge runtime, because proxy always runs on Node.js and its runtime cannot be configured.

The rename is simple: move middleware.ts to proxy.ts in the same location (project root or src) and rename the exported function from middleware to proxy. Config flags that contained the word middleware are renamed too, for example skipMiddlewareUrlNormalize becomes skipProxyUrlNormalize. The codemod does all of this.

What the codemod cannot judge is whether you meant to run at the edge. If your middleware sets export const config with runtime set to edge, or relies on edge-only behavior, the guide says to keep using middleware for now, since the old name is deprecated rather than removed. Renaming it blindly changes where your code runs.

After renaming, test every route your matcher covers: logged out, logged in and with an expired session. Auth redirects are the most common thing that silently stops working, and the cause is usually a file in the wrong folder or a matcher that no longer matches. My post "Next.js middleware not running? proxy.ts in Next.js 16, file location, matcher and runtime fixes" covers those cases one by one.

## What breaks when Turbopack becomes the default?

A build with a custom webpack config fails on purpose, and a few webpack-only habits such as Sass tilde imports and resolve.fallback need new equivalents.

Since next build now uses Turbopack, Next.js stops the build if it finds a webpack function in your config, so you do not ship a build that ignored it. You have three options: migrate the config to Turbopack options, run next build --turbopack to ignore it, or keep webpack with next build --webpack. If you never wrote a webpack function, a plugin probably added one. Sentry, older MDX setups and some image plugins are common sources.

Other changes to check:

- Remove --turbopack and --turbo from your package.json scripts, since they are no longer needed.
- Move experimental.turbopack to a top-level turbopack key.
- Sass imports that start with a tilde no longer resolve. Remove the tilde, or alias it with turbopack.resolveAlias.
- Client code that imports Node modules like fs now errors with "Module not found". Fix the import, or as a last resort alias it to an empty module for the browser.

Dev and build now use separate output folders, with next dev writing to .next/dev, so you can run both at once.

## What changed in next/image?

Several defaults changed: the minimum cache time went from 60 seconds to 4 hours, only quality 75 is allowed unless you configure more, 16 was removed from imageSizes, and redirects are capped at 3.

The ones that cause visible surprises:

- images.qualities now defaults to [75]. A quality prop of 90 is coerced to the nearest allowed value, so add the values you use, for example [75, 90].
- images.minimumCacheTTL is now 14400 seconds. If an image changes under the same URL, it can stay stale for hours, so add a version to the file name or lower the value.
- Local images with query strings, like /assets/photo?v=1, need a matching images.localPatterns entry with a search value.
- Optimizing images from local IP addresses is blocked unless you set images.dangerouslyAllowLocalIP, which you should only do on private networks.
- images.domains is deprecated in favor of images.remotePatterns, and next/legacy/image is deprecated.

Test a direct request to /_next/image for a few images on the preview deployment. An unsupported quality value returns a 400, which looks like a broken image in the browser.

## Do you need Cache Components, and what else was removed?

No, Cache Components is opt-in, and the guide warns against enabling it just to complete the upgrade.

Setting cacheComponents to true is how you get Partial Prerendering in 16, and it replaces experimental.ppr, experimental.dynamicIO and experimental.useCache, which are removed. It is not a rename. It can surface build errors for uncached data outside a Suspense boundary, so treat it as a separate project once the upgrade is stable.

Two caching changes affect apps that do not use Cache Components at all. revalidateTag now takes a second argument with a cacheLife profile, such as revalidateTag('posts', 'max'), and the one-argument form is deprecated. For read-your-writes behavior in a Server Action, use the new updateTag instead.

The rest of the removals and requirements:

- AMP support is removed entirely.
- next lint is removed and next build no longer lints. Run ESLint or Biome directly in CI.
- serverRuntimeConfig and publicRuntimeConfig are removed. Use environment variables.
- Every parallel route slot needs a default.js file, or the build fails.
- eslint-config-next 16 enables new React Hooks rules, such as set-state-in-effect, which can fail lint on code that passed before.

## A worked example: upgrading a small booking app

This is an illustration. Picture a salon booking app on Next.js 15.3 with 14 routes, Supabase auth in middleware.ts, a Sass theme, Sentry, and a parallel route called @modal for the booking dialog.

The upgrade codemod bumped the packages and renamed middleware.ts to proxy.ts. The async codemod rewrote 9 pages and 2 route handlers and left 3 comments where params were passed into helper functions. Fixing those took 20 minutes with PageProps types. The first next build failed because the Sentry wrapper added a webpack config. Updating the Sentry package to a version with Turbopack support fixed it. The second build failed on the missing app/@modal/default.tsx, which needed a three-line file returning null.

On the preview deployment, the gallery looked soft because the code used quality 90. Adding qualities [75, 90] fixed it. Last, the team tested sign-in, sign-out and an expired session through proxy.ts. Total time was about five hours, most of it testing, which is the right ratio.

## How long does an upgrade take, and when should you get help?

A small App Router app usually takes half a day to two days, and an app with custom webpack, edge middleware or many dynamic routes can take longer.

Do it yourself if the codemods run cleanly, the build passes, and you can test sign-in, payments, forms and image-heavy pages. Get help if the build fails in ways you do not recognize, if an AI agent has already made several attempts and left the code half migrated, or if the app has paying users and no test suite.

My Quick Fix package from $60 (about 2 days) fits one stubborn upgrade blocker, such as a webpack plugin or a proxy redirect loop. Fix Plus Features from $200 (about 5 days) fits most small app upgrades with several breaking changes to work through. If the upgrade is part of getting an unfinished app ready for launch, Finish and Launch starts at $600 (about 10 days).

## The bottom line

To upgrade to Next.js 16, prepare first (Node 20.9, a branch, a baseline build), run the upgrade codemod and then the async request API codemod, and work through the breaking changes deliberately: await every request API, rename middleware to proxy only when edge is not required, sort out webpack under Turbopack, add default.js to parallel routes and check your image settings. Leave Cache Components for later. Then test the real user flows on a preview deployment before you merge.`,
  },
  {
    slug: 'lovable-security-scan',
    title: 'Lovable security scan: what it checks, how to fix the warnings and what it misses',
    description: 'What the Lovable security scan checks, how to read Critical and Warning findings such as RLS disabled or leaked secrets, how to fix them and what the scan cannot catch.',
    date: d,
    keywords: ['lovable security scan', 'Lovable security review', 'Lovable RLS disabled warning', 'Lovable deep scan', 'is my Lovable app secure'],
    service: 'fix-ai-built-app',
    shortAnswer: 'The Lovable security scan has two levels at the time of writing: a Quick scan that runs on every publish and checks your database access rules, npm dependencies and MCP servers, and a Deep scan you start manually that also reviews your code for access control, leaked secrets, unsafe input and payment issues. A clean result means the scanner found nothing, not that the app is secure.',
    takeaways: [
      'At the time of writing, the Quick scan runs automatically on every publish and checks for tables without row level security, access rules that let everyone through, vulnerable dependencies and unauthenticated MCP servers.',
      'The Deep scan reviews application code and takes a few minutes, but it never runs automatically, so you have to start it from the Security view before you publish.',
      'Findings are labeled Critical, Warning or Info, and the docs recommend resolving Critical findings before an app is public.',
      'Try to fix uses an AI fix that you still need to review and test, especially for row level security policies.',
      'Neither scan understands your business rules, so a policy that is technically valid but lets the wrong role see data can pass.',
    ],
    faqs: [
      { q: 'Does Lovable scan my app for security issues?', a: 'Yes, at the time of writing a Quick scan runs on every publish and you can run a more thorough Deep scan manually from the Security view under More in the project toolbar.' },
      { q: 'Is the Lovable security scan free?', a: 'At the time of writing both scans are free, and the first 10 automated fixes are free and refresh 24 hours after use, after which fixes use credits.' },
      { q: 'How do I fix RLS disabled in Lovable?', a: 'Enable row level security on the table and add policies that only allow each user to read and write their own rows, then rerun the scan and test while logged in as two different users.' },
      { q: 'What is the difference between the Lovable Quick scan and Deep scan?', a: 'The Quick scan checks database configuration, dependencies and MCP servers in seconds, while the Deep scan also reviews your application code for access control, secrets, unsafe input, payments and personal data.' },
      { q: 'Does a clean Lovable security scan mean my app is safe?', a: 'No, Lovable says its scans cannot guarantee complete security and recommends a professional review for apps that handle sensitive data.' },
      { q: 'Can Thomas Osayi fix my Lovable security findings?', a: 'Yes, Fix Plus Features from $200 (about 5 days) covers up to three security fixes, such as rewriting row level security policies and moving keys out of client code.' },
    ],
    sources: [
      { title: 'Security overview', publisher: 'Lovable Documentation', url: 'https://docs.lovable.dev/features/security' },
      { title: 'Security view', publisher: 'Lovable Documentation', url: 'https://docs.lovable.dev/features/security-view' },
      { title: 'Row Level Security', publisher: 'Supabase', url: 'https://supabase.com/docs/guides/database/postgres/row-level-security' },
    ],
    body: `You click publish in Lovable and a dialog appears with a red label: Critical, RLS disabled on table profiles. Or maybe the scan says nothing at all and you wonder whether that means you are safe. Both reactions are common, and both deserve a closer look, because the Lovable security scan is useful but it is not a security audit.

In this post I explain what the scan actually checks, using Lovable's own documentation at the time of writing, how to read the findings, how to fix the most common ones properly, and where the scan stops. I review AI-built apps before launch, and the gap between "the scan passed" and "the app is safe" is where most of the real problems live.

## What is the Lovable security scan?

It is a set of automated checks that look for common security mistakes in your Lovable project, shown in the Security view and in the publish dialog.

At the time of writing, Lovable runs two built-in scans:

- Quick scan: a fixed set of checks that runs in seconds and runs automatically every time you publish.
- Deep scan: everything in the Quick scan plus a review of your application code. It takes roughly 3 to 13 minutes and you start it yourself.

Both are free and use no credits. You find them in the project toolbar under More, then Security. Enterprise workspace admins can also schedule Deep scans across projects.

There is a third thing people call a security scan: the security review. That is not a scanner. It is what happens when you ask Lovable in chat to "review my app's security", and it is an AI assessment that uses credits. It can be a helpful second opinion, but it does not produce tracked findings the way the scans do.

Lovable also connects to outside tools. Wiz adds static analysis, and Aikido adds AI-driven penetration testing billed by Aikido. Most small projects use only the built-in scans.

## What does the Quick scan check?

The Quick scan checks your live database configuration, your npm dependencies and any MCP server your app exposes.

Database review is the part that matters most for most Lovable apps. It flags tables that do not have row level security (RLS) enabled, access policies that let everyone through, and leaked password protection being turned off. Lovable's password check rejects passwords found in the Have I Been Pwned database, and the scan tells you if it is off.

Dependency audit looks for known vulnerabilities in your npm packages. Only critical upstream vulnerabilities become findings, and they always show as Warnings. High and medium issues appear only in the dependency list, and vulnerabilities judged unlikely to be exploited (using EPSS scores) are filtered out of findings. You can download the full list as JSON.

MCP server check flags an MCP server your app exposes without authentication.

The key limit is in the docs: the Quick scan does not check your application code. A hardcoded API key in a React component, a page that shows another user's data, or an endpoint without a login check will not appear in a Quick scan.

> Run a Deep scan before every publish that changes data access, payments or sign-in. The publish dialog only runs the Quick scan.

## What does the Deep scan add?

The Deep scan reads your application code and looks for app-specific logic problems that a configuration check cannot see.

According to the docs, it covers access control, unauthenticated endpoints, unsafe input and injection, leaked secrets, payments and billing, authentication and exposed personal data. That is the list of things that actually leak data in AI-built apps, so the Deep scan is the one worth your time.

Scans are tied to a code version. The card shows "Up to date" when nothing has changed since the last scan, or a button to run it again when the project has moved on. Findings from an older version stay visible with a clock icon until you rescan, so a long list of findings may include some you already fixed.

For apps limited to workspace users, the Deep scan can lower a finding from Critical to Warning when the affected code requires sign-in. That is reasonable for an internal tool. It is not a reason to ignore the finding if you later open the app to the public.

## How do you read a Lovable security finding?

Look at the severity, the security area and the specific table, file or endpoint named, then decide whether to fix, fix manually or ignore with a reason.

Findings are grouped by area, such as access control, exposed personal data, leaked secrets, authentication, unsafe input, unauthenticated endpoints, payments and infrastructure. Each has a severity:

- Critical: fix before the app is public. Workspace admins can turn on "Block publishing with critical issues", which is on by default for new Enterprise workspaces.
- Warning: a real risk that depends on context, such as a vulnerable dependency or an issue behind sign-in.
- Info: worth knowing, usually not urgent.

For each finding you can use Try to fix, Try to fix selected or Try to fix all, add it to the chat with Reference in chat, or ignore it. Ignoring requires a reason, like "This is intended" or "I accept this risk", and ignored findings move to a separate list where you can restore them.

At the time of writing, the first 10 fixes on your account are free, shared with build-error fixes, and each one becomes available again 24 hours after use. After that, fixes use credits. Lovable also offers Auto-fix at workspace or project level, which adds a few Critical database and dependency findings to your build requests, but not Deep scan findings.

## How do you fix "RLS disabled" and open access rules?

Enable row level security on the table, then write policies that only allow the right users to read and write the right rows, and test them as real users.

Row level security is how a Supabase or Lovable Cloud database decides which rows each request may see. Without it, the public key that ships in your browser code can read the whole table. The fix has two parts. First, alter table profiles enable row level security. Second, add policies. For a typical table where each row belongs to one user, that means a select policy and an update policy with a condition like auth.uid() = user_id, plus an insert policy with the same check.

The second warning, "access rules that let everyone through", usually means a policy exists but its condition is simply true. AI tools write that to make an error go away. It satisfies "RLS enabled" while leaving the data public, which is exactly what the scan is right to flag.

When you use Try to fix, read the policy it writes. Then test: log in as user A, try to read user B's rows from the browser console, and confirm you get nothing back. My post "Supabase row level security for AI-built apps" covers the common patterns, including team-based access and admin roles. If you want a check that does not depend on Lovable at all, "Is your Lovable or Bolt app leaking data? Check Supabase row level security" walks through testing from the outside.

## How do you fix exposed keys and leaked secrets?

Move the secret into Lovable's Secrets, call it from a server-side function instead of the browser, and rotate the key with the provider, because a key that was in client code must be treated as public.

Lovable already nudges you toward Secrets when you paste an API key into chat, but keys still end up in components through copied snippets or older prompts. The Deep scan flags these under leaked secrets. Common examples are a Stripe secret key, an OpenAI or Anthropic key, a Resend key, or the Supabase service role key.

The order matters:

- Rotate the key first in the provider dashboard. Removing it from code does not remove it from the published bundle history or from anyone who already copied it.
- Store the new key in Secrets.
- Move the call into an edge function, so the browser asks your function and your function talks to the provider.
- Add a login check in that function if it costs money or touches user data, or the function becomes an open proxy.

The anon or publishable key is meant to be public. It is safe only because RLS protects your tables, which is why the RLS findings and the secret findings belong together.

## What does the Lovable security scan not catch?

It cannot know your business rules, so it will not tell you that a policy lets the wrong person see the right data.

Lovable's docs are direct about this: the tools cannot guarantee complete security and do not replace a thorough security review. "No issues found" means the scan found nothing. In practice, these are the gaps I check by hand:

- Role logic. A policy that lets any logged-in user read every booking passes as "RLS enabled", but in a clinic app only the client and their therapist should see a session.
- Multi-step flows. Payment success pages that grant access without verifying the Stripe webhook.
- Runtime behavior. Without the separate Aikido integration, nothing actually tries to break into the running app.
- Things outside Lovable: DNS, email sending, third-party dashboards and who has access to them.

Role-heavy apps show the gap clearly. Guardian MindCare, a therapy practice platform I built, has five roles (therapists, supervisors, trainees, clients and admins), and each needs different access to the same records. No scanner can decide those rules for you. They come from how the practice works.

![The get-matched intake I built for Guardian MindCare, step one: who is this care for?](/shots/guardian-get-matched.jpg)

## A worked example: a tutoring marketplace before launch

This is an illustration. Picture a tutoring marketplace built in Lovable with tutors, students and parents. The publish dialog shows two Critical findings: RLS disabled on messages and a policy on bookings with a condition of true. The owner clicks Try to fix all, the Quick scan turns green, and they almost publish.

A Deep scan then finds a hardcoded Resend key in a contact form component and an edge function that creates Stripe checkout sessions without checking who is signed in. The fixes: rotate the Resend key and move it to Secrets, add an auth check to the function, and review the AI-written policies. That review shows the new bookings policy lets any tutor read every booking. Rewriting it so tutors see only their own bookings and parents see only their child's takes an hour, and testing it as each role takes another.

The scans found four real issues. The fifth, the tutor policy, only came from thinking about who should see what.

## When should you bring in a person?

Bring in a person when your app handles payments, health, children or other sensitive data, when Try to fix keeps rewriting the same policy, or when you cannot explain in a sentence who can see each table.

Lovable itself recommends a professional review for apps with sensitive data. My fix your Lovable app page explains how I approach it: I read the policies and edge functions, test as each role, rotate exposed keys and leave you with a short note on what changed. A single finding like one open table fits the Quick Fix from $60 in about 2 days. A set of RLS and secret fixes fits Fix Plus Features from $200, up to three fixes plus one small feature in about 5 days. If security is one of several things standing between you and launch, Finish and Launch from $600 covers about 10 days of work on an app whose core features already work.

## The bottom line

The Lovable security scan is a good first filter. The Quick scan runs on every publish and catches open tables, weak access rules and vulnerable packages. The Deep scan reads your code for leaked secrets, missing auth checks and payment issues, but only when you start it. Fix Critical findings before going public, review every automated fix, rotate any key that was exposed, and test as real users. Then remember what the scan cannot know: who in your business should see what.`,
  },
  {
    slug: 'opencode-vs-claude-code',
    title: 'OpenCode vs Claude Code (plus Codex CLI): cost, models and which coding agent to use',
    description: 'OpenCode vs Claude Code, with Codex CLI as a third option: pricing at the time of writing, model choice, pros and cons, and an honest pick for each kind of developer.',
    date: d,
    keywords: ['opencode vs claude code', 'OpenCode pricing', 'Claude Code pricing', 'OpenCode vs Codex CLI', 'best terminal coding agent'],
    service: 'fix-ai-built-app',
    shortAnswer: 'Pick Claude Code if you want the most polished agent for Claude models and can pay from $20 a month for Pro at the time of writing. Pick OpenCode if you want a free, MIT licensed agent that works with 200+ providers, including local models and a $10 a month Go plan. Pick Codex CLI if you already pay for ChatGPT and want an open source agent tied to OpenAI models.',
    takeaways: [
      'OpenCode is free and MIT licensed, and you pay only for models, through your own keys, the pay-per-token Zen service or the OpenCode Go plan from $10 a month at the time of writing.',
      'Claude Code is included in Claude Pro ($20 a month billed monthly), Max ($100), Ultra ($200) and Team plans at the time of writing, but not in the Free plan.',
      'Codex CLI is open source under Apache-2.0 and included with ChatGPT plans, with Plus at $20 a month and Pro tiers at $100 and $200 a month at the time of writing.',
      'OpenCode wins on model choice, Claude Code on depth of features around one model family, and Codex CLI on value for people already paying for ChatGPT.',
      'All three can make the same mistakes on a real codebase, so tests, git and review matter more than which agent you choose.',
    ],
    faqs: [
      { q: 'Is OpenCode free?', a: 'Yes, OpenCode itself is free and MIT licensed, and it includes some free models, but you pay for most models through your own API keys, Zen or the OpenCode Go plan.' },
      { q: 'Is OpenCode better than Claude Code?', a: 'OpenCode is better if you want to switch models freely or use local models, while Claude Code is the stronger choice if you mainly use Claude and want features like subagents, hooks and a desktop app built around it.' },
      { q: 'Can I use Claude models in OpenCode?', a: 'Yes, OpenCode supports Claude models through an Anthropic API key or through Zen, which listed several Claude models at the time of writing.' },
      { q: 'How much does Claude Code cost?', a: 'At the time of writing Claude Code comes with Claude Pro at $20 a month (or $17 a month billed annually), Max at $100, Ultra at $200, and Team and Enterprise seats.' },
      { q: 'Is Codex CLI open source?', a: 'Yes, OpenAI publishes Codex CLI on GitHub under the Apache-2.0 license, and you sign in with a ChatGPT plan or use an API key.' },
      { q: 'Can Thomas Osayi fix code written by OpenCode or Claude Code?', a: 'Yes, the Quick Fix package from $60 (about 2 days) covers one bug left by any coding agent.' },
    ],
    sources: [
      { title: 'OpenCode', publisher: 'OpenCode', url: 'https://www.opencode.ai' },
      { title: 'OpenCode Go', publisher: 'OpenCode', url: 'https://opencode.ai/docs/go/' },
      { title: 'Claude pricing', publisher: 'Anthropic', url: 'https://claude.com/pricing' },
      { title: 'ChatGPT has a new $100 per month Pro subscription', publisher: 'TechCrunch', url: 'https://techcrunch.com/2026/04/09/chatgpt-pro-plan-100-month-codex/' },
      { title: 'OpenAI Codex CLI repository', publisher: 'GitHub', url: 'https://github.com/openai/codex' },
    ],
    body: `OpenCode and Claude Code look like the same product from across the room. Both run in your terminal, read your repository, edit files, run commands and ask before doing anything risky. The real difference is the business model behind each one, and that decides what you pay, which models you can use and how much the tool does for you around the model.

I use coding agents on real Next.js and React Native projects, and I also clean up code they leave behind. This comparison adds Codex CLI as a third option, because most people choosing between OpenCode and Claude Code end up asking about it too. All prices and features below were checked on the official pages at the time of writing, and they change often. If you are also weighing an IDE extension, I covered that in "Cline vs Claude Code (plus Codex CLI): cost, control and which to use now that Cline is joining Replit".

## What is the real difference between OpenCode and Claude Code?

OpenCode is an open source agent that works with almost any model provider, while Claude Code is Anthropic's own agent, built and priced around Claude models.

OpenCode is MIT licensed and built by Anomaly. At the time of writing its homepage lists support for 200+ LLM providers through Models.dev, including local models, and it runs as a terminal UI, a desktop app on macOS, Windows and Linux, a mobile app, and an SDK for scripts and CI. You bring the model: an API key, a supported subscription login, OpenCode's pay-per-token Zen service, or the OpenCode Go plan.

Claude Code is made by Anthropic. It runs in the terminal, in VS Code and JetBrains, in a desktop app and on the web, and the docs say all of those surfaces share the same engine, so your CLAUDE.md, settings and MCP servers carry across. It works with a Claude subscription or an Anthropic Console account, and the terminal and IDE versions also support third-party cloud providers.

Codex CLI is OpenAI's equivalent: open source under Apache-2.0, signed in with a ChatGPT plan or an API key, and tuned for OpenAI's models.

So the question is not which one is smarter. They can all run frontier models. It is whether you want freedom of model, or a tool designed hand in hand with one model family.

## How much do OpenCode, Claude Code and Codex CLI cost at the time of writing?

At the time of writing, OpenCode is free with paid model options from $10 a month, Claude Code starts with Claude Pro at $20 a month, and Codex CLI comes with ChatGPT plans starting with limited access on Free and Go.

### OpenCode

- Best for: developers who want to switch between models, use local models, or control costs per token.
- Cost range: the agent is free. OpenCode Go is $10 a month, Go Plus $40 a month and Go Teams $20 per member a month, with shared 5-hour and weekly limits. Zen charges per token with no listed account fee. Or use your own provider keys.
- Pros: MIT licensed, 200+ providers, free models available, parallel agents on one project, desktop and mobile apps, and the homepage says you can log in with ChatGPT Plus or Pro or GitHub Copilot.
- Cons: more choices to make, quality depends heavily on the model you pick, and costs on raw API keys can climb fast on long sessions.

### Claude Code

- Best for: developers who mainly use Claude and want deep features around it.
- Cost range: Pro at $20 a month billed monthly or $17 a month billed annually, Max at $100, Ultra at $200, and Team seats from $25 a month (standard, billed monthly). The Free plan does not include Claude Code. Console API use is billed per token.
- Pros: CLAUDE.md memory, skills, hooks, subagents, MCP, scheduled tasks, IDE extensions, desktop and web sessions, and GitHub Actions for CI.
- Cons: tied to Claude models, usage limits on subscriptions, and heavy users often need Max or Ultra.

### Codex CLI (third option)

- Best for: people already paying for ChatGPT who want an agent included.
- Cost range: Plus at $20 a month, and Pro tiers at $100 (five times Plus usage) and $200 (twenty times Plus usage), as reported when the $100 tier launched in April 2026. OpenAI lists limited Codex access on Free and Go, and Business and Enterprise plans include it too.
- Pros: Apache-2.0 open source, IDE extensions for VS Code, Cursor and Windsurf, a desktop app and Codex cloud tasks on eligible plans.
- Cons: built around OpenAI models, and the plan limits per model are worth reading before you rely on it daily.

## Which one gives you more model choice?

OpenCode, clearly, because model choice is its whole design.

With OpenCode you can run a cheap fast model for search and renames, switch to a frontier model for a hard refactor, and use a local model for code you cannot send to a cloud provider, all in the same tool. The Zen service listed about 40 models at the time of writing, including Claude, GPT and Gemini models, with zero data retention as the default and some exceptions. The Go plan bundles a set of open-weight models such as Kimi and GLM for a flat monthly price.

Claude Code uses Claude models. Within that family you can pick between faster and more capable models, and the terminal and IDE versions can run through supported third-party cloud providers if your company requires it. But you cannot point it at a GPT or Gemini model.

Codex CLI is similar on the OpenAI side, though an API key setup gives more flexibility than the ChatGPT sign-in.

If you care about one model family and want the best experience with it, single-vendor is not a weakness. If you want to compare models on your own codebase, or you are worried about pricing changes from one vendor, OpenCode gives you an exit.

## Which one works better on a real codebase?

On a real codebase the model matters more than the agent, and the features around the agent decide how much supervision you need.

Claude Code has the deepest set of workflow features at the time of writing. CLAUDE.md gives every session your rules, and it can read an AGENTS.md file instead. Hooks run your formatter or tests after each edit. Subagents split a big task into parallel parts. Skills package repeatable workflows such as a review checklist. Those features turn "the agent wrote something" into "the agent wrote something, ran the tests, and fixed what failed".

OpenCode covers the core loop well, and running multiple agents in parallel on the same project is built in. Its SDK makes it easy to script into CI. Because you choose the model, two OpenCode users can have very different experiences, and that is the most common reason people report mixed results.

Codex CLI sits between them, with strong integration into OpenAI's desktop app and cloud tasks if you want to hand off long-running jobs.

> Whatever you pick, commit before every agent session and keep a short rules file in the repo root. OpenCode reads AGENTS.md and falls back to CLAUDE.md when there is none, and Claude Code can read an AGENTS.md, so one file can serve both.

## Can you use your existing subscription with OpenCode?

Partly. At the time of writing the OpenCode homepage says you can log in with ChatGPT Plus or Pro or GitHub Copilot, so those subscriptions can power OpenCode directly.

The homepage does not list a Claude subscription login. For Claude models in OpenCode, plan on an Anthropic API key, which bills per token, or Zen, which listed several Claude models. If you already pay for Claude Pro or Max and mostly use Claude, Claude Code is the natural way to use that subscription.

This matters for cost. A flat subscription is predictable. A pay-per-token key is fair when you use a little, and expensive when an agent loops for an hour on a hard bug. If you go the API key route in any tool, set a monthly spending limit in the provider console before the first session.

The OpenCode Go plan is the middle path: a flat fee for a curated set of models, with the 5-hour limit at 20 percent of the monthly allowance and the weekly limit at 50 percent, according to its docs. Free models stay available after you hit the limit.

## A worked example: one bug, three agents

This is an illustration. Picture a freelance developer with a Next.js app and a failing Stripe webhook: payments succeed, but the order never moves to paid.

In Claude Code on Pro, they open the repo, Claude reads CLAUDE.md, finds the route handler, sees that the code parses the body as JSON before verifying the signature, and fixes it to read the raw text first. A hook runs the tests. The session fits inside the Pro limits.

In OpenCode, they start with a cheap model from the Go plan. It finds the file but suggests turning off signature verification, which would be a security hole. They switch to a frontier model through Zen, get the same correct fix as Claude Code, and pay a few cents in tokens.

In Codex CLI, signed in with ChatGPT Plus, the agent finds the same issue and proposes the right change.

The lesson is not that one agent won. The model and the person reviewing the diff decided the outcome. A cheaper model saved money on easy steps and nearly shipped a bad fix on the hard one.

## Which should you pick?

Pick by what you already pay for and how much you want to manage, not by benchmark headlines.

- A solo founder or freelancer who mostly uses Claude: Claude Code on Pro, moving to Max only if you hit limits every week.
- A developer who wants to compare models or run local models: OpenCode, with the Go plan or your own keys.
- Someone already paying for ChatGPT Plus or Pro: try Codex CLI first, or log in to OpenCode with the same subscription.
- A team with a company Claude plan: Claude Code, since Team and Enterprise seats include it and settings can be shared.
- A team that needs to avoid vendor lock-in or route by cost: OpenCode, since its MIT license and provider list make switching cheap.
- A non-developer who built an app in Lovable or Bolt: any of the three can help, but you need a way to judge the diffs, and a short review by a developer usually costs less than a week of agent loops.

All three are serious, actively developed tools. Trying two of them on the same task in your own repo for a day tells you more than any comparison post.

## When should you hand the code to a person?

When the agent keeps fixing the same bug in different ways, or when you cannot tell whether its change is safe, a human review is cheaper than more sessions.

Coding agents are good at writing code and weaker at knowing when they are wrong. The patterns I see in projects built with OpenCode and Claude Code are similar: auth checks removed to make an error go away, environment variables in client code, and tests deleted rather than fixed. My fix OpenCode page explains how I take over code written by OpenCode, and the same process applies to Claude Code and Codex. The Quick Fix package from $60 (about 2 days) covers one stubborn bug. Fix Plus Features from $200 (about 5 days) covers up to three fixes plus one small feature. Finish and Launch from $600 (about 10 days) suits an app whose core features already work and needs to get to production.

## The bottom line

OpenCode vs Claude Code comes down to freedom of model versus depth around one model. OpenCode is free, open source and works with 200+ providers, with a $10 a month Go plan at the time of writing. Claude Code starts at $20 a month with Pro and gives the most complete set of features around Claude. Codex CLI is the easy choice if you already pay for ChatGPT. Whichever you choose, commit before each session, keep an AGENTS.md or CLAUDE.md in the repo, and review every diff that touches auth, payments or data.`,
  },
];
