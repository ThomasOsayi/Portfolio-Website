// AI-tool fix pages, generated batch 15 (Dec 30 2026).
// Third-party facts were checked on kilo.ai (pricing, homepage, docs), blog.google, developers.googleblog.com, SiliconANGLE and the Google AI developer forum at the time of writing.
import type { ToolFix } from '../landing';

export const toolFixesGen15: ToolFix[] = [
  {
    slug: 'kilo-code',
    tool: 'Kilo Code',
    h1: 'Fix and launch the app you built with Kilo Code',
    metaTitle: 'Kilo Code Developer: Fix, Finish & Deploy Your Kilo Code App | Thomas Osayi',
    description: 'Built your app with Kilo Code in VS Code, JetBrains or the CLI, then hit a loop of failed fixes, a broken build or an app that will not deploy? I review the repo, fix it and launch it.',
    whatItBuilds: 'Kilo Code is an open source AI coding agent (MIT licensed, according to its site) that runs as a VS Code or JetBrains extension, a CLI, a desktop app and cloud agents. It works with hundreds of models through the Kilo Gateway, your own API keys or local models, and it writes ordinary code into your own project folder, in whatever stack you or the agent picked.',
    problems: [
      { title: 'A fix loop that burns credits', text: 'The agent edits the same files again and again and each attempt breaks something new. I stop the loop, read the code directly and fix the root cause.' },
      { title: 'Auto-approve left wide open', text: 'Edits and shell commands ran without review, so nobody knows what changed. I rebuild the history from git, undo what is wrong and set permissions back to ask for risky actions.' },
      { title: 'Works on your laptop, fails on the host', text: 'Environment variables, a local database and a dev server are doing the work. I fix the production build, move secrets into the host and connect a hosted database.' },
      { title: 'Different models, different patterns', text: 'Switching models mid project left two auth helpers and three ways to call the database. I consolidate to one approach and write project rules so future runs follow it.' },
      { title: 'Secrets and keys in the repo', text: 'API keys pasted into a chat ended up in code or git history. I find them, rotate them and move them into environment settings.' },
    ],
    process: ['Get access to the Git repository plus the hosting, database and payment accounts', 'Run the project locally and list everything that is broken or half finished', 'Fix security first (secrets, database rules, auth), then payments, then the rest', 'Deploy to your domain and test real user flows on a phone and a desktop', 'Hand over notes on what changed plus project rules for future Kilo Code sessions'],
    faqs: [
      { q: 'What is Kilo Code?', a: 'Kilo Code is an open source AI coding agent that runs in VS Code, JetBrains IDEs, a CLI and the cloud, and works with hundreds of AI models through the Kilo Gateway, your own keys or local models.' },
      { q: 'How much does Kilo Code cost?', a: 'At the time of writing, the individual extension and CLI are free with usage billed separately, the Kilo Gateway charges provider rates with no markup, Kilo Pass starts at $19 a month with bonus credits, and Teams is $15 per user per month.' },
      { q: 'Is Kilo Code open source?', a: 'Yes. Kilo says its source is MIT licensed and that you can fork, modify and self host it.' },
      { q: 'Can I undo changes Kilo Code made?', a: 'Kilo Code checkpoints take git based snapshots before and after each agent step, but its docs say they skip files ignored by .gitignore, miss manual edits and may be pruned after about 7 days, so your own git commits remain the real safety net.' },
      { q: 'Where do Kilo Code project rules go?', a: 'Kilo docs say project rules are listed in the instructions array of a kilo.jsonc file, usually pointing at Markdown files in .kilo/rules, and older .kilocode/rules folders still load.' },
      { q: 'What does it cost to fix a Kilo Code project?', a: 'Thomas Osayi fixes one bug from $60, handles up to three fixes plus a small feature from $200, and takes an app whose core features already work to launch from $600.' },
    ],
    guide: `## What does Kilo Code actually build?
It builds ordinary source code in your own project folder, written by an AI agent working inside your editor or terminal, not an app locked inside a hosted builder.
Kilo Code is an open source coding agent. At the time of writing, its site lists Kilo Desktop, extensions for VS Code and JetBrains IDEs (IntelliJ, PyCharm, WebStorm), a CLI, cloud agents, Slack and mobile, and says the source is MIT licensed. The homepage names five modes: Ask, Plan, Code, Debug and Custom. It works with more than 500 models through the Kilo Gateway, with your own provider keys, or with local models.
That flexibility is the upside and the risk. There is no proprietary format, so any developer can open the repo, run it and fix it. But Kilo Code does not pick a database, host or auth system for you. If different sessions used different models and different prompts, the codebase reflects that.
## How much does Kilo Code cost?
At the time of writing, the extensions and CLI are free, and you pay for model usage, either at provider rates through the Kilo Gateway, through your own API keys, or nothing at all with local or free models.
Kilo's pricing page lists Individual at $0 with usage billed separately, Teams at $15 per user per month with shared agents, usage analytics and centralized billing, and custom Enterprise pricing with SSO and audit logs. The Kilo Gateway says it charges exact provider rates with no markup across 500 plus models. Kilo Pass is a monthly credit plan: Starter at $19 a month (up to $26.60 in credits), Pro at $49 and Expert at $199, with bonus credits. Cloud compute is billed per second on top of inference: code review at $0.33 an hour, small and Docker cloud agents at $0.60 an hour, and standard cloud agents at $1.20 an hour.
Usage based billing means every failed fix attempt costs money, because the agent rereads files and sends them to the model again. After three or four attempts on the same bug, a person reading the code is usually cheaper.
## What goes wrong in apps built with Kilo Code?
The usual coding agent problems: loose permissions, a fix loop, mixed patterns and code that only runs on the machine that wrote it.
- Auto-approve too broad. Kilo docs describe allow, ask and deny settings for reading, editing, shell commands, web fetches and each MCP tool, and warn that auto-approval gives the agent direct access to your system and can cause data loss. With edits and commands on allow, changes land unreviewed.
- The fix loop. The agent tries a fix, the test fails, it tries again in a slightly different way, and after an hour the original bug is still there with new ones beside it.
- Model switching. One model wrote the auth flow, another wrote the API routes. Each is fine alone, and together they disagree on how sessions, errors and data access work.
- Local only setup. A dev server, a SQLite file or a local Postgres and an .env file nobody copied to the host.
- Half finished features. Buttons that call routes that do not exist yet, and TODO comments left by a session that ran out of context.
## Do Kilo Code checkpoints protect my project?
Partly: they let you roll back agent changes inside a session, but they are not a substitute for git commits.
Kilo docs say checkpoints are git based snapshots taken before and after each model step, stored in a separate snapshot repository, without touching your project's own git history. The same docs list the limits: files ignored by .gitignore (such as node_modules, dist and .env) are excluded, manual edits and other tools are not captured, restoring overwrites unsaved changes, and snapshots older than about 7 days may be pruned. If you have been working for weeks without committing, the safety net is thinner than it looks. The first thing I do on any Kilo Code project is commit the current state so nothing I change is irreversible.
> Commit to git before every Kilo Code session and after every change that works. It costs ten seconds and turns any bad run into a one line revert.
## How do I fix a Kilo Code app?
Read the code directly, fix the security and data problems first, then the build and deploy, then the features.
Here is my order of work on a typical project:
- Commit the current state and list every open problem, including the ones you have stopped noticing.
- Look for secrets in code and git history, rotate any that leaked and move them into environment variables.
- Check auth and data access: who can read and write each table or collection, and whether that is enforced on the server.
- Get a clean production build. Most launch blockers are type errors, missing environment variables or imports that only resolve locally.
- Deploy to a host such as Vercel or the one you already use, connect your domain and test sign up, payments and the main workflow as a real user.
- Consolidate duplicated patterns into one helper per job (one auth check, one data client).
## How do I keep Kilo Code from breaking it again?
Write project rules, tighten permissions and keep sessions small.
Kilo docs say project rules are listed in the instructions array of a kilo.jsonc file, usually pointing at Markdown files in a .kilo/rules folder, and older .kilocode/rules folders still load. The docs also say models follow rules on a best effort basis. I write a short rules file covering the stack, folder layout, the one way to call the database, the one auth helper, and commands that should never run without asking. Then set shell commands and file deletion to ask, keep edits on allow only if you review diffs, and give each session one task.
## Which package fits my Kilo Code project?
It depends on how much works today: one bug, a few fixes and a feature, or a near finished app that needs to launch.
- Quick Fix, from $60 in about 2 days: one bug, such as a failed build, a broken login or a page that crashes.
- Fix Plus Features, from $200 in about 5 days: up to three fixes plus one small feature.
- Finish and Launch, from $600 in about 10 days: for apps whose core features already work, with security review, deployment to your domain and testing of real user flows.
If the core does not work yet, a rebuild of the main workflow may be faster, and the SaaS MVP packages cover that.
## The bottom line
Kilo Code is a capable open source agent, and the code it writes is yours, in your own repo, in a normal stack a developer can work on. The problems come from loose auto-approve settings, long fix loops, mixed patterns from different models and setups that only run locally. Commit often, write a kilo.jsonc with project rules, and keep risky commands on ask. When the agent is going in circles, I can fix one bug from $60, handle a few fixes and a feature from $200, or take a working core to launch from $600. If your project started in another tool, the fix page for Cline covers similar ground.`,
  },
  {
    slug: 'google-stitch',
    tool: 'Google Stitch',
    h1: 'Turn your Google Stitch designs into a working, launched app',
    metaTitle: 'Google Stitch to Code: Turn Stitch Designs Into a Real App | Thomas Osayi',
    description: 'Designed your app in Google Stitch and now have screens, HTML and a Figma file but no working product? I turn Stitch designs into a real Next.js app with data, auth and payments, and launch it.',
    whatItBuilds: 'Google Stitch is a Google Labs experiment that generates user interface designs from text prompts or images such as sketches, screenshots and wireframes. Google says designs can be pasted to Figma and that Stitch generates front-end code, and its 2026 update added an infinite canvas, interactive prototypes, a DESIGN.md export and exports to AI Studio and Antigravity. It designs screens, not a working back end.',
    problems: [
      { title: 'Beautiful screens, no app behind them', text: 'The exported HTML has no database, no logins and no real data. I rebuild the screens as components and wire them to a real back end, auth and payments.' },
      { title: 'Each screen invented its own styles', text: 'Buttons, spacing and colors drift between screens. I extract one set of design tokens and shared components so the app looks consistent.' },
      { title: 'Export to Figma missing or messy', text: 'Copy to Figma sometimes does not appear, and pasted frames can need cleanup. I work from whatever you have: the Figma file, the code or the Stitch project itself.' },
      { title: 'Hardcoded content everywhere', text: 'Names, prices and lists are typed into the markup. I replace them with data from a database or CMS so you can change them without code.' },
      { title: 'Not ready for real users', text: 'Generated markup can skip labels, focus states and some screen sizes. I fix accessibility, responsiveness and performance before launch.' },
    ],
    process: ['Get the Stitch project, exported code, any DESIGN.md file and any Figma file', 'List every screen and decide what each needs: data, auth, payments, forms', 'Rebuild the screens as shared components in Next.js with one set of design tokens', 'Connect the database, auth and payments, then test every flow as a real user', 'Deploy to your domain and hand over notes on how to keep editing it'],
    faqs: [
      { q: 'What is Google Stitch?', a: 'Google Stitch is a Google Labs experiment that turns text prompts or images such as sketches and screenshots into user interface designs, with front-end code and a way to paste designs into Figma.' },
      { q: 'Is Google Stitch free?', a: 'At the time of writing, Stitch is offered free through Google Labs, as reported when Google released its March 2026 update, with usage limits that can change while it is an experiment.' },
      { q: 'Can Google Stitch export to Figma?', a: 'Google said at launch that Stitch designs can be pasted into Figma, though users on the Google AI developer forum have reported the Copy to Figma option intermittently missing, which Stitch staff acknowledged.' },
      { q: 'What code does Google Stitch export?', a: 'Stitch generates front-end code, reported as HTML and CSS with Tailwind support, plus a DESIGN.md file with design rules, but no back end, database or user accounts.' },
      { q: 'Can a Stitch design become a real app?', a: 'Yes. The design becomes a starting point: a developer or coding agent rebuilds the screens as components and connects them to a database, auth and payments.' },
      { q: 'What does it cost to turn a Stitch design into an app?', a: 'Thomas Osayi takes an app whose core features already work to launch from $600, and builds a working first version of one workflow from a design from $250 as an MVP Starter.' },
    ],
    guide: `## What does Google Stitch actually produce?
It produces designs and front-end code for screens, not a working application with data, logins or payments.
Google introduced Stitch at I/O in May 2025 as a Google Labs experiment that generates user interfaces from a text prompt or an image such as a sketch, screenshot or wireframe, with several variants to choose from. Google said the designs could be pasted to Figma and that Stitch generates front-end code. In March 2026 Google described a much larger update: an AI native infinite canvas, a design agent, an agent manager for exploring ideas in parallel, voice commands, interactive prototypes and design systems extracted from a URL. The same post describes DESIGN.md, a Markdown file of design rules you can export to other tools, exports to AI Studio and Antigravity, and an MCP server and SDK. SiliconANGLE reported the update could generate up to five screens at once and outputs HTML and CSS with Tailwind support.
What none of that includes is a back end. A Stitch project gives you what the app looks like. It does not store data, sign users in, take payments or send email.
## Is Google Stitch free, and what are its limits?
At the time of writing it is free through Google Labs, and as an experiment its limits, modes and features change without much notice.
Google's own posts do not list a price or usage caps, and SiliconANGLE reported the March 2026 version as free through Labs. In practice, the limits you will notice are about the output, not the quota: each screen is generated with its own markup, some features work only in certain generation modes, and users on the Google AI developer forum reported in late 2025 that the Copy to Figma option sometimes did not appear in some modes. Stitch staff acknowledged it as intermittent and suggested refreshing or changing mode. Do not plan a launch date around a Labs tool behaving the same way next month.
## What goes wrong when people try to ship a Stitch design?
They treat the exported HTML as the app, and discover that every real feature is still missing.
- Static screens. Lists, prices and user names are typed into the markup. Nothing changes when the data changes.
- No shared components. Each screen has its own copy of the header, buttons and cards, with small differences in spacing and color.
- Links that go nowhere. Prototype flows connect screens, but forms do not submit and buttons do not call anything.
- Accessibility gaps. Generated markup can miss form labels, alt text, focus states and good heading order.
- Responsive edges. A screen designed for one width may need work at other sizes.
- The handoff trap. Moving the design into a coding agent such as Antigravity, AI Studio or Lovable gets you code with a back end, but also the usual AI app problems: open database rules, auth that only works in preview, payments that never update the app.
## How do I turn a Stitch design into a real app?
Use the design as the source of truth for how things look, then rebuild it as a proper component based app with a real back end.
This is the order I work in:
- Export everything Stitch gives you: the code for each screen, the DESIGN.md file and the Figma frames if Copy to Figma worked.
- Pull out the design tokens (colors, type sizes, spacing, radius) into one place, using DESIGN.md as the starting point.
- Rebuild repeated pieces once: header, buttons, cards, form fields, modals.
- Rebuild each screen in Next.js from those components, keeping the layout Stitch produced.
- Decide the data model and connect a database, then add sign in, roles and payments where the screens need them.
- Fix accessibility and responsiveness, then deploy to your domain and test every flow on a phone.
> Keep the DESIGN.md file in the repo. When you or a coding agent add a new screen later, it gives the agent the same rules Stitch used, so the new page matches.
## Should I hand the design to an AI coding agent instead?
You can, and for a prototype that is a fine next step, but expect to need a developer before real users and payments arrive.
Google built the exports to AI Studio and Antigravity for exactly this, and many people paste Stitch code into Lovable, Bolt or Cursor. That gets you moving fast. The parts agents most often get wrong are the parts that matter at launch: who can read which data, auth on your real domain, payment webhooks and secrets in the code. If you went that route and got stuck, the fix pages for Antigravity, Google AI Studio and Lovable cover those problems.
## What should I prepare before handing a Stitch project to a developer?
A short list of what each screen must do, plus every file Stitch produced, so the build is quoted on features rather than on pictures.
For each screen, write one line on what happens there: who can see it, what data it shows, and what each button does. Mark which screens need a signed in user and which take money. Export the code, the DESIGN.md file and the Figma frames, and share the Stitch project itself if you can. Note the accounts you already have, such as a domain, Stripe or a Google Workspace email. With that in hand, a developer can tell you quickly which package fits and what is out of scope.
## Which package fits my Stitch project?
It depends on whether you have only designs, or designs plus an app whose core features already work.
- Only Stitch designs: MVP Starter, from $250 in about 7 days, builds a working first version of one workflow from your screens. The SaaS MVP package, from $1,200 in about 21 days, adds auth, a dashboard, a database and payments.
- A coded app built from the design that mostly works: Finish and Launch, from $600 in about 10 days, covers security review, deployment to your domain and testing real user flows.
- One specific problem: Quick Fix, from $60 in about 2 days, or Fix Plus Features, from $200 in about 5 days for up to three fixes and one small feature.
## The bottom line
Google Stitch is a fast way to get a convincing look for your app, with screens, front-end code, a Figma paste and a DESIGN.md file of rules. It is a design tool, not an app builder, so there is no database, sign in or payments behind it, and as a Labs experiment its features shift. Treat the design as the blueprint, rebuild it as shared components in a real framework, and connect the back end properly. I can turn Stitch screens into a working first workflow from $250, or take an app built from them to launch from $600.`,
  },
];
