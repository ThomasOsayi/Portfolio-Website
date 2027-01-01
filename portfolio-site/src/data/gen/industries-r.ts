// Industry pages, generated batch R (Jan 1 2027).
// Third-party facts were checked at the time of writing on cslb.ca.gov (C-54 Ceramic and Mosaic Tile, C-15 Flooring and Floor Covering, D-49 Tree Service and C-49 Tree and Palm classification pages, the 2023 Tree and Palm industry bulletin, the AB 2622 minor work bulletin and the advertising fast facts sheet), isa-arbor.com (ISA Certified Arborist credential page and certification application), treesaregood.org (Find an Arborist), and the City of Los Angeles Department of Building and Safety guidelines for regulated trees.
import type { Industry } from '../landing';

export const industriesGenR: Industry[] = [
  {
    slug: 'tile-and-flooring-contractors',
    name: 'Tile and flooring contractors',
    noun: 'tile or flooring business',
    h1: 'Websites for tile setters and flooring installers that turn photos and square footage into booked jobs',
    metaTitle: 'Website for Tile and Flooring Contractors | Project Galleries, Quotes & Measure Booking | Thomas Osayi',
    description: 'Websites for tile and flooring contractors: project galleries by material, quote requests with photos and square footage, in-home measure booking, material guides and CSLB license display.',
    intro: 'A homeowner shopping for new floors or a tiled shower is usually looking at two things: work that looks like the room they have in mind, and a fast way to get a number. They scroll through photos of oak floors, porcelain plank and zellige backsplashes, then they want to send a few pictures of their own room and the rough size without waiting a week for a callback. A tile and flooring website should show finished work sorted by material, collect the details you need to quote, let people book a measure or a showroom visit, and show your license number where California requires it.',
    mustHaves: [
      { title: 'Project galleries sorted by material', text: 'Separate galleries for hardwood, luxury vinyl plank, laminate, carpet, porcelain and ceramic tile, natural stone and showers, each photo labeled with the room, material and city.' },
      { title: 'A quote request that asks the right questions', text: 'Room type, approximate square footage, current floor, the material wanted, photo uploads of the space and a preferred timeline, so you can give a range before the visit.' },
      { title: 'Measure or showroom booking', text: 'A way to pick a time for an in-home measure or a showroom visit, with what to expect, how long it takes and whether there is a fee.' },
      { title: 'Material guides in plain language', text: 'Short pages comparing hardwood, engineered wood, LVP, laminate and tile on cost range, water resistance, comfort and upkeep, written from what you install.' },
      { title: 'License number and service area pages', text: 'Your CSLB license number on every page and a page per city or neighborhood you actually serve, with projects completed there.' },
    ],
    mistakes: [
      'One long gallery of mixed photos with no labels, so a visitor looking for a tiled shower scrolls past forty carpet jobs',
      'A contact form that only asks for name and phone, so every quote starts with a callback to ask about size and material',
      'Leaving the license number off the site, even though California counts electronic ads and listings as advertising',
      'Stock photos of floors you did not install, which customers notice when they ask to see the real job',
    ],
    related: ['artistic-printing', 'astiglow'],
    service: 'nextjs-website-development',
    packageHint: 'Most tile and flooring contractors fit the Business Site package from $450: up to five pages with galleries by material, a quote form with photo upload, measure booking and local SEO. A large filterable project library, a quote dashboard for your office or many service area pages make it a Full Custom Build from $1,200. A one-page site with a short gallery and a quote form fits the Starter Site from $150.',
    faqs: [
      { q: 'What should a tile or flooring contractor website include?', a: 'Project galleries sorted by material, a quote request with photo upload and square footage, a way to book a measure or showroom visit, short material guides, service area pages, reviews and your license number.' },
      { q: 'Which California license does a tile installer need?', a: 'CSLB describes the C-54 Ceramic and Mosaic Tile classification as covering glazed wall, ceramic, mosaic, glass mosaic, quarry, paver, faience and stone tile, plus stone slabs for indoor tubs, showers and horizontal surfaces. This is general information, not legal advice.' },
      { q: 'Does a C-15 flooring license cover tile floors?', a: 'No. CSLB describes C-15 Flooring and Floor Covering as covering carpet, resilient sheet goods, resilient tile and wood floors, and it excludes ceramic tile, which falls under C-54.' },
      { q: 'Do I have to show my contractor license number on my website?', a: 'Yes. Business and Professions Code section 7030.5 requires licensed contractors to include their license number in advertising, and CSLB treats electronic advertising as covered.' },
      { q: 'Can I do small flooring jobs without a license in California?', a: 'Under AB 2622, from January 1, 2025 an unlicensed person may take jobs under $1,000 in total only if no permit is needed and no workers are employed, and any advertising must say they are not licensed.' },
      { q: 'What does a tile and flooring website cost with Thomas Osayi?', a: 'Most tile and flooring sites fit the Business Site package from $450, a one-page site starts at $150, and sites with a large project library or a quote dashboard start at $1,200 as a Full Custom Build.' },
    ],
    guide: `Flooring and tile are bought with the eyes first. A homeowner will look at forty photos of floors and showers before they send a single message, and the contractor who gets that message is usually the one whose photos look like the room they want and whose quote form does not feel like a chore. After that, the job is won or lost on how quickly you can give a believable range, which depends on the square footage, the current floor and what is going down.
I have not built a site for a tile or flooring company. The closest work I have done is Artistic Printing, a commercial printer in Los Angeles, where I built quote management and client intake so each request arrives with the details the shop needs to price it, plus a portfolio page with filters. A flooring quote works the same way: collect the size, the material and photos up front, then price it without a round of phone tag. I also built FieldOps, a job scheduling tool with Outlook Calendar sync for field teams, which is the kind of thinking that sits behind booking measures.
This page is general information about websites, not legal advice. Check licensing questions with CSLB or an attorney.
## What should a tile and flooring website show first?
Recent, labeled photos of finished work, with a clear button to request a quote right next to them.
Put three or four of your best projects on the homepage, each labeled with the material, the room and the city: white oak engineered plank in a Pasadena living room, a porcelain tile shower with a linear drain in Torrance. Under them, two buttons: get a quote and book a measure. Then a short line on what you install and where you work, your license number, and reviews. Leave the history of the company for the about page.
## How should project galleries be organized?
By material and room, because that is how homeowners search and compare.
A single gallery of 200 mixed photos forces people to scroll past work they do not care about. Split it into hardwood and engineered wood, luxury vinyl plank, laminate, carpet, porcelain and ceramic tile, natural stone, showers and tub surrounds, backsplashes, and stairs. Let a visitor filter by room as well: kitchen, bathroom, living areas, commercial.
Give each project a short caption with the material, the size if you know it, and one detail that shows skill, such as a herringbone layout, a curbless shower or stair nosing matched to the floor. Before and after pairs are worth the effort. Google also reads those captions, so a page titled with a material and a city has a chance of ranking for that search.
![A portfolio page with filters I built for Artistic Printing](/shots/artistic-portfolio.jpg)
## What should a flooring quote request ask for?
Enough to give a realistic range before the visit: the rooms, the rough square footage, the current floor, the material wanted, photos and a timeline.
A good quote form for this trade asks:
- Which rooms, and an approximate square footage, with a note that a rough number is fine.
- What is on the floor now, since tearing out tile or glued down wood changes the price.
- The material they want, or "not sure yet".
- Photo uploads of the space, including doorways, stairs and any damage.
- Whether they are buying the material themselves or want you to supply it.
- Zip code and preferred timeline.
The photos matter most. A picture of the subfloor through a torn carpet corner or a cracked tile near a toilet tells you more than any field on the form. Keep the form on one screen on a phone and send an instant confirmation so the customer knows it arrived.
![The quote call to action I built for Artistic Printing](/shots/artistic-home-s4.jpg)
> Fill in your own quote form on your phone with two real photos before launch. If it takes more than two minutes, cut fields until it does not.
## Should customers book a measure or showroom visit online?
Yes, if you measure every job in person, because a booked time converts better than a callback request.
Offer the slots you can actually cover, show how long the visit takes and say whether it is free or credited against the job. For a showroom, list hours, parking and what to bring, such as photos, room sizes and a sample of cabinet or paint colors. A confirmation with the date, time and address, and a reminder the day before, cuts no-shows. If your crew schedule already lives in Outlook or Google Calendar, the booking tool should write into that calendar instead of creating a second one.
## Which California licenses should my site mention?
The classification that matches the work you advertise, with your license number shown on every page.
CSLB describes the C-54 Ceramic and Mosaic Tile classification as installing tile and preparing surfaces for it, covering glazed wall, ceramic, mosaic, glass mosaic, quarry, paver, faience and stone tile, thin brick style tile, and natural or simulated stone slabs for indoor bathtubs, showers and horizontal surfaces. The C-15 Flooring and Floor Covering classification covers preparing surfaces and installing, finishing and repairing carpet, resilient sheet goods, resilient tile, wood floors and other flooring, and CSLB says it excludes ceramic tile. If your site advertises porcelain tile floors and showers, the classification behind it should be C-54.
Business and Professions Code section 7030.5 requires licensed contractors to include their license number in advertising, and CSLB lists electronic transmissions and directory listings as advertising. Put the number in the footer of every page.
If you are not licensed, CSLB says AB 2622 raised the minor work exemption to $1,000 from January 1, 2025, but only when no permit is required and you employ no workers, and your advertising must say you are not licensed. A full kitchen of tile will usually pass that amount, so an unlicensed site should stick to small repairs.
## Do material guides and service area pages help?
Yes, because homeowners search for comparisons and for contractors near them, and both give Google a reason to show your site.
Write short guides from what you actually install: LVP versus laminate for a house with dogs, engineered versus solid hardwood over a concrete slab, porcelain versus natural stone in a shower. Give honest ranges for cost and upkeep and end each guide with a quote button. Then build a page per city you serve, with projects completed there, not the same paragraph with the city name swapped, which reads as filler.
## The bottom line
A website for a tile or flooring contractor should show finished work sorted by material, collect square footage, the current floor and photos in the quote form, let people book a measure or showroom visit, and show your CSLB license number on every page, under the classification that matches the work. Most contractors fit the Business Site package from $450, and a large project library or a quote dashboard makes it a Full Custom Build from $1,200. The painting contractors and handyman services pages cover neighboring trades, and the website cost calculator gives a quick range if you are still budgeting.`,
  },
  {
    slug: 'tree-service-companies',
    name: 'Tree service companies',
    noun: 'tree service company',
    h1: 'Websites for tree service companies and arborists that handle storm calls and photo quotes',
    metaTitle: 'Website for Tree Service Companies | Emergency Requests, Photo Quotes & Arborist Credentials | Thomas Osayi',
    description: 'Websites for tree trimming, removal and arborist companies: emergency storm requests, photo upload quotes, ISA credentials, CSLB tree license display, protected tree permit guidance and insurance proof.',
    intro: 'People call a tree service for two very different reasons. One is planned: a pine that needs thinning, a dead tree by the fence, a jacaranda dropping limbs over the driveway. The other is urgent: a limb on the roof after a windstorm or a trunk across the street at 6am. A tree service website has to handle both, with an emergency path that is impossible to miss, a quote request that takes photos of the tree, your license and credentials shown plainly, and honest guidance about protected trees and permits before anyone picks up a chainsaw.',
    mustHaves: [
      { title: 'An emergency request path', text: 'A tap to call button and a short storm damage form at the top of every page on a phone, asking what fell, where it landed and whether power lines or the house are involved.' },
      { title: 'Photo upload quotes', text: 'A quote form that takes several photos of the tree from the ground, plus species if known, rough height, what is underneath it and access for equipment.' },
      { title: 'License and arborist credentials', text: 'Your CSLB license number and classification, and ISA Certified Arborist credential numbers for staff who hold them, with a way for customers to verify.' },
      { title: 'Protected tree and permit guidance', text: 'A page explaining that many cities regulate native oaks, sycamores and street trees, and how you handle permits before work starts.' },
      { title: 'Insurance proof on request', text: 'A clear statement of your liability and workers compensation coverage and an offer to send a certificate of insurance before the job.' },
    ],
    mistakes: [
      'Burying the emergency number in the footer, so a homeowner with a limb on the roof calls the next company in the results',
      'A quote form with no photo upload, which turns every request into a site visit just to see the tree',
      'Calling staff arborists without ISA credentials to back it, or listing a credential that has lapsed',
      'Promising to remove any tree without mentioning protected species and permits, which can leave the homeowner facing a city violation',
    ],
    related: ['artistic-printing', 'astiglow'],
    service: 'nextjs-website-development',
    packageHint: 'Most tree service companies fit the Business Site package from $450: up to five pages with an emergency path, a photo quote form, services, credentials, permit guidance and local SEO. A request dashboard for your office, crew scheduling or many service area pages make it a Full Custom Build from $1,200. A one-page site with a call button, a photo quote form and your license number fits the Starter Site from $150.',
    faqs: [
      { q: 'What should a tree service website include?', a: 'A tap to call emergency path, a quote form with photo upload, services such as trimming, removal and stump grinding, your CSLB license number, arborist credentials, permit guidance for protected trees and proof of insurance.' },
      { q: 'Which California license covers tree work?', a: 'CSLB created the C-49 Tree and Palm Contractor classification, accepting applications from January 1, 2024, to replace the C-61/D-49 Tree Service classification, and says contractors issued D-49 before that date can keep working under it. This is general information, not legal advice.' },
      { q: 'What is an ISA Certified Arborist?', a: 'It is a credential from the International Society of Arboriculture that requires at least three years of full time arboriculture experience or an education equivalent, a 200 question exam, and recertification every three years.' },
      { q: 'Do I need a permit to remove a tree in Los Angeles?', a: 'In the City of Los Angeles, protected oaks, Southern California black walnut, western sycamore and California bay, plus toyon and Mexican elderberry, of 4 inches or more in cumulative diameter at 4.5 feet need a permit through StreetsLA Urban Forestry, as do street trees.' },
      { q: 'Should a tree service put insurance details on its website?', a: 'Yes. Say what coverage you carry, such as general liability and workers compensation, and offer a certificate of insurance before work starts, because homeowners and property managers ask for it.' },
      { q: 'What does a tree service website cost with Thomas Osayi?', a: 'Most tree service sites fit the Business Site package from $450, a one-page site starts at $150, and sites with a request dashboard or crew scheduling start at $1,200 as a Full Custom Build.' },
    ],
    guide: `Tree work is dangerous, expensive when it goes wrong and often regulated, and customers know it. That shapes what a tree service website needs. Someone with a cracked limb hanging over a bedroom is not comparing design. They want a phone number now. Someone planning a removal wants to know you are licensed, insured and will not land them a city fine for cutting a protected oak. A site that treats tree work like lawn mowing misses both of them.
I have not built a site for a tree service. The closest work I have done is Artistic Printing, where I built quote management and client intake so each request arrives with the details needed to price it, and FieldOps, a job scheduling tool with Outlook Calendar sync for field teams. A tree quote from photos and a crew schedule for removals draw on the same ideas.
This page is general information about websites, not legal advice. Check licensing and permit rules with CSLB, your city and an attorney.
## How should a tree service website handle emergencies?
With a phone number and a short storm damage form at the top of every page on a phone, separate from the normal quote request.
After a windstorm, people search on their phone, often with no power. Put a tap to call button in the header that stays visible as they scroll, and an emergency link that opens a three question form: what fell, what it is touching (house, car, fence, power lines, street) and the address. Tell people plainly that if a tree is on a power line they should stay away and call the utility first. Say whether you answer emergency calls after hours, and do not claim 24 hour service unless someone really picks up.
## What should a tree quote form ask for?
Photos of the tree from the ground, what is under and around it, and how a crew and equipment would reach it.
A useful form asks for:
- Two to four photos: the whole tree, the trunk base and the part that worries them.
- The service: trimming, thinning, removal, stump grinding, health check.
- Species if known, and a rough height compared to the house.
- What is underneath: roof, pool, power lines, a neighbor's yard.
- Access: side gate width, driveway, steep slope, whether a truck can get close.
- Address and timing.
With those answers you can often give a range, or at least decide whether a site visit is needed. Access and targets under the tree drive the price more than the height alone, so the form should say why it asks.
> Ask for one photo that shows the whole tree and the house together. It tells you height, lean and what is underneath in a single picture.
## Which license should a tree service show?
The CSLB classification you hold and your license number, on every page.
CSLB created the C-49 Tree and Palm Contractor classification and began accepting applications on January 1, 2024, replacing the C-61/D-49 Tree Service classification. CSLB says contractors issued a D-49 before that date can keep it and keep working, and encourages them to apply for C-49, which requires a trade exam. CSLB describes C-49 as planting, maintaining and removing trees and palms, including pruning, stump grinding and guying, with exceptions for incidental pruning by nursery workers and gardeners.
Business and Professions Code section 7030.5 requires licensed contractors to include their license number in advertising, and CSLB counts electronic advertising and directory listings. For unlicensed operators, CSLB says the minor work exemption rose to $1,000 on January 1, 2025, but only when no permit is needed and no workers are employed, and ads must say you are not licensed. Most removals need a crew, so that exemption rarely fits tree work.
## How should ISA arborist credentials appear on the site?
By name, with credential numbers, for each person who actually holds one.
The International Society of Arboriculture says its Certified Arborist credential is accredited to the ISO 17024 standard and that holders follow a code of ethics. The application requires at least three years of full time arboriculture experience, or a degree or certificate program combined with less experience, and a 200 question multiple choice exam. Certification runs for three years, renewed by retaking the exam or earning at least 30 continuing education units.
On the site, list who holds the credential and which one, and link to the ISA verify tool or the holder's digital badge so customers can check. If nobody on the team is certified, do not use the word arborist loosely. Describe your experience honestly instead. An arborist report page is worth adding if you write them, since cities often ask for one with a removal permit.
## What should the site say about protected trees and permits?
That many cities regulate certain species and street trees, which ones apply in your area, and that you check before cutting.
In the City of Los Angeles, the Department of Building and Safety guidelines list protected trees as oaks (other than scrub oak), Southern California black walnut, western sycamore and California bay, plus two shrubs, Mexican elderberry and toyon, when they measure 4 inches or more in cumulative diameter at 4.5 feet above the ground. Removal or relocation needs approval from the Board of Public Works through StreetsLA's Urban Forestry Division, and the same office issues permits to remove, trim or root prune trees in the public right of way. Other cities set their own lists and sizes, so a service area page for each city can state the local rule.
## How do I show insurance and safety?
State the coverage you carry and offer a certificate of insurance before every job.
Homeowners, HOAs and property managers ask for it, and a tree falling the wrong way is exactly the risk they are worried about. Say you carry general liability and workers compensation if you do, and add a line on how you protect the property: rigging limbs down rather than dropping them near roofs, plywood under equipment on lawns, cleanup and haul away. Photos of your own crews roped in and working on real jobs do more than stock images of a climber.
## The bottom line
A tree service website should put a phone number and a storm damage form in reach on every page, take photo quotes that show the whole tree, access and what is underneath, show your CSLB license number and classification (C-49 Tree and Palm, or an older D-49), list ISA credentials you can prove, explain protected trees and permits for the cities you serve, and offer proof of insurance. Most tree services fit the Business Site package from $450, and a request dashboard or crew scheduling makes it a Full Custom Build from $1,200. The landscapers and lawn care page covers the routine maintenance side, and the website cost calculator gives a quick range.`,
  },
];
