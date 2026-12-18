// AI-tool fix pages, generated batch 12 (Dec 16 2026).
import type { ToolFix } from '../landing';

export const toolFixesGen12: ToolFix[] = [
  {
    slug: 'trae',
    tool: 'TRAE',
    h1: 'Fix and launch the app you built with TRAE',
    metaTitle: 'TRAE Developer: Fix Your TRAE App, Supabase, Vercel Deploys & Launch | Thomas Osayi',
    description: 'Built an app with TRAE Agent Mode or SOLO that breaks on Vercel, leaks Supabase data or stalls halfway? I fix it in your own repository and get it ready for real users.',
    whatItBuilds: 'TRAE (trae.ai) is an AI development platform from ByteDance. Its docs say TraeWork and TraeCode were merged into one TRAE with an Agent Mode that takes an idea to a working result and an IDE Mode for editing and debugging code, on desktop, web and mobile. It can connect projects to Supabase for database, auth and storage, deploy web apps to Vercel through an integration, and open GitHub pull requests from cloud tasks. Local projects stay as ordinary code folders on your machine.',
    problems: [
      { title: 'Supabase tables anyone can read', text: 'TRAE can generate tables and auth from prompts, but row level security still has to be right. I write policies that tie each row to its owner and test them as different users.' },
      { title: 'A Vercel deploy that fails or ships the wrong project', text: 'The TRAE integration needs the right Vercel scope, and environment variables have to exist on Vercel too. I fix the build and the settings and deploy to your domain.' },
      { title: 'A project that was never in git', text: 'Local Agent Mode work lives in a folder on your computer. I put it in a GitHub repository with a clean history before changing anything else.' },
      { title: 'The agent keeps breaking what worked', text: 'Each new prompt fixes one screen and breaks another, while usage runs down. I read the code directly, find the real cause and fix it once.' },
      { title: 'Half-finished features from a cloud task', text: 'A remote-agent branch or pull request that stopped partway. I review it, finish the change by hand and merge it cleanly.' },
    ],
    process: ['Get the project folder or GitHub repository, plus access to the connected Supabase and Vercel projects', 'Put the code under version control if it is not already, and run it locally', 'Reproduce each issue and list everything broken', 'Fix data security first, then auth and payments, then deploys and everything else', 'Deploy to your domain, test real user flows and hand over notes on what changed'],
    faqs: [
      { q: 'What is TRAE?', a: 'TRAE is an AI development platform from ByteDance. Its docs describe an Agent Mode for taking ideas from concept to delivery and an IDE Mode for in-depth editing and debugging, available on desktop, web and mobile after TraeWork and TraeCode were merged.' },
      { q: 'How much does TRAE cost?', a: 'At the time of writing, TRAE\'s plans and billing docs list Free at $0, Lite at $8 a month, Pro at $20, Pro+ at $60 and Ultra at $200, with usage charged by tokens against a dollar allowance and optional on-demand usage after that.' },
      { q: 'Can I export my TRAE project?', a: 'Local projects are ordinary code folders on your computer, so you can commit them to git and push them to GitHub. TRAE\'s docs also describe a GitHub connector that lets cloud tasks create pull requests in your repositories.' },
      { q: 'How does TRAE deploy apps?', a: 'TRAE\'s docs say it deploys web apps through Vercel. The first deploy asks you to install TRAE as a Vercel integration, and the docs warn that not selecting All Projects can cause permission problems with later deploys.' },
      { q: 'Does TRAE use my code to train models?', a: 'TRAE\'s privacy mode docs say chats, including related code snippets and outputs, may be used for analytics and model training unless privacy mode is on, and that codebase files are not used for training either way.' },
      { q: 'What does it cost to fix a TRAE app?', a: 'Thomas Osayi fixes one bug from $60, handles up to three fixes plus a small feature from $200, and takes an app whose core features already work to launch from $600.' },
    ],
    guide: `## What does TRAE actually build?
It builds real code projects, usually web apps, that you own as files, with optional Supabase for the backend and Vercel for hosting.
TRAE's docs describe a recent change: TraeWork and TraeCode were merged into one TRAE. Agent Mode is meant for taking an idea from concept to a working result, and can run several agents in parallel, locally or as cloud tasks. IDE Mode is a full AI editor for working inside one project. The same account works across desktop, web and mobile, so a task started on a laptop can be checked from a phone.
For a business owner, that means the output is not locked inside a hosted builder. A local project is a folder of code on your computer. Cloud tasks can work against a GitHub repository and return a pull request. That is good news for repairs: a developer can open the same code in any editor and fix it directly.
## How much does TRAE cost, and why does usage run out?
At the time of writing, TRAE's plans and billing docs list Free at $0, Lite at $8 a month, Pro at $20, Pro+ at $60 and Ultra at $200, with yearly prices of $80, $200, $600 and $2,000 for the paid plans.
Billing is by token usage. The docs say each model request is metered separately, at token usage multiplied by that model's list price, and charged against a Dollar Usage allowance first. When the allowance runs out you can turn on On-Demand Usage and pay for what you consume. TRAE also says refunds are only available if you have not used the service within 24 hours of buying a plan.
That pricing model has a practical consequence. When an app gets bigger, each request carries more context, so a stubborn bug that takes twenty prompts to chase can eat a large share of the month's allowance. Past a certain point, a person reading the code is cheaper.
## Is my TRAE project in git?
Not necessarily, and that is the first thing to fix before any other change.
A project TRAE builds locally is just a folder. Unless you or the agent ran git init and pushed it somewhere, there is no history to roll back to and no copy if the laptop dies. TRAE's GitHub connector works for cloud tasks in the Agent window: you pick a repository and branch, the agent works, and a pull request with a name starting with remote-agent appears, which you can have the AI create or create yourself. Local work does not get that automatically.
So step one on any TRAE repair is the same: commit the current state, push it to a private GitHub repository, and add a .gitignore so .env files and node_modules never get committed.
> Before you send one more prompt, commit what works. A single commit labelled working before fixes gives you a way back if the next change breaks everything.
## Why is my TRAE Supabase data not secure?
Because generating tables and auth is not the same as locking them down, and row level security decides who can read each row.
TRAE's Supabase integration lets the agent create tables and a schema from your prompts, set up Supabase Auth with email and password or OAuth logins such as Google and GitHub, and use Storage and Realtime. Connecting a project takes an authorization step where you grant TRAE API access to a Supabase organization, and it only works with active Supabase projects.
What the integration cannot decide for you is which user should see which data. I check that row level security is enabled on every table that holds user or business data, write policies that tie rows to their owner, check storage buckets the same way, and then test as two different users and as a logged-out visitor. I also make sure the service role key is only used on the server, never in code that ships to the browser.
## Why does my TRAE app fail to deploy on Vercel?
Usually because of the integration scope, missing environment variables or a build that only worked in the preview.
TRAE's deployment docs walk through a Deploy button in the chat panel or the browser tool, then a first-time authorization where you install TRAE as a Vercel integration with read and write permissions. The docs warn that if All Projects is not selected, permission problems can occur when deploying new projects later. After that, Deploy Latest pushes the newest version and a shareable link appears.
Beyond permissions, the usual causes are the same as with other builders. Environment variables set locally were never added to the Vercel project. The build uses a package version that differs from the one installed locally. Auth redirect URLs in Supabase still point at a preview address instead of your domain. I fix each in the repository and the Vercel settings, connect your domain and test sign-up, login and payments on the live site.
## What should I do with unfinished TRAE cloud task pull requests?
Review each one, then merge, finish or close it, so the main branch only holds work you understand.
Cloud tasks are useful for parallel work, but they leave branches behind. Some are finished and only need a careful review. Some stopped partway because the allowance ran out or the plan changed. Some are stale. For each, I check that it does what the task asked and nothing more, that it builds and passes tests against the current main branch, that it did not add packages you do not want, and that no test keys or debug output slipped in. TRAE can also run an AI review of a pull request, which is a helpful first pass but not a replacement for running the code.
## Is TRAE safe to use with client or business code?
It can be, if you turn on privacy mode and keep secrets out of chats.
TRAE's privacy mode docs say chat interactions, including related code snippets and AI outputs, may be used for analytics, product improvement and model training unless privacy mode is on, and that privacy mode only works while you are logged in. The same page says codebase files are not used for training either way. For client work, turn privacy mode on, never paste API keys into a chat, and keep secrets in environment variables.
## The bottom line
TRAE gets an idea to working code quickly, and because the output is a normal project, it can be fixed and maintained like any other codebase. What it leaves for a person is the edge: putting the project in git, locking down Supabase, getting Vercel deploys and environment variables right, and cleaning up half-finished cloud task branches. One stubborn bug fits the Quick Fix, a few fixes plus a small feature fit Fix Plus Features, and an app that mostly works but is not ready for real users fits Finish and Launch. My Cursor and Windsurf pages cover two other AI editors with a similar shape.`,
  },
  {
    slug: 'cline',
    tool: 'Cline',
    h1: 'Fix and finish the project your Cline agent started',
    metaTitle: 'Cline Is Joining Replit: Fix, Recover and Launch Your Cline Project | Thomas Osayi',
    description: 'Cline is joining Replit and its credits end January 15, 2027. Your code stays yours: I fix what the agent wrote, switch you to your own API keys and get the app launched.',
    whatItBuilds: 'Cline (cline.bot) is an open-source AI coding agent that runs as an extension in VS Code, Cursor, Windsurf and JetBrains editors, and also as a CLI and, since September 2026, a desktop app. It reads your project, edits files, runs terminal commands and uses a browser, with a Plan mode for strategy and an Act mode for changes. It works on code in your own folders and repositories, using models you choose with your own API keys or Cline credits. On December 16, 2026 Cline announced it is joining Replit: new sign-ups and credit purchases closed that day, and Cline credits and ClinePass stop working on January 15, 2027, while the open-source extension keeps working with your own keys.',
    problems: [
      { title: 'YOLO mode or auto-approve did damage', text: 'Files deleted, configs overwritten, packages installed or changes pushed without review. I work out what changed from git and Cline checkpoints and put the project back in order.' },
      { title: 'Checkpoints, but no real git history', text: 'Cline keeps its own shadow repository for checkpoints, separate from your git. I set up a proper repository with meaningful commits so your history does not depend on one extension.' },
      { title: 'A task that stopped halfway', text: 'The context filled up, the budget ran out or the plan drifted. I read the task history and the code, then finish the feature by hand.' },
      { title: 'Works on your machine, fails everywhere else', text: 'Missing environment variables, local paths and untracked files. I make the build reproducible and deploy it to your hosting.' },
      { title: 'Rules files that contradict each other', text: 'Cline reads .clinerules, AGENTS.md and rule files from other editors. I merge them into one set of instructions that matches how the project actually works.' },
    ],
    process: ['Get access to the repository, or a copy of the project folder if it was never pushed', 'Commit the current state and compare it with the last known good version', 'Reproduce each issue and read the code Cline wrote around it', 'Fix security and data issues first, then the build and deploy, then the remaining bugs', 'Deploy, test the real user flows and hand over a rules file and notes for future Cline work'],
    faqs: [
      { q: 'Is Cline shutting down after joining Replit?', a: 'Not the extension. Cline\'s joining Replit page says the extension, CLI and desktop app keep running on your computer with any provider key, but Cline accounts, credits and ClinePass end on January 15, 2027 and account data is deleted on February 12, 2027.' },
      { q: 'What is Cline?', a: 'Cline is an open-source AI coding agent. It runs as an extension in VS Code, Cursor, Windsurf and JetBrains editors, and as a CLI, and it can edit multiple files, run commands and tests and use a browser.' },
      { q: 'How much does Cline cost?', a: 'At the time of writing, Cline\'s pricing page says the open-source extension is free with no seat fees, and you pay only for model usage, either with your own API keys or Cline credits. Cline stopped selling credits and new ClinePass subscriptions on December 16, 2026, and existing credits and ClinePass work only until January 15, 2027, so from then on you pay your model provider directly.' },
      { q: 'Does Cline store my code?', a: 'Cline runs on your machine and works on your own project files. Its FAQ says that with your own API keys, requests go straight from your environment to the model provider, and with Cline credits they pass through Cline\'s infrastructure, which it says does not use them to train models.' },
      { q: 'Are Cline checkpoints the same as git?', a: 'No. Cline\'s docs say checkpoints use a shadow git repository separate from your project\'s own history, and let you restore files, the task, or both.' },
      { q: 'What is Cline YOLO mode?', a: 'Cline\'s docs describe YOLO mode as approving every action automatically, including file changes, terminal commands, browser actions and MCP tools, and say it disables all safety checks.' },
      { q: 'What does it cost to fix a project Cline built?', a: 'Thomas Osayi fixes one bug from $60, handles up to three fixes plus a small feature from $200, and takes an app whose core features already work to launch from $600.' },
    ],
    guide: `## What does Cline joining Replit mean for my project?
Your code is not affected, but anything that depends on a Cline account, Cline credits or ClinePass has a deadline of January 15, 2027.
Cline's joining Replit page sets out the timeline. On December 16, 2026 new sign-ups closed, credit purchases and auto top-up stopped, and no new ClinePass subscriptions can start. Existing credits and current ClinePass subscriptions keep working until January 15, 2027, when sign-in and the account dashboard stop. Account data is deleted on February 12, 2027. The source code stays on GitHub under the Apache 2.0 license.
The extension, CLI and desktop app keep running on your machine. Tasks, history and settings are stored locally, and switching to your own key (OpenRouter, Vercel AI Gateway, Anthropic, OpenAI, Google Gemini, or a local model through Ollama or LM Studio) does not touch your task history, rules or MCP servers.
What I would do before January 15: export anything you need from the account dashboard, move the project to a provider key, and make sure every change Cline made is committed and pushed to your own repository. If a half-finished task depends on credits you are about to lose, that is the moment to finish it by hand.
## What does Cline build?
Cline does not build a hosted app for you; it writes and edits code in your own project, in whatever framework you ask for.
Cline describes itself as an open-source AI coding agent. It runs as an extension in VS Code and in editors built on it such as Cursor and Windsurf, in JetBrains editors, as a CLI in the terminal, and since September 2026 as Cline Desktop, an open-source app aimed at open-weight models that can run agents in parallel. In each case it reads your files, edits several at once, runs terminal commands and tests, and can open a browser to check its work.
Two modes shape how it works. Plan mode can read the codebase and discuss a strategy but cannot change files or run commands. Act mode carries the plan forward and makes the changes. You can even set a different model for each.
That makes repairs straightforward in one way: the code is already yours, in your folder or repository. The harder part is understanding what an agent changed across hundreds of steps.
## How much does Cline cost?
At the time of writing, the Cline extension itself is free and open source; what you pay for is model usage.
Cline's pricing page lists a free plan for individual developers with no subscription or seat fees, where you pay only for inference, and an Enterprise plan with custom pricing. You can bring your own API keys from providers such as OpenAI, Anthropic or Google, or buy credits through the Cline provider. Cline's docs also describe ClinePass at $9.99 a month, covering a list of open-weight models with higher rate limits, measured against a five-hour window, a weekly limit and a monthly limit.
That changed on December 16, 2026: credits and ClinePass can no longer be bought and end on January 15, 2027, so after that date the only option is paying a model provider directly with your own key.
Because costs track usage, long sessions on a large codebase get expensive in a way that is easy to miss. Every step sends context to the model, so a task that loops on the same error can cost more than the feature was worth.
## What happens if YOLO mode or auto-approve broke my project?
Stop the agent, commit or copy the current state, and recover from git and checkpoints before trying anything else.
Cline's auto-approve settings let it read, edit and run commands without asking, category by category. YOLO mode goes further. The docs say it approves file changes, terminal commands, browser actions, MCP tools and the switch from Plan to Act automatically, with no confirmation, and that it disables all safety checks. They list what can go wrong: deleting important files, changing system settings, overwriting config files, installing or removing packages, and committing and pushing changes.
When that happens, I compare the current files with the last good commit, check what the agent ran in the terminal, and use checkpoints where they help. Then I restore what was lost, undo unwanted package changes, and rotate any secret that may have been exposed in a pushed commit.
> For normal work, Cline's own docs suggest auto-approving only reading project files. Keep edits and commands on manual approval until the project has tests and a clean git history.
## Are Cline checkpoints enough as a backup?
No. They are a useful undo button inside Cline, but they are not your project's version history.
Cline's docs explain that checkpoints live in a shadow git repository separate from your project's actual git history. After each tool use, Cline commits a snapshot there, including files git does not track, and you can restore the files, the task conversation, or both. Checkpoints are on by default, and the docs note they can use a lot of storage and slow things down on very large repositories.
The catch is that checkpoints belong to the extension on one machine. They do not help a teammate, a hosting provider or a future developer. Real commits in your own repository, pushed to GitHub, do. Before fixing anything I make sure the project has that, with a .gitignore that keeps .env files and build output out.
## How do I finish a task Cline left halfway?
Read what it planned, see what it actually changed, then finish the work by hand or in small, reviewed steps.
Long tasks stall for predictable reasons: the context window fills with file contents and logs, the budget runs out, or the plan drifts as the agent chases side issues. The result is usually a branch where some files are updated, some are half updated and the tests no longer pass.
I start from the diff against the last good commit, group the changes by purpose, and keep only the ones that belong to the feature. Then I finish it with the code in front of me, run the tests, and commit in pieces small enough to review and roll back.
## Why does my Cline project work locally but not when deployed?
Because the agent worked on your machine, with your environment variables, your installed tools and files that were never committed.
Common causes are environment variables in a local .env file that were never added to the hosting provider, absolute paths that only exist on your computer, packages installed globally instead of in package.json, and generated files git ignores but the app needs. I make a fresh clone build cleanly, set the variables on the host, and deploy, so the project no longer depends on one laptop. A short README listing the setup and build commands helps the next developer, and the next agent session, start from the same place.
## How should I set up Cline rules for the next round of work?
Keep one clear set of project rules in the repository, so Cline and any other agent follow the same instructions.
Cline's docs say workspace rules go in .clinerules or .cline/rules at the project root, as markdown files, with optional path patterns so a rule only applies to matching files. Cline also detects .cursorrules and .windsurfrules and reads AGENTS.md, and every rule can be toggled from the Rules panel. That flexibility can leave several files saying different things. After a repair, I write one rules file that covers the stack, the commands to build and test, the folders not to touch and how to handle secrets.
## The bottom line
Cline is a capable agent because it works on your real code with the model you choose, and that is also why its mistakes land directly in your project. What needs a person is recovery after an auto-approved run goes wrong, real git history beyond checkpoints, finishing stalled tasks and a build that works away from your machine. One stubborn bug fits the Quick Fix, a few fixes plus a small feature fit Fix Plus Features, and an app whose core works but was never launched fits Finish and Launch. My Claude Code and Cursor pages cover two tools Cline is often used alongside.`,
  },
];
