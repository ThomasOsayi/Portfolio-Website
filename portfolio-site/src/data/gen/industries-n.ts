// Industry pages, generated batch N (Dec 16 2026).
import type { Industry } from '../landing';

export const industriesGenN: Industry[] = [
  {
    slug: 'notaries-and-apostille-services',
    name: 'Notaries and apostille services',
    noun: 'notary business',
    h1: 'Websites for mobile notaries and apostille services that get booked, and stay inside California rules',
    metaTitle: 'Mobile Notary & Apostille Website Design | California Notary Websites | Thomas Osayi',
    description: 'Websites for California mobile notaries, loan signing agents and apostille help: fees shown the legal way, travel fees stated up front, booking with document details and service-area SEO.',
    intro: 'People look for a notary when a deadline is already close: a loan signing tomorrow morning, a power of attorney for a parent in the hospital, a diploma that has to reach another country with an apostille. They want to know three things fast. Can you come to me, what will it cost, and can I book right now. A notary website has to answer those on a phone in under a minute, show fees the way California law sets them, and avoid the advertising wording that can cost a notary the commission.',
    mustHaves: [
      { title: 'Fees shown the way the law sets them', text: 'The notarial fee per signature kept separate from your travel fee, printed plainly, so nobody feels surprised at the kitchen table and your pricing never looks like an overcharge.' },
      { title: 'Booking that asks about the documents', text: 'Document type, number of signers, whether each signer has valid ID, the address and a time window, so you arrive prepared and know whether a thumbprint or a witness is part of the job.' },
      { title: 'Language pages done carefully', text: 'Spanish or other language pages that use correct wording and carry the notice California requires of non-attorney notaries, never the literal translation the law bans.' },
      { title: 'An apostille page that explains the steps', text: 'What an apostille is, which documents qualify, what the Secretary of State charges and how your help fits in, so clients do not mail the wrong thing to Sacramento.' },
      { title: 'A service-area Google profile', text: 'A Business Profile set up as a service-area business with your real coverage, matching the cities and counties named on your site.' },
    ],
    mistakes: [
      'Using "notario" or "notario publico" in Spanish ads or pages, which California prohibits for non-attorney notaries',
      'Advertising one flat price that blends the notarial fee and travel, so the fee per signature looks higher than the legal maximum',
      'Offering help with immigration forms or legal documents in a way that reads like legal advice',
      'Listing a home address on Google when you only travel to clients',
    ],
    related: ['astiglow', 'artistic-printing'],
    service: 'nextjs-website-development',
    packageHint: 'Most mobile notary sites fit the Business Site package from $450: service pages, a booking or quote form, local SEO and a fee page. Online payment for travel fees, a document upload step for apostille orders or a Spanish version of the whole site make it a Full Custom Build from $1,200.',
    faqs: [
      { q: 'Can a California notary advertise as a notario publico?', a: 'No. Government Code section 8219.5 bars non-attorney notaries from using a literal translation of notary public, naming notario publico and notario, and requires a notice in English and the other language when they advertise in a language other than English. This is general information, not legal advice.' },
      { q: 'How much can a California notary charge per signature?', a: 'Government Code section 8211 sets a maximum of $15 for each signature on an acknowledgment and $15 per person for an oath or affirmation with a jurat. It also bars any fee for notarizing veterans benefit claims or voting materials.' },
      { q: 'Can a mobile notary in California charge a travel fee?', a: 'The National Notary Association cites a California Secretary of State newsletter saying a notary may charge a travel fee separate from the notarial fee, as long as the customer is told about it in advance.' },
      { q: 'How much does a California apostille cost?', a: 'The California Secretary of State lists $20 per apostille, plus a $6 special handling fee for each public official signature on requests made in person. The handling fee does not apply to mailed requests.' },
      { q: 'Should a mobile notary show an address on Google?', a: 'Google says to remove your address from your Business Profile if you do not serve customers there, set service areas instead, and keep the overall area within about two hours of driving from your base.' },
      { q: 'What does a notary website cost with Thomas Osayi?', a: 'Most mobile notary and apostille sites fit the Business Site package from $450, and sites with online travel fee payments, apostille document uploads or a full second language start at $1,200 as a Full Custom Build.' },
    ],
    guide: `A notary business sells something simple, a verified signature, under rules that are anything but simple. California sets the maximum fees, restricts how non-attorney notaries can advertise in other languages, and requires a journal entry with a thumbprint for some documents. The website sits right on top of those rules: it is where you state your fees, describe your services and, if you serve Spanish speakers, choose your words.
I have not built a site for a notary or apostille service. The closest work I have done is the online booking for Astiglow, a waxing studio where a client picks a service and a time, and the quote intake for Artistic Printing, where a request arrives with the details the shop needs. A notary site uses both patterns: book a time, and say up front what is being signed.
This page is general information about websites, not legal advice. Check current rules with the California Secretary of State notary section, and with an attorney for anything close to legal services.
## What fees can a California notary website show?
Show the statutory notarial fees exactly as the law sets them, and list travel as a separate charge.
Government Code section 8211 sets the maximums. An acknowledgment is up to $15 for each signature taken. An oath or affirmation with a jurat is up to $15 per person. A certified copy of a power of attorney is up to $15. A deposition is up to $30, plus $7 for the oath and $7 for the certificate. The same section bars any fee for notarizing voting materials, and for veterans notarizing claims for veterans benefits.
Travel is where mobile notaries earn their living, and the law treats it separately. The National Notary Association points to a Secretary of State newsletter saying a notary may charge a travel fee apart from the notarization fee if the customer is told in advance. So the fee page should read like two lines, not one: the notarial fee per signature, then your travel fee by distance or time of day. A single blended price such as mobile notary visit, $75 makes it look as if you charge $75 per signature.
> Put the fee breakdown on the booking confirmation too, not only on the fee page. A client who saw travel and per signature fees in writing before you arrived has nothing to dispute later.
## What does California require when a notary advertises in Spanish?
A non-attorney notary who advertises in a language other than English must post a notice in both languages, and must never use a literal translation of notary public.
Government Code section 8219.5 covers advertising by signs or other written means. The notice has to say, in English and in the other language, I am not an attorney and, therefore, cannot give legal advice about immigration or any other legal matters, and it has to list the fees set by statute. The Secretary of State prescribes how it is printed and posted. The section bans literal translations, naming notario publico and notario, because in many Latin American countries a notario is a lawyer. The penalty is serious: suspension of the commission for at least a year, or revocation, and permanent revocation for a second offense.
Websites are not named in the statute, but a Spanish page that solicits business is a written advertisement in practice, so the safe reading is to treat it as one. On the build side, I would put the notice in a component that appears on every non-English page and every non-English ad landing page, next to the fee table it refers to.
## How should booking work for a mobile notary?
Ask for enough to arrive prepared: the document type, the number of signers, ID, the address and a time window.
A good form starts with what is being signed, as choices rather than free text: loan documents, power of attorney, grant deed, affidavit, medical or school form, other. Then ask how many people will sign, whether each has a current government ID, the address, and when. Hospital, jail and care home visits deserve their own option, since they come with visiting hours and extra time.
The document type matters more than it looks. Government Code section 8206 requires a journal thumbprint for deeds, deeds of trust, other documents affecting real property and powers of attorney, so a client who picks one of those can be told on the confirmation page to expect it. If you work as a loan signing agent, a separate page and form for title companies and signing services, asking for the order number, the lender package delivery and the signing window, keeps those requests apart from walk-up clients.
## What should an apostille page explain?
What an apostille does, which documents qualify, what the Secretary of State charges and exactly which steps you take for the client.
The Secretary of State explains that an apostille authenticates the signature of a public official for use in another country and does not validate the contents of the document. That point saves clients money, because they often think the apostille approves the paper itself. Notarization has to be completed before the request, and the office does not provide notary or translation services. For birth and death certificates, the state can authenticate certain county and state officials, and a certificate signed by a city or county registrar may first need certification from the county clerk.
At the time of writing, the Secretary of State lists $20 per apostille plus a $6 special handling fee for each official signature on in-person requests, with no handling fee on mailed requests, and processes mailed documents in the order received. A clear page lists your service fee separately from those state fees, says whether you deliver to the Sacramento or Los Angeles office, and names the countries your clients most often send documents to, without promising turnaround the state controls.
## Can a notary website mention immigration or legal documents?
Only carefully: describe the notarization you perform, never the advice or form preparation that belongs to an attorney or a registered immigration consultant.
Clients ask notaries for help with things that are legal services: filling in immigration forms, choosing which affidavit they need, drafting a power of attorney. The site should say plainly that you notarize signatures on documents the client brings, and that you cannot choose documents or advise on them. Put that line on the service pages and the booking form, not only in the footer. If you also translate documents, describe it as a separate service, and see the translation and interpreting services page for how certified translation is usually explained.
## How does Google Business Profile work for a mobile notary?
Set it up as a service-area business, with no public address if clients never come to you.
Google's help center says that if you do not serve customers at your business address, you should remove it from your profile and set service areas instead. You can list up to 20 areas by city or postal code, and Google says the overall area should not extend beyond about two hours of driving from where the business is based. A hybrid business, such as a notary with an office counter who also travels, can show both.
Match those areas on the website. A page for each county you really cover is useful when it says something specific, such as the hospitals, title offices or courthouses you visit, while a long list of near-identical city pages helps nobody.
## Should a notary site offer remote online notarization?
Not under a California commission until the state system is live, so check the Secretary of State before you advertise it.
SB 696 created a framework for remote online notarization in California, but the Secretary of State says most of its provisions become operative when the office completes its technology project, or by January 1, 2030, whichever comes first. Until then, a page offering online notarization should not imply it is performed under your California commission. If you hold a commission in another state that allows it, say which one, plainly.
## The bottom line
A notary website works when a client in a hurry can see your fees, book a time and know what to bring, all from a phone. Show the statutory fee per signature and your travel fee as two separate lines, treat Spanish pages as advertising that needs the notice and never uses notario, ask about the documents when people book, explain apostilles without promising what the state controls, and set up Google as a service-area business. Most notaries fit the Business Site package, and payments, apostille uploads or a full second language make it a Full Custom Build. The post Google Business Profile vs website: do you need both? covers the profile side in more depth.`,
  },
  {
    slug: 'painting-contractors',
    name: 'Painting contractors',
    noun: 'painting company',
    h1: 'Painting contractor websites that turn photos of a room into booked estimates',
    metaTitle: 'Painting Contractor Website Design | C-33 Painter Websites & Estimate Forms | Thomas Osayi',
    description: 'Websites for residential and commercial painters: your C-33 license number on every page, estimate forms with photo uploads, lead-safe RRP pages for older homes and color project galleries.',
    intro: 'A homeowner choosing a painter is choosing who gets to be inside their house for a week, with their furniture, their floors and maybe their kids. They want to see work that looks like their home, a license they can check, and a sense that you protect the house while you work. A property manager or general contractor wants something else: proof you can handle scale, schedules and insurance paperwork. A painting website has to serve both, starting with a way to send photos of the job so the estimate is not a guess.',
    mustHaves: [
      { title: 'License number on every page', text: 'Your CSLB license number in the header or footer of every page and on every ad landing page, from one settings file so it never goes missing on a new page.' },
      { title: 'An estimate form built around photos', text: 'Interior or exterior, rooms or surfaces, rough square footage, the year the home was built, and photo uploads, so you can give a range before the walkthrough.' },
      { title: 'A lead-safe page for older homes', text: 'For pre-1978 homes, a plain explanation of how you contain dust and clean up, and your EPA firm certification if you hold it.' },
      { title: 'Projects with real detail', text: 'Before and after photos with the surfaces, prep work, products and colors used, grouped by interior, exterior, cabinets and commercial.' },
      { title: 'Separate paths for homeowners and commercial clients', text: 'One page that speaks to families and one that speaks to property managers and builders, with the insurance and scheduling details each needs.' },
    ],
    mistakes: [
      'Leaving the license number off the website, social posts or the truck graphic that points people to the site',
      'Advertising drywall, carpentry or other work outside the C-33 classification without the matching license',
      'Saying nothing about lead-safe practices while showing photos of sanding and scraping in an older home',
      'A gallery of close-up color swatches with no whole-room or whole-house photos',
    ],
    related: ['artistic-printing'],
    service: 'nextjs-website-development',
    packageHint: 'Most painting companies fit the Business Site package from $450: service pages, an estimate form with photo uploads, a project gallery and local SEO. Online estimate scheduling, a commercial bid portal or a color visualizer make it a Full Custom Build from $1,200.',
    faqs: [
      { q: 'What license does a California painting contractor need?', a: 'The CSLB C-33 Painting and Decorating classification covers preparing surfaces and applying paints, wallcoverings, stains, varnishes and similar coatings. A license is required for jobs of $1,000 or more, or any job that needs a permit or hired workers. This is general information, not legal advice.' },
      { q: 'What is the minor work exemption for painters in California?', a: 'Under AB 2622, effective January 1, 2025, the minor work exemption rose from $500 to $1,000. CSLB says it applies only when the work needs no permit and the unlicensed person hires no workers, and ads must say the person is not licensed.' },
      { q: 'Does a painter have to show a license number on the website?', a: 'Business and Professions Code section 7030.5 requires the license number in all forms of advertising, and CSLB advertising guidelines list any website or post that solicits business on the internet.' },
      { q: 'When does the EPA lead-safe rule apply to painters?', a: 'The EPA RRP rule applies to paid work that disturbs paint in housing or child-occupied facilities built before 1978, unless it is minor work of 6 square feet or less per room inside or 20 square feet or less outside.' },
      { q: 'Should a painting website show prices?', a: 'Ranges work better than single prices for painting, because surface condition, prep and access change the job. A typical range per room or per house, with what pushes it up, helps homeowners decide to request an estimate.' },
      { q: 'What does a painting contractor website cost with Thomas Osayi?', a: 'Most painting company sites fit the Business Site package from $450, and sites with online estimate scheduling, a commercial bid portal or a color visualizer start at $1,200 as a Full Custom Build.' },
    ],
    guide: `Painting is a trade where the customer can see the result from across the street, so the website is judged on photos first. But the photos only earn the click. What books the estimate is everything around them: a license number that checks out, a clear sense of how you treat a home while you work, and a form that lets someone send pictures of the job instead of waiting a week for a walkthrough.
I have not built a site for a painting company. The closest work I have done is the quote intake for Artistic Printing, a commercial printer in Los Angeles, where each request arrives with the files and details the shop needs to price it. A painting estimate form follows the same idea, with photos of walls in place of artwork.
![The quote call to action I built for Artistic Printing, a commercial printer in Los Angeles](/shots/artistic-home.jpg)
This page is general information about websites, not legal advice. Check current rules with the Contractors State License Board (CSLB), the EPA and your attorney before you publish.
## Where does a painter's license number need to appear?
In all of your advertising, which in practice means every page of the website, every ad and the truck that points people to it.
Business and Professions Code section 7030.5 requires a licensed contractor to include the license number in contracts, subcontracts, calls for bid and all forms of advertising. CSLB's advertising guidelines name websites directly, describing any website or post that solicits business on the internet. For vehicles, the guidelines ask most classifications, including C-33, to show the business name and license number in a clearly visible place, in at least 72-point type or letters at least three quarters of an inch high and wide.
The same guidelines add two rules that shape painting sites. You cannot advertise construction work outside the classifications you hold, so a C-33 painter who lists drywall repair, carpentry or flooring as services needs the licenses for that work. And you may not advertise that you are bonded. On the build side, I keep the business name and license number in one settings file that feeds the header, footer and every landing page.
## Do small painting jobs need a license in California?
Jobs under $1,000 can be done without a license only when they need no permit and the person hires no workers.
AB 2622 raised the minor work exemption from $500 to $1,000, effective January 1, 2025. CSLB's bulletin is clear that a job under $1,000 still needs a license if it requires a permit of any kind or if the unlicensed person employs anyone. Unlicensed people may advertise work under the limit, but the ad must say they are not licensed, and the exemption does not cover anyone who claims to be licensed or qualified as a contractor.
For a licensed painting company this is a selling point. A short line on the about or FAQ page explaining that you hold a C-33 license, carry workers' compensation for your crew if you have employees, and can be checked on the CSLB license lookup separates you from handyman listings on the same search page.
## What should a painter's website say about lead paint?
If you work on homes built before 1978, say how you work lead-safe, and show your EPA certification if you have it.
The EPA Renovation, Repair and Painting rule applies to anyone paid to disturb paint in housing or child-occupied facilities built before 1978, and EPA names painters among the trades it covers. All firms must be certified, even sole proprietors, and a certified renovator who has taken an eight-hour course must be present for key steps such as setting up containment and cleaning. Minor repair is exempt when it disturbs 6 square feet or less of paint per room inside, or 20 square feet or less outside, though window replacement and demolition are always covered.
EPA's small entity guide adds the paperwork clients will notice: the Renovate Right pamphlet goes to the owner before work starts (in person within 60 days of the start, or mailed at least 7 days before), and records are kept for three years. A lead-safe page that explains containment, plastic sheeting, cleanup and verification in plain words reassures parents and landlords of older buildings.
> Add a year built field to the estimate form. When someone enters a year before 1978, the confirmation can mention lead-safe practices and the pamphlet, so the conversation starts before you arrive.
## How should a painting estimate form work?
Ask for the scope and the photos up front, so you can give a range before anyone schedules a walkthrough.
A good form starts with interior or exterior, then the parts of the job as choices: walls, ceilings, trim, doors, cabinets, siding, fences, decks. Then the number of rooms or stories, the year the home was built, the condition (peeling, stains, water damage, wallpaper to remove), whether the color changes, and when they want the work done. Photo uploads matter most: one wide shot per room and close-ups of any damage tell you more than any text field.
Behind the form, uploads should go to private storage, with the request landing in one place your team works from, not buried in an email thread. The post titled Quote request form: what to ask, examples by trade, file uploads and routing goes deeper on the routing side.
## What should a painting project gallery show?
Whole rooms and whole houses, before and after, with the work behind the result written down.
Close-ups of a perfect cut line show skill, but homeowners need to picture their own space. Each project page can carry a wide before and after, the surfaces painted, the prep done (patching, sanding, priming, caulking), the products and colors used, the neighborhood and how many days it took. Color names in particular attract search traffic from homeowners researching a shade.
Group projects by what people search for: interior, exterior, kitchen cabinets, commercial and multifamily. Ask the homeowner before posting photos of their home, and leave out house numbers and anything that identifies the address.
## Should residential and commercial painting have separate pages?
Yes, because the two buyers want different proof.
A homeowner wants to know how you protect floors and furniture, how long the house will be disrupted, who will be inside and how clean the site will be each day. A property manager, HOA board or general contractor wants crew size, scheduling around tenants or other trades, certificates of insurance, prevailing wage experience if you have it, and how you submit bids. Give each its own page, its own form fields and its own projects. A commercial form might ask for the property type, the number of units or square footage, the bid deadline and a place to upload plans or a scope document.
## The bottom line
A painting website works when a homeowner can see finished rooms that look like theirs, check your C-33 license in seconds and send photos of the job without a phone call. Keep the license number on every page and ad from one source, advertise only work your license covers, explain lead-safe practices for pre-1978 homes, build the estimate form around photos and give commercial clients their own path. Most painters fit the Business Site package, and online scheduling or a commercial bid portal make it a Full Custom Build. The roofers and general contractors page covers the larger remodeling jobs painters often work alongside.`,
  },
];
