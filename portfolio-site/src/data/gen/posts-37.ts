// Generated articles, batch 37 (Dec 9 2026). Prices come only from the packages in seo.ts.
// Third-party prices and facts verified on Dec 9 2026 against the pages listed in each post's sources.
import type { Post } from '../seo';

const d = '2026-12-09';

export const postsGen37: Post[] = [
  {
    slug: 'how-to-add-a-blog-to-an-existing-website',
    title: 'How to add a blog to an existing website (Wix, Squarespace, WordPress or Next.js)',
    description: 'How to add a blog to an existing website: subfolder vs subdomain, setup on Wix, Squarespace, WordPress or Next.js, URL structure, SEO basics, cost and time.',
    date: d,
    keywords: ['how to add a blog to an existing website', 'add blog to website subfolder', 'blog subdomain vs subfolder', 'add blog to Next.js site', 'add blog to Squarespace site'],
    service: 'nextjs-website-development',
    shortAnswer: "Add the blog as a subfolder of your current domain (yourdomain.com/blog), using the blog feature your platform already has or, on a custom site, MDX files or a headless CMS. Then give every post its own title, meta description and clean slug, link it from your navigation and related service pages, and make sure new posts land in your sitemap.",
    takeaways: [
      'Put the blog at yourdomain.com/blog rather than on a subdomain or a separate site, so it builds on the domain you already have.',
      'Wix, Squarespace and WordPress all have a built-in blog you can add in minutes; the real work is URLs, SEO fields and internal links.',
      'On a custom Next.js site, MDX files suit a developer who writes, while a headless CMS suits a team that wants an editor screen.',
      'Decide the URL pattern before the first post, because changing it later means redirects for every post.',
      'Every post should point readers to a relevant service page, or the blog brings visits that never turn into leads.',
    ],
    faqs: [
      { q: 'Is it better to put a blog on a subdomain or a subfolder?', a: 'For most small business sites a subfolder like yourdomain.com/blog is the better choice, because the blog shares the main domain, its navigation and its analytics instead of behaving like a second site.' },
      { q: 'Can I add a blog to my website without rebuilding it?', a: 'Yes, on Wix, Squarespace and WordPress you add a blog page from the editor, and on most custom sites a developer can add a blog route and template without touching the existing pages.' },
      { q: 'Do I need WordPress to have a blog?', a: 'No, every major website builder includes a blog, and custom sites can run a blog from markdown files or a headless CMS without WordPress at all.' },
      { q: 'How long does it take to add a blog to a custom site?', a: 'A basic blog with a post template, an index page, metadata and sitemap entries usually takes a few days of development, and connecting a headless CMS with an editor adds more.' },
      { q: 'Can Thomas Osayi add a blog to my existing site?', a: 'Yes, adding a blog with a CMS or admin editor fits the Full Custom Build package from $1,200 over 21 days, and a simpler setup can be part of a Business Site from $450.' },
    ],
    sources: [
      { title: 'URL structure best practices for Google Search', publisher: 'Google Search Central', url: 'https://developers.google.com/search/docs/crawling-indexing/url-structure' },
      { title: 'How to use markdown and MDX in Next.js', publisher: 'Next.js Docs', url: 'https://nextjs.org/docs/app/guides/mdx' },
      { title: 'Wix Blog: About blog web addresses (URLs)', publisher: 'Wix Help Center', url: 'https://support.wix.com/en/article/blog-post-web-addresses-urls-in-the-new-wix-blog' },
      { title: 'Add, edit, and publish blog posts', publisher: 'Squarespace Help Center', url: 'https://support.squarespace.com/hc/en-us/articles/206543727-Blogging-with-Squarespace' },
      { title: 'Create a static front page', publisher: 'WordPress.org Documentation', url: 'https://wordpress.org/documentation/article/create-a-static-front-page/' },
    ],
    body: `You already have a website, and now you want a blog on it. Maybe a customer asked a question you keep answering by email, maybe you read that content helps search, or maybe a competitor keeps showing up in Google for questions you could answer better. Whatever the reason, the mechanics are simpler than most people expect, and the decisions that matter are the ones you make before the first post goes live.
This guide is the how. If you are still deciding whether a blog is worth your time at all, read "Should my business website have a blog?" first, then come back here. Below I cover where the blog should live, how to add it on Wix, Squarespace, WordPress or a custom Next.js site, the URL and SEO setup I use, and what it costs.
## Where should a blog live on an existing website?
A blog should live in a subfolder of the domain you already have, like yourdomain.com/blog, not on a subdomain or a separate site.
There are three common setups, and they behave very differently in practice:
- Subfolder: yourdomain.com/blog/post-name. The blog shares your domain, your header and footer, your analytics property and your sitemap. Readers move from a post to a service page without noticing they changed sections.
- Subdomain: blog.yourdomain.com/post-name. Usually a separate platform with its own design and settings. People pick this when their site builder makes blogging awkward, but you end up maintaining two sites.
- Separate site: a Medium publication or a free blogging platform. Easy to start, but the content and the audience it attracts sit on someone else's domain.
A subdomain is not forbidden, and some large companies run them well. For a small business, though, the practical costs pile up: a second set of navigation to keep in sync, a second place to set titles and descriptions, and visitors landing on a page that feels disconnected from the business. I default to a subfolder unless there is a technical reason it cannot work.
> If your current platform makes a subfolder blog painful, that is usually a sign the platform is the problem, not the blog location.
## How do you add a blog on Wix, Squarespace or WordPress?
On all three builders you add a blog page from the editor in a few minutes, and the real work is the settings around it.
### Wix
Wix adds a blog through its Blog app. The detail to know before you publish is the URL pattern: according to the Wix Help Center, post addresses include a "post" prefix (yourdomain.com/post/post-title), and that prefix can be renamed but not removed. Decide on it early, because renaming it later changes every post URL.
### Squarespace
In version 7.1 you open the Pages panel, click the plus icon, and choose Blog under Showcase, then pick a layout. Each post has its own settings for the URL slug, an excerpt, and an SEO section with an SEO title and SEO description. Squarespace also lets you schedule posts, which is useful if you write in batches.
### WordPress
WordPress is a blogging engine at heart. If your homepage is already a normal page, create an empty page called Blog, then go to Settings, Reading, choose "A static page" under "Your homepage displays", and set Blog as the Posts page. Install one SEO plugin to manage titles and descriptions, and set permalinks to use the post name rather than dates or IDs.
On any of these, add the blog to your main navigation or footer right away. A blog that is only reachable from a sitemap is a blog nobody reads.
## How do you add a blog to a custom Next.js site?
On a custom Next.js site you add a blog route, a post template and a content source, and the content source is the real decision.
### MDX files in the repository
The Next.js docs describe this setup: install @next/mdx with @mdx-js/loader, @mdx-js/react and @types/mdx, add mdx to pageExtensions in next.config.mjs, and create an mdx-components.tsx file, which the App Router requires. Posts are files in the repo, so publishing is a commit. One detail people miss: @next/mdx does not support frontmatter by default, so you either export a metadata object from each file or add a plugin like remark-frontmatter.
Best for: a founder or developer who is comfortable in a code editor. Cheapest to run, fastest to load.
### A headless CMS
The content lives in a hosted CMS, and the site fetches it at build time or on request. Writers get an editor screen with images, drafts and scheduling, and nobody touches code to publish.
Best for: a team where the person writing is not the person who maintains the site. More setup, and you need a way to rebuild or revalidate pages when a post is published.
### Typed data files
My own site's blog works this way: each post is an object in a TypeScript file with a title, description, date, FAQs, sources and body, and a single template renders all of them. It keeps every post consistent and makes it impossible to publish a post without a meta description.
For a business site with a shared editor, I usually recommend the headless CMS route. For a solo founder who writes in markdown anyway, MDX is hard to beat.
## What URL structure should a new blog use?
Use short, readable, hyphenated slugs under a single /blog/ folder, with no dates, IDs or category folders in the path.
Google's own URL structure guidance recommends readable words rather than long ID numbers, hyphens rather than underscores between words, and trimming unnecessary parameters. It also notes that URL paths are case sensitive, so pick lowercase and stick with it.
A pattern that holds up for years:
- yourdomain.com/blog for the index of posts
- yourdomain.com/blog/how-long-does-a-kitchen-remodel-take for a post
What I avoid:
- Dates in the path (/2026/12/post-name). They make an updated post look stale and lock you into a format.
- Category folders (/blog/tips/post-name). The day you recategorize, every URL changes.
- Slugs that are the full title. Six words is usually plenty.
If you are moving an older blog into the new structure, every old URL needs a 301 redirect to its new home. That is the same job I describe in "How to move from Wix or Squarespace without losing your Google rankings", and it is far easier to do once, at the start, than to fix later.
## What SEO setup does a new blog need on day one?
Each post needs a unique title, a meta description, one clear heading structure and a place in your sitemap, and the blog as a whole needs to be crawlable.
My launch checklist for any new blog:
- A title tag under about 60 characters that says what the post answers, separate from any longer on-page headline if needed.
- A meta description that summarizes the answer in one or two sentences.
- One H1 per post, then H2 sections for the main questions.
- Descriptive alt text on images that show something real, and compressed image files.
- Posts included in the sitemap automatically, with a last-modified date that changes only when the content does.
- Article structured data with the author and dates, which most builders and SEO plugins add for you and which takes a few lines in a custom template.
- An author box that says who wrote it and why they know the topic.
- Open Graph tags so the post shows a proper preview when shared.
After launch, check the new section in Google Search Console. The Pages report will show whether posts are being indexed, and the Performance report will show which questions start bringing impressions.
## How should the blog connect to the rest of your site?
The blog should send readers toward the pages that make you money, through natural mentions in the text and one clear call to action per post.
This is where most small business blogs fail. They attract visitors to an answer, and then the visitor leaves because nothing points anywhere useful. Three habits fix that:
- Every post mentions the related service page by name in the text, where it actually helps the reader.
- Every post ends with a short, specific next step, like a quote form or booking link, not a generic "contact us".
- Service pages mention the two or three posts that answer the questions buyers ask before they call.
A good model is a guides section that sits alongside the services it supports. On Artistic Printing, a commercial printer in Los Angeles whose site and quote tools I built, the printing guides sit as their own content hub, and the quote request is always one step away.
![The printing guides content hub on the Artistic Printing site, with the quote request a click away](/shots/artistic-guides.jpg)
Keep the blog in the same design as the rest of the site. If a post looks like it belongs to another company, readers treat it that way.
## What does it cost and how long does it take to add a blog?
On a website builder, adding a blog costs nothing extra on most plans and takes an afternoon; on a custom site, expect a few days of development for a solid setup.
Rough ranges from my own work:
- Builder sites: free to add, and a few hours to set up the page, navigation, URL pattern and SEO fields for the first post.
- Custom site with MDX or typed files: a post template, index page, metadata, structured data and sitemap entries usually take two to four days.
- Custom site with a headless CMS: add time for content models, the editor setup, image handling and rebuilds on publish. This is the kind of work in my Full Custom Build package, from $1,200 over 21 days, which covers multi-page sites with a CMS or admin tools.
If you are getting a new small site anyway, a Business Site from $450 over 14 days covers up to five pages with local SEO, and a simple blog setup can be planned into that scope.
The ongoing cost is the writing. Budget a few hours per post if you write it yourself, and keep a short list of questions customers actually ask. Use the website cost calculator on my site if you want a ballpark for the full project before you talk to anyone.
## What does this look like for a real business?
Here is an illustration with a made-up business, so you can see the order of operations.
Picture a two-person bathroom remodeling company in Pasadena with a five-page site on a custom stack. Customers keep asking the same four things: how long a remodel takes, whether permits are needed, what a walk-in shower costs, and how to pick tile. Here is how I would add the blog:
- Day one: add /blog and /blog/[slug] routes, a post template matching the existing design, and the blog link in the header and footer.
- Day two: wire metadata, Article structured data, Open Graph images and sitemap entries, then test that a draft post never appears publicly.
- Day three: publish the first two posts, each answering one question, each mentioning the bathroom remodeling service page and ending with the estimate form.
- Week two onward: one post every two weeks, checked in Search Console after a month.
Nothing about this is complicated. What makes it work is that every step is decided before the first post, so nothing needs to be renamed or redirected later.
## The bottom line
Adding a blog to an existing website is mostly a setup problem, not a technical one. Put it in a subfolder on your current domain, choose a content source that matches who will write, fix the URL pattern before you publish, set titles, descriptions and sitemap entries for every post, and make sure each post points to the service it supports. Do those things once and the blog becomes part of your site instead of a separate project. If you want help setting it up on a custom site, that is work I do, and I am happy to look at what you have first.`,
  },
  {
    slug: 'is-squarespace-good-for-seo',
    title: 'Is Squarespace good for SEO? What it handles, where it limits you, and what to set up',
    description: 'Is Squarespace good for SEO? What it does automatically, the SEO panel and page settings, slugs, URL mappings, the sitemap, speed, and its real limits.',
    date: d,
    keywords: ['is Squarespace good for SEO', 'Squarespace SEO', 'Squarespace SEO settings', 'Squarespace URL mappings', 'Squarespace sitemap'],
    service: 'nextjs-website-development',
    shortAnswer: "Yes, Squarespace is good enough for SEO for most small businesses: it generates a sitemap, adds free SSL, marks up content with structured data and gives every page an SEO title, description and slug. Its limits show up in control rather than basics, such as a sitemap and page code you cannot edit and redirects that only work for deleted pages.",
    takeaways: [
      'Squarespace builds and updates sitemap.xml for you, usually within an hour of a change, but you cannot edit it.',
      'Each page has an SEO tab with SEO Title, SEO Description and Hide Page from Search Results, while the URL slug lives under the General tab.',
      'Redirects go in Developer tools, URL mappings, in the format /old-url -> /new-url 301, and only work when the old page is deleted or disabled.',
      'There is a Crawlers setting that can block known AI crawlers, so check it if you want to appear in AI answers.',
      'Rankings on Squarespace depend far more on your content, local signals and site speed choices than on the platform itself.',
    ],
    faqs: [
      { q: 'Does Squarespace create a sitemap automatically?', a: 'Yes, every public Squarespace site has a sitemap at /sitemap.xml that updates when you add or remove content, though you cannot edit it by hand.' },
      { q: 'Can you do 301 redirects on Squarespace?', a: 'Yes, you add them in Developer tools under URL mappings using lines like /old-url -> /new-url 301, and the old page must be deleted or disabled for the redirect to work.' },
      { q: 'Is Squarespace better than Wix for SEO?', a: 'Both cover the basics a small business needs, so the better choice usually depends on design preference and the specific limits that matter to you, such as URL patterns or redirect handling.' },
      { q: 'Why is my Squarespace site not showing up on Google?', a: 'The usual causes are a site that is still private or on a trial, pages hidden from search, or too little time since launch, and verifying the site in Google Search Console helps you see which of these it is.' },
      { q: 'When should a Squarespace site move to a custom build?', a: 'When you need control Squarespace does not give, such as editable code, custom data or complex features, a custom build like Thomas Osayi\'s Business Site from $450 or Full Custom Build from $1,200 can make sense.' },
    ],
    sources: [
      { title: 'SEO checklist', publisher: 'Squarespace Help Center', url: 'https://support.squarespace.com/hc/en-us/articles/360002090267-SEO-checklist' },
      { title: 'View your site map', publisher: 'Squarespace Help Center', url: 'https://support.squarespace.com/hc/en-us/articles/206543547-View-your-site-map' },
      { title: 'URL mappings', publisher: 'Squarespace Help Center', url: 'https://support.squarespace.com/hc/en-us/articles/205815308-URL-mappings' },
      { title: 'Page settings', publisher: 'Squarespace Help Center', url: 'https://support.squarespace.com/hc/en-us/articles/206543657-Page-settings' },
      { title: 'Optimize your site for AI-powered search engines', publisher: 'Squarespace Help Center', url: 'https://support.squarespace.com/hc/en-us/articles/38299115788813-Optimize-your-site-for-AI-powered-search-engines' },
    ],
    body: `Squarespace has a reputation problem with SEO that is mostly out of date. Years ago people complained about missing settings and messy code. Today most of the basics are handled, and the honest question is not whether Squarespace can rank, but which of its limits will matter for your business.
I build custom sites, so I have no reason to oversell Squarespace, and no reason to knock it either. I read through Squarespace's current help documentation for this post, and everything below about its settings comes from those pages at the time of writing. If you are weighing Wix instead, "Is Wix good for SEO?" covers that platform separately, because the two have different strengths and different gaps.
## Is Squarespace good for SEO in 2026?
Yes, for most small businesses Squarespace is good enough for SEO, because it covers the technical basics automatically and gives you the fields you need to do the rest.
Here is what that means in practice. Squarespace says on its SEO features page that it generates and links a sitemap.xml, that content, blog posts and events are marked up with structured data by default, and that connected domains get free SSL certificates. Its SEO checklist says all Squarespace sites are built for clean indexing by search engines. Those are the things a beginner tends to get wrong on a self-built WordPress site, and Squarespace takes them off your plate.
What Squarespace does not do is make you rank. Search results for a local plumber, a therapist or a bakery are decided mostly by whether your pages answer what people search for, whether your Google Business Profile is complete, whether other sites mention you, and whether pages load quickly on a phone. Squarespace does not stop you from doing any of that.
So the platform is rarely the reason a Squarespace site does not rank. The more common reasons are thin pages, generic titles like "Services", and no content beyond the five pages the template came with.
## What SEO does Squarespace handle automatically?
Squarespace automatically handles the sitemap, SSL, structured data for common content types, and readable URLs for pages and collection items.
The sitemap details are worth knowing. According to the Squarespace help page on site maps:
- It lives at yourdomain.com/sitemap.xml and only loads when the site is public, not on trials or private sites.
- It updates when you add or remove content, usually within an hour, though it can take up to 24 hours.
- It includes all pages, pages in dropdowns and image metadata.
- It excludes disabled pages, pages hidden from search, password-protected pages, old URLs used in redirects, and content inside code or embed blocks.
- You cannot edit it.
That last point about code and embed blocks matters more than it sounds. If your menu, pricing or booking details live inside an embedded widget, that text is not something Squarespace lists or treats as page content. Put the important words on the page itself.
## Where are the SEO settings in Squarespace?
The main SEO settings sit on each page's SEO tab, with the site-wide title and description in the SEO panel and the URL slug on the page's General tab.
To reach a page's settings on a computer, open the Pages panel, hover over the page and click the gear icon. The SEO tab has four parts:
- SEO Title, which appears in search results and the browser tab.
- SEO Description, the meta description that may show under the title in results.
- Hide Page from Search Results, which keeps a page public but asks search engines not to show it.
- Search Results Preview, so you can see roughly how it will look.
The URL slug sits under the General tab, not the SEO tab, which trips people up. Blog posts, products and events have their own SEO title and description fields in their item settings.
Squarespace's own checklist suggests a site title under 60 characters and SEO descriptions of 50 to 300 characters, unique for each page. I aim for descriptions around 140 to 160 characters so they are less likely to be cut off.
> Change the SEO Title on every page before launch. "About" and "Services" tell Google nothing; "Wedding florist in Long Beach" tells it exactly what the page is for.
## How do URL slugs and redirects work on Squarespace?
You set slugs per page or per item, and you redirect old URLs with URL mappings, which only take effect when the old page no longer exists.
URL mappings live in the Developer tools panel. Each line follows the same format, an old path, an arrow made of a hyphen and a greater-than sign, the new path and the type, like /old-services -> /services 301. Squarespace documents several rules that are easy to miss:
- A redirect only works if the source page is deleted or disabled. You cannot point a live page somewhere else.
- The field is capped at 400 KB, which Squarespace says is usually about 2,500 lines.
- Rules run top to bottom, so put specific rules above broader ones.
- You cannot redirect away from the homepage, and you cannot redirect image or file URLs.
- The [name] variable redirects every item in a collection at once, such as /blog/[name] -> /posts/[name] 301.
- Capitalization must match the original URL.
For a small site, 2,500 lines is plenty. Where these rules hurt is migrations: if you are moving a large old site with file downloads or parameter-based URLs onto Squarespace, some of those cannot be mapped. "How to move from Wix or Squarespace without losing your Google rankings" walks through migration planning in the other direction.
## Is Squarespace good for blogging and SEO content?
Yes, Squarespace's blog is solid for SEO content, with per-post SEO fields, custom slugs, excerpts, categories, tags and scheduling.
Each blog post has its own URL slug, an SEO title and SEO description, an excerpt, tags and categories, and a featured image. You can schedule posts, which makes it realistic to write four posts in one sitting and release them over a month.
Two habits make a Squarespace blog work much better:
- Give every post a focused slug. Squarespace builds one from the title, and long titles make long, clumsy slugs. Shorten them before publishing.
- Mention your service pages in the text. Squarespace will not do internal linking for you, and a blog that never points to what you sell does not produce leads.
Categories and tags are useful for readers, but I would not build an SEO strategy around tag pages. Write fewer, better posts, each answering one question a customer actually asks. "How to add a blog to an existing website" covers URL patterns and launch checks that apply here too.
## Is Squarespace fast enough for good rankings?
Squarespace can be fast enough, but its speed depends heavily on your template choices, image sizes and how many third-party scripts you add.
You do not control the hosting or the core code, so the levers you have are content choices. The Squarespace SEO checklist recommends keeping images under 500 KB and total page size under 5 MB. In my experience the things that slow Squarespace pages are:
- Full-width hero videos and large background images on the homepage.
- Several embedded widgets, such as review feeds, chat bubbles and booking iframes, each loading their own scripts.
- Fonts loaded in many weights.
- Long pages with dozens of image blocks above the fold.
Run your homepage and one service page through PageSpeed Insights on the mobile setting. If you want to understand what the numbers mean before you start cutting things, "PageSpeed Insights score explained" breaks down the score, and "Why is my website slow?" covers the usual causes and fixes.
## What are the real SEO limits of Squarespace?
The real limits are about control: you cannot edit the sitemap or page source, redirects have constraints, and advanced structured data or custom features need workarounds.
In plain terms, here is what you give up:
- No editing the sitemap or the generated source code, according to Squarespace's own help page.
- Redirects only for deleted or disabled pages, no redirects from the homepage or for files, and most rules cannot include query strings.
- Structured data limited to what Squarespace adds for its content types. Custom schema means pasting code into injection areas, which is fiddly to maintain.
- Custom functionality, like a quote calculator tied to your pricing, a client portal or a database-driven directory, sits outside what the platform is built for.
There is also a newer setting to check. Under Settings, Crawlers, Squarespace has a checkbox labeled "Block known artificial intelligence crawlers". Squarespace's own article on AI-powered search says that if your content is blocked from crawlers, it is unlikely to appear in those results. If you want to be cited in AI answers, make sure that box reflects what you actually want.
## Should you stay on Squarespace or move to a custom site?
Stay on Squarespace if your site is mainly pages, a blog and a contact or booking link; consider a custom build when you need features or control the platform cannot give you.
Stay if:
- Your business is local and your site is under about 20 pages.
- You want to edit text and photos yourself without a developer.
- Your growth plan is content, reviews and your Google Business Profile.
Consider moving if:
- You need custom tools, like instant quotes, ordering, client logins or an admin dashboard.
- Third-party embeds are slowing every page and you cannot remove them.
- You are planning a large content program with hundreds of pages and need full control of templates and structured data.
If you do move, my Business Site package starts at $450 over 14 days for up to five pages with local SEO, and the Full Custom Build starts at $1,200 over 21 days for multi-page sites with custom features and a CMS. The website cost calculator on my site gives a quick ballpark.
## The bottom line
Squarespace is good for SEO in the ways most small businesses need: automatic sitemap, SSL, structured data for common content, and SEO fields on every page and post. Its limits are about control rather than capability, so check them against your plans. Rename your SEO titles, write real descriptions, keep important text out of embeds, watch your image sizes, check the Crawlers setting, and publish content that answers actual customer questions. That will do more for your rankings than switching platforms ever will.`,
  },
  {
    slug: 'pagespeed-insights-score-explained',
    title: 'PageSpeed Insights score explained: lab vs field data and what actually matters',
    description: 'PageSpeed Insights score explained: lab vs field data, CrUX, the four Lighthouse categories, LCP, INP and CLS thresholds, why mobile scores lower, and fixes.',
    date: d,
    keywords: ['PageSpeed Insights score explained', 'PageSpeed Insights lab vs field data', 'why is my mobile PageSpeed score low', 'Lighthouse performance score weights', 'Core Web Vitals assessment'],
    service: 'nextjs-website-development',
    shortAnswer: "PageSpeed Insights shows two different things: field data from real Chrome users over the last 28 days, which decides whether you pass Core Web Vitals, and a 0 to 100 Lighthouse lab score from one simulated page load. The field data is what reflects real visitors; the lab score is a debugging tool that varies between runs and is harsher on mobile.",
    takeaways: [
      'The top section of PageSpeed Insights is real user field data from CrUX over 28 days, and the 0 to 100 score below it is a single simulated lab test.',
      'Core Web Vitals pass when LCP, INP and CLS are all Good at the 75th percentile: LCP up to 2.5 seconds, INP up to 200 milliseconds, CLS up to 0.1.',
      'The Lighthouse performance score weights Total Blocking Time 30 percent, LCP 25 percent, CLS 25 percent, and FCP and Speed Index 10 percent each.',
      'Mobile scores are lower because the lab test emulates a mid-tier phone on a mobile network.',
      'Chasing a perfect 100 rarely matters; fixing the specific metric that fails for real users does.',
    ],
    faqs: [
      { q: 'What is a good PageSpeed Insights score?', a: 'A lab performance score of 90 to 100 is labeled Good, 50 to 89 Needs Improvement and 0 to 49 Poor, but passing the Core Web Vitals assessment in the field data matters more than the number.' },
      { q: 'Why is my PageSpeed score different every time I run it?', a: 'Lab scores vary because of changing ads or A/B tests, network routing, the test location and other conditions, so compare several runs rather than reacting to one.' },
      { q: 'Why does PageSpeed Insights say there is no field data?', a: 'Field data needs enough real Chrome visits; when a page has too few, PageSpeed Insights falls back to data for the whole origin, and when the origin has too few it shows none.' },
      { q: 'Does the PageSpeed score affect Google rankings?', a: 'The 0 to 100 lab score itself is a diagnostic, while the real user experience behind Core Web Vitals is what matters, and content relevance still matters far more than speed.' },
      { q: 'Can Thomas Osayi fix a low PageSpeed score?', a: 'Yes, performance work fits his Business Site package from $450 for small sites or a Full Custom Build from $1,200 when the site needs rebuilding on a faster stack.' },
    ],
    sources: [
      { title: 'About PageSpeed Insights', publisher: 'Google for Developers', url: 'https://developers.google.com/speed/docs/insights/v5/about' },
      { title: 'Lighthouse performance scoring', publisher: 'Chrome for Developers', url: 'https://developer.chrome.com/docs/lighthouse/performance/performance-scoring' },
      { title: 'How to view Chrome UX Report data on PageSpeed Insights', publisher: 'Chrome for Developers', url: 'https://developer.chrome.com/docs/crux/guides/pagespeed-insights' },
      { title: 'Document does not have a meta description (Lighthouse SEO audits)', publisher: 'Chrome for Developers', url: 'https://developer.chrome.com/docs/lighthouse/seo/meta-description' },
    ],
    body: `Someone runs your site through PageSpeed Insights, sees a 42 in red, and suddenly you are being told your website is broken. I get sent these screenshots more than almost anything else. Sometimes the site really does have a problem. Often the number is being read wrong, because the page shows two different kinds of data and most people only look at the big circle.
This post explains what each part of a PageSpeed Insights report means, using Google's own documentation for the numbers, so you can tell a real problem from a noisy test. If you want the plain-English version of the metrics themselves, "Core Web Vitals explained for small business owners" covers them, and if you already know your site is slow and want causes and fixes, "Why is my website slow?" is the better read.
## What does a PageSpeed Insights report actually show?
A PageSpeed Insights report shows two separate things: real user field data at the top, and a simulated Lighthouse lab test with the 0 to 100 score below it.
According to Google's About PageSpeed Insights page:
- Field data comes from the Chrome User Experience Report, known as CrUX. It is anonymized data from real Chrome users who visited the page, covering the previous 28 days, across all kinds of devices and connections.
- Lab data comes from Lighthouse loading the page once, on one simulated device, with fixed network conditions. It is useful for debugging but can miss real-world problems.
The top section of the report is the field data. That is the part that tells you whether actual visitors have a good experience. The big circular score further down is the lab result, and it is the one people screenshot.
Field data and lab data can disagree completely. A page can score 55 in the lab and still pass Core Web Vitals for real users, because most visitors are on faster phones and connections than the lab simulates. The opposite also happens: a page scores 95 in the lab but real users on older phones struggle with slow interactions the lab never triggered.
## What is CrUX and why does field data sometimes say "no data"?
CrUX is Google's dataset of real Chrome user experiences, and PageSpeed Insights only shows it when a page or site has enough visits to report.
Google's documentation describes a fallback order. If the specific URL has enough data, you see URL-level field data. If not, PageSpeed Insights shows origin-level data, which covers all pages on your domain combined. If the origin does not have enough data either, you see no field data at all. A URL also needs to be public and indexable to have CrUX data.
This explains a common confusion. A small local business site with modest traffic will often show either the origin summary or nothing. That does not mean something is wrong; it just means there are not enough Chrome visits for Google to report. In that case, the lab data is all you have, and you should read it as a rough guide rather than a verdict.
It also explains why fixes take time to show. Field data is a rolling 28-day window, so a change you deploy today shifts the numbers gradually over the following four weeks.
## What are the Core Web Vitals thresholds?
Core Web Vitals pass when Largest Contentful Paint, Interaction to Next Paint and Cumulative Layout Shift are all in the Good range at the 75th percentile of real visits.
These are the thresholds Google lists on the PageSpeed Insights documentation:
- Largest Contentful Paint (LCP): Good up to 2.5 seconds, Needs Improvement up to 4 seconds, Poor above 4 seconds. It measures when the main content appears.
- Interaction to Next Paint (INP): Good up to 200 milliseconds, Needs Improvement up to 500 milliseconds, Poor above that. It measures how quickly the page responds to taps and clicks.
- Cumulative Layout Shift (CLS): Good up to 0.1, Needs Improvement up to 0.25, Poor above that. It measures how much the layout jumps around.
The 75th percentile part matters. It means three out of four visits need to hit the Good threshold, so the assessment reflects the slower end of your audience, not the average.
PageSpeed Insights also shows First Contentful Paint (Good up to 1.8 seconds) and Time to First Byte (Good up to 800 milliseconds, labeled experimental). These are not part of the pass or fail, but they help diagnose why LCP is slow.
If INP does not have enough data, Google says the page can still pass on LCP and CLS alone.
## How is the 0 to 100 performance score calculated?
The performance score is a weighted blend of five lab metrics, with Total Blocking Time, LCP and CLS making up 80 percent of it.
The Lighthouse performance scoring documentation lists the current weights:
- Total Blocking Time: 30 percent
- Largest Contentful Paint: 25 percent
- Cumulative Layout Shift: 25 percent
- First Contentful Paint: 10 percent
- Speed Index: 10 percent
Each metric is converted to a 0 to 100 value on a curve, then the weights combine them. The color bands are 0 to 49 red for Poor, 50 to 89 orange for Needs Improvement, and 90 to 100 green for Good.
Notice that INP is not in the lab score. Lab tests do not click anything, so Lighthouse uses Total Blocking Time, which measures how long the main thread is busy with JavaScript during load, as a stand-in for responsiveness. That is why heavy scripts drag the lab score down so hard: TBT carries the single biggest weight.
> If your score is low, open the metric list before the suggestions. One red metric with a big weight usually explains most of the gap, and that is where to start.
## What are the four Lighthouse categories in the report?
Below performance, Lighthouse scores Accessibility, Best Practices and SEO, and each is a separate 0 to 100 score built from pass or fail checks.
- Performance: the weighted speed score described above.
- Accessibility: checks like image alt text, color contrast, form labels and button names. A high score does not prove a site is accessible, but a low one reliably means there are problems.
- Best Practices: general web hygiene checks, such as whether the page is served over HTTPS.
- SEO: basic technical checks such as whether the page has a meta description, whether it is blocked from indexing, whether robots.txt is valid, whether links have descriptive text and whether the canonical tag is valid.
The SEO score is the one people most often overread. A 100 means the page passes basic technical checks; it says nothing about whether your content answers what people search for, which is what actually decides rankings. I treat these three categories as a checklist to clear, not a goal to optimize.
## Why is my mobile score so much lower than desktop?
Mobile scores are lower because the lab test emulates a mid-tier phone on a mobile network, while the desktop test uses a desktop machine on a wired connection.
Google's documentation says the mobile test simulates a mid-tier Moto G4 on a mobile network. That is deliberately a modest device. JavaScript that runs in a fraction of a second on your laptop takes several times longer on that profile, which inflates Total Blocking Time and pushes LCP later.
The Lighthouse scoring page also notes that desktop has its own scoring curves since version 6, so desktop and mobile scores are not on the same scale. A 95 on desktop and a 60 on mobile is a normal pattern, not a contradiction.
Two more things move the mobile number:
- Test location. Google says lab tests run from a data center in North America, Europe or Asia, which changes network timing.
- Variability. The Lighthouse documentation lists A/B tests, changing ads, network routing, browser extensions and antivirus software as common reasons a score changes between runs.
Run the test three times and look at the middle result before drawing conclusions.
## Which fixes actually move the score?
The fixes that matter most are the ones aimed at whichever metric is failing for real users, and for most small business sites that means images, third-party scripts and layout stability.
Here is how I map common problems to the metric they affect:
- Slow LCP: an oversized hero image or video, images not served in modern formats, slow server response, or a hero that only appears after JavaScript runs. Fix by sizing and compressing the hero, preloading it, and rendering it in the HTML.
- High Total Blocking Time or poor INP: chat widgets, review feeds, tag managers, heatmap tools and large JavaScript bundles. Fix by removing what you do not use and loading the rest after the page is usable.
- High CLS: images without width and height, fonts that swap late, banners and cookie notices that push content down. Fix by reserving space for anything that loads late.
What I usually skip: chasing every item in the Opportunities list. Some suggestions save a few milliseconds and are not worth a day of work.
As an illustration, picture a dental office site scoring 38 on mobile. The metric list shows CLS of 0.02, fine, but TBT is very high. The cause turns out to be a chat widget, a review carousel and two tracking scripts all loading at once. Removing one script and delaying the others until after load would address the biggest-weighted metric without touching the design.
## When is a low score a real problem?
A low score is a real problem when the field data fails Core Web Vitals or when visitors actually notice the slowness, not simply because the lab number is under 90.
I take a report seriously when:
- The field data section says the Core Web Vitals assessment failed.
- LCP is above 4 seconds in field data, because real visitors are waiting a long time for the main content.
- Customers or staff mention the site feels slow on their phones.
I worry much less when the field data passes and only the lab score is orange. In that case, I would fix any obvious issue like an unoptimized hero image and move on to work that brings in customers.
If your site is on a builder and the scripts causing the problem are built into the platform, there is a limit to what you can change. That is one of the situations where a rebuild makes sense. My Business Site package starts at $450 over 14 days for up to five pages, and the Full Custom Build starts at $1,200 over 21 days for larger sites.
## The bottom line
PageSpeed Insights is two reports in one. The field data at the top tells you whether real visitors have a good experience over the last 28 days, and that is what Core Web Vitals pass or fail is based on. The 0 to 100 score is one simulated test on a modest phone, weighted heavily toward Total Blocking Time, LCP and CLS, and it will vary between runs. Read the field data first, find the one metric that is failing, fix its specific cause, and give it four weeks to show up. A perfect 100 is nice; passing for real users is what counts.`,
  },
  {
    slug: 'live-chat-vs-contact-form',
    title: 'Live chat vs contact form: which should a small business website use?',
    description: 'Live chat vs contact form for a small business site: contact forms, staffed chat, AI chatbots and click to text or call compared on cost, effort and fit.',
    date: d,
    keywords: ['live chat vs contact form', 'contact form or live chat', 'live chat for small business website', 'click to text button website', 'Tidio vs tawk.to vs Crisp'],
    service: 'nextjs-website-development',
    shortAnswer: "Most small business websites should start with a well-built contact or quote form plus tap to call and tap to text links, and add live chat only when someone can actually answer it during business hours. An AI chatbot is a separate decision that works best for businesses with many repeat questions.",
    takeaways: [
      'A contact form is the cheapest, most reliable way to capture leads, as long as it is short, fast and actually delivers to an inbox you check.',
      'Live chat only helps when a person answers quickly; an unanswered chat bubble is worse than no chat at all.',
      'At the time of writing, tawk.to is free for core chat, Crisp has a free plan for 2 agents, and Tidio has a free plan with 50 conversations a month.',
      'Tap to call and tap to text links cost nothing and suit local service businesses where customers prefer their phone.',
      'Every chat widget adds JavaScript to every page, so weigh the speed cost before installing one.',
    ],
    faqs: [
      { q: 'Is live chat better than a contact form?', a: 'Live chat is better only when someone can reply within minutes; for most small businesses a short contact form with fast email follow-up captures more usable leads with less effort.' },
      { q: 'Is there a free live chat for a website?', a: 'Yes, at the time of writing tawk.to offers free core live chat, and Crisp and Tidio both have free plans with limits on agents or conversations.' },
      { q: 'Does live chat slow down a website?', a: 'Chat widgets load extra JavaScript on every page, which can hurt mobile performance scores, so load them after the page is usable or only on the pages that need them.' },
      { q: 'Should I use an AI chatbot instead of live chat?', a: 'An AI chatbot suits businesses with many repeat questions and clear written answers, while human chat suits higher-value conversations where trust matters more than speed.' },
      { q: 'Can Thomas Osayi build a contact or quote form for my site?', a: 'Yes, a booking or quote form is part of his Business Site package from $450 over 14 days, which covers up to five pages with local SEO.' },
    ],
    sources: [
      { title: 'Tidio pricing: plans, prices and add-ons', publisher: 'Tidio Help Center', url: 'https://help.tidio.com/articles/pricing/' },
      { title: 'Crisp pricing', publisher: 'Crisp', url: 'https://crisp.chat/pricing' },
      { title: 'Why is tawk.to free? (pricing)', publisher: 'tawk.to', url: 'https://www.tawk.to/pricing/' },
    ],
    body: `Every small business owner I build for eventually asks some version of this: should we have a chat bubble in the corner, or is the contact form enough? It sounds like a design question, but it is really a staffing question. The right answer depends less on which tool is better and more on who will answer, how fast, and what your customers are trying to do when they reach out.
Below I compare the four realistic options: a contact or quote form, live chat staffed by people, an AI chatbot, and tap to text or call. If you are specifically weighing an AI bot, "AI chatbot for a small business website: should you add one, and how to do it right" goes deep on that one option. This post is the wider comparison, and it covers how the options fit together. Vendor prices here come from each company's pricing page at the time of writing.
## Is live chat better than a contact form?
Live chat is better than a contact form only when someone can reply within a few minutes; otherwise a good form captures more leads with less stress.
The appeal of chat is speed. A visitor asks, gets an answer, and books while they are still interested. But that only works if a person is there. When nobody answers, the visitor waits, gets nothing, and leaves with a worse impression than if the site had simply said "We reply within one business day".
A contact form sets an honest expectation and gives you structured information: name, contact details, what they need, and any details you ask for. That makes follow-up faster and more consistent, especially for quote-based businesses.
So the useful question is not which is better in general. It is this: during the hours people visit your site, can you reliably answer a chat within a couple of minutes? If yes, chat can help. If not, put your effort into the form and a quick reply habit.
## What are the options, and how do they compare?
There are four practical ways for visitors to reach a small business through its website, and each fits a different kind of business.
### Contact or quote form
Best for: almost every business, and especially service businesses that need details before they can quote.
Cost range: free on website builders; on a custom site, part of the build. A booking or quote form is included in my Business Site package from $450.
Pros: structured information, works when you are busy or closed, no extra scripts on every page, easy to route to email or a CRM.
Cons: slower conversation, and a broken form silently loses leads. Test it monthly.
### Live chat answered by people
Best for: businesses with someone at a desk during opening hours, such as a clinic front desk, a shop, or a sales team.
Cost range: free to modest at the time of writing. tawk.to says its core chat is free, with $29 a month to remove its branding. Crisp has a free plan with 2 agent seats, and paid plans from $45 a month per workspace. Tidio has a free plan with 50 conversations a month, and its human-only Starter plan is $29 a month for 100 conversations.
Pros: immediate answers, good for questions that block a purchase, chat apps send phone notifications.
Cons: needs coverage, adds JavaScript to every page, and unanswered chats hurt trust.
### AI chatbot
Best for: businesses with lots of repeat questions that have clear, written answers, like hours, pricing ranges, policies and service areas.
Cost range: at the time of writing, Tidio's Starter plan with its Lyro AI is $39 a month for 50 conversations, tawk.to lists AI Assist from $29 a month, and Crisp's paid plans include AI credits starting with $5 on Mini.
Pros: answers at any hour, handles the same question the hundredth time without fatigue.
Cons: can give wrong answers if your content is thin, needs a clear handoff to a person, and costs scale with conversation volume.
### Tap to text or call
Best for: local service businesses where customers prefer their phone, such as trades, salons and restaurants.
Cost range: free. A tel: or sms: link is one line of HTML.
Pros: zero speed cost, uses the channel customers already trust, messages land on a device you already carry.
Cons: no structured details, conversations live in someone's personal phone unless you use a business line, harder to track.
## When does live chat make sense for a small business?
Live chat makes sense when someone can answer within minutes during the hours your visitors arrive, and when the questions it would catch are blocking sales.
Signs it is worth trying:
- You get repeated phone calls asking the same pre-purchase questions.
- Visitors browse pricing or product pages and leave without contacting you.
- Someone on your team is at a computer or has their phone handy during business hours.
- Your product or service has details that are easy to clarify in a sentence or two.
Signs it will not work:
- You are a solo operator who is on job sites all day.
- Most of your leads need a site visit or measurements before you can say anything useful.
- You would need to turn the widget off half the time.
If you try chat, set office hours in the tool so the widget switches to a message form when nobody is available. Check that your tool has an away or offline mode that collects a message, because that one setting prevents most of the bad experiences.
> Before installing a chat widget, decide who answers it, on which device, and by when. If you cannot name the person, you are not ready for live chat.
## How do contact forms lose leads, and how do you fix them?
Contact forms lose leads by being too long, by failing silently, and by sending replies nobody sees for days.
The fixes are simple:
- Ask only what you need to reply well. Name, email or phone, and one or two questions specific to your service.
- Send the submission to an inbox you check daily, and copy it to a second address.
- Show a clear confirmation message that says when you will reply.
- Stop spam with a honeypot field or a challenge like Turnstile instead of a frustrating puzzle. "How to stop contact form spam" covers the options.
- Test the form after every site change. "Contact form not sending email" walks through why forms quietly break.
A strong example is a dedicated contact page with every way to reach the business in one place. On the Artistic Printing site I built, the contact page shows the address, phone, email and hours together, with the quote request one step away for anyone who needs pricing.
![The Artistic Printing contact page with address, phone, email and hours in one place](/shots/artistic-contact.jpg)
## Is an AI chatbot a replacement for live chat?
An AI chatbot is not a straight replacement for live chat; it is a way to answer routine questions automatically, and it still needs a path to a human.
The difference is who is accountable for the answer. With live chat a person on your team answers; with an AI bot, the software writes the reply from your content, which means your content has to be accurate and complete. If your site does not state your service area or cancellation policy clearly, the bot will either guess or say it does not know.
Where AI works well is volume. A business that gets dozens of "are you open Sunday" and "do you take insurance" questions a week can save real time. Where it works poorly is anything high-stakes, emotional or regulated, like health, legal matters or large custom quotes.
If you go this way, keep the handoff obvious: a "talk to a person" option that collects contact details and routes to the same inbox as your form.
## Do chat widgets slow down a website?
Yes, chat widgets add third-party JavaScript to every page they load on, which can measurably slow mobile pages.
Most widgets load a script, then a frame, then fonts and icons, before the bubble appears. On a modest phone that work competes with your own page for the main thread, which shows up as higher Total Blocking Time in PageSpeed Insights. "PageSpeed Insights score explained" explains why that metric carries so much weight.
Ways to keep the cost down:
- Load the widget after the page is usable, or only after the visitor scrolls or taps a button.
- Show the chat only on pages where questions block a decision, like pricing or product pages, not on blog posts.
- Remove any widget you are not answering. An unused chat is pure cost.
Tap to call and tap to text links have no speed cost at all, which is one reason I add them to almost every local business site I build.
## Which option should you choose?
Choose based on who will answer and how your customers prefer to reach you, and combine options rather than picking only one.
My honest recommendations by type of business:
- Solo service provider or trades: a short quote form plus tap to call and tap to text. Skip live chat.
- Appointment businesses like salons, studios and clinics: online booking first, a contact form for questions, tap to call. Add chat only if the front desk can answer it. On Astiglow, a waxing studio site I built, the booking flow itself does most of the work, because the visitor picks a service and sees the price before they ever need to ask.
- Shops and ecommerce: live chat during business hours can help on product and checkout pages, with offline messages after hours.
- Businesses with heavy repeat questions: an AI chatbot trained on clear content, with a human handoff and the same follow-up inbox as the form.
- Regulated or sensitive services: a careful form and phone first. Be cautious about what any chat tool collects. This is general information, not legal advice.
![Step one of the Astiglow booking flow, where visitors choose a service and see prices](/shots/astiglow-book.jpg)
## The bottom line
A contact form and a live chat are not rivals so much as tools for different staffing situations. Start with a short, tested contact or quote form and tap to call and text links, because they work when you are busy and cost almost nothing. Add live chat only when someone can answer within minutes, and set it to fall back to a message form when nobody is around. Treat an AI chatbot as a separate project for businesses with many repeat questions. Whatever you choose, the follow-up speed matters more than the widget.`,
  },
];
