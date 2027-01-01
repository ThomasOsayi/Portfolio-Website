// Generated articles, batch 58 (Jan 1 2027). Prices come only from the packages in seo.ts.
// Third-party prices, limits and platform facts verified on Jan 1 2027 against the pages listed in each post's sources.
import type { Post } from '../seo';

const d = '2027-01-01';

export const postsGen58: Post[] = [
  {
    slug: 'google-maps-wrong-business-location',
    title: 'Google Maps showing the wrong location for my business? How to fix the pin, the address and the edits that keep moving it',
    description: 'Google Maps wrong location for your business? Fix the pin and address in Business Profile, handle suggested edits and tampering, and make your website match.',
    date: d,
    keywords: ['Google Maps wrong location for my business', 'move Google Business Profile pin', 'Google Maps pin in wrong place', 'service area business hide address', 'Google Business Profile suggested edits'],
    service: 'nextjs-website-development',
    shortAnswer: 'Sign in to your Google Business Profile, go to Edit profile, then Location, select Edit next to Business location, and either correct the address or select Adjust to drag the pin onto your door, then save. Changes usually appear within about 10 minutes but can take up to 30 days, an address change may require verifying again, and your website should show the exact same name, address and phone so Google trusts the fix.',
    takeaways: [
      'The fix for a wrong pin lives in Google Business Profile under Edit profile, Location, Business location, where Adjust lets you move the pin by hand.',
      'Google says adding or updating a business address may require verifying the business again, so change it once and get it right.',
      'Service-area businesses can turn off Show business address to customers so the profile shows only a service area.',
      'When someone suggests an edit, Google notifies the owner and gives 4 days to accept or reject it before it may publish the change.',
      'Your website, schema markup and Business Profile should list the same name, address and phone, because Google can use the website as supporting evidence.',
    ],
    faqs: [
      { q: 'How long does it take for a moved pin to show on Google Maps?', a: 'Google says Business Profile edits usually appear within about 10 minutes but can take up to 30 days while they are reviewed.' },
      { q: 'Will changing my address get my profile suspended?', a: 'An address change is a normal edit, but Google says it may require verifying the business again, and edits that look inconsistent with other information are more likely to be held for review.' },
      { q: 'Why does my pin move back after I fix it?', a: 'Usually because a suggested edit from a Maps user or a Google update overrode it, so check the profile for blue text or a notice at the top of the editor and reject or correct the change.' },
      { q: 'Can I hide my home address on Google Maps?', a: 'Yes, if you are a service-area business you can turn off Show business address to customers in the Location section, and the profile will show only your service area.' },
      { q: 'Can Thomas Osayi make my website match my Business Profile?', a: 'Yes, the Business Site package from $450 (14 days, up to 5 pages) includes local SEO setup, including a consistent address block and LocalBusiness schema that matches your profile.' },
    ],
    sources: [
      { title: 'Drop a pin for your businesses', publisher: 'Google Business Profile Help', url: 'https://support.google.com/business/answer/6279343' },
      { title: 'Fix a missing address or wrong pin location', publisher: 'Google Maps Help', url: 'https://support.google.com/maps/answer/10010575?hl=en' },
      { title: 'Understand Google updates on your Business Profile', publisher: 'Google Business Profile Help', url: 'https://support.google.com/business/answer/3480441?hl=en' },
      { title: 'Edit place information in Google Maps', publisher: 'Google Maps Help', url: 'https://support.google.com/maps/answer/7084895' },
      { title: 'Local Business (LocalBusiness) structured data', publisher: 'Google Search Central', url: 'https://developers.google.com/search/docs/appearance/structured-data/local-business' },
    ],
    body: `Few things are more frustrating for a local business than a customer calling from the wrong street. The address on your profile looks right, but the red pin sits two blocks away, on the back of the building, or in the middle of a parking lot. Sometimes you fix it and a week later it drifts again.

This post walks through how I would fix a wrong Google Maps location for a business, in the order I would do it: the Business Profile setting that actually controls the pin, what to do if you serve customers at their location, what triggers a new verification, how suggested edits from strangers move your pin, and how your website helps Google believe the correct address. Every setting name below comes from Google's own help pages, checked at the time of writing.

## Why is Google Maps showing the wrong location for my business?

Most wrong locations come from one of four things: a geocoding guess, a pin that was never adjusted, an edit someone else suggested, or conflicting addresses across the web.

When you type an address into Google Business Profile, Google converts it into a point on the map. For most buildings that point is close enough. For strip malls, corner lots, new construction, business parks, suites inside a larger building and rural roads, it can land on the wrong entrance or the wrong side of the block. If nobody ever moved the pin by hand, that guess stays.

The other causes are less obvious:

- A Maps user suggested a different pin location or address, and Google accepted it.
- Google updated your profile on its own because another source said your information was outdated. Google calls these Google updates.
- Your website, directory listings or old signage show an older address, so Google has mixed signals.
- You moved, and the old location still exists as a separate place on the map.

Knowing which one you have matters, because the first two are fixed inside your profile, while the last two need cleanup outside it.

## How do I move my pin in Google Business Profile?

Open your Business Profile, choose Edit profile, then Location, select Edit next to Business location, then select Adjust, drag the map until the pin is on your business, and select Done and Save.

That is the exact path on Google's "Drop a pin for your businesses" help page at the time of writing. A few details make it work better:

- Zoom in to satellite view before you drag, so you can see the actual entrance rather than the roof.
- Put the pin on the door customers use, not the center of the building. For a suite in an office complex, put it on the entrance closest to your suite.
- If Google cannot find your address at all, the same screen offers Adjust so you can set the pin manually.
- Save once. Repeated small moves in a short period add edits to review and do not speed anything up.

Google's help page says changes usually appear within about 10 minutes but can take up to 30 days. If the pin has not moved after a few days, check the profile for a notice before you edit again.

> Before you drag anything, take a photo of your storefront signage with the street visible. If the edit is questioned later, you will want proof of where the business really is.

## What if the address is right but the pin is still in the wrong place?

Keep the address text as it is and only move the pin with Adjust, because the address and the pin are stored separately.

This is the most common case I see: the street address is correct, but the pin sits on a neighbor, on the far side of a freeway, or on the rear loading dock. Customers following driving directions end up at the pin, not at the text. So the text can be perfect while directions are still wrong.

On the public side, Google Maps also has a Suggest an edit option, then Wrong pin location or address, which any signed-in user can submit. Google notes that those edits are public and reviewed. As the owner you should use your Business Profile instead, because your edits on a verified profile are checked against Google's guidelines and come from the account that manages the listing.

If the pin is right in your profile but wrong in the Maps app, give it time and then check whether a Google update or a user edit replaced it. I cover how to spot those below.

## Should a service-area business hide its address?

Yes, if you go to customers and do not serve them at your location, Google lets you turn off Show business address to customers so only your service area shows.

The path is the same: Edit profile, then Location, Edit next to Business location, then switch off Show business address to customers and save. Google's help page says that if you have not entered a service area, Google will choose a local area for you, so add your real service area while you are there.

Google's rule for storefront addresses is clear on the help page: only show one if the location has permanent signage and can meet customers in person during your stated hours. A plumber working from home, a mobile detailer or a house cleaner usually should hide the address. Google also says businesses with age-restricted products, such as alcohol, cannabis or weapons, must keep an eligible storefront and cannot run only as service-area businesses.

Hiding the address also fixes one kind of "wrong location" complaint: a pin on your home street that brings strangers to your front door. I wrote a longer post on the website side of this, "Service-area business website without an address: local SEO with no storefront".

## Will changing my address make me verify again?

Possibly, yes: Google states that adding or updating a business address may require verifying your business again.

That is why I treat an address change as a one-time, careful edit rather than something to experiment with. Moving a pin a few meters onto the correct entrance is a small edit. Changing the street, the city, or switching between a storefront and a service-area setup is a bigger one, and it is more likely to trigger a new review or verification.

Good habits before a real address change:

- Update signage first if you moved, so a video verification can show the new location.
- Have a utility bill, lease or business license with the new address ready.
- Make the change once, with the suite number formatted the way the post office formats it.
- Update your website on the same day, so the two match when Google checks.

If verification gets stuck, my post "Google Business Profile verification: how it works now, video verification and how to fix a stuck review" covers the current options. If the edit leads to a suspension, "Google Business Profile suspended? Why it happens, how to appeal, and what your website must match" covers the appeal.

## Who keeps changing my business location?

Usually either a Maps user who suggested an edit or Google itself applying an update, and both show up in your profile editor.

Google's help page on Google updates explains how to spot them. In the profile editor, information that Google changed appears in blue text, and a notice appears at the top of the page when there are updates. For suggested user edits that need review, the owner gets an email or in-product notification and has 4 days to accept or reject the change. If the owner does not respond in 4 days, Google may publish the edit if other public information, such as the business website, supports it.

That last sentence is why so many pins drift. An owner ignores one email, someone suggested a different entrance, and four days later the pin moves. It is also why your website matters, which I come back to below.

What I recommend:

- Make sure the email on the Business Profile account is one you actually read, not an old employee address.
- Check the profile once a month for blue text, even if nothing seems wrong.
- Reject wrong suggestions within the 4-day window and re-save the correct pin if needed.

## What if a competitor or stranger keeps moving my pin?

Treat repeated wrong edits as tampering: reject each one quickly, keep records, and contact Business Profile support with your evidence.

Google's Maps help page on editing places says it reviews user edits, and that edits which significantly change a business may be rejected or treated as possibly fraudulent. That protects you to a point, but a persistent bad actor can still submit edits that look plausible, especially for a business in a shared building.

A practical routine:

- Reject the edit in your profile as soon as you get the notification.
- Screenshot the notification, the date and the suggested change each time.
- Keep photos of your signage, entrance and street view, plus a lease or utility bill.
- Use the Business Profile help center to contact support and explain the pattern, with the screenshots attached.
- Add more managers to the profile so more than one person sees the alerts, and remove anyone who no longer works with you.

Do not respond by editing a competitor's listing in return. That is exactly the kind of behavior Google's guidelines are written to catch, and it puts your own profile at risk.

## How does my website help Google trust the correct address?

Your website is one of the public sources Google can check, so show the exact same name, address and phone, and back it up with LocalBusiness schema.

This is often called NAP consistency: name, address, phone. Pick one format and use it everywhere. If your profile says "Suite 204", your footer, contact page and schema should not say "#204" on one page and "Ste 2" on another.

![The contact page I built for Artistic Printing, with the address, phone, email and hours shown as plain text](/shots/artistic-contact.jpg)

On the Artistic Printing site I built, the contact page shows the address, phone, email and hours as real text, not inside an image, so both people and search engines can read it. That is the pattern I would copy.

For structured data, Google's LocalBusiness documentation lists address and name as required, and geo as recommended, with latitude and longitude each at least 5 decimal places. Use the coordinates of your correctly placed pin, so your schema and your profile point to the same spot. My post "Schema markup for a small business: LocalBusiness, Service, FAQ and review rules" shows a full example.

If you embed a map, embed your actual business listing rather than a raw address search, so the map on your site matches the pin. "How to embed Google Maps on a website" explains the options.

## A worked example: fixing a drifting pin

Here is an illustration with a made-up business: a nail salon in a strip mall where customers keep arriving at the dry cleaner next door.

The owner checks the profile and sees the address is correct, but the editor shows blue text on the location, which means a Google update or accepted user edit moved the pin. She opens Edit profile, then Location, selects Adjust, switches to satellite view and drags the pin onto her own door. She saves once.

Next she checks her website. The footer says "Ste. B", the contact page says "Unit B" and the old booking widget still lists the address from before a move. She standardizes everything to "Suite B", updates the LocalBusiness schema with the new pin coordinates, and replaces the map embed with her actual listing.

Finally she changes the profile's notification email to one she reads daily and adds her manager as a second user. The next time someone suggests a different pin, she rejects it on day one instead of letting the 4-day window run out.

If your site is on a builder and you cannot control schema or the footer layout easily, that is the point where a custom site helps. The Business Site package starts from $450 (14 days, up to 5 pages) and includes local SEO setup, which is where I would put the consistent address block and schema.

## The bottom line

When Google Maps shows the wrong location for your business, fix it in Business Profile: Edit profile, Location, Edit next to Business location, then correct the address or use Adjust to drag the pin onto your door and save once. Hide the address if you are a service-area business. Expect a possible re-verification after a real address change, watch for blue text and suggested edits, and respond inside the 4-day window. Then make your website, footer and LocalBusiness schema match the profile exactly, because that is the evidence Google looks for when it decides which location is true.`,
  },
  {
    slug: 'wix-vs-godaddy',
    title: 'Wix vs GoDaddy website builder: current prices, features and which to pick (plus a custom site option)',
    description: 'Wix vs GoDaddy website builder: prices at the time of writing, ease of use, SEO, booking and selling, and an honest pick for each kind of business owner.',
    date: d,
    keywords: ['Wix vs GoDaddy website builder', 'Wix vs GoDaddy pricing', 'GoDaddy Airo vs Wix', 'best website builder for small business', 'Wix or GoDaddy for small business'],
    service: 'nextjs-website-development',
    shortAnswer: 'Pick GoDaddy if you want the cheapest, fastest way to get a simple site live, since its paid builder plans start at $9.99 a month at the time of writing. Pick Wix if you want more design control, more apps and a stronger built-in store, with paid plans from $17 a month billed annually. If you need custom booking, quotes or features neither builder handles well, a custom-built site costs more up front but you own the code.',
    takeaways: [
      'At the time of writing, Wix paid plans are Light $17, Core $29, Business $39 and Business Elite $159 a month billed annually, according to Wix.',
      'GoDaddy says its AI website builder starts free with no credit card and has a paid plan from $9.99 a month, with published builder prices from $9.99 to $20.99 a month.',
      'GoDaddy says its annual plans include a free domain, and intro discounts on plans and domains end at renewal, so compare renewal prices before you commit.',
      'Neither builder exports your site as code, so switching later means rebuilding the site somewhere else.',
      'A custom-built site makes sense when booking, quotes, ordering or admin tools are the reason the website exists.',
    ],
    faqs: [
      { q: 'Is Wix or GoDaddy cheaper?', a: 'GoDaddy is cheaper to start, with paid builder plans from $9.99 a month at the time of writing, against $17 a month for Wix Light billed annually.' },
      { q: 'Can I sell online on the cheapest Wix plan?', a: 'No, at the time of writing Wix says the Light plan does not accept payments, and online payments start on the Core plan at $29 a month billed annually.' },
      { q: 'Is there a free plan on Wix or GoDaddy?', a: 'Yes, both let you start free: Wix shows its ads and a Wix-branded address on free sites, and GoDaddy says you can start its AI builder without a credit card.' },
      { q: 'Can I move a Wix or GoDaddy site to another platform?', a: 'Not as code, so moving means rebuilding the pages elsewhere and setting 301 redirects from your old URLs to keep your search rankings.' },
      { q: 'What does Thomas Osayi charge for a custom site instead?', a: 'The Starter Site package is from $150 (7 days, one page) and the Business Site package is from $450 (14 days, up to 5 pages with a booking or quote form and local SEO).' },
    ],
    sources: [
      { title: 'Wix premium plans explained', publisher: 'Wix', url: 'https://www.wix.com/blog/wix-premium-plans' },
      { title: 'AI Website Builder', publisher: 'GoDaddy', url: 'https://www.godaddy.com/websites/ai-website-builder' },
      { title: 'How much does a website cost in 2026?', publisher: 'GoDaddy', url: 'https://www.godaddy.com/resources/skills/how-much-does-a-website-cost' },
      { title: 'GoDaddy Website Builder vs. Wix: an in-depth comparison', publisher: 'GoDaddy', url: 'https://www.godaddy.com/resources/godaddy-vs-wix' },
    ],
    body: `Wix and GoDaddy both promise the same thing: a business website tonight, without a developer. They get there in different ways. GoDaddy leans on its AI builder, Airo, to generate a simple site fast and keeps the editor deliberately limited. Wix gives you a much bigger editor, an app market and a real online store, and asks a bit more of your time and your budget.

I build custom sites in Next.js for a living, so I will also tell you when neither builder is the right call. But for a lot of small businesses one of these two is perfectly fine, and the goal of this post is to help you pick the right one with prices checked at the time of writing.

## What is the main difference between Wix and GoDaddy?

GoDaddy is built for speed and simplicity, while Wix is built for flexibility and more features.

With GoDaddy, you describe your business, Airo drafts a site, and you adjust sections, text and photos. The editor keeps you inside a structure, which makes it hard to break the layout and also hard to make something distinctive. GoDaddy's builder page says plans include AI credits that expire at the end of each billing cycle and do not roll over.

Wix gives you a drag and drop editor where you can place elements almost anywhere, plus AI site generation if you want a starting point. It has a large app market for bookings, events, restaurants, memberships and stores. More freedom means more decisions, and it is easier to end up with a page that looks fine on desktop and cluttered on a phone.

So the real question is not which builder is better. It is whether you want a fast, simple site you rarely touch, or a flexible site you will keep adding to.

## How much do Wix and GoDaddy cost at the time of writing?

At the time of writing, Wix paid plans run from $17 to $159 a month billed annually, and GoDaddy's builder plans start at $9.99 a month.

Wix lists these plans on its own pricing explainer, updated December 16, 2026:

- Light: $17 a month billed annually, $24 billed monthly, 2 GB storage, no online payments.
- Core: $29 a month billed annually, $36 monthly, 50 GB, accepts payments.
- Business: $39 a month billed annually, $46 monthly, 100 GB, accepts payments.
- Business Elite: $159 a month billed annually, $172 monthly, unlimited storage.

Wix also has a free plan, which shows Wix ads and a Wix-branded web address, and you must upgrade to accept online payments.

GoDaddy's AI website builder page says you can start free without a credit card and mentions a $9.99 a month plan. GoDaddy's own "How much does a website cost" article lists its website builder at $9.99 to $20.99 or more per month, and its Wix comparison article, dated March 9, 2026, lists $9.99, $15.99 and $20.99 monthly tiers. When I checked, GoDaddy's plans page did not display the prices in a form I could read, so confirm the exact tier and term at checkout. GoDaddy says annual plans include a free domain.

> Look at the renewal price before you pay for a long term. Intro discounts on the plan and the free first-year domain both end, and the renewal is what you pay for the life of the site.

## Which option fits which business?

Each option suits a different kind of owner, so here is how I would sum them up, including a custom-built site.

### Wix

- Best for: owners who want design control, plan to add pages, and may sell products, bookings or memberships.
- Cost range: free to start, then $17 to $159 a month billed annually at the time of writing, plus paid apps if you need them.
- Pros: flexible editor, large app market, built-in store on Core and above, solid blogging, many templates.
- Cons: easy to overbuild, pages can get heavy, no code export, and the cheapest paid plan cannot take payments.

### GoDaddy Website Builder (Airo)

- Best for: owners who need a simple, credible site fast and do not plan to change it often.
- Cost range: free to start, paid plans from $9.99 a month, with published builder prices up to $20.99 a month or more at the time of writing.
- Pros: very fast setup with AI, hard to break the layout, domain, email and site in one account.
- Cons: limited design control, fewer integrations than Wix, AI credits do not roll over, no code export.

### A custom-built site

- Best for: businesses where booking, quotes, ordering or an admin tool is the reason the site exists, or where speed and design need to stand out.
- Cost range: my packages start with the Starter Site from $150 (7 days, one page), the Business Site from $450 (14 days, up to 5 pages with a booking or quote form and local SEO) and the Full Custom Build from $1,200 (21 days, custom features, CMS or admin tools). Domain and hosting are separate.
- Pros: you own the code, no builder subscription, fast pages, and features shaped around how you actually work.
- Cons: higher up-front cost, changes usually go through a developer or a CMS you set up, and you need someone to call when something breaks.

## Which is easier for a beginner?

GoDaddy is easier on day one, and Wix is easier to grow with once you know what you want.

If you have never built a site, GoDaddy's guided, AI-first flow gets you to a published page with the fewest choices. You pick a style, edit the generated text, add your phone number and hours, connect a domain, and you are live.

Wix asks more of you but also teaches you more. Once you understand sections, the mobile editor and the app market, you can add a booking page, a blog or a store without switching platforms. The risk is that beginners add too much: big sliders, several fonts, pop-ups and animations that slow the site down.

A simple test: write down every page you need and every action a customer should take (call, book, buy, request a quote). If the list is short and stable, GoDaddy is enough. If it will grow, start on Wix.

## Which is better for SEO?

Both cover the basics of SEO, and for most local businesses the content you write matters more than which builder you choose.

Both let you set page titles and descriptions, connect a custom domain with SSL, and publish a mobile-friendly site. In my experience Wix gives you more detailed SEO settings, such as redirects and per-page controls. I wrote a longer review in "Is Wix good for SEO? An honest answer for small business owners".

What moves rankings for a local business is usually the same on either platform:

- One page per main service, with the city you serve in the title and first paragraph.
- A Google Business Profile with the same name, address and phone as your site.
- Real photos, real reviews and clear prices or starting prices.
- Fast pages on a phone, which means compressing images and avoiding heavy widgets.

If you need very specific control, such as custom schema on every service page or a programmatic set of location pages, that is where builders start to feel tight.

## Which is better for booking appointments and selling online?

Wix is stronger for both, because its store and booking tools are more complete and there are more apps to extend them.

On Wix, online payments start on the Core plan at the time of writing, and Wix Bookings and Wix Stores are mature. GoDaddy's AI builder page lists payment processing among what its plans include, and booking appears as a feature and integration. For simple appointment requests and a small product list, either can work. Check which GoDaddy tier includes what you need before you commit.

Where both builders run out is custom logic: packages that expire after a set number of sessions, deposits that depend on the service, quote forms that price a job from several inputs, or an admin view your staff can use.

![The first step of the booking flow I built for Astiglow, where clients choose a service with prices shown](/shots/astiglow-book.jpg)

For Astiglow, a waxing studio, I built online booking and service packages into a custom site, with a booking flow that starts by choosing a service with its price. That kind of flow is possible on a builder with an app, but it is much easier to shape exactly when you own the code.

## What does each cost over three years?

Over three years, the gap between GoDaddy and Wix is a few hundred dollars, and a custom site can land in the same range once you remove the builder subscription.

Here is an illustration using the published prices at the time of writing, for a made-up dog groomer that needs a simple five-page site. These are my own calculations and ignore taxes, apps and renewals that might change.

- GoDaddy at $9.99 a month: about $360 over 36 months. At $20.99 a month: about $756.
- Wix Light at $17 a month billed annually: $612 over three years. Wix Core at $29, needed to take payments: $1,044.
- Custom Business Site from $450 one time, plus domain and hosting. Hosting for a small site like this is often low cost, but get the exact figure quoted before you start.

The cheapest option on paper is GoDaddy. The best value depends on what the site has to do. If it needs online booking that fits how the groomer really schedules, paying for a builder plus a booking app for three years can cost more than building it once. My website cost calculator gives a quick estimate for your own page count and features.

## Can I switch later if I pick the wrong one?

Yes, but neither builder exports your site as code, so switching means rebuilding and redirecting.

Your domain is portable and your content (text and photos) can be copied, but layouts, apps and store setups do not move. The important step when you switch is mapping every old URL to its new one with 301 redirects so you keep the search traffic you have earned. "How to move from Wix or Squarespace without losing your Google rankings" covers that process in detail, and the same approach applies to GoDaddy.

If you already suspect you will outgrow a builder within a year, it may be cheaper to start custom than to pay for a builder and a rebuild.

## So which should I choose?

Choose based on what your site needs to do in the next two years, not on which builder has the lowest first-month price.

- You need a basic online presence fast, with contact info, services and hours: GoDaddy.
- You want to control the design, add a blog, and maybe sell products or take bookings: Wix, on Core or higher if you need payments.
- You already have a GoDaddy domain and email and want everything in one place: GoDaddy is convenient, but you can still point that domain at a Wix or custom site. "How to connect a GoDaddy domain to Vercel" shows how for a custom site.
- Booking, quotes, ordering or an admin dashboard is the heart of your business: a custom site.

If you are weighing other builders too, "Wix vs Squarespace" and "GoDaddy website builder vs a custom website" go deeper on those choices.

## The bottom line

In the Wix vs GoDaddy website builder decision, GoDaddy wins on speed and starting price, with paid plans from $9.99 a month at the time of writing, and Wix wins on flexibility, apps and selling online, with paid plans from $17 a month billed annually and payments from Core at $29. Check renewal prices before you commit to a long term, remember neither builder exports code, and if custom booking, quotes or admin tools are the reason your site exists, compare the three-year cost of a builder against a custom site before you choose.`,
  },
  {
    slug: 'web-hosting-renewal-price-increase',
    title: 'Why did my web hosting renewal price go up? Intro pricing, add-ons and what to do before you renew',
    description: 'Why did my web hosting renewal price go up? How intro and renewal pricing work, real examples from Hostinger and Bluehost, how to read your bill, and your options.',
    date: d,
    keywords: ['why did my web hosting renewal price go up', 'web hosting renewal price', 'hosting intro vs renewal price', 'Hostinger renewal price', 'Bluehost renewal price'],
    service: 'nextjs-website-development',
    shortAnswer: 'Your hosting renewal price went up because the low price you signed up at was an introductory discount that only applied to the first term, and the plan now renews at the regular rate. Domain registration, privacy protection, SSL and security add-ons often renew on the same bill at full price too. Check the renewal amount in your account, remove add-ons you do not need, ask about retention offers, or move to a host that fits your site.',
    takeaways: [
      'Most shared hosts advertise a first-term intro price and renew at a much higher regular rate, which is stated in the fine print.',
      'At the time of writing, Hostinger Premium is $1.99 a month for 48 months paid upfront and renews at $10.99 a month for 12 months.',
      'At the time of writing, Bluehost Starter is $4.99 a month for 12 months and renews at $13.79 a month, according to its pricing page.',
      'Free first-year domains, domain privacy, premium SSL and security scanners often renew on the same invoice at full price.',
      'Before renewing, check your account for the exact renewal amount, cut add-ons, ask for a retention offer, or plan a move well before the renewal date.',
    ],
    faqs: [
      { q: 'Is it normal for hosting to cost more at renewal?', a: 'Yes, most shared hosting is sold with a promotional first-term price, and the host\'s own fine print says the plan renews at a higher regular rate.' },
      { q: 'Can I get the intro price again?', a: 'Usually not on the same account, since intro rates apply to new customers and first terms, but some hosts offer retention discounts if you ask before you cancel.' },
      { q: 'Is it cheaper to prepay several years?', a: 'Often yes, because longer terms usually lock in a lower monthly rate for the whole term, but you pay it all upfront and the renewal at the end is still higher.' },
      { q: 'Why is there a domain charge on my hosting bill?', a: 'Many hosts include a free domain for the first year only, and it then renews at the host\'s regular domain price on the same account.' },
      { q: 'Can Thomas Osayi move my site to cheaper hosting?', a: 'Yes, a Starter Site from $150 (7 days) or a Business Site from $450 (14 days) can be built and deployed on hosting that fits a small site, with the domain kept in your name.' },
    ],
    sources: [
      { title: 'Web hosting plans', publisher: 'Hostinger', url: 'https://www.hostinger.com/web-hosting' },
      { title: 'Compare hosting plans: web hosting pricing', publisher: 'Bluehost', url: 'https://www.bluehost.com/pricing/web-hosting' },
      { title: 'Compare shared web hosting plans and cost', publisher: 'Bluehost', url: 'https://www.bluehost.com/help/article/shared-hosting-prices' },
      { title: 'Introductory vs renewal pricing in shared hosting explained', publisher: 'Bluehost', url: 'https://www.bluehost.com/blog/introductory-vs-renewal-pricing-shared-hosting-explained/' },
    ],
    body: `You signed up for hosting at a couple of dollars a month. Years later an email arrives saying your plan will renew, and the total is several times what you remember paying. Nothing about your site changed. So what happened?

In almost every case, nothing sneaky happened in the legal sense. The price you saw was a first-term promotion, and the renewal price was in the fine print. That does not make the bill feel any better. This post explains how intro and renewal pricing work, shows real examples from two well-known hosts checked at the time of writing, and walks through how to read your own bill and decide whether to renew, push back or move.

## Why did my web hosting renewal price go up?

Because the price you signed up at was an introductory discount that covered only your first term, and the plan now renews at the host's regular rate.

Shared hosting is a competitive market, and hosts compete on the number on the banner. That number is usually the lowest monthly equivalent, for the longest term, for new customers only. Bluehost's own article on introductory versus renewal pricing describes the intro rate as a promotional discount to win new customers and notes that many customers simply renew, because switching takes effort.

So a renewal increase usually has three parts:

- The plan itself moving from the intro rate to the regular rate.
- Extras that were free or discounted in year one, such as the domain, now charged at full price.
- Add-ons you may have accepted at checkout, renewing on the same invoice.

None of this means your host is bad. It means the real price of hosting is the renewal price, and it is worth judging every host by that number.

## How big is the jump at real hosts?

At the time of writing, the renewal price at popular shared hosts is roughly three to five times the advertised intro rate.

Here is what two hosts published on their own pages when I checked.

### Hostinger

Hostinger's web hosting page lists its plans on a 48-month term and says all plans are paid upfront, with the monthly figure being the total divided by the months.

- Premium: $1.99 a month intro, $95.52 paid today for 48 months, renews at $10.99 a month for 12 months.
- Unlimited: $2.99 a month intro, $143.52 for 48 months, renews at $16.99 a month for 12 months.
- Pro: $6.99 a month intro, $335.52 for 48 months, renews at $25.99 a month for 12 months.

### Bluehost

Bluehost's pricing page shows a 12-month term in its main cards, and says intro rates apply only to the initial term and renew automatically at the regular rate.

- Starter: $4.99 a month for 12 months, renews at $13.79 a month. On a 36-month term the comparison table shows $3.99 intro, renewing at $9.99.
- Business: $7.99 a month for 12 months, renews at $18.29 a month.

Bluehost's help center has a separate renewal table with different figures for the same plans, for example Starter at $11.99 a month on a 12-month renewal. Pages get updated at different times, which is exactly why you should trust the renewal amount shown in your own account over any marketing page, including this post.

## Does prepaying for several years save money?

Usually yes, because a longer first term locks the intro rate for longer, but the renewal at the end is still higher and you pay everything upfront.

Using Hostinger Premium as an example at the time of writing: $95.52 covers four years, which is very cheap hosting. After those 48 months, a 12-month renewal at $10.99 a month is about $132 for a single year. So the first four years cost less than the fifth and sixth together.

Prepaying makes sense when:

- You are confident the site will exist and stay on this host for the whole term.
- The plan fits your site, so you will not need to upgrade halfway through.
- You have read the refund terms, since many hosts only refund within an initial window.

It makes less sense when the business is new and may change shape, or when you are already thinking about rebuilding the site. Bluehost's pricing page also notes that a free domain, if included, carries a fee to keep if you cancel, so cancelling early is not always free either.

## What else renews on the same bill?

Domain registration, domain privacy, premium SSL certificates, security scanners, backups, SEO plugins and email are the usual extras that renew alongside hosting.

Bluehost's help article is unusually detailed about this at the time of writing. It says plans include free domain registration for one year, Domain Privacy and Protection renews at $15 per domain per year, and add-ons are billed separately, some monthly and some annually. It lists premium SSL starting at $89.88 a year, SiteLock security from $95.88 a year, and SEO plugin subscriptions from $79 to $99.99 a year.

Those numbers add up quickly. A few questions worth asking about each line:

- Premium SSL: most hosts include a free certificate that encrypts your site just as well for a small business. Check whether your plan already has one.
- Security scanners: useful for some sites, but a small brochure site with good backups and updates may not need a paid scanner.
- SEO plugins: a premium plugin does not rank a site on its own. Many sites do fine on the free version.
- Domain privacy: some registrars include it free, so compare before renewing.

If the domain expiring is what worries you most, "What happens if my domain expires?" explains grace periods and redemption.

## How do I check what I am actually paying?

Log in to your hosting account, open billing or renewals, and list every product with its renewal date, term and renewal price.

Marketing pages are not your bill. Here is the routine I use when someone asks me to look at their hosting:

- Find the renewal center, often called Billing, Renewals or Products, and note each item and its date.
- Check whether auto-renew is on, and which card it will charge.
- Open the last invoice and compare line by line with what you think you bought.
- Look for duplicates, such as two SSL products or a second domain you no longer use.
- Note the term length. A renewal might default to one year, three years or something else.
- Write down the total for the next 12 months, not just the monthly figure.

Bluehost's article recommends the same basics: check the renewal date and price in your account and set a reminder. I would set that reminder at least 30 days before renewal, because it gives you time to negotiate or move without rushing.

> Turn auto-renew off only after you have a plan. If your site or domain lapses because a card expired or auto-renew was off, getting it back costs more than the renewal you were trying to avoid.

## Can I negotiate a lower renewal price?

Sometimes, yes: hosts often have retention offers, and asking politely before you cancel is free.

Bluehost's own article suggests asking for retention offers, downgrading if you overbought, and comparing competitors before renewing. In practice, the conversation goes better when you are specific. Tell support your renewal amount, say you are comparing hosts, and ask whether there is a lower rate, a longer term at a better price, or a smaller plan that fits your site.

Other moves that often cut the bill:

- Downgrade the plan if you host one small site on a plan built for many.
- Remove add-ons you do not use before the renewal date, since some cannot be refunded after.
- Move the domain to a registrar that includes privacy, if that saves money. "How to transfer a domain to another registrar (without breaking your site or email)" covers that step.
- Choose a longer renewal term if the host offers a lower monthly rate for it and you plan to stay.

None of these are guaranteed. But a ten-minute chat is worth it before paying a bill you did not expect.

## Should I move to a different host?

Move if the renewal is well above what your site needs and you have time to do it properly, because a rushed move costs more than one year of renewal.

Moving makes sense when you are paying shared hosting renewal prices for a site that would run on cheaper hosting, when the host is slow or unreliable, or when you are already planning a new site. It makes less sense a week before renewal, with email on the same account and no backup.

A careful move means copying the site and email separately, lowering the DNS TTL, testing on a temporary address, switching DNS and keeping the old host until everything is confirmed. I wrote the full process in "How to switch web hosts without downtime". If you are choosing where to go, "Best hosting for a small business website in 2026" and "Hostinger vs Wix (and a custom site): intro prices, renewal prices and which to pick" compare options.

For simple static or Next.js sites, hosting can be much cheaper than classic shared hosting, because the site is served from a CDN rather than a server you rent. That is one reason I build small business sites that way, and why a rebuild sometimes pays for itself in hosting savings over a few years.

## A worked example: a renewal notice for a small bakery

Here is an illustration with a made-up business, a bakery with a five-page WordPress site on shared hosting.

The owner signed up three years ago at an intro price. The renewal email now shows the plan at its regular rate, plus the domain, domain privacy, a premium SSL certificate and a security scanner, all renewing on the same day.

She logs in and lists every item. The plan already includes a free SSL certificate, so the premium SSL is a duplicate and can be removed. The scanner was added at checkout and she has never opened it. The domain renewal is needed, but privacy is free at another registrar.

She removes the two add-ons, asks support about a retention offer, and gets a smaller plan that fits her one site. The bill drops a lot, though it is still above her original intro price. She renews for one year, sets a calendar reminder for ten months out, and uses that year to decide whether to rebuild on cheaper hosting.

## How do I avoid this next time?

Judge every host by its renewal price, pay only for what the site needs, and keep a reminder before every renewal date.

When you compare hosts, put the renewal price, not the intro price, in your spreadsheet. Work out the cost over three or four years including one renewal. Untick add-ons at checkout unless you know why you need them. Register the domain in your own name, ideally at a registrar you control separately, so the hosting and the domain are not tied together. And keep the login details somewhere the business can find them even if the person who set it up leaves.

## The bottom line

Your web hosting renewal price went up because the intro price only covered your first term, and the plan, the free domain and any add-ons now renew at regular rates. At the time of writing, Hostinger Premium renews at $10.99 a month after a $1.99 intro, and Bluehost Starter renews at $13.79 a month after a $4.99 intro on a 12-month term. Check your own account for the real numbers, remove add-ons you do not use, ask for a retention offer, and if the site needs far less than you are paying, plan a careful move well before the next renewal date.`,
  },
  {
    slug: 'switch-web-hosts-without-downtime',
    title: 'How to switch web hosts without downtime: inventory, DNS TTL, testing, cutover and email',
    description: 'How to switch web hosts without downtime: inventory first, copy site and email separately, lower DNS TTL, test, cut over, then cancel the old host safely.',
    date: d,
    keywords: ['how to switch web hosts without downtime', 'migrate website to new host', 'lower DNS TTL before migration', 'move email to new host MX records', 'change web hosting provider'],
    service: 'nextjs-website-development',
    shortAnswer: 'Inventory everything the old host does, copy the website and the email separately, lower the TTL on the DNS records you will change, test the copied site on a temporary address, then switch the DNS records to the new host. Keep the old host running until DNS has updated everywhere, email is arriving at the new MX records and SSL works, and only then cancel.',
    takeaways: [
      'Downtime during a host move usually comes from forgotten services, especially email, not from the website files.',
      'Lowering the DNS TTL before the move shortens how long resolvers cache the old records, so the switch takes effect faster.',
      'At the time of writing, Cloudflare lets DNS-only records use a TTL from 60 seconds (30 on Enterprise) up to 1 day, with Auto at 300 seconds.',
      'Test the new copy on a temporary URL or a hosts file entry before you change any DNS record.',
      'Keep the old host active until DNS, email MX records and SSL are confirmed working on the new host.',
    ],
    faqs: [
      { q: 'Is switching hosts the same as transferring a domain?', a: 'No, switching hosts moves where your website and email live, while a domain transfer moves the domain registration to a different registrar, and you can do either without the other.' },
      { q: 'How long does DNS take to update after a host change?', a: 'It depends on the TTL of the records you change, because resolvers can keep serving the old record until that time runs out, which is why you lower the TTL before the move.' },
      { q: 'Will my email stop working when I change hosts?', a: 'Only if your email is hosted with the old host and you change the MX records or cancel before setting up email elsewhere, so check where your MX records point first.' },
      { q: 'When can I cancel my old hosting?', a: 'After the site loads from the new host everywhere, SSL works, new email arrives at the new provider and you have a final backup of the old account.' },
      { q: 'Can Thomas Osayi handle a host move as part of a rebuild?', a: 'Yes, the Business Site package from $450 (14 days, up to 5 pages) includes building the new site and handling the DNS cutover while your current site stays live.' },
    ],
    sources: [
      { title: 'Time to Live (TTL)', publisher: 'Cloudflare DNS docs', url: 'https://developers.cloudflare.com/dns/manage-dns-records/reference/ttl/' },
      { title: 'DNS record types', publisher: 'Cloudflare DNS docs', url: 'https://developers.cloudflare.com/dns/manage-dns-records/reference/dns-record-types/' },
      { title: 'What is time-to-live (TTL)?', publisher: 'Cloudflare', url: 'https://www.cloudflare.com/en-ca/learning/cdn/glossary/time-to-live-ttl/' },
    ],
    body: `Most people put off changing web hosts because they are afraid the site will go down, or worse, that email will quietly stop arriving. That fear is reasonable. I have seen plenty of moves where the website was fine but the business lost a week of inquiries because nobody noticed the contact form and the mailbox were tied to the old account.

The good news is that a host move can be done with no visible downtime if you do it in the right order. The website is usually the easy part. The work is in the inventory before and the patience after. Here is the process I follow, with the DNS facts checked against Cloudflare's documentation at the time of writing.

## Can I really switch web hosts without downtime?

Yes, because you build the new copy first while the old one keeps serving visitors, and only then point DNS at the new host.

At no point does the site need to be offline. For a while, both hosts hold a working copy. Some visitors reach the old one and some reach the new one while DNS updates, and if both copies are identical, nobody can tell. Downtime happens when the steps run in the wrong order: cancelling first, changing DNS before the new site works, or forgetting that email lived on the old host.

One thing to clear up before we start: switching hosts is not the same as transferring your domain. Your domain registrar is where the name is registered. Your host is where the files and often the email live. You can move hosts without touching the registration. If you also want to change registrar, do it as a separate step on a different day, following "How to transfer a domain to another registrar (without breaking your site or email)".

## What should I inventory before I move?

List every service the old host provides and every DNS record on the domain, because anything you forget is what breaks.

Log in to the old hosting account and your DNS provider (which might be the host, the registrar or a service like Cloudflare) and write down:

- Where the DNS is managed, and the nameservers the domain uses.
- Every DNS record: A, AAAA, CNAME, MX and TXT, with their values and TTLs. Screenshot or export them.
- The website type: WordPress, another CMS, a static site, or an app with a database.
- Databases, cron jobs, and any scheduled tasks the host runs.
- Email: mailboxes, forwarders, aliases and autoresponders.
- Contact forms and how they send mail, since many use the host's mail server.
- SSL certificates, redirects and any custom server rules, such as an .htaccess file.
- Subdomains, such as a booking tool on book.yourdomain.com or a shop on shop.yourdomain.com.
- Renewal dates for the hosting and the domain.

Cloudflare's record types documentation is a good reminder of what each record does: A and AAAA records point a name to IPv4 or IPv6 addresses, CNAME points a name to another name, MX is required to deliver email, and TXT records often hold domain verification and email authentication like SPF, DKIM and DMARC. Every one of those can be on your list.

## Is my email hosted with my web host?

Check the MX records: if they point to your web host's servers, your email moves with the host, and you need a plan for it before anything else.

If the MX records point to Google Workspace or Microsoft 365, your email is already separate, and you only need to keep those MX and TXT records exactly as they are when you move DNS. This is the easy case.

If the MX records point to the old host, you have two options:

- Move email to a dedicated provider first, as its own project, and confirm it works before you touch the website. "Google Workspace vs Microsoft 365 for business email" helps with that choice.
- Create the same mailboxes at the new host, copy the old mail over (often with an IMAP migration tool), and switch MX records during the cutover.

I prefer the first option for most businesses. Separating email from web hosting means the next host move will not touch email at all.

Also check your SPF record. If your contact form sent mail through the old host, the new host or a transactional email service needs to be authorized, or form emails may land in spam.

## How do I copy my website to the new host?

Copy the files and the database for a CMS site, or redeploy from your code repository for a static or Next.js site, and leave the old copy untouched.

For WordPress, the usual route is a migration or backup plugin, or the new host's own migration tool, which copies files and the database together. Do it at a quiet time, and avoid editing content on the old site after you copy, or those changes will be lost. If you run a store or take bookings, plan a short content freeze and do a final sync just before cutover.

For a static site or a Next.js site in a Git repository, the new host builds directly from your code. Connect the repository, add the environment variables, and deploy. There is no database copy unless the site uses one, in which case the database usually stays where it is.

Whatever the type, check the basics on the new copy: every page loads, images appear, forms submit, redirects work and nothing still links to the old host by IP address or temporary domain.

## Why should I lower the DNS TTL first?

Lowering the TTL ahead of time means resolvers cache your old records for a shorter period, so the switch takes effect quickly.

Cloudflare's TTL documentation describes TTL as the field that sets how long each record is cached, which determines how long updates take to reach users. Longer TTLs mean more caching and slower updates. If your A record currently has a TTL of one day, resolvers that looked it up recently may keep the old address for up to a day after you change it.

So, before the move:

- Lower the TTL on the records you will change, usually the A record for the root domain and the CNAME or A record for www, and the MX records if email moves.
- Do it at least one full old TTL before the cutover. If the old TTL was 86,400 seconds (one day), lower it more than a day ahead.
- Set something short, such as 300 seconds.

At the time of writing, Cloudflare allows DNS-only records to use a TTL from 60 seconds (30 seconds on Enterprise) up to 1 day, with Auto at 300 seconds. Proxied records are fixed at Auto, 300 seconds. Other DNS providers have their own limits, so check yours.

> Write down the original TTL values before you change them. After the move settles, set them back to something longer to reduce lookups.

## How do I test the new site before switching DNS?

Use the new host's temporary URL or a hosts file entry, so you can browse the new copy on your real domain name before anyone else sees it.

Most hosts give a preview or temporary address. That is fine for a quick look, but some sites behave differently on another domain, especially WordPress with hard-coded URLs. The more accurate test is editing the hosts file on your own computer to point your domain at the new host's IP address. Your browser then loads the new copy while everyone else still sees the old one.

Test like a customer would:

- Load the home page, service pages and blog posts on desktop and on a phone.
- Submit every form and confirm the email arrives.
- Try the checkout or booking flow if you have one.
- Check that old URLs redirect correctly.
- Look for mixed content warnings or broken images.

Remove the hosts file entry when you are done, or you will keep seeing the new copy and think DNS has already switched.

## How do I cut over to the new host?

Change only the DNS records that point at the website, at a quiet time, and leave every email record alone unless email is moving too.

If your DNS stays where it is, the cutover is small: update the A record for the root domain and the www record to the values the new host gives you. If the new host wants you to use its nameservers instead, recreate every record from your inventory there first, especially MX and TXT, then change the nameservers at the registrar.

After the change:

- Check the site from a phone on mobile data, which uses a different resolver from your office network.
- Use a public DNS lookup tool to see which IP the domain resolves to from several locations.
- Watch the old host's access logs. Traffic should fall away as caches expire.

If something is wrong, roll back by restoring the old record values. With a low TTL, the rollback is fast, which is the other reason to lower it first.

## What about SSL during the move?

The new host needs to issue a certificate for your domain, which usually happens automatically once DNS points to it, so check for a short gap and plan around it.

Many hosts issue free certificates automatically, but some can only validate your domain after the A record points at them. That can mean a few minutes where visitors on the new host see a certificate warning. Some hosts let you validate ahead of time with a TXT record, which removes the gap. Cloudflare's docs note that TXT records are commonly used for domain ownership verification when issuing certificates.

After cutover, load the site over https, check that http redirects to https, and confirm the certificate covers both the root domain and www.

## When can I cancel the old host?

Cancel only after the site loads from the new host everywhere, SSL is valid, email arrives at the new provider and you have a final backup.

I keep the old host for at least a week or two after cutover, longer if renewal dates allow. During that time, check the old mailboxes for any mail that arrived before the MX change spread, and copy it over. Download a full backup of files, databases and email before you cancel, and store it somewhere you control.

Before cancelling, also check whether the domain is registered through the old host. If it is, cancelling the hosting might not cancel the domain, but it is easy to lose track of the renewal. "What happens if my domain expires?" explains why that matters. Finally, set your TTLs back to normal values.

## The bottom line

To switch web hosts without downtime, do it in order: inventory every service and DNS record, move email separately, copy the site to the new host, lower the TTL on the records you will change at least one old TTL ahead, test on a temporary URL or hosts file, then switch the website records at a quiet time. Keep the old host running until DNS, SSL and email MX records are confirmed on the new setup, take a final backup, and only then cancel. If you also want a new registrar, treat that as a separate project.`,
  },
];
