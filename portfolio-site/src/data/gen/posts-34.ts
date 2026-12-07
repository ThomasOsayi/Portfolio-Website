// Generated articles, batch 34 (Dec 7 2026). Prices come only from the packages in seo.ts.
import type { Post } from '../seo';

const d = '2026-12-07';

export const postsGen34: Post[] = [
  {
    slug: 'is-wix-good-for-seo',
    title: 'Is Wix good for SEO? An honest answer for small business owners',
    description: 'Is Wix good for SEO in 2026? What Wix now does well (SSR, sitemaps, redirects, structured data), where it limits a business, and when to stay or move.',
    date: d,
    keywords: ['is Wix good for SEO', 'Wix SEO limitations', 'Wix vs custom website SEO', 'Wix blog URL prefix', 'should I leave Wix'],
    service: 'nextjs-website-development',
    shortAnswer: 'Yes, Wix is good enough for SEO for most small local businesses: it renders pages on the server, builds your sitemap, lets you edit titles, URLs, canonicals and robots.txt, and has a redirect manager. Its limits show up as you grow: page weight from apps, fixed URL prefixes on blog posts, and no way to export the site and host it elsewhere.',
    takeaways: [
      'Wix is no longer the SEO problem it was ten years ago, because pages are server-side rendered and the core settings are editable.',
      'Rankings on Wix depend far more on your content, Google Business Profile and reviews than on the platform itself.',
      'The real limits are page weight from stacked apps, blog posts that must sit under a prefix like /post/, and lock-in, since a Wix site cannot be hosted anywhere else.',
      'Stay on Wix if you have a simple local site that ranks; consider moving when you need content at scale, custom tools or speed you cannot get from the editor.',
    ],
    faqs: [
      { q: 'Does Google rank Wix sites lower?', a: 'No, Google does not penalize a site for being built on Wix; it ranks pages on content, relevance, links and page experience, whatever built them.' },
      { q: 'Can I change the /post/ part of Wix blog URLs?', a: 'You can rename the post prefix in Wix, but you cannot remove it entirely, and it cannot match your main blog page slug.' },
      { q: 'Can I export my Wix site to another host?', a: 'No, Wix says its sites must be hosted on Wix servers, so leaving means rebuilding the site and redirecting the old URLs.' },
      { q: 'Is Wix or WordPress better for SEO?', a: 'Either can rank well; WordPress gives more control and portability, while Wix is simpler to run, so the better choice depends on how much you plan to publish and customize.' },
      { q: 'What does it cost to move from Wix to a custom site with Thomas Osayi?', a: 'Most small business moves fit the Business Site package from $450 over about 14 days, including page-by-page redirects so existing rankings carry over.' },
    ],
    sources: [
      { title: 'Technical SEO on Wix', publisher: 'Wix', url: 'https://www.wix.com/about/wix-seo/technical-seo' },
      { title: 'Wix Blog: About Blog Web Addresses (URLs)', publisher: 'Wix Help Center', url: 'https://support.wix.com/en/article/wix-blog-about-blog-post-web-addresses-urls' },
      { title: 'Exporting or Embedding Your Wix Site Elsewhere', publisher: 'Wix Help Center', url: 'https://support.wix.com/en/article/exporting-or-embedding-your-wix-site-elsewhere' },
      { title: 'Customizing your Page URL Structure in SEO Settings', publisher: 'Wix Help Center', url: 'https://support.wix.com/en/article/customizing-your-pages-url-structure-in-seo-settings' },
    ],
    body: `Every few weeks a business owner asks me some version of "is Wix bad for SEO?" Usually they read an old forum thread or an agency told them their site will never rank until it is rebuilt. The honest answer is more boring and more useful: Wix fixed most of its old SEO problems years ago, and for a lot of small businesses it is perfectly fine. It does have real limits, though, and they matter more the bigger your plans are.
In this post I will go through what Wix does well right now, where it holds a business back, and how I decide whether a client should stay on Wix or move. I build custom sites in Next.js, so I have a bias toward code, and I will try to be fair about it. If you are already leaning toward leaving, my post "How to move from Wix or Squarespace without losing your Google rankings" covers the migration itself, and "Next.js vs Webflow vs Wix: which is right for your business site?" compares the three platforms more broadly.
## Is Wix actually good for SEO in 2026?
Yes, Wix is good enough for SEO for most small local businesses, as long as you fill in the settings and publish useful content.
The reputation comes from the early days, when Wix sites leaned on JavaScript and Flash, and search engines struggled to read them. That is history. Wix states that the SEO infrastructure of all Wix sites is based on server-side rendering, which means Google receives real HTML with your headings and text in it, the same way it would from a WordPress or Next.js site.
On top of that, the basics a small business needs are all there and editable: page titles and meta descriptions, URL slugs, image alt text, a sitemap, robots.txt, canonical tags and permanent redirects. For a plumber, a salon or a dentist trying to rank for "service plus city", those settings plus a strong Google Business Profile and real reviews do most of the work.
So if your Wix site is not ranking, the platform is rarely the first suspect. The usual causes are thin service pages, no location signals, missing titles, a new domain with no links, or a competitor who simply has more reviews and better content. Fix those first.
## Which SEO features does Wix handle well?
Wix handles the technical foundations well and automatically, which is exactly what a non-technical owner needs.
Here is what Wix documents on its technical SEO page at the time of writing:
- Server-side rendering for all sites, so content is in the HTML Google crawls.
- An XML sitemap that Wix creates and maintains at /sitemap.xml.
- Structured data added automatically to dynamic pages such as products, events and blog posts, with the option to override it or add your own.
- Editable URL slugs and customizable URL structure in SEO settings.
- A 301 redirect manager, including bulk import of up to 500 URLs at once.
- An editable robots.txt file.
- Self-referencing canonical tags by default, customizable per page.
- Automatic image conversion to WebP with compression.
That list covers the things I see go wrong most often on hand-built sites: a missing sitemap, broken canonicals, or no way to redirect old pages. On Wix, an owner cannot easily break them, and that is a real advantage. A custom site gives you full control, but full control also means someone has to set all of this up correctly, which is why it is part of every site I build.
## Where does Wix limit a business that wants to grow in search?
Wix limits you in three places: page weight and speed, URL structure for blogs and stores, and lock-in.
None of these stop a five-page local site from ranking. They start to bite when search becomes a main source of leads and you want to publish a lot, build custom tools, or squeeze every bit of speed out of the site. I will take them one at a time below, because each one has a different fix and a different cost.
A useful way to think about it: Wix gives you a good floor and a fixed ceiling. The floor is high, because you cannot forget the sitemap or ship broken HTML. The ceiling is fixed, because you can only do what the editor and the app market allow. A coded site has a lower floor (it can be built badly) and no ceiling. Most small businesses never reach the Wix ceiling. Businesses that compete on content, on many service and location pages, or on custom features eventually do.
> Before blaming the platform, open Google Search Console and look at Pages and Performance. If pages are indexed and getting impressions but sitting on page two, the problem is content and authority, not Wix.
## Is Wix slow, and does speed hurt rankings?
A plain Wix site can be reasonably fast, but sites that stack many apps, animations and embeds often end up heavy, and that can hurt Core Web Vitals.
Wix says the share of its sites with good scores on all three Core Web Vitals has grown a lot over the years, according to Google's Chrome UX Report. That is a claim about Wix sites on average, not a promise about yours. Your own score depends on what you add: every chat widget, review carousel, booking app, popup and background video ships its own scripts.
Speed is one signal among many, and Google has been clear that great content on a slower page can still outrank a fast page with nothing useful on it. Where speed matters most is conversions on mobile. A visitor on a phone with a weak signal who waits several seconds for a hero video will leave before they ever see your phone number.
### How to check it on your own site
- Run your homepage and your top service page through PageSpeed Insights and look at the field data section, which reflects real visitors.
- Remove apps you no longer use, since each one can add scripts to every page.
- Replace autoplay background video with a compressed image.
- Keep fonts to two families.
On a custom Next.js site I control exactly which scripts load and when, which is the main speed difference. It is a real gain, but only worth paying for if speed is actually costing you leads.
## What are the URL and blog limits on Wix?
Wix blog posts must live under a prefix such as /post/, and while you can rename that prefix, you cannot remove it or make posts sit directly under your blog page slug.
According to Wix's help center, the default post address is sitename.com/post/post-title. You can rename "post" to something else that is not already used, but Wix says it is not possible to remove the prefix entirely, and the post prefix cannot match the blog page slug. So sitename.com/blog/post-title, the structure most sites use, is not possible. Wix lists that as a feature request.
Does that hurt rankings? Not directly. Google does not care much whether a post lives at /post/ or /blog/. Where it matters is in two situations:
- Migrations. If you move to Wix from another platform, or away from Wix later, every post URL changes and needs a 301 redirect. Wix's bulk redirect tool helps on the way in.
- Site structure. On a content-heavy site, I like URLs that reflect the topic hierarchy (for example /services/ and /guides/ grouped by subject). Wix gives you some URL customization for pages in SEO settings, but dynamic pages and apps follow their own patterns.
For a business publishing one post a month, this is a cosmetic issue. For a business planning hundreds of guides and location pages, it is one reason a custom build pays off.
## Can you leave Wix later without losing everything?
You can leave Wix, but you cannot take the site with you: Wix states that sites must be hosted on its servers and that the platform does not support external hosting.
That is the lock-in most owners do not think about on day one. Your design, layout and app setup cannot be exported as code. If you move, the site gets rebuilt and every old URL gets redirected to its new address. Your domain is portable, though: you can connect a domain bought elsewhere or move it away later.
This matters for SEO because your rankings are attached to URLs and content, not to the platform. A careful move keeps the content, maps every old URL to a new one with a 301 redirect, and keeps titles and headings close to what was ranking. A careless move (new URLs with no redirects, deleted pages, a changed domain) is how businesses lose half their traffic overnight.
If you think you will outgrow Wix in a year or two, that is worth weighing before you invest in hundreds of blog posts there. Every post you publish becomes another URL to redirect later. It is not a reason to panic, just a reason to plan.
## When should you stay on Wix and when should you move?
Stay on Wix if your site is simple, you edit it yourself, and it already brings in calls; move when you need content at scale, custom features, or speed and structure the editor cannot give you.
### Stay on Wix if
- You have a local service business with under about ten pages and a working Google Business Profile.
- You update the site yourself and like the editor.
- Your leads come mainly from Maps, referrals and reviews, not from blog content.
- Your site already ranks for your main "service plus city" searches.
### Consider moving if
- You plan to publish many service, location or guide pages and want full control of the structure.
- You need a custom tool, such as a quote calculator, a client portal or online ordering, that apps cannot do well.
- Your mobile speed is poor even after removing apps, and you see visitors bouncing.
- You want to own your code and host it anywhere.
For an illustration, picture a two-person landscaping company with a six-page Wix site that ranks in the map pack for its town. Moving would cost money and add risk for almost no gain. Now picture a home inspection company that wants a page for every inspection type in fifteen nearby cities, plus an online quote tool. That business will fight the editor every week, and a custom build makes sense.
## What would moving to a custom site cost?
A custom replacement for a typical small business Wix site costs from $450 with me, and larger sites with custom tools start at $1,200.
Here is how my packages map to common Wix situations:
- Starter Site from $150 (7 days): a fast one-page site, fine if your Wix site is really a single landing page.
- Business Site from $450 (14 days): up to five pages, a booking or quote form and local SEO setup, including redirects from every old Wix URL.
- Full Custom Build from $1,200 (21 days): multi-page sites with custom features, a CMS or admin tools, for businesses that want to publish at scale.
Remember to compare against what you pay Wix each year in plan and app fees, because hosting a Next.js site on Vercel can cost little or nothing for a small business. My website cost calculator gives a rough estimate for your own feature list. The bigger cost of moving is the risk to rankings, which is why I treat the redirect map as the most important deliverable of any migration, not an afterthought.
## The bottom line
Wix is good enough for SEO for most small businesses, and if your Wix site is not ranking, the cause is almost always content, reviews or authority rather than the platform. Fill in every title and description, write real service pages, keep apps to a minimum and connect Search Console.
Wix becomes a constraint when search turns into a main growth channel: when you want hundreds of pages in a structure you control, custom tools, tight speed, or the freedom to host your code anywhere. If that is where you are heading, plan the move early and do it with a full redirect map, and your rankings will come with you.`,
  },
  {
    slug: 'accessibility-overlays-vs-real-fixes',
    title: 'Do accessibility overlays work? Overlays vs real fixes vs a rebuild',
    description: 'Do accessibility overlays work? An honest comparison of overlay widgets, manual remediation and a rebuild: costs, pros, cons and what the FTC said in 2025.',
    date: d,
    keywords: ['do accessibility overlays work', 'accessibility overlay vs manual remediation', 'accessibility widget lawsuit', 'accessiBe FTC order', 'website accessibility remediation cost'],
    service: 'nextjs-website-development',
    shortAnswer: 'Accessibility overlays do not reliably make a website accessible or compliant, because they cannot fix most problems in the underlying code, and in 2025 the FTC finalized an order requiring accessiBe to pay $1 million over claims that its widget could make any site WCAG compliant. Fixing the code itself, or rebuilding a site that cannot be fixed, is what actually helps disabled users.',
    takeaways: [
      'An overlay is a script that adds a toolbar and tries to patch a page at load time; it does not change the source code where most accessibility problems live.',
      'The FTC finalized an order in April 2025 requiring accessiBe to pay $1 million and barring it from claiming its automated tools make any site WCAG compliant without evidence.',
      'UsableNet reported lawsuits against companies using accessibility widgets in every month of the first half of 2025.',
      'Manual remediation of the actual code is the right fix for most sites, and a rebuild only makes sense when the site is old, built on a closed template, or due for replacement anyway.',
    ],
    faqs: [
      { q: 'Will an accessibility widget protect me from an ADA lawsuit?', a: 'No widget can guarantee that, and published lawsuit tracking shows businesses being sued while an overlay was installed; this is general information, not legal advice.' },
      { q: 'What did the FTC say about accessiBe?', a: 'In April 2025 the FTC finalized an order requiring accessiBe to pay $1 million over claims that its accessWidget could make any website WCAG compliant and over reviews presented as independent without disclosing connections.' },
      { q: 'What is manual accessibility remediation?', a: 'It means a developer finds accessibility problems through automated scans and hands-on keyboard and screen reader testing, then fixes them in the site templates and content.' },
      { q: 'Should I remove my accessibility overlay?', a: 'Many accessibility practitioners recommend it, since overlays can interfere with the screen readers and settings disabled visitors already use, but fix the underlying issues at the same time.' },
      { q: 'Can Thomas Osayi fix accessibility issues on my site?', a: 'Yes, accessibility fixes on a small site often fit the Business Site package from $450, or a rebuild with accessibility built in under the Full Custom Build from $1,200.' },
    ],
    sources: [
      { title: 'FTC Approves Final Order Requiring accessiBe to Pay $1 Million', publisher: 'Federal Trade Commission', url: 'https://ftc.gov/news-events/news/press-releases/2025/04/ftc-approves-final-order-requiring-accessibe-pay-1-million' },
      { title: '2025 Midyear Accessibility Lawsuit Report', publisher: 'UsableNet', url: 'https://blog.usablenet.com/2025-midyear-accessibility-lawsuit-report-key-legal-trends' },
      { title: 'Overlay Fact Sheet', publisher: 'Overlay Fact Sheet project', url: 'https://overlayfactsheet.com/' },
    ],
    body: `If you have looked into making your website accessible, you have almost certainly seen the pitch: add one line of code, get a little accessibility icon in the corner, and your site is compliant. It is a tempting offer for a small business that just got a scary letter or simply wants to do the right thing without a big project. I get asked about these widgets often, so here is a straight comparison of the three real options: an overlay, fixing the code you have, or rebuilding.
This is general information from a developer, not legal advice. If you have received a demand letter, talk to a lawyer first, and read my post "Got an ADA website demand letter? What a small business should do next". If you want the fundamentals of what accessible means, start with "Website accessibility basics for small businesses".
## Do accessibility overlays work?
No, overlays do not reliably make a site accessible, because most accessibility problems live in the source code and a script that runs on top of the page cannot fix them dependably.
An overlay is a JavaScript widget. When the page loads, it adds a toolbar (bigger text, contrast modes, a "stop animations" switch) and tries to detect and patch problems automatically: guessing alt text for images, adding labels to form fields, adjusting headings. Some of that can help a little. The problem is the guessing.
Think about what a blind visitor using a screen reader actually needs. They need buttons that are real buttons, menus they can open with a keyboard, form errors announced when they happen, and images described in a way that matches what the image means on that page. An automated script can see that an image has no alt text. It cannot know that the photo is your team at last year's charity run, or that the icon next to "Book now" is decorative. It cannot rebuild a custom dropdown that never worked with a keyboard.
Many disabled users already have their own tools: screen readers, browser zoom, high contrast settings. A common complaint in the Overlay Fact Sheet, an open statement signed by accessibility practitioners, is that overlays can interfere with those tools instead of helping.
## What did the FTC decide about accessiBe in 2025?
In April 2025 the FTC finalized an order requiring accessiBe, one of the best-known overlay companies, to pay $1 million over deceptive claims about its product.
According to the FTC press release, the agency alleged that accessiBe claimed its accessWidget plug-in could make any website compliant with WCAG, the Web Content Accessibility Guidelines, when it did not make all customer sites compliant. The FTC also alleged that accessiBe formatted third-party articles and reviews to look like independent opinions without disclosing its material connections to the reviewers.
Under the order, accessiBe may not claim that its automated products can make any website WCAG compliant, or keep it compliant over time, unless it has evidence to back that up. It also may not misrepresent reviews or endorsers as independent.
I mention this not to single out one company but because it is the clearest official statement on the core question. A federal regulator looked at the promise "one line of code makes you compliant" and treated it as a claim that needs proof. That should make any business owner skeptical of the same promise from anyone.
## Do overlays prevent ADA lawsuits?
There is no evidence that an overlay prevents lawsuits, and published lawsuit tracking shows companies being sued while a widget was installed.
UsableNet, which tracks digital accessibility lawsuits in the United States, reported 2,019 digital accessibility lawsuits filed in the first half of 2025 and wrote that plaintiffs filed lawsuits against companies using widgets every month in that period. UsableNet sells accessibility services, so read its reports with that in mind, but the court filings it counts are public.
The reason is simple. Testers and plaintiffs check whether a site works with a keyboard and a screen reader. If the checkout button cannot be reached by keyboard, a toolbar in the corner does not change that. In some complaints, the overlay itself is cited as a barrier.
Again, I am a developer, not a lawyer. Whether your business has legal exposure depends on your situation and jurisdiction, and a lawyer is the right person to judge that. What I can say from the technical side is that the only reliable way to reduce barriers is to remove them in the code.
## How do overlays, manual remediation and a rebuild compare?
Overlays are cheap and fast but do not fix the code; manual remediation fixes the real problems on the site you have; a rebuild makes sense only when the current site cannot reasonably be fixed.
### Overlay widget
Best for: honestly, almost no one as a main strategy. At most, a stopgap while real fixes are underway, and even then many practitioners advise against it.
Cost range: typically a monthly or yearly subscription. Prices vary by vendor and site size, so check current pricing directly.
Pros:
- Installs in minutes with one script tag.
- Gives visitors a visible settings panel.
Cons:
- Does not change the underlying HTML, so keyboard traps, unlabeled controls and broken custom components remain.
- Automated alt text and labels are guesses and can be wrong.
- Can conflict with screen readers and settings disabled users already rely on.
- Creates a false sense of being done.
### Manual remediation
Best for: most small business sites that are reasonably modern and that you plan to keep.
Cost range: depends on the size of the site and how it was built. With me, a small site often fits within the Business Site package from $450, and larger work is scoped individually.
Pros:
- Fixes the actual barriers in templates and content.
- Improvements usually help SEO and usability too: real headings, alt text, labeled forms.
- You own the result; nothing to subscribe to.
Cons:
- Takes real hours of testing and fixing.
- Needs follow-through when new content is added.
### Rebuild
Best for: very old sites, sites on closed templates you cannot edit, or sites you were going to replace anyway.
Cost range: from $450 for a five-page Business Site, from $1,200 for a Full Custom Build with custom features.
Pros:
- Accessibility built in from the start: semantic HTML, keyboard support, contrast and focus styles.
- A chance to fix speed, mobile layout and SEO at the same time.
Cons:
- Bigger project and bigger budget.
- Needs a careful redirect plan to protect rankings.
## What does real accessibility remediation involve?
Real remediation means testing the site with tools and by hand, then fixing the problems in the code and content where they start.
Here is how I approach it on a small business site:
- Automated scan of every template with a tool like axe or Lighthouse to catch the easy, measurable issues: missing alt text, low contrast, missing form labels, empty links.
- Keyboard-only pass: tab through the whole site, open every menu, submit every form, and check that focus is always visible and never trapped.
- Screen reader pass on the key journeys (homepage, a service page, contact or booking) to hear how headings, buttons and errors are announced.
- Fixes in the templates, so one change repairs every page that uses that component.
- Content fixes: meaningful alt text, descriptive link text instead of "click here", captions for videos.
- A short written summary of what was fixed and what remains, with WCAG 2.2 AA as the target.
Automated tools catch only part of the problems, which is exactly why a human test matters. The keyboard pass alone usually finds the most serious issues, like a booking widget you cannot complete without a mouse.
> If you use third-party embeds such as booking or chat tools, test them too. You cannot fix a vendor's code, but you can choose a vendor whose widget works with a keyboard, or replace it.
## When is a rebuild better than fixing what you have?
A rebuild is better when fixing the current site would cost close to a new one, or when the platform will not let you change the code that needs fixing.
Some signs it is time:
- The site was built many years ago with layouts in tables, text baked into images, or old plugins nobody maintains.
- You are on a template or builder where you cannot change the HTML of key components like the menu or forms.
- The site already has other problems: slow on mobile, poor SEO, out-of-date content.
For an illustration, picture a small physical therapy clinic with a site built on an old theme. The menu only opens on mouse hover, the appointment form is an image with a phone number, and the text is light gray on white. Remediation would mean rewriting most templates anyway. A new five-page site with accessibility built in costs about the same and fixes speed and SEO as a bonus.
On the other hand, a two-year-old site on a modern stack with a handful of issues should almost always be fixed, not replaced.
## How do I keep a site accessible after it is fixed?
You keep it accessible by building checks into how you add content, because most regressions come from new pages, images and embeds, not from the original code.
- Write alt text every time you upload an image, describing what it shows and why it matters on that page.
- Use real headings in order rather than bold text to look like headings.
- Check contrast when changing brand colors.
- Test new embeds with a keyboard before going live.
- Run an automated scan every few months and after any redesign.
- Add an accessibility statement with a way for visitors to report problems, and respond when they do.
On the sites I build, the components themselves (buttons, menus, forms, dialogs) are built to work with keyboards and screen readers, so new pages inherit that. The remaining risk is mostly content, which a short checklist handles.
## The bottom line
Accessibility overlays promise a shortcut that does not exist. They cannot rewrite the code where most barriers live, the FTC has treated "one script makes any site compliant" as a claim that needs proof, and lawsuit tracking shows widgets do not keep businesses out of court.
For most small businesses, the right move is to fix the actual site: scan it, test it with a keyboard and a screen reader, repair the templates and content, and keep a simple checklist for new content. Rebuild only when the current site cannot reasonably be fixed. And if you are facing a legal claim, get legal advice first. This post is general information, not legal advice.`,
  },
  {
    slug: 'calendly-vs-acuity-vs-square-appointments',
    title: 'Calendly vs Acuity vs Square Appointments: which booking tool fits a small service business?',
    description: 'Calendly vs Acuity vs Square Appointments for salons, consultants and studios: current prices, payments, no-show tools, and when a custom booking flow wins.',
    date: d,
    keywords: ['Calendly vs Acuity', 'Calendly vs Acuity vs Square Appointments', 'best booking software for small business', 'Square Appointments pricing', 'Acuity Scheduling pricing'],
    service: 'nextjs-website-development',
    shortAnswer: 'Calendly is best for consultants and sales calls, Acuity is best for service businesses that sell packages, intake forms and paid appointments, and Square Appointments is best for salons and studios that also take payments in person. A custom booking flow makes sense when your services, pricing or rules do not fit any of them.',
    takeaways: [
      'Calendly is built around meetings between people, which makes it great for consultants and weak for menus of services with prices and durations.',
      'Acuity handles service menus, intake forms, packages and deposits, at the time of writing from $16 a month billed annually.',
      'Square Appointments has a free plan for any team size and charges card processing fees, which suits salons and studios already using Square at the counter.',
      'A custom booking flow costs more up front but fits unusual rules, keeps visitors on your site and avoids per-seat fees.',
    ],
    faqs: [
      { q: 'Is Calendly or Acuity better for a salon?', a: 'Acuity is usually the better fit for a salon because it is built around a menu of services with prices, durations, packages and deposits, while Calendly is built around meetings.' },
      { q: 'Is Square Appointments really free?', a: 'At the time of writing Square Appointments has a $0 plan with unlimited staff calendars, and Square earns money from card processing fees on each payment.' },
      { q: 'Can I take deposits with these booking tools?', a: 'Yes, Acuity supports payments and deposits through Stripe, Square, PayPal or Venmo, Square Appointments supports deposits and no-show fees, and Calendly paid plans accept Stripe and PayPal.' },
      { q: 'Can I embed these booking tools on my own website?', a: 'All three can be embedded or linked from a business website, though the booking screens keep the vendor look and layout.' },
      { q: 'How much does a custom booking flow cost with Thomas Osayi?', a: 'A site with a booking form fits the Business Site package from $450, and a fully custom booking system with packages or admin tools fits the Full Custom Build from $1,200.' },
    ],
    sources: [
      { title: 'Calendly pricing plans', publisher: 'Calendly', url: 'https://calendly.com/pricing/plans' },
      { title: 'Acuity Scheduling pricing', publisher: 'Acuity Scheduling', url: 'https://acuityscheduling.com/pricing' },
      { title: 'Square Appointments pricing', publisher: 'Square', url: 'https://squareup.com/us/en/appointments/pricing' },
    ],
    body: `Picking a booking tool sounds like a five-minute decision until you realize the big names were built for very different businesses. Calendly started as a way to stop emailing back and forth about meeting times. Acuity was built for service providers who sell appointments. Square Appointments grew out of a payments company. Each one is excellent for the business it was designed for and awkward for the others.
In this post I compare the three for small service businesses (salons, consultants, studios, coaches, clinics that do not need medical records software), with current prices, the features that actually matter day to day, and when a custom booking flow on your own site is the better call. If you are still deciding whether to embed a tool at all, my post "Online booking for your website: embed a tool or build it custom?" covers that question first.
## Calendly vs Acuity: what is the real difference?
Calendly is built for meetings between people, while Acuity is built for selling services, and that design difference shapes everything else.
In Calendly, the core object is an event type, such as a 30-minute intro call. It shines at checking several calendars, finding open slots, routing leads to the right salesperson and sending a video link. It is the tool consultants, agencies, recruiters and sales teams reach for.
In Acuity, the core object is an appointment type with a price, duration and intake form, inside a menu of services. It handles packages (buy five sessions), gift certificates, memberships, add-ons and deposits. It is closer to what a massage therapist, tutor or photographer needs.
You can bend Calendly into a service menu by making one event type per service, and you can use Acuity for sales calls. But each feels clumsy outside its home turf. A client looking at ten Calendly event links to pick a facial does not have a great experience, and a sales team would miss Calendly routing inside Acuity.
## How much do Calendly, Acuity and Square Appointments cost?
At the time of writing, Calendly is free for one event type and from $10 per seat a month for paid plans, Acuity starts at $16 a month billed annually, and Square Appointments has a free plan plus processing fees.
These are the prices on each vendor's pricing page when I checked:
- Calendly: Free plan with one event type and one calendar connection. Standard listed at $10 per seat per month, Teams at $16 per seat per month, Enterprise from $15,000 a year. Calendly says annual billing saves up to 20 percent.
- Acuity Scheduling: Starter $16 a month billed annually or $20 monthly (one calendar), Standard $27 or $34 (up to six calendars), Premium $55 or $69 (up to 36 calendars). Seven-day free trial.
- Square Appointments: Free $0, Plus $49 a month per location, Premium $149 a month per location, and custom pricing for larger businesses. Card processing on the Free plan is 2.6% plus 15 cents in person and 3.3% plus 30 cents online; Plus and Premium have lower online rates.
Prices change, so confirm on the vendor sites before you commit. The real cost also depends on staff count. Calendly charges per seat, Acuity charges by calendar count, and Square charges per location plus processing, so a five-person salon and a solo coach will see very different totals.
## Which tool is best for each kind of business?
Consultants should pick Calendly, appointment-based service providers should pick Acuity, and salons or studios that take payments in person should look hardest at Square Appointments.
### Calendly
Best for: consultants, coaches doing calls, agencies, sales teams and anyone booking meetings rather than services.
Cost range: free for one event type; paid plans from $10 per seat a month at the time of writing.
Pros:
- Very fast setup and familiar to most clients.
- Strong calendar syncing across several calendars.
- Round-robin and routing on Teams for sales use.
- Stripe and PayPal payments on paid plans.
Cons:
- Not designed for a service menu with many prices and durations.
- No real packages or memberships for service businesses.
- The free plan shows Calendly branding and allows only one event type.
### Acuity Scheduling
Best for: solo practitioners and small teams that sell sessions: massage, tutoring, photography, personal training, lash and brow work.
Cost range: from $16 a month billed annually up to $69 a month billed monthly at the time of writing.
Pros:
- Service menu with prices, durations and custom intake forms.
- Packages, gift certificates and deposits.
- Payments through Stripe, Square, PayPal or Venmo.
Cons:
- The interface feels dated next to newer tools.
- Calendar-count tiers mean growing teams jump plans.
- Booking pages keep the Acuity layout.
### Square Appointments
Best for: salons, barbershops, spas and studios that also sell products or take payments at a counter.
Cost range: $0 to $149 a month per location, plus card processing fees.
Pros:
- Free plan with unlimited staff calendars.
- Connects to Square point of sale, so bookings, payments and product sales live in one place.
- No-show fees and cancellation policies on Plus and Premium, plus deposits and prepayment options.
Cons:
- Processing fees add up at higher volume.
- Most valuable if you already use, or want, Square for payments.
- Customization of the booking page is limited.
## Which one handles no-shows and deposits best?
Square Appointments and Acuity are stronger than Calendly for no-show protection, because both are built around paid appointments.
No-shows are the hidden cost of any appointment business. A missed one-hour slot is lost revenue you cannot resell. The fixes are the same everywhere: reminders, a clear cancellation policy, and money on the line.
- Square Appointments lets you set cancellation windows, require a card at booking and charge the card on file for late cancellations or no-shows (on Plus and Premium at the time of writing), and supports deposits and prepayment.
- Acuity supports payments and deposits at booking on all paid plans, so you can require a deposit for long or high-value services.
- Calendly paid plans can collect payment through Stripe or PayPal, which works for paid consultations, plus customizable reminders.
> Whatever tool you use, put your cancellation policy in plain words on the booking screen and in the confirmation email. Clients accept a deposit far more easily when they saw the rule before they booked.
## Can I use these tools on my own website?
Yes, all three can be linked or embedded on your site, but the booking screens keep the vendor design, and visitors often feel the jump.
The simplest setup is a "Book now" button that opens the tool booking page. Embedding puts the booking widget inside your page, which keeps visitors on your domain but still looks like the vendor product inside a box. Either way, it works and it is what most small businesses should start with.
Two things to watch:
- Speed and layout on mobile. Embedded widgets can be heavy and sometimes do not fit the space well on small screens. Test on your own phone.
- Tracking. If you run ads, you want to know which bookings came from which campaign. Embedded tools vary in how well they pass that data back to your analytics.
For SEO, the booking tool itself does not help you rank. Your service pages do the ranking; the booking tool turns those visitors into appointments. That is why I put the booking button on every service page, not just on a "Book" page.
## When is a custom booking flow worth it?
A custom booking flow is worth it when your services, pricing or rules do not fit an off-the-shelf tool, or when per-seat fees and a vendor look are costing you more than a one-time build.
For Astiglow, a waxing studio, I built online booking and service packages directly into the site. The client picks a service from a menu with prices, chooses a time and books without leaving the studio site, and the packages page sells bundles of sessions.
![The first step of the booking flow I built for Astiglow: choose a service, with prices shown](/shots/astiglow-book.jpg)
Signs you have outgrown the big tools:
- Pricing depends on combinations (add-ons, service areas, group sizes) that the tool cannot express.
- You sell packages or memberships with rules the tool does not support.
- You want the booking flow in your brand, on your domain, with your own analytics.
- Per-seat or per-location fees keep growing with your team.
A custom flow is more work up front, and you take on hosting and maintenance. For a solo coach, Calendly or Acuity is almost always the smarter choice. For a studio with a specific menu and a brand that matters, custom can pay off.
## What does a custom booking setup cost?
With me, a site with a booking or quote form starts at $450, and a fully custom booking system with packages or admin tools starts at $1,200.
- Starter Site from $150 (7 days): a one-page site with a button to your Calendly, Acuity or Square booking page.
- Business Site from $450 (14 days): up to five pages with a booking or quote form and local SEO, including an embedded booking tool styled to fit.
- Full Custom Build from $1,200 (21 days): a booking flow built into the site, with service menus, packages and admin tools, like the Astiglow setup.
As an illustration, a three-chair nail studio on Square Appointments Free pays no subscription, just processing. If it is happy with how booking looks, there is no reason to switch. A yoga studio selling class packs, private sessions and a monthly membership, with prices that change by time of day, is a better custom candidate. My website cost calculator gives a quick estimate for your own feature list.
## The bottom line
Pick by how your business actually books. Calendly is the best choice for meetings and consultations. Acuity is the best fit for solo practitioners and small teams that sell sessions, packages and paid appointments. Square Appointments is hard to beat for salons and studios that already take payments with Square, since the free plan covers unlimited staff.
Start with the tool that fits, link it from every service page, and set a clear no-show policy. Build a custom booking flow only when your rules, pricing or brand truly outgrow the off-the-shelf options.`,
  },
  {
    slug: 'how-to-transfer-a-domain-name',
    title: 'How to transfer a domain to another registrar (without breaking your site or email)',
    description: 'How to transfer a domain to another registrar step by step: unlock, auth code, the 60-day rules, timing, what to back up first, and when to just change DNS.',
    date: d,
    keywords: ['how to transfer a domain to another registrar', 'domain transfer auth code', 'domain transfer 60 day lock', 'how long does a domain transfer take', 'transfer domain vs change nameservers'],
    service: 'nextjs-website-development',
    shortAnswer: 'To transfer a domain to another registrar, back up your DNS records, unlock the domain at your current registrar, request the authorization (EPP) code, start the transfer at the new registrar and pay for it, then approve it. Under ICANN rules the old registrar has five calendar days to respond before the transfer is approved by default, and a completed transfer usually adds one year to the registration.',
    takeaways: [
      'Copy every DNS record before you start, because a transfer that changes nameservers can take your website and email offline if records are missing.',
      'ICANN rules require your registrar to give you the auth code and remove the transfer lock within five calendar days of your request if it has no self-service tool.',
      'A registrar may refuse a transfer within 60 days of initial registration or a previous transfer, and must refuse during the 60-day lock after a change of registrant unless you opted out.',
      'A completed transfer adds one year to the registration, capped at ten years of remaining term.',
      'If you only want your domain to point to a new website host, you usually just change DNS records and do not need to transfer at all.',
    ],
    faqs: [
      { q: 'How long does a domain transfer take?', a: 'Most transfers finish within about a week (Cloudflare, for example, says up to ten days depending on the old registrar), and you can often speed it up by approving the transfer at the old registrar, since ICANN gives that registrar five calendar days to respond.' },
      { q: 'Will my website go down during a domain transfer?', a: 'Not if the DNS records stay the same; downtime happens when nameservers change and the new DNS zone is missing records.' },
      { q: 'Can I transfer a domain I just registered?', a: 'Often not right away, because registrars may deny transfers within 60 days of initial registration, and many do.' },
      { q: 'Do I lose time I already paid for when I transfer?', a: 'No, the remaining registration time carries over and the transfer normally adds one more year, up to a ten-year maximum.' },
      { q: 'Can Thomas Osayi handle my domain and DNS setup?', a: 'Yes, domain connection and DNS setup are included when he builds a site, starting with the Starter Site package from $150.' },
    ],
    sources: [
      { title: 'Transfer Policy (21 February 2024)', publisher: 'ICANN', url: 'https://Icann.Org/resources/pages/transfer-policy-2024-02-21-en' },
      { title: 'FAQs for Registrants: Transferring Your Domain Name', publisher: 'ICANN', url: 'https://www.icann.org/resources/registrars/transfers/name-holder-faqs' },
      { title: 'Transfer your domain to Cloudflare', publisher: 'Cloudflare Docs', url: 'https://developers.cloudflare.com/registrar/domain-transfers/transfer-to-cloudflare' },
      { title: 'Approved Resolutions, Regular Meeting of the ICANN Board, 7 June 2026', publisher: 'ICANN', url: 'https://www.icann.org/en/board-activities-and-meetings/materials/approved-resolutions-regular-meeting-of-the-icann-board-07-06-2026-en' },
    ],
    body: `People usually want to transfer a domain for one of three reasons: renewal prices crept up, they want everything with one company, or a previous web designer registered the domain in their own account and the owner wants control back. All three are good reasons. A transfer is not hard, but it has a few rules and one real trap, which is losing your DNS records and taking email offline for a day.
Here is the process I follow, the ICANN rules behind it, the reasons transfers fail, and the cases where you do not need to transfer at all. If your concern is a domain that already lapsed, read "What happens if my domain expires? Grace periods, redemption and how to get it back" first, since an expired domain needs to be renewed before it can move.
## How do I transfer a domain to another registrar?
You back up your DNS, unlock the domain, get the authorization code, start the transfer at the new registrar, then approve it.
In order:
- Log in at your current registrar and copy every DNS record for the domain (more on this below).
- Confirm the registrant email address on the domain is one you can receive mail at.
- Turn off the transfer lock. Some registrars call it domain lock, registrar lock or transfer protection, and some have more than one lock to switch off.
- Request the authorization code. It is also called an auth code, EPP code or transfer code.
- At the new registrar, start a transfer for the domain, paste the code and pay for the transfer, which usually includes a year of renewal.
- Watch your inbox for an approval or notice email from either registrar, and approve if asked.
- After it completes, confirm the DNS records at the new registrar match what you saved, and turn the transfer lock back on.
For .com, .net and other generic top-level domains, these steps follow ICANN's Transfer Policy, so the process looks similar at every registrar. Country-code domains, like .co.uk or .ca, follow their own registry rules, so check those separately.
## What should I back up before transferring?
Back up every DNS record, because they are what keep your website and email working, and some transfers do not carry them over.
Your DNS records live wherever your nameservers point. If your nameservers are at your current registrar, and you transfer to a new one, the new registrar may or may not copy the zone. If it does not, and the nameservers switch, your site and email can stop resolving.
Save a copy of:
- A and AAAA records for the root domain and www.
- CNAME records, such as www pointing to your host or verification records.
- MX records for email, plus SPF, DKIM and DMARC TXT records.
- Any other TXT records, such as Google Search Console or Microsoft 365 verification.
- SRV records if you use services that need them.
Most registrars have an export button for the zone file. If not, take screenshots of every record. Then, before the transfer finishes, set up the same records at the new DNS provider. Some registrars, like Cloudflare, require the domain to be active on their DNS before you can transfer the registration, which forces you to do this step first.
> If your nameservers point somewhere other than your registrar, such as Cloudflare or your web host, a transfer does not touch your DNS at all. Check your nameservers before you start; it tells you how careful you need to be.
## What are the 60-day transfer rules?
A registrar may refuse a transfer within 60 days of the domain being registered or last transferred, and must refuse during a 60-day lock after a change of registrant unless you opted out.
These come from ICANN's Transfer Policy. In practice:
- New registrations: a registrar may deny a transfer within 60 days of the domain creation date. Many do, so plan to wait two months after buying a domain.
- Recent transfers: a registrar may deny a transfer within 60 days after a previous transfer between registrars.
- Change of registrant: after you change the registrant name, organization or email, the registrar must apply a 60-day transfer lock. You can opt out before making the change if the registrar offers that option, but registrars do not have to.
The third rule catches people. If your old web designer registered the domain in their name, and you change the registrant to yourself first, you may then be stuck for 60 days. Sometimes it is smarter to transfer first and update the registrant at the new registrar, or to ask about the opt-out before you edit anything.
ICANN's Board adopted recommendations from a review of the Transfer Policy in June 2026, including making some optional security locks mandatory. Those changes still need to be implemented, so the current rules apply today, but expect registrars to update their processes over time.
## How long does a domain transfer take?
Most transfers finish within about a week, and you can often make it faster by approving at the old registrar.
The timing comes from the policy. Once the new registrar submits the transfer, the old registrar has five calendar days to respond. If it does not explicitly deny the transfer in that window, the transfer is approved by default. Many registrars send an email that lets you approve right away, which can finish the transfer within hours.
Before that, there is another five-day rule that protects you. If your registrar does not give you a self-service way to unlock the domain and get the auth code, it must provide both within five calendar days of your request.
Cloudflare's documentation, for example, says a transfer can take up to ten days depending on the old registrar, with the pending approval step taking up to five days unless you approve it.
Your site and email keep working the whole time as long as the DNS records stay the same. The registration is just changing hands in the background.
## Do I lose the time I already paid for?
No, the time left on your registration carries over, and a completed transfer adds one year on top.
ICANN's Transfer Policy says a completed transfer adds one year to the registration, but the total remaining term can never exceed ten years. So if your domain has three years left and you transfer, you will end up with four. If it already has ten years left, the extra year cannot be added.
The transfer fee at the new registrar usually pays for that extra year, which is why a transfer costs about the same as a renewal. One edge case: if your domain recently expired and you renewed it during the grace period, the extra year may not be added. Cloudflare recommends waiting at least 45 days after the original expiration date before transferring for this reason.
## Why do domain transfers fail?
Most failures come from a lock still on, a wrong or expired auth code, the 60-day rules, or an email address nobody can access.
The common ones:
- Transfer lock still on. Some registrars have separate domain, transfer and privacy locks; all may need to be off.
- Wrong auth code. Codes are case sensitive and easy to mistype; paste them, and request a new one if it was generated a while ago.
- 60-day restriction. The domain was registered, transferred or had its registrant changed recently.
- Expired domain. Renew it first at the current registrar.
- DNSSEC still active. If you are changing DNS providers too, turn off DNSSEC first and wait before switching nameservers, or the domain can fail to resolve.
- Dead contact email. Notices go to the registrant email, so a defunct address means you never see the approval.
A registrar also cannot hold your domain hostage over unpaid bills for a future period, and a payment dispute is not a valid reason to refuse to unlock the domain or release the code, according to the policy. If a registrar stalls past five days, contact its support in writing and keep a record.
## Do I need to transfer, or just change DNS?
If you only want your domain to point at a new website, you usually just change DNS records or nameservers, and you do not need to transfer the registration.
A domain has two separate jobs. The registrar holds the registration and bills you for renewals. The DNS provider tells the internet where your website and email live. They are often the same company, but they do not have to be. My post "Difference between domain and hosting (plus DNS, website builders and email), explained" goes into this in more detail.
So if you built a new site on Vercel and your domain is at GoDaddy, you can keep it at GoDaddy and just add the records Vercel gives you. I walk through that in "How to connect a GoDaddy domain to Vercel". That change takes minutes, not days, and has none of the 60-day rules.
Transfer the registration when the reason is about the registrar itself: price, consolidating accounts, better security features, or getting control away from someone else. Change DNS when the reason is about where your website is hosted.
As an illustration, picture a bakery with its domain at one registrar, email at Google Workspace and a new site going live. Pointing the domain at the new site only needs two DNS changes. Moving the registration can wait until renewal.
## The bottom line
Transferring a domain is a short process with a few rules: unlock it, get the auth code, start and pay at the new registrar, and approve. The old registrar has five calendar days to respond, the transfer adds a year to your registration, and the 60-day locks after a new registration, a transfer or a registrant change are the most common reason a transfer gets refused.
The step that protects your business is the one people skip: save every DNS record before you start, and confirm they exist at the new provider before nameservers change. And if all you want is to point your domain at a new website, skip the transfer entirely and change the DNS records instead.`,
  },
];
