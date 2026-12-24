// Generated articles, batch 52 (Dec 24 2026). Prices come only from the packages in seo.ts.
// Third-party prices, limits and policies checked on Dec 24 2026 against the pages listed in each post's sources.
import type { Post } from '../seo';

const d = '2026-12-24';

export const postsGen52: Post[] = [
  {
    slug: 'squarespace-vs-webflow',
    title: 'Squarespace vs Webflow (and a custom Next.js site): costs, CMS limits and who should pick which',
    description: 'Squarespace vs Webflow for a small business site, plus a custom Next.js option: plan prices at the time of writing, CMS limits, pros, cons and a pick per reader.',
    date: d,
    keywords: ['Squarespace vs Webflow', 'Webflow pricing', 'Squarespace pricing', 'Webflow vs Squarespace for small business', 'Squarespace or Webflow'],
    service: 'nextjs-website-development',
    shortAnswer: 'Pick Squarespace if you want a polished site you can run yourself with almost no learning curve, plus built-in selling and scheduling. Pick Webflow if you or a designer want pixel-level layout control and a real CMS for lots of structured content. Pick a custom Next.js site when you need booking, quoting or admin features neither builder does well, and want to stop paying per-feature subscriptions.',
    takeaways: [
      'At the time of writing, Webflow Basic is $15 a month billed yearly with no CMS, and the new Premium plan is $25 a month billed yearly with 20,000 CMS items.',
      'At the time of writing, Squarespace plans run from Basic at $19 a month billed yearly to Advanced at $99, and only Basic adds a 2% fee on sales.',
      'Squarespace is faster to learn and easier to hand to a non-technical owner, while Webflow rewards people who understand how web layout works.',
      'Webflow site plans and workspace plans are billed separately, so a freelancer building in Webflow may pay for both.',
      'A custom site costs more up front but removes the monthly platform fee and lets you build exactly the workflow your business needs.',
    ],
    faqs: [
      { q: 'Is Webflow cheaper than Squarespace?', a: 'At the time of writing, Webflow Basic at $15 a month billed yearly is cheaper than Squarespace Basic at $19, but Webflow Basic has no CMS, so a site with a blog needs Webflow Premium at $25 a month billed yearly.' },
      { q: 'Is Webflow harder to use than Squarespace?', a: 'Yes, Webflow exposes real layout concepts like boxes, flexbox, grids and classes, so it takes longer to learn than Squarespace, which works with pre-built sections and blocks.' },
      { q: 'Which is better for SEO, Squarespace or Webflow?', a: 'Both handle the basics (titles, descriptions, sitemaps, clean URLs and SSL), and Webflow gives finer control over markup and CMS page templates, but content and local signals matter far more than the builder.' },
      { q: 'Can I move from Squarespace to Webflow later?', a: 'You can, but there is no one-click migration: pages are rebuilt, content is exported and re-imported, and every changed URL needs a 301 redirect to keep rankings.' },
      { q: 'Can Thomas Osayi build a custom alternative to Squarespace or Webflow?', a: 'Yes, the Business Site package from $450 (14 days) covers up to 5 pages with a booking or quote form and local SEO, and the Full Custom Build from $1,200 adds a CMS or admin tools.' },
    ],
    sources: [
      { title: 'Webflow pricing', publisher: 'Webflow', url: 'https://www.webflow.com/pricing' },
      { title: 'We are updating our pricing and simplifying our plans at the same time', publisher: 'Webflow', url: 'https://webflow.com/blog/simplified-plans-and-updated-pricing-2026' },
      { title: 'Selling on the Basic, Core, Plus, and Advanced plans', publisher: 'Squarespace Help Center', url: 'https://support.squarespace.com/hc/en-us/articles/29215717722637-Selling-on-the-Basic-Core-Plus-and-Advanced-plans' },
      { title: 'Squarespace plans and pricing', publisher: 'Squarespace', url: 'https://www.squarespace.com/pricing' },
    ],
    body: `Squarespace and Webflow get compared constantly because both promise a beautiful site without hiring a developer. In practice they are built for different people. Squarespace is a website builder for owners who want something good-looking and done. Webflow is a visual development tool for people who think like designers and want control over every box on the page.

I build custom sites in Next.js, so I am not neutral, but I also tell people when a builder is the right call. This post covers what each platform costs at the time of writing, where each one starts to hurt, and when a custom build is worth the bigger first invoice. If you are also weighing Framer, read "Framer vs Webflow vs a custom-coded site"; if WordPress is on your list, "WordPress vs Squarespace for a small business" and "Webflow vs WordPress" go deeper on those pairs.

## What is the real difference between Squarespace and Webflow?

Squarespace gives you finished sections you rearrange, while Webflow gives you the raw building blocks of a web page and expects you to design with them.

On Squarespace you pick a template, then add sections and blocks: a gallery, a form, a product grid, a booking widget. Spacing, fonts and colors come from site-wide styles, and the editor stops you from making most layout mistakes. That guardrail is the product. A bakery owner can update hours and swap photos on a Sunday night without breaking anything.

Webflow exposes the box model. You work with divs, flexbox, grid, classes and breakpoints, the same concepts a front-end developer uses in CSS, just through a visual panel. That means you can build layouts Squarespace simply cannot, and you can also build a mess if you do not understand how classes cascade. Webflow also has a proper CMS: you define collections (for example Projects, Team, Locations) with fields, then design one template that every item uses.

So the honest framing is not "which is better" but "who will be in the editor." If that person is the owner, Squarespace usually wins. If it is a designer or a marketing team that wants to ship landing pages often, Webflow usually wins.

## How much do Squarespace and Webflow cost at the time of writing?

At the time of writing, Webflow site plans start at $15 a month billed yearly and Squarespace plans start at $19 a month billed yearly, but the plan you actually need is often one step up on either platform.

Webflow changed its plans in May 2026. Its announcement says the old CMS and Business plans were merged into a single Premium plan, and the Basic plan's static page limit doubled from 150 to 300. On the Webflow pricing page today:

- Starter: free, 2 static pages, 50 CMS items, a webflow.io address only.
- Basic: $15 a month billed yearly ($25 billed monthly), 300 static pages, no CMS, custom domain.
- Premium: $25 a month billed yearly ($39 billed monthly), 20,000 CMS items and 40 collections.
- Ecommerce Standard: $29 a month billed yearly with a 2% transaction fee.

Squarespace raised prices in 2026. On Squarespace's pricing page at the time of writing, Basic is $19 a month billed yearly ($25 monthly), Core $29 ($39), Plus $49 ($65) and Advanced $99 ($139). Squarespace's help center confirms Basic charges a 2% commerce transaction fee and the higher plans charge none, with card processing from 2.9% plus $0.30 on Basic and Core down to 2.5% plus $0.30 on Advanced.

> Check whether you need Webflow's CMS before you compare. A blog, a portfolio with many projects or a list of locations all need CMS items, which puts you on Premium, not Basic.

## Squarespace: best for owners who want to run the site themselves

### Best for

Service businesses, restaurants, photographers, coaches and small shops where the owner will edit the site and does not want to think about layout.

### Cost range

At the time of writing, roughly $228 to $1,188 a year billed yearly, depending on plan, plus a domain after any free first year and add-ons such as scheduling or email campaigns.

### Pros

- The shortest path from nothing to a professional-looking site.
- Templates are hard to break, so the site still looks good after the owner edits it.
- Selling, member areas and scheduling are built in or available as first-party add-ons.
- One bill covers hosting, SSL and support.

### Cons

- Layout freedom is limited to what sections and blocks allow.
- Custom logic, such as a quote calculator with your own pricing rules, means code injection or a third-party embed.
- Content structure is simple. Large libraries of structured content get awkward.
- You rent the site. Leaving means rebuilding the design somewhere else.

## Webflow: best for design-led sites and teams that publish often

### Best for

Agencies, startups, designers and marketing teams who want custom layouts, interactions and a real CMS, and who have someone comfortable in a visual development tool.

### Cost range

At the time of writing, $180 a year for Basic or $300 a year for Premium per site billed yearly, plus a workspace plan if your builder needs one (for example Core at $19 a month or Freelancer at $16 a month billed yearly), plus Ecommerce from $29 a month if you sell.

### Pros

- Real design control: anything you can draw, you can usually build.
- A structured CMS with collection templates, good for case studies, locations or a resources hub.
- Clean, editable output and fine control over SEO settings per page and per collection.
- Clients can edit content in the Editor without touching the design.

### Cons

- A real learning curve. Owners often need the designer for anything structural.
- Site plans and workspace plans are separate bills, which surprises people.
- CMS and page limits per plan, and higher costs once you need more items or bandwidth.
- Like Squarespace, custom backend logic still lives outside the platform.

## When is a custom Next.js site the better choice?

A custom site makes sense when the thing your business needs most is a feature, not a layout, or when monthly fees for add-ons start to exceed what a one-time build would cost.

### Best for

Businesses whose website is a tool: booking with deposits and packages, quote requests that route to the right person, ordering, client portals or an admin screen for staff.

### Cost range

From $450 for a Business Site (up to 5 pages, booking or quote form, local SEO, 14 days) to $1,200 and up for a Full Custom Build with custom features and a CMS or admin tools. Hosting is a separate, usually small monthly cost that depends on the host you choose.

### Pros

- The workflow is built around your business, not around a plugin.
- You own the code and can move hosts without rebuilding.
- Fast pages by default, because only what you use ships to the browser.

### Cons

- A bigger first payment and a developer for structural changes.
- You need a plan for content edits, usually a simple CMS or an admin page.

For Artistic Printing, a commercial printer in Los Angeles, I built quote management and client intake, plus a content hub of printing guides. That mix of structured content and a business workflow is where builders start to strain.

![The printing guides content hub I built for Artistic Printing](/shots/artistic-guides.jpg)

## Which is better for SEO and site speed?

Neither builder will stop you from ranking, and neither will rank you on its own; your content, your local signals and your page speed matter far more.

Both platforms generate sitemaps, let you set page titles and meta descriptions, support custom URLs and include SSL. Webflow gives more control over heading structure, alt text on CMS images and collection page templates, which helps when you have dozens of similar pages such as service areas or case studies. Squarespace handles the basics well; my post "Is Squarespace good for SEO?" lists exactly what it does and where you have to work around it.

Speed depends heavily on what you add. Big hero videos, many fonts and stacked third-party scripts slow down any platform. If you want to see where your site stands, run it through PageSpeed Insights and read my post "PageSpeed Insights score explained" before panicking about one number. Custom Next.js sites tend to score well because images are resized automatically and pages are pre-rendered, but a careless custom build can still be slow.

## A worked example: a two-location physical therapy clinic

To make this concrete, here is an illustration with a made-up business. A physical therapy clinic with two locations wants a site with service pages, a page per location, therapist bios, a blog and online booking through its existing practice software.

- On Squarespace Core: about $348 a year billed yearly. Location pages and bios are ordinary pages, the booking link points to the practice software, and the front desk can update hours. Simple and fine.
- On Webflow Premium: about $300 a year billed yearly, plus whoever designs it. Locations, therapists and blog posts become CMS collections, so adding a third location is filling in a form. Better structure, more setup.
- Custom: a Business Site from $450 if the booking stays external, or a Full Custom Build from $1,200 if they want intake forms that feed a staff dashboard. More up front, no platform fee, and the workflow can grow.

For that clinic, I would start on Squarespace unless they planned to add locations quickly or wanted custom intake, in which case Webflow or custom make more sense. The websites for physical therapy and chiropractic page covers what those sites need in more detail.

## Common mistakes when choosing between them

The most common mistake is picking the tool that the person building the site likes, instead of the tool that the person maintaining it can use.

- Hiring a Webflow designer and then expecting the owner to restructure pages alone.
- Choosing Squarespace Basic for a store and paying the 2% fee long after Core would have been cheaper.
- Forgetting Webflow workspace costs when budgeting.
- Ignoring exit costs. Neither platform exports a working site you can host elsewhere, so a later move means a rebuild plus redirects. My guide "How to move from Wix or Squarespace without losing your Google rankings" covers the redirect side.
- Paying for three or four add-on subscriptions to fake a feature a small custom build would do properly.

If you want a quick sense of what a custom build would cost for your page count and features, the website cost calculator on this site gives a range in a minute.

## The bottom line

Squarespace is the right pick for most owner-run small business sites: fast to launch, hard to break and priced in one bill. Webflow is the right pick when a designer or marketing team will own the site and you need custom layouts or a structured CMS. A custom Next.js site is the right pick when your website has to do real work, such as booking with packages, quotes or a staff dashboard, and you would rather pay once than keep stacking subscriptions. Decide based on who edits the site every week, then check the current plan prices, because both platforms changed them this year.`,
  },
  {
    slug: 'hostinger-vs-wix',
    title: 'Hostinger vs Wix (and a custom site): intro prices, renewal prices and which to pick',
    description: 'Hostinger vs Wix for a small business site: builder prices at the time of writing, intro vs renewal costs, ecommerce, editing and when a custom site is better.',
    date: d,
    keywords: ['Hostinger vs Wix', 'Hostinger website builder pricing', 'Wix pricing', 'Hostinger renewal price', 'Wix or Hostinger'],
    service: 'nextjs-website-development',
    shortAnswer: 'Hostinger Website Builder is much cheaper up front, but its low price requires paying years in advance and then renews at a much higher monthly rate. Wix costs more from day one but has a more flexible editor, a larger app market and stronger booking and store features. Pick Hostinger for a simple, cheap site you will not outgrow, Wix for more features without code, and a custom site when you need a workflow neither handles well.',
    takeaways: [
      'At the time of writing, Hostinger Website Builder Premium shows $2.99 a month on a 48-month term ($143.52 paid upfront) and renews at $10.99 a month.',
      'At the time of writing, Wix Light is $17 a month billed yearly and Core, the cheapest plan that accepts payments, is $29 a month billed yearly.',
      'Hostinger intro prices change with promotions, so always read the "renews at" line and the upfront total before buying.',
      'Wix has a deeper editor and app market, while Hostinger is simpler and bundles email mailboxes for the first year.',
      'Over four or five years, the true cost gap is smaller than the headline prices suggest, so compare totals, not monthly rates.',
    ],
    faqs: [
      { q: 'Is Hostinger cheaper than Wix?', a: 'Yes for the first term: at the time of writing Hostinger Premium shows $143.52 for 48 months upfront, while four years of Wix Light billed yearly at $17 a month is $816, although Hostinger then renews at $10.99 a month.' },
      { q: 'Does Hostinger Website Builder include ecommerce?', a: 'At the time of writing, the Premium builder plan does not list ecommerce, while the Unlimited and Pro plans include ecommerce free for the first year with 0% transaction fees listed.' },
      { q: 'Can I accept payments on Wix Light?', a: 'No, at the time of writing Wix Light has no ecommerce and accepting payments starts on the Core plan.' },
      { q: 'Can I move my site from Wix to Hostinger or back?', a: 'Not automatically: neither builder exports a site the other can import, so moving means rebuilding pages and adding 301 redirects for any changed URLs.' },
      { q: 'Can Thomas Osayi build me a site instead of using a builder?', a: 'Yes, the Starter Site from $150 (7 days) is a one-page site, and the Business Site from $450 (14 days) covers up to 5 pages with a booking or quote form and local SEO.' },
    ],
    sources: [
      { title: 'Hostinger Website Builder', publisher: 'Hostinger', url: 'https://www.hostinger.com/website-builder' },
      { title: 'Hostinger pricing: website builder', publisher: 'Hostinger', url: 'https://www.hostinger.com/pricing?content=website-builder' },
      { title: 'Wix premium plans explained', publisher: 'Wix', url: 'https://www.wix.com/blog/wix-premium-plans' },
      { title: 'Wix plans', publisher: 'Wix', url: 'https://wix.com/plans' },
    ],
    body: `Hostinger and Wix end up side by side for one reason: someone searched for a cheap way to get a business online and saw a Hostinger price under $3 a month next to Wix plans in the high teens. The difference is real, but it is not as big as it looks, because the two companies price in completely different ways.

This post compares the Hostinger Website Builder (not Hostinger's WordPress hosting) with Wix, using the prices each vendor shows at the time of writing, and adds a third option: a custom site that you own. If you are also curious about Hostinger's AI app builder, that is a different product called Horizons, and I cover AI-built apps on my fix pages. For Wix specifically, "Is Wix good for SEO?" and "Wix vs Squarespace" answer the questions people usually ask next.

## How do Hostinger and Wix price their plans?

Hostinger advertises a low monthly rate that you pay upfront for a multi-year term, then renews at a higher rate, while Wix charges a steadier monthly price billed yearly or monthly.

Hostinger's builder page says it plainly: all plans are paid upfront, and the monthly rate is the total divided by the number of months. At the time of writing, its builder page shows these 48-month offers:

- Premium: $2.99 a month, $143.52 upfront for 48 months, renews at $10.99 a month. 3 websites, 20 GB storage, no ecommerce listed.
- Unlimited: $3.99 a month, $191.52 upfront, renews at $16.99 a month. Unlimited websites, ecommerce free for the first year.
- Pro: $7.99 a month, $383.52 upfront, renews at $25.99 a month. Unlimited websites, 100 GB storage.

Those intro rates move with promotions. Earlier in December, Hostinger's pricing page showed even lower 48-month rates with bonus AI credits for a Cyber Week offer, while the renewal prices stayed the same. Hostinger lists a 30-day money-back guarantee.

Wix lists four premium plans. Its own plans explainer gives these prices before tax at the time of writing: Light $17 a month billed yearly ($24 monthly), Core $29 ($36), Business $39 ($46) and Business Elite $159 ($172). The Wix plans page notes prices vary by location and offers a 14-day money-back guarantee.

## What does each option really cost over four or five years?

Hostinger is still cheaper over a full term, but once it renews the gap narrows from roughly six times to under two times on the entry plans.

Here is the plain arithmetic using the prices above, ignoring tax and domains:

- Hostinger Premium: $143.52 for the first four years, then $10.99 a month, about $132 a year.
- Wix Light billed yearly: $204 a year, so $816 over four years.
- Hostinger Unlimited (if you sell): $191.52 for four years, then $16.99 a month, about $204 a year.
- Wix Core billed yearly (cheapest Wix plan that takes payments): $348 a year, $1,392 over four years.

So on a four-year horizon, Hostinger saves real money. The catch is commitment. That low rate requires paying for four years on day one. If you pick a shorter term, the monthly rate is higher, and if you outgrow the builder in year two, the rest of the prepaid term is wasted.

> Read three numbers before buying any Hostinger plan: the upfront total, the term length, and the "renews at" price. The monthly figure in big type is the least useful of the three.

## Hostinger Website Builder: best for a simple, cheap site

### Best for

A brochure site for a solo service provider, a side business or a new venture that needs a few pages, a contact form and an email address on its own domain, at the lowest possible cost.

### Cost range

At the time of writing, about $143.52 to $383.52 upfront for 48 months depending on plan, then $10.99 to $25.99 a month on renewal.

### Pros

- Very low first-term cost.
- Email mailboxes and a domain are included free for the first year on builder plans.
- A simple drag-and-drop editor with AI tools to generate a first draft.
- Unlimited and Pro list 0% transaction fees on ecommerce.

### Cons

- The low price depends on a long prepaid term.
- A smaller app ecosystem than Wix, so fewer ready-made integrations.
- Renewal prices are several times the intro price.
- Like any builder, you cannot export the site to host elsewhere.

## Wix: best for owners who want more features without code

### Best for

Restaurants, studios, salons and small shops that want bookings, a store, events or member areas inside one platform, with an editor that allows freer layouts.

### Cost range

At the time of writing, $204 to $468 a year billed yearly for Light to Business, and $1,908 a year for Business Elite.

### Pros

- A flexible editor where you can place elements almost anywhere.
- A large app market plus first-party scheduling, stores and events.
- Month-to-month billing is available if you do not want to commit.
- A free plan to try things, though it shows Wix ads and cannot use your own domain.

### Cons

- More expensive from day one.
- Freedom in the editor makes it easy to build a site that looks messy on phones.
- Apps add their own monthly fees, which pile up.
- Light cannot accept payments, so most businesses that sell need Core or higher.

## Which one is easier to edit and which looks better?

Hostinger's builder is easier for a first-timer because it offers fewer choices, while Wix gives more design freedom at the cost of more ways to get it wrong.

Hostinger works with a grid and pre-made sections. Its AI can draft a site from a short description, and you then edit text and swap images. That is enough for most simple sites. When you want something unusual, such as an overlapping layout or a custom pricing table, you will hit limits quickly.

Wix lets you drag elements freely in its classic editor, and the result can be striking. The common problem I see is that a desktop layout built with free positioning does not translate cleanly to phones, so the mobile view needs its own attention. If you go with Wix, preview on a phone after every big change. My post "How to make a website mobile friendly" lists the checks I run.

For looks, both have decent templates. Wix's library is bigger. Neither will give you a brand that feels truly custom unless someone with design skills puts in the work.

## Which is better for SEO and selling online?

Both give you the SEO basics, and for selling, Wix has the more mature store while Hostinger's selling plans are cheaper and list no transaction fees.

Each lets you set page titles and descriptions, uses SSL and generates a sitemap. Rankings will come from your content, your Google Business Profile and your reviews, not from which builder you chose. If your site is not showing up at all, "Why is my website not showing up on Google?" walks through the diagnosis, and "How to set up Google Search Console" shows how to get data on it.

For stores, Wix Core and above include ecommerce and payments; "Wix vs Shopify" covers when a dedicated store platform is the better choice. Hostinger's Unlimited and Pro plans include ecommerce free for the first year with 0% transaction fees listed, but the builder page does not list product or order caps, so check the details for your catalog before committing.

## When is a custom site the better buy?

A custom site is worth it when the website has to run part of your business, such as bookings with packages, ordering or quotes, or when you want to own what you paid for.

For Astiglow, a waxing studio, I built online booking with a service menu and prepaid packages. A builder can embed a booking widget, but the studio wanted packages like 11 sessions for the price of 9 and a booking flow that matched its own services.

![The first step of the Astiglow booking flow I built, choosing a service with prices](/shots/astiglow-book.jpg)

### Best for

Businesses that need custom booking, ordering, quote or intake flows, or that want a fast site they own outright.

### Cost range

A Starter Site from $150 (one page, 7 days), a Business Site from $450 (up to 5 pages with a booking or quote form and local SEO, 14 days) or a Full Custom Build from $1,200 (21 days). Hosting for a small site is often free or low cost, plus a domain at roughly the same price as anywhere else.

### Pros

- You own the code and can change hosts any time.
- The workflow is built around your business.
- No platform renewal price to watch.

### Cons

- A larger first payment.
- Structural changes need a developer, unless the build includes a CMS or admin page.

## A worked example: a mobile dog groomer

As an illustration, imagine a mobile dog groomer in Long Beach who needs a home page, a services page, a service area page and a way to request appointments.

On Hostinger Premium, she pays $143.52 today and has a tidy site with a contact form and a mailbox on her domain for the first year. On Wix Core, she pays $348 a year but can add Wix's scheduling for real bookings. With a custom Business Site from $450, she gets a booking request form that asks for breed, size and address, checks it against her service area, and emails her the details.

If she only needs requests by phone and form, Hostinger is the smart buy. If she wants customers to book slots directly without code, Wix wins. If she wants a booking flow shaped around how she actually works, custom makes sense. The websites for pet groomers and veterinary clinics page covers what those sites usually include.

## The bottom line

Hostinger is the cheapest way to get a simple site and email on your domain, as long as you are comfortable prepaying a long term and budgeting for the renewal price. Wix costs more but gives you a more capable editor, booking and store features, and month-to-month billing if you want it. A custom site is the better buy when your website has to handle bookings, orders or quotes in a way that fits your business, or when you want to own it. Compare four-year totals, not headline monthly rates, and check both vendors' pricing pages on the day you buy.`,
  },
  {
    slug: 'add-newsletter-signup-to-website',
    title: 'How to add a newsletter signup to your website (Squarespace, Wix, WordPress or custom)',
    description: 'How to add a newsletter signup to a Squarespace, Wix, WordPress or custom site, free email tool plans compared, plus double opt-in, spam and CAN-SPAM basics.',
    date: d,
    keywords: ['add newsletter signup to website', 'newsletter signup form', 'email signup form for website', 'free email newsletter tools', 'double opt-in newsletter'],
    service: 'nextjs-website-development',
    shortAnswer: 'Pick an email tool first (Mailchimp, Kit, MailerLite and Brevo all have free plans at the time of writing), then add its signup form to your site using your builder\'s newsletter block, an embed, a WordPress plugin, or a small API route on a custom site. Turn on double opt-in, add spam protection, and make sure every email you send has an unsubscribe link and your postal address.',
    takeaways: [
      'Choose the email tool before the form, because the tool decides where subscribers live and what the form can do.',
      'At the time of writing, Kit\'s free plan allows up to 10,000 subscribers, while Mailchimp\'s and MailerLite\'s free plans cap at 250.',
      'Double opt-in costs you a few signups but keeps fake and mistyped addresses off your list.',
      'Under CAN-SPAM, the FTC says marketing emails need a clear opt-out and a valid postal address, and opt-outs must be honored within 10 business days.',
      'A signup in the footer plus one on your most-read page beats a popup on every page for most small businesses.',
    ],
    faqs: [
      { q: 'What is the best free tool for a website newsletter?', a: 'It depends on list size: at the time of writing Kit\'s free plan allows up to 10,000 subscribers with unlimited broadcasts but no automations, while MailerLite\'s free plan allows 250 subscribers with 3 automations and 2,500 emails a month.' },
      { q: 'Do I need double opt-in for my newsletter?', a: 'CAN-SPAM does not require it in the United States, but double opt-in keeps fake and mistyped addresses off your list and gives you a record that each person confirmed.' },
      { q: 'Can I add a newsletter signup on Squarespace without another tool?', a: 'Yes, Squarespace\'s newsletter block can store signups in your site and connect to its own email campaigns or to Mailchimp, but you still need an email tool to actually send newsletters.' },
      { q: 'Why am I getting fake newsletter signups?', a: 'Bots fill public forms automatically, so add a honeypot field or a CAPTCHA such as Cloudflare Turnstile and turn on double opt-in so unconfirmed addresses never become subscribers.' },
      { q: 'Can Thomas Osayi add a newsletter signup to my site?', a: 'Yes, a signup connected to your email tool fits inside the Starter Site from $150 or the Business Site from $450, and on an existing AI-built app it fits the Quick Fix from $60.' },
    ],
    sources: [
      { title: 'CAN-SPAM Act: A Compliance Guide for Business', publisher: 'Federal Trade Commission', url: 'https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business' },
      { title: 'About Mailchimp pricing plans', publisher: 'Mailchimp', url: 'https://mailchimp.com/help/about-mailchimp-pricing-plans/' },
      { title: 'The Kit Free plan', publisher: 'Kit', url: 'https://help.kit.com/en/articles/16627071-the-kit-free-plan' },
      { title: 'MailerLite pricing', publisher: 'MailerLite', url: 'https://www.mailerlite.com/pricing' },
      { title: 'FAQs: What are the limits of the Free plan?', publisher: 'Brevo', url: 'https://help.brevo.com/hc/en-us/articles/208580669-FAQs-What-are-the-limits-of-the-Free-plan' },
    ],
    body: `An email list is the one marketing channel a small business fully owns. Social platforms change their reach, ads cost money every month, but a list of people who asked to hear from you keeps working. Adding a newsletter signup to your website is usually a small job. Doing it well, so the list is clean, legal and actually grows, takes a few more decisions.

This guide is for an existing business site: a restaurant, studio, shop or service business that wants to send updates and offers. If you are a SaaS founder collecting interest before launch, my post "SaaS waitlist page" covers that different job: referral queues and turning signups into beta users. Here I cover choosing a tool, adding the form on Squarespace, Wix, WordPress or a custom site, double opt-in, spam, and the CAN-SPAM basics.

## Which email tool should you pick first?

Pick the email tool before you design the form, because the tool decides where subscribers live, what the form can collect, and what it costs as the list grows.

At the time of writing, four popular tools have free plans with very different limits:

- Mailchimp Free: up to 250 contacts, 500 sends a month, 250 sends a day, one user. Mailchimp's help page says that if you go over 250 contacts, sending is put on hold until you upgrade or reduce the list.
- Kit (formerly ConvertKit) Free: up to 10,000 subscribers, unlimited broadcasts, unlimited forms and landing pages, but no automations or sequences.
- MailerLite Free: 250 subscribers, 2,500 emails a month, 3 signup forms, 1 landing page and 3 automations.
- Brevo Free: up to 100,000 contacts stored but 300 emails a day, and every email carries a "Sent with Brevo" badge you cannot remove.

So a bakery that wants a monthly newsletter to a growing list fits Kit's free plan for a long time. A studio that wants a welcome email sent automatically to each new subscriber needs automations, which points to MailerLite or a paid plan. Brevo suits large lists you email rarely, as long as 300 a day works for you.

If your website builder has its own email product, such as Squarespace Email Campaigns or Wix's email marketing, using it keeps everything in one place, but check its pricing before your list grows.

## What should a newsletter signup form ask for?

Ask for an email address and, at most, a first name; every extra field lowers signups.

A good signup has four parts: a short promise (what people get and how often), an email field, a button with a specific label like "Get the monthly menu" instead of "Submit", and one line about privacy, such as "One email a month. Unsubscribe anytime." That last line answers the main worry people have before typing an address.

Only add fields you will use. A first name lets you personalize the greeting. A checkbox for interests (for example, "classes" and "retail") is worth it only if you will actually send different emails to each group. Do not ask for a phone number on a newsletter form unless you plan SMS, which brings its own consent rules.

On placement, the footer is the baseline because it appears on every page. Add a second, more prominent signup on the page that gets the most engaged visitors, often the blog or the menu. Popups convert, but a popup that fires immediately on a phone is annoying and can cover the content people came for. If you use one, delay it or trigger it on exit, and make it easy to close.

For LACEUP, a basketball apparel storefront, I put the email signup in the footer beside the payment badges, so it is always one scroll away without interrupting shopping.

![The LACEUP storefront footer I built, with the email signup and payment badges](/shots/laceup-home-s5.jpg)

## How do you add a signup on Squarespace or Wix?

On Squarespace and Wix, you add a signup with the builder's own form or newsletter element, then connect it to your email tool or the builder's own email product.

### Squarespace

Add a newsletter block to a section or the footer. Squarespace can store submissions in your site and connect them to Squarespace Email Campaigns, or to Mailchimp through its connection settings. If you use another tool like Kit or MailerLite, copy that tool's embed code and paste it into a code block instead. Check that your plan allows code blocks.

### Wix

Use a Wix subscribe form, which feeds Wix's own contact list and email marketing. To use an outside tool, either connect it through the Wix App Market, if there is an app for your tool, or paste the tool's embed into an HTML embed element. Embeds on Wix sit in an iframe, so test that the form fits on mobile and does not need its own scrollbar.

Whichever route you take, submit a test signup with a real address you control, then confirm it appears in your email tool, not just in the builder.

## How do you add a signup on WordPress?

On WordPress, the cleanest route is the official plugin from your email tool, or a forms plugin that connects to it.

Most major email tools publish a WordPress plugin that adds a signup block and syncs subscribers directly. Install it, connect it with an API key from your email tool's account settings, pick the list or audience, then drop the signup block into your footer widget area or a page. If you already use a forms plugin for your contact form, many have add-ons that send entries to Mailchimp, Kit or MailerLite, which keeps all your forms in one place.

Two things to watch on WordPress. First, caching plugins sometimes cache the form with an expired security token, so test the form while logged out. Second, avoid stacking plugins: a forms plugin, a popup plugin and an email plugin all loading their own scripts slow down every page. One integration is enough.

## How do you add a signup to a custom or Next.js site?

On a custom site, the form posts to your own server route, which validates the address and calls the email tool's API, so the API key never reaches the browser.

The flow I use looks like this:

- A form with an email input (type="email", with a visible label) and a hidden honeypot field.
- A server route, for example app/api/subscribe/route.ts, that rejects the request if the honeypot is filled, validates the email, and checks a simple rate limit by IP.
- A call from that route to the email tool's subscriber API, using a key stored in an environment variable such as EMAIL_API_KEY, never one prefixed with NEXT_PUBLIC_.
- A clear success message ("Check your inbox to confirm") and a friendly error if the tool is down.

This takes a few hours, not days, and the result loads faster than an embed because there is no third-party script. It also lets you tag subscribers by which page they signed up on. If a form on your site stops sending anything, "Contact form not sending emails?" walks through the usual causes, and they apply to signup forms too.

> Log the email tool's response in your server route during the first week. Silent failures, like an expired API key or a wrong list ID, look exactly like a slow week.

## Should you use double opt-in?

Yes for most small businesses: double opt-in sends a confirmation email and only adds people who click it, which keeps your list clean.

Single opt-in adds anyone who submits the form. That includes typos (gmial.com), people signing up a friend as a joke, and bots. Those addresses bounce or never open, and high bounce rates can hurt how inbox providers treat all of your emails.

Double opt-in costs you some signups, because not everyone clicks the confirmation. In exchange, every subscriber has proved the address is real and theirs, and you have a timestamped record of consent. Mailchimp, Kit, MailerLite and Brevo all support confirmation emails; the setting usually lives in the form or list settings.

Make the confirmation email work for you. Use a clear subject like "Confirm your subscription to Rosa's Bakery," keep the button above the fold, and say what happens next. On the website, the success message should tell people to check their inbox, including spam or promotions folders.

## How do you stop spam signups?

Combine a honeypot field, a CAPTCHA or Turnstile check if bots get through, and double opt-in so unconfirmed addresses never become subscribers.

Bots look for any public form and submit it. On a newsletter form, that creates fake subscribers and can trigger list-bombing, where a bot signs up a victim's address to hundreds of lists. Double opt-in already blocks most of the damage, because those addresses never confirm. On top of that:

- A honeypot is a field hidden from humans with CSS; bots fill it, humans do not, and your server rejects any request where it has a value.
- Cloudflare Turnstile or a similar check adds a mostly invisible challenge.
- Rate limiting by IP stops one source from submitting hundreds of times.
- Most email tools have their own spam filtering on hosted forms; keep it on.

My post "How to stop contact form spam" covers these methods in more depth, with server-side checks.

## What does CAN-SPAM require for a newsletter?

In the United States, the FTC's CAN-SPAM guidance says commercial emails need honest headers and subject lines, a valid postal address, a clear way to opt out, and opt-outs honored within 10 business days.

From the FTC's compliance guide, the main points for a small business newsletter are:

- Do not use false or misleading header information or deceptive subject lines.
- Identify the message as an ad where it is one.
- Include a valid physical postal address.
- Give a clear way to opt out, and honor it within 10 business days.
- Do not sell or transfer the addresses of people who opted out.
- You stay responsible even if an agency or tool sends on your behalf.

The FTC notes the law covers business-to-business email too, and that each violating email can bring penalties of up to $53,088. Reputable email tools add the unsubscribe link and your address footer automatically, which handles much of this. If you email people outside the US, other laws may require consent before you send at all. This is general information, not legal advice; check with a lawyer for your situation.

## The bottom line

Choose your email tool based on list size and whether you need automations, then add its signup to your footer and your most-read page using your builder's newsletter block, an embed, a WordPress plugin or a small server route on a custom site. Ask only for an email and maybe a first name, turn on double opt-in, add a honeypot and spam check, and make sure every email has an unsubscribe link and your postal address. Test with a real address before you announce it, then check your email tool after the first week to confirm signups are actually arriving.`,
  },
  {
    slug: 'google-business-profile-suspended',
    title: 'Google Business Profile suspended? Why it happens, how to appeal, and what your website must match',
    description: 'Google Business Profile suspended? Common reasons, Google\'s official appeal steps and evidence, and how to make your website match your name, address and service area.',
    date: d,
    keywords: ['Google Business Profile suspended', 'Google Business Profile suspension appeal', 'reinstate Google Business Profile', 'Google My Business suspended', 'Business Profile appeals tool'],
    service: 'nextjs-website-development',
    shortAnswer: 'Google suspends Business Profiles that break its guidelines, most often because of extra keywords in the business name, an ineligible address such as a P.O. box or virtual office, or a service-area business showing an address it should hide. Fix the cause first, then appeal once through Google\'s Business Profile appeals tool with documents whose name and address match the profile, and make sure your website shows the same details.',
    takeaways: [
      'Google\'s appeals tool shows the decision, the reason and whether it can be appealed, so start there before changing anything.',
      'Google says an appeal can only be submitted once, so fix the cause and gather evidence before you submit.',
      'Google lists business registration, a business license, tax certificates and utility bills as evidence, and the name and address on them should match the profile.',
      'Google warns not to create a new Business Profile for the same business while one is suspended.',
      'Your website should show the same business name, address or service area and phone number as the profile, because a mismatch makes the business harder to verify.',
    ],
    faqs: [
      { q: 'Why was my Google Business Profile suspended?', a: 'Google suspends profiles that do not follow its guidelines, and common causes include extra keywords in the business name, a P.O. box or virtual office address, or a service-area business showing an address it should hide.' },
      { q: 'How long does a Google Business Profile appeal take?', a: 'Google\'s appeals help page says reviews can take up to five working days, and Google emails you the decision.' },
      { q: 'Can I appeal a Business Profile suspension more than once?', a: 'Google says an appeal can only be submitted once, and if it is denied you may be able to request one additional review through the contact form.' },
      { q: 'Should I create a new Business Profile if mine is suspended?', a: 'No, Google explicitly says not to create a new Business Profile for the same business, so appeal the existing one instead.' },
      { q: 'Can Thomas Osayi make my website match my Business Profile?', a: 'Yes, the Business Site package from $450 (14 days) includes local SEO with consistent name, address, service area and contact details across the site.' },
    ],
    sources: [
      { title: 'Fix suspended or disabled profiles', publisher: 'Google Business Profile Help', url: 'https://support.google.com/business/answer/4569145?hl=en' },
      { title: 'Appeal Business Profile content and profile restrictions', publisher: 'Google Business Profile Help', url: 'https://support.google.com/business/answer/13597551?hl=en-uk' },
      { title: 'Guidelines for representing your business on Google', publisher: 'Google Business Profile Help', url: 'https://support.google.com/business/answer/3038177?hl=en' },
    ],
    body: `Few things scare a local business owner like opening Google Maps and finding their profile gone, or seeing a "suspended" notice where the reviews used to be. Calls stop, directions requests stop, and the reviews you spent years collecting are hidden. The good news is that many suspensions have a clear cause and a clear fix, and Google has an official appeals process for exactly this.

I am a developer, not a Google employee, and nothing here guarantees reinstatement. What I can do is walk you through what Google's own help pages say, the checks I run, and the part that is my job: making sure your website tells the same story as your profile. If you are deciding whether you need a profile and a website at all, read "Google Business Profile vs website" instead; for general ranking work, the "Local SEO checklist for a small business website" is the better guide. This post is only about getting a suspended profile back.

## What does a suspended Google Business Profile actually mean?

A suspension means Google has decided the profile does not follow its guidelines and has restricted or removed it, and Google's help center separates a few different cases.

Google's page on suspended or disabled profiles describes several situations:

- Profile suspended or disabled: the profile itself broke a guideline.
- Account restricted: your profiles are suspended and you cannot create or claim other profiles.
- Manager account suspended: only that manager's access is affected, not the locations.
- Owner account removed: all locations owned by that user are removed.

The difference matters because the fix order changes. If your account is restricted, Google says to appeal the account restriction first on the My accounts page, then appeal the profile suspension once the restriction is lifted. If only one location is suspended, you appeal that profile directly.

Before doing anything else, open the Google Business Profile appeals tool while signed in to the Google account that owns the profile. Google says it shows the decision date, the reason, a link to the policy you broke, whether the decision can be appealed, and its status. That reason is your starting point. Guessing wastes your one appeal.

## Why do Google Business Profiles get suspended?

Most suspensions trace back to a few guideline problems: the business name, the address, service-area settings, contact details, or duplicate profiles.

These are the rules from Google's guidelines for representing your business that I see trip people up most:

### The business name

Google says adding unnecessary information to the name could result in suspension. Taglines, store codes, hours, phone numbers, URLs and location descriptions do not belong there. "Rosa's Bakery" is fine. "Rosa's Bakery, Best Cakes in Silver Lake" is the kind of thing that gets flagged.

### The address

P.O. boxes and remote mailboxes are not acceptable. A business that rents an address but does not operate there, a virtual office, is not eligible. Co-working spaces qualify only with clear signage, customers received during business hours, and your staff present during those hours. Google also says not to create more than one profile per location.

### Service-area settings

If you travel to customers, such as plumbers, cleaners and mobile groomers, Google says you should hide your business address, and your service area should not extend farther than about 2 hours of driving time from your business.

### Phone and website

Phone numbers must be under the direct control of the business, and Google says not to use phone numbers or URLs that redirect users elsewhere. The description field allows no links at all.

## What should you fix before you appeal?

Fix the cause the appeals tool names, and anything else that breaks the guidelines, before you submit, because Google says an appeal can only be submitted once.

Work through this list against your profile:

- Business name: change it to exactly the name on your signage, registration and website. Remove any city names, keywords or slogans you added.
- Address: if it is a P.O. box, a mailbox store or a virtual office, it has to go. A service-area business should clear the address from public view and set service areas instead.
- Service area: keep it within roughly 2 hours of driving time. Listing every city in Southern California from a base in Torrance is a red flag.
- Phone: use a number your business controls. If you use a call-tracking number, make sure it rings your business directly and is not a redirect to some other company.
- Website field: link to your own site, ideally the page for that location, not a social profile or a booking platform.
- Duplicates: if you or a previous marketer created a second profile for the same location, deal with it. Google says there should only be one profile per business.

> Write down every change you make and when. If the appeal is denied and you request one more review, a clear timeline of what you fixed helps.

## How do you appeal through Google's official process?

You appeal from the Google Business Profile appeals tool: sign in, select the profile, choose the decision you are appealing, attach evidence, explain briefly, and submit.

Google's steps are:

- Open the appeals tool and sign in with the Google account linked to the profile.
- Select the profile, then Continue.
- Select the decision you want to appeal, then Continue.
- Upload evidence and write an explanation in the text box (Google marks these as optional, but I would never skip them).
- Check the confirmation box and select Submit appeal.

Keep the explanation short and factual. Say what the business is, where it operates, what you changed and what you are attaching. "We are a licensed plumbing business operating from our owner's home in Torrance and serving the South Bay. We removed 'Emergency 24/7' from the name and hid our home address. Attached: our city business license and a utility bill at the address." That is better than three paragraphs of frustration.

Do not submit several appeals for the same issue. Google says to wait for a decision. If you manage 10 or more suspended locations, Google offers a bulk option where you attach a spreadsheet of Profile IDs and supporting documents.

## What evidence does Google accept?

Google lists official business registration, a business license, tax certificates and utility bills as examples, and says the business name and address on them should match the profile.

That matching is the whole point. A utility bill in your landlord's name, or a license under your old business name, proves little. Before uploading, check each document against the profile, character by character where possible. If you use a "doing business as" name, include the document that links the legal name to the trading name.

Good evidence for a storefront business usually includes a business license showing the street address, a utility or internet bill at that address in the business name, and, where helpful, photos of permanent signage. Google's appeals help page lists documents, not photos, but the tool lets you attach multiple files. For a service-area business, the documents prove the business is real and based where you say it is, even though the address stays hidden from the public.

Google's appeals help page says reviews can take up to five working days, and the result is emailed to you. You can also check status in the appeals tool: Submitted, Approved, Not approved, Can't be appealed, or Eligible for appeal.

## What does your website need to match?

Your website should show the same business name, the same address (or the same service area for a service-area business) and the same phone number as your profile, on every page where they appear.

When I build a site for a local business, I treat the profile and the website as one record. Concretely:

- The business name in the header, footer, page titles and structured data matches the profile exactly, without the keywords that got the profile in trouble.
- Storefront businesses show the full street address in the footer and on the contact page, formatted the same way as on the profile.
- Service-area businesses do not publish a home address. Instead, a service area page lists the cities you actually serve, the same ones set in the profile.
- One primary phone number appears everywhere, and it is the same one on the profile.
- Hours on the site match the profile hours, including holiday changes.
- The website link on the profile points to a real page on your own domain.

For Artistic Printing, a commercial printer in Los Angeles, the contact page lists the address, phone, email and hours in one place, so it lines up with what customers see on Google.

![The Artistic Printing contact page I built, with address, phone, email and hours](/shots/artistic-contact.jpg)

If your site was built years ago with an old address or a former business name, fix it before you appeal. A website that contradicts your profile makes the business harder to verify.

## What if the appeal is denied?

If the appeal is denied, Google says you may be able to request one additional review through its contact form, so use it only after fixing anything you missed.

Re-read the policy linked in the appeals tool and compare it against your profile line by line. Common misses are a service area that is still too large, a name that still has a descriptor, or documents that do not match the profile exactly. Then request the additional review with the corrected details and better evidence.

What not to do: Google warns against creating a new Business Profile for the same business. It is tempting when the old one is stuck, but it adds a duplicate to a business that is already flagged. Also avoid paying anyone who promises guaranteed reinstatement; no outside party controls Google's decision. While you wait, keep the business findable through your own website, your other listings and your existing customers. That is a good reason to have a site you control in the first place.

## The bottom line

A suspended Google Business Profile is usually a guideline problem with your name, address, service area, phone or duplicate profiles. Read the reason in Google's appeals tool, fix every issue before you submit, attach documents whose name and address match the profile exactly, and send a short, factual explanation, because you get one appeal. Make your website match the profile on name, address or service area, phone and hours. Do not create a new profile while you wait.`,
  },
  {
    slug: 'make-website-mobile-friendly',
    title: 'How to make a website mobile friendly: the checks that matter now the Mobile-Friendly Test is gone',
    description: 'How to make a website mobile friendly: viewport, tap targets, font sizes, images, forms, and how to test with Lighthouse and Search Console now the old tool is gone.',
    date: d,
    keywords: ['how to make a website mobile friendly', 'mobile friendly website', 'mobile friendly test alternative', 'responsive website checklist', 'check if website is mobile friendly'],
    service: 'nextjs-website-development',
    shortAnswer: 'Set a proper viewport meta tag, use a responsive layout that stacks on small screens, make tap targets about 48 pixels with spacing between them, use body text and form inputs of at least 16 pixels, serve resized images, and simplify forms. Then test on a real phone, in Chrome DevTools device mode, with Lighthouse or PageSpeed Insights on mobile, and with URL Inspection in Search Console, since Google retired its Mobile-Friendly Test in December 2023.',
    takeaways: [
      'Google says it uses the mobile version of a site, crawled with its smartphone agent, for indexing and ranking, so the phone version is the one that counts.',
      'Google retired its Mobile-Friendly Test tool in December 2023, so use a real phone, Chrome DevTools, Lighthouse, PageSpeed Insights and Search Console instead.',
      'web.dev recommends tap targets of around 48 device independent pixels, spaced about 8 pixels apart.',
      'Form inputs with a font size of at least 16 pixels avoid the automatic zoom iOS Safari applies when a field is focused.',
      'Most mobile problems on builder sites come from content added later, such as wide tables, embeds and huge images, not from the template.',
    ],
    faqs: [
      { q: 'How do I check if my website is mobile friendly now that the Mobile-Friendly Test is gone?', a: 'Open the site on a real phone, use device mode in Chrome DevTools, run Lighthouse or PageSpeed Insights with mobile selected, and use URL Inspection in Google Search Console to see the page as Google rendered it.' },
      { q: 'What is the viewport meta tag?', a: 'It is a line in the page head, usually name="viewport" content="width=device-width, initial-scale=1", that tells phones to render the page at the device width instead of as a zoomed-out desktop page.' },
      { q: 'How big should buttons be on mobile?', a: 'web.dev recommends tap targets of around 48 device independent pixels, roughly the size of a finger pad, with about 8 pixels of space between them.' },
      { q: 'Does mobile friendliness affect Google rankings?', a: 'Google indexes and ranks the mobile version of a site, so content or links missing on mobile are effectively missing for Google, and a page that is hard to use on a phone also loses visitors.' },
      { q: 'Can Thomas Osayi make my existing website mobile friendly?', a: 'For a site that needs a full responsive rebuild, the Business Site package from $450 (14 days) covers up to 5 pages, and smaller fixes on an AI-built app fit the Quick Fix from $60.' },
    ],
    sources: [
      { title: 'The Search Console mobile friendly testing tool (retired)', publisher: 'Google Search Central Blog', url: 'https://developers.google.com/search/blog/2016/05/a-new-mobile-friendly-testing-tool' },
      { title: 'Mobile-first indexing best practices', publisher: 'Google Search Central', url: 'https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing' },
      { title: 'Accessible tap targets', publisher: 'web.dev', url: 'https://web.dev/articles/accessible-tap-targets' },
      { title: 'Design basics (Learn Forms)', publisher: 'web.dev', url: 'https://web.dev/learn/forms/design-basics' },
    ],
    body: `For most local businesses, the majority of people who find you on Google, tap your number or look up directions are on a phone. If the site is cramped, slow or hard to tap, they leave and call the next result. Making a site mobile friendly is not one setting; it is a short list of concrete checks, and most of them can be fixed in an afternoon on any platform.

There used to be an easy shortcut: paste your URL into Google's Mobile-Friendly Test. Google's own blog now notes that the tool was retired as of December 2023. So below are the checks I run instead, how to test without that tool, and what to change on Wix, Squarespace, WordPress or a custom site. For speed scores specifically, read "PageSpeed Insights score explained", and for loading and layout-shift metrics, "Core Web Vitals explained for small business owners". This post is about whether the site works on a phone.

## Why does mobile friendliness matter for a small business site?

It matters because Google ranks the mobile version of your site, and because the visitors most likely to call or book are usually on phones.

Google's mobile-first indexing documentation states that Google uses the mobile version of a site's content, crawled with the smartphone agent, for indexing and ranking. In plain terms, if a section, a link or your structured data exists only on desktop, Google may not count it. Google also says it recommends responsive web design, where one page adapts to every screen, because it is the easiest pattern to implement and maintain.

The business side is simpler. A visitor who cannot find the phone number, has to pinch-zoom to read the menu, or fat-fingers the wrong button goes back to the search results. Mobile friendliness is not about passing a test. It is about the visitor finishing the one job they came to do: call, book, order or get directions.

## Is your viewport set correctly?

Check that every page has a viewport meta tag of width=device-width with initial-scale=1, because without it phones render a shrunken desktop page.

The tag lives in the page head and looks like this: <meta name="viewport" content="width=device-width, initial-scale=1">. Wix, Squarespace and modern WordPress themes add it automatically. Hand-coded or very old sites sometimes do not, and the symptom is obvious: the whole page appears tiny and zoomed out on a phone.

Two related mistakes are worth checking:

- Do not add maximum-scale=1 or user-scalable=no. Blocking zoom hurts people who need larger text.
- Look for horizontal scrolling. If you can swipe the page sideways on a phone, something is wider than the screen, usually a fixed-width image, table, embed or a long unbroken URL.

In Next.js, the App Router adds a sensible default viewport tag, and you can customize it with the viewport export in your layout file. If a custom site scrolls sideways, open Chrome DevTools, switch to device mode and look for the element that sticks out past the edge.

## Are your buttons and links easy to tap?

Make every tap target about 48 pixels in size with roughly 8 pixels of space around it, which web.dev describes as about the size of a finger pad.

The web.dev guide on accessible tap targets recommends a minimum of around 48 device independent pixels, roughly 9 millimeters, on a site with a properly set viewport, and spacing of about 8 pixels between targets horizontally and vertically. Small text links placed close together are the most common failure: footer link lists, tiny social icons and inline "read more" links.

What to check on a phone:

- Can you tap the phone number, the booking button and the menu icon with your thumb on the first try?
- Is the main call to action large and near the top, not buried below three sections?
- Are the menu items in your mobile navigation spaced apart enough?
- Is the phone number a real tap-to-call link (tel:), not plain text?

A sticky bar at the bottom of the screen with "Call" and "Book" works well for service businesses, as long as it does not cover content or the cookie banner.

## Is the text readable without zooming?

Use body text of at least 16 pixels, comfortable line spacing and short line lengths, and keep strong contrast between text and background.

Builders usually get body size right, but custom fonts, light gray text and text placed over photos cause problems. On a phone held at arm's length in sunlight, pale gray text on white is unreadable. Headings that look elegant on desktop can wrap into four lines on mobile, pushing the actual content off the first screen; scale them down for small screens.

Watch for text baked into images. A promotional banner where the offer is part of the picture shrinks to a few millimeters on a phone, cannot be read by search engines and cannot be translated. Put the words in real text over or beside the image instead.

When I built the Astiglow waxing studio site, the mobile hero kept the headline, the booking button and the core message visible on the first screen, rather than shrinking the desktop layout.

![The Astiglow homepage I built, shown on mobile](/shots/astiglow-home-mobile.jpg)

## Are your images sized for phones?

Serve images resized for the screen, in modern formats, with lazy loading below the first screen, so phones do not download desktop-sized photos.

A 4,000-pixel photo straight from a camera might weigh several megabytes. On a phone, it displays at a few hundred pixels wide, so most of that download is wasted and the page feels slow. Fixes by platform:

- Wix and Squarespace resize uploaded images automatically, but still upload sensibly sized files and avoid full-screen background videos on mobile.
- WordPress creates multiple sizes on upload; an image optimization plugin can also convert to WebP or AVIF.
- Next.js has the Image component, which generates responsive sizes, serves modern formats and lazy loads by default. Give it a sizes value so it picks the right file.

Google's mobile-first guidance also asks for the same high-quality images and the same alt text on mobile as on desktop, and warns against lazy loading primary content in a way that needs user interaction to appear. Lazy load images further down the page, not your hero.

## Do your forms work well on a phone?

Keep forms short, put labels above fields, use the right input types, and make inputs at least 16 pixels so iOS does not zoom in.

web.dev's form design guidance says form controls should use at least 1rem, usually 16 pixels, because that prevents iOS Safari from zooming the page when a field is focused. That zoom is a classic mobile annoyance: the visitor taps the email field, the page jumps, and the submit button disappears off screen.

The rest of the checklist:

- Use type="email" and type="tel" so phones show the right keyboard.
- Put labels above fields and never use placeholder text as the only label.
- Use one column. Side-by-side fields are cramped on phones.
- Ask only for what you need. A quote request on a phone should take under a minute.
- Make error messages appear next to the field, not in a banner at the top.

My post "Quote request form: what to ask, examples by trade" goes deeper on what to ask service-business customers.

## How do you test mobile friendliness without Google's old tool?

Test in four places: a real phone, Chrome DevTools device mode, Lighthouse or PageSpeed Insights on mobile, and URL Inspection in Search Console.

### A real phone

Nothing replaces it. Load your five most important pages on your own phone over cellular data, not office Wi-Fi. Try to call, book and submit a form. Ask someone who has never seen the site to do the same and watch where they hesitate.

### Chrome DevTools device mode

Open DevTools, toggle the device toolbar and try a few widths, including a narrow one around 360 pixels. This is the fastest way to find the element that causes horizontal scrolling.

### Lighthouse and PageSpeed Insights

Run Lighthouse in DevTools or PageSpeed Insights with mobile selected. The mobile run uses a throttled connection and a phone-sized screen, and its accessibility and best-practice audits catch issues like missing labels and low contrast. Treat the score as a guide, not a grade.

### Search Console

Use URL Inspection to test the live URL and view how Google rendered the page, including the screenshot, to confirm content is not missing on mobile. If you have not connected your site yet, "How to set up Google Search Console" walks through it.

> Test the pages that make you money first: home, your top service page, contact or booking, and the menu or pricing page. A perfect blog post on mobile does not help if the booking page breaks.

## A worked example: fixing a restaurant site on mobile

As an illustration, picture a small restaurant whose desktop site looks fine but whose mobile site has problems: the menu is a PDF, the phone number is an image in the header, the hero is a full-screen video and the reservation form uses tiny side-by-side fields.

The fixes, in order of impact:

- Turn the PDF menu into a real HTML menu page with sections, so it reflows on phones and Google can read it.
- Replace the image phone number with a tap-to-call text link, and add a sticky "Call" and "Reserve" bar.
- Swap the hero video for a compressed photo on mobile.
- Rebuild the reservation form in one column with 16-pixel inputs and a date picker.

On New York Nook, a restaurant site I built, the mobile hero leads with Reserve a table, Order takeout and View menu, so those three jobs are one tap away.

![The New York Nook homepage I built, shown on mobile](/shots/newyorknook-home-mobile.jpg)

On a builder, these fixes take an afternoon. On an old custom site, a rebuild is often cheaper than patching; a Business Site from $450 covers up to 5 pages, and "Signs your business website needs a redesign" helps you decide.

## The bottom line

Making a website mobile friendly comes down to a few checks: a correct viewport, a layout that never scrolls sideways, tap targets around 48 pixels, readable 16-pixel text and inputs, resized images and short one-column forms. Google retired the Mobile-Friendly Test in December 2023, so test on a real phone, in Chrome DevTools, with Lighthouse or PageSpeed Insights on mobile, and with URL Inspection in Search Console. Fix the pages that bring in calls, bookings and orders first, because those are the pages your phone visitors came for.`,
  },
];
