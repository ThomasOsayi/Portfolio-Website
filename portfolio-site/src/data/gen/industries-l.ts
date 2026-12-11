// Industry pages, generated batch L (Dec 11 2026).
import type { Industry } from '../landing';

export const industriesGenL: Industry[] = [
  {
    slug: 'mortgage-brokers',
    name: 'Mortgage brokers and loan officers',
    noun: 'mortgage business',
    h1: 'Mortgage broker websites that earn trust and protect borrower data',
    metaTitle: 'Mortgage Broker & Loan Officer Website Design | NMLS-Ready Sites | Thomas Osayi',
    description: 'Websites for mortgage brokers and loan officers: NMLS and DRE numbers shown correctly, careful rate language, secure lead forms and a clear path from first visit to application.',
    intro: 'A borrower looking at your site is about to make the biggest financial decision of their year, and they are comparing you with two or three other names a realtor gave them. They want to know who you are, what loans you do, whether you are licensed and how to start without handing over their life story to a stranger. A mortgage website has to answer those questions, show the identifiers regulators expect, talk about rates without tripping advertising rules and treat every lead form like the sensitive financial record it is.',
    mustHaves: [
      { title: 'NMLS and license numbers where people look', text: 'Your NMLS ID and, in California, your DRE or DFPI license details in the footer of every page and on each loan officer profile, with a pointer to NMLS Consumer Access so borrowers can check you.' },
      { title: 'Loan programs explained in plain language', text: 'Purchase, refinance, FHA, VA, jumbo or non-QM, each with who it fits and what documents to expect, without promising a rate or an approval.' },
      { title: 'Rate language that follows Regulation Z', text: 'If a page states a rate, it states the APR. If it mentions a payment amount or loan term, it carries the full disclosures, or it leaves those numbers out.' },
      { title: 'A short, secure first contact form', text: 'Name, contact details, loan purpose and timeline first. Income, Social Security numbers and documents belong in your loan origination system or a secure portal, not a website form that lands in email.' },
      { title: 'Real people with real profiles', text: 'Each loan officer with a photo, NMLS ID, languages spoken and the areas they lend in, so a borrower can pick a person rather than a logo.' },
    ],
    mistakes: [
      'An NMLS ID that appears on the homepage but not on loan officer pages or landing pages built for ads',
      'Rate teasers and "low monthly payment" banners with no APR or required disclosures',
      'A pre-qualification form that asks for a Social Security number and sends it by plain email',
      'Stock photos of handshakes instead of the actual team a borrower will talk to',
    ],
    related: ['guardian-mindcare', 'artistic-printing'],
    service: 'nextjs-website-development',
    packageHint: 'Most broker and loan officer sites fit the Business Site package from $450, with program pages, team profiles, a short lead form and local SEO. Individual landing pages for each loan officer, a calculator, CRM integration or a secure document portal make it a Full Custom Build from $1,200.',
    faqs: [
      { q: 'Does a California mortgage ad have to show an NMLS ID?', a: 'California Business and Professions Code section 10235.5 says a real estate licensee or mortgage loan originator may not place a loan advertisement disseminated primarily in California unless it discloses the DRE license number and the NMLS unique identifier. This is general information, not legal advice.' },
      { q: 'What does the federal SAFE Act rule say about unique identifiers?', a: 'For registered loan originators at banks and credit unions, Regulation G (12 CFR 1007.105) requires the originator to give the unique identifier on request, before acting as an originator and in the initial written communication, including electronic ones.' },
      { q: 'Can I put a mortgage rate on my website?', a: 'Regulation Z says an advertisement that states a rate must state it as an annual percentage rate, using that term. Stating a payment amount, a number of payments or a repayment period also triggers extra disclosures.' },
      { q: 'Do mortgage brokers have to follow the FTC Safeguards Rule?', a: 'The FTC lists mortgage brokers among the financial institutions covered by the Safeguards Rule, which requires a written information security program, encryption and multi-factor authentication for systems holding customer information.' },
      { q: 'Should a mortgage website collect Social Security numbers?', a: 'A public marketing form rarely needs one. Keep the first form short and collect sensitive details later in your loan origination system or a secure application portal.' },
      { q: 'What does a mortgage broker website cost with Thomas Osayi?', a: 'Most broker sites fit the Business Site package from $450, and sites with per-officer landing pages, CRM integration or a secure portal start at $1,200 as a Full Custom Build.' },
    ],
    guide: `A mortgage website does two jobs at once. It is marketing, so it has to make a nervous borrower feel they found the right person. It is also regulated advertising that collects financial information, so every page, rate and form has rules behind it. Many broker sites get one job right and stumble on the other.
I have not built a site for a mortgage company. The closest work I have done is client intake: the quote request flow for Artistic Printing, a commercial printer, and the intake and role-based access in Guardian MindCare, a therapy practice platform where personal information has to reach only the people allowed to see it. A mortgage site borrows from both: ask for the right details at the right time, and be careful where sensitive data goes.
This page is general information about websites, not legal advice. Have your compliance officer or attorney review your site before it goes live.
## Where do NMLS and license numbers need to appear?
Put your company NMLS ID and each loan officer's NMLS ID on every page that advertises loans, and in California add the state license details that apply to you.
The federal rule depends on where you work. For registered loan originators at banks and credit unions, the CFPB's Regulation G (12 CFR 1007.105) requires the institution to make its originators' unique identifiers available to consumers, and requires each originator to provide the identifier on request, before acting as an originator, and in their initial written communication with a consumer, whether on paper or electronic. State-licensed brokers and lenders follow their own state's rules, which generally reach further.
In California, Business and Professions Code section 10235.5 says a real estate licensee or mortgage loan originator may not place a loan advertisement disseminated primarily in the state unless it discloses the DRE license number and the NMLS unique identifier under which the loan would be made or arranged. If you hold a California Financing Law license through the DFPI, section 1550 of its regulations requires the statement "Loans made or arranged pursuant to a California Financing Law license" in advertising and requires mortgage advertisements to show the unique identifier. That section also allows short electronic ads of 300 characters or fewer to skip the details if they link to a page that has them, which is one more reason your website needs them.
On the build side, I store these as data, not text typed into pages. Each loan officer record holds their NMLS ID and license fields, and the footer, profile and landing pages all pull from it, so one edit updates everything.
> Link the words NMLS Consumer Access in your footer to the public lookup. Borrowers who check you are borrowers who are taking you seriously.
## What should loan officer profiles include?
Each profile should give a real photo, name, NMLS ID, the states they are licensed in, languages spoken and a direct way to reach them.
Borrowers choose people. A profile that says which loans someone focuses on, where they work and how quickly they reply does more than a paragraph about passion for homeownership. Use reviews only if they are real and you have permission.
Profiles also matter for search. Someone typing a loan officer's name after an open house should land on that officer's page, with the NMLS ID and a contact button. If an officer runs their own ads, give them a landing page on your domain with the same identifiers rather than a separate site nobody reviews.
## How can a website talk about rates without breaking Regulation Z?
State rates as an APR, and be careful with any number that triggers more disclosures.
Regulation Z section 1026.24(c) says an advertisement that states a rate of finance charge must state it as an annual percentage rate, using that term, and must say so if the rate may increase after consummation. For closed-end credit, section 1026.24(d) lists triggering terms: the amount or percentage of a down payment, the number of payments or period of repayment, the amount of any payment, and the amount of any finance charge. Use one, and the ad must also disclose the down payment, the terms of repayment and the APR.
That catches more website copy than people expect. A banner saying 30-year fixed, a calculator result shown as an example, or a line like put down just 3 percent can all be triggering terms. The safe pattern is to keep marketing pages about programs and process, and show rates only on a rate page your compliance team owns, with the full disclosures and a date stamp. If your rates come from a pricing engine, the page should show when they were last updated and the assumptions behind them.
## Do mortgage sites need the Equal Housing logo?
Display the Equal Housing Opportunity or Equal Housing Lender logo in the footer, and confirm with compliance which rules apply to your type of company.
The rules differ by charter. For FDIC-supervised banks, 12 CFR 338.3 requires advertisements for loans on dwellings to show that the bank lends without regard to protected characteristics, and says this can be satisfied by including the Equal Housing Lender logotype and legend, or HUD's Equal Housing Opportunity logotype. HUD's poster rule at 24 CFR 110.10 requires people engaged in residential real estate-related transactions to display the fair housing poster at their places of business. Non-bank brokers widely put the Equal Housing Opportunity logo on their sites as well.
On the website, use the official logo file at a readable size with alt text, keep it on every page through the footer, and make sure your copy and photos do not suggest a preference for one kind of borrower.
## What should a mortgage lead form collect?
The first form should collect only what you need to call someone back: name, phone, email, loan purpose, rough price or balance, and timeline.
Long pre-qualification forms look like progress, but they lose people and gather information your website was never built to protect. Income, assets, employer, date of birth, Social Security number and uploaded pay stubs belong in your loan origination system or a dedicated secure portal with logins, not in a form that sends an email to a shared inbox.
A good form also sets expectations: who will contact the borrower, how fast, and that submitting it is not an application and does not pull credit. The confirmation email should repeat that and include the loan officer's NMLS ID. Add spam protection, because fake leads waste officer time.
## How does GLBA affect a mortgage website?
If your site or the tools behind it store customer information, they fall inside the information security program the FTC Safeguards Rule requires.
The FTC lists mortgage brokers among the financial institutions the Safeguards Rule covers. The rule requires a qualified individual to run the program, a written risk assessment, safeguards including encryption of customer information in transit and at rest, multi-factor authentication for anyone accessing customer information, testing, staff training, oversight of service providers and a written incident response plan. A breach involving at least 500 consumers' unencrypted information must be reported to the FTC no later than 30 days after discovery.
For a website, that translates into practical choices:
- HTTPS everywhere, and form submissions stored encrypted, not just emailed
- Admin and CRM logins protected with multi-factor authentication
- A list of every service the form touches, from the host to the email tool, so your service provider oversight is real
- A retention rule, so old leads are deleted instead of sitting forever
- A privacy notice that matches what the site actually collects
## What pages does a mortgage site need?
A home page, one page per loan program, a how it works page, team profiles, a contact page and the required disclosures.
Program pages should explain who each loan fits and the documents to gather, written for a first-time buyer. A how it works page that walks from first call to closing reduces anxiety more than any slogan. A licensing and disclosures page should list your NMLS ID, state licenses and any regulator contact details your states require, linked from the footer. A few guides answering questions you hear every week help search too, as long as they avoid triggering terms.
## The bottom line
A mortgage website works when a borrower can find a real person, verify their license, understand the loan options and start a conversation without exposing their financial life to an email inbox. Get the identifiers onto every page from a single source, keep rates under compliance's control, keep the first form short, and treat the systems behind the form as part of your Safeguards Rule program. Most brokers fit the Business Site package, and per-officer landing pages, CRM integration or a secure portal make it a Full Custom Build. The insurance agencies page covers another licensed financial trade with similar needs.`,
  },
  {
    slug: 'locksmiths',
    name: 'Locksmiths',
    noun: 'locksmith business',
    h1: 'Locksmith websites that prove you are the real local shop',
    metaTitle: 'Locksmith Website Design | Emergency & Local Locksmith Websites | Thomas Osayi',
    description: 'Websites for locksmiths: your license number in every ad, a real address or honest service area, one-tap emergency calls, clear pricing and pages that hold up to Google verification.',
    intro: 'People rarely shop for a locksmith calmly. They are locked out of the car in a parking lot or standing outside their front door at 11 at night, searching on a phone and calling the first number that looks legitimate. That is exactly the moment fake listings and lead brokers exploit. A locksmith website has to win in that moment by looking unmistakably real: a licensed business with a name, a license number, a real location or honest service area, clear prices and a call button that works with one thumb.',
    mustHaves: [
      { title: 'Your license number on every page', text: 'California requires the business name, address or phone, and license number in advertising. I put them in the header or footer of every page so no landing page goes out without them.' },
      { title: 'A one-tap emergency call button', text: 'A sticky call button on phones, with your real local number, and a short line on response times and hours so nobody calls expecting something you cannot do.' },
      { title: 'A real address or an honest service area', text: 'A storefront with its address, hours and photos, or a mobile business with a clear service area page and no fake suite numbers.' },
      { title: 'Prices or price ranges', text: 'A service call fee and typical ranges for lockouts, rekeys and car keys, with what changes the price. Bait pricing is what customers fear most.' },
      { title: 'Proof you are a real person', text: 'Photos of you, your van and your work, your full business name and reviews that mention real neighborhoods.' },
    ],
    mistakes: [
      'A $19 service call headline that turns into a much larger bill at the door',
      'Dozens of city pages that only swap the town name',
      'No license number on the site or in ads',
      'A website and Google Business Profile with different business names, phones or addresses',
    ],
    related: ['fieldops', 'artistic-printing'],
    service: 'nextjs-website-development',
    packageHint: 'Most locksmith sites fit the Business Site package from $450, with service pages, a service area page, click-to-call and a quote form with photo upload, plus local SEO. Online booking for non-emergency work, a dispatch board or a commercial client portal make it a Full Custom Build from $1,200.',
    faqs: [
      { q: 'Does a California locksmith have to show a license number in ads?', a: 'Business and Professions Code section 6980.64 says a licensee\'s advertisement soliciting business must contain the business name, business address or telephone number, and license number as they appear in BSIS records. This is general information, not legal advice.' },
      { q: 'What counts as advertising for a California locksmith?', a: 'Section 6980.64 lists business cards, stationery, brochures, flyers, newsletters, paid media ads and directory or telephone book listings. Treating your website and online ads the same way is the safe reading.' },
      { q: 'What is the fine for leaving the license number out?', a: 'Under section 6980.64, the director may assess a fine of $500 for a first violation and $1,000 for each later violation.' },
      { q: 'Do locksmiths need Google Advanced Verification?', a: 'Google says all locksmith businesses in the US and Canada must pass Advanced Verification to appear in Local Services, and advertisers who must complete it cannot show ads on related searches until it succeeds.' },
      { q: 'How long does Google Advanced Verification take?', a: 'Google\'s help page says verification typically takes 6 to 8 weeks, may include a video call at your business location, and an appeal after a failure typically takes another 6 to 8 weeks.' },
      { q: 'What does a locksmith website cost with Thomas Osayi?', a: 'Most locksmith sites fit the Business Site package from $450, and builds with online booking, dispatch tools or a commercial client portal start at $1,200 as a Full Custom Build.' },
    ],
    guide: `Locksmithing has a trust problem that is not the fault of real locksmiths. For years, search results for locksmith near me have been crowded with listings that are not local businesses at all: call centers that route the job to whoever is free, quote a tiny service fee on the phone and leave the customer with a much bigger bill at the door. Customers have learned to be suspicious. Your website is where you prove you are the other kind of locksmith.
I have not built a site for a locksmith. The closest work I have done is FieldOps, a job scheduling tool with Outlook Calendar sync for field teams, and the quote intake for Artistic Printing, a commercial printer, where each request arrives with what is needed to price it. A locksmith site uses both ideas: get the right job details fast, and hand them to whoever is on the road.
This page is general information, not legal advice. Check the current rules with the Bureau of Security and Investigative Services (BSIS) before you publish.
## What should a locksmith website show in the first five seconds?
Your business name, what you do, where you work and a call button, with your license number visible without scrolling far.
Most visitors are on a phone and in a hurry. The first screen should say something like licensed locksmith in Pasadena and nearby, home, car and business, with a large call button and a smaller request a quote button. Below that, three blocks for the jobs people search most: lockouts, rekeys and lock changes, and car keys.
The details that separate you from a lead broker belong near the top: the full legal business name, the license number, a photo of you or your van, and whether you have a shop customers can visit. A real face and a real van do more than any badge.
## Where does the California locksmith license number need to appear?
On anything that advertises your business, which in practice means every page of your site and every ad.
California Business and Professions Code section 6980.64 says that a licensee's advertisement soliciting business shall contain the business name, the business address or business telephone number, and the license number, as they appear in the bureau's records. It defines advertisement broadly, listing business cards, stationery, brochures, flyers, newsletters, paid media advertisements and directory or telephone book listings. Websites are not named in that list, but a website exists to solicit business, so the safe reading is to treat it as advertising. The director may fine a violation $500 the first time and $1,000 for each one after.
I build the license number into the site's footer and header components so it appears on every page automatically, including landing pages made later for ads. The business name and phone come from the same settings file, so they always match what BSIS has on record. BSIS also requires the license to be conspicuously displayed in each mobile service vehicle, so a photo of your van with the license visible is a nice detail for your about page.
## How does Google verify locksmiths, and how does the site help?
Google requires locksmiths to pass Advanced Verification before their ads appear, and a website that matches your real details makes that process smoother.
Google's help center says all locksmith businesses in the US and Canada must pass Advanced Verification to serve in Local Services, and that advertisers required to complete it cannot have their ads appear on searches related to those services until it succeeds. The request form asks for your Google Ads customer ID, business name, owner, address, phone, website and license details if you have them. Google may also hold a video call in which an agent visually confirms the business exists and its location, and asks you to be at the business location with documents such as your business license. Google says verification typically takes 6 to 8 weeks, and an appeal after a failure typically takes another 6 to 8 weeks.
Your website is part of that evidence. Make sure the name, address, phone and license number on the site match the form and your Google Business Profile exactly, character for character.
> Start Advanced Verification before you plan an ad campaign around a busy season. A 6 to 8 week wait is normal, and a mismatch between your site and your form can add another round.
## Should a mobile locksmith show an address?
Show your address if customers can visit you, and use an honest service area if you work from a van, but never invent an office.
Many genuine locksmiths are mobile. Google Business Profile lets service area businesses hide their address and list the areas they serve, and your website can do the same: a service area page listing the cities and neighborhoods you cover, typical arrival times for each, and a note on areas you serve only for scheduled work. If you have a shop, show it proudly with hours, a photo of the storefront, parking notes and a map.
What hurts trust is the fake address: a virtual office, a suite number at a mailbox store or the address of a random building. Customers check, and Google's verification may include a video call at your location.
## How should emergency calls work on the site?
Make calling one tap from anywhere on a phone, and make the number a real line that reaches you or your dispatcher.
On mobile I use a sticky call bar at the bottom of the screen with the number written out, so people can see it is a local number before they tap. Next to it, state your hours honestly. If you answer at 2 a.m., say so. If after-hours calls cost more, say that too, with the amount or range.
For non-urgent jobs, such as rekeying after a move, a master key system for an office or a safe opening by appointment, offer a short form: address, type of property, the job, a photo of the lock and a preferred time. Photos let you quote accurately and bring the right hardware the first time. Route form requests by text or email to whoever is on call.
## How should locksmiths show prices?
Show a service call fee and realistic ranges for common jobs, and explain what changes the price.
Bait pricing is the single biggest fear customers have in this trade. A clear pricing section answers it: the service call fee, a range for a house lockout, a range for rekeying per cylinder, and a range for car keys by type, with notes on what pushes a job to the top of the range, like high security locks, after-hours calls or smart keys that need programming. Promise a firm quote before any work starts, and keep that promise in your reviews.
## How do you build service area pages without spam?
Write one strong service area page, and add a separate city page only when you have something genuinely different to say about that city.
The old trick of fifty pages that swap in a different town name looks like spam to customers, and Google's spam policies for web search name doorway abuse as a violation. A better approach is one page that lists the areas you serve with arrival times, and city pages only where you have real content: jobs you have done there with photos, the building types common in that area, local reviews, or a second location. Three honest city pages beat fifty thin ones.
## The bottom line
A locksmith website works when a stressed customer can see in seconds that you are a licensed, local business with a real name, a license number, honest prices and a phone that one tap reaches. Keep your details identical across the site, Google Business Profile and your Advanced Verification request, and build service area content that a human would find useful. Most locksmiths fit the Business Site package, and online booking or a dispatch board makes it a Full Custom Build. The website cost calculator gives a rough number for your own shop.`,
  },
];
