// Generated articles, batch 43 (Dec 14 2026). Prices come only from the packages in seo.ts.
// Third-party prices, limits and facts verified on Dec 14 2026 against the pages listed in each post's sources.
import type { Post } from '../seo';

const d = '2026-12-14';

export const postsGen43: Post[] = [
  {
    slug: 'webflow-vs-wordpress',
    title: 'Webflow vs WordPress: hosting, plugins, CMS limits, SEO and real costs compared',
    description: 'Webflow vs WordPress for a business site: hosting, plugins, CMS item limits, the editor, SEO, current plan prices and how hard it is to move between them.',
    date: d,
    keywords: ['Webflow vs WordPress', 'Webflow or WordPress for small business', 'Webflow CMS limits', 'WordPress plugins vs Webflow', 'migrate Webflow to WordPress'],
    service: 'nextjs-website-development',
    shortAnswer: 'Webflow is a hosted visual builder where hosting, security and updates are included and you pay per site plan, while WordPress is open-source software you host yourself (or on WordPress.com) and extend with plugins. Pick Webflow if a designer will build the site and you want almost no maintenance; pick WordPress if you need a large plugin ecosystem, unusual content types or the freedom to move hosts.',
    takeaways: [
      'At the time of writing, Webflow site plans cost $15 a month (Basic) or $25 a month (Premium) billed yearly, and Premium includes 20,000 CMS items and 40 Collections.',
      'WordPress software is free, but you pay for hosting and spend time on plugin, theme and core updates.',
      'At the time of writing, WordPress.com allows plugin installation on every paid plan, starting with Personal at $4 a month billed yearly.',
      'Webflow code export leaves out CMS content, ecommerce and form handling, so moving off Webflow means rebuilding those parts.',
      'Both can rank well on Google; content, speed and site structure matter far more than the platform name.',
    ],
    faqs: [
      { q: 'Is Webflow cheaper than WordPress?', a: 'Not usually, because a WordPress site can run on low-cost hosting while Webflow charges per site plan, but Webflow includes hosting, security and updates that WordPress owners either do themselves or pay someone to handle.' },
      { q: 'Does Webflow have plugins like WordPress?', a: 'Webflow has an Apps marketplace and lets you add custom code, but it is much smaller than the WordPress plugin ecosystem, so features like advanced memberships or complex forms often need a third-party service.' },
      { q: 'How many CMS items can a Webflow site have?', a: 'At the time of writing, the Webflow Premium site plan includes 20,000 CMS items and 40 Collections, while the free Starter plan allows 50 items and 20 Collections.' },
      { q: 'Can I export my Webflow site to WordPress?', a: 'You can export static HTML, CSS and JavaScript on a paid Workspace plan and CMS Collections as CSV files, but CMS pages, ecommerce and forms are not included, so the WordPress side has to be rebuilt and the content imported.' },
      { q: 'Can Thomas Osayi build a custom alternative to Webflow or WordPress?', a: 'Yes, a multi-page Next.js site with a CMS or admin tools fits the Full Custom Build package from $1,200, and a simpler five-page site fits the Business Site from $450.' },
    ],
    sources: [
      { title: 'Webflow pricing', publisher: 'Webflow', url: 'https://www.webflow.com/pricing' },
      { title: 'We are updating our pricing and simplifying our plans', publisher: 'Webflow', url: 'https://webflow.com/blog/simplified-plans-and-updated-pricing-2026' },
      { title: 'How do I export my Webflow site code?', publisher: 'Webflow Help Center', url: 'https://help.webflow.com/hc/en-us/articles/33961386739347-How-do-I-export-my-Webflow-site-code' },
      { title: 'WordPress.com pricing', publisher: 'WordPress.com', url: 'https://wordpress.com/pricing/' },
    ],
    body: `Webflow and WordPress get compared constantly, but they are not really the same kind of product. Webflow is a hosted visual design tool with a CMS bolted on. WordPress is free, open-source software that you install on a server (or rent through WordPress.com) and then extend with themes and plugins. That difference drives almost everything else: who maintains the site, what it costs each year, how far you can push it and how painful it is to leave.
I have already compared Webflow against Framer and a custom build in "Framer vs Webflow vs a custom-coded site", and WordPress against Next.js in "Next.js vs WordPress for a small business website in 2026". This post is only about Webflow against WordPress: hosting, plugins, CMS limits, the editing experience, SEO, current prices and what happens if you change your mind later.
## What is the real difference between Webflow and WordPress?
Webflow is a closed, all-in-one platform where you design, host and edit in one place, while WordPress is open software that runs wherever you choose to host it.
With Webflow, you design pages visually in the Designer, which maps closely to real HTML and CSS concepts like classes, flexbox and grid. Webflow hosts the site, handles SSL and security patches, and gives your team an Editor mode for changing content. You never update anything, but you also never control the server.
With WordPress, you choose a host, install WordPress, pick a theme and add plugins for forms, SEO, caching, backups and anything else you need. You own the files and the database. You can move to a new host whenever you like. In return, you or someone you pay keeps the core software, theme and plugins updated, and fixes things when an update breaks something. Webflow is closer to renting a fully managed studio; WordPress is closer to owning the building. The right choice depends on who will build the site and who will look after it afterwards.
## How do hosting and costs compare?
Webflow bundles hosting into a per-site plan, while WordPress itself is free and your costs come from hosting, premium themes and plugins, and maintenance time.
### What Webflow costs at the time of writing
Webflow updated its plans in 2026. At the time of writing, its pricing page lists three site plans:
- Starter: free, 2 static pages, 50 CMS items, 20 Collections and 1 GB of bandwidth a month, on a webflow.io address.
- Basic: $15 a month billed yearly ($25 billed monthly), up to 300 static pages and 10 GB of bandwidth, aimed at sites without CMS content.
- Premium: $25 a month billed yearly ($39 billed monthly), 20,000 CMS items, 40 Collections and selectable bandwidth.
If a freelancer or agency builds the site, they may also pay for a Workspace plan, which Webflow lists from $16 a month billed yearly for Freelancer and $19 a month for Core.
### What WordPress costs at the time of writing
The software costs nothing. Self-hosted WordPress costs whatever your hosting company charges, plus any paid theme or plugin licences. If you would rather not manage hosting, WordPress.com lists Personal at $4 a month billed yearly, Premium at $8, Business at $25 and Commerce at $45, and its FAQ says plugin installation is available on every paid plan.
The hidden cost on WordPress is time. Someone has to apply updates, check that nothing broke and restore a backup when it did.
## Plugins vs built-in features: which is easier to maintain?
Webflow is easier to maintain because most features are built in and Webflow updates them, while WordPress plugins give you far more features at the cost of more moving parts.
WordPress has an enormous plugin ecosystem. Booking, memberships, multilingual content, events or a job board: there is almost certainly a plugin. That flexibility is the biggest reason people choose WordPress and the biggest source of trouble, because each plugin comes from a different developer, updates on its own schedule and can conflict with your theme or another plugin.
Webflow takes the opposite approach. Forms, the CMS, interactions, hosting and basic SEO settings are part of the platform. Webflow has an Apps marketplace and lets you paste custom code into pages, but the selection is much smaller. When you need something Webflow does not do, the usual answer is a third-party service embedded on the page, such as a booking widget or a membership tool, each with its own monthly fee.
> Before choosing either platform, list the five features you cannot live without and check how each one would be delivered. A native feature, one well-maintained plugin and a paid embed are three very different long-term costs.
## What are Webflow's CMS limits, and does WordPress have any?
Webflow caps how many CMS items and Collections each site plan includes, while WordPress has no built-in item limit beyond what your hosting can handle.
At the time of writing, Webflow Premium includes 20,000 CMS items and 40 Collections. A Collection is a content type, like blog posts, team members, locations or services, and an item is one entry in it. For a typical small business blog, 20,000 items is plenty. It matters for directories, large catalogues or programmatic location pages. Webflow also lists a separate Team plan with 100 Collections for larger organisations, sold on an annual contract.
WordPress stores content in a database, and posts, pages and custom post types have no platform cap. The practical limit is performance: a large WordPress site needs decent hosting and caching.
If your content model is simple, Webflow's CMS is pleasant to use. If you expect thousands of entries or deeply linked content types, WordPress or a custom build gives you more room.
## Which editor is easier for a non-technical owner?
For editing text and images on existing pages, both are approachable, but Webflow's Designer is harder than the WordPress block editor for building new layouts.
Webflow separates designing from editing. A designer builds the layout in the Designer, which expects some understanding of boxes, classes and responsive breakpoints. The business owner then uses the Editor to change text, swap images and publish CMS items, without being able to break the layout. That split works very well when a professional builds the site and the owner only updates content.
WordPress uses the block editor, where you stack blocks like paragraphs, images, buttons and columns. Many owners find it easier to add a new page themselves. The risk is the reverse of Webflow's: it is easy to drift from the original design, and page builder plugins add another layer to learn.
- Choose Webflow if a designer will own the layout and you only want to edit content.
- Choose WordPress if you want to create new pages yourself regularly and accept some design drift.
## Is Webflow or WordPress better for SEO?
Neither platform is better for SEO by default; both let you set titles, descriptions, clean URLs, redirects and sitemaps, and rankings depend on what you publish.
Webflow includes the basics natively: per-page titles and meta descriptions, CMS-driven SEO fields, automatic sitemaps, 301 redirects, canonical tags and fast global hosting. Its generated code is generally clean, and you do not need a plugin for any of this.
WordPress needs an SEO plugin to reach the same level, and the most popular ones add structured data, sitemap control and content analysis. WordPress speed varies much more, because it depends on your host, theme and plugins. A lean theme on good hosting is fast. A heavy page builder with many plugins on cheap shared hosting is not.
What actually moves rankings is the same on both: a page per service, a clear location signal, useful answers and a fast mobile site. My "Local SEO checklist for a small business website" covers that list in detail, and it applies whichever platform you choose.
## Webflow, WordPress or a custom site: how do the three options compare?
Webflow suits design-led marketing sites, WordPress suits content-heavy or plugin-dependent sites, and a custom Next.js site suits businesses that need custom features without monthly platform fees.
### Webflow
- Best for: design-led marketing sites, agencies building for clients, teams who want zero server maintenance.
- Cost range: free to $25 a month billed yearly per site at the time of writing, plus the designer's fee.
- Pros: polished visual design, hosting and security included, safe content editing for clients, solid built-in SEO settings.
- Cons: CMS item and Collection caps, smaller app ecosystem, CMS and ecommerce do not come with a code export.
### WordPress
- Best for: blogs and content-heavy sites, businesses that need a specific plugin, owners who want to own and move their site.
- Cost range: free software plus hosting, or WordPress.com from $4 a month billed yearly at the time of writing.
- Pros: huge plugin and theme ecosystem, full ownership of files and data, no content limits, easy to hire for.
- Cons: ongoing updates, plugin conflicts, security depends on upkeep, speed varies widely.
### A custom Next.js site
- Best for: businesses whose site does real work, like quotes, booking or ordering, and owners who want no builder subscription.
- Cost range: from $450 for my Business Site (up to 5 pages, booking or quote form, local SEO) to $1,200 and up for a Full Custom Build with a CMS or admin tools, plus low-cost hosting.
- Pros: exactly the features you need, very fast pages, you own the code, no plugin updates.
- Cons: a developer makes structural changes, and you need someone you trust to maintain it.
For Artistic Printing, a commercial printer in Los Angeles, I built a custom site with a quote system and client intake, plus a guides section for printing content, which is the kind of mix that gets awkward to stitch together from plugins or embeds.
![The printing guides content hub I built for Artistic Printing](/shots/artistic-guides.jpg)
## How hard is it to move between Webflow and WordPress?
Moving in either direction is a rebuild of the design plus a content import, and the part that protects your rankings is mapping every old URL to its new home with 301 redirects.
Leaving Webflow is the harder direction. Webflow's help center says code export is only available on Workspace plans, and the export leaves out CMS content and functionality, ecommerce, form handling, user accounts and localized content. You can export each Collection as a CSV file, then import that into WordPress with an import plugin, but templates for blog posts and other CMS pages have to be rebuilt as a WordPress theme.
Moving from WordPress to Webflow means exporting posts (often to CSV), importing them into Webflow Collections and rebuilding the design. Plugin features need a Webflow-native replacement or an embed. Watch the item cap: a WordPress blog with more posts than your Webflow plan allows will not fit.
In both directions:
- Crawl the old site and save every URL before you start.
- Keep the same URL slugs where you can, and set 301 redirects for the rest.
- Re-check titles, descriptions and image alt text after import.
- Submit the new sitemap in Google Search Console on launch day.
My guide "How to move from Wix or Squarespace without losing your Google rankings" walks through the redirect and Search Console steps, and the same process applies here.
## Which should you pick?
Choose based on who builds and maintains the site, not on feature lists, because both platforms can produce a good small business website.
- A designer is building it, you only edit content and you hate maintenance: Webflow.
- You publish a lot, need a specific plugin or want to own every file: WordPress.
- You are doing it yourself on a tight budget and are comfortable with updates: WordPress on decent hosting or WordPress.com.
- Your site needs a quote form, booking or ordering that has to work your way, or you are tired of paying per-site fees for features you barely use: a custom build.
As an illustration, a made-up architecture studio with a 40-project portfolio, striking layouts and no appetite for updates fits Webflow Premium well. A made-up plumbing company that wants 60 service pages, a blog and a quote request that routes jobs by area can do it on WordPress with careful plugins, or on a custom site with fewer moving parts. If you want a number for either path, my website cost calculator gives a quick estimate.
## The bottom line
Webflow vs WordPress comes down to managed simplicity against open flexibility. Webflow gives you a beautiful design tool, included hosting and almost no maintenance, in exchange for per-site fees, CMS caps and a harder exit. WordPress gives you ownership, unlimited content and a plugin for nearly everything, in exchange for ongoing updates and more ways for things to break. Check current prices on each vendor's site before you commit, decide who will maintain the site for the next three years, and choose the platform that fits that person. If neither fits because your site needs to do real work, a custom build is the third option worth pricing.`,
  },
  {
    slug: 'wix-vs-squarespace',
    title: 'Wix vs Squarespace: current prices, design, selling online and which to pick',
    description: 'Wix vs Squarespace for a small business: current plan prices, transaction fees, design control, apps, SEO and selling online, plus when a custom site makes sense.',
    date: d,
    keywords: ['Wix vs Squarespace', 'Wix or Squarespace for small business', 'Wix vs Squarespace pricing', 'Squarespace transaction fees', 'Wix vs Squarespace for selling online'],
    service: 'nextjs-website-development',
    shortAnswer: 'Wix gives you more layout freedom and a bigger app market, while Squarespace gives you tighter, more polished templates that are harder to make look messy. At the time of writing, both start in the high teens per month billed yearly (Wix Light at $17, Squarespace Basic at $19), so pick Wix if you want to tinker and add features, and Squarespace if you want a clean, consistent site with less effort.',
    takeaways: [
      'At the time of writing, Wix lists Light at $17, Core at $29, Business at $39 and Business Elite at $159 per month on a yearly plan.',
      'At the time of writing, Squarespace lists Basic at $19, Core at $29, Plus at $49 and Advanced at $99 per month billed annually.',
      'Wix Light cannot accept payments, and Squarespace Basic charges a 2% fee on online store sales, so sellers should start one tier up on either platform.',
      'Wix is more flexible to edit; Squarespace is more consistent and harder to break.',
      'Both handle SEO basics well enough for a local business, and neither lets you take the site with you when you leave.',
    ],
    faqs: [
      { q: 'Is Wix or Squarespace cheaper?', a: 'At the time of writing, Wix Light at $17 a month billed yearly is slightly cheaper than Squarespace Basic at $19, but Wix Light cannot accept payments, and the plans most businesses need (Wix Core and Squarespace Core) are both $29 a month billed yearly.' },
      { q: 'Which is better for selling online, Wix or Squarespace?', a: 'Both work for a small store, but on Squarespace choose Core or higher to avoid the 2% store fee on Basic, and on Wix choose Core or higher because Light cannot accept payments.' },
      { q: 'Is Wix or Squarespace better for SEO?', a: 'Neither has a clear SEO advantage for a small business, because both let you edit titles, descriptions, URLs and redirects, and rankings depend far more on your content and Google Business Profile.' },
      { q: 'Can I move my site from Wix to Squarespace?', a: 'There is no direct export, so you rebuild the pages on the new platform, copy the content across and set 301 redirects from the old URLs to the new ones.' },
      { q: 'When should I skip both and get a custom site?', a: 'When your site needs booking, ordering or quote logic that has to work your way, a custom build such as Thomas Osayi\'s Business Site from $450 can cost less over a few years than a builder plan plus paid apps.' },
    ],
    sources: [
      { title: 'Wix Premium plans explained', publisher: 'Wix', url: 'https://www.wix.com/blog/wix-premium-plans' },
      { title: 'Choosing a Premium plan', publisher: 'Wix Help Center', url: 'https://support.wix.com/en/article/choosing-a-premium-plan?tabs=Core' },
      { title: 'Squarespace pricing', publisher: 'Squarespace', url: 'https://www.squarespace.com/pricing' },
    ],
    body: `Wix and Squarespace are the two names most small business owners land on when they decide to build a site themselves. They look similar from the outside: drag in a template, swap the photos, connect a domain, publish. Spend an afternoon in each, though, and they feel quite different. Wix hands you a blank canvas and a huge toolbox. Squarespace hands you a well-designed template and quietly stops you from wandering too far from it.
I have covered each against WordPress in "WordPress vs Wix" and "WordPress vs Squarespace for a small business", and the SEO side in "Is Wix good for SEO?" and "Is Squarespace good for SEO?". This post puts Wix and Squarespace head to head: prices checked today, design control, selling online, apps, SEO, the exit problem and which kind of owner each one suits.
## What is the main difference between Wix and Squarespace?
Wix prioritises freedom, letting you place almost anything anywhere, while Squarespace prioritises polish, guiding you through structured sections that stay consistent.
In the Wix Editor you can drag elements to nearly any position on the page. That is great if you have a clear picture of what you want and the patience to adjust it on desktop, tablet and mobile. It is also how Wix sites end up with overlapping text, odd spacing on phones and five fonts on one page.
Squarespace builds pages from sections and blocks that snap into a grid. You have fewer choices, but the choices you have are good ones. Typography, spacing and colour are set at the site level, so changing them once changes them everywhere. For an owner without a design background, that guardrail is often the difference between a site that looks professional and one that looks home-made.
- Wix feels like a design playground with a large app store attached.
- Squarespace feels like a design studio that has already made most of the decisions.
- Both host the site, handle SSL and run updates for you.
## How much do Wix and Squarespace cost right now?
At the time of writing, both start in the high teens per month on a yearly plan, and the plan most businesses actually need costs $29 a month billed yearly on either platform.
### Wix plans at the time of writing
Wix's own plans article, last updated in November 2026, lists these prices per month for a yearly subscription paid up front:
- Light: $17 a month, 2 GB of storage, and Wix's help center says it cannot accept payments.
- Core: $29 a month, 50 GB of storage, accepts payments with basic ecommerce.
- Business: $39 a month, 100 GB of storage, standard ecommerce.
- Business Elite: $159 a month, unlimited storage, advanced ecommerce.
### Squarespace plans at the time of writing
Squarespace's pricing page lists these per month billed annually, with higher prices for monthly billing:
- Basic: $19 a month ($25 monthly), 2% fee on online store sales.
- Core: $29 a month ($39 monthly), no store transaction fee.
- Plus: $49 a month ($65 monthly), no store transaction fee and lower card rates.
- Advanced: $99 a month ($139 monthly), the lowest card rates.
Squarespace also lists a free custom domain for the first year on annual plans and a 14-day free trial. Add any paid apps, extensions or email accounts to the monthly figure before comparing.
## Which is better for selling online?
Both are fine for a small catalogue, but on either platform you should skip the entry plan if you plan to take payments.
On Wix, the Light plan cannot accept payments at all, so a shop starts at Core. Business and Business Elite add more ecommerce features as you grow. Wix's app market also has many options for bookings, events, restaurant orders and subscriptions, which makes it flexible for businesses that sell services as well as products.
On Squarespace, Basic lets you sell but charges a 2% fee on online store sales. Core removes that fee. Squarespace also lists card processing rates through Squarespace Payments at the time of writing: 2.9% plus $0.30 on Basic and Core, 2.7% plus $0.30 on Plus and 2.5% plus $0.30 on Advanced. For a small store, Core is usually the sensible starting point. Squarespace's product pages and checkout look clean out of the box, which matters for brands that sell on looks.
> Do the fee maths with your real numbers. On Squarespace Basic, the 2% store fee on $1,000 of monthly sales is $20, which already covers most of the price difference to Core.
If online selling is the main job of the site, also read "Squarespace vs Shopify for a small online store", because a dedicated store platform may be the better fit.
## Which gives you more design control?
Wix gives you more design control, while Squarespace gives you better results with less design skill.
On Wix, if you can picture it, you can usually build it: overlapping images, custom animations, unusual layouts, different structures on mobile. Wix Studio, aimed at designers and agencies, adds more responsive tools. The price of that freedom is that you have to check every page on a phone, because a layout that looks right on a laptop can break on a small screen.
On Squarespace, templates are the starting point and the style system keeps everything consistent. You can switch templates within the same version, add custom CSS on paid plans and inject code in some places, but deep layout changes are harder. Most owners never miss that freedom.
- If you have a strong visual idea and enjoy fiddling: Wix.
- If you want a site that looks good with the least effort: Squarespace.
- If you need a layout neither template system handles well: neither, and a designer or developer is the better spend.
## How do apps and features compare?
Wix has a larger app marketplace and more built-in business tools, while Squarespace has fewer but tightly integrated features.
Wix covers a lot of ground natively and through its app market: bookings, restaurant menus and ordering, events, memberships, forums, blogs and more. That breadth is a real advantage for a business that needs, say, booking plus a store plus a blog in one place. The catch is that each app adds its own settings, sometimes its own fees and sometimes its own performance cost.
Squarespace includes scheduling (sold as an add-on), member areas, email campaigns and a blog, all designed to match the rest of the site. There are fewer third-party extensions, so if you need something unusual, you may end up embedding a widget from another service.
A quick way to decide is to list the three features your business cannot run without, then check how each platform delivers them today, and what each costs per month on top of the plan. If you need online booking, my post "Online booking for your website: embed a tool or build it custom?" compares the common routes.
## Which is better for SEO and AI answers?
For a local small business, Wix and Squarespace are close enough on SEO that your content and Google Business Profile matter far more than the platform.
Both let you edit page titles, meta descriptions and URL slugs, set 301 redirects, generate a sitemap automatically and add alt text to images. Wix exposes more advanced settings, like custom structured data and more control over indexing per page. Squarespace keeps it simpler and gets the basics right by default.
What moves rankings, and what helps tools like ChatGPT and Google's AI answers describe you correctly, is the same on both platforms:
- One page per main service, with plain answers to the questions customers ask.
- Your business name, address or service area, phone number and hours written the same way everywhere.
- Real photos of your work, your team and your location.
- A site that loads quickly on a phone.
I go deeper on both platforms in "Is Wix good for SEO?" and "Is Squarespace good for SEO?".
## Wix, Squarespace or a custom site: which fits which business?
Wix fits owners who want flexibility and many built-in tools, Squarespace fits owners who want polish with little effort, and a custom site fits businesses whose website has to do specific work.
### Wix
- Best for: owners who like to tinker, businesses that need several tools (booking, store, blog) in one place.
- Cost range: $17 to $159 a month billed yearly at the time of writing, plus any paid apps.
- Pros: maximum layout freedom, large app market, many built-in business features.
- Cons: easy to create messy or slow pages, mobile layouts need checking, no full export when you leave.
### Squarespace
- Best for: creative businesses, restaurants, salons and service businesses that want a clean look fast.
- Cost range: $19 to $99 a month billed annually at the time of writing, plus add-ons.
- Pros: excellent templates, consistent design, simple store and scheduling options.
- Cons: less layout freedom, smaller extension ecosystem, 2% store fee on Basic, no full export.
### A custom Next.js site
- Best for: businesses that need booking, ordering or quote flows that work exactly their way, or want to stop paying a monthly builder fee.
- Cost range: from $150 for my Starter Site (one page) and $450 for a Business Site (up to 5 pages, booking or quote form, local SEO), plus low-cost hosting.
- Pros: built around your process, fast pages, you own the code.
- Cons: higher upfront cost, a developer makes structural changes.
For Astiglow, a waxing studio, I built a custom booking flow where clients choose a service with its price before picking a time, which is the kind of flow builders handle only through a generic app.
![The first step of the booking flow I built for Astiglow, choosing a service with prices](/shots/astiglow-book.jpg)
## What happens if you want to leave later?
Neither Wix nor Squarespace lets you export a working copy of your site, so switching means rebuilding the pages and redirecting the old URLs.
Squarespace can export some content, mainly blog posts, in a format WordPress can import, but your design, pages and store setup stay behind. Wix has no general site export. In both cases, your domain is yours to move, and your text and images can be copied across, but the build itself is rented.
That is not a reason to avoid them. It is a reason to keep a copy of your content, your page list and your URLs outside the builder, and to plan redirects carefully when you move. "How to move from Wix or Squarespace without losing your Google rankings" walks through the full process.
As an illustration, a made-up yoga studio that starts on Squarespace Core at $29 a month billed annually, then adds paid scheduling and an email plan, can easily pay several hundred dollars a year once the extras are counted. If, two years in, it needs class packs and a custom intake form, moving to a custom site costs a rebuild but removes the monthly stack. Run your own numbers through my website cost calculator before deciding.
## The bottom line
Wix vs Squarespace is a choice between freedom and polish. At the time of writing, the core business plans cost the same $29 a month billed yearly on both. Pick Wix if you want to shape every detail and need lots of built-in tools. Pick Squarespace if you want a clean, consistent site with the least effort and you are happy inside its templates. If you take payments, skip the entry plan on either. And if your website needs to run a real part of your business, like booking or quotes, price a custom build before committing to years of monthly fees.`,
  },
  {
    slug: 'how-to-add-google-maps-to-a-website',
    title: 'How to embed Google Maps on a website: share code, Embed API, builders, Next.js and privacy',
    description: 'How to embed Google Maps on a website: copy the share code, when to use the Maps Embed API or JavaScript API, steps for Wix, Squarespace, WordPress and Next.js.',
    date: d,
    keywords: ['how to embed Google Maps on a website', 'add Google Maps to website', 'Google Maps embed code', 'Maps Embed API vs Maps JavaScript API', 'lazy load Google Maps iframe'],
    service: 'nextjs-website-development',
    shortAnswer: 'Open your business in Google Maps, click Share, choose Embed a map, copy the HTML and paste it into an embed or custom code block on your page. For more control, use the Maps Embed API, which at the time of writing is free with unlimited requests but needs an API key, and only reach for the Maps JavaScript API when you need custom markers or interactivity.',
    takeaways: [
      'The Share then Embed a map option in Google Maps gives you a ready-made iframe with no API key needed.',
      'At the time of writing, Google says the Maps Embed API is free with unlimited requests but requires an API key for every request.',
      'At the time of writing, the Maps JavaScript API bills map loads under the Dynamic Maps SKU, with 10,000 free events per month for Essentials SKUs, and needs billing enabled.',
      'Lazy load the map iframe and keep it below the fold so it does not slow your page.',
      'Service-area businesses that remove their address from Google Business Profile should show a service area map or list, not a pin on a home address.',
    ],
    faqs: [
      { q: 'Is it free to embed Google Maps on my website?', a: 'Yes, the Share then Embed a map code from Google Maps is free, and at the time of writing Google says the Maps Embed API is free with unlimited requests, though it needs an API key.' },
      { q: 'Do I need an API key to embed Google Maps?', a: 'Not for the iframe you copy from Google Maps through Share and Embed a map, but you do need a key for the Maps Embed API and the Maps JavaScript API.' },
      { q: 'Why is my embedded Google Map slowing down my site?', a: 'The map loads a large amount of script and tiles, so add the loading attribute set to lazy on the iframe, keep it below the fold, or show a static image that opens Google Maps when tapped.' },
      { q: 'Should a home-based business show its address on a map?', a: 'No, if you do not serve customers at your address, Google says to remove it from your Business Profile, so show your service area on the website instead of a pin on your home.' },
      { q: 'Can Thomas Osayi add a map and location section to my site?', a: 'Yes, a lazy-loaded map, hours and a consistent address block are part of the local SEO setup in the Business Site package from $450.' },
    ],
    sources: [
      { title: 'Maps Embed API usage and billing', publisher: 'Google for Developers', url: 'https://developers.google.com/maps/documentation/embed/usage-and-billing' },
      { title: 'Embedding a map', publisher: 'Google for Developers', url: 'https://developers.google.com/maps/documentation/embed/embedding-map' },
      { title: 'Maps JavaScript API usage and billing', publisher: 'Google for Developers', url: 'https://developers.google.com/maps/documentation/javascript/usage' },
      { title: 'Manage your service areas for service-area and hybrid businesses', publisher: 'Google Business Profile Help', url: 'https://support.google.com/business/answer/9157481' },
      { title: 'It is time to lazy-load offscreen iframes', publisher: 'web.dev', url: 'https://web.dev/articles/iframe-lazy-loading' },
    ],
    body: `A map on your contact page does two jobs. It tells a customer exactly where you are and how to get there, and it backs up the address you have listed everywhere else online. Adding one takes about five minutes, but there are three different ways to do it, and the wrong one can cost money, slow your page down or put a pin on an address you never meant to publish.
This guide covers the simple share code, the Maps Embed API and the Maps JavaScript API, then the exact steps on Wix, Squarespace, WordPress and a Next.js site, followed by performance, privacy and the special case of businesses that do not show an address. If you also want reviews on the page, I wrote a separate post, "How to embed Google reviews on your website".
## What is the quickest way to embed Google Maps on a website?
The quickest way is to copy the embed code from Google Maps itself and paste it into your site, which needs no account setup and no API key.
Here is the process:
- Open Google Maps in a desktop browser and search for your business name (or your exact address).
- Click your business listing so its panel opens on the left.
- Click Share, then switch to the Embed a map tab.
- Pick a size (small, medium, large or custom).
- Click Copy HTML.
What you copy is an iframe, a small window that loads Google's map inside your page. Paste it into whatever your platform calls an embed, HTML or custom code block, and publish.
Searching for your business name, rather than just the street address, matters. When you embed the listing itself, the map shows your business name on the pin and the side card links back to your Google Business Profile, with reviews and directions. An embed of a bare address shows only the street.
> Before you paste the code, check that it includes a loading attribute set to lazy. If it does not, add loading="lazy" inside the iframe tag so the map only loads when someone scrolls to it.
## What is the difference between the Maps Embed API and the Maps JavaScript API?
The Maps Embed API gives you a configurable iframe for free with an API key, while the Maps JavaScript API gives you a fully programmable map that is billed per load after a free monthly allowance.
### Maps Embed API
At the time of writing, Google's usage and billing page says the Maps Embed API is free to use with unlimited requests, with no per-second or per-day limits, but an API key is required for every request. The URL follows the pattern google.com/maps/embed/v1/ followed by a mode, your key and parameters. Google documents five modes:
- place: a pin on a specific place or business.
- view: a map centred on a point with no marker.
- directions: a route between an origin and destination, with options like walking or transit.
- streetview: an interactive Street View panorama.
- search: results for a query across the visible area.
Google's docs also note that embedded maps must be at least 200 pixels in each dimension, and they recommend restricting your key to your own website so others cannot reuse it.
### Maps JavaScript API
This is the full mapping library: custom marker icons, several locations, filtering, styled maps and click events. At the time of writing, Google's docs say map loads are billed under the Dynamic Maps SKU, with 10,000 free events per month for Essentials SKUs under global pricing, and that you must enable billing and use an API key.
For one business location, the JavaScript API is almost always overkill.
## Which method should you use?
Use the share code for a single location, the Embed API when you want a cleaner setup or directions mode, and the JavaScript API only for multi-location or interactive maps.
- One shop, salon, clinic or office: the share code from Google Maps. Free, no key, done.
- You want directions from a landmark, a specific zoom or language, or you manage several sites: the Maps Embed API with a restricted key.
- A store locator, many pins, filters or a map that responds to clicks: the Maps JavaScript API, with billing enabled and a budget alert set in Google Cloud.
As an illustration, picture a made-up bakery with one location in Pasadena. The share code is perfect. Now picture a made-up franchise with 30 locations that wants customers to filter by "open now". That is a JavaScript API job, and the free monthly allowance and billing setup start to matter.
## How do you add Google Maps on Wix, Squarespace and WordPress?
Every major builder has either a built-in map element or a code block, and both use the same embed code from Google Maps.
### Wix
In the Wix Editor, click Add Elements, open Contact and Forms (or search for Google Maps), and drag a Google Maps element onto the page. Click Settings and enter your business address. If you want the exact listing embed instead, add an Embed Code element (HTML iframe) and paste the code from Google Maps.
### Squarespace
Edit the page, add a block and choose the Map block, then type your address. Squarespace styles it to match your site. For the listing embed with your business name and reviews link, add a Code block instead and paste the iframe from Google Maps.
### WordPress
In the block editor, add a Custom HTML block and paste the iframe. Some themes include a map block, and plugins exist, but a plugin that loads the JavaScript API will ask you for an API key and can trigger billing, which you do not need for one location.
On every platform, preview on a phone. A map with a fixed width of 600 pixels can overflow a small screen, so set the width to 100% where the platform allows it.
## How do you add Google Maps to a Next.js site?
In Next.js, render the iframe in a small component with lazy loading, a title for accessibility and a responsive wrapper, and keep the map below the fold.
The component is short: an iframe with the src from Google Maps, a title such as "Map showing our location", loading set to lazy, referrerPolicy set to strict-origin-when-cross-origin (the value Google recommends for keyed embeds), width 100% and a fixed height, inside a wrapper with rounded corners. If you use the Embed API, keep the key in an environment variable such as NEXT_PUBLIC_MAPS_EMBED_KEY, because it will be visible in the page source anyway, and restrict it to your domain in Google Cloud.
A few details that save headaches:
- If your site sets a referrer policy of no-referrer, Google may reject a restricted key. Setting the referrer policy on the iframe fixes it.
- A Content Security Policy needs to allow google.com in frame-src, or the map shows as a blank box.
- If you want zero map cost on page load, show a static image of your area with a "Get directions" button that links to your Google Maps listing.
On sites I build, the location usually lives in the footer or contact section next to hours and the phone number. Astiglow, a waxing studio site I built, puts the booking call to action, hours and location together at the bottom of the page.
![The booking call to action, hours and location footer I built for Astiglow](/shots/astiglow-home-s3.jpg)
## How do you stop an embedded map from slowing down your page?
Lazy load the iframe, keep it out of the first screen, and consider a static preview that loads the live map only on tap.
An embedded Google Map pulls in a lot of script, tiles and fonts. If it sits in your hero section, it competes with your headline and photos and can hurt your Largest Contentful Paint. The browser's native lazy loading, the loading attribute set to lazy on the iframe, tells the browser to wait until the user scrolls near the map. web.dev, Google's web performance site, describes this as a simple way to defer offscreen iframes.
Practical steps:
- Place the map lower on the page, usually the contact section or footer.
- Add loading="lazy" to the iframe.
- Give the iframe a fixed height so the layout does not jump when it loads.
- Use one map per page, not one per section.
- For the lightest option, use a screenshot of the area that links to your Google Maps listing.
Then run your page through PageSpeed Insights before and after. My post "PageSpeed Insights score explained" covers which numbers matter.
## Do embedded Google Maps affect privacy and cookies?
Yes, an embedded Google Map is third-party content from Google, so it can set cookies and send visitor data to Google when it loads.
For most US small businesses, the practical step is to mention embedded Google content, including maps, in your privacy policy. If you have visitors in regions with strict consent rules, such as the EU or UK, many sites block the map until the visitor accepts third-party content, and show a placeholder with a button like "Load map" instead. A static image with a link to Google Maps avoids the issue entirely, because nothing loads from Google until the visitor clicks.
I covered the wider question in "Do I need a privacy policy and cookie banner on my website?". This is general information, not legal advice, so check the rules that apply to your business and where your visitors are.
## Does the map need to match your Google Business Profile?
Yes, the address, business name and pin on your website should match your Google Business Profile exactly, because consistency helps customers and supports local search.
Embed your actual Business Profile listing, not a nearby address, so the pin lands where Google already shows you. Then write your name, address and phone number on the page in plain text, in the same format as your profile. A map alone is not enough, because the address inside an iframe is not text on your page. Add the same details to LocalBusiness structured data, which my post "Schema markup for a small business" walks through.
- If you move, update Google Business Profile, your website text and the embed on the same day.
- If your pin is in the wrong spot, fix it in Business Profile first, then re-copy the embed.
## What should a service-area business with no public address show?
A service-area business should show the areas it serves, not a pin on a home or private address.
Google's Business Profile help says that if you do not serve customers at your business address, you should remove the address from your profile. It allows up to 20 service areas, based on cities, postal codes or other areas, and says the overall area should not be more than about 2 hours of driving time from where the business is based. Service areas cannot be drawn as a radius.
On the website, mirror that:
- A list of the cities or neighbourhoods you serve, as real text.
- Optionally, an Embed API view mode map centred on your region with no marker, or a simple illustrated map.
- No pin on your home address anywhere on the site.
My guide "Service-area business website without an address" covers the rest of the local SEO setup for businesses without a storefront.
## The bottom line
To embed Google Maps on a website, search for your business in Google Maps, click Share, choose Embed a map, copy the HTML and paste it into a code or embed block. That route is free and needs no key. Use the Maps Embed API when you want more control, and the Maps JavaScript API only for multi-location or interactive maps, with billing and budget alerts set up. Lazy load the map, keep it below the fold, mention it in your privacy policy, match it exactly to your Google Business Profile, and if customers never visit you, show a service area instead of a pin.`,
  },
  {
    slug: 'how-to-write-an-about-page',
    title: 'How to write an About Us page for a small business (structure, examples and mistakes)',
    description: 'How to write an About Us page for a small business: what to include, a simple structure, examples by business type, photos, trust signals, mistakes and SEO.',
    date: d,
    keywords: ['how to write an about us page for a small business', 'about us page examples', 'what to put on an about page', 'about page for local business', 'about page SEO'],
    service: 'nextjs-website-development',
    shortAnswer: 'A good About Us page tells a customer who runs the business, who it serves, what makes it different and why they can trust it, then points them to the next step. Write it in plain first person or "we", lead with the customer rather than your history, add real photos of the people and place, include the facts search engines and AI tools need (name, location, founding year, services), and end with a clear call to action.',
    takeaways: [
      'Open with who you help and how, not with the year you were founded.',
      'Real photos of the owner, team and location do more for trust than any paragraph of adjectives.',
      'Write the plain facts (business name, location or service area, founding year, services, credentials) as text so Google and AI tools can quote them.',
      'Google recommends placing Organization structured data on your home page or a single page that describes the organization, such as an About page.',
      'End with one clear next step, like booking, calling or requesting a quote.',
    ],
    faqs: [
      { q: 'How long should an About Us page be?', a: 'For most small businesses, 300 to 700 words is enough to cover who you are, who you serve, what makes you different and why to trust you, as long as every paragraph earns its place.' },
      { q: 'Should an About page be written in first person?', a: 'For a solo owner, first person ("I") usually feels most honest and personal, while a team business should use "we" and introduce the key people by name.' },
      { q: 'Does an About page help SEO?', a: 'It helps indirectly by giving Google and AI tools clear facts about your business, supporting trust, and attracting searches for your name, but it rarely ranks for service keywords on its own.' },
      { q: 'What photos should go on an About page?', a: 'Use real photos of the owner, the team at work and the location or workspace, because stock photos of smiling strangers undermine the trust the page is meant to build.' },
      { q: 'Can Thomas Osayi write and build my About page?', a: 'Yes, an About page with real photos, structured business facts and a clear call to action is one of the up to five pages in the Business Site package from $450.' },
    ],
    sources: [
      { title: 'Creating helpful, reliable, people-first content', publisher: 'Google Search Central', url: 'https://developers.google.com/search/docs/fundamentals/creating-helpful-content' },
      { title: 'Organization structured data', publisher: 'Google Search Central', url: 'https://developers.google.com/search/docs/data-types/logo' },
    ],
    body: `The About page is often the second page people visit, right after the homepage, and it is the page most small businesses write last and fastest. It usually ends up as a paragraph of history and a list of adjectives: passionate, dedicated, committed to excellence. None of that helps a customer decide whether to call you.
A useful About page answers a simpler question: why should I trust you with this? This guide covers what to include, a structure you can copy, how it should change by business type, photos, trust signals, common mistakes and how to make the page useful to Google and AI answer tools. If you are rewriting the whole site, pair it with "How to write website copy for a small business".
## What is an About Us page actually for?
An About Us page exists to build enough trust that a visitor takes the next step, by showing who is behind the business, who it serves and why it is a safe choice.
People reach the About page when they are close to deciding but not quite sure. They have seen your services and maybe your prices, and now they want to know who they are dealing with. Are you a real local business? Is there a person they will actually meet? Do you know what you are doing? Will you treat them well?
That is why the best About pages read less like a company history and more like a confident answer to those doubts. Google's own guidance on helpful content asks whether a site offers background about the people or organisation behind it, such as an About page, and whether visitors can easily tell who created the content. Customers ask the same questions, just less formally.
Keep the customer at the centre. Your story matters only where it explains why you are good at serving them.
## What should you include on an About page?
Include who runs the business, who you serve, what you do differently, proof that you are trustworthy, the basic facts about your business and a clear next step.
A practical checklist:
- A headline that says who you help and how, in one line.
- The owner or team, by name, with real photos.
- A short origin story, two or three sentences, connected to why customers benefit.
- What makes you different, stated as specifics, not adjectives.
- Proof: credentials, licences, years in business, notable work, reviews.
- Plain facts: business name, location or service area, founding year, services, hours.
- A call to action: book, call, request a quote or visit.
You do not need all of these at equal length. A one-person studio might be 70% about the owner. A family restaurant might lean on the story and the food. A contractor might lean on licences and finished jobs.
## How should an About page be structured?
Use a simple order: who you help, who you are, why you are different, why to trust you, the facts, and what to do next.
### A structure you can copy
- Headline and opening line: who you serve and what you do for them. Example: "Gentle, quick waxing for first-timers and regulars in the neighbourhood."
- The people: a photo and two or three sentences about the owner or each key person.
- The story, briefly: why you started and what you care about, tied to the customer.
- What is different: two to four specific points, such as the process you follow, a guarantee, a specialisation or a response time.
- Proof: reviews, credentials, licences, photos of work.
- The facts: name, location or area, year founded, services, hours.
- Next step: one button, plus a phone number.
### How long it should be
For most small businesses, 300 to 700 words is enough. Shorter is fine if every line is specific. Longer only works if you are adding real substance, such as profiles for several team members.
> Write the first draft as if a friend asked, "So who are you and why should I book with you?" Then cut every sentence that a competitor could copy word for word.
## What does a good About page look like for different businesses?
The structure stays the same, but the emphasis shifts with what customers worry about in each kind of business.
These are illustrations, not real clients, to show how the same skeleton bends:
### A salon, spa or waxing studio
Customers worry about comfort, hygiene and skill. Lead with the owner or technicians by name and photo, their training and how many years they have been doing this, the studio's hygiene routine and a few reviews about how clients felt. On Astiglow, the waxing studio site I built, the about section sits alongside client reviews on the homepage.
![The about section and client reviews I built for the Astiglow homepage](/shots/astiglow-home-s2.jpg)
### A restaurant
Customers want to know what kind of food and experience to expect. Lead with the food and the people who cook it, the origin of the recipes or concept, photos of the room and the dishes, and practical facts like neighbourhood, hours and whether you take reservations.
### A contractor or trade
Customers worry about reliability, licences and mess. Lead with licence and insurance details, years in business, the area you serve, how you quote and schedule, and photos of finished jobs with the city named.
### A B2B service, like a printer or agency
Buyers want capability and process. Lead with the industries you serve, what you can produce or deliver, how the quote process works and how long typical jobs take. For Artistic Printing, a commercial printer in Los Angeles, the industries served section does much of the trust work an About page would.
![The industries served section I built for Artistic Printing](/shots/artistic-home-s1.jpg)
## Which photos and trust signals matter most?
Real photos of real people and places matter most, followed by specific proof like reviews, credentials and examples of work.
Photos carry more weight on an About page than anywhere else on the site. A natural photo of the owner, the team at work and the front of the location does more than any paragraph. Stock photos of smiling models in a generic office actively hurt, because visitors recognise them and start wondering what else is not real. I explain the trade-offs in "Real photos vs stock photos on a business website".
Trust signals that work:
- Licences, certifications and memberships, with the issuing body named.
- The year you started and, if relevant, how many projects or clients you have served, only if you can back the number up.
- Short reviews with first names and context, matching what customers say on Google.
- Photos of real work, labelled with what and where.
- Clear contact details and a physical address or a stated service area.
Never invent any of these. A made-up stat or testimonial is worse than none, because one sceptical customer who checks will lose trust in everything else on the page.
## What are the most common About page mistakes?
The most common mistakes are making it all about history, using vague adjectives, hiding the people and leaving no next step.
- Starting with "Founded in 1998" instead of who you help. History is supporting detail.
- Filler words like passionate, dedicated and quality, with no specifics behind them.
- No names or faces, which makes a small business feel like a faceless company.
- Stock photos, especially of people who obviously do not work there.
- A wall of text with no headings or photos to break it up.
- Facts that contradict other pages or your Google Business Profile, like a different founding year or address.
- No call to action, so a convinced visitor has to hunt for the booking page.
- Writing for search engines, stuffing "best plumber in Los Angeles" into every line.
Fixing just three of these, usually the opening line, the photos and the call to action, makes most About pages noticeably better.
## How do you make an About page work for SEO and AI answers?
Write the key facts about your business as plain text, keep them identical across your site and profiles, and add Organization or LocalBusiness structured data.
When someone asks Google, ChatGPT or Perplexity "who owns this business" or "when was it founded", those tools need clear, consistent facts to quote. The About page is the natural home for them. Think of them as entity facts:
- The exact business name, as it appears on Google Business Profile.
- The location, or the cities in your service area.
- The year founded and the founder or owner's name.
- The main services, in the words customers use.
- Credentials and affiliations, with the organisation named.
- Links to your official profiles, like Google Business Profile, Instagram or LinkedIn.
Google's Organization structured data documentation recommends placing that markup on your home page or on a single page that describes your organisation, such as an About page, and lists properties like name, logo, url, sameAs, address, telephone and foundingDate. It also says there are no required properties, so start with the ones you can fill truthfully. My posts "Schema markup for a small business" and "How to get your business mentioned in ChatGPT, Perplexity and Google AI answers" go further.
Do not expect the About page to rank for your service keywords. Its SEO job is supporting: confirming who you are, so your service pages are more trusted.
## A worked example: rewriting a weak About page
Here is a made-up before and after for an illustration, a small dog grooming business, to show how the advice above changes real copy.
### Before
"Founded in 2015, Happy Paws is passionate about providing quality grooming services. Our dedicated team is committed to excellence and customer satisfaction. Contact us today!"
Every sentence could belong to any groomer anywhere.
### After
- Headline: "Calm, unhurried grooming for nervous dogs in Glendale."
- People: "I am Maria. I have groomed dogs since 2015 and opened this two-table studio so no dog waits in a crate for hours." With a real photo of Maria with a dog.
- Different: one dog at a time, appointment lengths based on coat and temperament, a photo text when your dog is ready.
- Proof: three short reviews from Google, a photo of the studio, a named grooming certification if she holds one.
- Facts: name, address, hours, services and the year founded, as text.
- Next step: "Book a first visit" button and the phone number.
The new version is not much longer. It is just specific, and every line helps a nervous dog owner decide.
## The bottom line
To write an About Us page for a small business, start with who you help, introduce the real people with real photos, keep the story short and tied to the customer, prove you are trustworthy with specifics, write the plain business facts as text that matches your Google Business Profile, and finish with one clear next step. Skip the adjectives and the stock photos. A page built that way helps nervous customers say yes, and it gives Google and AI tools accurate facts to repeat about you.`,
  },
];
