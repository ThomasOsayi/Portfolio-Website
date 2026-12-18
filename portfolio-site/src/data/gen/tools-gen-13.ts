// AI-tool fix pages, generated batch 13 (Dec 18 2026).
import type { ToolFix } from '../landing';

export const toolFixesGen13: ToolFix[] = [
  {
    slug: 'opencode',
    tool: 'OpenCode',
    h1: 'Fix and launch the app your OpenCode agent built',
    metaTitle: 'OpenCode Developer: Fix Code Written by OpenCode, Deploy & Launch | Thomas Osayi',
    description: 'OpenCode wrote most of your app, then the build broke, a session went sideways or nothing deploys? I review what the agent changed, fix it in your repository and get it live.',
    whatItBuilds: 'OpenCode (opencode.ai) is an open source, MIT licensed coding agent from Anomaly. It runs as a terminal interface, a desktop app for macOS, Windows and Linux, and through an SDK, with mobile apps for steering sessions. It edits files and runs commands in your own project folder, using models from more than 200 providers, a subscription you already have, or its own OpenCode Go plan. The output is ordinary code on your machine, in whatever framework you asked for.',
    problems: [
      { title: 'The agent ran with broad permissions', text: 'OpenCode allows edits and shell commands by default unless you tighten the rules. I work out from git what changed, undo the damage and set permissions that ask before risky commands.' },
      { title: 'No real git history', text: 'Long sessions with no commits leave one giant diff. I put the project in a GitHub repository, split the work into reviewable commits and add a .gitignore for secrets.' },
      { title: 'It runs locally but will not deploy', text: 'Environment variables, build commands and package versions differ on the host. I fix the build, set the variables on Vercel or your host and deploy to your domain.' },
      { title: 'Model switching left mixed styles', text: 'Different models in different sessions wrote different patterns for the same job. I pick one, refactor the rest and add an AGENTS.md style file so future sessions stay consistent.' },
      { title: 'Shared sessions exposed details', text: 'A shared conversation is a public link. I check what was shared, rotate any key that appeared in it and turn sharing off in the project config.' },
    ],
    process: ['Get access to the GitHub repository or the project folder, plus the hosting and database accounts', 'Commit the current state and run the app locally', 'Reproduce each issue and list everything broken', 'Fix security first (secrets, database rules, auth), then payments, then deploys and everything else', 'Deploy to your domain, test real user flows and hand over notes on what changed'],
    faqs: [
      { q: 'What is OpenCode?', a: 'OpenCode is an open source coding agent from Anomaly, released under the MIT license. Its site says it is available as a terminal interface, a desktop app and through an SDK, with mobile apps for starting and steering sessions.' },
      { q: 'How much does OpenCode cost?', a: 'OpenCode itself is free and open source. At the time of writing, its docs list OpenCode Go at $10 a month, Go Plus at $40 and Go Teams at $20 per member, and you can also bring your own provider keys or an existing subscription.' },
      { q: 'Are OpenCode shared sessions public?', a: 'Yes. OpenCode\'s docs say /share syncs the conversation to its servers and creates a link anyone with the URL can view, until you run /unshare. Automatic sharing is off by default and can be disabled per project.' },
      { q: 'Does OpenCode ask before running commands?', a: 'Not by default for most actions. OpenCode\'s permissions docs describe allow, ask and deny rules, a base policy that allows actions, and ask rules for .env files, so you should add ask or deny rules for risky commands.' },
      { q: 'Can a developer work on code that OpenCode wrote?', a: 'Yes. OpenCode works on ordinary files in your project folder, so any developer can open the same code, review it and fix it in any editor.' },
      { q: 'What does it cost to fix an OpenCode project?', a: 'Thomas Osayi fixes one bug from $60, handles up to three fixes plus a small feature from $200, and takes an app whose core features already work to launch from $600.' },
    ],
    guide: `## What does OpenCode actually build?
It builds whatever you ask for as normal code in your own folder, because it is an agent working on your files, not a hosted app builder.
OpenCode's site describes it as an open source coding agent that runs on your machine, MIT licensed and built by Anomaly with more than 1,000 contributors. You can drive it from a terminal interface that works in any shell, editor or remote server, from a desktop app for macOS, Windows and Linux, from mobile apps that start and steer sessions, or from scripts through its SDK. It connects to more than 200 model providers through Models.dev, including local models, and you can use a ChatGPT or GitHub Copilot subscription you already pay for.
For a business owner, that means two things. The good news: nothing is locked inside a platform, and a developer can open the project in any editor. The harder news: OpenCode does not pick a stack, a database or a host for you. The agent decides, session by session, based on prompts and whichever model you chose, so the result is only as consistent as those choices.
## How much does OpenCode cost, and where does the spend go?
OpenCode is free, and the cost is the model usage behind it, which you pay to a provider or through OpenCode's own plans.
At the time of writing, OpenCode's docs list OpenCode Go at $10 a month for lower cost access to a set of open coding models, Go Plus at $40 a month with higher limits, and Go Teams at $20 per member per month. The Go docs say the five hour limit is 20 percent of the monthly allowance and the weekly limit is 50 percent, and that requests stop at the limit unless you turn on billing from your workspace balance. Some models are free, and the site says you can use free models without an account.
If you bring your own API keys instead, every long session is billed by the provider. That matters when a bug drags on: an agent rereading a growing codebase on every turn is expensive, and past a point a person reading the code is the cheaper path.
## What goes wrong in apps built with OpenCode?
The same things that go wrong with any agent working without guardrails: broad permissions, no commits, inconsistent patterns and code that only runs on one laptop.
- Permissions left wide open. OpenCode's permissions docs describe allow, ask and deny rules, and say every agent starts from a base policy that allows actions. The docs add ask rules for files ending in .env, but shell commands and edits run without prompting unless you write rules for them.
- No checkpoints you can trust. A long session can touch dozens of files. If nothing was committed along the way, there is no clean point to roll back to.
- Mixed patterns. Switching models between sessions can leave two ways of fetching data, two form libraries or two date formats in the same app.
- Works locally only. Environment variables, local database files and a dev server that was never configured for production are the usual causes when a deploy fails.
- Half-finished features. A session that ran out of usage or context left a feature partly wired, with buttons that call routes that do not exist.
## How do I get my OpenCode project into GitHub and deployed?
Commit what you have, push it to a private repository, then connect that repository to a host such as Vercel and set the environment variables there.
Because OpenCode works on a local folder, git is entirely up to you. The first step on any repair is the same: run git init if needed, add a .gitignore that excludes .env files, node_modules and build output, commit the current state with a message like before fixes, and push to a private GitHub repository. From there, Vercel or another host can build from the repository on every push.
Then I check the things that break first deploys: the build command and output folder match the framework, every variable in the local .env file exists in the host's settings, database connection strings point at a hosted database rather than a local file, and auth redirect URLs use your real domain. I add an AGENTS.md file describing the stack, conventions and commands, so future OpenCode sessions follow the same rules.
> Before you start the next session, commit. A single commit labelled working before fixes gives you, or a developer, a way back if the agent breaks something else.
## What security checks matter for an OpenCode app?
Secrets, database access rules, auth on every server route, and what you have shared publicly.
- Secrets in the repository. Search the history for API keys and connection strings. If one was ever committed, rotate it, because deleting the file does not remove it from history.
- Shared sessions. OpenCode's docs say /share syncs the conversation to its servers and makes it viewable by anyone with the link until you run /unshare. Automatic sharing is off by default, and a project can set share to disabled in its config. If a key ever appeared in a shared session, rotate it.
- Database rules. If the app uses Supabase or Firebase, row level security or security rules must tie each record to its owner. I test as two users and as a logged out visitor.
- Server routes. Every route that changes data should check who is signed in, not only the page that links to it.
- Agent permissions. Add ask or deny rules for commands like database resets, deploys and git push, so the agent cannot run them unattended.
## When should I hire help instead of prompting again?
When the same bug survives three or four sessions, when security or payments are involved, or when you are about to put real users on it.
Agents are good at writing new code and weaker at finding why existing code fails in a way they cannot see, such as a webhook that never reaches production or a policy that only fails for one role. If each new prompt fixes one thing and breaks another, the model is guessing. That is the point to have someone read the code, find the cause and fix it once. Payments and user data deserve a human review before launch whatever tool wrote them.
## What do my OpenCode fix packages include?
Three fixed starting prices, all working in your own repository, so you keep using OpenCode afterwards.
- Quick Fix, from $60 in about 2 days: one bug, such as a failing deploy, a broken login or a page that crashes.
- Fix Plus Features, from $200 in about 5 days: up to three fixes plus one small feature, such as an email notification or an admin filter.
- Finish and Launch, from $600 in about 10 days: for apps whose core features already work, covering security checks, deploy, domain, environment variables and a pass through real user flows.
## The bottom line
OpenCode is a flexible, open source agent that leaves you with ordinary code, which is exactly why it can be fixed and maintained like any other project. What it leaves to a person is the edge: git history, tight permissions, secrets, database rules and a deploy that works outside your laptop. One stubborn bug fits the Quick Fix, a few fixes plus a small feature fit Fix Plus Features, and an app that mostly works but is not ready for users fits Finish and Launch. My pages on fixing Gemini CLI and Codex projects cover two other terminal agents with a similar shape.`,
  },
  {
    slug: 'amp',
    tool: 'Amp',
    h1: 'Fix and launch the app your Amp agents built',
    metaTitle: 'Amp Developer: Fix Code Written by Amp Agents, Deploy & Launch | Thomas Osayi',
    description: 'Amp agents built most of your app in orbs, then pull requests piled up, the build broke or nothing deploys? I review what the agents wrote, fix it in your repository and get it live.',
    whatItBuilds: 'Amp (ampcode.com) is a coding agent from Amp Frontier Corporation, which spun out of Sourcegraph in December 2025. Its agents work in cloud sandboxes called orbs or on your own machine, from native apps for Mac, Windows, Linux, iPhone, iPad and Android, the web and the terminal. With GitHub connected, agents in orbs can push branches and open pull requests as you. The output is ordinary code in your own repository, in whatever stack the agents chose.',
    problems: [
      { title: 'A pile of agent pull requests', text: 'Several orbs worked in parallel and left branches that conflict, overlap or stopped halfway. I review each, merge what is sound and finish or close the rest.' },
      { title: 'It works in the orb but not in production', text: 'The orb had every service running, the host does not. I fix the build, environment variables and database setup so the app deploys to your domain.' },
      { title: 'Secrets handled loosely', text: 'Keys pasted into threads, committed to branches or exposed in a preview. I find them, rotate them and move them into proper environment settings.' },
      { title: 'Inconsistent code across threads', text: 'Different threads solved the same problem different ways. I consolidate the patterns and document them in an AGENTS.md file so future agents follow one approach.' },
      { title: 'Auth and data rules that were never tested', text: 'Pages check who is signed in but server routes do not, or every user can read every row. I lock both down and test as different users.' },
    ],
    process: ['Get access to the GitHub repository and the hosting and database accounts', 'List open agent branches and pull requests and run the main branch locally', 'Reproduce each issue and list everything broken', 'Fix security first (secrets, database rules, auth), then payments, then deploys and everything else', 'Deploy to your domain, test real user flows and hand over notes on what changed'],
    faqs: [
      { q: 'What is Amp?', a: 'Amp is a coding agent from Amp Frontier Corporation. Its site says agents can work in cloud sandboxes called orbs or on your machine, with native apps for desktop and mobile, the web and the terminal.' },
      { q: 'Is Amp still part of Sourcegraph?', a: 'No. Amp announced on December 2, 2025 that it was spinning out of Sourcegraph to become an independent company, Amp Frontier Corporation, and said it was profitable.' },
      { q: 'How much does Amp cost?', a: 'At the time of writing, Amp\'s pricing page lists a free Hobby plan with pay as you go usage, an Individual plan at $20 a month that includes $20 of credits, larger Megawatt 50 and Megawatt 100 plans, Teams billing per member and custom Enterprise pricing.' },
      { q: 'Can Amp push code to my GitHub repository?', a: 'Yes, once you connect GitHub and install the Amp GitHub App on the account or organization that owns the repository. Amp\'s docs say git push and gh in an orb run as you, using short-lived tokens rather than a stored one.' },
      { q: 'Does Amp still have a VS Code extension?', a: 'Amp\'s site lists the VS Code and Cursor extensions among removed features at the time of writing. It now offers native apps, the web and the terminal.' },
      { q: 'What does it cost to fix an Amp project?', a: 'Thomas Osayi fixes one bug from $60, handles up to three fixes plus a small feature from $200, and takes an app whose core features already work to launch from $600.' },
    ],
    guide: `## What does Amp actually build?
It builds ordinary code in your repository, written by agents that run either in Amp's cloud sandboxes, called orbs, or on your own machine.
Amp began inside Sourcegraph and announced on December 2, 2025 that it was becoming an independent company, Amp Frontier Corporation, saying it was already profitable. Its site now describes agents that work in orbs or locally, team Spaces, and native apps for Mac, Windows, Linux, iPhone, iPad and Android, plus the web and the terminal. The same site lists the VS Code and Cursor extensions among features it has removed, so older guides that tell you to open Amp in your editor may no longer apply.
Amp's manual describes an orb as a cloud sandbox where an agent has a whole machine to itself: it can install dependencies, run your app, open browsers and test its work. An orb pauses a few minutes after the agent finishes, and the manual says a sleeping orb costs nothing. For a business owner, the result is a repository with branches and pull requests, not an app locked in a builder, which makes it fixable by any developer.
## How much does Amp cost?
At the time of writing, Amp's pricing page lists a free Hobby plan, an Individual plan at $20 a month and larger Megawatt plans, with usage beyond the included amount billed at API cost.
The Hobby plan includes all product features, with Amp hosted orbs and model usage charged pay as you go at list price. Individual is $20 a month and includes $20 of Amp credits and 45,000 Amp hosted orb minutes a month. Megawatt 50 and Megawatt 100 cost $50 and $100 a month for heavier use. Teams adds no plan charge, with usage billed per member and pooled credits, and Enterprise is custom priced with SCIM, audit logs and spend controls. The page says Amp adds no markup for individuals and that purchased credits expire 12 months after purchase.
Usage based pricing has the usual consequence. Several agents in parallel are fast, but a stubborn bug that several threads chase at once burns credits quickly.
## What goes wrong in apps built with Amp?
Parallel agents create parallel problems: overlapping branches, mixed patterns and code that only runs inside the orb.
- Too many open pull requests. Several orbs working at once leave branches that touch the same files. Merging them in the wrong order breaks the main branch.
- Works in the orb, fails on the host. An orb has its services running and its dependencies installed. Production has neither until someone sets up the database, environment variables and build settings.
- Mixed patterns. Separate threads solve the same problem differently, leaving two auth helpers or two ways of calling the database.
- Untested access rules. Agents test that a feature works, not that the wrong user is blocked, so missing checks on server routes and open database rules are common.
- Half-finished features. A thread that stopped partway left a feature wired to routes or tables that do not exist yet.
## How do I get my Amp code into GitHub and deployed?
Connect GitHub so agents push to your repository, then deploy from the main branch to a host such as Vercel with its own environment variables.
Amp's GitHub docs say it signs in as you through a GitHub App connection, so you do not paste a token, and that git push and the preinstalled gh command in an orb run as you. Writing only works when the Amp app is installed on the account or organization that owns the repository and includes that repository, and branch protection applies as usual. GitHub Enterprise Server is not supported at the time of writing, while GitLab and other HTTPS hosts work without the GitHub connection. For local work, the manual describes amp sync, which mirrors the orb's changes to your local checkout.
Once the code is in GitHub, I turn on branch protection for main so nothing merges without review, then connect the repository to Vercel or your host, set every environment variable there, point the database connection at a hosted database and update auth redirect URLs to your real domain.
> Protect the main branch before you start more agent threads. Requiring a pull request for every change means no agent can push straight to the code your users run.
## What security checks matter for an Amp app?
Secrets, database rules, auth on server routes and anything exposed through previews.
- Credentials. Amp's docs say it does not place a long-lived GitHub token in the orb and uses short-lived tokens through a credential helper. Your own API keys are a different matter: if one was pasted into a thread or committed to a branch, rotate it.
- Previews. Amp can share a running service from an orb through Portals. Treat any preview with real data as public until you have checked who can open it.
- Database rules. If the app uses Supabase or Firebase, row level security or security rules must tie each record to its owner. I test as two users and as a logged out visitor.
- Server routes. Every route that changes data should check the signed in user itself.
- Dependencies. Parallel agents add packages freely. I remove the unused ones and check the rest.
## When should I hire help instead of starting another thread?
When the same bug survives several threads, when branches conflict faster than you can merge them, or before real users and payments go live.
Agents in orbs are good at building and testing a feature in isolation, and weaker at the integration work between them: choosing which of three similar branches to keep, or tracing a bug that only appears in production. When each thread fixes one thing and breaks another, a person reading the whole codebase is faster and cheaper.
## What do my Amp fix packages include?
Three fixed starting prices, all working in your own repository, so your agents can keep going afterwards.
- Quick Fix, from $60 in about 2 days: one bug, such as a failing deploy, a broken login or a crashing page.
- Fix Plus Features, from $200 in about 5 days: up to three fixes plus one small feature, or a cleanup of conflicting agent pull requests.
- Finish and Launch, from $600 in about 10 days: for apps whose core features already work, covering security checks, deploy, domain, environment variables and real user flow testing.
## The bottom line
Amp's agents can build a lot quickly, in parallel, and the result is ordinary code in your GitHub repository, which is what makes it fixable. What it leaves for a person is the integration work: reviewing and merging agent branches, moving from orb to production hosting, handling secrets and testing access rules. One stubborn bug fits the Quick Fix, a branch cleanup plus a few fixes fits Fix Plus Features, and an app that mostly works but is not ready for users fits Finish and Launch. My pages on fixing Jules and Codex apps cover other agents that work through pull requests.`,
  },
];
