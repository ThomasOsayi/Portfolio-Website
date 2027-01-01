// AI-tool and no-code fix pages, generated batch 16 (Jan 1 2027).
// Third-party facts were checked at the time of writing on flutterflow.io/pricing, docs.flutterflow.io (plans and pricing, custom code), adalo.com/pricing, help.adalo.com (general questions, optimize app performance, custom action timeout and payload limits) and the Adalo community forum (export code feature request thread).
import type { ToolFix } from '../landing';

export const toolFixesGen16: ToolFix[] = [
  {
    slug: 'flutterflow',
    tool: 'FlutterFlow',
    h1: 'Fix, finish and launch the app you built in FlutterFlow',
    metaTitle: 'FlutterFlow Developer: Fix Builds, Firebase Rules & App Store Launch | Thomas Osayi',
    description: 'Stuck on a FlutterFlow app with custom code conflicts, open Firebase rules, failed App Store builds or slow screens? I review the exported Flutter code and project, fix it and help you launch.',
    whatItBuilds: 'FlutterFlow is a visual builder that generates Flutter and Dart code for iOS, Android and web apps, usually backed by Firebase or Supabase. You design screens and action flows visually and add custom functions, actions and widgets in Dart. At the time of writing, code download, APK download and one-click store deployment are on paid plans from Basic up, and push to GitHub is on Pro and Max.',
    problems: [
      { title: 'Custom code and package conflicts', text: 'A pub.dev package in a custom widget or action needs a different version than the project already uses, and the build fails. I pick compatible versions or replace the package, then test on real devices.' },
      { title: 'Firebase security rules left open', text: 'Firestore and Storage rules that let any signed in user read or write everything. I write rules that tie each document to its owner and role, then test them as different users.' },
      { title: 'App Store and Play builds that fail', text: 'Signing certificates, provisioning profiles, bundle IDs, permissions text and version numbers out of step. I work through the build logs and get a signed build into TestFlight and Play testing.' },
      { title: 'Slow screens and heavy queries', text: 'Lists that load whole collections, queries inside list items and large images. I add limits, pagination and indexes and move repeated work out of the widget tree.' },
      { title: 'Exported code nobody can maintain', text: 'The downloaded Flutter project works but is hard to change by hand. I organize custom code, document the structure and help you decide whether to stay in FlutterFlow or move to a plain Flutter repo.' },
    ],
    process: ['Get access to the FlutterFlow project, the Firebase or Supabase project, and your Apple and Google developer accounts', 'Download the code or connect GitHub, reproduce the issues on real devices and list everything broken', 'Fix security first (database and storage rules, secrets), then builds and signing, then performance and features', 'Ship a signed build to TestFlight and Play testing and test the real user flows', 'Hand over notes on what changed and how to keep editing safely'],
    faqs: [
      { q: 'What does FlutterFlow build?', a: 'FlutterFlow generates Flutter and Dart code for iOS, Android and web apps from a visual editor, with Firebase or Supabase commonly used for auth and data, and custom Dart code for anything the editor cannot do.' },
      { q: 'How much does FlutterFlow cost?', a: 'At the time of writing, FlutterFlow lists Free at $0, Basic at $39 a month ($29 a month billed yearly), Pro at $80 a month ($60 yearly) and Max at $150 a month ($113 yearly), with Enterprise priced on request.' },
      { q: 'Can I export my code from FlutterFlow?', a: 'Yes, on paid plans. At the time of writing, code download and APK download are included from Basic up, and push to GitHub is included on Pro and Max, but not on the Free plan.' },
      { q: 'Why does my FlutterFlow app fail to build after adding a package?', a: 'Usually a version conflict between the package you added and packages the project already depends on. FlutterFlow shows conflict warnings in the Custom Pub Dependencies tab, and the fix is a compatible version or a different package.' },
      { q: 'Can I move off FlutterFlow and keep my app?', a: 'Yes, if you are on a plan with code download. The exported project is a normal Flutter app you can run and edit in any editor, though changes made by hand will not flow back into FlutterFlow.' },
      { q: 'What does it cost to fix a FlutterFlow app?', a: 'Thomas Osayi fixes one bug from $60, handles up to three fixes plus a small feature from $200, and takes an app whose core features already work to launch from $600.' },
    ],
    guide: `## What does FlutterFlow actually build?
It builds a real Flutter app, written in Dart, from screens and action flows you design in a visual editor.
That is the big difference between FlutterFlow and most no-code tools. Behind every screen is generated Flutter code that compiles to iOS, Android and web. Most projects use Firebase for auth, Firestore and storage, and FlutterFlow also offers a Supabase integration. When the editor cannot do something, you add custom code: FlutterFlow's docs describe custom functions, custom actions, custom widgets, code files and native configuration files, and custom actions and widgets can import packages from pub.dev.
I have not built apps in FlutterFlow. I built NOM, a food discovery app in React Native, Expo and Firebase, with an 11 screen onboarding flow and camera uploads, so the problems FlutterFlow apps hit at launch are familiar ones: Firebase rules, app signing, store review and performance on real phones. The code is Flutter instead of React Native, and I read and fix it as code.
## How much does FlutterFlow cost, and which plan exports code?
At the time of writing, Free is $0, Basic is $39 a month, Pro is $80 a month and Max is $150 a month, and code download starts at Basic.
FlutterFlow's pricing page lists yearly billing at $29 a month for Basic ($351 a year), $60 a month for Pro ($720 a year) and $113 a month for Max ($1,350 a year), about 25 percent less. Code download, APK download and one-click deployment to the App Store and Google Play are included from Basic up, and push to GitHub is on Pro and Max. Pro allows up to 2 editors and Max up to 5, with branching on both. The page also says the builder is now called FlutterFlow Studio, with Pro and Max shown there as Growth and Business, which matches the plan names FlutterFlow introduced in 2025. If you are on Free, you cannot download the code, so the first step of any outside fix is usually a paid month.
## What goes wrong in FlutterFlow apps?
Mostly the parts the visual editor cannot see: database rules, custom code, native builds and performance at real data sizes.
- Custom code conflicts. A custom widget needs a package version that clashes with another dependency, and the build fails. FlutterFlow's docs say version conflicts show as warnings in the Custom Pub Dependencies tab and the custom code editor.
- Open Firebase rules. Test rules that allow any read and write make it to production, or rules are so strict that lists come back empty for real users.
- Native build failures. Signing, provisioning profiles, bundle IDs, missing permission strings for camera or location, and version numbers that were not bumped.
- Slow screens. A list bound to a whole collection, a query inside each list item, or full size images downloaded for thumbnails.
- Logic spread across action flows. The same rule implemented in five places, each slightly different.
## How do I fix Firebase rules in a FlutterFlow app?
Write rules that match your data model and roles, then test them as each kind of user before launch.
Whatever rules the project started with, they do not know your business rules. For each collection, decide who can create, read, update and delete, and base it on the signed in user's ID and role, not on anything the app sends. Lock down Storage the same way, since profile photos and uploads are often readable by anyone. Then sign in as a normal user, an admin and a signed out visitor, and try things the app should refuse. The Firebase emulator makes that testing repeatable.
> Search your project for any rule that allows read or write if true. If one exists in production, fix it before anything else on your list.
## Why won't my FlutterFlow app build for the App Store or Google Play?
Usually signing and configuration, not the app logic, and the build logs say which.
Common causes: an Apple distribution certificate or provisioning profile that does not match the bundle ID, a bundle ID that differs between FlutterFlow, Firebase and App Store Connect, a missing iOS permission description for camera, photos or location, a Google Play upload key mismatch, or a version and build number that was already used. Custom code with native dependencies adds another layer, since a package may need a minimum iOS version or extra Android configuration. I work from the downloaded code and the build output, fix the cause, and get a signed build into TestFlight and Play internal testing, where store rejections are cheap to catch.
## Should I keep building in FlutterFlow or move to plain Flutter?
Stay if the editor still speeds you up and the custom code is small, move if most new work is custom code anyway.
The exported project is ordinary Flutter, so moving out is possible on any plan with code download. The catch is that the move is one way: once you edit the exported code by hand, those changes do not flow back into the FlutterFlow editor. Before moving, I look at how much of the app is generated versus custom, whether the team is comfortable in Dart, and what the next six months of features need. A middle path many teams use is to keep the app in FlutterFlow and put complex logic in cloud functions or a separate API.
## Which package fits my FlutterFlow project?
It depends on how much already works.
- Quick Fix, from $60 in about 2 days: one bug, such as a failed build, a broken login or a screen that crashes.
- Fix Plus Features, from $200 in about 5 days: up to three fixes plus one small feature.
- Finish and Launch, from $600 in about 10 days: for apps whose core features already work, covering security rules, signed store builds and testing of real user flows.
If the core does not work yet, the SaaS MVP packages cover rebuilding the main workflow.
## The bottom line
FlutterFlow produces real Flutter code, which makes it one of the easier builders to get out of trouble, as long as you are on a plan with code download. The usual problems are custom code conflicts, open Firebase rules, signing and store build failures, and screens that slow down with real data. Fix the rules first, then the builds, then performance. I can fix one bug from $60, a few fixes and a feature from $200, or take a working core to launch from $600. If your app started in another tool, the fix pages for Bubble and Rork cover similar ground.`,
  },
  {
    slug: 'adalo',
    tool: 'Adalo',
    h1: 'Fix, speed up or move the app you built in Adalo',
    metaTitle: 'Adalo Developer: Fix Slow Apps, Publishing & Migration Off Adalo | Thomas Osayi',
    description: 'Adalo app slow with large lists, stuck in App Store review or hitting the limits of custom actions? I fix what can be fixed in Adalo, or plan a move to code with your data intact.',
    whatItBuilds: 'Adalo is a no-code builder for database driven mobile and web apps, with a built-in database, components you drag onto screens and an AI assistant called Ada. One app publishes to the web, the Apple App Store and Google Play. At the time of writing, publishing starts on the Builder plan, and Adalo does not describe a full source code export you can run elsewhere.',
    problems: [
      { title: 'Slow screens with large lists', text: 'Lists that load every record, lists inside lists and counts calculated with filters. I restructure the screens and data so each one loads only what it shows.' },
      { title: 'App Store and Play publishing stuck', text: 'Builds rejected for missing permission text, placeholder content, login problems for the reviewer or account setup. I work through the rejection and the store listing with you.' },
      { title: 'Custom actions that time out', text: 'Calls to outside APIs that exceed Adalo limits or return too much data. I move heavy work to a small API or automation that returns only what the app needs.' },
      { title: 'Data model that no longer fits', text: 'Duplicate collections, many-to-many relationships everywhere and fields nobody remembers. I clean up the collections so the app is faster and easier to change.' },
      { title: 'Outgrowing Adalo', text: 'There is no code to take with you, so moving means a rebuild. I export the data, map the screens and rebuild the core workflow in code.' },
    ],
    process: ['Get editor access to the Adalo app, plus any external databases, APIs and your Apple and Google developer accounts', 'Reproduce the issues on real phones and list everything broken or slow', 'Fix data and performance problems first, then custom actions and integrations, then publishing', 'Submit or resubmit to the stores and test the real user flows', 'Hand over notes, or a migration plan if the app has outgrown Adalo'],
    faqs: [
      { q: 'What is Adalo?', a: 'Adalo is a no-code app builder for database driven apps that publishes one app to the web, the Apple App Store and Google Play, with a built-in database and an AI assistant called Ada.' },
      { q: 'How much does Adalo cost?', a: 'At the time of writing, Adalo lists Free at $0 with 500 records per app, Builder at $65 a month ($624 a year) with 2 published apps, and Business at $200 a month ($1,920 a year) with 5 published apps.' },
      { q: 'Can I export my code from Adalo?', a: 'Not as a full project you can run elsewhere, as far as Adalo documents it at the time of writing. The pricing page mentions viewing code Ada generates on paid plans, and Adalo says you own your app and can get an export of its data.' },
      { q: 'Why is my Adalo app slow?', a: 'Adalo\'s own performance guide points to lists without a maximum number of items, lists inside lists, counts built with filters, custom lists, large images and too many components on one screen.' },
      { q: 'What are the limits of Adalo custom actions?', a: 'Adalo\'s help center says custom actions have a 30 second timeout and a 5MB response size limit, so heavy processing belongs in an outside API that returns a small result.' },
      { q: 'What does it cost to fix an Adalo app?', a: 'Thomas Osayi fixes one bug from $60, handles up to three fixes plus a small feature from $200, and takes an app whose core features already work to launch from $600.' },
    ],
    guide: `## What does Adalo build?
It builds database driven apps from screens, components and a built-in database, and publishes one app to the web, iOS and Android.
You create collections (users, products, bookings), drag lists, forms and buttons onto screens, and connect them with actions. Adalo now includes an AI assistant called Ada that builds and changes screens from plain language prompts. For outside services there are integrations, marketplace components and custom actions that call an API. Unlike FlutterFlow, there is no Flutter or React project underneath that you can download and run, which shapes every decision about fixing versus moving.
I have not built apps in Adalo. I built NOM, a food discovery app in React Native, Expo and Firebase with an 11 screen onboarding flow and camera uploads, so I know the mobile side of the problem well: data loading on real phones, store review and what it takes to rebuild an app in code.
## How much does Adalo cost?
At the time of writing, Free is $0, Builder is $65 a month and Business is $200 a month, and publishing to the stores starts on Builder.
Adalo's pricing page lists Free with 500 records per app and no store publishing. Builder is $65 a month, $175.50 a quarter or $624 a year, with 2 published apps, publishing to the stores and the web, and custom domains, and it says new users pay $30 for the first month. Business is $200 a month, $540 a quarter or $1,920 a year, with 5 published apps, more AI building, external databases and the Collections API. The page also notes that store publishing needs an Apple Developer account at $99 a year and a Google Play account at $25 one time. There is an enterprise offering called Adalo Blue with no public price.
## Why is my Adalo app slow with large lists?
Because screens load more records and do more work per record than they need, and Adalo's own performance guide names the usual causes.
That guide recommends setting a maximum number of items on lists so a screen fetches only what it shows, using the built-in list types since the custom list is slower, avoiding lists inside lists and many lists on one screen, storing counts and totals as properties instead of calculating them with filters, compressing images, limiting auto refresh, removing hidden components and keeping component nesting shallow. In practice I start with the slowest screen, count how many records and components it loads, and fix the data model behind it. A running total stored on a record updates once when something changes, instead of recalculating every time a list draws.
> Open your slowest screen on an older phone on mobile data, not on your laptop. That is what your users see, and it shows which list to fix first.
## Why was my Adalo app rejected by the App Store?
Usually for the same reasons any app gets rejected: missing permission text, a login the reviewer cannot get past, placeholder content or features that do not work.
Read the rejection closely, because Apple names the guideline. Common fixes: give the reviewer a working demo account in App Store Connect, write clear permission descriptions for camera, photos, location and notifications, remove test data and dead buttons, and make sure account deletion exists if users can sign up. On Google Play, check the data safety form and the target audience settings. Adalo walks through TestFlight and distribution in its help center, and testing through TestFlight before submitting catches most of these problems.
## What are the limits of Adalo custom actions?
Adalo's help center says custom actions have a 30 second timeout and a 5MB response limit, so they suit quick API calls, not heavy processing.
If a custom action sends a large payload, waits on a slow service or returns a big list, it will fail sometimes and not others, which is the hardest kind of bug to track. The fix is to move the heavy part elsewhere: a small API or an automation that does the work and returns only the few fields the app needs, or a job that runs in the background and writes the result to a collection the app reads. Secrets such as API keys should live in that outside service, not in the action itself.
## Can I export my code and move off Adalo?
Not as a full runnable project, as far as Adalo documents it at the time of writing, so moving off Adalo means exporting your data and rebuilding the app.
Adalo's pricing page lists "a sample of Ada's code" on Builder and "view all of Ada's code" on Business, but it does not describe a source export you can build and publish elsewhere, and a long running code export request on the Adalo community forum had no staff announcement in its recent posts. Adalo's help center says you own your app's intellectual property and can get an export of your app's data. A migration plan looks like this:
- Export every collection and check that relationships survive, since IDs link records together.
- List every screen and action, and which ones real users depend on.
- Rebuild the core workflow first in code, such as React Native with Expo and a hosted database, then the rest.
- Move users with a password reset or sign in link flow, and keep the Adalo app live until the new one is approved in the stores.
Moving is the right call when you keep hitting limits, not because of one slow screen.
## Which package fits my Adalo project?
Fixes inside Adalo fit the fix packages, and a move to code fits the SaaS MVP packages.
- Quick Fix, from $60 in about 2 days: one bug, such as a broken action or one slow screen.
- Fix Plus Features, from $200 in about 5 days: up to three fixes plus one small feature.
- Finish and Launch, from $600 in about 10 days: for apps whose core features already work and need performance work, store submission and testing of real user flows.
A rebuild in code starts with MVP Starter, from $250 in about 7 days for the first working workflow.
## The bottom line
Adalo is a fast way to get a database driven app onto phones, and many problems can be fixed inside it: set list limits, store totals instead of filtering, move heavy work out of custom actions and work through store rejections one guideline at a time. What it does not offer, as far as it documents, is code you can take with you, so outgrowing it means exporting data and rebuilding. I can fix one bug from $60, a few fixes and a feature from $200, or take a working app to launch from $600. The fix pages for Bubble and FlutterFlow cover neighboring builders.`,
  },
];
