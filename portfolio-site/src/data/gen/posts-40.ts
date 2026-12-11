// Generated articles, batch 40 (Dec 11 2026). Prices come only from the packages in seo.ts.
// Third-party prices and facts verified on Dec 11 2026 against the pages listed in each post's sources.
import type { Post } from '../seo';

const d = '2026-12-11';

export const postsGen40: Post[] = [
  {
    slug: 'how-to-set-up-google-search-console',
    title: 'How to set up Google Search Console for a small business website, step by step',
    description: 'How to set up Google Search Console: domain vs URL-prefix property, DNS TXT verification on common hosts, submitting a sitemap and what to check every month.',
    date: d,
    keywords: ['how to set up Google Search Console', 'Google Search Console domain property', 'verify site Search Console DNS TXT', 'submit sitemap to Google', 'Search Console for small business'],
    service: 'nextjs-website-development',
    shortAnswer: 'To set up Google Search Console, sign in at Search Console, add a Domain property for your root domain, copy the TXT record it gives you into your DNS provider, click Verify, then submit your sitemap URL under Sitemaps. After that, check the Page indexing and Performance reports once a month.',
    takeaways: [
      'A Domain property covers every subdomain and both http and https, so it is the right choice for most small businesses.',
      'Domain properties can only be verified with a DNS record, and Google says the record must stay in place after verification.',
      'Manually added DNS records can take up to two or three days to be served, so a failed first attempt is normal.',
      'Submitting a sitemap helps Google find your pages, but it does not guarantee they get indexed.',
      'A 15 minute monthly check of Page indexing and Performance catches most problems before they cost you leads.',
    ],
    faqs: [
      { q: 'Is Google Search Console free?', a: 'Yes, Google Search Console is free, and you only need a Google account and access to your domain settings or website to verify ownership.' },
      { q: 'How long does Search Console take to show data?', a: 'Verification can work within minutes once the DNS record is live, but useful Performance data usually takes a few days to appear after a new property is added.' },
      { q: 'Do I need a new Search Console property if I redesign my site?', a: 'No, a Domain property stays valid through a redesign as long as the domain and the DNS verification record stay the same.' },
      { q: 'Can my web developer have access without owning the property?', a: 'Yes, add them under Settings, Users and permissions as a full or restricted user, and keep yourself as the verified owner.' },
      { q: 'Can Thomas Osayi set up Search Console for me?', a: 'Yes, Search Console setup and sitemap submission fit the local SEO work in the Business Site package from $450, which takes about 14 days.' },
    ],
    sources: [
      { title: 'Add a website property to Search Console', publisher: 'Google Search Console Help', url: 'https://support.google.com/webmasters/answer/34592?hl=en' },
      { title: 'Verify your site ownership', publisher: 'Google Search Console Help', url: 'https://support.google.com/webmasters/answer/9008080?hl=en' },
      { title: 'Performance report (Search results): Overview and basic setup', publisher: 'Google Search Console Help', url: 'https://support.google.com/webmasters/answer/7576553' },
      { title: 'Managing DNS Records', publisher: 'Vercel', url: 'https://vercel.com/docs/domains/managing-dns-records' },
      { title: 'Connecting your site to Google in the Wix SEO Setup Checklist', publisher: 'Wix Help Center', url: 'https://support.wix.com/en/article/connecting-your-site-to-google-in-the-wix-seo-wiz' },
    ],
    body: `Google Search Console is the only place where Google tells you, in its own words, which of your pages it has indexed, which ones it skipped and why, and what people searched before they clicked through to you. It is free, it takes about 20 minutes to set up, and most small business owners I talk to either never set it up or set it up years ago with an account nobody can log into anymore.
This is the setup walkthrough. If your site is already live and simply not appearing on Google, read "Why is my website not showing up on Google? How to diagnose it step by step" after this one. That post is about diagnosis. This one is about getting the tool in place so you have something to diagnose with.
## What is Google Search Console, and do I need it?
Search Console is Google's free dashboard for site owners, and yes, any business that wants customers to find it through Google should have it.
It does three jobs that nothing else does reliably:
- It shows which pages Google has indexed and gives a specific reason for every page it did not index.
- It shows the actual search queries that produced impressions and clicks, with average position.
- It sends you email alerts when something breaks, such as a spike in pages Google cannot reach or a security issue.
Google Analytics tells you what visitors did once they arrived. Search Console tells you what happened before they arrived, inside Google. You want both, but if you only set up one this week, make it Search Console, because indexing problems are invisible everywhere else.
Who should own it matters. Set it up under a Google account the business controls, ideally the same one that owns your Google Business Profile, then add your developer or marketer as a user. If a freelancer sets it up under their personal Gmail, you inherit the same ownership problem I describe in "Who owns my website? The accounts and paperwork to check today".
## Should I add a domain property or a URL-prefix property?
Choose a Domain property unless you have a specific reason not to, because it covers your whole domain in one place.
When you click Add property, Search Console offers two types:
- Domain property: you type example.com with no https and no www. Google's help page says it covers all subdomains and all protocols, so www, non-www, http and https are all included automatically.
- URL-prefix property: you type the full address, such as https://www.example.com/. It only covers URLs that start with that exact prefix, so http and https, or www and non-www, each need a separate property.
The catch is verification. Google states that a Domain property can only be verified with a DNS record, while URL-prefix properties accept several methods, including an HTML file upload, an HTML meta tag, a Google Analytics tag or a Google Tag Manager container.
So the decision is really about access. If you (or your developer) can edit the domain's DNS, pick Domain. If the domain is locked away at an old agency and you cannot reach the DNS this week, add a URL-prefix property for the exact address your site uses with the HTML tag method, and switch to a Domain property once you recover the DNS login. Both can exist at the same time.
## How do I verify my site with a DNS TXT record?
Copy the TXT record Search Console shows you, add it at whichever company runs your DNS, wait, then click Verify.
The steps that apply everywhere:
- In Search Console, choose Domain, type your root domain and click Continue. It shows a value starting with google-site-verification=.
- Find out who runs your DNS. This is not always where you bought the domain. If you are unsure, look at the nameservers in your registrar account: if they point to Cloudflare, Vercel or a host, the records live there.
- Add a record with type TXT, host or name set to @ (or left blank, depending on the provider), and the full google-site-verification string as the value.
- Click Verify. Google's help page says manually added records can take up to two or three days to be served, so if it fails, wait a day and try again.
- Leave the record in place. Google says that to stay verified you must not remove the DNS record, even after verification succeeds.
### GoDaddy, Namecheap, Cloudflare and similar registrars
At most registrars the screen is called DNS, DNS management or Advanced DNS. Search Console can also detect some providers and offer a sign-in flow that adds the record for you, which saves copying. If you already have a TXT record at @ (for example an SPF record for email), add a new TXT record next to it rather than editing the existing one.
### Vercel
Vercel's docs say DNS records are managed under Domains, then the domain, then the DNS Records tab, but only when the domain uses Vercel's nameservers. If your domain uses Vercel for hosting but another company's nameservers, add the TXT record at that other company instead.
### Squarespace and Wix
Both platforms offer a built-in connection. Wix's help center says its SEO Setup Checklist connects your site to Google, but it requires a Premium plan and a connected domain. Squarespace has a Google Search Console option in its connected accounts settings. These shortcuts are fine, but I still prefer adding a Domain property with a TXT record, because it survives a future move off the platform.
> If verification keeps failing, check for a typo by looking up the TXT records for your domain in any free online DNS lookup tool. If the google-site-verification value does not show up there, Google cannot see it either.
## How do I submit a sitemap?
Open Sitemaps in the left menu, paste the sitemap URL, and click Submit.
Most platforms generate a sitemap for you:
- WordPress (with Yoast or Rank Math, or the built-in one): usually /sitemap_index.xml or /wp-sitemap.xml.
- Wix and Squarespace: /sitemap.xml.
- Next.js sites: a sitemap.ts file in the app folder produces /sitemap.xml, which is how I set up the sites I build.
Open the URL in your browser first. If you see a list of your page addresses, submit it. If you get a 404, fix that before submitting.
After a few hours or days, the status should say Success with a count of discovered pages. Compare that count to the number of real pages on your site. If your sitemap lists 400 URLs and your business has 12 pages, something is generating junk (tag archives, test pages, old products) and you are asking Google to crawl it. A sitemap is a hint, not an order: it helps Google find pages, but it does not guarantee they get indexed.
## How do I read the Page indexing report?
The Page indexing report shows how many of your pages are indexed and lists the reason for every page that is not, and most of those reasons are harmless.
Open Indexing, then Pages. The top chart splits your URLs into Indexed and Not indexed. Below it, a table groups the not-indexed URLs by reason. The ones you will see on almost every small site:
- Page with redirect: old addresses that redirect to new ones. Normal after a redesign.
- Alternate page with proper canonical tag: duplicate versions pointing to the main one. Normal.
- Excluded by noindex tag: fine for thank-you pages, a problem if your services page is in this list.
- Crawled, currently not indexed: Google saw the page and chose not to index it yet. Common for thin or near-duplicate pages.
- Discovered, currently not indexed: Google knows the URL but has not crawled it yet. Normal on a brand new site.
- Not found (404): broken links or deleted pages. Fix internal links that point to them.
The question to ask is not "why are any pages excluded" but "are my important pages indexed". Use the URL inspection bar at the top to check your homepage, your main service pages and your contact page one by one. Each should say URL is on Google.
## How do I read the Performance report?
The Performance report shows clicks, impressions, average click-through rate and average position for the searches where your site appeared.
Google's help page says the default view shows the past three months. The four numbers at the top mean:
- Impressions: how many times a link to your site appeared in results someone saw.
- Clicks: how many times someone clicked through.
- CTR: clicks divided by impressions.
- Average position: in the chart, the average position of your topmost result. Lower is better.
Below the chart are tabs for Queries, Pages, Countries, Devices and more. For a local business the Queries tab is the gold. Look for searches that have impressions but a low CTR, then rewrite the title and meta description of the page that ranks for them so it matches what people actually typed.
Here is an illustration with a made-up business. A bakery in Pasadena sees "custom birthday cakes pasadena" with 900 impressions, 9 clicks and an average position of 8. The page ranking is the homepage, whose title is just the bakery name. A dedicated custom cakes page with that phrase in the title, a few photos and an order form would be my first move, and Search Console would show within a few weeks whether it took over that query.
Industry and service landing pages are usually the pages worth watching most closely in this report, because each one targets a specific search.
![The healthcare printing landing page I built for Artistic Printing, a commercial printer in Los Angeles](/shots/artistic-healthcare-printing-los-angeles.jpg)
## What should I check in Search Console every month?
Set a 15 minute calendar reminder once a month and check the same five things in the same order.
- Performance: compare the last 28 days with the previous period. A sudden drop in clicks across the whole site points to a technical problem. A drop on one page points to that page.
- Page indexing: has the Not indexed count jumped? Open the reason that grew.
- URL inspection on your top three money pages: still on Google?
- Sitemaps: still Success, with a sensible page count.
- Security and Manual actions: both should say no issues detected.
Also read the Search Console emails instead of filtering them away. They are the early warning for problems like a staging site being indexed or a plugin adding noindex to every page.
Once a year, open Settings, then Users and permissions, and remove anyone who no longer works with you. Ex-agencies and old freelancers often still have full access years later.
## What are the most common setup mistakes?
Most problems I see come from setting Search Console up once, wrongly, and never looking again.
- Verifying under a freelancer's or ex-employee's personal Google account, so nobody at the business can log in.
- Adding only an http URL-prefix property years ago and never adding the https version, so the data is nearly empty.
- Deleting the TXT record during a DNS cleanup or a host move, which quietly removes verification after a grace period.
- Submitting a sitemap that lists staging URLs, redirected URLs or pages marked noindex.
- Panicking about the Not indexed count instead of checking whether the important pages are indexed.
- Never connecting it to Google Analytics, so you cannot see search queries next to on-site behavior.
If you are moving platforms, set up Search Console on the current site before the move so you have a baseline to compare against afterward. "How to move from Wix or Squarespace without losing your Google rankings" covers what to watch during the switch.
## The bottom line
Add a Domain property, verify it with a TXT record at whoever runs your DNS, leave that record in place forever, and submit your sitemap. Make sure the business owns the Google account and the developer is only a user. Then spend 15 minutes a month on Performance, Page indexing and a few URL inspections. That small routine is how you notice a problem in week one instead of month six, when the phone has already gone quiet.`,
  },
  {
    slug: 'web-design-contract-what-to-include',
    title: 'Web design contract: what a small business should see before signing',
    description: 'What a web design contract should include: scope, revisions, timeline, payment schedule, content duties, ownership of code, domain and accounts, hosting and exit terms.',
    date: d,
    keywords: ['web design contract', 'website contract checklist', 'web design contract ownership clause', 'website development agreement small business', 'web design payment schedule'],
    service: 'nextjs-website-development',
    shortAnswer: 'A web design contract should spell out the exact pages and features in scope, the number of revision rounds, the timeline and what pauses it, the payment schedule, who supplies content, who owns the code, design, domain and accounts after final payment, what hosting and maintenance cost, and how either side can end the project.',
    takeaways: [
      'The scope section should list pages and features by name, plus a short list of what is not included.',
      'Ownership of the domain, hosting and admin accounts should sit with the business from day one, not transfer later.',
      'Under US copyright law, a contractor is normally the author of what they create, so the contract needs a clear written transfer or license.',
      'Payment should be tied to milestones you can see, such as a design approval or a live site, not to calendar dates alone.',
      'A termination clause should say what you receive and what you owe if the project stops halfway.',
    ],
    faqs: [
      { q: 'Do I need a contract for a small website project?', a: 'Yes, even a one-page site benefits from a short written agreement covering scope, price, timeline and ownership, because those are the four things that cause most disputes.' },
      { q: 'Who owns the website code if the contract says nothing?', a: 'Under US copyright law the person who creates a work is normally its author, so without a written transfer the freelancer may keep the copyright and you may only have an implied license to use it.' },
      { q: 'How many revision rounds are normal?', a: 'Two rounds per major deliverable is a common starting point, with extra rounds billed at a stated rate so nobody argues about it later.' },
      { q: 'Should my domain be in my name or my web designer\'s name?', a: 'Your domain should be registered in your business name, on an account you control, with the designer added as a user if they need access.' },
      { q: 'What does a project with Thomas Osayi look like on paper?', a: 'Each package has a starting price and timeline, for example the Business Site from $450 over about 14 days for up to 5 pages with a booking or quote form and local SEO.' },
    ],
    sources: [
      { title: 'Circular 30: Works Made for Hire', publisher: 'U.S. Copyright Office', url: 'https://www.copyright.gov/circs/circ30.pdf' },
      { title: 'AIGA Standard Form of Agreement for Design Services', publisher: 'AIGA', url: 'https://aiga.org/resources/aiga-standard-form-of-agreement-for-design-services' },
      { title: 'Cybersecurity for Small Business (Vendor Security)', publisher: 'Federal Trade Commission', url: 'https://www.ftc.gov/business-guidance/small-businesses/cybersecurity' },
    ],
    body: `Most website disputes I hear about do not start with bad work. They start with two people who remembered the same phone call differently. One thought "a few pages" meant five, the other thought it meant three. One assumed the domain would be handed over at the end, the other assumed it was part of a monthly plan. A web design contract is just the place where those assumptions get written down before money changes hands.
This post walks through what a small business should expect to see in a website contract, clause by clause, and what to ask about when something is missing. It is general information from a developer's point of view, not legal advice. For anything high stakes, have a lawyer licensed in your state read the agreement.
## Why does a small website project need a written contract?
Because the cheapest time to settle a disagreement is before it exists, and a two-page agreement does that for almost any site.
A contract does not need to be long or formal. For a one-page site it can be a single document that both people sign or accept by email. What matters is that it answers the questions that cause trouble later:
- What exactly is being built, and what is not?
- How many rounds of changes are included?
- When will it be done, and what can delay it?
- How much, and when is each payment due?
- Who provides the words and photos?
- Who owns the code, the design, the domain and the accounts at the end?
- What happens after launch, and what does it cost?
- How can either side walk away, and what happens to the work if they do?
If a proposal you received answers all eight, it is effectively a contract already. If it answers two, ask for the rest in writing. A good freelancer will not be offended. AIGA, the professional association for designers, publishes a standard form of agreement for design services for exactly this reason: clear terms protect both sides.
## What should the scope section say?
The scope should name every page and feature you are paying for, and list the things that are not included.
Vague scope is the most common source of conflict. "A modern website with booking" can mean a link to a third-party scheduler or a fully custom booking system with deposits and reminders. Those are very different projects.
A useful scope section reads more like a list than a paragraph:
- Pages: Home, Services, About, Gallery, Contact.
- Features: contact form that emails the owner, booking request form, Google Maps embed, basic on-page SEO and a sitemap.
- Integrations: Google Analytics and Search Console setup.
- Not included: copywriting, professional photography, online payments, a blog, translations.
The "not included" list is the part most contracts skip and the part that prevents the most arguments. It also makes change requests easy to price: anything outside the list is a new item with its own quote.
## How many revision rounds should a web design contract include?
Two rounds of revisions per major stage is a common, workable default, with extra rounds priced in the contract.
Define what a round means. I treat a round as one consolidated list of feedback, sent in one message, that I then apply in one pass. Twenty separate texts over a week are not one round, and the contract should say so politely.
Also define the stages. A typical small site has a design or first-draft stage and a near-final build stage. Changes that are cheap in the first stage (moving sections, swapping colors) get expensive later (restructuring navigation after content is in). A contract that says "two rounds at design, one round at build, further changes at a stated hourly or per-change rate" keeps everyone honest.
What should not be limited: fixing actual bugs. If a form does not send or a page breaks on mobile, that is a defect, not a revision, and the contract should say defects found during the review period are fixed at no charge.
## What should the timeline and payment schedule look like?
The timeline should list milestones with target dates and say what pauses the clock, and payments should be tied to those milestones.
Timelines slip on the client side as often as the developer side, usually because content or feedback arrives late. A fair clause says the schedule assumes feedback within a set number of business days and that delays in content or approvals move the launch date by the same amount.
For payments, a common structure on small projects is a deposit to start, a payment at design approval or a midpoint, and the balance at launch. Whatever the split, the trigger should be something you can see, not a date on a calendar.
To give a sense of scale, my own packages show how timeline and price usually relate on small projects: a Starter Site from $150 takes about 7 days for a one-page site, a Business Site from $450 takes about 14 days for up to 5 pages with a booking or quote form and local SEO, and a Full Custom Build from $1,200 takes about 21 days for multi-page sites with custom features or admin tools. A contract for any of these should still list the actual pages and features, not just the package name.
> If a contract asks for 100 percent upfront on a project longer than a couple of weeks, ask whether a milestone split is possible. Most freelancers will agree, and it protects you if the project stalls.
## Who is responsible for content, photos and copy?
The contract should say who writes the text, who supplies photos and logos, and by when, because missing content is the number one reason small sites launch late.
Spell out the deliverables and the format: final text in a shared document, logo files in SVG or high-resolution PNG, photos you own or have licensed. If the developer is expected to write copy or source stock images, that should be a line item with a price, and the contract should state who holds the license to any stock images bought for the site.
There is also a responsibility question. The contract usually says the client confirms they have the rights to whatever they provide. That matters: if you hand over a photo you found online and it turns out to be someone else's work, the claim usually lands on the site owner, not the developer.
For regulated businesses (medical, legal, financial), add who checks claims and disclaimers. A developer can build the page; the business is responsible for what it says.
## Who owns the code, design, domain and accounts?
The business should own the domain and every account from day one, and the contract should transfer or license the code and design to the business on final payment.
This is where small businesses get hurt most. The U.S. Copyright Office explains that the person who creates a work is ordinarily its author, and that a commissioned work only counts as a work made for hire if it falls into specific categories and both sides sign a written agreement saying so. Websites do not obviously fit those categories, so a contract that just says "work for hire" may not do what you think. Clearer wording is an assignment of copyright in the custom work on final payment, or a broad, permanent license if the developer reuses their own components across clients.
Accounts are even simpler and more important:
- Domain: registered in the business name, on the business's registrar account.
- Hosting, Google Analytics, Search Console, Google Business Profile, email: owned by the business, with the developer added as a user.
- Code repository: either in the business's account or transferred at the end.
"Who owns my website? The accounts and paperwork to check today" goes into this in detail, including how to check what you own right now.
## What about hosting, maintenance and support after launch?
The contract should say where the site is hosted, who pays for it, what support is included after launch, and what ongoing work costs.
Separate three things that often get bundled into one vague monthly fee:
- Hosting and third-party costs: the host, domain renewal, email, any paid plugins or services. Ideally billed directly to your card.
- Warranty period: a window after launch (often 30 days) where bugs in the delivered work are fixed free.
- Maintenance: updates, small content changes, backups and monitoring, at a stated monthly fee or hourly rate, and cancellable.
If a monthly plan includes the domain and hosting on the developer's account, ask what happens if you cancel. The answer should be "we transfer everything to you", in writing. The FTC's small business guidance on vendor security is worth a read here too: it recommends putting security expectations in vendor contracts and limiting vendor access to what they need.
## How should termination and disputes work?
Either side should be able to end the project with written notice, and the contract should say exactly what you pay and what you receive if that happens.
A fair termination clause usually says: the client pays for work completed up to the termination date, deposits cover work already done, and the developer hands over all completed files and access. Without it, a project that stalls at 60 percent can leave you with nothing usable and no clear way out.
Add a short dispute section too: how notice is given (email is fine), a commitment to try to resolve things directly first, and which state's law applies. Many small contracts also cap liability at the amount paid, which is normal.
## What red flags should I look for before signing?
Watch for anything that leaves you without control of your own domain, accounts or files.
- The domain registered in the designer's or agency's name.
- No mention of ownership at all, or ownership only "while the plan is active".
- Scope described in one sentence with no page or feature list.
- Unlimited revisions (sounds generous, usually means nobody defined anything).
- Full payment upfront for a long project with no milestones.
- No termination clause, or one that keeps all files if you leave.
None of these mean the person is acting in bad faith. They usually mean nobody wrote it down. Ask for the change before you sign.
## The bottom line
A good web design contract is short and specific: named pages and features, a defined number of revision rounds, milestone payments, clear content duties, business ownership of the domain and accounts from day one, a written transfer of the code and design on final payment, separate pricing for hosting and maintenance, and a clean way out. Read it with the eight questions above in hand, ask for anything missing, and have a lawyer review it when the stakes justify it. This is general information, not legal advice.`,
  },
  {
    slug: 'wordpress-vs-wix',
    title: 'WordPress vs Wix: costs, control and which one fits your business',
    description: 'WordPress vs Wix compared for small businesses: self-hosted WordPress, WordPress.com, Wix and a custom Next.js site, with current plan prices, pros, cons and picks.',
    date: d,
    keywords: ['WordPress vs Wix', 'Wix or WordPress for small business', 'WordPress.com vs Wix pricing', 'is WordPress better than Wix', 'switch from Wix to WordPress'],
    service: 'nextjs-website-development',
    shortAnswer: 'Wix is easier and faster for an owner who wants to build and edit the site alone, while WordPress gives more control, more plugins and a site you can move anywhere. Pick Wix for a simple brochure site you run yourself, self-hosted WordPress for content-heavy sites with ongoing help, and a custom build when you need features neither handles well.',
    takeaways: [
      'At the time of writing, Wix Premium plans run from $17.77 to $159.77 a month on yearly billing in the US.',
      'At the time of writing, WordPress.com paid plans start at $4 a month billed yearly, and every paid plan allows plugins.',
      'Self-hosted WordPress is the most flexible option but makes you responsible for updates, backups and security.',
      'Wix sites cannot be exported as a working site, so moving later means rebuilding the design elsewhere.',
      'The right choice depends more on who will edit the site and how often than on features.',
    ],
    faqs: [
      { q: 'Is WordPress cheaper than Wix?', a: 'Often yes on paper, since WordPress.com paid plans start lower than Wix Premium plans at the time of writing, but self-hosted WordPress adds hosting, premium plugins and maintenance time.' },
      { q: 'Is Wix or WordPress easier for a beginner?', a: 'Wix is easier for most beginners because the editor, hosting and updates are all in one place, while WordPress has a steeper learning curve and more settings.' },
      { q: 'Can I move my Wix site to WordPress?', a: 'You can move your content and domain, but not the Wix design or apps, so the move is effectively a rebuild with redirects from the old URLs.' },
      { q: 'What is the difference between WordPress.com and WordPress.org?', a: 'WordPress.org is the free software you install on your own hosting, while WordPress.com is a hosted service run by Automattic with monthly or yearly plans.' },
      { q: 'When would Thomas Osayi suggest a custom site instead?', a: 'When a business needs booking, ordering or quote tools that plugins handle poorly, and a Business Site from $450 or a Full Custom Build from $1,200 covers that.' },
    ],
    sources: [
      { title: 'Wix Premium Plans', publisher: 'Wix', url: 'https://wix.com/plans' },
      { title: 'WordPress.com Pricing', publisher: 'WordPress.com', url: 'https://wordpress.com/pricing/' },
      { title: 'Plugins and Themes Auto-Updates', publisher: 'WordPress.org Documentation', url: 'https://wordpress.org/documentation/article/plugins-themes-auto-updates/' },
    ],
    body: `WordPress vs Wix is usually framed as a feature comparison, but for a small business the real question is who is going to run the site after launch. A café owner who wants to change the weekend menu from a phone needs something different from a law firm that publishes two articles a week with an assistant. Both platforms can make a good-looking site. They differ in what happens in month 14.
I build custom sites in Next.js, so I am not neutral, but I also tell people when Wix or WordPress is the better answer, and often it is. Below are four options, priced from the vendors' own pages at the time of writing, with who each one suits.
## What is the real difference between WordPress and Wix?
Wix is a closed, all-in-one website builder, and WordPress is open-source software that you can run almost anywhere.
With Wix, the editor, hosting, security updates and most features live inside one company's platform. You pay a subscription, you design by dragging elements, and Wix handles the technical side. The trade-off is that the site only runs on Wix.
WordPress is software. WordPress.org is the free version you install on hosting you choose, and WordPress.com is a hosted service built on the same software. Because the code is open, you can pick any theme, add tens of thousands of plugins, hire from a large pool of developers and move the whole site to a different host.
That one difference drives most of the others:
- Control: WordPress gives you more, Wix gives you less but asks less of you.
- Maintenance: Wix does it for you, self-hosted WordPress makes it your job.
- Portability: a WordPress site can move hosts; a Wix site cannot leave Wix as a working site.
If you are also weighing Squarespace, "WordPress vs Squarespace for a small business: costs, trade-offs and who should pick which" covers that pairing, and I will not repeat it here.
## The options compared
Here are the four realistic routes, each with who it suits, cost, pros and cons.
### WordPress.org (self-hosted)
Best for: content-heavy sites, businesses with a developer or agency on call, and anyone who needs a specific plugin, such as a membership or directory.
Cost range: the software is free. You pay for hosting, a domain, any premium theme or plugins, and someone's time for updates. Hosting prices vary widely between hosts, so compare the renewal price, not the first-year price.
Pros:
- Full control over code, data and hosting.
- Huge plugin and theme library, and a large pool of developers.
- You can move it to any host.
Cons:
- You are responsible for updates, backups and security. WordPress has supported per-plugin automatic updates since version 5.5, which helps, but somebody still has to watch for breakage.
- Plugin sprawl slows sites down and widens the attack surface.
- Quality depends heavily on who built it.
### WordPress.com
Best for: owners who want WordPress without managing a server, such as bloggers, consultants and small service businesses.
Cost range: at the time of writing, WordPress.com lists Personal at $4 a month, Premium at $8, Business at $25 and Commerce at $45 when billed yearly, with higher prices on monthly billing ($9, $18, $40 and $70). The pricing page says plugin installation is available on every paid plan, and annual plans include a free domain for the first year.
Pros:
- Hosting, security and core updates handled for you.
- Same editor and much of the same plugin ecosystem as self-hosted WordPress.
- Low entry price for a basic site.
Cons:
- Less server-level control than self-hosting.
- Features like staging and real-time backups sit on the Business plan and above.
- You still manage plugins and themes yourself.
### Wix
Best for: owners who want to build and edit the site alone, quickly, with no developer.
Cost range: at the time of writing, Wix's US plans page lists Light at $17.77 a month, Core at $29.77, Business at $39.77 and Business Elite at $159.77, all on yearly billing, with a free domain for one year. Wix notes that prices vary by location.
Pros:
- The easiest editor of the four for non-technical owners.
- Hosting, security and updates included.
- Built-in booking, store and email marketing apps.
Cons:
- The site cannot be exported to run elsewhere.
- Heavier pages and less control over performance details.
- Monthly cost climbs as you add apps and features.
### A custom Next.js site
Best for: businesses that need something the platforms do poorly, such as a custom booking flow, ordering, a quote tool or an admin dashboard, and want a fast site they own outright.
Cost range: my packages run from $150 for a one-page Starter Site to $450 for a Business Site with up to 5 pages, a booking or quote form and local SEO, and from $1,200 for a Full Custom Build with custom features or admin tools. Hosting on a platform like Vercel can be free or low cost for a small site.
Pros:
- Fast, lean pages and full control over SEO details.
- Custom features built for your exact workflow.
- You own the code and can move it anywhere.
Cons:
- Changes need a developer unless a CMS or admin panel is built in.
- Higher upfront cost than a template on a builder.
A custom booking flow is a good example of where this route makes sense.
![A booking flow I built for Astiglow, a waxing studio, step one: choose a service with prices](/shots/astiglow-book.jpg)
## How do the costs compare over three years?
On subscription alone, WordPress.com is the cheapest and Wix sits in the middle, but the honest comparison includes the help you will pay for.
Using the yearly prices above, a Wix Light plan is about $213 a year and Wix Core about $357. A WordPress.com Personal plan is $48 a year and Business is $300. Over three years that is roughly $640 to $1,070 for the two Wix tiers and $144 to $900 for the two WordPress.com tiers, before domains after the free first year, premium apps or plugins.
Then add people. If you build a Wix site yourself, the cost is your time. If you hire someone to build either one, add that fee. Self-hosted WordPress adds hosting plus either your time or a maintenance retainer for updates. A custom site front-loads the cost into the build, and hosting is often minimal after that.
The website cost calculator on my site lets you plug in your own pages and features if you want a number for your situation.
## Which is easier to run day to day?
Wix is easier for most owners, WordPress.com is close behind, and self-hosted WordPress is the most work.
On Wix, editing a page means clicking on the thing you want to change. Updates and security happen in the background. The risk is accidental layout damage, because the editor lets you drag anything anywhere, including on the mobile view.
On WordPress, the block editor is good once you know it, but the admin area is busier: plugins, settings, update notices. Self-hosted sites also need someone to apply updates, test that nothing broke, and keep backups.
On a custom site, you either edit through a CMS or admin panel that was built in, or you ask the developer. For businesses that change content monthly rather than daily, that trade is usually fine.
## Which is better for SEO?
Both can rank well for a small local business, and the content and structure you put on the site matter far more than the platform.
WordPress gives more control through plugins like Yoast or Rank Math and direct access to templates. Wix covers the basics (titles, descriptions, redirects, sitemaps) and is fine for most local sites. I wrote a full answer in "Is Wix good for SEO? An honest answer for small business owners", and "Next.js vs WordPress for a small business website in 2026" covers the speed side.
Whichever you pick, set up Google Search Console on day one so you can see what Google indexes.
## Can I switch later?
Yes, but switching away from Wix is a rebuild, while switching between WordPress hosts is a move.
A WordPress site can be exported and imported to a new host with its content, theme and plugins intact. A Wix site cannot be exported as a working site; you take the text, images and domain, then rebuild the design elsewhere and set up redirects from every old URL. "How to move from Wix or Squarespace without losing your Google rankings" walks through that process step by step.
If you expect to outgrow a builder within a couple of years, factor the rebuild into the decision now.
## Which should you choose?
Choose based on who will run the site and what it needs to do, not on which platform has more features.
- You want to build and edit it yourself, it is a simple brochure or booking site, and you value ease over control: Wix.
- You publish often, want WordPress plugins, and do not want to manage a server: WordPress.com.
- You have ongoing developer help, need specific plugins, or have a large content site: self-hosted WordPress.
- You need a custom booking, ordering or quote flow, care about speed, and want to own the code outright: a custom Next.js build.
- You are not sure: start with the simplest option that does today's job, and keep your domain on an account you control so moving later is easy.
If Webflow is also on your list, "Next.js vs Webflow vs Wix: which is right for your business site?" adds that option.
## The bottom line
Wix is the easier tool, WordPress is the more flexible one, and the gap between them matters less than whether the person who will maintain the site is comfortable with it. At the time of writing, Wix Premium starts at $17.77 a month and WordPress.com paid plans start at $4 a month on yearly billing, but the real cost includes your time or someone else's. Pick the platform that matches who runs the site, and go custom only when the business needs something neither handles well.`,
  },
  {
    slug: 'small-business-website-security-checklist',
    title: 'Small business website security: a practical checklist for owners',
    description: 'A small business website security checklist: HTTPS and HSTS, 2FA on registrar, host and CMS, WordPress updates, form spam, backups, domain lock, headers and access.',
    date: d,
    keywords: ['small business website security', 'website security checklist', 'secure small business website', 'website security headers', 'two-factor authentication website accounts'],
    service: 'nextjs-website-development',
    shortAnswer: 'Small business website security comes down to a short list: HTTPS everywhere with HSTS, two-factor authentication on the registrar, host and CMS, prompt updates, server-side checks on every form, offline-capable backups you have tested, a locked and auto-renewing domain, sensible security headers, and removing access when a freelancer or employee leaves.',
    takeaways: [
      'Most small business site compromises start with a weak or reused password on an account, not a clever attack on the site itself.',
      'CISA recommends turning on multifactor authentication for every account or app that offers it, starting with the registrar, host and email.',
      'The FTC advises keeping backups disconnected from your network so ransomware cannot reach them.',
      'A domain transfer lock, auto-renew and a current contact email prevent the two most painful domain problems: theft and expiry.',
      'When a freelancer leaves, remove their access to every account the same week and rotate shared passwords.',
    ],
    faqs: [
      { q: 'Is a small business website really a target?', a: 'Yes, most attacks are automated and scan every site for known weaknesses, so size does not protect you.' },
      { q: 'Does an SSL certificate make my website secure?', a: 'No, HTTPS encrypts traffic between visitors and your site, but it does not protect weak passwords, outdated plugins or vulnerable forms.' },
      { q: 'How often should I back up my website?', a: 'Back up at least daily for sites that take orders or bookings and weekly for brochure sites, and test a restore at least once a year.' },
      { q: 'Are Wix and Squarespace sites more secure than WordPress?', a: 'Hosted builders handle server and software updates for you, which removes a large risk, but your account passwords and two-factor settings are still your responsibility.' },
      { q: 'What should I do first if my website was hacked?', a: 'Change the passwords and turn on two-factor authentication for your email, registrar and host, then restore a clean backup and update everything before bringing the site back.' },
    ],
    sources: [
      { title: 'Cybersecurity for Small Business', publisher: 'Federal Trade Commission', url: 'https://www.ftc.gov/business-guidance/small-businesses/cybersecurity' },
      { title: 'Turn On Multifactor Authentication', publisher: 'CISA (Secure Our World)', url: 'https://www.cisa.gov/secure-our-world/turn-mfa' },
      { title: 'HTTP Headers Cheat Sheet', publisher: 'OWASP Cheat Sheet Series', url: 'https://cheatsheetseries.owasp.org/cheatsheets/HTTP_Headers_Cheat_Sheet.html' },
      { title: 'How to Protect Your Domain Name Against Domain Hijacking or Unauthorized Transfers', publisher: 'ICANN', url: 'https://www.icann.org/en/blogs/details/do-you-have-a-domain-name-heres-what-you-need-to-know-26-3-2018-en' },
      { title: 'Plugins and Themes Auto-Updates', publisher: 'WordPress.org Documentation', url: 'https://wordpress.org/documentation/article/plugins-themes-auto-updates/' },
    ],
    body: `When a small business website gets hacked, it is rarely a movie-style attack. It is usually a reused password on the hosting account, a plugin nobody updated for two years, a contact form that lets anyone send anything, or a freelancer from three years ago who still has admin access. The fixes are mostly boring, which is good news: boring fixes are cheap.
This is the checklist I work through when I take over a small business site or hand one off. It is ordered roughly by impact. You do not need to do all of it this afternoon, but the first three sections cover most of the real risk.
## Why would anyone attack a small business website?
Because attacks are automated, and bots scan every site they can find for known weaknesses regardless of who owns it.
Nobody is sitting in a room choosing your bakery. Scripts try leaked passwords against login pages, probe for outdated plugins with published vulnerabilities, and fill every form they find with spam or malicious input. A compromised small site is useful to an attacker for sending spam, hosting phishing pages, redirecting visitors to scams, or stealing customer details from a booking or order form.
The cost to you is real even if no money is stolen directly: Google can flag the site as dangerous, your email can land in spam because your domain was used for phishing, and customers lose trust. The FTC's small business cybersecurity guidance makes the same point and offers free fact sheets that are worth ten minutes of your time.
The good news is that defending against automated attacks does not require expertise. It requires closing the doors that automated tools check first.
## Is HTTPS enough, and what is HSTS?
HTTPS is required but not sufficient, and HSTS is a header that tells browsers to only ever use HTTPS for your site.
HTTPS encrypts traffic between a visitor and your site, so form submissions and logins cannot be read in transit. Every modern host (Vercel, Netlify, Wix, Squarespace, WordPress.com and most WordPress hosts) issues free certificates automatically. Check three things:
- Your site loads with the padlock on both example.com and www.example.com.
- The http:// version redirects to https://, not just loads alongside it.
- No mixed content warnings: images or scripts still loading over http.
HSTS (Strict-Transport-Security) goes one step further. Once a browser sees it, it refuses to load your site over plain http for the time you set. The OWASP HTTP Headers Cheat Sheet recommends a value of max-age=63072000; includeSubDomains; preload, and also warns that a long max-age combined with a broken certificate can lock users out. Start with a shorter max-age, confirm nothing breaks, then raise it. Only add preload once you are sure every subdomain supports HTTPS.
Remember what HTTPS does not do: it does nothing about weak passwords, outdated software or unsafe forms.
## How should I protect the registrar, host and CMS logins?
Use a unique password and turn on two-factor authentication for every account that controls your site, starting with the domain registrar and email.
CISA's Secure Our World guidance is blunt: turn on MFA for every account or app that offers it. The FTC also recommends MFA for web host accounts specifically. Here is the order I go in:
- Email account that receives password resets. If someone gets this, they can reset everything else.
- Domain registrar (GoDaddy, Namecheap, Cloudflare, Squarespace Domains and so on).
- DNS provider, if different from the registrar.
- Hosting or platform account (Vercel, Wix, Squarespace, your WordPress host).
- CMS admin (WordPress admin, Sanity, Contentful).
- Google accounts for Search Console, Analytics and Business Profile.
Use an authenticator app or hardware key rather than SMS where you can. Store passwords in a password manager, not a shared spreadsheet. Give each person their own login instead of sharing one admin account, so you can remove one person without changing everyone's access.
On WordPress, also rename or remove the default admin username if it exists, and limit login attempts with a security plugin or your host's firewall.
## How do I keep WordPress plugins and themes safe?
Update them promptly, delete what you do not use, and only install plugins that are actively maintained.
Outdated plugins are the most common way WordPress sites get compromised, because once a vulnerability is published, bots start scanning for it. WordPress has let administrators turn on automatic updates plugin by plugin since version 5.5, from the Automatic update column on the Plugins screen. I turn it on for small, well-maintained plugins and handle large ones (page builders, WooCommerce) manually after a backup, because major updates occasionally break layouts.
Other habits that matter:
- Delete deactivated plugins and unused themes. Inactive code can still be exploited if the files are on the server.
- Check when a plugin was last updated before installing it. If it has not been touched in a year or more, look for an alternative.
- Never install nulled (pirated) premium plugins. They are a common way malware gets in.
- Keep PHP on a version your host still supports.
Hosted builders like Wix and Squarespace handle this layer for you, and custom Next.js sites have far fewer moving parts, but they still have npm dependencies that need occasional updates.
## How do I stop form spam and injection through my forms?
Validate everything on the server, add a bot check, and never trust what comes in from a form.
Forms are where strangers send data into your system, so they are the most attacked part of most small sites. The basics:
- Server-side validation: check every field's length and format on the server, not just in the browser.
- A bot filter: a honeypot field, Cloudflare Turnstile or reCAPTCHA.
- Rate limiting: cap how many submissions one IP can send per minute.
- Escape output: if submissions are shown in an admin panel or emailed as HTML, escape them so injected script tags cannot run.
- Do not let the form choose who the email is sent to, or attackers will use it to send spam on your behalf.
- File uploads: restrict types and size, and store uploads away from executable folders.
"How to stop contact form spam: honeypots, Turnstile, rate limits and server checks" goes into each of these with examples. On booking or quote forms that collect more personal details, collect only what you actually need.
> If your contact form suddenly sends you hundreds of junk messages, do not just delete them. It means bots found the form, and the same form may be accepting other bad input.
## What backup setup actually works?
A backup you have restored at least once, stored somewhere an attacker on your site cannot reach.
The FTC advises keeping backups disconnected from your network so ransomware cannot encrypt them too. For a website, that translates to:
- Automatic backups by your host or a plugin, daily for sites that take orders or bookings, weekly for brochure sites.
- A second copy stored off the host: cloud storage on a separate account, or a downloaded copy.
- Both files and database. A WordPress backup without the database is just a theme.
- A test restore to a staging site at least once a year.
Hosted builders keep their own backups, but those protect against their failures, not your mistakes. For Wix or Squarespace, keep your own copies of text, images and form submissions. For custom sites, the code lives in a Git repository, so the thing to back up is the database or CMS content.
## How do I keep my domain from being stolen or expiring?
Turn on the registrar's transfer lock, enable auto-renew with a card that will not expire soon, and keep the contact email current.
Your domain is the single most valuable piece of your web presence: it carries your email and every link to your site. ICANN recommends asking your registrar for a transfer lock, using a strong unique password for the registrar account, turning on multistep authentication, and using a contact email that is not on the same domain, so you can still receive notices if the domain stops working.
My checklist:
- Transfer lock on.
- Auto-renew on, with a payment method that is current.
- Registrant contact is the business, not a former employee or agency.
- Contact email on a different domain (a Gmail address is fine for this).
- Note the expiry date in your calendar as a backup.
If you want to know exactly what happens when a renewal is missed, "What happens if my domain expires? Grace periods, redemption and how to get it back" walks through the timeline.
## Which security headers should my site send?
Send a small set of HTTP headers that tell browsers how to treat your pages, following the OWASP recommendations.
From the OWASP HTTP Headers Cheat Sheet, the ones worth setting on almost any small site:
- Strict-Transport-Security, as described above.
- X-Content-Type-Options: nosniff.
- X-Frame-Options: DENY, or the CSP frame-ancestors directive, so your pages cannot be loaded inside another site's frame.
- Referrer-Policy: strict-origin-when-cross-origin.
- Permissions-Policy that turns off features you do not use, such as camera, microphone and geolocation.
- Content-Security-Policy, which OWASP notes is complex to configure. Start in report-only mode.
OWASP also recommends not setting the old X-XSS-Protection header, or setting it to 0. On a Next.js site these go in next.config.js or middleware. On WordPress, a security plugin or the host can add them. On Wix and Squarespace your control is limited, which is one of the trade-offs of a hosted builder.
## What happens to access when a freelancer leaves?
Remove their access to every account the same week, rotate any shared passwords, and confirm you still own everything.
This is the item most small businesses skip. Over a few years a site collects logins: the original designer, a marketing agency, an SEO contractor, a former office manager. Each one is a door.
When someone leaves, go through the account list from the 2FA section above and remove them from each: registrar, DNS, host, CMS, Google Search Console, Analytics, Business Profile, any form or email service. If they set up any account under their own email, transfer it now while the relationship is good. Rotate API keys stored in your hosting environment if they had access to them.
The FTC's vendor security guidance recommends limiting vendors to the access they need, which also makes the exit easier. "Who owns my website? The accounts and paperwork to check today" has a fuller inventory if you are not sure what exists.
## The bottom line
Small business website security is mostly hygiene: HTTPS with HSTS, two-factor authentication on email, registrar, host and CMS, prompt updates, server-checked forms, tested backups stored off the site, a locked and auto-renewing domain, a handful of security headers, and an access cleanup whenever someone leaves. Work through the list once, put the monthly and yearly checks in your calendar, and you will have closed the doors that automated attacks try first.`,
  },
];
