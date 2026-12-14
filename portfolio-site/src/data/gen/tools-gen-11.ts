// AI-tool fix pages, generated batch 11 (Dec 14 2026).
import type { ToolFix } from '../landing';

export const toolFixesGen11: ToolFix[] = [
  {
    slug: 'bubble',
    tool: 'Bubble',
    h1: 'Fix your Bubble AI app, or plan your way off Bubble',
    metaTitle: 'Bubble Developer: Fix Your Bubble AI App, Privacy Rules & Launch | Thomas Osayi',
    description: 'Generated an app with the Bubble AI Agent that leaks data, breaks after deploy, burns workload units or that you have outgrown? I fix it in Bubble or rebuild it in code you own.',
    whatItBuilds: 'Bubble (bubble.io) is a visual no-code platform whose AI Agent generates a first version of a web or native mobile app from a prompt, then edits it inside the Bubble editor: pages, data types and fields with privacy rules, workflows, API connections, plugins and reusable components. Apps run on Bubble\'s hosting, with web and mobile sharing one backend, and Bubble says it does not support code export or self-hosting.',
    problems: [
      { title: 'Privacy rules that let anyone read the data', text: 'Generated rules can be too loose or missing on new data types. I check every private type and test it as different users and as a logged-out visitor.' },
      { title: 'Everything worked in development, nothing in live', text: 'Live has its own database that starts empty. I move the data you need, check the settings and option sets, and test the live app end to end.' },
      { title: 'Workload units running out', text: 'Searches on every page load, repeating workflows and heavy backend jobs burn capacity. I find what is consuming it and restructure the expensive parts.' },
      { title: 'API connections and payments that fail quietly', text: 'API Connector calls with the wrong keys, or payment flows that grant access before payment is confirmed. I fix the calls and test them live.' },
      { title: 'You have outgrown Bubble', text: 'Bubble does not export code. I plan a rebuild in Next.js and Postgres, export your data and move users over without losing records.' },
    ],
    process: ['Get collaborator access to the Bubble app and access to any connected Stripe, API or domain accounts', 'Run the issue checker, review privacy rules and read the workflows that matter most', 'Reproduce each issue on the live version, not only in development', 'Fix privacy and data access first, then payments and API calls, then workload and everything else', 'Hand over notes on what changed, then remove my access when you are ready'],
    faqs: [
      { q: 'What does the Bubble AI Agent build?', a: 'Bubble\'s manual says the Agent creates a first version of an app you can preview and refine in the editor, after showing a plan of features and user scenarios, and fills it with sample data. Bubble says the Agent also writes backend workflows, sets up API connections and creates data types with privacy rules.' },
      { q: 'Can I export my Bubble app\'s code?', a: 'No. Bubble\'s support center says it does not support on-premise self-hosting or code exports. You can export the app as JSON for importing into another Bubble app, and export data as CSV, JSON or NDJSON.' },
      { q: 'How much does Bubble cost?', a: 'At the time of writing, Bubble\'s pricing page lists Free at $0, Starter at $32 a month, Growth at $119 a month and Team at $349 a month, billed annually, with workload units and AI credits included in each plan.' },
      { q: 'Why is my Bubble live database empty?', a: 'Bubble\'s manual says the development and live environments each have their own independent database, and the live one starts empty unless you copy data into it with Copy and restore database.' },
      { q: 'Does the Bubble AI Agent use credits?', a: 'Yes. Bubble\'s pricing FAQ says many of its AI features use AI credits, including the AI Agent, page generation and image generation.' },
      { q: 'What does it cost to fix a Bubble app?', a: 'Thomas Osayi fixes one bug from $60, handles up to three fixes plus a small feature from $200, and takes an app whose core features already work to launch from $600.' },
    ],
    guide: `## What does the Bubble AI Agent build?
It builds a Bubble app, not a codebase: pages, data types, workflows and settings inside Bubble's visual editor, running on Bubble's hosting.
Bubble's manual describes the flow. You describe the app, the AI shows a plan made of features and scenarios (user stories such as as a home cook, I can save my own recipes), and then it creates a first version you can preview and refine in the editor, filled with placeholder sample data. Bubble's August 2026 announcement says the Agent can also set up API connections and the backend workflows that call them, resolve issues flagged by the issue checker, install plugins, build reusable components, and create data types and fields with privacy rules generated automatically. It now edits native mobile apps too, and web and mobile apps share one backend, with publishing to the App Store and Google Play from the editor if you have the developer accounts.
That changes what a repair means. There is no repository to clone. Fixes happen in the Bubble editor, as collaborator changes you can see in version history.
## How much does Bubble cost, and what gets metered?
At the time of writing, Bubble's pricing page lists Free at $0, Starter at $32 a month, Growth at $119 and Team at $349, billed annually, plus Enterprise on request.
Two meters matter. Workload units measure server work: Free includes 50,000 a month, Starter 175,000, Growth 250,000 and Team 500,000. AI credits pay for the AI Agent, page generation and image generation: 500 a month on Free, 1,000 on Starter, 2,000 on Growth and 4,000 on Team. A custom domain first appears on Starter. So an app that leans on the Agent for every change, or runs heavy searches on every page load, can hit both limits before it has real users.
## Are my Bubble privacy rules actually protecting my data?
Not necessarily: the Agent generates privacy rules, but a rule is only as good as the condition in it, and new data types added later need their own.
Bubble's security checklist says to add privacy rules to all private data types, and notes they are applied on the server. That is the right layer: hiding an element on the page does not protect the data behind it. The checklist also warns that a page's JavaScript can reveal page names, data type names, API Connector details and option sets, and that sensitive data should never sit in page elements, workflows or URL parameters.
I check every data type that holds personal or business data, read each rule, and then test the app three ways: as the owner of a record, as another logged-in user and as a visitor who is not logged in. Where workflows change data, I add Only when conditions so a user cannot edit records that are not theirs.
> Before launch, set the editor to private, turn on two-factor sign-in for every collaborator and remove anyone who no longer needs access. Bubble's own checklist lists all three.
## Why did my Bubble app break after I deployed to live?
Because development and live are separate environments with separate databases, and the live database starts empty.
Bubble's publishing guide says each environment has its own independent database and that the live one stays empty unless you add or copy data into it, using Copy and restore database for specific data types. That explains the classic launch day surprise: the option set values, admin user and test listings you built against in development do not exist in live, so pages show nothing and logins fail.
Bubble's pre-launch list also covers testing layouts on different screen sizes, sign-up and login flows, each user role, and resolving the issue checker. I go through those on the live version, copy only the data the app needs, and make sure API keys in the API Connector are set for live rather than left on test values.
## Why is my Bubble app burning workload units?
Usually because the app does far more server work than it needs: repeated searches, workflows that run on every page load, and backend jobs that loop over large lists.
Generated apps often fetch whole lists to show a count, run the same search in several elements on one page, or schedule recursive workflows that touch every record. Each of those costs workload units, and they add up quickly once real users arrive. I look at where the capacity goes, then narrow searches with constraints rather than filters, reuse results instead of searching again, and move bulk work to scheduled backend workflows that process in batches.
## Can I export my Bubble app and host it somewhere else?
No. Bubble's support center says it does not support on-premise self-hosting or code exports at this time.
What you can export is the app as JSON, which Bubble says is meant for importing into another Bubble app, and your data. The manual explains data export from the Data tab: choose the data type, set up a view, click Export and pick CSV, JSON or NDJSON. Bubble emails a download link when it finishes, and exports share the scheduler with API workflows, so they can wait in a queue.
So leaving Bubble means a rebuild, not a move. When that is the right call, I write down what the app does page by page, rebuild it in Next.js with Postgres, export each data type and import it into the new database, and plan how users sign in on the new system, usually with a password reset email at switchover.
## When should I fix my Bubble app, and when should I rebuild it?
Fix it when the app works and the problems are security, data or a few broken flows; consider a rebuild when you need code ownership, self-hosting or costs that grow more slowly than workload units do.
Plenty of businesses run well on Bubble. A rebuild costs more up front and is only worth it for a reason you can name. Signs it may be time:
- An investor, buyer or client requires code you own and can audit
- Workload costs climb faster than revenue
- You need hosting in a specific region or on your own infrastructure
- Features you need keep fighting the editor
If none of those apply, fixing what is broken is almost always cheaper. My post comparing Bubble with custom code for an MVP goes deeper on the trade-off.
## The bottom line
The Bubble AI Agent gets you a working app in Bubble's editor quickly, with privacy rules, workflows and even a native mobile version to start from. What it leaves for a person is checking that the privacy rules really protect your data, getting the live environment and its data right, keeping workload units under control and deciding honestly whether to stay. One stubborn bug fits the Quick Fix, a few fixes plus a small feature fit Fix Plus Features, and an app that mostly works but is not ready for real users fits Finish and Launch. If you are weighing other builders, my Lovable and Base44 pages cover two more.`,
  },
  {
    slug: 'jules',
    tool: 'Google Jules',
    h1: 'Google Jules is shutting down: move your project off and finish the work',
    metaTitle: 'Google Jules Shutdown: Export, Move Off & Finish Your Project | Thomas Osayi',
    description: 'Google is winding down Jules on December 31, 2026. I help you export your Jules data, land or close its open pull requests, replace scheduled tasks and move to a new workflow.',
    whatItBuilds: 'Jules (jules.google) was Google\'s asynchronous coding agent. It connected to your GitHub repositories, ran each task in a fresh cloud virtual machine that cloned the repo and installed dependencies, and returned its work as branches and pull requests. Google announced on October 29, 2026 that Jules winds down on December 31, 2026: new sessions ended November 11, and the service is read-only until then.',
    problems: [
      { title: 'Open pull requests nobody has reviewed', text: 'Jules branches that were never merged or closed. I review each one, finish or merge the useful work and close the rest.' },
      { title: 'Scheduled tasks that will simply stop', text: 'Recurring jobs set up in Jules, like dependency updates or test runs, end with the service. I rebuild the ones you need as GitHub Actions or tasks in your new tool.' },
      { title: 'Setup scripts and environment variables stored only in Jules', text: 'The commands that made your project build in Jules live in its settings. I move them into the repository and your secrets into a proper secret store.' },
      { title: 'A half-finished feature from the last session', text: 'Work stopped at the November 11 cutoff, partway through a plan. I read the session history and code patches, then finish the feature by hand.' },
      { title: 'No clear next tool', text: 'Google points to Antigravity, but you may prefer something else. I set up the workflow you choose and make sure it can build and test the project.' },
    ],
    process: ['Run the Jules export before December 31 and keep the export folder private', 'List every open Jules branch and pull request in your GitHub repositories', 'Move setup scripts into the repository and environment variables into a secret store', 'Review, finish, merge or close each open pull request, and rebuild needed scheduled tasks', 'Remove the Jules GitHub app access and hand over notes on the new workflow'],
    faqs: [
      { q: 'When does Google Jules shut down?', a: 'Google\'s Jules changelog, posted October 29, 2026, says Jules winds down on December 31, 2026. Sessions could be finished until November 11, 2026, and Jules is read-only until the end of the year.' },
      { q: 'What happens to my code when Jules shuts down?', a: 'Google says your code, branches and pull requests already live in GitHub, so they stay where they are. Only the configuration and history stored in Jules goes away.' },
      { q: 'How do I export my Jules data?', a: 'Google\'s changelog says to install Jules Tools with npm, sign in with jules login, and paste its export prompt into a CLI coding agent, which saves everything to a jules-export folder in your home directory.' },
      { q: 'What does the Jules export include?', a: 'Google says it covers account settings, environment variables, scheduled tasks, connected repositories, memories, setup scripts and every session with its prompt, plan, activity log and code patches.' },
      { q: 'What should I use instead of Jules?', a: 'Google points Jules users to Google Antigravity and its CLI. Claude Code, OpenAI Codex and GitHub Copilot are other coding agents that work from your GitHub repository.' },
      { q: 'What does it cost to finish work Jules left behind?', a: 'Thomas Osayi finishes one stuck change from $60, handles up to three fixes plus a small feature from $200, and takes an app whose core features already work to launch from $600.' },
    ],
    guide: `## What is happening to Google Jules?
Google is shutting Jules down: its changelog, posted October 29, 2026, says Jules winds down on December 31, 2026.
The timeline has two steps. Users could finish sessions until November 11, 2026. After that, Jules turned read-only until the end of the year, which means you can still look at your sessions and export what Jules knows about your work, but you cannot start new tasks. On January 1 the service is gone. Google's changelog points users toward Google Antigravity, its agent-first platform, and its CLI.
If you used Jules, the good news is that most of what matters is already safe. The work you need to do is about the pieces that lived only inside Jules, and about the changes it left half done.
## Is my code safe when Jules shuts down?
Yes. Google says your code, branches and pull requests already live in GitHub, so they stay where they are.
That is how Jules worked. The FAQ describes each task running in a fresh cloud virtual machine that cloned your repository, installed dependencies and made changes based on your prompt, with the results pushed back to GitHub. Nothing about your repository changes when Jules switches off.
What does disappear is everything stored on the Jules side: account settings, environment variables, scheduled tasks, the list of connected repositories, memories, setup scripts and the session history. Those are exactly what the export is for.
## How do I export my Jules data?
Run the export from Google's changelog before December 31, and keep the folder it creates private.
Google's steps are short. Install Jules Tools with npm install -g @google/jules, sign in with jules login, then, from your home directory, open a CLI coding agent such as Antigravity CLI and paste the export prompt published in the Jules changelog. The agent checks your setup, runs the export and reports what it saved. The data lands in a jules-export folder in your home directory.
Read the prompt before you run it, as you would any instruction you hand to an agent. And note Google's warning: the export includes a file called env-variables.json with your real environment variable values. Never commit that folder to a repository or upload it anywhere public.
> Move the export folder somewhere encrypted once it is done, and rotate any secret in env-variables.json that you no longer trust. A file of live keys sitting in a home directory is a risk of its own.
## What should I do with open Jules pull requests?
Review every one, then merge, finish or close it, so nothing half done lingers in your repositories.
Search your GitHub repositories for open pull requests and branches Jules created. Each one falls into one of three groups. Some are finished and only need a careful review and a merge. Some stopped partway, often because the November 11 cutoff landed in the middle of a session. Some are stale, built against code that has since changed.
For the partial ones, the export helps: every session includes its prompt, plan, activity log and code patches, so you can see what Jules intended and how far it got. I read that history, check the branch out, finish the change by hand, run the tests and open a clean pull request. Stale branches get closed with a note, so the next person does not wonder whether they matter.
Before merging anything Jules wrote, I review it the way I would review any AI-generated change:
- Does it do what the session plan said, and nothing extra?
- Do the tests pass on the current main branch, not only on the old base?
- Did it add packages, and are they ones you actually want?
- Are there hard-coded values, test credentials or debug output left behind?
Merging in small steps also makes it easy to roll back a single change if something slips through.
## How do I replace Jules scheduled tasks and setup scripts?
Move setup scripts into the repository, rebuild scheduled tasks as GitHub Actions or jobs in your new tool, and put secrets in a proper secret store.
Jules ran a setup script in each virtual machine so the project could build and test. Its FAQ notes that long-running commands such as dev servers were not supported there, so these scripts are usually plain install, build and test commands. That makes them easy to move into the repository: a setup section in the README, a script file, or the first steps of a GitHub Actions workflow. Once they live in the repository, any agent or developer can use them.
Scheduled tasks, such as weekly dependency updates or nightly test runs, need a new home. A scheduled GitHub Actions workflow covers most of them. Environment variables go into GitHub Actions secrets, your hosting provider's settings, or the secret store your new agent uses, never into the code.
## What should I use instead of Jules?
Google suggests Antigravity, but any coding agent that works from your GitHub repository can take over, so pick based on how you work.
If you liked handing off tasks and reviewing pull requests later, look for an agent that works the same asynchronous way. If you prefer to steer each step, a terminal or editor based agent fits better. I have pages on Google Antigravity, Claude Code, OpenAI Codex and GitHub Copilot that cover how each one works and what tends to break.
Whatever you choose, give it the same foundation Jules had: the setup commands in the repository, tests that run in CI and clear instructions about the project. An agent with a project that builds and tests reliably does much better work than one guessing at it.
## What should I clean up after moving off Jules?
Remove the Jules app's access to your repositories, rotate secrets you shared with it, and close out anything still referencing it.
The Jules FAQ explains that repository access is managed in GitHub under settings, applications, Google Labs Jules, then configure. Once the export is done and the pull requests are dealt with, remove that access. Rotate any API keys or tokens you stored as Jules environment variables, since they now also sit in an export file. Then update READMEs, contribution notes or issue templates that tell people to ask Jules, so the new workflow is the only one documented.
## The bottom line
Jules shutting down does not take your code with it, because everything it built already lives in GitHub. What needs a person is the edge: running the export before December 31, protecting the secrets it contains, finishing or closing the pull requests Jules left open, and moving setup scripts and scheduled tasks somewhere that will outlast any one tool. One stuck change fits the Quick Fix, a few fixes plus a small feature fit Fix Plus Features, and an app whose core works but was never launched fits Finish and Launch.`,
  },
];
