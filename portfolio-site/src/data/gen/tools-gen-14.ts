// AI-tool fix pages, generated batch 14 (Dec 24 2026).
import type { ToolFix } from '../landing';

export const toolFixesGen14: ToolFix[] = [
  {
    slug: 'warp',
    tool: 'Warp',
    h1: 'Fix and launch the app you built with Warp agents',
    metaTitle: 'Warp Developer: Fix Code Written by Warp Agents, Deploy & Launch | Thomas Osayi',
    description: 'Built most of your app with Warp agents in the terminal or in the cloud, then the build broke, agent pull requests piled up or nothing deploys? I review it, fix it in your repo and launch it.',
    whatItBuilds: 'Warp (warp.dev) started as a modern terminal and now describes itself as a software factory infrastructure platform. At the time of writing it offers Warp Terminal, a terminal for agentic coding that its site calls open source, the Warp Agent CLI, a coding agent that runs in any terminal, and Warp Factories, which run fleets of coding agents in the cloud or self-hosted and end in pull requests. Everything it writes is ordinary code in your own repository, in whatever stack you or the agent chose.',
    problems: [
      { title: 'Agent permissions set to always allow', text: 'Profiles that let the agent apply diffs and run commands without asking leave changes nobody reviewed. I work out from git what changed, undo the damage and set profiles that ask before risky commands.' },
      { title: 'Cloud agent pull requests piling up', text: 'Factory or cloud agent runs opened branches that overlap or stopped halfway. I review each pull request, merge what is sound and finish or close the rest.' },
      { title: 'It runs in the terminal, not in production', text: 'The local machine had every service and variable set. I fix the build, move environment variables to Vercel or your host and point the app at a hosted database.' },
      { title: 'No project rules', text: 'Without an AGENTS.md file each session guessed at the stack and conventions. I consolidate the patterns and write rules so future agent runs follow one approach.' },
      { title: 'Secrets in history', text: 'Keys pasted into a session or committed by an agent stay in git history. I find them, rotate them and move them into proper environment settings.' },
    ],
    process: ['Get access to the GitHub repository plus the hosting and database accounts', 'List open agent branches and pull requests and run the main branch locally', 'Reproduce each issue and list everything broken', 'Fix security first (secrets, database rules, auth), then payments, then deploys and everything else', 'Deploy to your domain, test real user flows and hand over notes on what changed'],
    faqs: [
      { q: 'What is Warp?', a: 'Warp started as a terminal and at the time of writing describes itself as a software factory infrastructure platform, with Warp Terminal, the Warp Agent CLI and Warp Factories for running coding agents in the cloud.' },
      { q: 'How much does Warp cost?', a: 'At the time of writing, Warp lists a Free plan, Build at $20 a month with $20 of agent usage included, Max at $200 a month, Business from $50 per user per month and custom Enterprise pricing.' },
      { q: 'Can Warp agents open pull requests?', a: 'Yes. Warp docs say a GitHub organization owner installs the Warp Factories GitHub App, and agents then push branches and open pull requests, attributed to the app rather than to the person who started the run.' },
      { q: 'Does Warp ask before running commands?', a: 'It depends on the agent profile. Warp docs describe Agent Decides, Always ask, Always allow and Never settings for applying diffs and running commands, plus a command denylist that by default includes rm, curl, wget and eval.' },
      { q: 'Does Warp support AGENTS.md?', a: 'Yes. Warp docs say project rules live in an AGENTS.md file, with WARP.md still supported for backwards compatibility and taking priority if both exist in the same folder.' },
      { q: 'What does it cost to fix a Warp project?', a: 'Thomas Osayi fixes one bug from $60, handles up to three fixes plus a small feature from $200, and takes an app whose core features already work to launch from $600.' },
    ],
    guide: `## What does Warp actually build?
It builds ordinary code in your own folder or repository, written by agents that run in your terminal or in Warp's cloud, not an app locked inside a builder.
Warp began as a terminal. At the time of writing, its site calls itself the software factory infrastructure platform and lists three products. Warp Terminal is described as a modern terminal for agentic coding, and the site calls it open source. The Warp Agent CLI is a coding agent that works in any terminal, on Mac, Linux and Windows. Warp Factories runs fleets of coding agents across the development cycle, on Warp's cloud or self-hosted, and the flow on its homepage ends in a merge ready pull request.
For a business owner, that is good news. There is no proprietary format: a developer can open the project in any editor, run it and fix it. The catch is the same as with any agent. Warp does not choose your database, your host or your auth for you, so the result is only as consistent as the prompts and rules behind each run.
## How much does Warp cost?
At the time of writing, Warp's pricing page lists Free, Build at $20 a month, Max at $200 a month, Business from $50 per user per month and custom Enterprise, with agent usage measured in dollars.
Free includes the core terminal, the Agent CLI, bring your own AI inference and limited cloud agents. Build includes $20 of agent usage a month at API rates, full model access and add-on usage with auto reload. Max includes $200 of agent usage a month. Business, for up to 25 seats, includes $20 of usage per seat, SAML SSO and admin data controls. Warp Factories is priced separately: the Start plan is $0 a month plus usage at $3.50 per agent hour, and Scale is $250 a month per team with $150 of shared usage and $3.00 per agent hour.
Usage based pricing means a stubborn bug costs money every time an agent rereads the codebase to chase it. Past a few failed runs, a person reading the code is usually the cheaper path.
## What goes wrong in apps built with Warp?
The usual agent problems: wide permissions, piles of agent branches, mixed patterns and code that only runs on the machine that wrote it.
- Permissions set too loose. Warp agent profiles let you set applying diffs and running commands to Always allow. That is fast, and it also means changes land without anyone reading them.
- Too many agent pull requests. Cloud and factory runs can open several branches at once that touch the same files. Merged in the wrong order, they break the main branch.
- Works locally, fails on the host. Environment variables, a local database and a dev server never set up for production are the common causes.
- Mixed patterns. Different runs with different models solve the same problem in different ways, leaving two auth helpers or two ways of calling the database.
- Half finished features. A run that stopped or hit its spend cap left buttons wired to routes or tables that do not exist yet.
## How should Warp agent permissions and rules be set?
Make risky actions ask first, keep the default denylist, and give every project an AGENTS.md file with the stack and conventions.
Warp docs describe profiles with settings for applying code diffs, reading files, creating plans and executing commands, each set to Agent Decides, Always ask, Always allow or Never. Commands on the allowlist run without confirmation, and commands on the denylist always ask. The docs list rm, curl, wget and eval in the default denylist and say it takes precedence over the allowlist and Agent Decides. I add database resets, deploy commands and git push to it before any more agent work happens.
For rules, Warp docs say project rules live in AGENTS.md, that WARP.md is still read for backwards compatibility and wins if both sit in the same folder, and that the rules in the current subdirectory take precedence over the root and over global rules. One clear AGENTS.md at the root, listing the framework, folder layout, database, test command and what not to touch, does more than long prompts.
> Commit before every agent run. A single commit called before agent run gives you, or a developer, a clean way back if the run breaks something.
## How do I get my Warp code into GitHub and deployed?
Put the project in a private GitHub repository, protect the main branch, then deploy from it to a host such as Vercel with its own environment variables.
Local terminal work leaves git up to you, so the first step is a .gitignore that excludes .env files, node_modules and build output, a commit of the current state and a push. For cloud agents, Warp docs say a GitHub organization owner installs the Warp Factories GitHub App on all or selected repositories, and that branches, commits and pull requests use that installation and are attributed to the app, not to the person who triggered the run. The same docs warn that anyone who can comment in a covered repository and has a connected account on the team can start an agent with all the access the team was granted, so limit the app to the repositories agents should touch.
Then I connect the repository to Vercel or your host, set every environment variable there, point the database at a hosted instance and update auth redirect URLs to your real domain.
## What security checks matter for a Warp app?
Secrets, database rules, auth on server routes and who can trigger agents.
- Secrets in history. Search the git history for keys. If one was ever committed, rotate it, since deleting the file does not remove it.
- Database rules. If the app uses Supabase or Firebase, row level security or security rules must tie each record to its owner. I test as two users and as a logged out visitor.
- Server routes. Every route that changes data should check the signed in user itself.
- Agent reach. Narrow the GitHub App to the repositories that need agents, and protect main so nothing merges without review.
## What do my Warp fix packages include?
Three fixed starting prices, all working in your own repository, so you can keep using Warp afterwards.
- Quick Fix, from $60 in about 2 days: one bug, such as a failing deploy, a broken login or a page that crashes.
- Fix Plus Features, from $200 in about 5 days: up to three fixes plus one small feature, or a cleanup of conflicting agent pull requests.
- Finish and Launch, from $600 in about 10 days: for apps whose core features already work, covering security checks, deploy, domain, environment variables and testing of real user flows.
## The bottom line
Warp can produce a lot of code quickly, in your terminal or through cloud agents, and the result is ordinary code in your repository, which is what makes it fixable. What it leaves to a person is the edge: permission profiles, project rules, branch review, secrets, database rules and a deploy that works outside your machine. One stubborn bug fits the Quick Fix, a few fixes or a pull request cleanup fit Fix Plus Features, and an app that mostly works but is not ready for users fits Finish and Launch. My pages on fixing Amp and OpenCode projects cover two other agents with a similar shape.`,
  },
  {
    slug: 'devin',
    tool: 'Devin',
    h1: 'Fix and launch the app Devin built for you',
    metaTitle: 'Devin Developer: Fix Code and Pull Requests Written by Devin, Deploy & Launch | Thomas Osayi',
    description: 'Devin opened the pull requests, then the build broke, reviews piled up or the app still will not deploy? I review what Devin wrote, fix it in your GitHub repository and get it live.',
    whatItBuilds: 'Devin (devin.ai) is an AI software engineer from Cognition. Its docs say it works in its own environment, prepares code changes and submits pull requests for review, and that it can read CI results, rerun workflows and respond to comments on its pull requests. At the time of writing it is available through Devin sessions on the web, the Devin CLI and Devin Desktop. The output is ordinary code in your own GitHub repository, in whatever stack the repository already uses or Devin chose.',
    problems: [
      { title: 'Pull requests merged without real review', text: 'Devin opened clean looking pull requests and they went in on a green check. I review what changed, find the logic that tests did not cover and fix it.' },
      { title: 'Several sessions on the same code', text: 'Parallel sessions left branches that conflict or stopped halfway. I decide what to keep, merge it in order and close the rest.' },
      { title: 'It passes CI but fails in production', text: 'Tests ran in Devin\'s environment, not against your real host and data. I fix the build, environment variables, database setup and auth redirects so the app works on your domain.' },
      { title: 'Repository access wider than needed', text: 'The GitHub App was granted every repository and main was not protected. I narrow access and add branch protection so nothing merges without review.' },
      { title: 'Auth and data rules nobody tested', text: 'Features work for the happy path, while server routes skip auth checks or every user can read every row. I lock both down and test as different users.' },
    ],
    process: ['Get access to the GitHub repository and the hosting and database accounts', 'List open Devin pull requests and sessions and run the main branch locally', 'Reproduce each issue and list everything broken', 'Fix security first (secrets, database rules, auth), then payments, then deploys and everything else', 'Deploy to your domain, test real user flows and hand over notes on what changed'],
    faqs: [
      { q: 'What is Devin?', a: 'Devin is an AI software engineer from Cognition. Its docs say it works in its own environment, prepares code changes and submits pull requests that humans review before merging.' },
      { q: 'How much does Devin cost?', a: 'At the time of writing, Devin docs list a Free plan, Pro at $20 a month, Max at $200 a month, and Teams with an $80 monthly minimum, $40 full seats and free flex seats, with Enterprise for more than 200 users.' },
      { q: 'How does Devin deliver code?', a: 'Through pull requests in your repository. Devin connects through a GitHub App with write access to contents and pull requests, uses your pull request template if you have one, and responds to comments on its pull requests.' },
      { q: 'Who is the author of Devin pull requests?', a: 'By default Devin docs say pull requests and commits come from the organization Devin identity, and users can link GitHub accounts so Devin acts as them, depending on an admin setting.' },
      { q: 'Should Devin be able to merge to main?', a: 'Devin docs recommend branch protection on main so required checks must pass, and say Devin is subject to the same branch protections as any human engineer. Requiring a human review on every pull request is the safer setup.' },
      { q: 'What does it cost to fix a Devin project?', a: 'Thomas Osayi fixes one bug from $60, handles up to three fixes plus a small feature from $200, and takes an app whose core features already work to launch from $600.' },
    ],
    guide: `## What does Devin actually build?
It builds code changes in your GitHub repository and delivers them as pull requests, so the result is ordinary code that any developer can read and fix.
Devin is Cognition's AI software engineer. Its docs describe it as working in its own environment, preparing code changes, running tests and submitting pull requests that humans review before choosing whether to merge. You can run several sessions in parallel, work with it from Slack, or start one from an existing pull request by commenting /devin followed by a prompt. At the time of writing, the billing docs also list the Devin CLI and Devin Desktop alongside web sessions, plus Devin Review and DeepWiki.
For a business owner, the important part is where the code ends up. Nothing is locked inside Devin. The work is a series of pull requests in your repository, which is the best possible shape for a repair: every change has a diff, a description and a history.
## How much does Devin cost?
At the time of writing, Devin's billing docs list Free, Pro at $20 a month, Max at $200 a month, Teams with an $80 monthly minimum and Enterprise for larger organizations.
Free includes limited Devin usage plus Devin Review and DeepWiki. Pro is $20 a month for one member, with a daily and weekly usage quota and pay as you go on demand credits past it. Max is $200 a month with a much larger weekly quota and no daily cap. Teams has an $80 monthly minimum, full seats at $40 a month each with a Pro equivalent quota and Devin Desktop access, and free flex seats that draw only from shared credits, up to 200 members. The docs say purchased credits never expire, and point to devin.ai/pricing for the authoritative current list.
Quotas and credits have the usual consequence. A bug that several sessions chase in turn burns through them, and each new session starts by reading the code again.
## What goes wrong in apps built with Devin?
Pull requests that look finished but were never really reviewed, parallel sessions that collide, and code that passes in Devin's environment but not in production.
- Rubber stamp reviews. A pull request with a tidy description and passing checks is easy to merge without reading. Logic errors that tests do not cover go straight to main.
- Colliding sessions. Several sessions working at once leave branches that touch the same files. Merged in the wrong order, they break the app.
- Environment gaps. Devin tests in its own environment. Production has different variables, data and services until someone sets them up.
- Untested access rules. Agents check that a feature works, not that the wrong user is blocked, so missing auth checks on server routes and open database rules are common.
- Half finished work. A session that ran out of quota or stalled left a branch with a feature partly wired.
## How should Devin be connected to GitHub?
Grant the GitHub App only the repositories it needs, protect main, and decide who Devin opens pull requests as.
Devin docs say an organization admin adds the connection under Settings, Connections, GitHub, and grants access to all repositories or selected ones. The app gets read and write access to contents and pull requests, and to actions, checks and commit statuses so it can see CI results and rerun workflows. By default, pull requests and commits come from the organization Devin identity, and an admin setting called Open PRs as controls whether they go out as Devin or as the linked user.
The docs recommend branch protection on main so required checks must pass before Devin can merge, and say Devin is subject to the same protections as any human engineer. I go one step further for small teams: require at least one human approval on every pull request, so a green check alone is never enough.
> Add a devin_pr_template.md file. Devin docs say it checks for that template first, and a template that asks for what changed, how it was tested and what could break makes every review faster.
## How do I get Devin's code deployed?
Deploy from the protected main branch to a host such as Vercel, with production environment variables and a hosted database set there, not in Devin's environment.
Once the repository is in order, I connect it to Vercel or your host so every merge to main builds automatically, with preview deployments for each pull request. Then I check what breaks first deploys: the build command matches the framework, every variable the app reads exists in the host settings, database connection strings point at the production database, and auth redirect URLs use your real domain. Preview deployments let you click through a Devin pull request on a real URL before it merges.
## What security checks matter for a Devin app?
Secrets, database rules, auth on every server route and the reach of the GitHub App.
- Secrets. Search the history for keys. Anything that was committed, or pasted into a session, gets rotated.
- Database rules. If the app uses Supabase or Firebase, row level security or security rules must tie each record to its owner. I test as two users and as a logged out visitor.
- Server routes. Every route that changes data should check the signed in user itself.
- Who can start sessions. Devin docs say anyone with write or admin access and a linked account can start a session with a /devin comment, so keep repository write access tight.
## What do my Devin fix packages include?
Three fixed starting prices, all working in your own repository, so Devin can keep opening pull requests afterwards.
- Quick Fix, from $60 in about 2 days: one bug, such as a failing deploy, a broken login or a page that crashes.
- Fix Plus Features, from $200 in about 5 days: up to three fixes plus one small feature, or a cleanup of conflicting Devin pull requests.
- Finish and Launch, from $600 in about 10 days: for apps whose core features already work, covering security checks, deploy, domain, environment variables and testing of real user flows.
## The bottom line
Devin delivers its work the right way, as pull requests in your own repository, and that is exactly what makes a Devin project fixable. What it leaves to a person is judgment: reading each pull request for logic the tests miss, merging parallel work in order, tightening GitHub access and making production match what Devin tested. One stubborn bug fits the Quick Fix, a pull request cleanup plus a few fixes fits Fix Plus Features, and an app that mostly works but is not ready for users fits Finish and Launch. My pages on fixing Jules and Codex apps cover other agents that deliver through pull requests.`,
  },
];
