// Generated articles, batch 44 (Dec 14 2026). Prices come only from the packages in seo.ts.
// Third-party prices, versions and facts verified on Dec 14 2026 against the pages listed in each post's sources.
import type { Post } from '../seo';

const d = '2026-12-14';

export const postsGen44: Post[] = [
  {
    slug: 'supabase-jwt-expired',
    title: 'Supabase JWT expired: why sessions die, how refresh works and how to fix it in Next.js',
    description: 'Supabase JWT expired or invalid JWT errors explained: access token expiry, autoRefreshToken, SSR cookies with @supabase/ssr, proxy refresh in Next.js and clock skew.',
    date: d,
    keywords: ['Supabase JWT expired', 'Supabase invalid JWT', 'Supabase session refresh Next.js', 'Supabase autoRefreshToken', 'Supabase access token expiry'],
    service: 'fix-ai-built-app',
    shortAnswer: 'A "JWT expired" error from Supabase means your app sent an access token after its expiry time (one hour by default) without first trading the refresh token for a new one. In the browser that usually means the client was created with auto refresh off or more than once, and in Next.js it usually means nothing on the server refreshes the session cookie before your code reads it.',
    takeaways: [
      'Supabase access tokens expire after one hour by default, and refresh tokens never expire but can only be used once.',
      'In the browser, supabase-js refreshes the token for you as long as autoRefreshToken is on and you use one shared client.',
      'In Next.js, the session lives in cookies, and a proxy (formerly middleware) has to refresh it because Server Components cannot write cookies.',
      'Never let a CDN or ISR cache a response that sets an auth cookie, or one user can be signed in as another.',
      'Very short expiry settings and wrong device clocks cause expired token errors that look random.',
    ],
    faqs: [
      { q: 'How long does a Supabase access token last?', a: 'One hour by default, and Supabase recommends keeping it between five minutes and one hour, avoiding anything under two minutes.' },
      { q: 'Do Supabase refresh tokens expire?', a: 'No, they never expire on their own, but each one can only be used once, with a default reuse window of 10 seconds for parallel requests.' },
      { q: 'Should I use getSession or getClaims on the server?', a: 'Use getClaims, which verifies the token signature and expiry, and use getUser when you also need to know that the session was not revoked, for example after a sign out on another device.' },
      { q: 'Why do users get logged out after leaving a tab open overnight?', a: 'Browsers pause the refresh timer in hidden tabs, so the first request after waking can carry an expired token unless you wait for the session check or retry after a refresh.' },
      { q: 'Can Thomas Osayi fix expired session errors in my Supabase app?', a: 'Yes, a single auth refresh bug fits the Quick Fix package from $60, and a broader auth cleanup with a few related bugs fits Fix Plus Features from $200.' },
    ],
    sources: [
      { title: 'User sessions', publisher: 'Supabase Docs', url: 'https://supabase.com/docs/guides/auth/sessions' },
      { title: 'Server-side rendering: advanced guide', publisher: 'Supabase Docs', url: 'https://supabase.com/docs/guides/auth/server-side/advanced-guide' },
      { title: 'JWT Signing Keys', publisher: 'Supabase Docs', url: 'https://supabase.com/docs/guides/auth/signing-keys' },
      { title: 'How to upgrade to version 16 (middleware to proxy)', publisher: 'Next.js', url: 'https://nextjs.org/docs/app/guides/upgrading/version-16' },
    ],
    body: `"JWT expired" is one of those errors that shows up on a Tuesday afternoon for one user, disappears when they refresh, and comes back an hour later for someone else. The app worked in every demo, because demos are short. Real users leave tabs open, close laptops, switch phones and come back hours later, and that is exactly when a Supabase session either refreshes quietly or falls over.
This post is about the session itself: how Supabase access and refresh tokens work, why they expire, and how to make refresh reliable in a browser app and in Next.js with server-side rendering. If your 401 Invalid JWT comes from an edge function, read my post "Supabase edge function errors: CORS, 401 Invalid JWT, missing secrets and timeouts" first. If the error started right after you swapped API keys, "Supabase publishable key vs anon key: what changed and how to migrate your app" covers that side.
## What does "JWT expired" actually mean in Supabase?
It means a request carried an access token whose exp claim is in the past, and the server refused it before your query or policy ran.
A Supabase session has two parts. The access token is a JWT that Postgres, Storage and your row level security policies read to know who the user is. It is short lived on purpose, and Supabase documents a default lifetime of one hour. The refresh token is a long random string the client trades for a new access token and a new refresh token. According to Supabase, refresh tokens never expire on their own but can only be used once.
So "JWT expired" is rarely a problem with the token. It is a problem with timing: something used the old access token after it ran out, instead of refreshing first. You will see it phrased a few ways depending on where it surfaces:
- "JWT expired" in a PostgREST or Storage error body
- "invalid JWT" or a plain 401 when the token is malformed, signed with a key the project no longer trusts, or sent to the wrong project
- a query that suddenly returns zero rows, because the request fell back to the anon role and RLS hid everything
That last one is the sneaky version. Nothing errors, the dashboard just looks empty.
## Why does the browser client not refresh the token on its own?
It usually does, so when it does not, the cause is almost always how the client was created or used.
In supabase-js, autoRefreshToken defaults to true. The client checks the session on a short interval and swaps the refresh token shortly before the access token expires. The common ways AI-built apps break this:
- Creating a new client inside a component or on every request. Each instance keeps its own timer and its own copy of the session, and two instances racing to use the same single-use refresh token can kill the session.
- Setting autoRefreshToken to false because a tutorial did, or because persistSession was turned off and the app now forgets the session on reload.
- Caching the access token in your own state or localStorage key and attaching it to fetch calls by hand, so the stale copy keeps going out after the client has already refreshed.
- Sending the token to your own API route once at page load, then reusing that value for hours.
The fix is boring and reliable. Create one client in a single module, import it everywhere, and when you need the token for a call to your own backend, read it fresh from the client right before the request instead of storing it.
## What happens when the tab sleeps or the laptop closes?
The refresh timer pauses, so the first request after waking can go out with an expired token unless your code waits for the session check.
Supabase documents that in browsers, auto refresh pauses while the tab is hidden and resumes with a session check when the tab becomes visible again. That is good for battery and rate limits, but it creates a short window. A user opens their laptop after lunch, your dashboard fires its data queries on focus, and those queries race the session check.
Two patterns close the gap. First, subscribe to onAuthStateChange and treat the TOKEN_REFRESHED event as the signal to refetch data, rather than refetching on window focus alone. Second, on a 401 from your own API, call refreshSession once and retry the request one time. Do not loop: if the refresh itself fails, the session is gone and the user needs to sign in again, so send them to the login page with a clear message.
> When a refresh fails with a reused or revoked refresh token, do not retry it. Supabase treats reuse outside its short window as a possible theft and ends the whole session, so the right move is a clean sign out and a fresh login.
## Why do sessions expire on the server in Next.js?
Because on the server the session lives in cookies, and a Server Component can read cookies but cannot write the refreshed ones back.
With the @supabase/ssr package, createServerClient stores the session in cookies through the getAll and setAll handlers you pass in. Supabase names the cookie sb-yourprojectref-auth-token and splits large sessions into numbered chunks ending in .0, .1 and so on. When the server client notices the access token has expired, it refreshes and calls setAll with the new cookies.
That works in a Route Handler or a Server Action, which can set cookies. A Server Component cannot, so a refresh triggered while rendering a page has nowhere to go. The next request arrives with the same expired cookie, the server refreshes again with a refresh token that was already used, and eventually the session is revoked. From the user side it looks like being logged out at random.
The standard answer is a request interceptor that runs before rendering. In Next.js 16 the middleware file convention was renamed to proxy, so the file is proxy.ts at the project root (or inside src) and the exported function is named proxy. It creates a server client, calls supabase.auth.getClaims() so the session is checked and refreshed, and copies any updated cookies onto the response. If your proxy never seems to run, my post "Next.js middleware not running? proxy.ts in Next.js 16, file location, matcher and runtime fixes" walks through the usual causes.
## Which auth call should the server trust?
Use getClaims to authorize a request and getUser when you must know the session is still alive, and never trust getSession alone on the server.
getSession reads whatever is in the cookie. On the server, that cookie came from the browser, so treating it as proof of identity is a mistake. Supabase documents that getClaims verifies the token signature and expiry, which is enough to authorize most requests. With the newer asymmetric signing keys, that check happens locally against the project's public keys instead of a round trip to the Auth server.
There is one gap worth knowing. An access token that has not expired stays valid even if the session behind it was ended, for example by a sign out on another device or a password change. Supabase says getUser is the only way to detect that on the server, because it asks the Auth server directly. I use getClaims in the proxy and in most pages, and getUser in the few places where a stale session matters: account settings, billing actions and admin tools.
## Can caching hand one user another user's session?
Yes, if a CDN or ISR caches a response that includes a Set-Cookie header from a token refresh, and Supabase calls this out directly in its SSR guide.
Picture a page that refreshes the session during render and then gets cached. The cached copy now carries a Set-Cookie for whoever triggered it, and the next visitor receives that cookie. Supabase gives specific guidance:
- Do not enable ISR on routes that read auth or refresh sessions. In Next.js, mark them dynamic, for example with export const dynamic = 'force-dynamic'.
- From @supabase/ssr v0.10.0, the library passes Cache-Control, Expires and Pragma headers to your setAll handler so you can apply them to the response.
- Otherwise, set Cache-Control: private, no-store on any route that touches auth.
- On Vercel with Fluid compute, create the Supabase client inside the request handler, not at module scope, so instances are never shared between requests.
I check this on every Next.js and Supabase app before launch, because the bug only appears under real traffic.
## Should I change the JWT expiry setting?
Usually no, because the default one hour is right for most apps and short values cause more expired errors, not fewer.
Supabase recommends access token lifetimes between five minutes and one hour, says values above one hour are generally discouraged, and warns against anything below two minutes. The reason is clock skew. Their docs note that servers can be off by tens of seconds and user devices by minutes or even hours. With a two minute token, a phone whose clock runs three minutes fast thinks every token is already expired the moment it arrives.
If you want sessions to end sooner for security, use the session controls rather than a tiny JWT lifetime. Supabase offers time boxed sessions and inactivity timeouts on the Pro plan at the time of writing, and those are enforced at the next refresh rather than instantly. Combine that with getUser on sensitive routes and you get tighter control without breaking normal browsing.
## Did rotating signing keys cause my invalid JWT errors?
It can, if anything in your stack verifies tokens against the old legacy secret or you revoked a key before existing tokens ran out.
Supabase now supports JWT signing keys with asymmetric algorithms. Rotating to a new key is designed to be gentle: Supabase says non-expired access tokens keep being accepted, so nobody is signed out. Revoking is the risky step. Their docs say to wait at least one hour and fifteen minutes after rotation (with the default one hour expiry) before revoking the legacy JWT secret, unless you are responding to an incident. Public keys are served from the project's JWKS endpoint and cached for up to about 20 minutes across layers, so a brand new key can take a little time to be trusted everywhere.
Where I see breakage is custom code. A backend that verifies tokens with the old HS256 secret, a third-party service configured with that secret, or an edge function with JWT verification still pointed at the legacy setup will all start returning invalid JWT after rotation, even though Supabase itself is fine.
## A worked example: the dashboard that logged people out after lunch
Here is an illustration based on a common pattern, not a specific client. A small scheduling app is built in Lovable, then moved to Next.js. Staff report being kicked to the login screen every afternoon.
Looking at the code, there are three problems stacked together. The browser code creates a new Supabase client in four different components. There is no proxy.ts, so pages refresh the session inside Server Components where the new cookies are thrown away. And the dashboard route has export const revalidate = 60 left over from a template, so it is being cached.
The fix takes an afternoon: one shared browser client, a proxy that calls getClaims and writes cookies to the response, the dashboard marked dynamic with private, no-store headers, and a TOKEN_REFRESHED listener that refetches data after the tab wakes. Then I test it the slow way, by setting a short expiry on a staging project and leaving tabs open, because a quick click-through never reproduces this bug.
![The creator sign-in screen I built for TheHoopGang portal, where sessions have to survive long gaps between visits](/shots/hoopgang-login.jpg)
Get help when the errors only happen in production, involve cookies and caching together, or when your attempts to fix them made users get logged out more often. Session bugs are hard to see because they depend on time, and AI tools tend to fix them by adding another client or another manual refresh, which makes the race worse. If one clear bug is behind it, my Quick Fix package from $60 covers it in about two days. If the auth setup needs a cleanup across the browser client, proxy and caching, Fix Plus Features from $200 fits better. If you are on Lovable specifically, my "fix your Lovable app" page explains how I take over a project.
## The bottom line
Supabase access tokens are meant to expire, and the fix for "JWT expired" is making refresh reliable, not making tokens last forever. Use one browser client with auto refresh on, refetch after TOKEN_REFRESHED, refresh sessions in proxy.ts in Next.js 16, verify with getClaims and check getUser where revocation matters, and keep every auth response out of shared caches. Leave the expiry at its default unless you have a strong reason, and be careful when revoking old signing keys.`,
  },
  {
    slug: 'nextjs-page-not-updating-after-deploy',
    title: 'Next.js page not updating after deploy or after saving data? Fix caching in Next.js 16',
    description: 'Next.js page not updating after a deploy or a database change? How caching works in Next.js 16: use cache, revalidateTag, updateTag, revalidatePath, ISR and fetch.',
    date: d,
    keywords: ['Next.js page not updating', 'Next.js stale data after deploy', 'Next.js 16 updateTag vs revalidateTag', 'Next.js revalidatePath not working', 'Next.js use cache'],
    service: 'fix-ai-built-app',
    shortAnswer: 'A Next.js page that will not update is almost always being served from a cache: a statically prerendered page, a cached function or fetch, or the client router cache. In Next.js 16, find which layer is holding the old data, then invalidate it with updateTag or revalidateTag after a change, or make the route dynamic if it should never be cached.',
    takeaways: [
      'In Next.js 16, fetch is not cached by default, but a route with no request-time APIs is still prerendered at build time, so its data is frozen until something revalidates it.',
      'With Cache Components enabled, caching is explicit through the use cache directive, cacheLife and cacheTag.',
      'updateTag expires a tag immediately and only works in Server Actions, while revalidateTag with the max profile serves stale data while it refreshes in the background.',
      'revalidateTag now needs a second argument, and the single-argument form is deprecated.',
      'The x-nextjs-cache response header tells you whether a page came from the cache.',
    ],
    faqs: [
      { q: 'Why does my Next.js page show old data after I update the database?', a: 'The page or the function that reads the data is cached, and nothing in your save code told Next.js to invalidate it, so call updateTag or revalidatePath in the Server Action that saves.' },
      { q: 'Is fetch cached by default in Next.js 16?', a: 'No, caching is opt-in, but a route without request-time APIs is prerendered during next build, so a fetch on that route runs once at build time.' },
      { q: 'What is the difference between updateTag and revalidateTag?', a: 'updateTag expires cached data immediately so the next request waits for fresh data, and it only works in Server Actions, while revalidateTag with the max profile marks data stale and refreshes it in the background and also works in Route Handlers.' },
      { q: 'Why does revalidateTag work locally but not in production?', a: 'When you run several instances with the default file system cache, on-demand revalidation only clears the instance that received the call, so you need a shared cache handler or a platform that coordinates it.' },
      { q: 'Can Thomas Osayi fix stale pages in my Next.js app?', a: 'Yes, one stale page or one missing revalidation fits the Quick Fix package from $60, and a full caching cleanup across several routes fits Fix Plus Features from $200.' },
    ],
    sources: [
      { title: 'Revalidating', publisher: 'Next.js Docs', url: 'https://nextjs.org/docs/app/getting-started/revalidating' },
      { title: 'updateTag', publisher: 'Next.js Docs', url: 'https://nextjs.org/docs/app/api-reference/functions/updateTag' },
      { title: 'fetch', publisher: 'Next.js Docs', url: 'https://nextjs.org/docs/app/api-reference/functions/fetch' },
      { title: 'How to implement Incremental Static Regeneration (ISR)', publisher: 'Next.js Docs', url: 'https://nextjs.org/docs/app/guides/incremental-static-regeneration' },
      { title: 'How to upgrade to version 16', publisher: 'Next.js Docs', url: 'https://nextjs.org/docs/app/guides/upgrading/version-16' },
    ],
    body: `You change a price in the database, reload the page, and the old price is still there. Or you deploy a fix, open the site, and nothing changed. Next.js is not broken. It is doing what it was told: serving a copy it made earlier, because serving copies is how it stays fast.
The hard part is that there are several copies, kept in different places, and each one needs a different fix. This post walks through them in the order I check them on Next.js 16 apps, including ones generated by v0, Bolt or Cursor and then deployed to Vercel. If your problem is a deploy that fails rather than one that looks stale, start with "Vercel build failed? The most common Next.js deploy errors and fixes" instead.
## Why is my Next.js page not updating?
Because some layer is returning a cached copy, and nothing you did since then told that layer to throw the copy away.
There are four places stale data usually comes from:
- The prerendered page. During next build, Next.js renders every route it can and stores the HTML and data. If a route reads data but uses no request-time APIs like cookies, headers or searchParams, it is treated as static, and the data you see is the data from build time.
- Cached functions and fetch calls. With Cache Components, anything inside a use cache scope is stored and reused. Without it, a fetch marked force-cache or a value wrapped in unstable_cache does the same.
- The client side cache in the browser. The router keeps route data for prefetched links and back and forward navigation, so clicking around inside the app can show what was loaded earlier.
- A CDN or proxy in front of your app that caches by its own rules.
The first question is never "how do I disable caching". It is "which of these four is it". Disabling everything works, but you give up the speed that made Next.js worth using.
## How do I tell which cache is serving the old data?
Check the x-nextjs-cache response header, compare a hard reload with in-app navigation, and look at how the route reads its data.
Open your browser dev tools, go to the Network tab, reload the page and select the document request. The Next.js ISR guide documents the x-nextjs-cache header with four values: HIT means it came from the cache, STALE means it came from the cache while a refresh runs in the background, MISS means it was rendered fresh, and REVALIDATED means it was regenerated by on-demand revalidation. If you see HIT on a page that should be live, the server cache is your problem.
Next, test navigation. If a hard reload shows the new data but clicking a link inside the app shows the old data, the client cache is involved. If both show old data, it is on the server or the CDN.
Finally, run next build and next start locally. The docs recommend this for testing caching behavior, and setting NEXT_PRIVATE_DEBUG_CACHE=1 in your .env makes the server log cache hits and misses. Development mode behaves differently, so a bug you cannot reproduce with next dev is not proof that it is fixed.
> Next.js keeps fetch responses across hot reloads in development, even uncached ones, so stale data in next dev after editing code can be the HMR cache. A full page reload clears it.
## What changed about caching in Next.js 16?
Caching became explicit: with the cacheComponents option, nothing is cached unless you mark it with use cache, and the old experimental flags are gone.
The Next.js 16 upgrade guide lists the key changes. The experimental dynamicIO and useCache flags were removed in favor of a top-level cacheComponents: true setting in next.config.ts. cacheLife and cacheTag are stable, so the unstable_ prefixes are no longer needed. revalidateTag now requires a second argument with a cacheLife profile, and the single-argument form is deprecated and produces a TypeScript error. updateTag and refresh are new.
For fetch, the docs say caching is opt-in. The default, which the docs call auto no cache, fetches on every request in development, but fetches once during next build if the route is prerendered. That is the source of a lot of confusion: the fetch is not cached, yet the page that contains it is.
One warning before you flip the switch. The upgrade guide says enabling cacheComponents is not a rename-only change and can surface build errors for uncached data outside a Suspense boundary. If your app is on the previous model and works, you can fix staleness with the tools below without migrating.
## How do I make a page update right after a user saves something?
Call updateTag with the tag on the data you changed, inside the Server Action that saves it.
This is the read-your-own-writes case: a user edits their profile and expects to see the edit. The pattern has two halves. Where you read the data, tag it:
- with Cache Components, put use cache at the top of the data function, then call cacheTag('products') inside it
- on the previous model, pass next: { tags: ['products'] } to fetch
Where you write the data, in the Server Action, call updateTag('products') after the database update. The Next.js docs say updateTag immediately expires the cached data, so the next request waits for fresh data instead of getting the stale copy. It also re-renders the current route and clears the client cache of prefetched routes.
updateTag only works in Server Actions. Calling it in a Route Handler throws. If your save goes through an API route, which is common in apps generated by AI tools, either move the save into a Server Action or use revalidateTag there. My post "Next.js Server Actions not working? Causes and fixes for Next.js 16" helps if the action itself is the problem.
## When should I use revalidateTag or revalidatePath instead?
Use revalidateTag with the max profile when a short delay is fine, and revalidatePath when you do not know which tags a route uses.
The docs describe revalidateTag(tag, 'max') as stale-while-revalidate: the next visitor still gets the cached copy immediately, and fresh content is generated in the background. That suits a blog post, a product catalog or anything updated by a CMS. It works in both Server Actions and Route Handlers, which makes it the right tool for webhooks. A CMS that calls your /api/revalidate route on publish is the classic case.
revalidatePath('/pricing') invalidates all cached data for one route. It is the blunt option. The docs recommend tags where possible because they target server cached data more precisely and do not over-invalidate. I still use revalidatePath when a page is assembled from many sources and tagging all of them would be busywork.
There is a subtle difference that trips people up. With a nonzero expire such as 'max', revalidateTag in a Server Action marks data stale but does not re-render the current page or clear the client cache. So the user who clicked save may still see the old value. If they need to see it instantly, that is updateTag.
## Why does the page update on reload but not when I navigate?
Because the client router kept the earlier route data, and only a server invalidation from a Server Action or a refresh clears it.
Next.js 16 overhauled prefetching and navigation, and the browser keeps prefetched route data so links feel instant. After a mutation, that data can be out of date. The tools for this:
- updateTag in a Server Action re-renders the current route and clears prefetched routes and back and forward data.
- refresh, imported from next/cache, refreshes the client router from inside a Server Action, which is handy when you changed data that has no tag, like a notification count in the header.
- router.refresh in a client component asks the server for a fresh render of the current route.
If you update data from the client directly, for example with a Supabase or Firebase call that skips your server entirely, Next.js has no idea anything changed. Either route the write through a Server Action or refetch on the client after it succeeds.
## Why did my deploy not change the page?
Usually it did, and you are looking at a cached copy in the browser or a CDN, or the deploy built from a different branch or commit than you think.
A new deployment runs next build again, which prerenders static pages with whatever data is available at build time. When a deploy seems to change nothing, I check in this order. Is the domain pointed at the deployment you just made, or at an older one? Did the build pick up the commit you expect? Is there a CDN or proxy, such as Cloudflare in front of Vercel, caching HTML by its own rules? And is the browser showing a cached page, which a private window rules out?
Self-hosting adds one more trap. The ISR guide notes that with multiple instances, the default file system cache is per instance, so on-demand revalidation only clears the instance that received the call. Two servers behind a load balancer will disagree until you add a shared cache handler.
## A worked example: the menu that would not change
Here is an illustration, not a client story. A restaurant site built with v0 shows a menu from a database. The owner updates a price in an admin page, and the public menu keeps the old price for days.
The menu page reads data with a plain fetch and uses no cookies or headers, so Next.js prerendered it at build time. The admin page saves through a Route Handler with no revalidation at all. Nothing ever invalidated the menu.
The fix is small. I tag the menu data function with cacheTag('menu') and a long cacheLife, move the save into a Server Action, and call updateTag('menu') after the update. The admin sees the new price instantly. If the owner also edits prices from a third-party tool that can send webhooks, a Route Handler calls revalidateTag('menu', 'max'), and the next visitor after the refresh sees it. The menu stays fast and static between edits.
## Should I just make everything dynamic?
Only for pages that are truly per-user or change on every request, because blanket dynamic rendering costs speed and server time.
Dashboards behind login, carts and anything reading cookies are dynamic anyway. Marketing pages, blogs, menus and product listings should stay cached and get invalidated when content changes. On the previous model, export const dynamic = 'force-dynamic' or fetch with cache: 'no-store' makes a route dynamic. With Cache Components, simply leaving data outside use cache keeps it dynamic. Mixed approaches, like a static page with one dynamic widget inside a Suspense boundary, give you both.
If you are stuck between the two models or the app was generated with patterns from older Next.js versions, I can untangle it. A single stale page fits my Quick Fix package from $60, and a caching cleanup across several routes fits Fix Plus Features from $200.
## The bottom line
A Next.js page that will not update is a cache doing its job without being told the data changed. Find the layer first with the x-nextjs-cache header and a hard reload versus navigation test. Then tag your reads, call updateTag from Server Actions when users need to see their own changes, use revalidateTag with 'max' from webhooks and Route Handlers when a short delay is fine, and keep revalidatePath for routes you cannot tag. Make pages dynamic only when they really are.`,
  },
  {
    slug: 'firebase-auth-invalid-credential',
    title: 'auth/invalid-credential in Firebase: why it appears for wrong passwords and how to fix it',
    description: 'auth/invalid-credential Firebase errors explained: email enumeration protection, Google sign-in setup, authorized domains, the emulator and better error messages.',
    date: d,
    keywords: ['auth/invalid-credential Firebase', 'Firebase invalid-credential wrong password', 'INVALID_LOGIN_CREDENTIALS Firebase', 'Firebase email enumeration protection', 'Firebase auth/user-not-found not working'],
    service: 'fix-ai-built-app',
    shortAnswer: 'Firebase returns auth/invalid-credential for an email and password sign-in when email enumeration protection is on, which it is by default for projects created on or after September 15, 2023. It deliberately hides whether the email or the password was wrong, so your app should show one honest message and offer a password reset, not try to recover the old error codes.',
    takeaways: [
      'With email enumeration protection on, Firebase returns INVALID_LOGIN_CREDENTIALS instead of separate user-not-found and wrong-password errors.',
      'Protection is on by default for Firebase projects created on or after September 15, 2023, and Google recommends it for all projects.',
      'For Google and other providers, the same code can mean a stale or mismatched OAuth credential, so check the provider setup and authorized domains.',
      'The Auth emulator has its own users, so accounts from production do not exist there.',
      'The right user message is one generic line plus a reset password link, not a guess about which field was wrong.',
    ],
    faqs: [
      { q: 'Why does Firebase return invalid-credential instead of wrong-password?', a: 'Email enumeration protection merges wrong password and unknown email into one error so attackers cannot test which addresses have accounts.' },
      { q: 'Should I turn off email enumeration protection?', a: 'Generally no, because Google recommends it on all projects, and the better fix is an error message that does not need to know which field was wrong.' },
      { q: 'How do I check if an email is registered with Firebase now?', a: 'With protection on, fetchSignInMethodsForEmail no longer returns sign-in methods, so design flows that do not depend on it, such as always offering sign in and password reset.' },
      { q: 'Can Google sign-in return auth/invalid-credential?', a: 'Yes, when the credential you pass to signInWithCredential is expired, malformed or issued for a different OAuth client than the one configured in Firebase.' },
      { q: 'Can Thomas Osayi fix Firebase sign-in errors in my app?', a: 'Yes, one broken sign-in path fits the Quick Fix package from $60, and reworking the whole login, sign-up and reset flow fits Fix Plus Features from $200.' },
    ],
    sources: [
      { title: 'Enable or disable email enumeration protection', publisher: 'Google Cloud Identity Platform', url: 'https://docs.cloud.google.com/identity-platform/docs/admin/email-enumeration-protection' },
      { title: 'Authenticate Using Google with JavaScript', publisher: 'Firebase Docs', url: 'https://firebase.google.com/docs/auth/web/google-signin' },
      { title: 'Firebase Authentication FAQ and troubleshooting', publisher: 'Firebase Docs', url: 'https://firebase.google.com/docs/auth/faq-and-troubleshooting?hl=en' },
      { title: 'firebase.auth.Error reference', publisher: 'Firebase Docs', url: 'https://firebase.google.com/docs/reference/js/v8/firebase.auth.Error.md.txt' },
    ],
    body: `Your login form used to say "No account with that email" or "Wrong password". Now every failed sign-in says the same thing, and your code that checked for auth/user-not-found never runs. Somebody on the team suspects Firebase is broken. It is not. Firebase changed what it tells you on purpose, and most AI-generated login code was written for the old behavior.
This post covers why auth/invalid-credential shows up, the other situations that produce the same code, and how to give users a message that is honest and still helpful. It is about the sign-in step only. If users sign in fine but then cannot read data, that is a rules problem covered in "FirebaseError: Missing or insufficient permissions in Firestore: 7 causes and the fix for each". If sign-in fails with auth/unauthorized-domain, read "Firebase auth/unauthorized-domain: how to fix it on Vercel, previews and custom domains".
## Why does Firebase say invalid-credential for a wrong password?
Because email enumeration protection merges "wrong password" and "no such user" into one error so nobody can learn which emails have accounts.
Email enumeration is an attack where someone types a list of addresses into your login or sign-up form and reads the replies. If the reply for a real account differs from the reply for a fake one, the attacker has a list of your users to phish or target with password guessing. Google's Identity Platform docs explain that without protection, a sign-in with an unknown email returns EMAIL_NOT_FOUND, which is exactly that leak.
With protection on, invalid sign-in attempts return INVALID_LOGIN_CREDENTIALS from the server. The Firebase web SDK surfaces that to your code as auth/invalid-credential (some older SDK versions and setups show it as auth/invalid-login-credentials). Your catch block that branches on auth/user-not-found and auth/wrong-password never matches, so the user sees a generic fallback or, worse, nothing at all.
Note what protection does not hide: sign-up with an existing email still returns EMAIL_EXISTS, so your registration form can still say the account exists.
## Is email enumeration protection on for my project?
If your Firebase project was created on or after September 15, 2023, it is on by default, and older projects keep their old behavior until someone enables it.
That date explains a common confusion: the same login code behaves differently in two projects, usually an old production project and a newer staging one. To check, open the Firebase console, go to Authentication, then Settings, then User account management under User actions. The checkbox is labelled "Email enumeration protection (recommended)". Google's docs also describe the REST setting behind it, emailPrivacyConfig.enableImprovedEmailPrivacy, if you manage config in code.
Turning it on changes more than the error code. The docs list these side effects:
- fetchSignInMethodsForEmail no longer returns the list of sign-in methods for an address, so any "check if this email exists first" step stops working.
- Users must verify a new email address before changing to it.
- Linking anonymous users with an email fails on older SDKs (Web before 10.6.0), so update the SDK if you use anonymous accounts.
## Should I turn email enumeration protection off?
Generally no: Google recommends it on all projects, and turning it off to get nicer error messages trades a real security property for a cosmetic one.
I understand the temptation. A message that says "wrong password" feels friendlier. But that friendliness is the leak, and the users who benefit most from protection are the ones who reused a password somewhere else. Two-step login screens that ask for the email first and then branch on whether it exists are the main casualty, and those were always leaking.
There are narrow cases where teams decide differently, such as an internal tool where every user is known. That is a product decision, not a bug fix. For any public app, keep it on and change the UI instead.
> If your login screen checks whether an email exists before showing the password field, that check is now dead code with protection on. Replace it with one screen that asks for email and password together and always offers a reset link.
## What else returns auth/invalid-credential?
Provider sign-ins that pass a bad credential, such as an expired or mismatched Google ID token, produce the same code, so do not assume it is always a wrong password.
The code literally means "the credential you gave me is not valid", and email plus password is only one kind of credential. Others:
- signInWithCredential with a Google ID token that has expired, was issued for a different OAuth client ID, or is not an ID token at all. Firebase's Google sign-in docs show the flow: build a credential with GoogleAuthProvider.credential(idToken), then call signInWithCredential(auth, credential).
- A native app or Expo build using a client ID from a different Firebase or Google Cloud project than the one your web config points at.
- A credential saved from an earlier attempt and reused much later, for example a pending credential from an account-exists-with-different-credential flow kept in storage too long.
If the error appears only for Google sign-in, log which client ID issued the token and compare it with the Google provider settings in the Firebase console. Mismatched projects are the most common cause I find in AI-generated code, because tools copy config from one environment into another.
## Is my Google sign-in configured correctly?
Check three things: the Google provider is enabled in the console, your domain is on the authorized domains list, and your authDomain matches where the auth handler runs.
Firebase's docs describe enabling Google under the Sign-in method tab in Authentication and saving. Authorized domains are a separate list in Authentication settings. Firebase says you must authorize the domains that its servers can redirect to or accept requests from, and that authorizing a domain allows any path and port on it. Missing domains usually produce auth/unauthorized-domain rather than invalid-credential, but I check both together because they break at the same moments: a new custom domain, a Vercel preview URL, or a move from localhost.
If you use a custom auth domain, the Google sign-in docs say to add it to the authorized domains list, register its /__/auth/handler redirect URL with your OAuth client, and set it as authDomain when you initialize Firebase. Skipping any one of the three produces errors that look unrelated. For the wider setup in a Next.js app, my post "Firebase Authentication in the Next.js App Router: how to do it properly" covers the full flow.
## Why does sign-in work in production but fail with the emulator, or the reverse?
Because the Auth emulator keeps its own user list, so an account that exists in production does not exist in the emulator, and vice versa.
When you call connectAuthEmulator, every sign-in goes to the local emulator, not to your real project. The test account you made last month in production is not there, and with protection on you get auth/invalid-credential instead of a clear "no such user". The reverse happens too: a developer creates accounts in the emulator, then a production build accidentally still points at the emulator, or a staging build points at production.
The fix is to make the environment obvious. I log which project ID and whether the emulator is connected at startup in development, and I keep emulator seed data in the repo so every developer has the same test users. Gate connectAuthEmulator behind an explicit environment variable rather than a hostname check, which breaks on preview URLs.
## How do I show users a good error message now?
Show one honest message that covers both cases, offer a password reset right there, and handle the other codes separately.
Here is the copy I use: "That email and password do not match an account. Check for typos or reset your password." It is true in both cases, it tells the user what to try, and it leaks nothing. Then handle the codes that still deserve their own message, which Firebase's error reference describes:
- auth/too-many-requests: requests are blocked due to unusual activity, so ask the user to wait or reset their password.
- auth/network-request-failed: a network problem, so suggest checking the connection and trying again.
- auth/user-disabled: the account was disabled by an admin, so point them to support.
- auth/operation-not-allowed: the provider is not enabled in the console, which is a bug for you, not the user.
Keep the reset flow just as quiet. Say "If an account exists for that email, we sent a reset link" whether or not it does. And log the raw error code to your error tracker so you can still debug, without showing it to users.
## A worked example: the booking app with three login bugs
This is an illustration, not a client. A small studio has a booking app built with an AI tool on Firebase. Customers complain that the login says "Something went wrong" for typos, and Google sign-in fails on the new custom domain.
In the code, the catch block only handles auth/user-not-found and auth/wrong-password and falls through to a generic message. The project is new, so protection is on. The Google flow passes an ID token from a web client ID belonging to an old test project. And the custom domain is missing from authorized domains.
The fix: one combined message with a reset link, the Google provider pointed at the right OAuth client, the domain added, and a startup log showing the project ID. I tested each path in an incognito window on the live domain, because cached sessions hide sign-in bugs.
![NOM, the React Native, Expo and Firebase food discovery app I built at LMU Tech and Digital Ventures, with an 11-screen onboarding flow](/work/nom-poster.jpg)
## When should you get help?
Get help when the error appears only on one platform or domain, involves more than one Firebase project, or when your login, sign-up and reset flows all disagree with each other.
Most of these fixes take hours, not days, once you know where to look. One broken sign-in path fits my Quick Fix package from $60. Reworking the login, sign-up and reset screens together, plus provider setup, fits Fix Plus Features from $200. Before launch, it is worth running through "Firebase best practices: the 2026 pre-launch checklist (rules, costs, App Check)" as well, since login is only the front door.
## The bottom line
auth/invalid-credential for an email and password sign-in is Firebase protecting your users, not a bug. Projects from September 15, 2023 onward have email enumeration protection on by default, so stop branching on user-not-found and wrong-password, show one honest message with a reset link, and handle throttling, network and disabled accounts separately. When the same code shows up for Google sign-in, check the OAuth client, authorized domains, authDomain and whether you are talking to the emulator.`,
  },
  {
    slug: 'figma-make-vs-lovable',
    title: 'Figma Make vs Lovable: pricing, backend, code export and which one to build in',
    description: 'Figma Make vs Lovable compared: pricing and AI credits, backend and Supabase, publishing, GitHub sync and code export, and when to move to code a developer owns.',
    date: d,
    keywords: ['Figma Make vs Lovable', 'Figma Make pricing', 'Lovable pricing', 'Figma Make export code', 'Figma Make or Lovable for MVP'],
    service: 'fix-ai-built-app',
    shortAnswer: 'Pick Figma Make if your team already designs in Figma and you need interactive prototypes or simple published apps close to your designs. Pick Lovable if you are building an app with real users, logins and data, because it has a built-in backend and two-way Git sync, while Figma Make pushes code to GitHub one way and relies on Supabase for a backend.',
    takeaways: [
      'At the time of writing, Lovable Pro is $25 a month with 100 monthly credits, and Figma lists a Professional Full seat at $16 a month with 3,000 monthly AI credits.',
      'Figma Make pushes code to GitHub one way, so edits made in the repo are overwritten on the next push, while Lovable syncs both ways.',
      'Lovable includes a built-in backend, and Figma Make uses Supabase for logins and stored data.',
      'Both let you take the code with you, but moving off Lovable Cloud only maps cleanly to Supabase.',
      'Move to a codebase a developer owns once real users, payments or private data depend on the app.',
    ],
    faqs: [
      { q: 'Is Figma Make cheaper than Lovable?', a: 'For a designer who already pays for a Figma Full seat, Make is included in that seat, while Lovable is a separate subscription starting at $25 a month for Pro at the time of writing.' },
      { q: 'Can I export code from Figma Make?', a: 'Yes, you can download a zip of the code or push it to a GitHub repository that Make creates, but the push is one way and changes in GitHub do not sync back.' },
      { q: 'Does Lovable have two-way GitHub sync?', a: 'Yes, Lovable commits its changes to your linked repository and picks up commits pushed to the synced branch, on all plans for github.com.' },
      { q: 'Can I move a Figma Make prototype into Lovable?', a: 'There is no direct import between them, so the practical route is to take the downloaded React code or the designs and rebuild the app logic in the new tool or in a regular codebase.' },
      { q: 'Can Thomas Osayi take over a Figma Make or Lovable app?', a: 'Yes, if the core features already work, the Finish and Launch package from $600 covers moving it to a repo you own, fixing what is broken and deploying it on your domain.' },
    ],
    sources: [
      { title: 'How Figma AI credits work', publisher: 'Figma Help Center', url: 'https://help.figma.com/hc/en-us/articles/33459875669015-How-Figma-AI-credits-work' },
      { title: 'Figma Make FAQs', publisher: 'Figma Help Center', url: 'https://help.figma.com/hc/en-us/articles/31722591905559-Figma-Make-FAQs' },
      { title: 'Push from Figma Make to GitHub', publisher: 'Figma Help Center', url: 'https://help.figma.com/hc/en-us/articles/35463818346647-Push-from-Figma-Make-to-GitHub' },
      { title: 'Lovable pricing', publisher: 'Lovable', url: 'https://lovable.dev/pricing' },
      { title: 'Deployment, hosting, and ownership options with Lovable', publisher: 'Lovable Documentation', url: 'https://docs.lovable.dev/tips-tricks/deployment-hosting-ownership' },
    ],
    body: `Figma Make and Lovable both turn a prompt into a working web app, and from the first screen they look like the same product. They are not built for the same person. Figma Make lives inside a design tool and starts from your frames and components. Lovable lives on its own and starts from a description of an app, with a database and logins behind it.
I fix and finish apps from both, so this comparison focuses on what matters after the first demo: what each costs at the time of writing, where your data lives, what you can export, and when it is time to move the project into a codebase a developer owns. If you are also weighing Bolt or v0, my post "Lovable vs Bolt vs v0 for a startup MVP: which one to use" covers those. If you already have a Figma Make app that is stuck, my "fix your Figma Make app" page is the shorter read.
## What is the real difference between Figma Make and Lovable?
Figma Make is a design-first prototyping and app tool inside Figma, and Lovable is an app builder with its own backend, hosting and Git sync.
In Figma Make you can attach a frame or component from a design file and ask for it to become interactive. The output is React code you can open in a built-in code editor, and Figma's own help examples describe apps built with React and TypeScript. Publishing gives the app a public URL or keeps it within your organization. For login and stored data, Figma's docs point you to connecting Supabase.
Lovable starts from a chat. It builds the frontend and a backend together, including database, auth and storage through Lovable Cloud or your own Supabase project. Lovable's docs say apps created from May 13, 2026 use TanStack Start, with server code, while older ones use React and Vite. It syncs to GitHub, GitLab or Bitbucket in both directions.
The short version: Make is strongest where the design is the hard part. Lovable is strongest where the app logic is the hard part.
## How do Figma Make and Lovable compare, option by option?
They overlap on prompt-to-app, but they differ on cost model, backend, code workflow and who can comfortably use them.
### Figma Make
- Best for: product designers and teams already on Figma who need clickable, realistic prototypes, landing pages or simple internal tools that match their designs.
- Cost range: Make is included with Figma seats. At the time of writing, Figma's Professional page lists a Full seat at $16 a month, and Figma's help center lists 3,000 monthly AI credits for a Professional Full seat (3,500 on Organization, 4,250 on Enterprise, 500 on Starter and on Dev, Collab and View seats). Credits reset monthly and do not roll over. Figma's guidance as of February 2026 puts generating an app from scratch at roughly 100 or more credits.
- Pros: works directly from your design system and frames, no second subscription for designers, publishing with custom domains on paid plans (Figma lists 10 on Professional), and a one-click push to a GitHub repository.
- Cons: the GitHub push is one way, so edits made in the repo are overwritten on the next push, and pushes always go to the default branch. No built-in backend, so real data means wiring up Supabase. Figma's FAQ notes there is no SEO customization in published apps. Only Full seats can publish and share.
### Lovable
- Best for: founders and small teams building an MVP with sign-up, a database and user accounts, who want hosting handled for them.
- Cost range: at the time of writing, Lovable lists Free at $0, Pro at $25 a month and Business at $50 a month, each paid plan with 100 monthly credits, plus Enterprise pricing. Lovable's docs describe 5 daily build credits on top, a monthly cap of 30 on Free, and monthly grants for Cloud and AI usage. Unused monthly credits roll over for a limited time while you stay subscribed.
- Pros: built-in backend, auth and storage, two-way Git sync on all plans for github.com, code that you own and can host elsewhere, and a mature workflow for full apps rather than screens.
- Cons: credits drain quickly in bug-fix loops (my post "Lovable credits running out? Why bugs burn them and what to do next" covers why), and Lovable's docs say its built-in backend can only move to managed or self-hosted Supabase, not to plain Postgres. The zip download needs a paid plan.
## What does each one actually cost for a small project?
For a designer already on a Full seat, Figma Make adds no new bill until credits run out, while Lovable is a separate subscription that usually starts at Pro.
Credits are the real cost in both, and they are not comparable one to one. Figma credits are spent per AI action, and Figma says Make's usage varies because it is agentic. Lovable credits are spent per message or build, with separate grants for Cloud and AI usage inside your app.
What I see in practice is that the first version is cheap in either tool, and the expense arrives in the last stretch, when you are chasing bugs with prompts. Figma lets admins buy extra credits by subscription or pay as you go. Lovable lets you upgrade or top up. Either way, if you are spending more each month on prompts than a few hours of a developer would cost, the tool has stopped being the cheap option.
> Before you burn another month of credits on the same bug, export the code and have a developer look once. A single clear bug often takes less time to fix by hand than it takes to describe to an AI tool for the fifth time.
## Which one handles a real backend better?
Lovable, because it ships with a backend and a clearer path to Supabase, while Figma Make depends on you connecting Supabase and wiring it up.
Figma's docs describe Supabase as the way to give a Make app logins and stored data such as accounts and posts. That works, but you are responsible for the schema and the row level security policies that keep one user out of another user's data. A prototype that only looks real can quietly let every visitor see everything. My post "Is your Lovable or Bolt app leaking data? Check Supabase row level security" applies to Make apps on Supabase too.
Lovable generates the backend with the app. That is faster, but it also means more decisions made for you. If you want to understand the trade-off between Lovable's built-in backend and your own Supabase project, read "Lovable Cloud vs Supabase: cost, control, and which backend to pick for your app".
## Can I take my code with me?
Yes from both, but Lovable's two-way sync makes handing off to a developer much smoother than Figma Make's one-way push.
From Figma Make you can download a zip or push to a GitHub repository that Make creates for that file. Figma's help center says plainly that it is a one-way push from Make to GitHub. A developer can work in that repo, but the next push from Make overwrites their changes, so in practice you pick one place to edit and stop using the other. Figma has also introduced Git support for Make and code layers in open beta, where you work on a cloned repository in branches and push or open pull requests. That is promising, but it is beta at the time of writing.
From Lovable, Git sync is two-way: commits from a developer appear in Lovable and Lovable's edits land in the repo. Lovable's docs say the code is yours and can be hosted on Vercel, Netlify, Cloudflare Pages and others. The harder part is the backend, since data and uploaded files must be exported separately from the code.
## When should I move to code a developer owns?
Move once real customers, payments or private data depend on the app, or when fixing one bug starts breaking two others.
Both tools are good at the first version. Neither is designed to be where a growing product lives forever. The signals I look for:
- Payments or anything regulated runs through the app.
- More than one person needs to change the code safely, with review.
- The same bug keeps returning after each prompt.
- You need SEO, analytics or performance work the tool does not expose.
For an illustration, picture a small salon that prototypes an online booking flow in Figma Make because their designer already lives in Figma. It looks exactly like the brand, and staff love it. Then they need real availability, deposits and reminders. At that point the sensible path is to keep the Make prototype as the reference design and build the working booking system in a codebase with a proper database. That is the kind of flow I built for Astiglow.
![The booking flow I built for Astiglow, step one: choose a service with prices](/shots/astiglow-book.jpg)
## So which one should you pick?
Pick based on who is building and what the app has to do, not on which demo looked better.
- A designer validating an idea with users: Figma Make. You stay in your design system and the prototype is real enough to test.
- A non-technical founder building an MVP with accounts and data: Lovable, and keep Git sync on from day one.
- A team that has both a designer and a developer: design in Figma, prototype in Make if it helps, and build the product in a real codebase. My SaaS MVP Starter from $250 covers a first working version of one workflow.
- Someone who already has a working app in either tool and needs it finished: export it and get it into a repo you own. My Finish and Launch package from $600 is built for apps whose core features already work.
If you are leaning toward Lovable but also comparing coding tools, "Lovable vs Cursor: which one should you build your app in?" is the next read.
## The bottom line
Figma Make is the better tool when design fidelity is the goal and your team already pays for Figma seats. Lovable is the better tool when you need a working app with a backend and a clean handoff to a developer through two-way Git sync. Check current pricing and credits before you commit, since both change, and plan from the start for the moment the project moves into code someone owns.`,
  },
];
