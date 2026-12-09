// AI-tool fix pages, generated batch 9 (Dec 9 2026).
import type { ToolFix } from '../landing';

export const toolFixesGen9: ToolFix[] = [
  {
    slug: 'a0-dev',
    tool: 'a0.dev',
    h1: 'Fix your a0.dev app and get it through the App Store',
    metaTitle: 'a0.dev Developer: Fix, Publish & Launch Your a0 Mobile App | Thomas Osayi',
    description: 'Built a mobile app on a0.dev that is stuck in App Store review, has broken purchases or push notifications, or keeps breaking? I fix the React Native code and ship it.',
    whatItBuilds: 'a0 (a0.dev, a Y Combinator Winter 2025 company) generates React Native mobile apps built on Expo. Its docs say the current version uses Expo SDK 54, the browser preview runs on react-native-web, push notifications are sent from a Convex backend function, payments run through its a0-purchases library (Stripe on web, App Store purchases on iOS), and iOS apps are submitted through your own Apple Developer Program account connected to a0.',
    problems: [
      { title: 'Rejected by App Store review', text: 'Inaccurate privacy labels, a missing privacy policy, no way to delete an account or mockup screenshots. I fix the app and the listing, then resubmit.' },
      { title: 'Push notifications never arrive', text: 'They do not work in Expo Go or the a0 preview app, and older builds can miss the push entitlement. I set up credentials and test on a real build.' },
      { title: 'In-app purchases show an empty paywall', text: 'Products or the current offering are not set up, or purchases are being tested where they cannot work. I wire them up and test through TestFlight.' },
      { title: 'An update that needs a new build', text: 'Over the air updates cannot change the runtime version, so native changes and SDK upgrades need a fresh store build. I plan and ship it.' },
      { title: 'The agent keeps breaking working screens', text: 'Long chats lose context and each prompt changes something else. I fix the code directly in small, tested changes.' },
    ],
    process: ['Get access to the a0 project, its full source code, your Apple Developer and App Store Connect accounts and any payment or backend accounts', 'Reproduce each issue on a real device build, not only the web preview', 'Fix accounts, data access and payments first, then review blockers, then everything else', 'Build, test through TestFlight and submit for review', 'Hand over notes on what changed and how to keep prompting safely'],
    faqs: [
      { q: 'What does a0.dev build apps with?', a: 'a0 builds React Native apps on Expo. Its docs say the latest version uses Expo SDK 54 and that the browser preview uses react-native-web, which is why some features only work on a real device build.' },
      { q: 'Do I need an Apple Developer account to publish an a0 app?', a: 'Yes. a0\'s docs say you need an active Apple Developer Program membership to upload your app to the App Store through a0, and you connect App Store Connect with an API key that needs Admin permissions.' },
      { q: 'Why do push notifications not work in my a0 preview?', a: 'a0\'s docs say push notifications do not work in Expo Go or the a0 preview app. You need a native build, with APNs credentials for iOS and Firebase Cloud Messaging credentials for Android.' },
      { q: 'Can a0 apps take payments on Android?', a: 'At the time of writing, a0\'s payment docs say its purchases library uses Stripe on web and the App Store on iOS, and that Android payments are not supported yet.' },
      { q: 'Why was my a0 app rejected by Apple?', a: 'Common causes are inaccurate privacy labels, which a0\'s own checklist calls a common cause of rejection, mockup screenshots, and apps that let people create an account but not delete it, which Apple requires.' },
      { q: 'What does it cost to fix an a0 app?', a: 'Thomas Osayi fixes one bug from $60, handles up to three fixes plus a small feature from $200, and takes an app whose core features already work to launch from $600.' },
    ],
    guide: `## What does a0.dev build, and what is it built on?
a0 generates React Native mobile apps on Expo, previews them in the browser and on your phone, and builds and submits iOS apps to the App Store through your own Apple account.
a0 is a Y Combinator company from the Winter 2025 batch, and its docs say the current version targets Expo SDK 54. The browser preview runs on react-native-web, which is quick for checking layouts but is not the real app. Push notifications are sent from a Convex backend function, and payments run through a0's own purchases library, which uses Stripe on the web and App Store purchases on iOS.
That stack is good news for a repair. React Native and Expo are mainstream, documented and familiar to many developers, so the code behind your app is readable and fixable outside the builder. The parts that cause trouble are the ones a browser preview cannot show you: native permissions, purchases, notifications and App Store review.
## Can I get my a0 code out and keep working on it?
a0 describes itself as generating custom React Native projects, so the first step of any repair is getting the full project source into a repository you control.
The a0 docs I read do not describe a GitHub sync or download flow, so I do not promise one here. What I do on every a0 job is confirm, from inside your account, how the source can be accessed on your plan, then put a copy in a private GitHub repository before changing anything. Because it is an Expo project, standard tools apply once the code is in hand: the Expo CLI, EAS for builds and the usual React Native debugging tools. My post on EAS build failures covers the build side in more depth.
If you want to keep prompting in a0 after a fix, I keep my changes small and tell you exactly which files changed, so the agent does not overwrite them in the next session.
## Why do push notifications not arrive in my a0 app?
Usually because they are being tested in a place where they cannot work, or because the build is missing credentials or the push entitlement.
a0's docs are direct about it: push notifications do not work in Expo Go or the a0 preview app. You need a native build. On iOS that means valid APNs credentials and the aps-environment entitlement, which the docs say older builds can be missing. On Android it means Firebase Cloud Messaging credentials. Errors such as BadDeviceToken usually point at a token from the wrong environment or an old install.
I check the credentials, make sure the Convex function that sends notifications receives a real device token for the right user, create a fresh build and test on physical devices. Then I check what happens when a user turns notifications off and back on.
> Never judge push notifications, purchases or camera permissions from the browser preview. Install a real build on your own phone before you decide something is broken.
## Why do in-app purchases fail or show an empty paywall?
Most of the time the products or the current offering are not set up, or purchases are being tested somewhere Apple does not allow them.
a0's payment docs say Apple purchases do not work in the a0 app or Expo Go, and should be tested through TestFlight or a native build. An empty paywall usually means the offerings are not configured or there is no current offering. At the time of writing, the docs also say Android payments are not supported yet, so a paywall that works on iPhone may simply have nothing behind it on Android.
I set up the products in App Store Connect, connect them to the app's offerings, make sure the app unlocks the right features after purchase and on restore, and test the whole flow in TestFlight with a sandbox account. If you need Android payments now, I explain the options before writing any code.
## Why was my a0 app rejected by the App Store?
The usual reasons are inaccurate privacy labels, a missing privacy policy, mockup screenshots and apps that let people sign up but not delete their account.
a0's own pre-submission checklist calls incorrect privacy labels a common cause of rejection and asks for real app screenshots, not mockups. Apple's account deletion guidance adds a rule many first apps miss: apps that support account creation must let people start deleting their account inside the app, and deactivation alone is not enough. If the app uses Sign in with Apple, tokens should be revoked through Apple's REST API.
I read the rejection message, fix the app or the listing, add a real delete account flow that removes the user's data from the backend, and write clear review notes, including a test account if the reviewer needs one.
## When does an a0 app need a new build instead of an update?
Whenever the change touches the native layer, such as a new permission, a new native library or an SDK upgrade, you need a new store build.
a0 supports over the air updates, which let you ship JavaScript fixes without waiting for App Store review. Its docs say those updates stay within the same runtime version and cannot change it. They also say you cannot create new builds without upgrading an older project, and that push notifications need a new build.
So a typo fix can go out over the air in minutes, but adding camera access or upgrading Expo means a build, TestFlight and review. I tell you which kind each fix is before I start, so release dates are realistic.
## Why does the a0 agent keep breaking things as the chat grows?
Because long chats lose context, and a0's own docs recommend starting a new chat when that happens.
The docs say context degrades after about 15 to 20 messages or around 80,000 characters, and that an app can have unlimited chat sessions. When one chat has been fixing the same bug for an hour, the agent may no longer remember why earlier code exists, and each change breaks something else. Starting fresh with a short summary helps. When it does not, it is time for someone to read the code directly.
Signs you need a developer:
- The same bug survives several fresh chats
- The app is rejected by review more than once
- Purchases or notifications work for some users but not others
- You are about to take payments or store personal data
## The bottom line
a0 gets you a real React Native app on Expo quickly, which is a genuine head start. What it leaves for a person is the native side: credentials, purchases, account deletion, builds and App Store review. One stubborn bug fits the Quick Fix, a few fixes plus a small feature fit Fix Plus Features, and an app that mostly works but is not in the store yet fits Finish and Launch. If you are weighing builders, my Rork page covers another AI mobile app builder.`,
  },
  {
    slug: 'readdy',
    tool: 'Readdy',
    h1: 'Fix your Readdy website, or move it to code you control',
    metaTitle: 'Readdy Developer: Fix, Export & Launch Your Readdy.ai Website | Thomas Osayi',
    description: 'Built a site on Readdy.ai whose form leads never arrive, custom domain will not connect or that you want to export and host yourself? I fix it or move it to code you own.',
    whatItBuilds: 'Readdy (readdy.ai) is an AI website builder for business sites. Its docs say projects are React, Tailwind CSS and TypeScript apps built with Vite that you can edit in a built-in code editor and download as a zip, with one-click publishing that includes hosting and SSL, form lead capture, a Readdy Backend or Supabase for data, and integrations including Stripe, Shopify, Calendly, PayPal and Square.',
    problems: [
      { title: 'Form leads never reach your inbox', text: 'Notifications need two separate switches on, and a form reused on several pages needs storage set for each copy. I fix the setup and test every form.' },
      { title: 'Custom domain will not verify', text: 'An old A record left in place, records at the wrong DNS provider or Cloudflare proxy turned on. I clean up the DNS and confirm the site loads on both versions.' },
      { title: 'You want to host the site yourself', text: 'The download is a snapshot of the code only. I set up a repository, the build, the hosting and anything the backend did, then move the domain.' },
      { title: 'Payments or booking that never finish', text: 'Stripe, Calendly or Shopify connected in test mode or wired to the wrong page. I trace the flow and run a real transaction.' },
      { title: 'Credits gone on one stubborn change', text: 'The agent keeps redoing the same section. I make the change directly in the code editor or the exported project.' },
    ],
    process: ['Get access to the Readdy project, your domain registrar and any Stripe, Shopify or Calendly accounts', 'Reproduce each issue on the published site, not only the preview', 'Fix lead capture and domain first, then payments and booking, then design changes', 'Republish or export and host the site, and test every form and checkout live', 'Hand over notes on what changed and how to keep editing safely'],
    faqs: [
      { q: 'What code does Readdy generate?', a: 'Readdy\'s code editor docs say the download is a zip of a React, Tailwind CSS and TypeScript project with files such as vite.config.ts, which you can run locally with npm install and npm run dev.' },
      { q: 'Can I export my Readdy site and host it somewhere else?', a: 'You can download the code as a zip snapshot. Readdy\'s docs say exporting the full website, including database, functions, secrets and storage files for Readdy Backend projects, requires an Agency Pro or higher subscription.' },
      { q: 'How much does Readdy cost?', a: 'At the time of writing, Readdy\'s pricing page lists Free at $0, Starter at $25 a month, Pro at $40, Agency at $120, Agency Pro at $199 and Ultimate at $1,299 on monthly billing, with lower prices on annual plans.' },
      { q: 'Why are my Readdy form submissions not emailing me?', a: 'Readdy\'s form docs say new submission emails need both the form\'s Email Reminder switch and the project\'s Receive Notifications setting turned on, and a form used on several pages needs storage set for each copy.' },
      { q: 'Does Readdy connect to GitHub?', a: 'At the time of writing, Readdy\'s pricing page lists GitHub on the Agency plan and above.' },
      { q: 'What does it cost to fix a Readdy site?', a: 'Thomas Osayi fixes one bug from $60, handles up to three fixes plus a small feature from $200, and takes a site whose core features already work to launch from $600. Rebuilding it as a custom Next.js site starts at $450 with the Business Site package.' },
    ],
    guide: `## What does Readdy build, and what is under the hood?
Readdy builds business websites from a prompt, template, image or URL, and its projects are React, Tailwind CSS and TypeScript apps built with Vite.
Readdy's homepage describes a visual editor with version history, one-click publishing that handles hosting and SSL, forms that store leads, booking through Calendly or its own booking feature, memberships with login pages and selling through Stripe or Shopify. Its docs list a Readdy Backend with authentication and a SQL editor, a Supabase integration, and payment integrations including PayPal and Square.
The code editor docs are the useful part for a repair. They say you can browse and edit files in src and config files such as tailwind.config.ts, check errors in a console, and download the whole project. That means a Readdy site is not a locked box. It is a standard React project that a developer can read, fix and, if needed, move.
## Can I export my Readdy site and host it myself?
Yes, the code downloads as a zip, but the download is a snapshot of the code and a full export with backend data needs the Agency Pro plan or higher.
According to Readdy's code editor docs, the Download button exports a complete zip of the project, which you run with npm install and npm run dev. The docs also say the bundle is a snapshot, so later AI edits need a new download. Exporting the full website, including the database, functions, secrets and storage files of a Readdy Backend project, requires Agency Pro or higher. At the time of writing, the pricing page lists GitHub on the Agency plan and above.
Moving off Readdy is a small migration, not a button. I put the code in your GitHub repository, recreate whatever the backend did (forms, logins, stored files), set up hosting, check that every page loads with its title and description for search engines, add redirects for any changed URLs and only then move the domain. My guide to moving from Wix or Squarespace without losing your Google rankings covers the SEO side.
## Why are my Readdy form leads not reaching my inbox?
Usually because one of the two notification switches is off, or because a form used on several pages was only set up once.
Readdy's form docs say new submission alerts need the form's Email Reminder switch on and the Receive Notifications setting on in Project Settings. Each form can notify specific addresses, and the project can add up to two notification addresses. If the same form appears on several generated pages, each copy needs its storage configured separately, so a form that works on the home page can silently fail on the contact page. Monthly submission caps depend on your plan.
I submit every form on the live site, check where each submission is stored, fix the settings and confirm the email arrives. If leads need to reach a CRM or Google Sheets, I connect that too. You can export stored submissions as a spreadsheet from Readdy at any time.
> Submit every form on your published site once a month with a test name. A broken form costs nothing to notice early and real customers to notice late.
## Why will my custom domain not connect to Readdy?
Most of the time an old record is still in place, the records were added at the wrong provider, or Cloudflare's proxy is on.
Readdy's domain guide for React projects says a root domain needs A and TXT records, a subdomain such as www needs CNAME and TXT records, and any conflicting old records, such as an existing A record on the root, must be deleted first. Its guide uses the A record value 52.37.165.222. On Cloudflare, records should be set to DNS only, and if a Cloudflare Proxy section appears after verification, you follow its Origin CA certificate guide. The docs say propagation usually takes 5 to 30 minutes.
I check where the domain's DNS actually lives, remove the conflicts, add the records, set the primary version so the other one redirects, and confirm both load over HTTPS.
## How do I add payments, booking or a store to a Readdy site?
Connect the service Readdy supports for the job, then test the full flow on the published site with real money or a real booking.
Readdy's homepage names Stripe and Shopify for selling and Calendly for scheduling, and its docs also list PayPal, Square and a Readdy Booking feature. The common failures are a payment account left in test mode, a checkout button wired to the wrong product, a success page that never confirms anything, or booking confirmations that go to an inbox nobody reads.
I trace each flow from the button to the confirmation email, fix what breaks, and make a real low-value purchase or booking before calling it done. If your business needs something the integrations do not cover, such as deposits tied to a quote, that is usually the point to plan custom code.
## What does Readdy cost at the time of writing?
At the time of writing, Readdy's pricing page lists Free at $0, Starter at $25 a month, Pro at $40, Agency at $120, Agency Pro at $199 and Ultimate at $1,299 on monthly billing.
Annual billing lowers those to $15, $24, $72, $119 and $779 a month. Starter includes one site and Pro two, with extra sites at $6 a month, and every paid plan includes one free custom domain. Code export is listed on every paid plan, while GitHub starts at Agency and full website export with backend data starts at Agency Pro.
That is good value if Readdy keeps doing what you need. It gets expensive when credits disappear into one change the agent will not get right, or when you pay for a higher plan only to export.
## When should a Readdy site move to custom code?
Move when the site needs features the builder cannot do cleanly, when you want full control of hosting and data, or when every edit costs more than it should.
Signs it is time:
- Leads or payments fail and the fix does not stick
- You need a custom feature, such as a quote calculator or a client portal
- You want the code in your own repository and hosting account
- A small change takes an afternoon of prompts
Not every Readdy site needs to move. Many just need a few fixes and can stay where they are. For the rest, my post Next.js vs Webflow vs Wix and the website cost calculator help you decide.
## The bottom line
Readdy produces a real React and Tailwind project, publishes it with hosting and SSL, and lets you download the code, which is a better starting point than most builders. What it leaves for a person is lead delivery, DNS, live payments and any move to your own hosting. One stubborn issue fits the Quick Fix, a few fixes plus a small feature fit Fix Plus Features, and a site that mostly works but is not ready for customers fits Finish and Launch. If you would rather rebuild in Next.js, the Business Site package starts at $450.`,
  },
];
