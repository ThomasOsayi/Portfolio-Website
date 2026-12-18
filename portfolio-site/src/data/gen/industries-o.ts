// Industry pages, generated batch O (Dec 18 2026).
import type { Industry } from '../landing';

export const industriesGenO: Industry[] = [
  {
    slug: 'handyman-services',
    name: 'Handyman services',
    noun: 'handyman business',
    h1: 'Handyman websites that turn a list of small jobs into booked visits',
    metaTitle: 'Handyman Website Design | Websites for Handyman Services in California | Thomas Osayi',
    description: 'Websites for handyman services: clear service lists, job photo galleries, quote requests with photo uploads, service-area pages and advertising that follows California contractor rules.',
    intro: 'Most handyman calls start with a short list: a door that sticks, a leaking faucet, a TV to mount, a fence board that came loose. The homeowner wants to know whether you do those jobs, roughly what it costs, whether you come to their neighborhood and how soon. A handyman website should answer all four on a phone, let people send photos of the job, and describe your work in a way that matches what your license, or the lack of one, allows you to advertise in California.',
    mustHaves: [
      { title: 'A service list people can scan', text: 'Jobs grouped the way homeowners think about them (doors and windows, plumbing fixtures, mounting and assembly, drywall patches, outdoor repairs), each with a short line on what is included.' },
      { title: 'A quote request with photo uploads', text: 'A form that takes several small jobs at once, with a photo for each, the address and a time window, so you can price the visit before you drive there.' },
      { title: 'A gallery of real jobs', text: 'Before and after photos of finished repairs, labelled with the job type and neighborhood, so visitors can see the kind of work you take on.' },
      { title: 'Licensing stated correctly', text: 'Your CSLB license number on every page if you hold one, or the statement that you are not licensed if you work under the minor work exemption.' },
      { title: 'Service-area pages that say something', text: 'A page for each area you really cover, with the response times and job types that are specific to it, matched to your Google Business Profile.' },
    ],
    mistakes: [
      'Listing jobs such as electrical rewiring, water heater replacement or room additions that need a permit or a license you do not hold',
      'Advertising as "licensed" or "contractor" without a CSLB license, or leaving out the not licensed statement when working under the $1,000 limit',
      'A single contact form with one message box, so every request turns into a phone call to find out what the job is',
      'A gallery of stock photos instead of jobs you finished',
    ],
    related: ['artistic-printing', 'astiglow'],
    service: 'nextjs-website-development',
    packageHint: 'Most handyman sites fit the Business Site package from $450: up to five pages, a quote request form with photo uploads, a job gallery and local SEO. Online booking with deposits, a customer portal for repeat property managers or a job tracking dashboard make it a Full Custom Build from $1,200. A one-page site with a service list and a contact form fits the Starter Site from $150.',
    faqs: [
      { q: 'Does a handyman need a license in California?', a: 'According to the CSLB, a license is required for any job where labor, materials and all other costs total $1,000 or more, for any job that needs a building permit, and whenever the person hires workers. This is general information, not legal advice.' },
      { q: 'What changed with AB 2622 for handymen?', a: 'AB 2622 raised the minor work exemption from $500 to $1,000, effective January 1, 2025. CSLB says the $1,000 includes all costs associated with the project, including labor and materials.' },
      { q: 'Can an unlicensed handyman advertise in California?', a: 'Business and Professions Code section 7027.2 lets an unlicensed person advertise construction work only for jobs under $1,000 in total, and only if the advertisement states that the person is not licensed.' },
      { q: 'Does a licensed handyman have to show a license number on the website?', a: 'Business and Professions Code section 7030.5 requires licensed contractors to include their license number in all forms of advertising, and CSLB advertising guidance treats websites that solicit business as advertising.' },
      { q: 'Is handyman a Google Local Services Ads category?', a: 'Yes. Google lists Handyman among the available home services categories for Local Services Ads in the United States at the time of writing.' },
      { q: 'What does a handyman website cost with Thomas Osayi?', a: 'Most handyman sites fit the Business Site package from $450, a simple one-page site starts at $150, and sites with online booking, deposits or a property manager portal start at $1,200 as a Full Custom Build.' },
    ],
    guide: `A handyman business sells range. One visit might cover a towel bar, a running toilet and a cabinet hinge, and the next might be a full day of drywall patches before a tenant moves in. That range is what makes the website hard: it has to show the breadth of what you do without looking like you do everything, and in California it has to describe that work in a way that matches the contractor license rules.
I have not built a site for a handyman business. The closest work I have done is the quote intake for Artistic Printing, a commercial printer in Los Angeles, where each request arrives with the details and files the shop needs to price the job. A handyman quote form follows the same idea, with photos of a leaking faucet in place of artwork.
![The quote call to action I built for Artistic Printing, a commercial printer in Los Angeles](/shots/artistic-home.jpg)
This page is general information about websites, not legal advice. Check current rules with the Contractors State License Board (CSLB) and an attorney before you publish.
## What should a handyman website say about licensing?
State exactly what you hold: your CSLB license number on every page if you are licensed, or a clear statement that you are not licensed if you work under the minor work exemption.
For licensed contractors, Business and Professions Code section 7030.5 requires the license number in all forms of advertising, and CSLB advertising guidance counts websites that solicit business. Whatever classification you hold, the site should only list jobs that the license covers.
For unlicensed handymen, the rule is in section 7027.2. A person without a license may advertise construction work only when the total price of the project, labor, materials and everything else, is under $1,000, and the advertisement must state that the person is not licensed. CSLB adds that the exemption does not cover anyone who advertises as licensed or qualified as a contractor. So words like licensed, contractor or fully licensed and insured cannot appear on an unlicensed site. On the build side, I keep the license number or the not licensed statement in one settings file that feeds the header, footer and every landing page, so a new page can never go out without it.
## How did AB 2622 change the minor work limit?
It raised the limit from $500 to $1,000, effective January 1, 2025, but kept the two conditions that matter most.
According to CSLB's bulletin on the change, a job under $1,000 still needs a license if it requires a building permit of any kind, or if the unlicensed person employs anyone to help. CSLB's press release adds that the $1,000 includes all costs associated with the project, so materials count toward the limit, not just your labor.
That has a direct effect on the site. A price list or a service page should not advertise jobs that usually run over $1,000 or usually need a permit, such as replacing a water heater, moving electrical circuits or building a deck. If you work unlicensed, the honest version of the service list is the small repairs and installs you can really do under the limit, and a line saying you refer larger jobs to licensed contractors.
## Which pages does a handyman site need?
A home page, a services page grouped by job type, a gallery, a quote request page and an about page with your licensing and insurance details.
The services page carries most of the search traffic. Group jobs the way homeowners describe them: doors and windows, plumbing fixtures, mounting and assembly, drywall and paint touch ups, outdoor repairs, childproofing and aging in place. Each group gets a short paragraph and a list of typical tasks, which is what people type into Google, such as TV mounting or garbage disposal replacement.
If one service is a big share of your work, it can earn its own page. A property manager page is worth adding if you do turnovers, because those clients care about invoices, scheduling around tenants and photos of finished work, not about the same things a homeowner does.
> Put a short what we do not do section on the services page. Saying you do not handle permitted electrical or plumbing work, and that you refer it out, builds trust and keeps the wrong calls off your phone.
## How should a handyman quote request form work?
Let people list several small jobs in one request, with a photo for each, so you can price the whole visit before you arrive.
A good form starts with job type choices that match your services page, then a short description and a photo upload for each job, with an add another job button. Then the address or ZIP code, whether materials are on hand (the customer bought the faucet already, or you need to pick one up), access notes such as gate codes or pets, and a preferred time window.
Behind the form, photos should go to private storage, not an email attachment that gets lost, and the request should land in one place where you can reply with a price. If you charge by the hour with a minimum, say so on the form page, so nobody is surprised by a two hour minimum for one hinge. The post Quote request form: what to ask, examples by trade, file uploads and routing covers the routing side in more depth.
## What should a handyman gallery show?
Finished jobs that look like the requests you want more of, with a before photo, an after photo and a one line description.
A handyman gallery works differently from a remodeler's portfolio. Nobody needs a magazine shot of a new door latch, but a homeowner scrolling through a dozen real repairs, a patched ceiling, a rehung gate, a mounted TV with hidden cables, gets a quick sense of your range and care. Label each one with the job type and the neighborhood, and filter by category so a visitor looking for mounting work finds it in one tap. Ask the customer before posting photos of their home, and leave out house numbers and anything that identifies the address.
## How do service-area pages and Google work for a handyman?
Set up Google Business Profile as a service-area business and build a page for each area you really cover, with details specific to it.
Google lists Handyman among the available Local Services Ads categories in the United States at the time of writing, alongside related trades like painters and general contractors. Google's help center also says pre-badge ads, which can send leads before onboarding is finished, require a license or business registration and an acknowledgment that you hold all appropriate business licenses, so check what that means for your situation before you sign up.
For the organic side, each service-area page should say something a visitor can use: the response time to that area, the kinds of homes you work on there, the jobs you get asked for most. Ten near identical city pages with the name swapped do not help visitors or rankings.
## How is a handyman site different from a contractor or painter site?
It sells many small jobs instead of a few big ones, so the quote form and service list matter more than a project portfolio.
The roofers and general contractors page covers sites for remodels and permitted projects, where a single job is large and the portfolio carries the sale. The painting contractors page covers a single trade with a C-33 license and lead-safe rules. A handyman site sits between them: wide service lists, fast photo quotes, clear limits on what you take on, and licensing language that has to be exactly right.
## The bottom line
A handyman website works when a homeowner can see the jobs you do, send photos of their list and get a price without a phone call. State your license number on every page, or state that you are not licensed if you work under the $1,000 minor work exemption, and only list jobs that fit what you hold. Build the quote form for several jobs with photos, show real finished repairs and set up Google as a service-area business. Most handyman sites fit the Business Site package from $450, and booking with deposits or a property manager portal makes it a Full Custom Build from $1,200. The website cost calculator gives a quick estimate for your own list of pages.`,
  },
  {
    slug: 'appliance-repair',
    name: 'Appliance repair',
    noun: 'appliance repair business',
    h1: 'Appliance repair websites that book the service call with the brand and model already filled in',
    metaTitle: 'Appliance Repair Website Design | Booking, Brand Pages & BHGS Rules | Thomas Osayi',
    description: 'Websites for appliance repair companies: brand pages, a diagnostic fee shown up front, booking with appliance, brand and model fields, service-area SEO and California BHGS rules.',
    intro: 'Nobody plans to look for an appliance repair company. The refrigerator is warm, the washer will not drain or the oven stopped heating the day before guests arrive, and the search happens on a phone in the kitchen. The person wants to know whether you fix their brand, what the service call costs, whether you cover their area and how soon you can come. An appliance repair website should answer those in one screen and collect the brand, model and symptom when they book, so your technician arrives with the right parts.',
    mustHaves: [
      { title: 'Brand pages for the brands you really service', text: 'A page for each brand you work on, with the appliance types and common problems you fix for it, written from your own service experience.' },
      { title: 'The service call and diagnostic fee shown up front', text: 'What the visit costs, whether it is credited toward the repair, and what happens if the repair is not worth doing, stated before anyone books.' },
      { title: 'Booking that asks for appliance, brand and model', text: 'Appliance type, brand, model number, the symptom and a photo of the model label, so the technician can check parts before the visit.' },
      { title: 'Service-area coverage that matches Google', text: 'The cities or ZIP codes you serve, the same as your Google Business Profile, with realistic response times.' },
      { title: 'State registration details', text: 'Your firm name and address as shown on your California service dealer registration, with the registration number shown on invoices and, optionally, on the site.' },
    ],
    mistakes: [
      'Using manufacturer logos and phrases like authorized service center without a real agreement with the brand',
      'Hiding the service call fee until the technician arrives',
      'A booking form that only asks for a name and phone number, so every job starts with a call back to find out the model',
      'Listing every brand ever made instead of the ones your technicians are trained and stocked for',
    ],
    related: ['astiglow', 'artistic-printing'],
    service: 'nextjs-website-development',
    packageHint: 'Most appliance repair sites fit the Business Site package from $450: up to five pages, a booking form with appliance, brand and model fields, the fee page and local SEO. Brand pages beyond five, online scheduling against technician calendars or deposit payments make it a Full Custom Build from $1,200.',
    faqs: [
      { q: 'Do appliance repair businesses need to register in California?', a: 'Yes. Business and Professions Code section 9840 makes it unlawful to act as a service dealer without registering, and the Bureau of Household Goods and Services handles that registration for each place of business. This is general information, not legal advice.' },
      { q: 'Which appliances does California\'s service dealer law cover?', a: 'Section 9801 defines major home appliances to include refrigerators, freezers, ranges, washers, dryers, dishwashers and similar devices normally used for personal, family, household or home office purposes.' },
      { q: 'Does a California appliance repair company have to quote the service call fee?', a: 'Yes. BHGS regulation 2752 requires the service dealer to quote the service call charge, and the diagnosis fee if one is charged, before each service call.' },
      { q: 'Does an appliance repair website need to show the registration number?', a: 'In the BHGS regulations I read, repair ads must show the firm name and address as on the registration certificate and the business phone number, while the registration number is required on invoices. Many companies show the number on the site anyway.' },
      { q: 'Is appliance repair available in Google Local Services Ads?', a: 'Yes. Google lists appliance repair services among the available Local Services Ads categories in the United States at the time of writing.' },
      { q: 'What does an appliance repair website cost with Thomas Osayi?', a: 'Most appliance repair sites fit the Business Site package from $450, and sites with many brand pages, scheduling against technician calendars or deposits start at $1,200 as a Full Custom Build.' },
    ],
    guide: `Appliance repair is a trade where the customer usually knows the symptom and almost nothing else. They can tell you the dryer runs but does not heat. They rarely know the model number, whether a part is in stock, or what a fair service call costs. A good website closes that gap before the technician leaves the shop: it shows the fee, confirms you fix their brand, and collects the model and a photo of the label at booking.
I have not built a site for an appliance repair company. The closest work I have done is the booking flow for Astiglow, a waxing studio where a client picks a service with a price before choosing a time, and the quote intake for Artistic Printing, where requests arrive with the details the shop needs. A repair booking uses both: pick the appliance and brand, see the fee, then choose a window.
![Step one of the booking flow I built for Astiglow: choose a service, with prices shown](/shots/astiglow-book.jpg)
This page is general information about websites, not legal advice. Check current rules with the Bureau of Household Goods and Services and an attorney before you publish.
## Does an appliance repair business need to register in California?
Yes: a business that repairs major home appliances for pay must register as a service dealer with the Bureau of Household Goods and Services before doing the work.
The bureau, part of the Department of Consumer Affairs, took over the program once known as the Bureau of Electronic and Appliance Repair. Business and Professions Code section 9801 defines a service dealer as anyone who, for compensation, repairs or services major home appliances or personal electronics, or holds themselves out to the public as offering those services. The same section lists refrigerators, freezers, ranges, washers, dryers, dishwashers and similar devices as appliances. Section 9840 says it is unlawful to act as a service dealer without first registering, and section 9830 requires registration for each place of business and each drop-off location.
For the website, holds themselves out matters. A site that advertises repairs counts as offering the service, so get the registration in place before the site goes live.
## What does a repair ad need to show in California?
The firm name and address as shown on your service dealer registration, and the business phone number.
BHGS regulation 2751 sets the content of repair advertising. In the version of the regulations I read, it requires the firm name and address as shown on the state registration certificate and the business telephone number. The registration number itself is required on invoices under regulation 2725, rather than in every ad. Many companies show it in the footer anyway, since it lets a customer check you on the bureau's license lookup.
Section 9841 also lists untrue or misleading advertising as grounds for discipline. That rules out the phrase most often abused in this trade: authorized service for a brand you have no agreement with. If you are a factory authorized servicer for a brand, say so and be ready to show it. If not, say you repair that brand, which is accurate and still ranks.
## How should a diagnostic fee be shown?
On the fee page and in the booking flow, before the customer picks a time, with a plain explanation of what it covers.
Regulation 2752 requires a service dealer to quote the service call charge, and the diagnosis fee if one is charged, before each service call, and says no charges can be added to the quoted service call charge except as section 9844 allows. Section 9844 requires a written estimate before any repair work, and the regulations say the estimate includes parts, labor and the initial service call.
So the site should state, in one short block: the service call or diagnostic fee, whether it is credited toward the repair if the customer goes ahead, and what happens if the repair is not worth the cost of the appliance. Put the same block on the booking confirmation. A customer who agreed to the fee in writing before the visit has nothing to dispute at the door.
> Add a checkbox on the booking form that says the customer has read the service call fee. It costs nothing to build and gives you a record that the fee was quoted before the visit.
## What should the booking form ask?
Appliance type, brand, model number, the symptom, a photo of the model label, the address and a time window.
Start with the appliance as large buttons: refrigerator, freezer, washer, dryer, dishwasher, range or oven, cooktop, microwave, other. Then the brand from a list of the brands you service, so an unsupported brand can be flagged before booking. The model number field should come with a short note on where the label usually sits (inside the refrigerator door frame, under the washer lid, behind the dryer door) and an optional photo upload, because people often type it wrong.
Then the symptom as choices for that appliance, such as not cooling, leaking, not draining, no heat, error code on display, with a box for the code. Finish with the address or ZIP code, a time window, and whether the appliance is under a manufacturer or home warranty, since warranty work often goes through another company.
## Should an appliance repair site have brand pages?
Yes, one page per brand your technicians are trained and stocked for, each with real content about that brand.
People search by brand and symptom together, so a brand page is often what ranks. A useful one lists the appliance types you repair for that brand, the problems you see most, typical turnaround on parts and whether you service high end lines. It also repeats the fee block and the booking button. Do not use manufacturer logos unless the brand allows it, and do not imply a partnership you do not have. Ten strong brand pages beat fifty thin ones.
## How do Google Local Services Ads work for appliance repair?
Appliance repair services is one of the Local Services Ads categories Google lists as available in the United States at the time of writing, with ads charged per lead.
Google's help center says businesses can earn a Google Verified badge after its screening process, and that pre-badge ads, which can send leads before onboarding is finished, need a license or business registration and an acknowledgment that you hold all appropriate business licenses. For a California appliance repair company, your BHGS registration is the obvious document to have ready. Google's Ads help center also lists appliance repair in the first phase of moving Local Services Ads into Google Ads campaigns with pay-per-lead goals, starting in August 2026, so expect the setup screens to change.
The website still matters when you run ads, because many people check your site before they call. Make sure the hours, fee and service areas on the site match the ad and your Google Business Profile.
## How is this different from an HVAC or electrician site?
Appliance repair is registered with BHGS rather than licensed by the CSLB for the repair work itself, and it is driven by brand and model rather than by system size.
Section 9805 says a registrant does not need a contractor license when the work consists only of certain installation, repair or maintenance of appliances. Built-in installs, gas line work or new circuits can cross into contractor territory, so check before you advertise them. The plumbers and HVAC page and the electricians page cover those trades.
## The bottom line
An appliance repair website works when a person standing next to a broken appliance can confirm you fix their brand, see the service call fee and book with the model number in one visit. Register with the Bureau of Household Goods and Services before you advertise, show your firm name and address as registered, quote the fee before the visit, and only claim authorized service you can prove. Build brand pages for the brands you stock and keep service areas consistent with Google. Most appliance repair sites fit the Business Site package from $450, and scheduling against technician calendars or many brand pages makes it a Full Custom Build from $1,200.`,
  },
];
