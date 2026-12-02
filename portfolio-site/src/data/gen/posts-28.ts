// Generated articles, batch 28 (Dec 2 2026). Prices come only from the packages in seo.ts.
import type { Post } from '../seo';

const d = '2026-12-02';

export const postsGen28: Post[] = [
  {
    slug: 'google-sites-vs-custom-website',
    title: 'Google Sites vs a custom website: cost, domains, SEO limits and who should use which',
    description: 'Google Sites vs a custom website for a small business: real costs, custom domain rules, SEO and analytics limits, and an honest pick for each type of owner.',
    date: d,
    keywords: ['Google Sites vs custom website', 'is Google Sites good for business', 'Google Sites custom domain', 'Google Sites SEO limitations', 'Google Sites alternative'],
    service: 'nextjs-website-development',
    shortAnswer: 'Google Sites is a free, fast way to put a simple information page online, but it gives you little control over SEO, no real booking or ordering features and no code you can take with you. A custom website costs more up front and is the better choice once the site has to bring in leads, rank locally or run a booking, quote or ordering flow.',
    takeaways: [
      'Google Sites is free with a Google account, and the only required cost for a business is usually the domain.',
      'At the time of writing, Google Sites custom domains must include a subdomain such as www, and the domain can stop working if the site is deleted, transferred or moved to a shared drive.',
      'Google Sites gives limited control over meta descriptions and no access to robots.txt, which caps how far you can push SEO.',
      'A custom site makes sense once the website has a job to do, such as taking bookings, quotes or orders, or ranking for local searches.',
      'The cheapest path is often to start on Google Sites for an event or test, then move to a custom site before you invest in SEO.',
    ],
    faqs: [
      { q: 'Is Google Sites free for a business?', a: 'Building and hosting a site on Google Sites is free with a Google account, and you only pay for a custom domain or, if you want business email and admin controls, a Google Workspace plan.' },
      { q: 'Can Google Sites use my own domain?', a: 'Yes, through Settings and then Custom domains, but at the time of writing Google requires a subdomain such as www, may ask you to verify the domain in Search Console, and says changes can take up to 48 hours.' },
      { q: 'Is Google Sites good for SEO?', a: 'Google can index a public Google Site, but you get limited control over meta descriptions, no robots.txt access and no structured data editor, so it is hard to compete for local searches against well-built custom sites.' },
      { q: 'Can I add Google Analytics to Google Sites?', a: 'Yes, Google Sites has an Analytics field in its settings where you enter your Analytics property ID, and Google notes that data can take up to 24 hours to show up.' },
      { q: 'How much does Thomas Osayi charge to replace a Google Site?', a: 'A one-page Starter Site starts from $150 over about 7 days, and the Business Site package from $450 over about 14 days covers up to 5 pages with a booking or quote form and local SEO.' },
    ],
    sources: [
      { title: 'Use a custom domain for your site', publisher: 'Google Sites Help', url: 'https://support.google.com/sites/answer/9068867' },
      { title: 'Use Analytics with your site', publisher: 'Google Sites Help', url: 'https://support.google.com/sites/answer/97459?hl=en' },
      { title: 'Google Workspace Business editions pricing changes', publisher: 'Google Workspace Admin Help', url: 'https://support.google.com/a/answer/15400543' },
      { title: 'Top SEO tips for Google Sites', publisher: 'Steegle', url: 'https://www.steegle.com/google-workspace/insights/top-seo-tips-for-google-sites' },
      { title: 'Google Sites tutorial', publisher: 'Zapier', url: 'https://zapier.com/blog/google-sites-tutorial/' },
    ],
    body: `A lot of small business owners already have a Google account, so Google Sites looks like the obvious first website. It is free, the editor is drag and drop, and a clean one-page site can be live in an afternoon. The questions tend to come later: why the site does not show up for anything, why there is no way to take bookings, and whether moving means starting over.
This post compares Google Sites and a custom website honestly. I checked the Google Sites help pages on December 2, 2026, so the domain and analytics details below are accurate at the time of writing. Then I give a recommendation for each kind of reader, including the ones who should stay on Google Sites.
## Is Google Sites good enough for a business website?
Google Sites is good enough when the website only needs to exist, and not good enough when the website has to win customers.
Google Sites was built for internal pages, class sites, team wikis and simple public pages. It does those jobs well. You get a handful of themes, text and image blocks, embedded Google Docs, Sheets, Calendars, Maps and Forms, and hosting that never goes down for reasons you control.
What it does not give you is control. You cannot edit the HTML of the page, you cannot add your own scripts in the page head, and the layout system only goes so far. You can embed outside widgets with an embed code, but those run inside a frame, so they rarely feel like part of the site.
That is fine for a contractor who just needs a page with a phone number. It is not fine for a studio that needs online booking, a restaurant that wants pickup orders, or a business trying to rank in local search.
The honest test: if the site disappeared tomorrow, would you lose leads or just a business card? If the second, Google Sites is probably enough.
## What does Google Sites actually cost?
Google Sites itself is free with a Google account, so the real costs are a domain and, optionally, Google Workspace.
A personal Google account can build and publish a site at no charge. The default address looks like sites.google.com/view/your-site-name, and the site's files count toward your Google Drive storage, which is 15 GB on a free account.
If you want your own domain, you pay a registrar for it every year. If you want business email on that domain, admin controls and the ability to buy a domain through Google, you need Google Workspace. Google's pricing page for Business editions lists, at the time of writing, Business Starter at $7 per user per month on an annual plan or $8.40 on the flexible plan, and Business Standard at $14 or $16.80. Sites is included in Business Starter.
So a realistic Google Sites setup for a one-person business is a domain plus, if you want matching email, one Workspace seat. Your own time is the other cost, so count it.
> If you only need a page with your hours, phone number and a map, build it on Google Sites in a weekend and spend your money on a Google Business Profile with good photos instead.
## Can Google Sites use your own domain?
Yes, but at the time of writing it has to be a subdomain such as www, and the connection is more fragile than most people expect.
The flow in Google Sites is Settings, then Custom domains, then Start setup. You enter the domain, and if Google asks, you verify ownership in Google Search Console by adding a TXT record at your DNS provider. Then you follow the on-screen steps to point the domain from your registrar. Google says changes can take up to 48 hours.
A few rules from the help page matter for a business:
- The address must include a subdomain, such as www.yourbusiness.com. A bare root domain is not accepted, so you will want your registrar to forward the root to the www version.
- The site must be shared publicly, or visitors get sent to the sites.google.com address instead.
- The custom domain stops working if you delete the site, transfer ownership of it, or move it into a shared drive (the help page still calls it a Team Drive).
- If you use a work or school account, the help page says to contact your administrator rather than set it up yourself.
The transfer rule is the one that bites. If an employee or a nephew built the site under their own Google account, moving it to you can break the domain. I cover the bigger version of this problem in Who owns my website? The accounts and paperwork to check today.
## How does Google Sites handle SEO and analytics?
Google can index a public Google Site, but you get very few controls, so SEO is mostly out of your hands.
On the analytics side, Google Sites has an Analytics field under Settings where you paste your Analytics property ID. Google's own help page notes data can take up to 24 hours to appear, that renaming a page creates a new URL that can affect tracking, and that visitors who reject cookies will be undercounted. That is enough to see visits. It is not enough to track form submissions or calls as conversions the way I describe in How to track website leads with Google Analytics 4: forms, calls and UTMs.
On the SEO side, the limits are about control:
- Page titles come from your page names, and you have limited direct control over the meta description, so Google often writes its own snippet.
- There is no access to robots.txt, so you cannot fine-tune what gets crawled.
- There is no place to add structured data such as LocalBusiness markup with your hours and service area.
- Embedded widgets live in frames, so text inside them usually does not count as your page's content.
There is also a setting that asks search engines not to show the site. If a Google Site is not appearing at all, check that box first. I walk through the full checklist in Why is my website not showing up on Google?
## Google Sites vs a custom website: how do the two options compare?
Here are the two options side by side, with costs at the time of writing.
### Google Sites
- Best for: event pages, internal team sites, side projects, a placeholder while you decide what you need, and businesses that get every customer by referral.
- Cost range: free to build and host. You pay for a domain each year, and optionally Google Workspace at $7 to $8.40 per user per month for Business Starter.
- Pros: free, quick, reliable Google hosting, easy embeds of Docs, Sheets, Calendar, Maps and Forms, and nothing to maintain.
- Cons: limited design, no custom code in the page, weak SEO controls, no native booking, payments or ordering, a www-only custom domain, and a site that is hard to move because there is no export to a normal website.
### A custom website (what I build in Next.js)
- Best for: service businesses that want local leads, anyone who needs booking, quotes or ordering, and businesses that plan to invest in SEO or ads.
- Cost range: my Starter Site starts from $150 for a one-page site in about 7 days, the Business Site from $450 for up to 5 pages with a booking or quote form and local SEO in about 14 days, and the Full Custom Build from $1,200 for multi-page sites with custom features in about 21 days. Hosting for a small marketing site is typically free to about $20 a month depending on the platform and its plan terms, plus the domain.
- Pros: full control of titles, descriptions, structured data, sitemap and robots.txt, fast pages, real forms and flows, and code you own and can move.
- Cons: higher up-front cost, someone has to make changes (or you need an admin panel), and there is more to set up at launch.
## What can a custom website do that Google Sites cannot?
A custom site can run the actual business flow, such as booking, quoting or ordering, instead of linking out to it.
For Astiglow, a waxing studio, I built a booking flow where the visitor picks a service with its price and duration and moves through to a time slot, all on the studio's own domain. On Google Sites you would embed a third-party scheduler in a frame or send people to another site, and every extra hop loses some of them.
![The first step of the booking flow I built for Astiglow: choose a service, with prices shown.](/shots/astiglow-book.jpg)
The same goes for quote requests and ordering. For Artistic Printing, a commercial printer, the site feeds quote requests into a quote management and client intake system. For New York Nook, a restaurant in Hollywood, guests can reserve a table or place a pickup order with time slots. None of that is possible with Google Sites blocks.
Custom also means you control the technical SEO basics: one clear title and description per page, LocalBusiness structured data, a sitemap.xml, a robots.txt, and pages that load fast on a phone. None of these guarantee rankings, but without them you are competing with one hand tied.
## A worked example: a two-person cleaning company
This is an illustration, not a client. Picture a two-person house cleaning company in Long Beach that gets most work from referrals and a Google Business Profile.
Year one, they build a Google Site with a services list, a service area, a Google Form for quote requests and a www address on their own domain. Total spend is the domain and one Workspace seat for email. That is a sensible start.
By year two they want to rank for searches like house cleaning in Long Beach, show a price estimator and stop retyping Google Form answers into a spreadsheet. Now the limits show: no control over descriptions, no structured data, and the form lives in a frame.
The move to a Business Site at around $450 gives them up to five pages, a real quote form that emails them and stores the request, and local SEO setup. They keep the domain and Workspace email, change the DNS records that point the website, and leave the email records alone. The Google Site stays as a backup for a few weeks, then gets deleted.
## Which should you pick?
Pick based on what the site has to do for you in the next 12 months, not on what is cheapest today.
- You get every customer by referral and just need to look legitimate: stay on Google Sites and spend your effort on your Google Business Profile.
- You are testing an idea, running a one-time event or need a page this week: Google Sites is the fastest honest answer.
- You need bookings, quotes or orders on your own domain: go custom, starting with the Business Site if five pages cover it.
- You want to rank in local search or run Google Ads to the site: go custom, because you need control of titles, structured data, speed and landing pages.
- You run a school club, a team or an internal handbook: Google Sites is built for exactly that.
If you are comparing other builders too, I cover Wix and Webflow in Next.js vs Webflow vs Wix: which is right for your business site? and GoDaddy's builder in GoDaddy website builder vs a custom website: costs, trade-offs and who each one fits.
## What mistakes should you avoid if you start on Google Sites?
Most Google Sites problems come from who owns the account, not from the editor.
- Build it under a Google account the business controls, not a personal or employee account, because transferring ownership later can break the custom domain.
- Buy the domain at a registrar you control so you can point it somewhere else later.
- Keep page names short and stable, since renaming a page changes its URL and can break tracking and old links.
- Do not put critical text inside images or embedded widgets, where Google and screen readers cannot read it well.
- Keep a simple copy of your text and photos outside Google Sites, because there is no export to a normal website when you move.
## The bottom line
Google Sites is a good free tool for pages that only need to exist. Once your website needs to bring in customers, take a booking or a quote, or rank in local search, the missing controls start costing more than a custom site would. Start on Google Sites if it fits today, own the domain and the Google account from day one, and plan the move before you invest in SEO. If you want a number for your own case, the website cost calculator on this site gives a range in a couple of minutes.`,
  },
  {
    slug: 'why-is-my-website-not-showing-on-google',
    title: 'Why is my website not showing up on Google? How to diagnose it step by step',
    description: 'Why is your website not showing up on Google? Check site: search, Search Console URL Inspection, noindex, robots.txt, sitemaps and canonicals, in the right order.',
    date: d,
    keywords: ['why is my website not showing up on Google', 'website not showing on Google', 'crawled currently not indexed', 'discovered currently not indexed', 'how to get my website on Google'],
    service: 'nextjs-website-development',
    shortAnswer: 'A website usually does not show up on Google because Google has not indexed it yet, something on the site tells Google not to index it (a noindex tag or a robots.txt block), or Google chose a different URL as the canonical version. Search Console\'s URL Inspection tool and Page indexing report tell you which one it is in a few minutes.',
    takeaways: [
      'Start with a site: search for your domain, then confirm with Search Console, because site: results are not a complete list.',
      'Google says it can take a few weeks to notice a new site, so a brand-new domain with no links is often just waiting.',
      'A leftover noindex tag or a Disallow rule in robots.txt is the most common self-inflicted reason a whole site is missing.',
      'Crawled, currently not indexed and Discovered, currently not indexed are Google decisions about value or crawl timing, not errors you can switch off.',
      'Showing in Google Maps depends on your Google Business Profile, which is separate from whether your website ranks in regular results.',
    ],
    faqs: [
      { q: 'How long does it take for a new website to show up on Google?', a: 'Google\'s own guidance says it can take a few weeks for Google to notice a new site, and links from other sites plus a submitted sitemap help it get found sooner.' },
      { q: 'Does Request indexing in Search Console guarantee my page will appear?', a: 'No, Google says a request adds the URL to its indexing queue but does not guarantee indexing, and there is a daily limit on requests.' },
      { q: 'What does Crawled, currently not indexed mean?', a: 'Google fetched the page but decided not to index it for now, which usually points to thin, duplicate or low-value content rather than a technical block.' },
      { q: 'Why does my business show on Google Maps but not my website?', a: 'Maps results come from your Google Business Profile, while regular results depend on your website being indexed and relevant, so one can work while the other does not.' },
      { q: 'Can a blocked robots.txt stop a noindex tag from working?', a: 'Yes, Google says a page must not be blocked by robots.txt for its noindex rule to be seen, so blocking a page can leave it in results without a description.' },
      { q: 'Can Thomas Osayi fix a site that is not showing on Google?', a: 'Yes, and if the site itself needs rebuilding, the Business Site package from $450 over about 14 days includes local SEO setup with a sitemap, titles and structured data.' },
    ],
    sources: [
      { title: 'Get your website on Google', publisher: 'Google Search Central', url: 'https://developers.google.com/search/docs/fundamentals/get-on-google?hl=en' },
      { title: 'Page indexing report', publisher: 'Search Console Help', url: 'https://support.google.com/webmasters/answer/7440203?hl=en' },
      { title: 'URL Inspection tool', publisher: 'Search Console Help', url: 'https://support.google.com/webmasters/answer/9012289?hl=en' },
      { title: 'Block Search indexing with noindex', publisher: 'Google Search Central', url: 'https://developers.google.com/search/docs/advanced/crawling/block-indexing' },
    ],
    body: `The situation is familiar to most owners: the new site launched two weeks ago, you search your business name, and Google shows a directory listing and nothing from you. Sometimes it is a real problem. Often it is a new domain that just has not been crawled yet. The trick is to stop guessing and check, in an order that rules out the cheap explanations first.
This is the order I use. Every step below matches Google's own Search Central and Search Console documentation as it reads at the time of writing, and nearly all of it is free to check yourself.
## Is your website actually missing from Google?
Check with a site: search first, because "not showing up" often means "not ranking for the words I typed," which is a different problem.
Type site:yourdomain.com into Google, with your real domain and no spaces. If pages come back, your site is indexed. Google's guidance notes that the site: operator does not necessarily return every indexed URL, so a short list is not proof of a problem, but zero results is a strong signal.
Then sort the situation into one of three buckets:
- Zero results for site: search. Google has not indexed the site at all. Keep reading in order.
- Results for site: search, but nothing when you search your business name. Usually a brand-new site, a name shared with bigger businesses, or Google treating another URL as the main version of your site.
- Your name works, but you do not appear for searches like plumber in Glendale. That is a ranking question, not an indexing one, and the fixes are content, local signals and links. My Local SEO checklist for a small business website covers that side.
Also search in a private browser window. Your own search history can make your site look more or less visible than it really is.
## Is your site just too new?
If the domain is only days or a couple of weeks old and nothing links to it, waiting is a legitimate answer.
Google's Get your website on Google page says it can take a few weeks for Google to notice a new site or changes on an existing one. It lists the usual reasons a site is missing: the site is new and has not been crawled, no other sites link to it, its design makes it hard to crawl, or Google hit an error while crawling.
You can speed things up without doing anything clever:
- Verify the domain in Google Search Console and submit a sitemap (more on that below).
- Link to the new site from places you already control: your Google Business Profile, social profiles, and directory listings.
- If you replaced an old site, make sure the old URLs redirect to the new ones with permanent redirects, so Google transfers what it already knew.
What you should not do is buy a pack of links or submit the site to hundreds of directories. That does not speed up indexing in any way you will notice, and it can attract the wrong kind of attention.
## How do you check a page in Search Console?
Use the URL Inspection tool, which tells you exactly whether Google has indexed a URL and, if not, why.
Add your site in Search Console as a Domain property (verified with a TXT record at your DNS provider) so it covers www, non-www, http and https together. Then paste your homepage URL into the inspection bar at the top.
The result shows Google's most recent indexed version, not the live page. "URL is on Google" means the page is eligible to appear. "URL is not on Google" comes with a reason in the Page indexing section. You also see the user-declared canonical (the one your page asks for) and the Google-selected canonical (the one Google picked).
Click Test live URL to fetch the page right now. The live test checks whether the page is reachable, blocked by robots.txt or carrying a noindex rule. Google is clear that passing the live test means the page can be crawled, not that it will be indexed.
If the live test passes, click Request indexing. Google says indexing usually takes about a day but can take longer, a request does not guarantee indexing, and requests have a daily limit, so use it for your homepage and key pages and let the sitemap handle the rest.
> Inspect the exact URL people will land on, including https and www or no www. Inspecting the wrong version is the most common reason the tool seems to contradict what you see in search.
## What do Crawled, currently not indexed and Discovered, currently not indexed mean?
They mean Google knows about the page but chose not to index it yet, and neither one is a technical error you can switch off.
Open Indexing, then Pages in Search Console. The Page indexing report lists every reason pages are not indexed. Google's definitions, paraphrased from the help page:
- Crawled, currently not indexed: Google crawled the page but did not index it. Google notes it does not index every page on the web.
- Discovered, currently not indexed: Google found the URL but has not crawled it yet, typically because it put the crawl off.
- Duplicate without user-selected canonical: the page duplicates another one and does not say which version is preferred.
- Alternate page with proper canonical tag: the page correctly points to the canonical version, which is indexed, so nothing needs fixing.
- Page with redirect: the URL redirects elsewhere and will not be indexed itself, which is expected.
Google also says you should not expect every URL on your site to be indexed, only canonical pages. So the question is whether your important pages are in, not whether the not-indexed count is zero.
When a key page sits in Crawled, currently not indexed, I look at the content first. Is it thin, a near copy of another page, or one of fifty city pages with the city name swapped? Rewrite it so it says something only your business can say, link to it from your main navigation or homepage, and request indexing again.
## Could a noindex tag or robots.txt be hiding your site?
Yes, and when an entire site is missing, a leftover noindex or a Disallow rule is the cause more often than anything else.
A noindex rule tells Google not to index a page. It can live in a meta tag in the page head, like meta name="robots" content="noindex", or in an X-Robots-Tag HTTP header. Common ways it sneaks onto a live site:
- WordPress has a setting called Discourage search engines from indexing this site under Settings, then Reading. It gets ticked on staging and copied to production.
- A Next.js site sets robots metadata to index: false for preview builds, and the environment check is wrong in production.
- A Google Site has the option to ask search engines not to display it switched on.
- A hosting platform adds a noindex header on preview or temporary domains, and the site is still on one of those addresses.
robots.txt is the other switch. A file at yourdomain.com/robots.txt containing Disallow: / under User-agent: * tells all crawlers to stay away from everything. Open that URL in a browser and read it.
One subtle trap: Google's noindex documentation says a page must not be blocked by robots.txt for the noindex rule to work, because a blocked crawler never sees the tag. Blocking a page you want removed can leave it showing in results without a description. To remove a page, allow crawling and use noindex.
## Do you have a sitemap, and can Google read it?
A sitemap is not required, but it is the cleanest way to hand Google your list of important URLs, and on a new site it helps.
A sitemap is an XML file, usually at yourdomain.com/sitemap.xml, listing the canonical URLs you want indexed. WordPress SEO plugins generate one. In Next.js I add an app/sitemap.ts file that builds it from the real list of pages, so new pages are included automatically.
Submit it in Search Console under Indexing, then Sitemaps. You want the status to read Success, with a discovered URL count close to the number of pages you actually have. If it reads Couldn't fetch, open the sitemap URL in a browser and check it is not returning a 404 or a login page.
Keep the sitemap clean. It should only list URLs that return a 200 status, are not redirected, are not noindex, and are the canonical version. A sitemap full of redirected or blocked URLs sends Google mixed signals.
## Are canonical tags or duplicate URLs sending Google somewhere else?
Sometimes your content is indexed under a different address than the one you expect, such as the http version, the non-www version or a preview domain.
Every page can be reached at several addresses unless you consolidate them: with and without www, http and https, with and without a trailing slash, and on hosting preview domains like a vercel.app or netlify.app address. Google picks one as canonical. If it picks the wrong one, your real domain looks missing.
In URL Inspection, compare the user-declared canonical with the Google-selected canonical. If they differ, fix the signals:
- Redirect every variant to one version with a permanent redirect.
- Put a rel="canonical" tag on each page pointing at its own preferred URL on your real domain.
- Make sure the sitemap and internal links use that same version.
- Keep preview deployments out of the index.
I see this most after a move from Wix or Squarespace, which is why How to move from Wix or Squarespace without losing your Google rankings spends so much time on redirects.
## Why do you show on Google Maps but not in regular results?
Because the map listing comes from your Google Business Profile, and the regular results come from your website, and they are judged separately.
A verified Google Business Profile can show in the map pack for searches near your location even if your website is brand new or poorly indexed. The reverse also happens: a well-indexed website with no profile will not appear in the map at all.
If the map is where your customers find you, the profile is the priority: correct category, hours, service area, photos and reviews. If you want both, link the website from the profile and keep your name, address and phone identical on both. I go through how the two work together in Google Business Profile vs website: do you need both?
## What does a real diagnosis look like?
Here is an illustration, not a client: a bakery in Pasadena launches a new site on a new domain and is still missing after three weeks.
The site: search returns nothing. In Search Console, URL Inspection on the homepage says URL is not on Google, and the Page indexing report shows every page under Excluded by noindex tag. Viewing the page source shows meta name="robots" content="noindex". The developer had blocked the staging copy, and the setting came along at launch.
The fix takes five minutes: remove the noindex, redeploy, run the live test, request indexing for the homepage and menu page, and submit the sitemap. Within days the pages begin moving from not indexed to indexed in the report.
If your site is built with an AI builder and the issue is in code you cannot find, that is a contained job. And if the site needs a rebuild anyway, my Business Site package from $450 includes local SEO setup: titles, descriptions, sitemap, robots.txt and structured data, checked in Search Console at launch.
## The bottom line
Work in order. Confirm with a site: search, then use URL Inspection and the Page indexing report to see Google's own reason. Rule out noindex, robots.txt and canonical mix-ups before you blame content. If the domain is new, give it a few weeks with a sitemap submitted and a few honest links pointing at it. And remember that the map listing and the website are two separate things, so check both.`,
  },
  {
    slug: 'domain-vs-hosting-vs-website-builder',
    title: 'Difference between domain and hosting (plus DNS, website builders and email), explained',
    description: 'The difference between domain and hosting, plus DNS, website builders and business email: what each does, who should own each login, and typical yearly costs.',
    date: d,
    keywords: ['difference between domain and hosting', 'domain vs hosting', 'domain vs website builder', 'what is DNS for a small business', 'do I need hosting if I have a domain'],
    service: 'nextjs-website-development',
    shortAnswer: 'A domain is your address on the internet, which you rent yearly from a registrar, while hosting is the computer that stores and serves your website files. DNS connects the two by telling browsers and email servers where your domain should point, and a website builder bundles hosting with an editor.',
    takeaways: [
      'The domain is the address, hosting is the building, and DNS is the directory that tells everyone which building the address belongs to.',
      'A website builder like Wix, Squarespace or Google Sites is hosting plus an editor, which is why moving away means rebuilding the site.',
      'Business email runs on its own service and only uses your domain through MX records, so a website move should never touch those records.',
      'The business should own the registrar, DNS, hosting and email accounts, and give developers their own user access instead of shared passwords.',
      'Typical yearly costs are small for the domain, small to moderate for hosting, and per person for email, so the website build is usually the biggest line.',
    ],
    faqs: [
      { q: 'Do I need hosting if I already bought a domain?', a: 'Yes, a domain on its own is only an address, so you need hosting or a website builder to store and serve the actual site at that address.' },
      { q: 'Can I keep my domain and change my website?', a: 'Yes, you keep the domain at your registrar and change the DNS records that point the website to the new host, leaving your email records alone.' },
      { q: 'Is a website builder the same as hosting?', a: 'A website builder includes hosting, but it also includes the editor and templates, and the site usually cannot be exported to run anywhere else.' },
      { q: 'Does my email depend on my website host?', a: 'Not if you use a separate email service like Google Workspace or Microsoft 365, because email follows the MX records in DNS rather than the website records.' },
      { q: 'Who should own the domain account?', a: 'The business should own the registrar account under an email address it controls, with the developer added as a user or given temporary access.' },
      { q: 'Can Thomas Osayi set up the domain, hosting and email for a new site?', a: 'Yes, the Business Site package from $450 over about 14 days includes connecting your domain and hosting under accounts you own, alongside up to 5 pages and local SEO.' },
    ],
    sources: [
      { title: 'Buy .com domains with no added fees', publisher: 'Cloudflare', url: 'https://www.cloudflare.com/application-services/products/registrar/buy-com-domains' },
      { title: 'Google Workspace Business editions pricing changes', publisher: 'Google Workspace Admin Help', url: 'https://support.google.com/a/answer/15400543' },
      { title: 'Use a custom domain for your site', publisher: 'Google Sites Help', url: 'https://support.google.com/sites/answer/9068867' },
    ],
    body: `One of the first questions I ask at the start of a website project is where the domain is registered. The answer is not always simple: the domain can sit at one company, the DNS at another and the email at a third, and the logins may belong to whoever set them up years ago.
None of this is complicated once you see the pieces separately. This post explains the difference between domain and hosting, plus the three things that get tangled up with them: DNS, website builders and business email. Then it covers who should own each login and what each piece typically costs per year.
## What is the difference between a domain and hosting?
A domain is the address people type, and hosting is the computer that actually stores your website and sends it to their browser.
Think of a storefront. The domain is the street address on the sign. Hosting is the building, with your shelves and stock inside. You can move to a new building and keep the address, or, less commonly, keep the building and change the address.
A domain such as yourbakery.com is rented, not bought outright. You register it through a registrar (GoDaddy, Namecheap, Cloudflare, Squarespace and many others) for a year or more at a time, and renew it to keep it. If you stop renewing, it eventually goes back on the market, which I cover in What happens if my domain expires? Grace periods, redemption and how to get it back.
Hosting is a service that runs your site's files, code and sometimes a database on servers that are always online. For a modern site like the Next.js sites I build, that might be Vercel or Netlify. For WordPress, it is usually a WordPress host. For Wix or Squarespace, the hosting is built into what you pay them.
Buying a domain does not give you a website, and paying for hosting does not give you an address. You need both, plus the thing that connects them.
## What is DNS and where does it live?
DNS is the directory that tells the internet where your domain's website and email live, and it is managed wherever your domain's nameservers point.
Every domain has DNS records. The ones a small business deals with are:
- A record: points the domain to a server by IP address, often used for the root domain (yourbakery.com).
- CNAME record: points a name like www to another name, such as your host's address.
- MX records: tell the world which service receives email for the domain.
- TXT records: hold verification codes and email security settings like SPF and DMARC.
By default, DNS lives at the registrar where you bought the domain. But you can move it elsewhere by changing the nameservers, for example to Cloudflare or to your host. That is why "where is my domain" and "where is my DNS" can have two different answers.
When a developer says they need to point your domain at the new site, they mean editing one or two of these records, usually an A record for the root and a CNAME for www. My step-by-step guide How to connect a GoDaddy domain to Vercel shows exactly which records change and which stay put.
## What does hosting actually do?
Hosting keeps your site online, serves it quickly, and on modern platforms also handles the security certificate and deploys new versions.
For a simple marketing site, a good host does a few jobs well:
- Stores the built site and serves it from servers close to the visitor.
- Issues and renews the HTTPS certificate so browsers show the padlock.
- Runs server code if the site has it, such as a contact form handler or a booking API.
- Deploys new versions when the code changes, and lets you roll back if something breaks.
Hosting is also where performance and uptime come from. A slow, overloaded shared host can make a well-built site feel sluggish, which matters for visitors and for Core Web Vitals.
The hosting choice depends on what the site is built with. A WordPress site needs PHP and a MySQL database. A Next.js site runs best on a platform built for it. A Wix site can only run on Wix. If you want the detailed comparison, my post Best hosting for a small business website in 2026 goes host by host.
## Where does a website builder fit?
A website builder is hosting plus an editor plus templates, sold as one subscription, and you cannot take the site with you when you leave.
Wix, Squarespace, GoDaddy's builder and Google Sites all work this way. You design the site in their editor, they host it, and many of them will also sell you the domain and email. That convenience is the whole point, and for some businesses it is the right call.
The trade-off is portability. The pages you build exist only inside that platform. You can usually point your own domain at a builder, and you can move your domain away later, but you cannot export the site as files and run it on another host. Leaving means rebuilding.
Some builders also put limits on how the domain connects. Google Sites, for example, requires a subdomain such as www for a custom domain at the time of writing, so the root domain has to be forwarded.
So when someone asks "domain vs website builder," the answer is that they are not alternatives. The builder needs a domain to look professional, and the domain needs something (a builder or a host) to point at.
## Is business email part of the domain or the hosting?
Email is its own service that uses your domain through MX records, and on a well-set-up business it has nothing to do with the website host.
Your email address, like hello@yourbakery.com, uses your domain name. The mail itself is handled by an email provider such as Google Workspace or Microsoft 365. The MX records in DNS tell other mail servers where to deliver.
Some web hosts bundle email, and some registrars sell cheap mailboxes. It works, but it ties your email to a company you might leave for website reasons. I prefer keeping email on a dedicated provider so you can change the website as often as you like without touching email. I compare the two main options in Google Workspace vs Microsoft 365 for business email.
> Before anyone changes DNS for a website move, screenshot every existing record. If email stops after a website launch, the cause is almost always MX or TXT records that were deleted or overwritten.
## Who should own each login?
The business should own every one of these accounts, under an email address the business controls, and give developers their own access.
Here is the setup I recommend:
- Registrar: in the business's name, with a business email address, two-factor sign-in turned on, auto-renew on and a current card on file.
- DNS: same account as the registrar if possible, or a Cloudflare account the business owns.
- Hosting: an account or team owned by the business. The developer is invited as a member, not the owner.
- Website builder (if used): owned by the business, with the developer added as a contributor where the platform allows it.
- Email provider: the business is the super admin. A trusted person is a second admin so one lost phone does not lock everyone out.
- Code repository (for custom sites): owned by the business or transferred to it at handoff.
Shared passwords in a text thread are how businesses lose their domain when someone leaves. I walk through the full checklist in Who owns my website? The accounts and paperwork to check today, and naming advice is in How to choose a domain name for a small business.
## What do a domain, hosting and email cost per year?
For a small business, the domain and hosting are usually small yearly costs, email is a per-person cost, and the build itself is the biggest single expense.
These are typical ranges, not quotes, and they change:
- Domain: a .com at a mainstream registrar typically runs in the low tens of dollars per year. First-year promos are often cheaper and renewals higher, so compare renewal prices, not just the first year. Cloudflare's registrar says it charges the registry's price with no markup at registration or renewal, and includes WHOIS privacy for .com at no extra cost.
- Hosting for a small marketing site: typically anywhere from free to around $20 a month, depending on the platform and its plan terms. Some free tiers are limited to personal or non-commercial use, so read the terms.
- Website builder: a monthly or yearly subscription that includes hosting, with higher tiers for ecommerce or booking.
- Business email: at the time of writing, Google lists Google Workspace Business Starter at $7 per user per month on an annual plan or $8.40 on a flexible plan.
The build is separate. My packages start from $150 for a one-page Starter Site, $450 for a Business Site of up to 5 pages, and $1,200 for a Full Custom Build. The website cost calculator on this site turns your answers into a range.
## A worked example: changing the website without breaking email
This is an illustration, not a client. A three-person landscaping company has its domain at GoDaddy, DNS at GoDaddy, a Wix site, and Google Workspace email.
They want a new custom site. The plan looks like this:
- Keep the domain at GoDaddy. Nothing about the registration changes.
- Export a screenshot of every DNS record first.
- Build the new site on its host and test it on a temporary address.
- On launch day, change only the A record for the root and the CNAME for www to the values the new host gives.
- Leave the MX and TXT records for Google Workspace exactly as they are.
- Cancel the Wix plan only after the new site is live and email has been tested both ways.
Email never goes down because nobody touched the email records. The website switches over within minutes to a few hours as DNS updates spread.
## The bottom line
A domain is your address, hosting is where the site lives, DNS points one at the other, a website builder is hosting with an editor attached, and email is its own service that borrows your domain through MX records. Keep each piece in an account the business owns, turn on auto-renew for the domain, and never let a website change touch your email records. Get those basics right and you can change designers, builders or hosts without drama.`,
  },
  {
    slug: 'ada-website-demand-letter-small-business',
    title: 'Got an ADA website demand letter? What a small business should do next',
    description: 'Got an ADA website demand letter or lawsuit? What a small business should do next: a lawyer, documentation, a WCAG 2.1 and 2.2 AA audit, a fix plan and overlay caveats.',
    date: d,
    keywords: ['ADA website demand letter', 'ADA website lawsuit small business', 'website accessibility demand letter', 'WCAG 2.1 AA audit', 'accessibility overlay lawsuit'],
    service: 'nextjs-website-development',
    shortAnswer: 'Do not ignore an ADA website demand letter: send it to a lawyer who handles disability access claims, note any deadline, and preserve evidence of what your site looked like. In parallel, have the site audited against WCAG 2.1 or 2.2 Level AA and start a documented fix plan, because a widget or overlay alone is not a reliable fix.',
    takeaways: [
      'This is general information, not legal advice, and the first call after a demand letter or lawsuit should be to a lawyer.',
      'The Department of Justice says the ADA applies to the web offerings of businesses open to the public, but it has not set a detailed technical standard for them.',
      'The 2024 Title II rule requiring WCAG 2.1 AA applies to state and local governments, not private businesses, and its compliance dates were pushed back in April 2026.',
      'A real audit combines automated scans with manual keyboard and screen reader testing against WCAG 2.1 or 2.2 Level AA.',
      'In January 2025 the FTC said accessiBe\'s claims that its widget could make any website WCAG compliant were unsupported, and later approved a $1 million order.',
    ],
    faqs: [
      { q: 'Should I ignore an ADA website demand letter?', a: 'No, ignoring it can lead to a lawsuit or a default, so forward it to a lawyer who handles disability access claims and note any response deadline right away.' },
      { q: 'Does the ADA apply to small business websites?', a: 'The Department of Justice\'s web guidance says businesses open to the public must make their goods and services accessible, including those offered on the web, though it has no detailed technical regulation for private businesses.' },
      { q: 'Will an accessibility overlay protect me from a lawsuit?', a: 'There is no guarantee, and in 2025 the FTC finalized an order requiring accessiBe to pay $1 million over claims that its widget could make any website WCAG compliant.' },
      { q: 'Which WCAG version should my site meet?', a: 'WCAG 2.1 Level AA is the common benchmark and the one in the federal Title II rule for governments, while WCAG 2.2 Level AA, published in October 2023, adds six A and AA criteria on top of it.' },
      { q: 'Does California add anything to ADA website claims?', a: 'California\'s Unruh Civil Rights Act covers disability discrimination by businesses and, per the California Civil Rights Department, allows damages of not less than $4,000 per offense, so ask your lawyer how it applies to you.' },
      { q: 'Can Thomas Osayi fix accessibility issues on my site?', a: 'Yes, I can fix code-level issues your audit finds, and if a rebuild is the better path, the Business Site package from $450 covers up to 5 pages built with accessibility checks from the start.' },
    ],
    sources: [
      { title: 'Guidance on Web Accessibility and the ADA', publisher: 'ADA.gov, U.S. Department of Justice', url: 'https://www.ada.gov/resources/web-guidance' },
      { title: 'Fact Sheet: New Rule on the Accessibility of Web Content and Mobile Apps Provided by State and Local Governments', publisher: 'ADA.gov, U.S. Department of Justice', url: 'https://www.ada.gov/resources/2024-03-08-web-rule/' },
      { title: "What's New in WCAG 2.2", publisher: 'W3C Web Accessibility Initiative', url: 'https://w3.org/WAI/standards-guidelines/wcag/new-in-22/' },
      { title: 'FTC Approves Final Order Requiring accessiBe to Pay $1 Million', publisher: 'Federal Trade Commission', url: 'https://ftc.gov/news-events/news/press-releases/2025/04/ftc-approves-final-order-requiring-accessibe-pay-1-million' },
      { title: 'Discrimination at Business Establishments (Unruh Civil Rights Act)', publisher: 'California Civil Rights Department', url: 'https://calcivilrights.ca.gov/unruh/' },
    ],
    body: `A typical letter cites the Americans with Disabilities Act, lists a few problems on your website, such as images without alt text or a menu that will not open with a keyboard, and asks for a payment and a fix by a deadline. The first reaction is often to wonder whether it is even real. Treat it as real, because the next few weeks matter.
I am a developer, not a lawyer. This is general information, not legal advice. What I can explain is what these letters usually point to on the website, what the official sources actually say, and how a small business can turn a scary letter into a documented plan. If you have not read it yet, my post Website accessibility basics for small businesses covers prevention. This one is about what to do after the letter arrives.
## What is an ADA website demand letter?
It is a letter, usually from a law firm, claiming your website is not accessible to people with disabilities under the ADA and asking you to fix it and often to pay a settlement.
Most letters follow a pattern. They name a person who tried to use your site, list barriers they ran into, cite Title III of the ADA (which covers businesses open to the public), and often reference the Web Content Accessibility Guidelines (WCAG). They usually ask for remediation, sometimes an ongoing monitoring commitment, and a payment to resolve the claim. Some arrive as a filed lawsuit instead, which comes with a summons and a court deadline.
The barriers listed are usually real and checkable: missing alt text, low color contrast, form fields with no labels, buttons that only work with a mouse, videos without captions, or a checkout or booking flow a screen reader cannot complete.
Whether the specific claim is strong, whether the person has standing, and what a fair resolution looks like are legal questions. Your website's actual condition is a technical one, and you need answers to both.
## Should you ignore it or fix the site quietly?
No to both: do not ignore it, and do not start changing the site without telling your lawyer, because what the site looked like on the date of the claim can matter.
Ignoring a demand letter can lead to a lawsuit. Ignoring a lawsuit can lead to a default judgment, because filed cases have response deadlines that keep running whether you read the papers or not.
Fixing things is the right instinct, and you will fix them. But do it in coordination with counsel. Your lawyer may want a record of the site before changes, may want the audit done under their direction, and may have a view on what you say in writing to the other side.
Also avoid replying to the sender yourself, posting about it publicly, or paying anything before a lawyer has read the letter.
## Who should you call first?
Call a lawyer who handles disability access or ADA Title III claims, and check whether your business insurance has anything to say about it.
General business lawyers can help, but someone who sees these claims regularly will know the local patterns, the typical range of outcomes and which firms send which kinds of letters. Ask your business lawyer, your local bar association's referral service or other owners in your industry association for a referral.
Also look at your insurance. Some business policies cover some discrimination or liability claims and some do not; only your agent and the policy wording can answer that. Report early, because policies often have notice requirements.
If you are in California, mention it. The state's Unruh Civil Rights Act covers disability discrimination by business establishments, and the California Civil Rights Department says damages under it are not less than $4,000 for each offense. Your lawyer will explain whether and how that applies to your situation.
## What should you document right away?
Document the letter, the website as it is today, and everything you do from here, with dates.
- Keep the original letter, envelope or email, and write down when you received it.
- Capture the pages and flows the letter mentions: screenshots, a saved copy of each page and a short screen recording of the flow they describe.
- Note who built the site, on what platform (WordPress, Wix, Squarespace, Shopify, custom code) and who has access.
- List any third-party tools embedded on the site, such as booking widgets, menus, chat and payment forms, because barriers often live inside those.
- Save a backup of the site or note the current deployment or theme version.
- Keep a simple log from now on: date, what was audited, what was fixed, by whom.
That log becomes the backbone of your fix plan, and it is useful whatever the legal outcome.
## What does the law actually say about websites?
For private businesses, the Department of Justice says the ADA applies to web offerings, but it has not set a detailed technical standard, and WCAG is the guidance most people measure against.
The DOJ's web guidance on ADA.gov says businesses open to the public must provide full and equal enjoyment of their goods and services to people with disabilities, including those offered on the web. It says businesses have flexibility in how they comply, and points to WCAG and the federal Section 508 standards as helpful guidance. It lists common barriers: poor color contrast, color alone to convey information, missing alt text, videos without captions, inaccessible forms and mouse-only navigation.
There is a separate federal rule people often mix up with this. In April 2024, DOJ published a rule under Title II requiring state and local governments to make their web content and mobile apps meet WCAG 2.1 Level AA. That rule applies to governments, not private businesses. In April 2026, an interim final rule pushed its compliance dates back by a year, to April 26, 2027 for governments serving 50,000 or more people, and April 26, 2028 for smaller ones and special districts, according to ADA.gov's fact sheet.
So if a letter says your business is required by federal regulation to meet WCAG 2.1 AA, that is a point for your lawyer, but WCAG 2.1 AA is still the sensible target for your fixes.
## How do you audit the site against WCAG 2.1 and 2.2 AA?
A real audit combines automated scanning with manual testing by a person using a keyboard and a screen reader, because automated tools only catch part of the problems.
WCAG 2.1 Level AA is the common benchmark. WCAG 2.2, published by the W3C in October 2023, keeps the 2.1 criteria except for the removed 4.1.1 Parsing, and adds new ones. The new Level A and AA criteria are Focus Not Obscured (Minimum), Dragging Movements, Target Size (Minimum), Accessible Authentication (Minimum), Consistent Help and Redundant Entry. Aiming for 2.2 AA covers 2.1 AA as well.
A practical audit for a small business site covers:
- Automated scans of every template, using tools like axe DevTools, WAVE or Lighthouse, to catch missing alt text, contrast failures, missing labels and broken ARIA.
- Keyboard testing: Tab through every page and flow. Can you reach every link and button, see where focus is, open menus and dialogs, and get back out?
- Screen reader testing of key flows (contact, booking, checkout) with VoiceOver on a Mac or iPhone and NVDA on Windows.
- Zoom to 200 percent and a phone-width view, checking nothing gets cut off or overlaps.
- Captions on videos and text alternatives for PDFs and images of text.
The audit should produce a list of issues tied to WCAG criteria, the page or component, and severity.
> Test the flows that make you money first. A barrier in a booking, ordering or checkout flow blocks a customer completely, while a contrast issue on a footer link is annoying but not blocking.
## What goes into a fix plan?
A fix plan lists each issue, who fixes it, by when, and how it will be retested, starting with the flows that block people from buying or booking.
Group the audit findings into three tiers. First, blockers in key flows: unlabeled form fields, buttons that are not keyboard accessible, booking or cart steps a screen reader cannot complete, and focus traps. Second, site-wide template issues like color contrast, heading order and missing skip links, which are often fixed once in the theme or layout. Third, content fixes such as alt text, link text and captions, which someone on your team can usually handle with a short guide.
For ordering flows, the details matter. On the pickup ordering page I built for New York Nook, the menu categories, cart and pickup time selection are exactly the parts to tab through and read aloud with a screen reader, because each one is a control a customer must operate to finish an order.
![The pickup ordering page I built for New York Nook, with menu categories, a cart and pickup time slots.](/shots/newyorknook-order.jpg)
Third-party widgets are the hard part. If the booking widget or menu embed is inaccessible, you may need the vendor to fix it, or to switch tools. Put those in the plan with a date for a decision.
Cost depends on the platform and how much is broken. For template fixes on a small custom site, the work is usually days, not months. If the site is an old builder template that cannot be fixed properly, a rebuild can be cheaper: my Business Site package starts from $450 for up to 5 pages, and I build with semantic HTML, labeled forms and keyboard testing from the start.
## Do accessibility overlays or widgets solve the problem?
An overlay can be one tool, but it is not a reliable fix on its own, and relying on one is not a substitute for fixing the site.
Overlays are scripts that add a toolbar or try to repair pages automatically. In January 2025, the Federal Trade Commission issued a proposed complaint and order against accessiBe, alleging its claims that its accessWidget could make any website WCAG compliant were false, misleading or unsupported. In April 2025 the FTC approved the final order, which requires accessiBe to pay $1 million and bars it from claiming its automated products can make any website WCAG compliant, or keep it compliant, without evidence.
The practical lesson: automated tools cannot reliably fix missing labels in your code, an inaccessible booking widget in a frame, or a confusing checkout. Fix the underlying code and content, and ask your lawyer before relying on any product's promise of compliance.
## Should you publish an accessibility statement?
Yes, once real work is underway, a short and honest accessibility statement is worth adding, and your lawyer should review it.
A good statement says which standard you are working toward (for example, WCAG 2.2 Level AA), what you have done so far, any known issues and what you are doing about them, and how someone can contact you to get help or report a problem, by phone and email. Then actually answer those messages.
Do not claim the site is fully compliant unless an audit supports that. An honest statement with a working contact path helps real customers, while an inflated one can become one more claim to defend.
## The bottom line
A demand letter is serious but manageable. Send it to a lawyer who handles ADA access claims, note any deadline, and document the site as it is. Then audit against WCAG 2.1 or 2.2 Level AA with real keyboard and screen reader testing, fix the flows that block customers first, put third-party widgets on the plan, and add an honest accessibility statement. Skip shortcuts that promise instant compliance. Fixing the actual site is what protects your customers, and it gives your lawyer the strongest record to work with.`,
  },
];
