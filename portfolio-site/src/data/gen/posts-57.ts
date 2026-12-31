// Generated articles, batch 57 (Dec 30 2026). Prices come only from the packages in seo.ts.
// Third-party prices, limits, legal and platform facts verified on Dec 30 2026 against the pages listed in each post's sources.
import type { Post } from '../seo';

const d = '2026-12-30';

export const postsGen57: Post[] = [
  {
    slug: 'polar-vs-lemon-squeezy',
    title: 'Polar vs Lemon Squeezy (and Stripe Billing) for SaaS payments: fees, merchant of record and which to pick',
    description: 'Polar vs Lemon Squeezy for SaaS billing, with Stripe Billing as a third option: fees and merchant of record status at the time of writing, pros, cons and a pick.',
    date: d,
    keywords: ['polar vs lemon squeezy', 'Polar.sh fees', 'Lemon Squeezy alternative', 'Stripe Managed Payments', 'merchant of record for SaaS'],
    service: 'saas-mvp-development',
    shortAnswer: 'At the time of writing, Lemon Squeezy is no longer accepting new sign-ups and says it will shut down on March 31, 2027, so a new SaaS should not start there. Pick Polar if you want a merchant of record that handles sales tax and VAT for you with a free starting plan (5% + 50 cents per transaction), and pick Stripe Billing if you are willing to handle tax registration yourself in exchange for lower fees, or add Stripe Managed Payments to make Stripe the merchant of record.',
    takeaways: [
      'At the time of writing, Lemon Squeezy shows a banner saying it no longer accepts new sign-ups and will shut down on March 31, 2027.',
      'Polar is a merchant of record with a free Starter plan at 5% + 50 cents per transaction and paid plans that lower the rate, at the time of writing.',
      'Stripe Billing costs 0.7% of billing volume on top of card processing (2.9% + 30 cents for US cards), but you stay the seller responsible for tax.',
      'Stripe Managed Payments adds 3.5% per transaction to make Stripe (via Link) the merchant of record for digital products sold through Stripe Checkout.',
      'For a first SaaS with customers in many countries, paying a merchant of record is usually cheaper than paying for your own tax compliance.',
    ],
    faqs: [
      { q: 'Is Lemon Squeezy shutting down?', a: 'At the time of writing, the Lemon Squeezy pricing page says it is no longer accepting new sign-ups and will shut down on March 31, 2027, and it links sellers to Stripe Managed Payments.' },
      { q: 'Is Polar a merchant of record?', a: 'Yes, Polar\'s fee documentation describes Polar as the merchant of record, which means it sells to your customer and handles sales tax and VAT on those sales.' },
      { q: 'What are Polar\'s fees?', a: 'At the time of writing, Polar Starter is free with 5% + 50 cents per transaction, Pro is $20 a month at 3.8% + 40 cents, Growth is $100 a month at 3.6% + 35 cents, and Scale is $400 a month at 3.4% + 30 cents, plus 1.5% for cards issued outside the US.' },
      { q: 'Is Stripe Billing a merchant of record?', a: 'No, with plain Stripe Billing you remain the merchant and are responsible for registering, collecting and filing taxes, although Stripe Tax can calculate and collect them for you.' },
      { q: 'Can Thomas Osayi set up SaaS billing for me?', a: 'Yes, the SaaS MVP package from $1,200 (21 days) includes auth, a dashboard, the database and payments, wired to Polar or Stripe.' },
    ],
    sources: [
      { title: 'Transaction fees', publisher: 'Polar', url: 'https://polar.sh/docs/fees' },
      { title: 'Pricing', publisher: 'Lemon Squeezy', url: 'https://lemonsqueezy.com/pricing' },
      { title: 'Stripe Billing pricing', publisher: 'Stripe', url: 'https://stripe.com/billing/pricing' },
      { title: 'Stripe Managed Payments pricing', publisher: 'Stripe', url: 'https://stripe.com/managed-payments/pricing' },
      { title: 'Pricing and fees', publisher: 'Stripe', url: 'https://stripe.com/en-gb-us/pricing' },
    ],
    body: `A year ago, "Polar vs Lemon Squeezy" was a fair fight between two merchant of record platforms aimed at indie developers. At the time of writing it is not. The Lemon Squeezy pricing page now carries a banner saying it is no longer accepting new sign-ups and will shut down on March 31, 2027, and its "Start with Managed Payments" button sends you to Stripe. So the real question for a founder in late 2026 is different: if you were going to use Lemon Squeezy, should you go to Polar, or to Stripe directly?

I already wrote "Stripe vs Paddle vs Lemon Squeezy for SaaS billing: fees, tax and who should use what", which is about the classic choice between a processor and a large merchant of record. This post is narrower. It covers Polar, the shutdown, and the new Stripe Managed Payments option, with fees checked at the time of writing and a recommendation for each kind of founder.

## What does merchant of record actually mean for my SaaS?

A merchant of record is the company that legally sells your product to the customer, so it, not you, is responsible for charging and remitting sales tax, VAT and GST.

When you use a plain payment processor, you are the seller. If a customer in Germany buys your $29 plan, VAT rules apply to you. If you cross sales tax thresholds in US states, you may need to register there. A merchant of record buys the sale from you, resells it to the customer, files the taxes and pays you out the rest minus a fee. It also usually handles invoices, refunds and disputes.

That is why merchant of record fees look high next to raw card processing. You are paying for tax compliance, not just a card swipe. For a solo founder with customers in many countries, that trade is often worth it. For a US-only B2B product with a handful of large customers, it may not be.

- Merchant of record: Polar, Lemon Squeezy (closing), Paddle, Stripe Managed Payments.
- Processor where you remain the seller: Stripe Billing with Stripe Tax.

> Before you compare percentages, decide whether you want to own tax compliance. That one decision removes half the options.

## What happened to Lemon Squeezy?

At the time of writing, Lemon Squeezy has stopped taking new sellers and says it will shut down on March 31, 2027.

The pricing page still lists the old fee of 5% + 50 cents per transaction, and the fee documentation still lists the extras: 1.5% for transactions outside the US, 1.5% for PayPal, and 0.5% on subscription payments. The footer reads "Sold through Link, LLC f/k/a Lemon Squeezy LLC", and the main call to action now points to Stripe Managed Payments.

### Lemon Squeezy

- Best for: nobody starting today. Existing sellers should plan their migration well before the March 2027 date.
- Cost range: 5% + 50 cents per transaction, plus 0.5% on subscriptions and 1.5% for non-US or PayPal payments, at the time of writing.
- Pros: it was simple, it handled tax as a merchant of record, and it had built-in license keys, email marketing and affiliates.
- Cons: no new sign-ups, a fixed end date, and any integration you build now is throwaway work.

If you already sell on Lemon Squeezy, the migration is mostly about subscriptions. One-off products are easy to move. Active subscriptions need a plan for moving customers to new billing, which usually means asking them to re-enter a card at the new provider at renewal time, because card data rarely moves between merchants of record cleanly.

## How does Polar work and what does it cost?

Polar is a merchant of record built for developers, with a free plan and lower percentage fees on paid plans, at the time of writing.

According to Polar's fee documentation, fees are calculated on the total paid, including tax:

- Starter: free monthly, 5% + 50 cents per transaction.
- Pro: $20 a month, 3.8% + 40 cents.
- Growth: $100 a month, 3.6% + 35 cents.
- Scale: $400 a month, 3.4% + 30 cents.
- Cards issued outside the US: an extra 1.5%.
- Disputes: the processor's dispute fee, listed as $15, deducted whatever the outcome.
- Refunds: the original transaction fee is not returned.

Polar's code is open source under the Apache 2.0 license, and its documentation covers subscriptions for different pricing models, usage based billing with credits, webhooks, and framework adapters that include Next.js. For a Next.js app, you create products in the Polar dashboard, send customers to a Polar checkout, and listen for webhooks to grant or revoke access in your own database.

### Polar

- Best for: solo founders and small teams selling software subscriptions to customers in many countries who want tax handled for them.
- Cost range: free to $400 a month, plus 3.4% to 5% and 30 to 50 cents per transaction, at the time of writing.
- Pros: merchant of record, free plan to start, transparent published fees, open source code, a developer-first API, a clear path off Lemon Squeezy.
- Cons: younger than Paddle or Stripe, payouts carry Stripe's payout fees, refunds do not return fees, and dispute penalties apply at high dispute rates.

## Is Stripe Billing a better choice than both?

Stripe Billing is the cheapest of the three in fees, but you remain the seller, so tax compliance stays your job unless you add Stripe Managed Payments.

At the time of writing, Stripe lists US domestic card processing at 2.9% + 30 cents and Stripe Billing at 0.7% of billing volume on pay-as-you-go. Stripe Tax Basic adds 0.5% per transaction to calculate and collect tax, but calculating tax is not the same as filing it. You still register where you have obligations and you still file returns, either yourself, with an accountant, or with a filing service.

Stripe Managed Payments changes this. Stripe's pricing page lists it at 3.5% per successful transaction on top of standard Stripe payments pricing, and its product page says Stripe (via Link) becomes the merchant of record for those transactions. It is aimed at SaaS subscriptions and digital goods and is only available through Stripe Checkout (hosted page, embedded form or payment links).

### Stripe Billing (with or without Managed Payments)

- Best for: founders who want the biggest ecosystem, US-focused B2B products, and teams who want to switch from seller to merchant of record later without changing processor.
- Cost range: 2.9% + 30 cents plus 0.7% for Billing on US cards, plus 0.5% for Stripe Tax Basic if used, or plus 3.5% for Managed Payments, at the time of writing.
- Pros: best documentation and tooling, Customer Portal, metered billing, invoices, and the most libraries and examples.
- Cons: without Managed Payments you own tax filing, and Managed Payments is limited to Stripe Checkout and to eligible digital products.

## What do the fees look like on a real subscription?

On a $20 a month subscription paid with a US card, all three land between roughly $1.10 and $1.75 per payment, and the gap is mostly the price of tax compliance.

Here is an illustration for a made-up product, a $20 a month invoicing tool with 100 US subscribers, so $2,000 a month in revenue. These are my calculations from the published rates at the time of writing and they ignore tax amounts, refunds and disputes.

- Polar Starter: 5% of $20 is $1.00, plus 50 cents, so $1.50 per payment, or $150 a month.
- Polar Pro: 3.8% of $20 is 76 cents, plus 40 cents, so $1.16 per payment, $116 a month, plus the $20 plan, so $136.
- Stripe Billing with Stripe Tax Basic: 88 cents for the card, 14 cents for Billing and 10 cents for Tax, about $1.12 per payment, or $112 a month, plus whatever your tax filing costs.
- Stripe Managed Payments: 88 cents for the card plus 70 cents, about $1.58 per payment before any Billing fee, or about $158 a month.

Two things jump out. First, Polar Pro pays for itself at around 60 payments a month at this price point, so do not stay on Starter once you have real volume. Second, if half your customers were outside the US, Polar would add 1.5% on those cards, and Stripe has its own international card pricing, so run the numbers with your actual customer mix.

## How do pricing tiers and usage charges affect the choice?

If your pricing has a usage component, pick the provider whose billing model matches it before you write code.

A flat monthly plan works anywhere. Seat based pricing, metered usage, or a percentage of something your customer earns needs real usage billing. Polar documents usage based billing and Stripe Billing has metered billing, but the APIs differ, and moving a metered plan between providers is harder than moving a flat one.

![SQWAD pricing tiers: Starter $99/month, Pro $399/month, Scale $999/month plus 1%, first month free](/shots/sqwad-home-s4.jpg)

On SQWAD, the creator program software I build for Shopify brands, the Scale tier is $999 a month plus 1%, so the price has a fixed part and a part that follows revenue. That is the kind of plan where you want the metering logic in your own database (what was used, by whom, when) and the billing provider only receiving the final quantity. Keeping that boundary clean is what makes it possible to switch providers later.

## How do I integrate Polar or Stripe in a Next.js SaaS?

Both follow the same pattern: hosted checkout, webhooks into your database, and access checks based on your own subscription table.

- Create products and prices in the provider dashboard. Keep the IDs in environment variables such as POLAR_PRODUCT_PRO or STRIPE_PRICE_PRO.
- Create a server route that starts a checkout session for the signed-in user and passes your internal user or organization ID as metadata.
- Add a webhook route (for example app/api/webhooks/billing/route.ts) that verifies the signature, then upserts a subscriptions row with status, plan and current period end.
- Gate features by reading your subscriptions table, never by trusting the client.
- Give customers a self-serve portal to update cards and cancel. Stripe has the Customer Portal, and you should check what your provider offers before building your own screens.

A common bug is a webhook that returns an error because the raw body was parsed as JSON before signature verification. The second is granting access on checkout success instead of on the webhook, which lets people reach paid features if the payment later fails.

## Which should I pick?

Pick Polar if you want tax handled and low setup, pick Stripe Billing if you want the lowest fees and can own tax, and pick Stripe Managed Payments if you want Stripe's ecosystem with a merchant of record.

- First SaaS, solo founder, customers worldwide: Polar. Start on the free plan and move to Pro once your volume makes it cheaper.
- Leaving Lemon Squeezy with a small catalog: Polar or Stripe Managed Payments. Both are merchants of record, so your tax situation does not change.
- US-focused B2B with annual contracts and invoices: Stripe Billing with Stripe Tax, plus an accountant for filings.
- Complex metered or hybrid pricing: Stripe Billing, because it has the deepest usage billing tools and the most examples.
- Selling physical goods or services: none of these merchant of record options are designed for that, so use Stripe Payments directly.

## When is it worth getting help with billing?

Get help when billing touches money you cannot afford to get wrong: migrating live subscriptions, metered pricing, or multiple plans with trials and upgrades.

A clean integration with one provider takes a few days for a careful developer. My SaaS MVP package, from $1,200 over 21 days, includes auth, a dashboard, the database and payments wired to Polar or Stripe. If you only need one workflow first, the MVP Starter from $250 (7 days) is enough to prove someone will pay. If your billing is already built by an AI tool and failing, the Fix Plus Features package from $200 covers up to three fixes.

## The bottom line

Do not start a new SaaS on Lemon Squeezy: at the time of writing it has closed sign-ups and set a March 31, 2027 shutdown date. Polar is the closest replacement, a developer-focused merchant of record with a free plan and published fees from 5% + 50 cents. Stripe Billing is cheaper per payment but leaves tax with you, and Stripe Managed Payments makes Stripe the merchant of record for an extra 3.5%. Decide who owns tax, run your own customer mix through the fee tables, keep subscription state in your own database, and you can switch later without rebuilding your app.`,
  },
  {
    slug: 'mux-vs-cloudflare-stream',
    title: 'Mux vs Cloudflare Stream (and Bunny Stream) for video in a SaaS: pricing per minute, encoding, players and signed URLs',
    description: 'Mux vs Cloudflare Stream for SaaS video, with Bunny Stream as a third option: storage, delivery and encoding prices at the time of writing, signed URLs and a pick.',
    date: d,
    keywords: ['mux vs cloudflare stream', 'Mux pricing', 'Cloudflare Stream pricing', 'Bunny Stream pricing', 'video hosting for SaaS'],
    service: 'saas-mvp-development',
    shortAnswer: 'Pick Cloudflare Stream when you want the simplest bill (at the time of writing, $5 per 1,000 minutes stored and $1 per 1,000 minutes delivered, with free encoding) and you already use Cloudflare. Pick Mux when you want the best developer tools, playback analytics and 100,000 free delivery minutes a month. Pick Bunny Stream when your budget is tight and per gigabyte pricing works for your library.',
    takeaways: [
      'At the time of writing, Cloudflare Stream charges $5 per 1,000 minutes stored per month and $1 per 1,000 minutes delivered, and encoding is free.',
      'Mux includes 100,000 free delivery minutes each month and free basic quality encoding, with 1080p storage at $0.003 per minute per month at the time of writing.',
      'Bunny Stream prices by gigabyte instead of by minute, with free encoding, a free player and a $1 monthly minimum at the time of writing.',
      'All three support protected playback, so paid course or customer videos should never be served from a public URL.',
      'Plain object storage plus a player is cheapest only for short clips where you do not need adaptive streaming.',
    ],
    faqs: [
      { q: 'Is Cloudflare Stream cheaper than Mux?', a: 'It depends on your viewing: Mux is usually cheaper while you stay under its 100,000 free delivery minutes a month, while Cloudflare Stream\'s flat per minute rates are easier to predict at higher volume.' },
      { q: 'Does Cloudflare Stream charge for encoding?', a: 'No, at the time of writing Cloudflare\'s pricing page says encoding and ingress are free, and generated quality levels do not count toward storage.' },
      { q: 'How do signed URLs work on Cloudflare Stream?', a: 'You set requireSignedURLs on a video and generate a token per viewer, which expires after one hour by default and cannot be valid for more than 24 hours.' },
      { q: 'Is Bunny Stream good for a SaaS?', a: 'Yes for budget-sensitive products, because encoding and the player are free and storage and delivery are priced per gigabyte, but you estimate costs from file sizes instead of minutes.' },
      { q: 'Can Thomas Osayi add video to my SaaS?', a: 'Yes, video upload and protected playback fit inside the SaaS MVP package from $1,200 (21 days) alongside auth, a dashboard, the database and payments.' },
    ],
    sources: [
      { title: 'Video pricing', publisher: 'Mux', url: 'https://www.mux.com/docs/pricing/video' },
      { title: 'Stream pricing', publisher: 'Cloudflare', url: 'https://developers.cloudflare.com/stream/pricing' },
      { title: 'Secure your Stream', publisher: 'Cloudflare', url: 'https://developers.cloudflare.com/stream/viewing-videos/securing-your-stream/' },
      { title: 'Bunny Stream pricing', publisher: 'bunny.net', url: 'https://bunny.net/pricing/stream/' },
    ],
    body: `Video looks like a file upload problem until you try it. A customer uploads a 2 GB screen recording from their phone, someone else tries to watch it on hotel wifi, and suddenly you need transcoding, multiple quality levels, adaptive streaming, a player, thumbnails, and a way to stop people sharing the link to your paid content. That is what video platforms like Mux and Cloudflare Stream sell.

This post compares Mux and Cloudflare Stream for a SaaS, with Bunny Stream as a third option and a note on when plain object storage plus a player is enough. If you are deciding where to store ordinary files such as PDFs and images, my post "Cloudflare R2 vs S3 vs UploadThing for file uploads: storage, egress and which to pick" covers that. Here the focus is video, and every price was checked at the time of writing.

## Why not just put videos in S3 or R2?

You can, but a raw MP4 in a bucket is one file at one quality, so viewers on slow connections buffer and viewers on phones download far more data than they need.

Video platforms take your upload and transcode it into several renditions (for example 360p, 720p and 1080p), package them as HLS or DASH, and serve small segments so the player can switch quality as the connection changes. That is adaptive bitrate streaming. They also generate thumbnails, handle odd formats from phones, and give you an upload API so the file goes straight from the browser to them instead of through your server.

Doing this yourself means running FFmpeg jobs, storing every rendition, writing manifests and picking a player such as hls.js. That is reasonable for a team with video expertise and real volume. For an MVP, it is weeks of work that a platform does for a few dollars a month.

- Raw files in a bucket: fine for short clips, previews and downloads.
- A video platform: right for anything people watch for more than a minute, and for anything paid.

## How does Cloudflare Stream pricing work?

At the time of writing, Cloudflare Stream charges $5 per 1,000 minutes of storage capacity per month (prepaid) and $1 per 1,000 minutes delivered (post-paid), and encoding is free.

The details on Cloudflare's pricing page matter:

- Storage counts the duration of the uploaded video, not each rendition. Generated quality levels and MP4 download files do not count.
- Unfinished direct creator uploads reserve their maxDurationSeconds until they complete or the link expires, so set that value sensibly.
- Delivery is billed per segment requested, covers the Stream Player, HLS and DASH, and playback served from the browser cache is not billed.
- There are no separate egress or bandwidth fees.

### Cloudflare Stream

- Best for: teams already on Cloudflare, products with predictable viewing, and founders who want a bill they can calculate in their head.
- Cost range: $5 per 1,000 stored minutes per month plus $1 per 1,000 delivered minutes, at the time of writing.
- Pros: free encoding, simple per minute pricing, built-in player, direct creator uploads, signed URLs and Workers bindings.
- Cons: storage is prepaid in blocks of 1,000 minutes, there is no large free delivery allowance, so you pay for delivered minutes from the first one.

## How does Mux pricing work?

Mux prices storage, delivery and encoding per minute by resolution and quality level, and at the time of writing includes 100,000 free delivery minutes every month.

From Mux's video pricing page, at the time of writing, on pay-as-you-go:

- Encoding: basic quality is free at all resolutions. Plus quality is $0.03125 per minute at 1080p, and premium is $0.046875.
- Storage: $0.003 per minute per month at 1080p for basic and plus, with 40% off for videos unplayed for 30 days and 60% off after 90 days.
- Delivery: the first 100,000 minutes each month are free, then $0.001 per minute at 1080p for basic and plus.
- Credit plans: Launch is $20 a month for $100 of usage, and Scale is $500 a month for $1,000 of usage.

Mux also includes Mux Data playback analytics with delivery for Mux-hosted videos, and signed playback uses JSON Web Tokens that you sign on your server.

### Mux

- Best for: SaaS products where video is core (courses, video feedback, creator tools) and teams who want strong APIs, webhooks and analytics.
- Cost range: often free or a few dollars a month at MVP scale, then per minute rates that drop with volume, at the time of writing.
- Pros: large free delivery allowance, free basic encoding, cold storage discounts, polished SDKs, analytics included.
- Cons: more pricing dimensions to understand, and plus or premium quality adds encoding costs.

## What about Bunny Stream?

Bunny Stream prices by gigabyte instead of by minute, with free encoding and a free player, which makes it the budget option.

At the time of writing, Bunny's pricing page lists storage from $0.01 per GB, CDN delivery from $0.005 per GB, no transcoding fees, no security fees, and a minimum of $1 a month. Its own calculator example shows 300 GB of video with 50 GB of monthly traffic at $4.50 a month on the Standard tier and $3.25 on the Volume tier.

### Bunny Stream

- Best for: bootstrapped products, internal tools and libraries with lots of stored video and modest viewing.
- Cost range: from $1 a month, then per GB of storage and delivery, at the time of writing.
- Pros: very low prices, free encoding and player, security features included.
- Cons: per GB pricing is harder to estimate because file size depends on bitrate and renditions, and the developer ecosystem is smaller than Mux.

## What does each cost for a realistic SaaS?

For a small library with modest viewing, Mux is often the cheapest of the per minute options because of its free delivery allowance, while Cloudflare Stream is the easiest to predict as you grow.

This is an illustration for a made-up product: a training platform for gyms with 500 videos averaging 10 minutes, so 5,000 stored minutes, with 20,000 minutes watched a month at 1080p. My calculations from the published rates at the time of writing:

- Cloudflare Stream: 5,000 stored minutes is $25, and 20,000 delivered minutes is $20, so about $45 a month.
- Mux with basic quality: storage is 5,000 times $0.003, so $15. Delivery stays inside the 100,000 free minutes, and basic encoding is free, so about $15 a month.
- Bunny Stream: depends on total gigabytes stored across renditions and delivered. If it came close to Bunny's own 300 GB and 50 GB example, it would be single digit dollars a month.

Now scale viewing to 300,000 minutes a month. Cloudflare becomes $25 plus $300. Mux becomes $15 plus 200,000 paid minutes at $0.001, so $215. The ranking can flip with resolution, quality level and volume discounts, so put your own numbers into each calculator before choosing.

## How do I protect paid videos with signed URLs?

Turn on signed playback for every private video and issue short-lived tokens from your server only after checking that the user is allowed to watch.

On Cloudflare Stream, you set requireSignedURLs to true on the video. Tokens can come from the /token endpoint (fine for testing or under about 1,000 tokens a day, and rate limited), from the Workers binding, or from your own signing key, which is the recommended route at volume. Tokens expire after one hour by default and cannot be valid for more than 24 hours after signing. allowedOrigins limits which domains can embed the video.

On Mux, you give the asset a signed playback policy and sign a JWT on your server, as described in Mux's guide to signing JWTs. Bunny says all of its security features are included at no extra charge, so check its documentation for the exact token options.

> Store the platform's video ID in your database next to the owner and the organization, then generate tokens in a server route that checks your own permissions first. The platform protects the stream; your app decides who gets a token.

## How do uploads and players work in a Next.js app?

Use direct uploads so the browser sends the file straight to the video platform, then listen for a webhook that tells you the video is ready.

The usual flow looks like this:

- Your server route creates a direct upload URL and saves a videos row with status uploading.
- The browser uploads with a resumable protocol (Cloudflare supports tus for large files) so a dropped connection does not restart a 2 GB upload.
- The platform calls your webhook when processing finishes. You set status to ready and store the playback ID and duration.
- Your page renders the platform player (Mux Player or the Stream Player) or a generic HLS player with a signed playback URL.

Handle the in-between states in the UI: uploading, processing and failed. Most support tickets about video are really "I uploaded and nothing happened", which a status badge fixes.

## Which should I pick?

Pick based on how central video is to your product and how much of your bill you want to predict.

- Video is the product (courses, coaching, video feedback): Mux, for the APIs, analytics and free delivery allowance.
- You already use Cloudflare and want one vendor and a simple bill: Cloudflare Stream.
- Bootstrapped, large library, modest viewing: Bunny Stream.
- Short clips under a minute, or downloads: object storage plus a basic player, as covered in the R2 vs S3 post.

## When should I get help with video?

Get help when video touches paid access, large uploads or user-generated content, because the hard parts are permissions and failure states, not the player.

Adding upload, processing webhooks and protected playback to an existing app is usually a few days of focused work. In a new product, it fits inside my SaaS MVP package from $1,200 over 21 days alongside auth, the dashboard, the database and payments. For a product with several user roles, admin moderation of uploads and integrations, the Full SaaS Platform from $3,000 (45 days) is the better fit. If an AI-built app already has video but uploads keep failing, the Quick Fix from $60 covers one bug.

## The bottom line

Mux and Cloudflare Stream both solve transcoding, adaptive streaming, players and signed playback well. At the time of writing, Cloudflare Stream is $5 per 1,000 stored minutes and $1 per 1,000 delivered minutes with free encoding, Mux gives 100,000 free delivery minutes a month and free basic encoding with per minute rates after that, and Bunny Stream undercuts both with per gigabyte pricing. Estimate your stored and watched minutes, protect every paid video with signed tokens issued by your own server, and choose the platform whose pricing shape matches how your customers actually watch.`,
  },
  {
    slug: 'saas-data-residency',
    title: 'Data residency for SaaS: EU and US hosting regions, GDPR transfers and what B2B buyers will ask',
    description: 'Data residency for SaaS in plain terms: EU vs US regions, SCCs and the EU-US Data Privacy Framework, picking regions in Supabase, Vercel and Firebase, and buyer questions.',
    date: d,
    keywords: ['data residency for saas', 'SaaS EU hosting', 'GDPR data transfers SaaS', 'Supabase region', 'Vercel function region'],
    service: 'saas-mvp-development',
    shortAnswer: 'Data residency means choosing where your SaaS stores and processes customer data, usually an EU or US region. Pick the region before you launch, because Supabase projects and Firestore databases cannot change location after creation, keep your database and server functions in the same region, and document every subprocessor and transfer mechanism (such as Standard Contractual Clauses or the EU-US Data Privacy Framework) so you can answer B2B security questionnaires.',
    takeaways: [
      'Supabase says a project region cannot be changed after creation, and Firebase says a Firestore database location cannot be changed after provisioning.',
      'New Vercel projects default to functions in Washington, D.C. (iad1), so an EU database needs the function region changed to match.',
      'Hosting in the EU does not remove GDPR transfer questions, because email, analytics, support and AI tools may still process data elsewhere.',
      'Standard Contractual Clauses and the EU-US Data Privacy Framework are the two transfer mechanisms most SaaS vendors rely on for EU to US data.',
      'Multi-region setups add cost and complexity, so most MVPs should pick one region per customer base and split later only if a buyer requires it.',
    ],
    faqs: [
      { q: 'What is data residency in SaaS?', a: 'Data residency is the commitment that customer data is stored, and often processed, in a specific geographic region such as the EU or the US.' },
      { q: 'Does GDPR require data to stay in the EU?', a: 'No, GDPR allows transfers outside the EU when a valid mechanism applies, such as an adequacy decision or Standard Contractual Clauses, but many EU buyers still prefer or contractually require EU hosting.' },
      { q: 'Can I change my Supabase region later?', a: 'Not in place: Supabase says the region cannot be changed after the project is created, so moving means migrating to a new project in the new region.' },
      { q: 'Which Vercel region should I use for an EU SaaS?', a: 'Choose the Vercel function region closest to your database, for example Frankfurt (fra1) or Paris (cdg1) for a database in Frankfurt or Paris, instead of the default iad1.' },
      { q: 'Can Thomas Osayi build my SaaS in an EU region?', a: 'Yes, the SaaS MVP package from $1,200 (21 days) can be set up with the database, functions and storage in an EU region from day one.' },
    ],
    sources: [
      { title: 'Available regions', publisher: 'Supabase', url: 'https://supabase.com/docs/guides/platform/regions' },
      { title: 'Configuring regions for Vercel Functions', publisher: 'Vercel', url: 'https://vercel.com/docs/functions/configuring-functions/region' },
      { title: 'Cloud Firestore locations', publisher: 'Google Firebase', url: 'https://firebase.google.com/docs/firestore/locations' },
      { title: 'Standard Contractual Clauses (SCC)', publisher: 'European Commission', url: 'https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/standard-contractual-clauses-scc_en' },
      { title: 'Data Privacy Framework program launches new website enabling U.S. companies to participate', publisher: 'U.S. Department of Commerce', url: 'https://www.commerce.gov/news/press-releases/2023/07/data-privacy-framework-program-launches-new-website-enabling-us' },
    ],
    body: `The first time data residency comes up is usually in a sales call. A prospect in Germany or the Netherlands likes the demo, then their IT lead sends a security questionnaire with a line like "Where is customer data hosted, and which subprocessors receive it?" If the honest answer is "a database in Virginia because that was the default", the deal slows down or stops.

This post explains data residency for SaaS founders in practical terms: what it means, how GDPR transfers work at a general level, how to pick regions in Supabase, Vercel and Firebase, what multi-region really costs, and what B2B buyers ask. It is general information from a developer, not legal advice. For your specific contracts and obligations, talk to a privacy lawyer.

## What does data residency actually mean?

Data residency is a commitment about where customer data is physically stored and processed, usually expressed as a region such as "EU" or "US".

It covers more than your main database. A realistic SaaS stores and processes data in several places:

- The primary database (Postgres, Firestore) and its backups.
- Server functions that read and write that data.
- File storage for uploads, exports and avatars.
- Logs and error tracking, which often capture emails and IDs.
- Third-party processors: email delivery, analytics, support chat, payments and AI APIs.

Buyers increasingly ask about all of these, not just the database. A product can host its database in Frankfurt and still send every support ticket to a US tool. That may be perfectly lawful, but you need to know it and say it.

Data residency is related to, but not the same as, data sovereignty (which law applies to the data) and data localization (a legal requirement that some data never leaves a country). For most SaaS MVPs, the practical goal is simpler: pick a region on purpose, keep your core data there, and document the rest.

## How do GDPR transfers work at a general level?

GDPR does not ban sending personal data outside the EU, but it requires a valid transfer mechanism, and the two most SaaS teams rely on are Standard Contractual Clauses and the EU-US Data Privacy Framework.

Standard Contractual Clauses (SCCs) are model contract clauses pre-approved by the European Commission. The Commission's page says the modernised SCCs were issued on 4 June 2021 and cover transfers from controllers or processors subject to GDPR to controllers or processors outside the EU and EEA. In practice, most vendor data processing agreements include them.

The EU-US Data Privacy Framework (DPF) is an adequacy decision for US companies that join it. The U.S. Department of Commerce says the EU adopted the adequacy decision on July 10, 2023, and that eligible US companies participate by self-certifying and publicly committing to the DPF Principles. The framework has already faced court challenges in the EU, so it is sensible to know your fallback, which for most vendors is SCCs.

> Check whether each US vendor you use is DPF certified or relies on SCCs, and write it down. That one spreadsheet answers half of every security questionnaire.

## Why does picking a region early matter so much?

Because the main backends make region a creation-time choice, and moving later means migrating data, not flipping a setting.

Supabase's documentation says that once a region is selected for a project it cannot be changed, and moving means migrating to a new project. Firebase says that once you provision a Cloud Firestore database instance, you cannot change its location setting. Both of those were true at the time of writing.

A migration is not impossible, but it is real work: export, import, update connection strings, move storage buckets, re-point auth, re-issue keys and test everything while customers are using the product. Doing it in month one costs a click. Doing it in month twelve costs days and a maintenance window.

## How do I choose regions in Supabase, Vercel and Firebase?

Choose the database region first based on where your customers are, then put every function and storage bucket in the same or the nearest region.

### Supabase

At the time of writing, Supabase lists EU regions including Ireland (eu-west-1), London (eu-west-2), Paris (eu-west-3), Frankfurt (eu-central-1), Zurich (eu-central-2) and Stockholm (eu-north-1), and US regions in North California, Oregon, North Virginia and Ohio. You pick one in the new project form. London and Zurich are in Europe but not in the EU, which matters if a contract says "EU" specifically.

### Vercel

Vercel's docs say new projects default to Washington, D.C. (iad1) for functions. If your database is in Frankfurt and your functions run in Virginia, every query crosses the Atlantic, which is slow and also means the data is processed in the US. Change it under Settings, then Functions, then Function Regions, or set "regions" in vercel.json, for example fra1 for Frankfurt, cdg1 for Paris or dub1 for Dublin. You can also override regions per function. At the time of writing, Hobby allows a single function region, Pro allows 3 and Enterprise allows all, and Routing Middleware deploys to all regions regardless.

### Firebase

Firestore offers multi-region locations such as eur3 (Belgium and the Netherlands) and nam5 (central US), and many single regions such as europe-west3 (Frankfurt). Cloud Storage buckets and Cloud Functions have their own location settings. Firebase's locations page also notes that some Firebase products and resources do not support location selection, so check the privacy documentation for any product that is part of your residency promise.

## What will a B2B buyer actually ask?

Expect a security questionnaire that asks where data is hosted, who your subprocessors are, how data is transferred, and how you handle deletion and incidents.

Typical questions I would prepare for:

- In which country and region is customer data stored, including backups?
- Which subprocessors have access to customer data, and where are they?
- What transfer mechanism applies to each non-EU subprocessor?
- Do you sign a data processing agreement, and does it include SCCs?
- How do you delete a customer's data when they leave, and how fast?
- Who on your team can access production data, and is access logged?
- Can you host our data in a dedicated region?

Answer with a short public page (a subprocessor list and a security overview) plus a DPA template. Buyers trust a small vendor that answers clearly more than a large one that sends a vague PDF.

## Should my SaaS be multi-region?

Usually not at the MVP stage: one region per customer base is simpler, cheaper and easier to explain.

There are three common shapes:

- Single region: one database, functions in the same region. Right for almost every MVP.
- Separate deployments per region: an EU stack and a US stack, each with its own database, and customers assigned to one at sign-up. This is how many B2B tools offer EU hosting. It doubles infrastructure and makes cross-region reporting harder.
- One global app with data routed per tenant: the most flexible and the most complex, with region-aware queries, storage and background jobs.

The hidden costs are operational. Two databases means two sets of migrations, backups and monitoring. Your admin dashboard has to query both. Background jobs and email sending must run in the right region. My advice is to pick the region where your first customers are, design your tables with an organization ID on everything, and split by region only when a signed contract requires it.

## What does a residency-ready setup look like for a small SaaS?

It is one region chosen on purpose, aligned services, a documented subprocessor list, and data structures that make export and deletion easy.

Here is an illustration for a made-up product: an HR scheduling tool based in Amsterdam, selling to companies in the Netherlands and Belgium.

- Supabase project in Frankfurt (eu-central-1), with storage in the same project.
- Vercel functions set to fra1 in vercel.json, so queries stay in Frankfurt.
- Transactional email through a provider with an EU option, analytics configured without personal data where possible.
- A subprocessor page listing each vendor, its location and its transfer mechanism.
- Per-organization export and deletion jobs, which also help with GDPR access requests.

The two places this setup usually leaks are logs and AI features. Error tracking tools capture request bodies and user emails by default, so either pick an EU-hosted option or scrub personal fields before they are sent. AI features are the newer gap: if your app sends customer documents to a model API, that provider is a subprocessor, its processing location matters, and its data retention settings belong on your subprocessor page. I add a short comment next to each external call in the code, naming the vendor and the region, so the documentation and the code stay in sync when someone adds a new integration six months later.

The same pattern works in reverse for a US product. Roles matter too: on Guardian MindCare, a therapy practice platform I built with five roles (therapists, supervisors, trainees, clients and admins), being clear about who can see which records was as important as where the records live. Buyers ask both questions.

## When should I get help with data residency?

Get technical help when you need to move an existing project to a new region or split by region, and legal help when you write the DPA and privacy policy.

On the technical side, setting regions correctly at the start is part of building the product. My SaaS MVP package from $1,200 (21 days) can launch with the database, functions and storage in an EU or US region from day one. A per-region deployment with admin tools and integrations is closer to the Full SaaS Platform from $3,000 (45 days). Neither replaces a privacy lawyer, who should review your contracts, transfer mechanisms and policies.

## The bottom line

Data residency for SaaS is mostly a decision you make once, early, and then document. Choose the region where your customers are before you create the project, because Supabase and Firestore cannot change location afterwards. Move Vercel functions off the iad1 default if your database is in the EU. List every subprocessor and its transfer mechanism, SCCs or the EU-US Data Privacy Framework. Stay single region until a contract says otherwise. This is general information, not legal advice, so have a privacy professional review your specific obligations.`,
  },
  {
    slug: 'saas-csv-import',
    title: 'How to build a CSV import feature for SaaS: upload, column mapping, validation, previews and large files',
    description: 'How to build a CSV import feature for SaaS: upload, column mapping, validation, previews, background jobs, duplicates, error reports, and build vs Flatfile or OneSchema.',
    date: d,
    keywords: ['csv import feature for saas', 'CSV importer', 'column mapping', 'bulk import SaaS', 'Flatfile alternative'],
    service: 'saas-mvp-development',
    shortAnswer: 'A good CSV import feature for SaaS has five steps: upload, column mapping, validation with a preview, a background job that writes rows in batches, and an error report the user can download and fix. Build it yourself when you have one or two import types and files under a few hundred thousand rows; consider an embedded importer such as Flatfile or OneSchema when imports are core to onboarding and you have many messy formats.',
    takeaways: [
      'Treat CSV import as a five-step flow: upload, map columns, validate and preview, process in the background, and report errors.',
      'Parse large files in a streaming way, for example with Papa Parse step or chunk callbacks, so the browser and server never hold the whole file in memory.',
      'Decide the duplicate rule (skip, update or create) before you write code, and show it to the user before they confirm the import.',
      'Return a downloadable error file with the original row plus an error column, so users can fix and re-upload only the failed rows.',
      'At the time of writing, Flatfile has a free Starter plan and OneSchema\'s importer plans are quoted by sales, so budget for a sales conversation if you go that way.',
    ],
    faqs: [
      { q: 'How do I import large CSV files in a web app?', a: 'Upload the file to storage, then parse it in a background job using a streaming parser and insert rows in batches of a few hundred to a few thousand, updating a progress record as you go.' },
      { q: 'Should I validate CSV rows in the browser or on the server?', a: 'Both: validate in the browser for a fast preview, and validate again on the server because the server is the only place you can trust.' },
      { q: 'How should a SaaS handle duplicate rows in an import?', a: 'Pick a unique key such as email or SKU, then let the user choose whether matching rows are skipped or updated, and report how many of each happened.' },
      { q: 'Is Flatfile worth it for a SaaS MVP?', a: 'Usually not for a first version with one import type, but it can be worth it when customer onboarding depends on importing many messy spreadsheets.' },
      { q: 'Can Thomas Osayi build a CSV import for my SaaS?', a: 'Yes, a CSV import for one data type with mapping, validation and error reports fits in the MVP Starter package from $250 (7 days) or inside the SaaS MVP package.' },
    ],
    sources: [
      { title: 'Papa Parse documentation', publisher: 'Papa Parse', url: 'https://www.papaparse.com/docs' },
      { title: 'Pricing', publisher: 'Flatfile', url: 'https://flatfile.com/pricing' },
      { title: 'Pricing', publisher: 'OneSchema', url: 'https://www.oneschema.co/pricing' },
      { title: 'CSV Injection', publisher: 'OWASP', url: 'https://community.owasp.org/attacks/CSV_Injection' },
    ],
    body: `Almost every B2B SaaS gets the same request in its first month: "Can I upload my spreadsheet instead of typing all of this in?" Customers have their contacts, products, employees or clients in Excel or another tool, and the first thing standing between them and value is getting that data into your app.

A CSV import looks like a file input and a loop. In practice, the files are messy, the columns are named differently by every customer, the dates are in three formats, and the 40,000 row file times out your server. This post walks through how I would build a CSV import feature for SaaS, step by step, and when buying an importer makes more sense. It pairs with my post "How to add data export to a SaaS app: CSV and JSON, background jobs, permissions and security", because import and export should agree on the same format.

## What does a good CSV import flow look like?

A good import is a short wizard with five steps: upload, map columns, validate and preview, process, and report.

- Upload: the user picks a file, you check type and size, and store it.
- Map: the user matches their column headers to your fields, with automatic suggestions.
- Validate and preview: you show the first rows with problems highlighted, plus totals of valid and invalid rows.
- Process: a background job writes valid rows in batches while the UI shows progress.
- Report: a summary of created, updated, skipped and failed rows, with a downloadable error file.

Each step exists because skipping it creates support tickets. Without mapping, users rename columns in Excel and retry. Without a preview, they import 5,000 rows with swapped first and last names. Without an error file, they email you asking which rows failed.

Give users a downloadable template CSV with your exact headers and one example row. It does not replace mapping, but it reduces the number of strange files you receive.

## How should I handle the upload step?

Accept CSV (and optionally Excel), check size and encoding early, and store the original file before parsing so you can reprocess and debug.

Practical rules I use:

- Set a clear size limit in the UI (for example 50 MB) and enforce it on the server.
- Upload directly to object storage with a signed URL for big files, then pass the storage key to your API.
- Detect the delimiter. European spreadsheets often export with semicolons.
- Handle encodings. Files saved from older Excel versions may not be UTF-8, which shows up as broken accented names.
- Strip a byte order mark from the first header, or your first column will silently fail to match.

Keep the original file linked to an imports table row with status, row counts, the user and the organization. That record becomes your progress bar, your audit trail and your error report.

## How do I build column mapping that users understand?

Show each of the user's headers next to a dropdown of your fields, pre-filled with your best guess, and require only the fields you truly need.

Matching logic can start simple: lowercase the header, remove spaces and punctuation, and compare against a list of aliases per field. "E-mail", "Email Address" and "email" all map to email. "Phone #", "Mobile" and "Tel" map to phone. Show a sample value under each header so the user can see that "Name" actually contains full names.

Rules that save pain:

- Required fields are clearly marked, and the Continue button explains what is missing.
- Each of your fields can be mapped once. Two columns mapped to email is an error.
- Unmapped columns are ignored, not rejected. Optionally offer to store them as custom fields.
- Save the mapping per organization, so the second import is one click.

> Save mappings keyed by the exact header list. When the same customer uploads the same export format next month, apply the saved mapping automatically and just ask them to confirm.

## How should validation and previews work?

Validate every row against the same rules your forms use, show a preview of the first rows with errors highlighted, and never let invalid data reach the database silently.

Typical checks:

- Required values present.
- Types: numbers are numbers, dates parse, booleans are yes or no in some consistent form.
- Formats: valid emails, phone numbers normalised, country codes from a list.
- References: a "Manager email" column must match an existing user.
- Business rules: end date after start date, quantity not negative.

Reuse your schema. If your forms validate with a library such as Zod, run the same schema per row on the server so imports cannot bypass rules your UI enforces. The browser preview can run the same checks on the first few hundred rows for speed, but the server must validate everything again.

Also protect against CSV injection. OWASP describes how cells starting with characters such as =, +, - or @ can be interpreted as formulas when a file is opened in a spreadsheet. That matters most on export, but if imported values will later be exported, sanitize or escape them.

## How do I process large files without timeouts?

Move the real work into a background job that streams the file and writes rows in batches, and let the UI poll or subscribe to progress.

A serverless request that tries to parse and insert 100,000 rows will hit a timeout. Instead:

- The API creates an import record with status queued and returns immediately.
- A worker (a queue consumer, a background function or a cron-triggered job) streams the file from storage.
- A streaming parser handles rows one at a time. Papa Parse, for example, has step and chunk callbacks, can run in a web worker in the browser, and defaults to 10 MB chunks for local files, according to its docs.
- Rows are validated and inserted in batches of a few hundred to a few thousand, inside transactions.
- After each batch, the worker updates processed, created, updated and failed counts on the import record.

Make the job resumable. If it crashes at row 30,000, it should restart from the last committed batch, not from zero. Store the last processed row number on the import record. For very large Postgres imports, the COPY command into a staging table, followed by a validating INSERT from that table, is much faster than row-by-row inserts.

## How should I handle duplicates and updates?

Choose a unique key per data type, then let the user decide whether matching rows are skipped or updated, and show that choice before the import runs.

For contacts, the key is usually email. For products, SKU. For employees, an employee ID. Within a single file, check for duplicates against each other too, because the same person often appears twice. In Postgres, an upsert with ON CONFLICT on a unique index handles the database side efficiently, but the user-facing rule still needs a clear label: "If a contact with the same email already exists: skip it, or update it with values from this file."

Be careful with updates and empty cells. A blank cell in the file should usually mean "leave the current value alone", not "erase it". Make that explicit in your code and in the UI.

## What should the error report include?

Give a summary on screen and a downloadable CSV containing only the failed rows, in the original format, with an extra column explaining each error.

That lets the user fix the rows in Excel and re-upload just those rows. Messages should be human: "Row 214: email is missing" beats "ValidationError at index 213". Include the row number from the original file (counting the header), not your zero-based index.

Here is an illustration with a made-up business: a cleaning company moving 3,200 clients into a scheduling SaaS. The import reports 3,104 created, 61 updated because the email matched, and 35 failed: 22 missing emails and 13 with an invalid postcode. The user downloads the error file, fixes it in ten minutes and re-imports the 35 rows. Without the file, that is an afternoon of emails.

## Should I build it or use Flatfile or OneSchema?

Build it when you have one or two import types with predictable files; buy an embedded importer when imports are central to onboarding and formats are wildly inconsistent.

### Build your own

- Best for: MVPs and products with a few well-defined import types.
- Cost range: development time only. A solid single-type importer is a few days of work; several types with saved mappings take longer.
- Pros: full control, no per-volume fees, the same validation as the rest of your app.
- Cons: you own edge cases (encodings, Excel quirks, giant files) forever.

### Flatfile

- Best for: products where importing customer data is a major part of onboarding.
- Cost range: at the time of writing, a Starter plan at $0 a month, with Professional and Enterprise priced through sales and based on project volume, not seats.
- Pros: polished mapping and validation UI, AI-assisted mapping and transforms, enterprise features.
- Cons: another vendor and data processor in your stack, and pricing beyond the free plan needs a sales call.

### OneSchema

- Best for: B2B products with large, messy spreadsheets from many customers.
- Cost range: at the time of writing, its importer plans are listed as contact us, with the Starter importer handling spreadsheets up to 1 million rows and Pro up to 10 million.
- Pros: embeddable importer, validation templates, error monitoring, regional hosting on higher plans.
- Cons: sales-led pricing and a vendor dependency in a core workflow.

## When should I get help building an import feature?

Get help when imports are blocking customer onboarding or when your current importer times out, duplicates data or silently drops rows.

A single import type with mapping, validation, background processing and error reports is a focused piece of work. It fits within the MVP Starter package from $250 (7 days) if it is the one workflow you need, or inside the SaaS MVP package from $1,200 (21 days) as part of a full first version. If an AI-built importer is breaking on real files, the Fix Plus Features package from $200 covers up to three fixes plus one small feature.

## The bottom line

A CSV import feature for SaaS is a five-step flow, not a file input: upload, map, validate and preview, process in the background, and report. Stream large files instead of loading them, write in resumable batches, pick a clear duplicate rule, treat blank cells as "no change", and give users a downloadable error file. Build it yourself for a few predictable import types, and look at Flatfile or OneSchema when importing messy spreadsheets is the heart of your onboarding.`,
  },
  {
    slug: 'saas-landing-page',
    title: 'SaaS landing page: the sections that convert, pricing, demo video, honest social proof and a fast Next.js build',
    description: 'What a SaaS landing page needs: the sections that convert, pricing on the page, demo video, real social proof, waitlist vs live signup, speed, SEO and a Next.js build.',
    date: d,
    keywords: ['saas landing page', 'SaaS landing page sections', 'SaaS homepage', 'landing page for SaaS startup', 'Next.js landing page'],
    service: 'saas-mvp-development',
    shortAnswer: 'A SaaS landing page that converts says who it is for and what outcome it delivers in the first screen, shows the product working (a screenshot or a short demo video), explains how it works in three or four steps, shows pricing or at least a starting price, and ends with one clear call to action. Use social proof only if it is real, and build it fast: a static Next.js page that meets Core Web Vitals is a strong default.',
    takeaways: [
      'The first screen should name the customer, the outcome and one call to action, with the product visible.',
      'Showing pricing, or at least a starting price, on the landing page filters out bad-fit leads and answers the question most visitors came with.',
      'A short product video or real screenshots do more than abstract illustrations, because visitors want to see the actual app.',
      'Use only real testimonials, logos and numbers; the FTC rule announced in August 2024 bans fake reviews and testimonials, including AI-generated ones.',
      'Use a waitlist when the product is not usable yet and live signup as soon as a stranger can get value without your help.',
    ],
    faqs: [
      { q: 'What sections should a SaaS landing page have?', a: 'A hero with the outcome and call to action, a product visual, a problem section, how it works, key features as benefits, social proof if you have it, pricing, an FAQ and a final call to action.' },
      { q: 'Should a SaaS landing page show pricing?', a: 'Usually yes, because a visible starting price answers the most common question and filters out visitors who were never going to buy.' },
      { q: 'Should I use a waitlist or live signup?', a: 'Use a waitlist while the product cannot deliver value without you, and switch to live signup as soon as a new user can sign up and succeed on their own.' },
      { q: 'How fast should a SaaS landing page load?', a: 'Google\'s Core Web Vitals guidance says Largest Contentful Paint should happen within 2.5 seconds, Interaction to Next Paint should be under 200 milliseconds and Cumulative Layout Shift under 0.1.' },
      { q: 'How much does Thomas Osayi charge for a SaaS landing page?', a: 'A one-page landing site starts at $150 with the Starter Site package (7 days), and a landing page plus working product starts with the MVP Starter from $250.' },
    ],
    sources: [
      { title: 'Understanding Core Web Vitals and Google search results', publisher: 'Google Search Central', url: 'https://developers.google.com/search/docs/appearance/core-web-vitals' },
      { title: 'Federal Trade Commission announces final rule banning fake reviews and testimonials', publisher: 'Federal Trade Commission', url: 'https://www.ftc.gov/news-events/news/press-releases/2024/08/federal-trade-commission-announces-final-rule-banning-fake-reviews-testimonials' },
      { title: 'Metadata and OG images', publisher: 'Next.js', url: 'https://nextjs.org/docs/app/getting-started/metadata-and-og-images' },
    ],
    body: `Many SaaS landing pages have the same problem: they describe the founder's vision instead of the customer's problem. "The future of collaborative workflow intelligence" tells a visitor nothing. "Schedule your cleaning crews and send clients automatic reminders" tells them whether to keep reading in three seconds.

This post is a practical guide to a SaaS landing page: which sections earn their place, whether to show pricing, how to use a demo video, what counts as honest social proof, when to use a waitlist instead of live signup, and how to build the page so it is fast and indexable. If you are still deciding between a single page and a multi-page site, my post "Landing page vs website: which do you need?" covers that first. If your product is not ready yet, "SaaS waitlist page: what to collect, double opt-in, referrals, email tools and turning signups into beta users" goes deeper on that version of the page.

## What should the first screen of a SaaS landing page say?

The first screen should say who the product is for, what outcome it delivers, and what to do next, with the product itself visible.

That is four elements:

- A headline about the outcome, in the customer's words.
- A one or two sentence subheadline that says how, and for whom.
- One primary call to action, such as "Start free" or "Book a demo", and at most one secondary action.
- A real product visual: a screenshot, a short loop or a video thumbnail.

Avoid the trap of three equally loud buttons. Decide what the main conversion is. For a self-serve product it is signup. For a high-ticket B2B product it may be a demo call. Everything on the page should push toward that one action.

Test the headline by reading it to someone who has never heard of the product. If they cannot tell you what it does in one sentence, rewrite it. Specific beats clever every time.

## Which sections actually help a SaaS page convert?

The sections that help are the ones that answer a visitor's questions in the order they have them: what is it, does it fit me, how does it work, can I trust it, what does it cost, and what now.

A structure that works for most products:

- Hero: outcome, audience, call to action, product visual.
- Problem: the current painful way, described specifically.
- How it works: three or four steps from signup to result.
- Features as benefits: each feature tied to a result, with a screenshot.
- Social proof: real customers, real results, or nothing.
- Pricing: plans or a starting price.
- FAQ: the objections you hear on calls.
- Final call to action: repeat the main action.

Cut anything that does not answer one of those questions. Generic "trusted by teams everywhere" sections, stock photos of people pointing at laptops, and long mission statements usually make the page longer without making it more convincing.

## Should I put pricing on the landing page?

Yes in most cases, because pricing is the question most visitors arrive with, and hiding it sends serious buyers away and keeps unqualified ones on your calendar.

If you have simple plans, show them in full. If your pricing is custom, show a starting price or explain what it depends on. "From $99 a month" is far better than "Contact us" for a product a small business would buy with a card.

![SQWAD pricing page: price follows the revenue creators drive](/shots/sqwad-pricing.jpg)

On SQWAD, the creator program software I build for Shopify brands, the pricing page explains that price follows the revenue creators drive, and the tiers are listed publicly with a first month free. That framing ties price to an outcome the buyer already cares about, which is the job pricing copy should do.

Pricing tips that apply widely: highlight one recommended plan, show annual and monthly clearly, list what is included in plain words, and put the trial or guarantee terms next to the button.

## Do I need a demo video?

A short demo video helps when the product is visual or the workflow is new, but real screenshots alone often do the job for simple products.

If you make one, keep it short, show the real product, and start with the result rather than the login screen. Add captions, because many people watch without sound. Load the video lazily with a poster image so it does not slow the first screen.

![SQWAD homepage section with a 30-second product video: "Creator program stuck in your DMs?"](/shots/sqwad-home-s2.jpg)

The SQWAD homepage uses a 30-second product video under a problem-first headline, "Creator program stuck in your DMs?". The headline names the pain, and the video shows the product solving it. For a product with a multi-step workflow, that pairing does more than a paragraph of feature copy.

## What counts as honest social proof?

Social proof is only useful if it is real: named customers, real quotes with permission, and results you can back up. If you do not have any yet, leave the section out.

The FTC announced a final rule in August 2024 that bans fake reviews and testimonials, including AI-generated ones from people who do not exist, and undisclosed insider reviews. Beyond the legal risk, fake logos and invented numbers are easy to spot and destroy trust with exactly the buyers you want.

![SQWAD case study page: TheHoopGang, $500K+ revenue attributed to creator videos, 3.7x return on ad spend across 759 creator ads, $41K+ commission paid, 62 creators (figures as published on joinsqwad.com)](/shots/sqwad-case-studies-thehoopgang.jpg)

SQWAD's published TheHoopGang case study is the kind of proof that works: one named brand, specific figures ($500K+ revenue attributed to creator videos, 3.7x return on ad spend across 759 creator ads, $41K+ commission paid to creators, 62 creators, under 10 months), and a page that explains how they got there. One real case study beats a wall of anonymous five-star quotes.

Early on, honest alternatives are fine: a founder note explaining why you built it, a clear guarantee or free trial, and a public changelog that shows the product is alive.

> If you have no customers yet, do not fill the gap with placeholders. A strong how-it-works section and a free trial convert better than proof nobody believes.

## Should I use a waitlist or live signup?

Use a waitlist when a stranger cannot yet get value without your help, and switch to live signup the moment they can.

A waitlist is right when the product is still being built, when you are hand-onboarding the first customers, or when access is limited by capacity. It lets you collect emails and qualify people with one or two questions. The risk is that a waitlist page stays up long after the product works, and every visitor who wanted to try it today leaves.

Live signup is right when the core workflow works, billing is connected, and onboarding gets a new user to their first result without a call. At that point, every extra step between the visitor and the product costs conversions.

A middle path that works well: live signup for self-serve plans and a "Book a demo" link for larger teams.

## How do I make a SaaS landing page fast and good for SEO?

Render it as static HTML, keep the first screen light, and meet Google's Core Web Vitals thresholds: Largest Contentful Paint within 2.5 seconds, Interaction to Next Paint under 200 milliseconds, and Cumulative Layout Shift under 0.1.

The practical checklist:

- Serve the hero image as an optimised, correctly sized image and mark it as a priority.
- Reserve space for images and videos so the layout does not jump.
- Load chat widgets, analytics and video players after the main content.
- Use one h1 with the main phrase people search for, and descriptive headings for each section.
- Write a unique title and meta description, and add Open Graph images so links look right when shared.
- Put the FAQ on the page as real text, not inside images.

The landing page is also where search traffic arrives, so think about which queries it should rank for. Usually that is the product category plus the audience, such as "scheduling software for cleaning companies". Supporting articles and comparison pages can then target the longer questions.

## How should I build a SaaS landing page in Next.js?

Build it as a statically rendered route in the same Next.js app as the product, or as a separate marketing site, with metadata set through the Next.js metadata API.

In the App Router, the landing page lives at app/page.tsx (or under a route group such as app/(marketing)/page.tsx) and the product lives under app/(app)/ behind authentication. Export a metadata object or use generateMetadata for the title and description, and add an opengraph-image file for share previews. Keep the page as a server component with small client components only where needed, such as the pricing toggle or the video player.

Keeping marketing and product in one repository means one deploy, shared components and one domain. Splitting them makes sense once a marketing team needs to edit pages in a CMS without touching product code.

For a deeper sense of what a full site would cost, the website cost calculator on my site gives a quick estimate.

## How much does a SaaS landing page cost?

A one-page landing site with me starts at $150 with the Starter Site package (7 days). A multi-page marketing site with up to 5 pages and local SEO is the Business Site from $450 (14 days).

If you need the product behind the page too, the MVP Starter from $250 (7 days) builds a working first version of one workflow, and the SaaS MVP from $1,200 (21 days) adds auth, a dashboard, a database and payments, so the "Start free" button leads somewhere real.

## The bottom line

A SaaS landing page converts when it is specific: who it is for, what outcome it delivers, how it works, what it costs and what to do next, with the real product visible. Show pricing or a starting price, use a short demo video where the workflow is new, and only show social proof that is real. Use a waitlist until the product works without you, then switch to live signup. Build it as a fast, static Next.js page that meets Core Web Vitals, and keep the call to action pointed at one thing.`,
  },
];
