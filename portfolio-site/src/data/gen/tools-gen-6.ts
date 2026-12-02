// AI-tool fix pages, generated batch 6 (Dec 2 2026).
import type { ToolFix } from '../landing';

export const toolFixesGen6: ToolFix[] = [
  {
    slug: 'same',
    tool: 'Same',
    h1: 'Fix your Same app and launch it on your own domain',
    metaTitle: 'Same.new Developer: Fix, Export & Launch Your Same App | Thomas Osayi',
    description: 'Built an app on Same (same.new) that loops, breaks on deploy or has no custom domain? I fix the Next.js code, secure the data and launch it properly.',
    whatItBuilds: 'Same (same.new, made by Same.dev) is a prompt-driven AI builder for web apps. Its docs say it uses Next.js by default, with React front ends, API routes for backend logic and TypeScript, connects GitHub, Supabase, Neon and Clerk from its Tools panel, and deploys to Netlify, where you claim the deployment to add a custom domain.',
    problems: [
      { title: 'The deployed app vanishes or has no real domain', text: 'Unclaimed Netlify deployments expire after 14 days of inactivity, and Same has no built-in custom domains. I claim or move the deployment and connect your domain properly.' },
      { title: 'Prompt is too long, or generation never ends', text: 'Long chats hit the model limit and stall. I read the code directly, fix the cause, and leave you with smaller, safer chats.' },
      { title: 'Supabase data open to every user', text: 'Tables created without row level security, or policies so strict nothing loads. I write policies that tie each row to its owner and test them as different users.' },
      { title: 'Secrets exposed in the browser', text: 'API keys placed in client components or NEXT_PUBLIC_ variables ship to every visitor. I move them into server routes and rotate anything that leaked.' },
      { title: 'Each fix breaks something else', text: 'The AI rewrites code it was not asked to touch. I take the project into GitHub, fix it in reviewable commits and test the real user flows.' },
    ],
    process: ['Get access to your Same project, its GitHub repository and any Supabase, Neon or Clerk accounts', 'Reproduce each issue and read the console, network and build errors behind it', 'Fix data security and secrets first, then payments and sign-in, then everything else', 'Deploy to a host you own and connect your domain', 'Hand over notes on what changed and how to keep prompting safely'],
    faqs: [
      { q: 'What framework does Same build with?', a: 'Same\'s docs say it uses Next.js by default, with React front ends, API routes for backend logic and TypeScript or JavaScript in one codebase.' },
      { q: 'Can I use a custom domain with Same?', a: 'Not inside Same at the time of writing. Its docs say to claim the deployment on Netlify and set the domain in your Netlify site settings, or push the code to GitHub and deploy it elsewhere.' },
      { q: 'Why did my Same deployment disappear?', a: 'Same\'s docs say unclaimed deployments expire after 14 days of inactivity, so claim the Netlify deployment or deploy from GitHub to a host you control.' },
      { q: 'How much does Same cost?', a: 'At the time of writing, Same lists a free plan with 500,000 tokens a month and paid plans from $10 a month for 2 million tokens up to $100 a month for 20 million, and unused tokens do not roll over.' },
      { q: 'Can I get my code out of Same?', a: 'Yes. You can push the project to GitHub through the Tools panel, and downloading the project is a paid feature.' },
      { q: 'What does it cost to fix a Same app?', a: 'Thomas Osayi fixes one bug from $60, handles up to three fixes plus a small feature from $200, and takes an app whose core features already work to launch from $600.' },
    ],
    guide: `## What does Same build, and where does the code live?
Same builds Next.js web apps from prompts, runs them in its own workspace, and deploys them to Netlify, so your code lives in Same until you push it to GitHub or download it.
Same's docs describe it as an AI platform for building, iterating on and managing websites and web apps from plain language. By default it uses Next.js, which gives you React pages and API routes in one TypeScript or JavaScript codebase. It is aimed at web apps, not native mobile apps, though it can build responsive sites and progressive web apps. From the Tools panel you can connect GitHub for version control, Supabase or Neon for a database, and Clerk for authentication.
That is a mainstream stack, which is good news when something breaks. A Next.js app with a Postgres database is something most developers can read, test and deploy anywhere. The first job in any fix is getting the code into a GitHub repository so changes are tracked and nothing depends on one long chat.
## Why does my Same deployment expire or have no custom domain?
Because Same deploys to Netlify on its own account until you claim the site, and unclaimed deployments expire after 14 days of inactivity.
The docs say Same often deploys automatically when a task looks complete, gives each deployment a preview URL, and keeps a main URL pointing at the latest version. Custom domains are not available inside Same. To use one, you open Deployed, choose Claim Deployment and follow Netlify's steps, then set the domain in Netlify. After that, builds use your Netlify account and its credits, so a build can also fail because those credits ran out.
For a real business I usually go one step further: push the code to GitHub and connect that repository to a host you own, whether Netlify, Vercel or another platform. Then deploys come from commits, environment variables live in the host's settings, and your app no longer depends on a builder account staying active.
> Claim or move a deployment before you print the URL on anything. A link that expires after two quiet weeks is a bad thing to put on a business card.
## Why does Same stall with "prompt is too long" or endless generation?
Long chats outgrow the model's context, so Same either refuses the prompt or keeps generating without finishing.
Same's common issues page quotes an error that reads "prompt is too long: 207371 tokens > 200000 maximum" and says the fix is to start a new chat. For endless generation it suggests a new chat, then removing attachments you do not need, and finally removing every attachment, including the chat reference. Its troubleshooting guide adds sensible habits: ask for a plan first, send one small task at a time, and revert to a known good version when the AI mangles code instead of piling fixes on top.
Those steps get you moving again, but if the same bug keeps coming back across fresh chats, the problem is in the code, not the conversation. That is where a developer reading the files directly is faster than more tokens.
## Is my data safe in a Same app?
Not automatically: the database and the keys need checking by someone who reads the code, because the preview looks the same whether data is protected or not.
Same's Supabase guide says it can create the project, design the schema, run migrations and add Supabase authentication. It does not promise the security rules are right. In Supabase, the public key that ships to the browser is meant to be public, and row level security policies are what stop one user from reading another user's rows. I check that every table has policies, then sign in as two test users and try to read each other's data.
Secrets are the second check. In Next.js, any variable prefixed with NEXT_PUBLIC_ is bundled into the browser code, so a Stripe secret key or OpenAI key must never use that prefix. Those keys belong in server-side API routes, and if one has already shipped, it gets rotated.
## How do I get my code out of Same?
Push it to GitHub from the Tools panel, or download it on a paid plan, and then treat it like any other Next.js project.
Same's GitHub integration lets you connect an account, ask Same to create a repository and push, and create branches for feature work. Its docs also say a project cannot be moved directly into WordPress, because the architecture is different. Once the code is in GitHub, a developer can clone it, run it locally, fix it in reviewable commits and deploy it to a host you control. You can keep using Same for new screens afterwards, as long as each change is pushed and reviewed rather than made directly on the live site.
Before anyone takes the project over, collect what lives outside the code: the Supabase or Neon project, the Clerk application, any Stripe account and the environment variables the app reads. A developer needs those values in a local .env.local file to run the app, and the same values in the host's settings to deploy it. Missing variables are the most common reason a Same project runs in the workspace but shows a blank page anywhere else.
## What does Same cost, and when is a developer cheaper?
At the time of writing, Same's pricing page lists a free plan with 500,000 tokens a month, Basic at $10 for 2 million, Pro at $25 for 5 million, Max at $50 for 10 million and Ultra at $100 for 20 million, with unused tokens expiring each cycle.
Its docs also say subscriptions are non-refundable. Tokens are cheap for building screens, and expensive when the same bug survives several fresh chats. When you have spent a few days and a plan upgrade on one problem, a fixed price for the fix usually costs less.
Signs it is time for a developer:
- Sign-in, payments or emails work in the preview but not on the deployed site
- A second test account can see the first account's data
- You are about to take real money or store personal information
- Every fix in one area breaks another
## The bottom line
Same is a fast way to get a Next.js app on screen, and its stack is easy for a developer to pick up. The work it leaves for a person is the part you cannot see in the preview: claiming or moving the deployment, securing the database and keys, and fixing bugs that outlast new chats. One stubborn bug fits the Quick Fix, a few fixes and a small feature fit Fix Plus Features, and an app whose core works but needs a proper launch fits Finish and Launch. If you also built with another tool, the fix your Lovable app page covers a similar Supabase setup.`,
  },
  {
    slug: 'dyad',
    tool: 'Dyad',
    h1: 'Fix and deploy your Dyad app',
    metaTitle: 'Dyad Developer: Fix, Secure & Deploy Your Dyad App | Thomas Osayi',
    description: 'Built an app with Dyad, the local open-source AI app builder, and stuck on Supabase, GitHub sync or Vercel? I fix the code, secure the data and ship it.',
    whatItBuilds: 'Dyad is a free, open-source desktop AI app builder for Mac and Windows that runs on your own computer with your own AI keys or local models through Ollama or LM Studio. Its default template is a client-side React and Vite app, with a Next.js template using Tailwind and shadcn, Supabase or Neon for data and auth, GitHub sync, and publishing through Vercel.',
    problems: [
      { title: 'Supabase policies nobody reviewed', text: 'Dyad generates default row level security policies and its docs say to review them. I check every table and test access as different users.' },
      { title: 'Secrets in a browser-only app', text: 'The default React and Vite template runs entirely in the browser, so private keys belong in Supabase Edge Functions. I move them there and rotate anything exposed.' },
      { title: 'GitHub sync rejected', text: 'A "Push rejected... not a simple fast-forward" error usually means the repo changed outside Dyad. I reconcile the history without losing work.' },
      { title: 'Works locally, broken on Vercel', text: 'Missing environment variables, auth redirect URLs still pointing at localhost, or a build that only passed on your machine. I fix the config and redeploy.' },
      { title: 'A local model that cannot finish the job', text: 'Smaller local models struggle with larger codebases. I fix the code directly so you are not stuck swapping models.' },
    ],
    process: ['Get access to the GitHub repository Dyad syncs to, plus any Supabase, Neon and Vercel projects', 'Run the app locally and reproduce each issue', 'Fix data security and secrets first, then sign-in and payments, then the remaining bugs', 'Deploy to Vercel or your chosen host with the right environment variables and domain', 'Hand over notes so you can keep building in Dyad safely'],
    faqs: [
      { q: 'Is Dyad free?', a: 'Yes. Dyad is free and open source and works with your own AI keys, and at the time of writing it also offers Dyad Pro at $20 a month with 200 AI credits and Dyad Max at $79 a month with 900 credits.' },
      { q: 'What stack does Dyad generate?', a: 'Dyad\'s default template is a client-side React and Vite app, and it also offers a Next.js template with Tailwind and shadcn and an experimental Portal template using Next.js, Neon and Payload CMS.' },
      { q: 'How do I deploy a Dyad app?', a: 'Dyad\'s docs recommend syncing the app to GitHub and importing that repository into Vercel, then syncing again whenever you want to publish changes.' },
      { q: 'Can Dyad use local AI models?', a: 'Yes. Dyad supports local models through Ollama or LM Studio, though they need a capable computer and smaller models can struggle with larger apps.' },
      { q: 'Does Dyad check my app for security problems?', a: 'Dyad has an experimental security review that lists findings by severity, and its docs say it may not catch every issue, so a manual review still matters before launch.' },
      { q: 'What does it cost to fix a Dyad app?', a: 'Thomas Osayi fixes one bug from $60, handles up to three fixes plus a small feature from $200, and takes an app whose core features already work to launch from $600.' },
    ],
    guide: `## What is Dyad, and what does it build?
Dyad is a free, open-source AI app builder that runs on your own computer, writes React or Next.js apps into a normal project folder, and uses whichever AI model you connect.
Its README describes it as a local alternative to builders like Lovable, v0 and Bolt, for Mac and Windows, with no sign-up and your own API keys. Code outside its src/pro folder is Apache 2.0, and the Pro code uses the Functional Source License. It is actively developed: its release notes run past version 1.25 at the time of writing.
Dyad's templates page lists three starting points. The default is a minimal React and Vite app that runs in the browser, so backend work needs Supabase server functions. There is a Next.js template with shadcn and Tailwind, which has a frontend and backend together, and an experimental Portal template that combines Next.js, Neon and Payload CMS. Data and sign-in usually come from Supabase or Neon, and publishing goes through GitHub and Vercel.
Because the code sits on your own disk, a Dyad project is one of the easier AI-built apps to hand to a developer. There is no export step, only a repository to share.
## Which AI model should I use in Dyad?
Use a strong cloud model for real app work, and save local models for experiments or privacy-sensitive drafts.
Dyad's AI models guide lists built-in providers including OpenAI, Anthropic, Google Gemini, OpenRouter, Vertex AI, Azure OpenAI, xAI and AWS Bedrock, plus any OpenAI-compatible endpoint, local models through Ollama or LM Studio, and connecting a ChatGPT account. It notes that Gemini's free tier and OpenRouter's free models may use your prompts to improve their products, and that local models need a capable computer.
In my experience reading AI-built code, the model matters most on larger apps. A small local model can write a landing page, but it loses track across many files and starts duplicating logic. If the app keeps getting worse with each request, switch to a stronger model or stop and have someone read the code.
Whichever model you use, keep requests small and specific, and use Dyad's versioning to roll back when a change goes wrong rather than asking the AI to undo its own work. Dyad also reads an AI_RULES.md file in the project root as part of the AI's instructions, a place to describe your stack and conventions, such as which libraries to use and what each one is for. A few lines there save a lot of repeated corrections.
## Is my Dyad app's data secure?
It depends on the policies and where your keys live, and Dyad's own docs say both need review.
Dyad's Supabase guide says it sets up email and password auth, a Postgres database protected by row level security, and Edge Functions for server code, and that it usually generates reasonable default policies that you should review and adjust. The public Supabase key in the browser is fine. What protects data is that every table has policies tying each row to its owner. I test that by signing in as two users and trying to read each other's data.
Keys are the other half. In the default React and Vite template there is no server, so anything in the frontend code ships to every visitor. A Stripe secret or OpenAI key must live in a Supabase Edge Function. Dyad also has an experimental security review panel that sorts findings by severity and can analyze your Supabase schema, but its docs say it may not catch everything and recommend other tools too.
> Run Dyad's security review, then test with a second account yourself. A scanner can flag a missing policy, but only a real login shows what a stranger can actually see.
## Why does GitHub sync fail?
Usually because the repository changed outside Dyad, or because the history has grown too large to push cleanly.
Dyad's GitHub guide covers both. A "Push rejected... not a simple fast-forward" error means someone edited the repo outside Dyad, which happens as soon as a developer commits a fix. It suggests resolving it once with a Git tool by pulling or force-pushing. For timeouts or HTTP 500 errors it suggests copying the app without history and pushing the copy.
When I work on a Dyad app, I agree a handoff with the owner first: I work on a branch, merge when done, and the owner pulls those changes before prompting again. Force-pushing from Dyad would wipe out the fix.
## Why does my Dyad app work locally but not on Vercel?
Almost always because of environment variables, auth redirect settings or a build step that only passed on your machine.
Dyad's publishing guide walks you through importing the GitHub repo into Vercel and mentions that apps using Supabase or OpenAI may need environment variables at that step, which you can add later. Missing ones are the most common cause of a blank page or failed sign-in after deploy. Supabase also needs your live URL in its allowed redirect URLs, or email confirmation links send people back to localhost. Dyad's Neon integration can inject variables into Vercel for you and add your domain to Neon's auth allowlist, but you still need to sync again after changing them.
If Dyad itself will not start your app, its Node.js help page notes that it needs Node.js installed and on your PATH, and that a restart is sometimes needed before Dyad detects a new install.
## What does Dyad cost, and when do I need a developer?
Dyad is free with your own keys, and at the time of writing Pro is $20 a month with 200 AI credits and Max is $79 a month with 900.
Those prices make it cheap to build with, and because your own keys are billed by the model provider, heavy prompting on a large app can still add up on that provider's invoice. The bigger cost shows up elsewhere: hours spent prompting around one bug, or a launch delayed because nobody is sure the data is safe. Bring in a developer when:
- A second account can see the first account's data
- Payments succeed in Stripe but nothing unlocks in the app
- Sign-in works locally but not on the live domain
- Each new prompt breaks something that used to work
## The bottom line
Dyad gives you real code on your own computer, which makes it one of the friendliest AI builders to fix. What it leaves for a person is reviewing database policies, keeping secrets server-side, keeping GitHub in sync once a developer is involved and getting environment variables right on Vercel. One stubborn bug fits the Quick Fix, a few fixes and a small feature fit Fix Plus Features, and an app whose core works but needs a proper launch fits Finish and Launch.`,
  },
];
