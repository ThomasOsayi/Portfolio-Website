// Industry pages, generated batch Q (Dec 30 2026).
// Third-party facts (Storable SiteLink and storEDGE, Jackrabbit Dance, Studio Pro, California Business and Professions Code 21700 and following, FTC COPPA guidance) were checked on vendor, statute and government pages at the time of writing.
import type { Industry } from '../landing';

export const industriesGenQ: Industry[] = [
  {
    slug: 'self-storage-facilities',
    name: 'Self storage facilities',
    noun: 'self storage facility',
    h1: 'Self storage websites that show real units, real prices and rent online',
    metaTitle: 'Website for Self Storage Facility | Unit Sizes, Online Rentals & Location SEO | Thomas Osayi',
    description: 'Websites for self storage facilities: unit size guides with prices, online rentals and move-in through storEDGE or SiteLink, gate access info, a page per location and California lien law basics.',
    intro: 'Someone shopping for a storage unit usually has a deadline: a move on Saturday, a lease ending, a remodel starting next week. They search "storage near me", compare three facilities on their phone and rent from the one that shows the unit size, the monthly price and a rent now button without making them call. A self storage website has to do that job for every location you run, pull live availability from your management software, and set up the tenant record correctly from day one, because in California the rental details you collect online are the same details the lien process depends on later.',
    mustHaves: [
      { title: 'A unit size guide with prices', text: 'Every size you rent (5x5, 5x10, 10x10, 10x15, 10x20, 10x30 and parking) with what fits, climate control, floor and drive up access, and the current street or web rate.' },
      { title: 'Rent or reserve online', text: 'A rent now button on each unit that hands off to the online rental or move-in flow in your management software, plus a no payment reservation for people not ready to commit.' },
      { title: 'A page for every location', text: 'Each facility gets its own page with address, gate hours, office hours, a map, nearby neighborhoods and its own unit list, matched to its Google Business Profile.' },
      { title: 'Gate access and security details', text: 'Access hours, how gate codes are issued after move-in, cameras, lighting and whether the office is staffed, written plainly so tenants know what to expect.' },
      { title: 'Tenant self service', text: 'Clear links to pay rent, set up autopay, update contact details and give move-out notice, so the office phone is not the only option.' },
    ],
    mistakes: [
      'Showing "call for pricing" on every unit, so shoppers rent from the facility down the street that lists a price',
      'Unit availability typed by hand on the site, so people reserve sizes that sold out last week',
      'One page for five facilities, which leaves each location without a page Google can rank for its own neighborhood',
      'An online rental form that skips the alternate contact and email fields the lien notice process later relies on',
    ],
    related: ['artistic-printing', 'astiglow'],
    service: 'nextjs-website-development',
    packageHint: 'A single facility site with a unit size guide, location details and rent now buttons into your management software fits the Business Site package from $450. Several locations with their own pages, live unit availability pulled from your software and a custom unit finder make it a Full Custom Build from $1,200. A one-page site with sizes, prices and a reserve button fits the Starter Site from $150.',
    faqs: [
      { q: 'What should a self storage facility website include?', a: 'A unit size guide with prices, a rent or reserve button on each unit, a page per location with gate and office hours, security details and links for tenants to pay rent online.' },
      { q: 'Can a self storage website connect to storEDGE or SiteLink?', a: 'Yes. Storable, which makes both, says SiteLink and storEDGE support online move-ins that tenants can complete from any device, and a custom site usually links or hands off to that flow rather than rebuilding it.' },
      { q: 'Should each storage location have its own web page?', a: 'Yes. Each facility should have its own page with its own address, hours, unit list and photos, matched to that location in Google Business Profile, so it can rank for searches near it.' },
      { q: 'How much notice does California require before a storage lien sale?', a: 'Under Business and Professions Code section 21705, the notice of lien sale must set a sale date not less than 14 days after it is mailed, and the occupant can respond with a declaration in opposition. This is general information, not legal advice.' },
      { q: 'Should a storage website show unit prices?', a: 'Showing a current price per size, with a note on whether it is a web or in store rate, usually helps, because shoppers compare several facilities on their phone before calling any of them.' },
      { q: 'What does a self storage website cost with Thomas Osayi?', a: 'A single facility site fits the Business Site package from $450, a one-page site starts at $150, and multi-location sites with live availability from your management software start at $1,200 as a Full Custom Build.' },
    ],
    guide: `Self storage is one of the few local businesses where a stranger can go from a Google search to a signed rental and a gate code without talking to anyone. That only happens when the website shows the right unit at the right price and hands off cleanly to your management software. Most facility sites I look at fall short in one of three places: prices hidden behind a phone call, availability that does not match the office, or one generic page trying to rank for five locations.
I have not built a site for a storage operator. The work closest to it is the online booking and packages flow I built for Astiglow, a waxing studio, where a customer picks a service with a price and books it without calling, and the quote intake I built for Artistic Printing, where each request arrives with the details the shop needs. A storage site combines those ideas: pick a unit with a price, then rent it in the system you already run.
This page is general information about websites, not legal advice. Check the California Self-Service Storage Facility Act and talk to an attorney before you change rental agreements or lien procedures.
## What does a good unit size page look like?
It lists every size you rent, with what fits, the features that change the price and the current monthly rate, on one page that works on a phone.
Shoppers do not know what a 10x15 holds. Give each size a short line in real terms: a 5x10 holds a studio apartment, a 10x10 a one bedroom, a 10x20 a three bedroom house or a car. Then add the facts that move the price: climate controlled or not, interior or drive up, ground floor or elevator, and any vehicle or boat parking. Group units by size first and features second, because that is how people think.
Show a price. If your software has separate street and web rates, say which one is on the page and when a promotion ends. "Call for pricing" sends a shopper who is comparing three facilities straight to the one that answers the question.
## How do online rentals and move-ins connect to storEDGE or SiteLink?
The website shows units and sends the tenant into the online rental or move-in flow of your management software, which handles the lease, payment and tenant record.
SiteLink and storEDGE are both made by Storable. Storable says both support online move-ins, where a tenant gets a link by email or text and finishes the rental from any device, and it sells its own facility websites built on the same data. Storable also offers access control that it says is integrated with its management software, which is how gate codes can be issued after a move-in.
For a custom site, I would not rebuild the rental and payment flow. The lease, insurance or protection plan choice, payment and tenant record belong in the software that runs your office and your gate. The website's job is the part before that: help someone pick the right size at the right location, then hand off with that unit already selected. Whether live availability and prices can be pulled into a custom page depends on what your software account exposes, so that is the first thing I would confirm with your vendor before quoting a build.
> Rent a unit on your own site from your phone before launch, all the way to the gate code. If you would give up halfway, so will your customers.
## Should I offer reservations as well as full rentals?
Yes, offer both, because many shoppers want to hold a unit for their move date without paying today.
A reservation should be short: size, location, move-in date, name, phone and email. Send an instant confirmation that repeats the unit, the rate and how long you will hold it, and send a reminder the day before the move-in date. A full online rental is the better outcome, but a reservation still beats a shopper who leaves to keep comparing. On the unit page, put rent now and reserve side by side, with one line explaining the difference.
## How should a storage website handle several locations?
Give every facility its own page, with its own address, hours, unit list, photos and directions, and match each one to its Google Business Profile.
Searchers type "storage near" a neighborhood or ZIP code, and Google ranks pages and profiles for specific places. One page listing five addresses does not rank well for any of them. A location page should carry the facility address and phone exactly as they appear on its profile, office hours and gate access hours as separate lines, a map, landmarks and freeways nearby, photos of that facility's gate, hallways and units, and that location's sizes and prices.
Google's guidelines for representing your business on Google expect each profile to match a real location that customers can visit. Keep the name and address on each page identical to its profile, and do not invent extra locations or service areas to cover more ground.
## What does California lien law mean for my website?
It mostly affects what you collect at rental and how you explain late payments, because the notices that lead to a lien sale go to the contact details the tenant gave you.
The California Self-Service Storage Facility Act sits in Business and Professions Code section 21700 and following. At a general level: the model preliminary lien notice in section 21704 refers to charges unpaid for more than 14 days and a payment deadline at least 14 days after the notice is mailed. Section 21705 says the notice of lien sale must set a sale date not less than 14 days after mailing, and can go by certified mail, first class mail with a certificate of mailing, or by email under the conditions in section 21712. It must tell the occupant they can stop the sale by returning a declaration in opposition, and that surplus proceeds are held for one year before going to the county. Electronic notice rules have been the subject of recent bills, so check the current text.
For the website, that means the online rental form should collect a current mailing address, an alternate contact address and an email the tenant actually reads, and the tenant area should make it easy to update them. A plain page on late fees and what happens after missed payments, written with your attorney, saves the office many calls.
## What else belongs on a storage facility site?
Clear access and security details, tenant self service, and the policies people ask about before they sign.
- Gate hours and office hours as two separate lines, plus holiday hours.
- Security in plain terms: gate type, cameras, lighting, on site manager or not.
- Pay rent, autopay, update contact details and give move-out notice, each one tap from the menu.
- Truck rental, boxes and locks if you sell them, with prices.
- Rules on what cannot be stored, such as hazardous materials and perishables.
## The bottom line
A website for a self storage facility should let a shopper choose a size, see a real price, and rent or reserve it on their phone through the management software you already run, such as SiteLink or storEDGE. Give every location its own page that matches its Google Business Profile, collect the contact details that California lien notices depend on, and keep late payment policies clear. A single facility site fits the Business Site package from $450, and multiple locations with live availability make it a Full Custom Build from $1,200. If you are still working out a budget, the website cost calculator gives a fast range.`,
  },
  {
    slug: 'dance-studios',
    name: 'Dance studios',
    noun: 'dance studio',
    h1: 'Dance studio websites that fill classes and make registration painless for parents',
    metaTitle: 'Dance Studio Website Design | Class Schedules, Registration & Recitals | Thomas Osayi',
    description: 'Dance studio websites with filterable class schedules, registration and tuition through Jackrabbit or Studio Pro, trial classes, recital pages, waivers and safe handling of photos of minors.',
    intro: 'Most dance studio websites are read by a parent at 9pm, on a phone, trying to answer three questions: which class fits my six year old, when does it meet, and what does it cost. If the answers sit in a PDF schedule from last season, they close the tab and ask a friend. A dance studio website should show the schedule by age and style, explain tuition and recital fees honestly, send families into registration in the studio software you already use, and treat every photo of a child on the site with the care parents expect.',
    mustHaves: [
      { title: 'A class schedule parents can filter', text: 'Classes by age, style and level with day, time, teacher and openings, readable on a phone, not a PDF or a screenshot of a spreadsheet.' },
      { title: 'Registration that hands off to your studio software', text: 'Register buttons that open the right class in Jackrabbit, Studio Pro or whatever system holds your roster and billing, so no one types enrollments twice.' },
      { title: 'Tuition and fees in plain language', text: 'Monthly tuition by hours per week, registration fees, sibling discounts, costume and recital fees, and the refund and withdrawal policy, all on one page.' },
      { title: 'A trial class path', text: 'A short form or booking for a free or paid trial class, with what to wear, where to park and what happens next.' },
      { title: 'Recital and performance pages', text: 'Dates, rehearsal schedule, costume deadlines, ticket information and a photo policy for the show, updated each season.' },
    ],
    mistakes: [
      'A PDF schedule that is out of date by October and impossible to read on a phone',
      'Hiding costume and recital fees until after enrollment, which is the most common surprise parents complain about',
      'Posting photos of students with full names, or without written permission from a parent',
      'A contact form as the only way to sign up, so the office retypes every registration into the studio software',
    ],
    related: ['astiglow', 'guardian-mindcare'],
    service: 'nextjs-website-development',
    packageHint: 'Most dance studio sites fit the Business Site package from $450: up to five pages with the schedule, tuition, recital information, a trial class form and local SEO, with registration handing off to your studio software. A custom filterable schedule pulled from your software, recital ticketing or a parent area make it a Full Custom Build from $1,200. A one-page site with classes, prices and a trial class form fits the Starter Site from $150.',
    faqs: [
      { q: 'What should a dance studio website include?', a: 'A class schedule parents can filter by age and style, tuition and fees in plain language, registration buttons into your studio software, a trial class form, recital information and a photo policy.' },
      { q: 'Can my website connect to Jackrabbit Dance?', a: 'Yes. Jackrabbit hosts class openings and online registration pages that studios link to or place on their own site, and Capterra lists online registration and a parent portal among its features at the time of writing.' },
      { q: 'How much does Jackrabbit Dance cost?', a: 'At the time of writing, Capterra lists Jackrabbit Dance from $49 a month for up to 100 students, with higher tiers priced by student count.' },
      { q: 'Do I need parent permission to post photos of students?', a: 'You should get written permission from a parent or guardian before posting any photo or video of a minor, usually as a photo release in registration, and keep a list of families who opted out. This is general information, not legal advice.' },
      { q: 'Does COPPA apply to a dance studio website?', a: 'The FTC says COPPA covers sites directed to children under 13 or that knowingly collect personal information from them, so a studio site whose forms are completed by parents is a different situation, but check with an attorney if children use any part of it themselves.' },
      { q: 'What does a dance studio website cost with Thomas Osayi?', a: 'Most dance studio sites fit the Business Site package from $450, a one-page site starts at $150, and sites with a custom schedule, recital ticketing or a parent area start at $1,200 as a Full Custom Build.' },
    ],
    guide: `A dance studio sells to two people at once. The student cares about the class, the teacher and the friends in it. The parent, who pays, cares about the day and time, the total cost for the year and whether the studio is organized. Most studio websites are built for the first audience, full of performance photos, and leave the second one digging through a PDF schedule and an email thread to find the recital fee. The site that fills classes is the one that answers the parent's questions in two taps.
I have not built a site for a dance studio. The closest work I have done is Astiglow, a waxing studio site where customers choose a service with a price and duration, book online, and buy packages of sessions. Class registration and class cards borrow the same pattern: pick something with a clear price, then commit without a phone call. I also built Guardian MindCare, a therapy practice platform with separate roles for clients, therapists and admins, which is the same kind of thinking a parent area needs.
![The booking flow I built for Astiglow, step one: choose a service with prices](/shots/astiglow-book.jpg)
This page is general information about websites, not legal advice. Waivers, photo releases and children's privacy rules depend on your state, so have an attorney review your forms.
## How should a dance studio show its class schedule?
As a schedule parents can filter by age, style and level on a phone, with day, time, teacher and whether the class has openings.
The PDF schedule is the single biggest problem on studio sites. It goes stale, it is unreadable on a phone and Google cannot use it. Instead, show classes as real text: Ballet 1, ages 6 to 8, Tuesdays 4:30 to 5:15, with the teacher and a register button. Let parents filter by age first, then style (ballet, tap, jazz, hip hop, contemporary, acro), then day. Mark classes that are full or waitlisted so nobody falls in love with a class they cannot join.
If your studio software already publishes a live class list, the simplest version links to it or places it on the page. A custom version reads the same data and shows it in your design. Either way the schedule should come from one source, so the website and the office never disagree.
## How do registration and tuition work with Jackrabbit or Studio Pro?
The website explains classes and costs, then hands families to your studio software for the actual enrollment, payment and roster.
Jackrabbit hosts class openings and online registration pages that studios link to from their own sites. At the time of writing, Capterra lists Jackrabbit Dance from $49 a month for up to 100 students, priced in tiers by student count, with online registration, a parent portal and costume management among its features. Studio Pro, which the DanceStudio-Pro address now points to, says it provides a registration link you can add to your website, with online payment and tuition autopay.
I would not rebuild registration and billing in a custom site when your software already handles them, because enrollment, tuition, family accounts and attendance need to live in one place. What the website adds is everything before that click: the right class, a clear price, and a register button that opens that class in your system rather than a generic login screen.
> Register a pretend child in your own system from your phone before every new season. Every extra step you notice is one a parent quits on.
## What should the tuition page say?
Everything a family will pay for the year, in one place, including the fees that usually arrive as a surprise.
- Monthly tuition by hours of class per week, and whether it is billed monthly, by session or for the season.
- Registration or annual fees, and what they cover.
- Sibling and multi-class discounts.
- Costume fees per class, when they are charged and whether they are refundable.
- Recital fees, ticket prices and any required rehearsal dates.
- How to withdraw, and the refund policy.
Parents compare studios on total cost, not monthly tuition. A studio that lists all of it reads as more trustworthy, even if the total is higher.
## How should I handle photos and videos of students?
Get written permission from a parent before any child appears on the site or social media, avoid full names next to faces, and honor opt outs every time.
Put a photo and video release inside registration, with a clear yes or no, and keep the list where the person posting can see it. On the site, use first names at most, never tag a student with a school or home location, and avoid posting rehearsal schedules next to photos of identifiable children. Remove a photo quickly when a family asks.
On privacy law, the FTC's guidance says COPPA applies to websites directed to children under 13, or that knowingly collect personal information from them. A studio site where parents fill in the forms is a different situation, but if children create accounts or submit anything themselves, talk to an attorney first.
## Do I need online waivers?
Most studios collect a liability waiver, a photo release and policy agreements at registration, and the cleanest place is inside the same online registration flow.
Signed online, the waiver is attached to the family account with a date, which is far easier to find than a paper form. Check whether your studio software has a document or e-signature step. If it does not, a separate signing tool can work, linked from the confirmation email. Whether a waiver holds up depends on its wording and on state law, so use one your attorney has reviewed.
## What makes recital season easier on the website?
A single recital page, updated as the season goes, so the office stops answering the same five questions.
Include the show dates and venue, the dress rehearsal schedule by class, costume deadlines and fees, ticket sales and seating, a photo and video policy for the show, and where to pick up dancers afterwards. Post updates on that page and link to it from every email.
## The bottom line
A dance studio website should help a parent find the right class by age and style on a phone, see the full cost including costumes and recital fees, and register in your studio software, such as Jackrabbit or Studio Pro, without retyping anything. Collect waivers and photo releases in registration, never post a child without permission, and keep recital details on one page. Most studios fit the Business Site package from $450, and a custom schedule or parent area makes it a Full Custom Build from $1,200. The website cost calculator gives a quick range if you are budgeting.`,
  },
];
