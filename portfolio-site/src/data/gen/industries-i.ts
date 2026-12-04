// Industry pages, generated batch I (Dec 4 2026).
import type { Industry } from '../landing';

export const industriesGenI: Industry[] = [
  {
    slug: 'martial-arts-schools',
    name: 'Martial arts schools',
    noun: 'school',
    h1: 'Martial arts school websites that book trial classes and answer parents',
    metaTitle: 'Martial Arts, BJJ & Karate School Website Design | Thomas Osayi',
    description: 'Websites for martial arts, BJJ and karate schools with free trial class booking, kids and adult programs, belt paths explained, online waivers and clear membership terms.',
    intro: 'Most people who find a martial arts school online are deciding something slightly scary: walking onto a mat for the first time, or handing their child to an instructor they have never met. They want to know which program fits, when classes run, what a membership really costs and how to try one class without a sales pitch. A good dojo website answers those questions in that order and makes the free trial the easy next step.',
    mustHaves: [
      { title: 'Free trial class booking', text: 'A short form or calendar that books a real first class by program and age, then confirms what to wear, when to arrive and who will meet them at the door.' },
      { title: 'Kids and adult programs on separate pages', text: 'Little ninjas, kids, teens, adult BJJ, no-gi, karate or kickboxing each get their own page with ages, class length, goals and the schedule for that program.' },
      { title: 'The belt or rank path explained', text: 'How ranks work at your school, roughly how long students spend at each level, how testing or promotion happens and whether testing carries a fee.' },
      { title: 'Waivers signed before the first class', text: 'An online liability waiver that adults sign for themselves and parents sign for children, stored with a timestamp so nobody fills in paper at the front desk.' },
      { title: 'Instructor credentials and safety', text: 'Each instructor with their rank, lineage or certifying organization, years teaching, first aid status and the safety rules for kids classes.' },
    ],
    mistakes: [
      'One generic schedule image for every program, so parents cannot tell which class is for a seven year old',
      'Hiding all membership prices and contract terms until the trial class',
      'A paper waiver at the front desk that holds up the first class and gets lost in a drawer',
      'Instructor bios that list trophies but never say how they teach beginners or children',
    ],
    related: ['astiglow', 'guardian-mindcare'],
    service: 'nextjs-website-development',
    packageHint: 'A single school with program pages, a trial class booking form, an embedded schedule and waiver links fits the Business Site package from $450. Online memberships with billing, a custom waiver flow or a student portal for belt progress make it a Full Custom Build from $1,200.',
    faqs: [
      { q: 'Should a martial arts school offer free trial booking online?', a: 'Yes. A form that books a real first class by program and age, with a confirmation that says what to wear and when to arrive, turns a nervous visitor into someone standing on your mat.' },
      { q: 'Can students sign a liability waiver online?', a: 'Yes. California Civil Code section 1633.7 says a signature may not be denied legal effect solely because it is electronic, though whether a particular waiver holds up depends on its wording and the facts. This is general information, not legal advice.' },
      { q: 'Who signs the waiver for a child?', a: 'A parent or legal guardian should sign for anyone under 18, and the form should record who signed, their relationship to the student and when, with the wording reviewed by a lawyer in your state.' },
      { q: 'Should we explain our belt system on the website?', a: 'Yes. A short page on ranks, typical time between promotions, how testing works and any testing fees answers one of the most common parent questions before the trial class.' },
      { q: 'Do California rules apply to auto-renewing memberships?', a: 'California\'s Automatic Renewal Law requires clear terms, affirmative consent and, for people who signed up online, a way to cancel online. Check with counsel how it and any other membership contract rules apply to your school.' },
      { q: 'What does a martial arts school website cost?', a: 'Thomas Osayi builds martial arts school sites on the Business Site package from $450, or a Full Custom Build from $1,200 when the site handles memberships, billing or a student portal.' },
    ],
    guide: `A martial arts school is not a gym with mats. People do not join for equipment or opening hours. They join for a program, an instructor and a path, and many of the people signing up are parents enrolling a child who has never trained. That changes what the website has to explain: who each class is for, how ranks work, what the first class feels like, and what the family is agreeing to when they sign a waiver and a membership.
I have not built a site for a martial arts school. The closest work I have done is the online booking flow for Astiglow, a waxing studio, where a client picks a service and books without calling, and the intake for Guardian MindCare, which starts by asking who the care is for because the person filling in the form is often not the person receiving it. A dojo has both patterns: book a first class, often on behalf of someone else.
## What should a martial arts school website do first?
It should show which programs you run, for which ages, and offer one clear button to book a free trial class.
On a phone, the first screen needs your style in plain words (Brazilian jiu-jitsu, karate, taekwondo, Muay Thai), the neighborhood you are in, a Book a free class button and a tap to call. Directly below, show program cards by age: little kids, kids, teens and adults. A parent should find the right class in one tap, and an adult beginner should not have to scroll past three kids programs to find theirs.
The schedule comes next, filtered by program. If your membership software publishes a schedule widget, embed it. If not, keep the schedule in one editable place and never as a screenshot, because a schedule image goes stale the first time a class moves.
## How should free trial class booking work?
Trial booking should ask a few questions, offer real class times for the right program, and confirm instantly with what to bring.
The form needs the student name, age or date of birth for kids, the program, a preferred class from the actual schedule, a phone number and an email. For kids, add a field for the parent name. Skip anything about fitness levels or injuries on this form; that belongs in the waiver and the conversation at the door.
The confirmation does as much work as the form. Tell them what to wear (a T-shirt and shorts, no zippers, or a loaner gi if you have one), when to arrive, where to park, who will greet them and how long the class lasts. Send a reminder the day before. Most no-shows are nerves, and a friendly reminder with an instructor name helps.
![The first step of the Astiglow booking flow I built, where a client chooses a service before picking a time](/shots/astiglow-book.jpg)
> Put a line under the trial button that says exactly what the free class includes and that there is no obligation. Parents who expect a hard sell after class often never book.
## How should kids and adult programs be presented?
Give each program its own page with the age range, class length, goals and schedule, because a parent and an adult beginner are reading for different reasons.
A kids page should talk about focus, confidence, respect and safety, how a typical class runs, the instructor to student ratio if you track it, and what parents can do during class. An adult BJJ page should talk about fitness, technique, whether sparring is required, gi and no-gi options and how a beginner eases in without getting hurt. Teens often deserve their own page too, since many schools treat them differently from both.
Separate pages also help search. A parent searching for kids karate near them should land on a kids karate page, not a home page that mentions karate once among six programs.
## Should the site explain your belt or rank system?
Yes, a short page on how ranks work answers one of the first questions parents ask and sets honest expectations about time and cost.
Explain the order of belts or ranks at your school, roughly how long students spend at each level, whether you use stripes or tips between belts, and how promotion happens: a formal test, an instructor decision, or attendance plus skills. If testing carries a fee, say so and say roughly how often it comes up. Families who discover testing fees after joining feel misled, even when the fee is reasonable.
Keep it specific to your school. BJJ promotions often depend on the instructor rather than a scheduled test, while many karate and taekwondo schools run regular testing days. A student portal that shows each student their attendance and current rank is possible later, but it is a custom feature, not a launch requirement.
## Can students sign liability waivers online?
Yes, an online waiver signed before the first class is faster for families and easier to keep track of, as long as the wording is right and you store who signed and when.
California Civil Code section 1633.7 says a signature may not be denied legal effect or enforceability solely because it is in electronic form, and that an electronic signature satisfies a law that requires one. That makes the format workable. Whether a particular waiver protects you depends on its wording, the activity and the facts, and a parent signing for a child raises its own questions, so have a lawyer in your state write or review the text.
On the site, the waiver should be its own step after trial booking, with the full text visible, the participant name, a parent or guardian name and relationship for minors, a typed or drawn signature, and a stored timestamp. Many booking and membership platforms include waivers already, and using theirs keeps everything on one student record. This is general information, not legal advice.
## How should memberships and billing appear on the site?
Show starting prices or ranges per program, the contract length, how billing renews and how to cancel, in plain words before anyone signs.
Many schools hold prices back for the conversation after the trial. You can still say how pricing works: monthly or term memberships, family discounts, what uniforms cost, and whether there is a registration fee. Hiding everything pushes careful parents to the school that shows a number.
Billing terms deserve care. California's Automatic Renewal Law, as amended effective July 1, 2025, requires express affirmative consent to auto-renewal terms, clear disclosure of the charge and how to cancel, and an online way to cancel for people who signed up online. California also has a separate law for health studio contracts, and whether it reaches your memberships is a question for counsel. If the site takes payments directly, that is a billing feature, usually through your membership software or Stripe. This is general information, not legal advice.
## What do parents want to know before they enroll?
Parents want to know who will teach their child, how the school keeps kids safe, and what a normal week looks like.
Give each instructor a short profile with their rank, lineage or certifying organization, years teaching, whether they hold current first aid or CPR training, and a sentence on how they work with beginners. Then add a safety section: how kids are supervised, your policy on contact and sparring by age, pickup rules, and how parents can watch. Photos of real classes help, but only post children with written permission from a parent, and avoid full names. A short FAQ covering missed classes, makeup classes, holidays and what happens if a child wants to quit answers most of the calls your front desk gets.
## The bottom line
A martial arts school site works when a parent or an adult beginner can find the right program, understand the belt path and the real cost, sign the waiver and book a free first class without calling. A single school with program pages, trial booking, an embedded schedule and waiver links fits the Business Site package. Memberships billed through the site, a custom waiver flow or a student rank portal make it a Full Custom Build. The website cost calculator gives a rough number for your own school.`,
  },
  {
    slug: 'electricians',
    name: 'Electricians',
    noun: 'electrical business',
    h1: 'Websites for electricians that win panel upgrades, EV chargers and emergency calls',
    metaTitle: 'Electrician Website Design | Electrical Contractor Websites | Thomas Osayi',
    description: 'Electrician websites with your C-10 license shown correctly, emergency call buttons, panel upgrade and EV charger pages, photo quote requests, permit info and real service area pages.',
    intro: 'People find an electrician in two moods. One is a dead circuit, a burning smell or half the house in the dark, and they want someone who answers now. The other is a planned project, such as a panel upgrade, an EV charger or a remodel, where they compare a few contractors and want a clear quote. An electrician site has to serve both, and in California it also has to show the license the right way.',
    mustHaves: [
      { title: 'Your C-10 license number on every page', text: 'California requires the license number in all advertising, and CSLB counts websites. Put the number in the footer of every page and on the about page with the classification named.' },
      { title: 'An emergency path that tells the truth', text: 'A tap to call button on phones, real hours or on call status next to it, and a short safety note on when to call the utility or 911 first.' },
      { title: 'Panel upgrade and EV charger pages', text: 'Dedicated pages that explain when a panel upgrade is needed, how EV charger installs work, what the permit and inspection steps are and what drives the price.' },
      { title: 'Quote requests that take photos', text: 'Photos of the panel label, the meter and the garage wall where a charger will go let you scope the job before anyone drives out.' },
      { title: 'Service area pages with real local detail', text: 'A page for an area only when you can say something specific about it, such as the permit office, common housing stock or jobs done there.' },
    ],
    mistakes: [
      'No license number on the site, or a number that does not match the CSLB record',
      'Advertising solar, low voltage or other work outside the classifications you hold',
      'Dozens of copy and paste city pages with only the town name changed',
      'A quote form with no way to attach a photo of the panel',
    ],
    related: ['artistic-printing', 'astiglow'],
    service: 'nextjs-website-development',
    packageHint: 'Most electrical contractors fit the Business Site package from $450, with service pages, an emergency call path, a photo quote form and local SEO. Many service and area pages, an EV charger quote calculator or an internal job board make it a Full Custom Build from $1,200.',
    faqs: [
      { q: 'Does an electrician need a license number on their website in California?', a: 'Yes. Business and Professions Code section 7030.5 requires licensed contractors to include their license number in all forms of advertising, and CSLB guidance lists websites that solicit business as advertising. This is general information, not legal advice.' },
      { q: 'Can I say we are bonded on our website?', a: 'CSLB\'s advertising guidelines say contractors may not state in advertising that they are bonded, so leave that word off the site and stick to your license number and classification.' },
      { q: 'Do the electricians on my crew need to be certified?', a: 'According to the California Department of Industrial Relations, electricians who work for C-10 contractors must be state certified, with exceptions such as the licensed sole owner and the qualifying person on the license.' },
      { q: 'Should an EV charger page mention permits?', a: 'Yes. Most cities require an electrical permit and inspection for a charger circuit, and Los Angeles lists EV chargers among its express permits, so explaining who pulls the permit builds trust.' },
      { q: 'How many service area pages should an electrician have?', a: 'Only as many as you can fill with specific, useful detail for each area, and a single areas we serve page for the rest, because near identical city pages count as doorway abuse under Google\'s spam policies.' },
      { q: 'What does an electrician website cost with Thomas Osayi?', a: 'Most electrician sites fit the Business Site package from $450, and builds with an EV quote calculator, many area pages or internal tools start at $1,200 as a Full Custom Build.' },
    ],
    guide: `An electrical contractor's website has a harder job than most trade sites because the two kinds of visitors are so far apart. The emergency caller wants a phone number and a promise that someone will answer. The panel upgrade or EV charger customer wants to understand the work, the permit and the price before inviting anyone into the house. Both need to see a valid license, and in California that license number is not optional.
I have not built a site for an electrician. The closest work I have done is the quote intake for Artistic Printing, a commercial printer, where every request arrives with the specs needed to price it, and FieldOps, a job scheduling tool with Outlook Calendar sync for field teams. A good electrician site borrows from both: structured quote requests up front and clean handoff to whoever schedules the work.
## What should an electrician's website show first?
It should show your phone number, whether you handle emergencies today, the area you serve and your license number, with a second button for planned projects.
Split the top of the homepage into two paths. One is a tap to call button labeled for urgent problems. The other is Request a quote, for panel upgrades, EV chargers, remodels and lighting. Under the call button, add a short safety line: if there is fire, smoke or a downed line, call 911 or the utility first. That line is honest, and it tells the visitor you take safety seriously.
Below that, list the services people search for most: troubleshooting and repairs, panel upgrades, EV charger installation, lighting, remodel wiring and, if you do it, commercial work. Each should link to its own page.
## How should I display my C-10 license number?
In California, put your CSLB license number on every page of the site, because the law requires it in all advertising and CSLB treats websites as advertising.
Business and Professions Code section 7030.5 requires licensed contractors to include their license number in all forms of advertising, and CSLB's advertising guidelines list any website or post that solicits business on the internet. A first offense can carry a civil penalty of $100 to $1,000. The same guidelines say you cannot advertise work outside the classifications you hold, and that you may not state in advertising that you are bonded.
The C-10 classification covers placing, installing and connecting electrical wires, fixtures, appliances, raceways, conduits and solar photovoltaic cells that generate, transmit, transform or use electrical energy. If you also hold other classifications, name them; if you do not hold one, do not advertise its work. In practice I put the license number and classification in the footer, on the about page and in quote confirmation emails, and make sure the business name matches the CSLB record. Customers can check any license on the CSLB website, so a correct number is also a trust signal.
Crew certification is worth a line too. The California Department of Industrial Relations says electricians who work for C-10 contractors must be state certified, with exceptions such as a sole owner licensed in their own name and the qualifying person on the license. If your team is certified, saying so on the about page is a fair point of difference. Rules change, so check CSLB and DIR directly. This is general information, not legal advice.
## How should panel upgrade and EV charger pages work?
Each should explain when the work is needed, what the permit and inspection steps are, what drives the price and how to request a quote.
A panel upgrade page should cover the common reasons: adding an EV charger, a heat pump or an addition, an older panel, or a breaker that keeps tripping. Explain that the work usually needs a permit and an inspection, and that the utility may be involved if the service changes. In Los Angeles, LADWP says a service panel upgrade may be needed before a charger is installed, and LADBS lists EV chargers among its express permits that do not need plan review. Saying that you pull the permit yourself removes one of the homeowner's worries.
An EV charger page should explain the difference between plugging into an existing 240 volt outlet and installing a dedicated circuit with a hardwired charger, what decides the cost (distance from the panel, panel capacity, wall type, outdoor runs) and whether rebates may apply. For commercial or multifamily chargers, mention that projects funded or authorized by California state agencies must meet Public Utilities Code section 740.20, which requires an appropriately licensed contractor and at least one Electric Vehicle Infrastructure Training Program certified electrician on each crew, with more for ports of 25 kilowatts or higher. If your electricians hold EVITP certification, say so on that page.
> Write the price section as what drives the cost, then give a typical starting point only if you will honor it. A clear explanation wins more panel upgrade calls than a coupon.
## What should a quote request ask for?
Ask what your estimator would ask on the phone, and let the customer attach photos of the panel, the meter and the work area.
For most residential work the fields are name, phone, address or ZIP, the type of job, the age of the home if known, a short description and preferred visit windows. For EV chargers add the car model, where it parks, roughly how far that is from the panel and whether the garage is attached. A photo of the panel label tells you the brand and rating; a photo of the open panel shows free breaker space.
![The Artistic Printing homepage I built, with a Get your quote button in the hero](/shots/artistic-home.jpg)
Structured intake is the core of the site I built for Artistic Printing. The trade is different, but the lesson carries over: when the form collects the specs up front, every request arrives ready to price. Keep only name, phone, ZIP and job type required, use choices instead of typing where you can, and send a confirmation that says who will call and when.
## How do I build service area pages without doorway spam?
Write a page only for an area where you have something specific to say, and list the rest on a single areas we serve page.
Google's spam policies describe doorway abuse with examples that include pages targeted at specific regions or cities that funnel users to one page. For an electrician, a useful area page has local detail you could not paste into the next town: the permit office and how fast it issues electrical permits, the age of the housing stock (older homes often have undersized panels), recent jobs with photos, response times and reviews from that area. If you cannot write that, the town belongs on the shared list.
## How should reviews and proof appear?
Show real reviews near the quote button, photos of finished work, and the details that prove you are a legitimate licensed shop.
Pull a few recent reviews onto service pages, matched to the service where possible: a panel upgrade review on the panel upgrade page. Add photos of clean panel work and finished charger installs, since tidy work is something homeowners can judge from a picture. Years in business, the license number, any manufacturer certifications you actually hold and a named owner or lead electrician round it out. Ask for reviews in the job completion message while the customer is still happy.
## The bottom line
An electrician's site works when the emergency caller can reach a person in one tap, the planned project customer understands the permit, the price drivers and how to request a quote with photos, and everyone can see a valid C-10 license. Most electrical contractors fit the Business Site package. Many service and area pages, an EV charger quote calculator or an internal job board make it a Full Custom Build. The website cost calculator gives a rough number for your own business, and the websites for plumbers and HVAC companies page covers the emergency side for related trades.`,
  },
];
