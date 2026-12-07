// Industry pages, generated batch J (Dec 7 2026).
import type { Industry } from '../landing';

export const industriesGenJ: Industry[] = [
  {
    slug: 'solar-installers',
    name: 'Solar installers',
    noun: 'solar company',
    h1: 'Solar installer websites that earn trust before the first site visit',
    metaTitle: 'Solar Installer Website Design | Solar Company Websites | Thomas Osayi',
    description: 'Websites for solar and battery installers with utility bill upload quote forms, honest savings estimates, net billing explained, financing options and your CSLB license shown.',
    intro: 'Homeowners shopping for solar have usually heard three pitches already, often from someone at the door, and they arrive at your site skeptical. They want to know whether solar still makes sense under California net billing, what a system and a battery would cost, whether to buy, finance or lease, and whether you are a real licensed installer who will still answer the phone in ten years. A solar website wins by answering those questions plainly and making it easy to send a utility bill for a real estimate.',
    mustHaves: [
      { title: 'A quote request with utility bill upload', text: 'Address, roof details and a photo or PDF of the last bill, or twelve months of usage, so your designer can size a system before anyone visits the house.' },
      { title: 'Savings estimates framed honestly', text: 'Show how an estimate is calculated and what it depends on, and say clearly that bill savings estimates are not a guarantee.' },
      { title: 'Net billing explained in plain words', text: 'A page on how exports are credited for new customers in PG&E, SCE and SDG&E territory, and why that makes batteries and system sizing matter more.' },
      { title: 'Cash, loan, lease and PPA side by side', text: 'Who owns the system, who gets any tax benefits, what happens when the house is sold and what the customer pays over time for each option.' },
      { title: 'License, warranties and monitoring', text: 'Your CSLB license number and classification on every page, the equipment and workmanship warranties you offer, and how customers see production in a monitoring app.' },
    ],
    mistakes: [
      'Headline savings claims like "eliminate your bill" with no assumptions shown',
      'Savings pages still written for the old net metering rules that closed to new customers in 2023',
      'A lead form that collects a phone number and nothing else, so every lead needs a long discovery call',
      'No license number on the site, or advertising battery work the license does not cover',
    ],
    related: ['artistic-printing', 'fieldops'],
    service: 'nextjs-website-development',
    packageHint: 'Most solar installers fit the Business Site package from $450, with service pages, a quote form that accepts bill uploads, financing and net billing explainers and local SEO. A custom savings estimator, a customer portal with project status or an internal job pipeline make it a Full Custom Build from $1,200.',
    faqs: [
      { q: 'Does a solar company need its license number on its website in California?', a: 'Yes. California requires licensed contractors to include their license number in all advertising, and CSLB lists any website that solicits business as advertising. This is general information, not legal advice.' },
      { q: 'Which CSLB license covers solar installation?', a: 'The C-46 Solar classification covers installing, maintaining and repairing thermal and photovoltaic solar systems, and the C-10 Electrical classification definition names solar photovoltaic cells directly.' },
      { q: 'Can a C-46 contractor install batteries?', a: 'Under CSLB regulation section 832.46, a C-46 licensee may install a battery energy storage system only as incidental and supplemental to a photovoltaic installation and only up to 80 kilowatt-hours, so check what your license allows before advertising battery work.' },
      { q: 'What is the California Solar Consumer Protection Guide?', a: 'It is a CPUC guide that residential solar providers in PG&E, SCE, SDG&E and several smaller utility areas must have customers initial and sign, and upload with the interconnection application along with the contract and the CSLB Solar Energy System Disclosure Document.' },
      { q: 'Should a solar website have a savings calculator?', a: 'Only if it shows its assumptions and says that results are estimates, not guarantees. A simple form that sends you the utility bill for a real proposal is often more useful and more honest.' },
      { q: 'What does a solar installer website cost with Thomas Osayi?', a: 'Most solar installer sites fit the Business Site package from $450, and builds with a custom savings estimator or a customer project portal start at $1,200 as a Full Custom Build.' },
    ],
    guide: `Solar is a big, slow, trust-heavy purchase. A homeowner might spend months reading, collecting quotes and asking neighbors before signing a contract that lasts longer than most car loans. Many of them have already had a pushy pitch at the door. Your website is where they decide whether you are the careful, licensed installer or one more salesperson, and in California it also has to reflect real rules about licensing, disclosures and how solar credits work now.
I have not built a site for a solar company. The closest work I have done is the quote intake for Artistic Printing, a commercial printer, where each request arrives with the details needed to price the job, and FieldOps, a scheduling tool with Outlook Calendar sync for field teams. A solar site needs both ideas: a quote request that collects what your designer needs, and a clean handoff to whoever schedules the site survey.
## How should a solar quote request work?
A good solar quote request collects the address, a recent utility bill and a few roof questions, so your team can draft a real proposal before the first visit.
Keep the first step short: name, address, email, phone and a file upload for the latest electricity bill, with a note that twelve months of usage is even better. Then ask a handful of optional questions: roof type and age, shading, whether they plan an EV or a heat pump, interest in a battery, and whether they own the home. Each answer changes the design, and asking up front saves a long discovery call.
The upload needs care. A utility bill contains a name, address and account number, so the file should go to private storage, never a public link, and only your team should be able to open it. The confirmation email should say what happens next and roughly when.
> Let people send a photo of the bill straight from their phone. Most homeowners will not find a PDF, but they can photograph the paper bill on the counter.
## How do you show solar savings estimates honestly?
Show how an estimate is built and what it depends on, and say plainly that bill savings estimates are not guarantees.
The CPUC's consumer guide page says it directly: electricity bill savings estimates do not guarantee savings. Your site should sound the same. Instead of a headline promise, explain the inputs: current usage, the rate plan, system size, roof direction and shading, battery or no battery, and expected rate changes. If you show an example, label it as an illustration and give its assumptions next to the number.
A calculator can help visitors, but only when its assumptions are visible and editable, and its result says it is an estimate. A simpler option is a form that sends you the bill and returns a real proposal. In California, the CSLB Solar Energy System Disclosure Document, which goes on the front of residential solar contracts, already includes a standardized bill savings estimate, so anything on your site should be consistent with what the customer will see there.
## How should the site explain net billing in California?
Explain that new rooftop solar customers of the large utilities are on the Net Billing Tariff, which credits exported power at lower values than the old net metering, so system sizing and batteries matter more.
According to the CPUC, the Net Billing Tariff applies to customers who submit an interconnection application on or after April 15, 2023. Exports are credited based on the CPUC Avoided Cost Calculator, values that are usually lower than what customers pay for imported power, and the CPUC says the original customer is guaranteed use of the tariff for nine years. Customers already on NEM 2.0 can generally stay on it for 20 years from interconnection. Many homeowners still call the new rules NEM 3.0, and utilities market it as the Solar Billing Plan, so use those names on the page too.
A good explainer covers what this means in practice: using more of your own power during the day, why evening exports can be worth more, and why a battery changes the math. Smaller utilities such as Liberty, Bear Valley and PacifiCorp have their own tariffs, so if you serve those areas, say so.
## How should loans, leases and PPAs be explained?
Lay out cash, loan, lease and power purchase agreement options side by side, with who owns the system and what the customer pays over time.
For each option, answer the same questions: who owns the equipment, who maintains it, who receives any tax credits or incentives, what the monthly or upfront cost looks like, what happens if the house is sold, and what happens at the end of the term. Leases and PPAs often include payment escalators, and that should be stated clearly on the page instead of discovered in the contract.
If you work with specific lenders or leasing partners, name them and link their own disclosures. Avoid "free solar" or "no cost" language. The CPUC guide exists largely because customers misunderstood financing, and plain comparisons are the best defense against that confusion.
## How should a solar company display its CSLB license?
Put your license number and classifications on every page, because California requires the license number in all advertising and CSLB counts websites.
CSLB's advertising guidelines list any website or post that solicits business online as advertising, set a civil penalty of $100 to $1,000 for a first offense without the number, bar advertising work outside your classifications, and say you may not advertise that you are bonded. The C-46 Solar classification covers installing, modifying, maintaining and repairing thermal and photovoltaic solar systems. The C-10 Electrical definition names solar photovoltaic cells directly.
Batteries need extra care. Under CSLB regulation section 832.46, a C-46 licensee may install a battery energy storage system only as incidental and supplemental to a photovoltaic installation, and only up to 80 kilowatt-hours. If you advertise standalone battery installs, retrofits or battery service, make sure your license covers that work. This is general information, not legal advice, so confirm with CSLB or counsel.
## What does the CPUC Solar Consumer Protection Guide require?
Residential solar providers in the covered utility areas must have customers initial and sign the CPUC guide, and upload it with the interconnection application.
The CPUC says providers interconnecting residential customers in PG&E, SCE, SDG&E, Bear Valley, PacifiCorp and Liberty territory must collect the customer's initials and signature on the guide, and give them time to read it first. Its decision D.18-09-044 requires three documents before interconnection in the large utility areas: the signed guide pages, the installation contract and the CSLB Solar Disclosure Document. The CPUC also recommends giving the guide at first contact, in the language the customer was first approached in. Version 4 was published in 2025, and the CPUC says interconnection applications with contracts signed on or after December 15, 2026 must include Version 4.
A website can help with all of this: link the current guide from your financing and process pages, explain each step from proposal to permission to operate, and offer translated versions. Check the CPUC page for current requirements. This is general information, not legal advice.
## How should warranties, monitoring and reviews appear?
List each warranty you offer separately, show how customers monitor their system, and put real reviews near the quote form.
Separate the equipment warranties from the manufacturers, your own workmanship warranty and any roof penetration warranty, with their length and who handles a claim. Explain monitoring: which app, what the homeowner sees and who watches for faults. Add a page on what happens if your company is acquired or closes, because long-term support is a real worry. Reviews should be real and linked to their source, and project photos should come with the system size and city. Never promise production numbers you do not track.
## The bottom line
A solar site works when a skeptical homeowner can send a utility bill, understand net billing and financing, see honest assumptions behind any savings number and confirm your license without calling. Most installers fit the Business Site package. A custom savings estimator, a customer project portal or an internal pipeline make it a Full Custom Build. The website cost calculator gives a rough number for your own company, and the roofers and general contractors page covers the licensing basics that apply to most California trades.`,
  },
  {
    slug: 'pest-control-companies',
    name: 'Pest control companies',
    noun: 'pest control company',
    h1: 'Pest control websites that book same-day visits and answer the safety questions',
    metaTitle: 'Pest Control Website Design | Exterminator Websites | Thomas Osayi',
    description: 'Pest control websites with same-day request forms, recurring service plans, honest pet and child safety answers, treatment prep instructions and your license details shown.',
    intro: 'Nobody searches for pest control on a calm day. They found droppings in the pantry, a wasp nest by the door or bed bugs after a trip, and they want someone out quickly. Before they book, most also ask the same thing: is the treatment going to hurt my kids or my dog? A pest control site has to make the fast request easy, answer the safety question honestly, and explain what the customer must do before the technician arrives.',
    mustHaves: [
      { title: 'A fast request path with real timing', text: 'Tap to call, a short form with the pest, address and photo, and honest wording on whether same-day visits are possible today.' },
      { title: 'Recurring service plans explained', text: 'What a quarterly or monthly plan covers, which pests, how often visits happen, what callbacks cost and how to cancel.' },
      { title: 'Pet and child safety answers without false promises', text: 'What you apply, where, how long to keep people and pets away and how customers get product details, written without calling any pesticide safe.' },
      { title: 'Treatment prep instructions per service', text: 'Separate checklists for general pest, rodents, bed bugs, termites and fumigation, sent by email and on their own pages.' },
      { title: 'License and registration details', text: 'Your company name exactly as registered with the Structural Pest Control Board, your registration number, the branches you hold and a pointer to the Board license lookup.' },
    ],
    mistakes: [
      'Calling treatments "safe", "nontoxic" or "harmless to pets", claims California pest control rules treat as misleading',
      'One generic page for every pest, with no prep instructions for bed bugs or fumigation',
      'Dozens of copy and paste city pages with only the town name changed',
      'Hiding how recurring plans renew and how to cancel them',
    ],
    related: ['fieldops', 'astiglow'],
    service: 'nextjs-website-development',
    packageHint: 'Most pest control companies fit the Business Site package from $450, with pest and service pages, a photo request form, plan pages, prep instructions and local SEO. Online plan sign-up with recurring billing, a customer portal for visit history or an internal route board make it a Full Custom Build from $1,200.',
    faqs: [
      { q: 'Can a pest control website say its treatments are safe for pets and kids?', a: 'Not in California without real risk. The Structural Pest Control Board regulation on false and misleading advertising lists claims that a pesticide or application is safe, nonpoisonous, harmless or nontoxic to humans and pets, even with "when used as directed". This is general information, not legal advice.' },
      { q: 'What should the site say instead about pet and child safety?', a: 'Describe what you apply and where, how long people and pets should stay out of treated areas, what the label and your technician advise, and how to request the product name and active ingredients before the visit.' },
      { q: 'Do customers get notice before a pesticide treatment?', a: 'Yes. California Business and Professions Code section 8538 requires a written notice naming the pest, the pesticides and their active ingredients, with a caution statement, at least 48 hours ahead for Branch 1 fumigation and before application for Branch 2 and 3 work.' },
      { q: 'Should a pest control site show its license or registration number?', a: 'It is a strong trust signal. Show the company name exactly as registered, the registration number and the branches you hold, and point visitors to the Structural Pest Control Board license lookup, then confirm any display rules with the Board.' },
      { q: 'How many city pages should a pest control company have?', a: 'Only as many as you can fill with specific local detail, such as the pests common there and the housing types you treat, with one service area page for the rest, because near identical city pages count as doorway pages under Google spam policies.' },
      { q: 'What does a pest control website cost with Thomas Osayi?', a: 'Most pest control sites fit the Business Site package from $450, and builds with online plan sign-up, recurring billing or a customer portal start at $1,200 as a Full Custom Build.' },
    ],
    guide: `Pest control sits between an emergency trade and a subscription business. The first visit usually starts with a problem someone wants gone today. The business that lasts is built on recurring plans that keep customers for years. A pest control website has to serve both, and it has to handle something most trade sites never face: questions about chemicals in a home with children and pets, which California regulates closely in advertising.
I have not built a site for a pest control company. The closest work I have done is FieldOps, a job scheduling tool with Outlook Calendar sync for field teams, and the online booking flow for Astiglow, a waxing studio, where clients choose a service and book without calling. A pest control site needs both: a request that lands cleanly in the schedule, and plans a customer can understand and choose online.
## What should a pest control website show first?
It should show your phone number, whether you can come today, the pests you handle and the area you serve, with a short request form one tap away.
On a phone, the first screen needs a tap to call button, a Request service button and a line on timing that stays true, such as same-day visits for requests before a set hour when the schedule allows. Below that, show pest cards: ants, cockroaches, rodents, spiders, wasps and bees, bed bugs, termites. Each card should lead to its own page with what you do, how many visits it usually takes and what the customer needs to prepare.
Reviews belong near the request button, from a real source, ideally mentioning the pest and the neighborhood. A visitor with mice in the kitchen trusts a review about mice in a kitchen more than a general five-star rating.
## How should same-day and emergency requests work?
The request should take under a minute: pest, address, a photo, the best time to reach them and a phone number, with an honest confirmation of what happens next.
A photo matters more here than in most trades. A clear picture of droppings, an insect or wood damage lets your office identify the pest and send the right technician with the right equipment. Ask whether the home has children, pets, anyone pregnant or anyone with breathing problems, because it changes the treatment plan.
The confirmation should say when someone will call, whether same-day is likely, and what to do in the meantime, such as sealing food or keeping pets out of the affected room. For stinging insects, add a line about calling 911 for anyone having a severe allergic reaction. Requests should land in your scheduling software or a shared inbox, never only in one person's email.
## How should recurring service plans be presented?
Give each plan a clear card with the pests covered, visit frequency, what a callback between visits costs, the starting price if you publish one and how to cancel.
Quarterly general pest plans are common, but customers compare them badly when every company words them differently. Spell out what is included: exterior perimeter treatment, interior on request, web removal, rodent monitoring, termite inspections or not. State whether callbacks between scheduled visits are free. If plans renew automatically and customers sign up online, California's Automatic Renewal Law requires clear terms, affirmative consent and an online way to cancel, so have counsel review the wording.
A plan comparison page also helps search, since people look up quarterly pest control or monthly pest control and what it costs. This is general information, not legal advice.
> Put a short "what happens on a visit" timeline on every plan page. Customers who know what the technician will do let them in on time.
## How should a site answer pet and child safety questions?
Answer with facts about what you apply, where and how long to stay away, and never describe a pesticide or a treatment as safe.
California's Structural Pest Control Board regulation on false and misleading advertising, 16 CCR section 1999.5, lists claims that a pesticide application, a pesticide or its ingredients are safe, including words such as safe, nonpoisonous, harmless or nontoxic to humans and pets, with or without "when used as directed". It also lists claims that work is endorsed or approved by a federal or state agency. That rules out the most common phrases on pest control sites.
What you can do is be specific: which areas get treated, what form the product takes (bait stations, crack and crevice gel, exterior spray), how long people and pets should stay off treated surfaces, and how to get the product name and label before the visit. Section 8538 of the Business and Professions Code already requires a written notice naming the pest, the pesticides and active ingredients, and a caution statement. If you offer lower-toxicity or integrated pest management options, describe the methods rather than calling them safe. This is general information, not legal advice.
## What treatment prep instructions belong on the site?
Each service that needs preparation should have its own checklist page, sent again by email after booking, because unprepared homes are the main reason treatments fail or get rescheduled.
Bed bugs need the most: laundering bedding on high heat, bagging clothes, clearing floors and leaving furniture in place. Cockroach treatments often need cabinets emptied. Rodent work needs pets kept away from bait stations. Fumigation needs the longest list, often including bagging food and medicine, opening interior doors and arranging somewhere to stay. Section 8538 says Branch 1 fumigation notices go out at least 48 hours before application, so the prep page and notice should reach the customer well before the tent goes up. Write each checklist from your technicians' real instructions, not a generic template.
## How should license and registration details appear?
Show your company name exactly as registered with the Structural Pest Control Board, your registration number and the branches you hold, and point people to the Board license lookup.
California licenses structural pest control in three branches: Branch 1 fumigation, Branch 2 general pest and Branch 3 termite or wood-destroying organisms. Business and Professions Code section 8650 requires work to be done in the name on the license or registration, so the business name on your site should match. List only the branches you hold, and do not advertise fumigation unless you are set up to do it legally. The Board publishes a license lookup at pestboard.ca.gov where customers can confirm a company. I did not find a Board rule spelling out exactly how registration numbers must appear on websites, so confirm current display requirements with the Board. This is general information, not legal advice.
## How many service area pages should a pest control company have?
Only as many as you can fill with specific local detail, plus one service area page listing everywhere else you go.
A page for a city is useful when it says something true and local: the pests you see most there, the housing you treat (older wood homes, apartments, hillside properties), typical response times and real jobs nearby. Thirty pages with only the city name swapped help nobody and count as doorway pages under Google's spam policies. Your Google Business Profile, with accurate hours and a service area, does more for near me searches than thin city pages.
## The bottom line
A pest control site works when a worried homeowner can request a visit in under a minute, understand recurring plans, get honest safety information and prep instructions, and confirm your license. Most companies fit the Business Site package. Online plan sign-up with billing, a customer portal or an internal route board make it a Full Custom Build. The website cost calculator gives a rough number, and the plumbers and HVAC page covers the emergency request patterns that carry over.`,
  },
];
