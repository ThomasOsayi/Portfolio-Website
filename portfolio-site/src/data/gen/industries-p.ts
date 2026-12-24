// Industry pages, generated batch P (Dec 24 2026).
import type { Industry } from '../landing';

export const industriesGenP: Industry[] = [
  {
    slug: 'garage-door-companies',
    name: 'Garage door companies',
    noun: 'garage door company',
    h1: 'Garage door websites that book the broken spring call and sell the new door',
    metaTitle: 'Garage Door Company Website Design | Repair Booking, Quotes & CSLB Rules | Thomas Osayi',
    description: 'Websites for garage door installation and repair companies: emergency repair requests, new door quotes with photos, opener pages, service areas and California CSLB advertising rules.',
    intro: 'A garage door company gets two very different visitors. One is standing in the garage with a snapped spring and a car stuck inside, and wants to know if you can come today and what the visit costs. The other is planning a new insulated door and wants styles, prices and a quote. A garage door website should split those paths on the first screen: a fast repair request for the first, a quote builder with door sizes and photos for the second, and your CSLB license number on every page for both.',
    mustHaves: [
      { title: 'A same day repair path', text: 'A tap to call button and a short repair form (door will not open, broken spring, off track, opener not working) with a photo upload and the question of whether a car is stuck inside.' },
      { title: 'A new door quote form', text: 'Door width and height, single or double, material, insulation, windows and opener, with a photo of the current door, so you can price the job before the site visit.' },
      { title: 'Opener and parts pages that match your stock', text: 'Pages for the opener types and door lines you actually install and service, with what is included in an install.' },
      { title: 'Your CSLB license number everywhere', text: 'The license number in the header or footer of every page, on the quote form and on every landing page, as California advertising rules require for licensed contractors.' },
      { title: 'Service-area pages with real response times', text: 'A page for each area you really cover, stating typical arrival windows and after hours availability, matched to your Google Business Profile.' },
    ],
    mistakes: [
      'Advertising door and opener installs without the CSLB license number, or advertising as licensed without holding a license',
      'Promising 24/7 service or a flat trip charge on the site that the dispatcher does not honor at night',
      'One contact form for everything, so an emergency spring call waits in the same inbox as a quote request for next month',
      'A gallery of manufacturer catalog photos instead of doors you installed',
    ],
    related: ['artistic-printing', 'fieldops'],
    service: 'nextjs-website-development',
    packageHint: 'Most garage door company sites fit the Business Site package from $450: up to five pages, separate repair and new door quote forms, a gallery and local SEO. A door style configurator, online booking against technician schedules or a dispatch dashboard make it a Full Custom Build from $1,200. A one-page site with a call button and a repair form fits the Starter Site from $150.',
    faqs: [
      { q: 'Which CSLB license covers garage door work in California?', a: 'CSLB lists D-28 Doors, Gates and Activating Devices as a specialty under the C-61 Limited Specialty classification, and its scope includes overhead and sliding door assemblies and power activated doors and gates. This is general information, not legal advice.' },
      { q: 'Does a garage door company have to show its license number on its website?', a: 'Business and Professions Code section 7030.5 requires licensed contractors to include their license number in all forms of advertising, and CSLB rules count websites and other electronic content as advertising.' },
      { q: 'Can someone repair garage doors without a license in California?', a: 'Under the minor work exemption, which AB 2622 raised to $1,000 on January 1, 2025, an unlicensed person may take jobs under that total only if no permit is needed and no workers are hired, and any advertising must say the person is not licensed.' },
      { q: 'Do garage door company trucks need the license number?', a: 'CSLB says most licensed contractors must show the business name and license number on each commercially registered vehicle, in letters at least three quarters of an inch high, under section 7029.6.' },
      { q: 'Is garage door repair a Google Local Services Ads category?', a: 'Yes. Google lists Garage door services among the available Local Services Ads categories in the United States at the time of writing.' },
      { q: 'What does a garage door company website cost with Thomas Osayi?', a: 'Most garage door sites fit the Business Site package from $450, a one-page site starts at $150, and sites with a door configurator or scheduling against technician calendars start at $1,200 as a Full Custom Build.' },
    ],
    guide: `A garage door business runs on two clocks. Repair calls are urgent and short: a spring breaks at 7 in the morning, the door will not open, and the homeowner books whoever answers first and states a price. New door sales are slow and considered: the customer compares styles, insulation and openers over a few weeks. Most garage door websites serve one of those well and the other badly. The site has to route both from the first screen, and in California it has to carry your contractor license number the whole way through.
I have not built a site for a garage door company. The closest work I have done is the quote intake for Artistic Printing, a commercial printer in Los Angeles, where each request arrives with the details and files the shop needs to price a job, and FieldOps, a job scheduling app with Outlook Calendar sync for field teams. A garage door site borrows from both: a quote form that collects door sizes and photos, and repair requests that land where a dispatcher can schedule them.
![The quote call to action I built for Artistic Printing, a commercial printer in Los Angeles](/shots/artistic-home.jpg)
This page is general information about websites, not legal advice. Check current rules with the Contractors State License Board (CSLB) and an attorney before you publish.
## Which license does a garage door company need in California?
Usually a CSLB contractor license whose scope covers doors and openers, which for many companies is the D-28 Doors, Gates and Activating Devices specialty under the C-61 Limited Specialty classification.
CSLB describes D-28 work as including overhead and sliding door assemblies, power activated doors and gates, and card activated and other access control devices, along with other door types. Some companies hold a different classification that also covers the work, so the point for the website is narrower: list only services that your classification covers. If you hold D-28 and also want to advertise electrical work for a new opener circuit, check with CSLB first whether that falls inside your scope.
On the build side, I keep the license number and classification in one settings file that feeds the header, footer, quote page and every service-area page, so no new page can go live without it.
## What do California advertising rules require on the site?
If you are licensed, the license number must appear in all advertising, and CSLB counts your website, online ads and directory listings as advertising.
Business and Professions Code section 7030.5 sets the requirement, and CSLB rule 861 lists what counts: business cards, signs, vehicle lettering, websites and other electronic content, online ads and directory listings that imply contractor work. CSLB says a first offense carries a civil penalty of $100 to $1,000. Your trucks are part of this too. Under section 7029.6, most licensed contractors must show the business name and license number on each commercially registered vehicle in letters at least three quarters of an inch high, and photos of those trucks on the site should match the name on the license.
If you work unlicensed, the minor work exemption matters. AB 2622 raised it to $1,000 effective January 1, 2025. CSLB says the exemption does not apply if the job needs any permit or if you hire workers, and an unlicensed person may advertise only with a statement that they are not licensed. A new door with an opener often totals more than $1,000, so an unlicensed site should stick to small repairs.
## How should the repair request work?
Make it a phone call first and a short form second, with the questions your dispatcher asks on every call.
Put a tap to call button at the top of every page on mobile. Under it, a repair form with large choices: door will not open, door will not close, broken spring, cable or roller off track, opener not responding, dented panel. Then a photo upload, the address or ZIP code, a time window, and one question that changes priority: is a vehicle stuck inside? Requests that answer yes can go to a separate alert, a text to the on call technician, instead of the general inbox.
State your trip charge or service call fee near the form, and say whether it is credited toward the repair. If you charge more after hours, say that too. A homeowner who saw the fee before booking has nothing to argue about when the technician arrives.
> Ask for a photo of the opener label and the springs above the door. Two pictures often tell the technician which parts to load before leaving the shop.
## How should a new door quote work?
Collect the size, the style and the current setup in one form, so the first visit confirms a price instead of starting from zero.
The fields that matter: door width and height (with a note on how to measure), single or double car, material (steel, wood, aluminum and glass, composite), insulation, windows, color, whether the customer wants a new opener or a keypad, and a photo of the current door from outside and inside. Add a choice for timeline, since replacement after a car hit the door is urgent and a curb appeal project is not.
If you install several door lines, a style gallery with filters for material and design helps people point at what they want. A full door configurator with live price changes is possible, but it is a custom feature and only pays off if you get a steady stream of new door leads.
## What should a garage door gallery and service pages show?
Doors you installed, with the house style and neighborhood, and service pages for the work you really do.
A before and after pair of an old door and its replacement sells better than any catalog image. Label each one with the door type, material and city, and leave out house numbers. For service pages, split the main searches people type: spring replacement, opener repair and installation, off track doors, new door installation, commercial roll up doors if you do them. Each page should state what is included, typical timelines and whether the work is same day.
## How do Google and service areas work for a garage door company?
Set up Google Business Profile as a service-area business and build one page per area you really cover, with details specific to it.
Google lists Garage door services among the available Local Services Ads categories in the United States at the time of writing. Many people check the website after seeing an ad, so the hours, after hours policy, service areas and fee on the site should match the ad and your profile. Each service-area page should say something real: the arrival window there, the housing stock you see (older one car garages, new tract homes with double doors), and whether you cover that area at night.
## How is this different from a locksmith or handyman site?
A garage door site sells both urgent repairs and a considered product, and its license rules point to a door specific classification.
The locksmiths page covers a trade that sells speed above all, with its own licensing through a different state bureau. The handyman services page covers many small jobs under the minor work limit. A garage door site needs the urgency of a locksmith site on the repair side and the product gallery of a remodeler on the sales side.
## The bottom line
A garage door website works when a homeowner with a stuck door can call or book a repair in one tap, and a homeowner planning a new door can send sizes and photos for a quote without a phone call. Show your CSLB license number on every page and truck, list only work your classification covers, and state your service call fee before anyone books. Separate the repair and quote paths, show doors you installed and set up Google as a service-area business. Most garage door sites fit the Business Site package from $450, and a door configurator or scheduling against technician calendars makes it a Full Custom Build from $1,200. The website cost calculator gives a quick estimate for your own page list.`,
  },
  {
    slug: 'driving-schools',
    name: 'Driving schools',
    noun: 'driving school',
    h1: 'Driving school websites that sell the lesson package and book the first drive',
    metaTitle: 'Driving School Website Design | Lesson Booking, Packages & DMV Ad Rules | Thomas Osayi',
    description: 'Websites for driving schools: teen and adult lesson packages with hours stated, online booking for behind-the-wheel sessions, parent updates and California DMV advertising rules.',
    intro: 'A driving school website has two buyers who want different things. A parent is buying the six hours of behind-the-wheel training a California teen needs, and wants to know the price, how pickup works, who the instructors are and how they will hear about progress. An adult learner, often nervous or new to the country, wants a lesson length, a price and a time that fits around work. The site has to sell clear packages to both, let them book drives online, and state every price and lesson length the way the California DMV requires.',
    mustHaves: [
      { title: 'Packages with the lesson length stated', text: 'Every package and single lesson shows its price and its length in hours, because California regulations require the length whenever a lesson or course cost is advertised.' },
      { title: 'Separate teen and adult paths', text: 'A teen path built around the permit, the six hours of behind-the-wheel training and parent sign-up, and an adult path built around single lessons, refreshers and test preparation.' },
      { title: 'Online booking for drives', text: 'Students or parents pick an instructor and a slot, with sessions capped at two hours per day for teen driver training and pickup locations captured at booking.' },
      { title: 'Parent communication built in', text: 'Booking confirmations, reminders and a short note after each drive sent to the parent, with the hours completed so far.' },
      { title: 'School name and license number on every page', text: 'The full name of the school and its address or DMV occupational license number in the footer and on every ad landing page.' },
    ],
    mistakes: [
      'Advertising a package price without saying how many hours it includes',
      'Copy like "DMV approved" or "guaranteed to pass", which California driving school regulations do not allow',
      'Making parents call to book every drive instead of letting them pick slots online',
      'Hiding the cancellation and rescheduling policy until after payment',
    ],
    related: ['astiglow', 'fieldops'],
    service: 'nextjs-website-development',
    packageHint: 'Most driving school sites fit the Business Site package from $450: up to five pages, package pages with hours and prices, a booking request form and local SEO. Online booking against instructor calendars, package payments and a parent portal showing completed hours make it a Full Custom Build from $1,200. A one-page site with packages and a contact form fits the Starter Site from $150.',
    faqs: [
      { q: 'Does a driving school need a license in California?', a: 'Yes. The California DMV defines a driving school as any business that offers motor vehicle instruction for compensation, and requires a DMV license to own one and for each instructor who teaches. This is general information, not legal advice.' },
      { q: 'What must a California driving school ad include?', a: 'Title 13 of the California Code of Regulations, section 340.40, requires the full name of the school plus its address or occupational license number in all advertising, and the lesson length whenever a lesson or course cost is advertised.' },
      { q: 'Can a driving school say it is approved by the DMV?', a: 'No. Section 340.40 says a licensed school cannot advertise that it is approved by the department, or suggest that it can issue or guarantee a license or get preferential treatment.' },
      { q: 'How much behind-the-wheel training does a California teen need?', a: 'The DMV says teens need at least six hours of behind-the-wheel training with a professional instructor, not more than two hours per day, after completing classroom driver education.' },
      { q: 'What are the requirements to be a driving instructor in California?', a: 'The DMV lists being at least 21, a high school diploma or equivalent, a written exam, Live Scan fingerprints, a physician health report and a valid California driver license, among other items.' },
      { q: 'What does a driving school website cost with Thomas Osayi?', a: 'Most driving school sites fit the Business Site package from $450, and sites with online booking against instructor calendars, package payments or a parent portal start at $1,200 as a Full Custom Build.' },
    ],
    guide: `A driving school sells hours. A teen needs a fixed number of behind-the-wheel hours to get a license, an adult wants enough lessons to feel safe on the freeway, and the school has a limited number of instructors and cars to sell those hours from. The website has one job above the others: turn a package into booked drives on the calendar, with the parent or student knowing exactly what they bought.
I have not built a site for a driving school. The closest work I have done is Astiglow, a waxing studio site with online booking and service packages, including a package of 11 sessions for the price of 9. Selling a block of lessons and letting the student book each one is the same pattern, with a pickup address and a California DMV rule on how the package has to be described.
![Astiglow packages page I built: 11 sessions for the price of 9](/shots/astiglow-packages.jpg)
This page is general information about websites, not legal advice. Check current rules with the California DMV Occupational Licensing branch and an attorney before you publish.
## What licenses does a California driving school need?
A DMV license for the school owner, a designated operator to run it, and a DMV instructor license for every person who teaches.
The DMV defines a driving school as any business that offers motor vehicle instruction in exchange for compensation. Its instructor license page lists the requirements for instructors: at least 21 years old, proof of high school graduation or equivalent, a written exam covering traffic laws, teaching methods and driving school rules, Live Scan fingerprints, a physician health report, a valid California driver license and the employing school license number. Schools that want to issue certain student documents need separate DMV authorization.
For the website, this means an instructor page is worth having, and it should only list people who hold a current instructor license. Parents look at that page. A name, a photo, how long they have taught and the languages they teach in does more than a paragraph about passion for safety.
## What does California require in driving school advertising?
Your full school name plus your address or occupational license number in every ad, the lesson length wherever a price appears, and no claims of DMV approval or guaranteed results.
These rules come from Title 13 of the California Code of Regulations, section 340.40. In the version I read, it requires the full official name of the school and either its address or its occupational license number in all advertising media. It says an ad cannot suggest the school can issue or guarantee a driver license, influence the department, or get preferential treatment, and a licensed school cannot advertise that it is approved by the department. Whenever a lesson or course cost is quoted or advertised, its length must be clearly stated.
That last rule shapes the whole pricing page. Every package card shows hours and price together, such as three two hour lessons, six hours total, and the same goes for Google Ads, social posts and the booking checkout. On the build side, I keep the school name, address and license number in one settings file used by the footer and every landing page.
> Search your current site and ads for the words approved, guaranteed and pass. Those are the claims section 340.40 speaks to most directly.
## How should teen packages be built?
Around the California teen path: classroom driver education first, then six hours of behind-the-wheel training, then the drive test.
The DMV says teens under 18 complete classroom driver education before the instruction permit, either 30 hours of classroom instruction or an equivalent home study or internet program, and then at least six hours of behind-the-wheel training with a professional instructor, not more than two hours per day. The permit becomes valid once the instructor signs it after the first hour of training. The teen then holds the permit for at least six months and logs 50 hours of supervised practice with a parent or guardian, 10 of them at night.
A teen page that lays out those steps in order, and shows which ones your school handles, answers most of what parents call to ask. The main package is usually the six hours split into three two hour drives. Add-ons, such as extra practice before the test or a car for the drive test, are listed separately with their own hours and prices.
## How should adult lessons be sold?
As single lessons and small blocks with clear lengths, booked around work hours, with test preparation as its own option.
Adults are a different buyer. Some never learned, some are new to California and need practice on local roads, and some are returning after years away from the wheel. Offer a single lesson, a block of lessons at a lower per hour price, and a test preparation package. If you teach in more than one language, put that on the adult page, since many adult learners search for an instructor who speaks their language.
## How should online booking work?
Buy the package once, then book each drive against real instructor availability, with the pickup location and the teen two hour daily limit built into the calendar.
The flow I would build: choose teen or adult, choose a package, pay or place a deposit, then pick slots for each lesson from available instructor times. For teens, the calendar should not offer more than two hours of training on the same day. Each booking collects the pickup address (home, school or a meeting point), the permit number for teens, and a contact for the parent. The DMV fast facts on choosing a driving school suggest asking about cancellation and rescheduling, and an emergency number since drives often happen after hours, so put both policies on the booking page.
## How should the site keep parents informed?
Send the parent every confirmation and reminder, a short note after each drive, and a running count of completed hours.
A parent paying for lessons is rarely in the car. An email or text after each lesson with the hours completed, what was practiced (parking, freeway merging, left turns) and what to work on during supervised practice turns the school into a partner in those 50 hours. A simple parent portal showing completed hours and upcoming drives is a custom feature, but it often replaces a lot of phone calls.
## How is this different from a tutoring or music school site?
A driving school sells a state defined number of hours with a vehicle, so booking includes pickup locations and daily limits, and ad copy follows DMV rules.
The tutoring and education page and the music schools page cover lesson businesses where the length and number of sessions are up to you. A driving school has a regulated product with fixed minimums for teens, a car on the road and an advertising rule that ties every price to a length.
## The bottom line
A driving school website works when a parent or adult learner can see each package with its hours and price, buy it and book every drive online. Show your full school name and your address or license number on every page and ad, state the lesson length wherever a price appears, and avoid claims of DMV approval or guaranteed passing. Build the teen path around classroom education, six hours of training and the two hour daily limit, and keep parents updated after each drive. Most driving school sites fit the Business Site package from $450, and booking against instructor calendars, package payments or a parent portal makes it a Full Custom Build from $1,200.`,
  },
];
