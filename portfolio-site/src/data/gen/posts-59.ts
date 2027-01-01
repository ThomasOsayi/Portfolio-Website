// Generated articles, batch 59 (Jan 1 2027). Prices come only from the packages in seo.ts.
// Third-party prices, limits and platform facts verified on Jan 1 2027 against the pages listed in each post's sources.
import type { Post } from '../seo';

const d = '2027-01-01';

export const postsGen59: Post[] = [
  {
    slug: 'bolt-tokens-running-out',
    title: 'Bolt tokens running out? How Bolt.new uses tokens, what plans include and when to stop prompting',
    description: 'Bolt tokens running out faster than expected? How Bolt.new counts tokens, what the plans include at the time of writing, Bolt\'s own saving tips and when to move to code.',
    date: d,
    keywords: ['Bolt tokens running out', 'Bolt.new token usage', 'Bolt.new pricing tokens', 'Bolt token limit', 'reduce Bolt token usage'],
    service: 'fix-ai-built-app',
    shortAnswer: 'Bolt tokens run out fast because most of each message\'s cost comes from Bolt reading and syncing your project files, so the same short prompt costs more as the project grows. Shrink the project and the context (remove unused files, split large files, clear context, use Plan mode and Version history instead of repeated fix attempts), and once you are paying tokens to chase the same bug, export to GitHub and fix it in code.',
    takeaways: [
      'Bolt\'s support docs say most token usage comes from reading and syncing your project files, so larger projects use more tokens per message.',
      'At the time of writing, the Free plan allows up to 300K tokens a day and 1 million a month, and Pro starts at $25 a month for 10M tokens.',
      'On paid plans, unused monthly tokens stay valid for two months, and purchased reload tokens do not expire.',
      'Publishing, restoring from Version history and editing in Code view do not use tokens, while every Attempt fix click does.',
      'If three or four prompts have not fixed the same bug, exporting to GitHub and fixing it in code is usually cheaper than another reload.',
    ],
    faqs: [
      { q: 'Why does Bolt use so many tokens per message?', a: 'Bolt\'s token documentation says most usage comes from reading and syncing your project files, so every prompt carries the weight of the whole project, not just the words you typed.' },
      { q: 'How many tokens does the Bolt Free plan include?', a: 'At the time of writing, Bolt\'s support docs say the Free plan allows up to 300K tokens a day and up to 1 million tokens a month, with the daily limit resetting at 00:00 UTC and no rollover.' },
      { q: 'Do unused Bolt tokens roll over?', a: 'On paid plans, unused monthly tokens stay valid for two months from the start of the billing cycle they came in, and Bolt uses the oldest tokens first.' },
      { q: 'Can I keep working in Bolt when my tokens run out?', a: 'Yes, Bolt says you can still edit existing code by hand in Code view, which uses no tokens, and you can export the project to GitHub and work on it anywhere.' },
      { q: 'Can Thomas Osayi fix a Bolt bug that keeps eating tokens?', a: 'Yes, the Quick Fix package from $60 (2 days) covers one bug in an exported Bolt project, and Fix Plus Features from $200 covers up to three fixes plus one small feature.' },
    ],
    sources: [
      { title: 'Tokens', publisher: 'Bolt', url: 'https://support.bolt.new/account-and-subscription/tokens' },
      { title: 'Maximizing token efficiency', publisher: 'Bolt', url: 'https://support.bolt.new/best-practices/maximizing-token-efficiency' },
      { title: 'Manage context', publisher: 'Bolt', url: 'https://support.bolt.new/best-practices/manage-context' },
      { title: 'Billing', publisher: 'Bolt', url: 'https://support.bolt.new/account-and-subscription/billing' },
    ],
    body: `Bolt tokens running out is one of the most common complaints I hear from people building with Bolt.new, and it usually arrives at the worst moment: the app is almost working, one bug is left, and the balance hits zero halfway through a fix. The frustrating part is that the prompts did not get longer. The project did.

This post explains how Bolt actually spends tokens, what the plans include at the time of writing, the advice Bolt itself gives for spending fewer, and the point where I would stop prompting and fix the code directly. If you build in Lovable instead, "Lovable credits running out? Why bugs burn them and what to do next" covers the same problem with Lovable's credit system, which works differently.

## Why do Bolt tokens run out so fast?

Because most of each message's cost is Bolt reading your project, not reading your prompt, so the same sentence costs more every time the codebase grows.

Bolt's own token page says most usage comes from reading and syncing your project files, and that larger projects use more tokens per message. Its efficiency guide puts it more simply: Bolt processes fewer tokens when it has less context to process. Tokens are spent when Bolt reads your prompt and files, thinks, writes a response and builds.

That explains the pattern people notice. In week one, a prompt like "make the header sticky" feels free. In week four, with forty components, a Supabase client, three integrations and a pile of notes files, the same prompt drains noticeably more, because Bolt has to take in far more of the project to answer it safely.

- Project files are the biggest driver. More files and longer files mean more to read.
- Chat history adds up until Bolt drops or you clear older messages.
- Connectors and uploaded files add to the context whenever they are on.
- The agent you choose matters. Bolt's guide notes Max uses more tokens than Standard.

## How do Bolt tokens and context actually work?

Each conversation has a context window that holds your project files, recent chat messages and any uploads, and every message draws tokens for both what goes in and what Bolt writes back.

Bolt's context guide describes this working memory and says it limits the active history to recent messages, so older ones can drop out. That is why an instruction you gave twenty messages ago can be forgotten, and why restating it costs tokens again. Project Knowledge is different: Bolt says Knowledge is persistent and is not wiped when you clear context. The same page says Bolt automatically picks up an agents.md file as its entry point for agent instructions.

There is also a clear command. Typing /clear and choosing Clear context resets Bolt's understanding of the project. It can still read your files, but it forgets recent chat and recent code changes. I use this after finishing a feature, not in the middle of one, because a fresh context that has forgotten what you just changed can undo it.

> Put rules you repeat ("use the existing Supabase client in lib", "never change the auth flow") into Knowledge or an agents.md file once, instead of typing them into every prompt.

## What do Bolt plans include at the time of writing?

At the time of writing, Bolt's support pages describe a Free plan with 300K tokens a day and 1 million a month, and Pro plans that start at $25 a month for 10M tokens with larger tiers above it.

I could not load bolt.new/pricing directly when I checked, so these figures come from Bolt's own support pages, and you should confirm them on the pricing page before buying.

### Free

- Up to 300K tokens a day and up to 1 million a month.
- The daily limit resets at 00:00 UTC, the monthly one on the 1st.
- Daily tokens do not carry over, and daily use counts toward the monthly cap.

### Pro and higher tiers

- Bolt's billing page describes a $25 a month Pro plan with 10M tokens, a 26M tier, and a $100 a month plan with 55M tokens.
- Annual examples on that page include $216 a year for the 10M tier and $540 a year for the 26M tier.
- Tokens refill on your renewal date, not at midnight.
- Unused monthly tokens stay valid for two months from the start of the cycle they came in, and the oldest are used first.

### Reloads

Bolt says reloads are available only on the highest individual monthly Pro plan or on any annual Pro plan, and that reload tokens do not expire. A Teams plan also exists, with tokens tied to the member who earned them.

## How do I make Bolt use fewer tokens?

Give Bolt less to read and fewer chances to guess: smaller project, narrower prompts, Plan mode for thinking, and free buttons instead of prompts where a button exists.

This list follows Bolt's own efficiency and context guides, with the order reflecting what has saved the most in projects I have looked at.

- Remove unused files. Bolt suggests prompting it to do so, or running the knip tool from the terminal in Code view.
- Delete extra markdown files. Bolt says it reads them into context on every prompt, and AI-generated notes files pile up fast.
- Split large files. Bolt's guide calls files over about 700 lines a common reason the context window gets too full.
- Use Plan mode to discuss and troubleshoot. It uses fewer tokens because it does not write code.
- Pick Standard for ordinary tasks and Max only for hard ones.
- Name the file or function you want changed instead of describing the whole app.
- Turn connectors on only when the task needs them.
- Use buttons. Publish and Version history do not cost tokens; prompting does.
- Build one feature at a time and test it before moving on.

## Why does clicking Attempt fix burn so many tokens?

Each Attempt fix click is a full paid run against your whole project, and if the real cause is outside what Bolt can see, it will keep trying and keep charging.

Bolt's guide says plainly that every Attempt fix uses tokens, and that if it does not resolve the issue you should investigate manually or switch to Plan mode. The classic loop looks like this: the preview shows an error, you click the button, Bolt edits a file, a new error appears, you click again. Three or four rounds later the original bug is still there and two new ones have joined it.

The usual reason is that the error Bolt sees is a symptom. "Cannot read properties of undefined (reading 'map')" in the browser is often a Supabase query that returned nothing because of a row level security policy, a missing environment variable, or a table name that changed. Bolt rewrites the component, the data is still empty, and the loop continues. Bolt recommends adding error logging for exactly this reason: detailed logs let it find the root cause instead of patching the symptom. My longer take on breaking these cycles, for any tool, is "AI coding agent stuck in a loop".

> When a fix attempt makes things worse, restore the last good version from Version history (free) before you try anything else.

## A worked example: a booking app that ate a month of tokens

Here is an illustration, not a real client: a dog groomer builds a booking app in Bolt with a Supabase backend, an admin page and email confirmations.

Weeks one and two go well. By week three the project has a long chat, two abandoned versions of the calendar component still in the file tree, a 1,100 line admin page, and a folder of markdown notes Bolt wrote about earlier decisions. Then bookings stop saving. The owner clicks Attempt fix five times, each run reading the whole bloated project, and the monthly balance is nearly gone.

What would have helped, in order:

- Restore to the last version where bookings saved, using Version history, at no token cost.
- Switch to Plan mode and ask only: what does the insert into the bookings table return, and what error does Supabase give?
- Delete the abandoned calendar files and the notes folder, and split the admin page.
- Clear context, then give one narrow instruction naming the file and the exact error.

In a case like this, the error is very often a row level security policy blocking the insert, which is a one-line policy change, not a rewrite. "Bolt Supabase not connecting? Fix the wrong project, missing env vars, keys and RLS" walks through those checks.

## When should I stop spending tokens and fix the code instead?

When you have spent three or four prompts on the same bug without progress, or when every change breaks something unrelated, exporting to GitHub and fixing it in code is usually the cheaper path.

Tokens are good value when Bolt is adding new screens and features. They are poor value when Bolt is guessing at a bug it cannot see, because each guess is billed at full project size. Signs you have crossed that line:

- The same error returns after being "fixed" more than once.
- The bug lives in the database, auth or deployment, not the UI.
- You are about to buy a reload just to keep debugging.
- Bolt has started undoing earlier working features.

Bolt lets you edit code by hand in Code view without tokens, and you can export the project. "How to export a Bolt project to GitHub, run it locally and deploy it" covers the export and local setup. From there, a developer, or you with an editor and a coding agent running on your own machine, can read the real error in the browser console and the server logs and fix the cause directly.

## How much does it cost to have a developer fix it?

A single stuck bug in an exported Bolt project fits my Quick Fix package from $60 over 2 days, and most token loops I see are one root cause, not many.

If there are a few problems, Fix Plus Features from $200 over 5 days covers up to three fixes plus one small feature. If the core of the app already works and it needs to be cleaned up, secured and put on a real host and domain, Finish and Launch from $600 over 10 days is the right size. Compare that to buying reloads to keep prompting at a bug that does not move, and the math usually favors stopping early. You can keep building new features in Bolt afterward if you like the workflow; the code stays yours either way.

## The bottom line

Bolt tokens run out because every message pays to read your whole project, and projects grow faster than people expect. Keep the project lean, keep prompts narrow, use Plan mode and Version history, and stop clicking Attempt fix after a couple of tries. If the same bug survives three or four prompts, export to GitHub and fix the root cause in code. It is almost always cheaper than another reload.`,
  },
  {
    slug: 'ai-coding-agent-stuck-in-a-loop',
    title: 'AI coding agent stuck in a loop? Why fix loops happen in Lovable, Bolt, Replit, Cursor and Claude Code, and how to break one',
    description: 'AI coding agent stuck in a loop, fixing the same bug over and over? Why it happens in Lovable, Bolt, Replit, Cursor and Claude Code, and the steps that break it.',
    date: d,
    keywords: ['AI coding agent stuck in a loop', 'AI keeps fixing the same bug', 'Lovable stuck in error loop', 'Replit Agent loop', 'Claude Code rewind'],
    service: 'fix-ai-built-app',
    shortAnswer: 'An AI coding agent gets stuck in a loop when it is fixing a symptom it can see while the real cause sits somewhere it cannot, such as a server log, a database policy or an environment variable. Stop prompting, roll back to the last working checkpoint or git commit, read the actual error yourself, then start a fresh chat with one narrow instruction that names the file and the error.',
    takeaways: [
      'Most fix loops come from a missing root cause, lost context, conflicting edits or an error the agent never sees.',
      'Rolling back first is cheaper than fixing forward: Lovable has History, Bolt has Version history, Replit has checkpoints and Claude Code has /rewind.',
      'Rollbacks restore code, not data: Lovable says reverting does not roll back database data, and Replit rollbacks leave the database alone unless you choose otherwise.',
      'A fresh chat with one narrow instruction and the exact error text breaks more loops than a longer, angrier prompt.',
      'If the same bug survives two clean restarts, it is time for a human to read the logs.',
    ],
    faqs: [
      { q: 'Why does my AI agent keep fixing the same bug?', a: 'Usually because the error it sees is a symptom, and the cause lives in a place it cannot read, such as server logs, database rules or missing environment variables, so each fix changes the wrong file.' },
      { q: 'Does reverting in Lovable give my credits back?', a: 'No, Lovable\'s version history docs say messages you later revert still count, and reverting restores code and edge functions but not database data.' },
      { q: 'How do I undo changes in Claude Code?', a: 'Run /rewind, or press Esc twice with an empty prompt, to open the rewind menu, where you can restore code, conversation or both to an earlier prompt.' },
      { q: 'Does a Replit rollback restore my database?', a: 'Not by default; Replit\'s docs say rollbacks do not change your database unless you select Database under additional rollback options, and the production database is not restored by rollback.' },
      { q: 'Should I start a new chat when the agent loops?', a: 'Yes, after rolling back, a fresh chat clears the pile of failed attempts and contradictory instructions that often keep the loop going.' },
      { q: 'Can Thomas Osayi break a loop in my AI-built app?', a: 'Yes, the Quick Fix package from $60 (2 days) covers one stubborn bug, and Fix Plus Features from $200 (5 days) covers up to three fixes plus one small feature.' },
    ],
    sources: [
      { title: 'Revert and restore your project with version history', publisher: 'Lovable', url: 'https://docs.lovable.dev/features/projects/history' },
      { title: 'Maximizing token efficiency', publisher: 'Bolt', url: 'https://support.bolt.new/best-practices/maximizing-token-efficiency' },
      { title: 'Checkpoints and Rollbacks', publisher: 'Replit', url: 'https://docs.replit.com/core-concepts/agent/checkpoints-and-rollbacks' },
      { title: 'Checkpointing', publisher: 'Anthropic (Claude Code Docs)', url: 'https://code.claude.com/docs/en/checkpointing' },
    ],
    body: `You ask the agent to fix an error. It says it fixed it. The error comes back, slightly different. You paste it in again, it rewrites a file, and now a page that used to work is broken too. Twenty minutes and a chunk of credits later you are further from a working app than when you started. That is an AI coding agent stuck in a loop, and it happens in every tool: Lovable, Bolt, Replit Agent, Cursor (now called Grok Build) and Claude Code.

The good news is that loops have a small number of causes, and the way out is almost the same in every tool. This post covers why they happen, the exact steps I use to break one, the rollback feature in each tool, and when to stop and get a human.

## Why does an AI coding agent get stuck in a loop?

Because it is fixing what it can see while the real cause lives somewhere it cannot, and each attempt adds new changes on top of the last failed one.

In the apps people bring me, the loops fall into four groups.

- Missing root cause. The agent sees "Cannot read properties of undefined" in a component and adds a null check. The real problem is that the query returned nothing.
- Context loss. Long chats push early instructions out of the window. The agent forgets you said "do not touch auth" and touches auth.
- Conflicting edits. Fix three changes a file that fix one depended on, so fix four undoes fix three. The code ping-pongs.
- Hidden errors. The message that explains the bug is in the browser console, the network tab, the server or function logs, or the database, and nobody pasted it in.

Every one of these gets worse with more prompts, not better. That is the key insight: a loop is a signal to stop, not to push harder.

## Where is the real error hiding?

Usually in the browser console, the network tab, or the server and database logs, not in the friendly message the preview shows you.

Before you send another prompt, spend five minutes collecting the actual error. This is the single highest-value step, and most people skip it.

- Browser console: open developer tools and look for red lines. Copy the first one, not the last; later errors are often caused by the first.
- Network tab: find the failed request (red, or status 400, 401, 403 or 500) and read its response body. A message like "new row violates row-level security policy for table" tells you exactly where the problem is.
- Server or function logs: Supabase edge function logs, Replit console output, or your host's runtime logs. A 500 in the browser almost always has its real explanation here.
- Environment variables: a missing key often shows up as "Failed to fetch" or "Invalid API key", which agents love to "fix" by rewriting the fetch call.

If the error mentions a policy, a key or a permission, it is not a UI bug, and no amount of component rewriting will fix it. "Is your Lovable or Bolt app leaking data? Check Supabase row level security" covers the most common version of this.

## How do I break an AI fix loop right now?

Stop prompting, roll back to the last version that worked, read the real error yourself, then start a fresh chat with one narrow instruction.

Here is the sequence I follow, in the same order every time.

- Stop. Do not send "it is still broken" again. Each retry adds more changes to untangle.
- Roll back. Restore the last checkpoint, version or git commit where the feature worked. Fixing forward from a pile of failed attempts is much harder than fixing from a clean state.
- Reproduce. Trigger the bug once and collect the first console error, the failing request and the matching log line.
- Start fresh. Open a new chat or clear context so the failed attempts and contradictory instructions are gone.
- Give one narrow instruction. Name the file, paste the exact error, say what you expect, and say what not to change.
- Ask for a diagnosis before code. "Explain what causes this error and which file it comes from, do not change anything yet" catches wrong guesses before they cost you.

> A good loop-breaking prompt has four parts: the exact error text, the file it points to, what should happen instead, and one thing the agent must not touch.

## How do I roll back in each tool?

Every major tool now has a way back, but each one restores a different amount, and none of them reliably restores your data.

### Lovable

Open History from the top bar or from the chat menu, preview a version, and click Revert. Lovable's docs say reverting restores code and redeploys edge functions but does not roll back database data, and that messages you later revert still count against credits.

### Bolt

Use Version history to restore a previous version. Bolt's efficiency guide says restoring costs no tokens, while every Attempt fix click does. It also recommends Plan mode for troubleshooting without changing code.

### Replit Agent

Replit creates checkpoints automatically, including before attempting fixes for critical issues. A rollback returns project files and the Agent conversation to that point. Its docs say rollbacks do not change your database by default; you have to tick Database under additional rollback options, and the production database is not restored by rollback at all.

### Claude Code

Run /rewind (alias /undo), or press Esc twice with an empty prompt. You can restore code, conversation, or both to any earlier prompt, and it keeps snapshots for the 100 most recent checkpoints. The docs note that files changed only by shell commands are not tracked, and that checkpoints are not a replacement for git.

### Cursor (Grok Build) and anything else

Use git. Commit every time something works, and when a loop starts, reset to that commit. "How to undo broken AI changes with git (and Lovable or Bolt history)" walks through it.

## Why does a fresh chat help so much?

Because a long chat is full of failed attempts, half-reverted ideas and instructions that contradict each other, and the agent treats all of it as guidance.

After six rounds of "try this instead", the conversation contains six theories about the bug, most of them wrong. The agent weighs them all. Some tools also drop older messages as the chat grows, so your original constraints fall out while the recent failed guesses stay in. Bolt's context guide, for example, says it keeps recent messages in the active history, and offers a clear context command to reset it.

Starting fresh after a rollback gives the agent a clean state and a clean brief. It is one of the cheapest things you can do. In Claude Code, the rewind menu can also summarize a long debugging stretch to free space while keeping your first instructions. Whatever the tool, the new first message should carry everything that matters: stack, the exact error, the file and the constraint.

## How do rules files stop loops from starting?

A rules file puts your standing instructions, like the stack, the commands and the files not to touch, in front of the agent on every message, so they cannot scroll out of the chat.

Many loops start because the agent does not know something basic: that you use the Supabase client in one shared file, that the app runs on port 3000, that the payment webhook must not be rewritten. Writing those down once stops a whole class of wrong fixes.

- Claude Code reads CLAUDE.md, and can read AGENTS.md.
- Cursor, now Grok Build, reads project rules in .cursor/rules and AGENTS.md.
- Bolt picks up an agents.md file and has persistent project Knowledge.
- Lovable has project knowledge you can fill in from settings.

Keep it short and specific. I compare the formats in "AGENTS.md vs CLAUDE.md vs Cursor rules", including what to put in one.

## A worked example: the login loop

This is an illustration, not a real client: a founder's Lovable app lets users sign up, but logging in sends them straight back to the login page.

The founder asks Lovable to fix it. It changes the redirect. Still looping. It adds a session check. Still looping. It rewrites the auth context, and now sign-up breaks too. The preview shows no error, so every prompt says only "login still does not work".

Breaking it looks like this:

- Revert in History to the version where sign-up worked.
- Open the browser console and network tab, log in once, and find the failing request. Say the session call succeeds but a profile query returns 403 with a row level security message.
- New chat: "After login, the query to the profiles table returns a 403 row level security error. Explain which policy is missing. Do not change any auth or routing code."

The fix is a missing select policy on one table, not a routing bug. Four rounds of rewriting redirect code could never have fixed it, because the cause was in the database.

## When should I bring in a human developer?

When the same bug survives two clean restarts with a narrow prompt, or when the error lives in auth, payments, the database or deployment, it is time for someone who can read the logs directly.

Those areas are where agents guess worst and mistakes cost the most. Signs it is time:

- You have rolled back and restarted twice and the same error returns.
- Fixing one thing keeps breaking another feature.
- The error only happens after deploy, not in the preview.
- You are about to buy more credits just to keep debugging.

A single stubborn bug fits my Quick Fix package from $60 over 2 days. If a few things are broken, Fix Plus Features from $200 over 5 days covers up to three fixes plus one small feature, and Finish and Launch from $600 over 10 days is for apps whose core features already work but need to be finished and launched properly.

## The bottom line

An AI coding agent stuck in a loop is almost always fixing a symptom while the cause sits in a log, a policy or a missing variable it cannot see. Stop, roll back to the last working version, find the first real error yourself, and start a fresh chat with one narrow instruction. Put your standing rules in a rules file so the next loop never starts. If two clean restarts do not fix it, get a human to read the logs.`,
  },
  {
    slug: 'lovable-vs-bubble',
    title: 'Lovable vs Bubble: pricing, code ownership, lock-in and which one to build in',
    description: 'Lovable vs Bubble compared: code generation vs visual no-code, prices at the time of writing, code ownership and export, lock-in, scaling and an honest pick by reader.',
    date: d,
    keywords: ['Lovable vs Bubble', 'Bubble vs Lovable pricing', 'Bubble code export', 'Lovable code ownership', 'no-code vs AI app builder'],
    service: 'fix-ai-built-app',
    shortAnswer: 'Lovable generates a real React codebase you can sync to GitHub and take anywhere, while Bubble is a visual builder where your app runs only on Bubble\'s platform and cannot be exported as code. Pick Lovable if owning the code and having a developer take over later matters to you; pick Bubble if you want to build and maintain complex logic visually, without reading code, and are comfortable staying on Bubble.',
    takeaways: [
      'Lovable writes React code you can sync to GitHub, GitLab or Bitbucket on every plan, at the time of writing.',
      'Bubble\'s own manual says there is no way of exporting your application as code, so leaving means rebuilding the logic.',
      'At the time of writing, Lovable Pro starts at $25 a month, and Bubble\'s web Starter plan is $39 a month billed monthly or $32 billed annually.',
      'Bubble meters usage in workload units per month, while Lovable meters AI building in credits, so costs grow in different ways.',
      'Custom code costs more upfront but removes platform lock-in and usage metering entirely.',
    ],
    faqs: [
      { q: 'Can I export my Bubble app as code?', a: 'No, Bubble\'s application and data ownership page says there is no way of exporting your application as code, although you own your data and can export it as CSV.' },
      { q: 'Do I own the code Lovable generates?', a: 'Lovable syncs your project code to GitHub, GitLab or Bitbucket on every plan at the time of writing, so you hold a full copy of the codebase in your own repository.' },
      { q: 'Is Lovable cheaper than Bubble?', a: 'At the starting tiers, Lovable Pro is from $25 a month and Bubble web Starter is $39 a month billed monthly, at the time of writing, but Bubble also meters workload units and Lovable meters credits, so real costs depend on usage.' },
      { q: 'Which is better for a non-technical founder?', a: 'Bubble if you want to keep building and maintaining the app visually yourself for the long term, Lovable if you want to move fast now and hand a normal codebase to a developer later.' },
      { q: 'Can Thomas Osayi take over a Lovable app?', a: 'Yes, Finish and Launch from $600 (10 days) is for Lovable apps whose core features already work and need to be fixed, secured and launched.' },
    ],
    sources: [
      { title: 'Subscription plans', publisher: 'Lovable', url: 'https://docs.lovable.dev/introduction/subscription-plans' },
      { title: 'Pricing plans', publisher: 'Bubble', url: 'https://manual.bubble.io/account-and-marketplace/account-and-billing/pricing-plans' },
      { title: 'Compare plans', publisher: 'Bubble', url: 'https://bubble.io/pricing/compare' },
      { title: 'Application and data ownership', publisher: 'Bubble', url: 'https://manual.bubble.io/account-and-marketplace/application-and-data-ownership' },
    ],
    body: `Lovable vs Bubble looks like a comparison between two no-code tools, but they are built on opposite ideas. Lovable is an AI app builder that writes a real codebase for you. Bubble is a visual programming platform with its own runtime, where your app is a configuration that only Bubble can run. That one difference decides most of what follows: who owns what, how you leave, what scaling costs, and who can help you later.

I already wrote "Bubble vs custom code for your MVP: costs, limits and who owns what", which is about Bubble against hiring a developer. This post is the newer question founders ask me: should I prompt an app into existence with Lovable, or build it visually in Bubble? Prices below were checked at the time of writing against each vendor's own pages.

## What is the real difference between Lovable and Bubble?

Lovable generates React code from your prompts, while Bubble lets you build visually in an editor and runs the result on its own platform.

In Lovable you describe what you want and the AI writes files: components, pages, database calls, usually backed by Lovable Cloud or Supabase. You can open the code, sync it to a git repository and run it elsewhere. In Bubble you drag elements onto pages, define data types and write workflows in its visual editor. There is no code file to open, because your app is a set of instructions for Bubble's engine.

- Lovable: fast to start, output is standard code, editing depends on prompts or a developer.
- Bubble: slower to learn, very controllable once learned, output exists only inside Bubble.

Neither is better in the abstract. The question is whether you want to own a codebase or own a skill in one platform.

## Lovable vs Bubble: how do the options compare?

Here is each option on its own terms, with costs at the time of writing and the custom code route for comparison.

### Lovable

Best for: founders who want a working first version quickly and expect a developer to take over the code later.

Cost range: Lovable's plans page lists a Free plan with 5 daily credits capped at 30 a month, Pro from $25 a month with 100 credits, scaling up to 10,000 credits, and Business from $50 a month. Pro adds custom domains and code editing and download. Hosting and backend usage through Lovable Cloud are billed on top as you grow.

- Pros: very fast first version; standard React code; git sync to GitHub, GitLab or Bitbucket on every plan; easy developer handoff.
- Cons: every change costs credits, and bugs can burn many; non-technical owners cannot easily fix generated code; quality depends on prompting.

### Bubble

Best for: non-technical founders who want to build and keep maintaining complex logic themselves, visually, and accept staying on one platform.

Cost range: Bubble's pricing manual lists web plans at $39 a month for Starter ($32 billed annually), $134 for Growth ($119 annually) and $399 for Team ($349 annually). Mobile and web plus mobile plans cost more. The compare page shows 175K, 250K and 500K workload units a month on those plans, with overages charged per 1,000 units. The Free plan has no live app or custom domain.

- Pros: mature visual editor; you can change logic without reading code; hosting, database and auth in one place; native mobile plans.
- Cons: no code export; usage metered in workload units; learning curve; moving off Bubble means a rebuild.

### Custom code

Best for: products with real revenue plans, unusual requirements, or a need to avoid platform lock-in from day one.

Cost range: my MVP Starter is from $250 (7 days) for one working workflow, SaaS MVP from $1,200 (21 days) with auth, dashboard, database and payments, and Full SaaS Platform from $3,000 (45 days) for multi-role apps with admin tools and integrations. Hosting is usually a modest monthly bill on a platform like Vercel plus the database.

- Pros: you own everything; no per-prompt or per-workload metering; any host, any integration.
- Cons: higher upfront cost; you depend on a developer for changes unless you learn the code.

## Who owns the app, and can I export the code?

With Lovable you hold the code in your own repository; with Bubble you own your design and data but not the code, and there is no code export.

Bubble is direct about this. Its application and data ownership page says you own your app's design and the data your users create, and compares Bubble to Microsoft owning Word but not your documents. It also says there is no way of exporting your application as code. Your data exports as CSV, and the Bubble API can script access to it. The same page says that if Bubble were discontinued, its source code would be released under an open-source license so apps could run on a self-hosted server.

Lovable takes the opposite approach. At the time of writing, its plans page shows git sync on every plan, including Free, with code editing and download on paid plans. Once your repo is on GitHub, a developer can run it locally, move it to another host and keep working without Lovable. "How to move a Lovable app to Vercel and your own domain" shows what that involves.

> If your investors or a future acquirer will ask "do you own your code?", that question alone usually settles Lovable vs Bubble.

## How bad is lock-in with each one?

Bubble lock-in is structural, because leaving means rebuilding, while Lovable lock-in is mostly about convenience and the backend you chose.

With Bubble, the app only runs on Bubble. If prices rise, workload limits bite or you need something the platform does not support, your options are to pay, work around it with plugins and API calls, or rebuild elsewhere from scratch. Your data comes with you; your workflows do not.

With Lovable, the code is portable, but two things can still tie you in. If you use Lovable Cloud as the backend, moving means migrating the database and auth, which "Lovable Cloud vs Supabase: cost, control, and which backend to pick for your app" covers in detail. And if nobody on your team can read React, you are dependent on prompting, which is a soft lock-in of its own. Still, a portable codebase with a hard migration is a very different position from no codebase at all.

## Which one scales better as users grow?

Both can run real apps, but they scale differently: Bubble by buying more workload capacity on its platform, Lovable by the normal engineering of whatever stack the code runs on.

On Bubble, usage is measured in workload units, a blend of server work like searches, workflows and API calls. Higher plans include more units, and overages are billed per 1,000. That makes costs predictable for steady apps and less predictable for spiky ones, and heavy workflows can get expensive. Performance tuning happens within Bubble's rules.

A Lovable app, once exported, is a React front end plus a database like Supabase. It scales the way any web app does: caching, indexes, better queries, a host that grows with traffic. The risk is that AI-generated code is not always efficient, so you may need a developer to fix slow queries or heavy pages. "Why is my Lovable app slow? How to find and fix it" covers the usual culprits. The ceiling is higher, but reaching it takes engineering.

## A worked example: a tutoring marketplace

Here is an illustration, not a real client: a founder wants a tutoring marketplace with tutor profiles, booking, payments and an admin view.

On Bubble, a patient founder can build all of it visually over a few weeks, and can keep adjusting booking rules without help. Costs start at a Starter or Growth plan and rise with workload as bookings grow. If a buyer or investor later wants the code, there is none to hand over; the honest answer is a rebuild.

On Lovable, a first version with profiles and booking could appear in days. Payments and admin permissions are where it gets fragile, and the founder may burn credits on bugs around roles and database rules. But the code sits in GitHub, so a developer can take over, fix the permissions properly, add Stripe and deploy to the founder's own host.

With custom code, the founder would pay more upfront, probably in the SaaS MVP range, and own a clean codebase from day one with no metering.

## Which should I pick?

Pick based on who will maintain the app in a year and whether owning the code matters to your business.

- Non-technical founder who wants to keep building alone for the long term: Bubble, accepting the lock-in.
- Non-technical founder who wants to validate fast and hand off later: Lovable, with git sync turned on from the first day.
- Technical founder or a team with a developer: Lovable or an AI coding editor, since you can read and fix the output.
- Product with funding, compliance needs or unusual integrations: custom code, possibly starting from a Lovable prototype.
- Internal tool with a few users and stable logic: Bubble is often perfectly fine.

If you are also weighing other AI builders, "Lovable vs Base44: pricing, backend, code ownership and which one to build in" compares a closer rival.

## What mistakes do founders make choosing between them?

The biggest mistake is choosing on the starting price instead of on who will maintain the app and what leaving would cost.

A few patterns come up again and again when founders show me apps built on either platform:

- Comparing $25 to $39 and stopping there. The sticker price matters far less than credits burned on bugs in Lovable or workload overages in Bubble once real users arrive.
- Building in Lovable without turning on git sync. The code ownership advantage only exists if the code is actually in your repository.
- Building in Bubble while planning to "export it later". There is no export, so a later move is a rebuild, and that should be priced in from the start.
- Skipping database rules. Both platforms let you ship with data exposed if privacy rules or row level security are not set up properly.
- Treating the prototype as the final product. Whichever you pick, budget for a cleanup pass before launch.

## The bottom line

Lovable vs Bubble is really code you own versus a platform you rent. Lovable gets you to a working React app fast and lets you take the code anywhere, at the cost of credit-metered changes and code you may not be able to read. Bubble gives non-technical builders real control through a visual editor, at the cost of workload metering and no code export. Choose Bubble if you will maintain it yourself for good, Lovable if you want speed now and a developer later, and custom code if ownership and scale matter from day one.`,
  },
  {
    slug: 'agents-md-vs-claude-md-vs-cursor-rules',
    title: 'AGENTS.md vs CLAUDE.md vs Cursor rules: which instruction file each AI coding agent reads and how to keep one source of truth',
    description: 'AGENTS.md vs CLAUDE.md vs Cursor rules compared: which agents read each file, where they live, precedence, what to put in them and how to keep one source of truth.',
    date: d,
    keywords: ['AGENTS.md vs CLAUDE.md vs Cursor rules', 'AGENTS.md', 'CLAUDE.md', '.cursor/rules', 'AI coding agent instructions file'],
    service: 'fix-ai-built-app',
    shortAnswer: 'AGENTS.md is an open format read by many coding agents, CLAUDE.md is Claude Code\'s own instruction file, and Cursor rules (in .cursor/rules, now part of Grok Build) are scoped rule files with settings for when each applies. For most projects, write one AGENTS.md as the source of truth, have CLAUDE.md import it, and use .cursor/rules only for rules that should apply to specific files.',
    takeaways: [
      'AGENTS.md is an open, plain markdown format, and its site lists Codex, Cursor, Gemini CLI, GitHub Copilot\'s coding agent, Windsurf and many others as readers.',
      'By default, Claude Code reads AGENTS.md only when there is no CLAUDE.md in your working directory or above it.',
      'A CLAUDE.md that imports AGENTS.md with the @ path syntax lets Claude Code and other agents share one file.',
      'Cursor, now Grok Build, reads project rules from .cursor/rules as .mdc files with description, globs and alwaysApply settings, and also reads AGENTS.md.',
      'Keep every instruction file short: Anthropic suggests under 200 lines per CLAUDE.md and Grok Build suggests rules under 500 lines.',
    ],
    faqs: [
      { q: 'Does Claude Code read AGENTS.md?', a: 'Yes, in recent versions Claude Code reads AGENTS.md when there is no CLAUDE.md or CLAUDE.local.md in your working directory or above it, and a CLAUDE.md can import AGENTS.md so both load.' },
      { q: 'Where do Cursor rules go?', a: 'Project rules go in the .cursor/rules folder as .mdc files, and Cursor, now called Grok Build, also reads an AGENTS.md in the project root and in subdirectories.' },
      { q: 'Which file wins if instructions conflict?', a: 'AGENTS.md says the nearest file to the code being edited takes precedence and explicit chat prompts override everything, while Claude Code concatenates its files and may pick arbitrarily between contradictions.' },
      { q: 'What should I put in an AGENTS.md file?', a: 'The stack, the exact commands to install, run, test and build, code conventions, files and areas not to touch, and how to verify a change before calling it done.' },
      { q: 'Is .cursorrules still used?', a: 'The current Grok Build rules documentation describes project rules in .cursor/rules and AGENTS.md and does not mention the older single .cursorrules file, so new projects should use those instead.' },
    ],
    sources: [
      { title: 'AGENTS.md', publisher: 'AGENTS.md (Agentic AI Foundation)', url: 'https://agents.md/' },
      { title: 'How Claude remembers your project', publisher: 'Anthropic (Claude Code Docs)', url: 'https://code.claude.com/docs/en/memory' },
      { title: 'Rules', publisher: 'Grok Build (formerly Cursor) Docs', url: 'https://docs.grok.com/build/agents-window/rules' },
      { title: 'AGENTS.md and project rules', publisher: 'Grok Build Docs', url: 'https://docs.grok.com/build/features/project-rules' },
      { title: 'Manage context', publisher: 'Bolt', url: 'https://support.bolt.new/best-practices/manage-context' },
    ],
    body: `If you use more than one AI coding agent, you have probably noticed that each one wants its own instruction file. Claude Code looks for CLAUDE.md. Cursor, which is now called Grok Build, has rules in a .cursor/rules folder. Codex, Gemini CLI, Copilot's coding agent and a long list of others read AGENTS.md. Bolt picks up an agents.md too. Write all three by hand and they drift apart within a week, and then your agents follow different rules depending on which one you opened.

This post compares AGENTS.md vs CLAUDE.md vs Cursor rules: who reads each, where they live, which wins when they disagree, what belongs in them, and how I keep one source of truth. Everything here was checked against each project's documentation at the time of writing. All three are free, part of the tools themselves.

## What are AGENTS.md, CLAUDE.md and Cursor rules for?

They are plain text instruction files that an AI coding agent loads at the start of work, so it knows your stack, commands and rules without you repeating them in every prompt.

Without one, every new chat starts from zero. The agent guesses how to run your tests, invents a new way to call the database, or edits a file you never wanted touched. With one, those basics are in front of it on every task. In my experience, a short, accurate instruction file prevents more bad edits than any clever prompt. It is also one of the best defenses against the problem in "AI coding agent stuck in a loop", because your constraints cannot scroll out of the chat.

The three formats overlap heavily. The differences are who reads them, how they are scoped, and how they combine with other files.

## How do the three formats compare?

AGENTS.md is the shared format, CLAUDE.md is Claude Code's native format with the richest loading rules, and Cursor rules are the most fine-grained, with settings for when each rule applies.

### AGENTS.md

Best for: any project where more than one agent, or more than one person with different tools, will work on the code.

Cost range: free, part of the tools that support it.

The agents.md site describes it as a README for agents: plain markdown, no required fields, placed at the repository root, with extra files in subfolders for monorepos. It is now stewarded by the Agentic AI Foundation under the Linux Foundation. Readers listed on the site include Codex, Jules, Cursor, Gemini CLI, GitHub Copilot's coding agent, Windsurf, Aider, Zed, Warp, Devin, Junie, Amp and others.

- Pros: one file many tools read; simple; nearest file wins in nested folders.
- Cons: no per-file conditions; some tools need a setting or import to use it.

### CLAUDE.md

Best for: teams that use Claude Code heavily and want personal, project and organization layers.

Cost range: free, part of Claude Code.

- Pros: user, project, local and managed levels; imports; path-scoped rules in .claude/rules; /init drafts one for you.
- Cons: read only by Claude Code and a few others; by default it replaces AGENTS.md in Claude Code rather than adding to it.

### Cursor rules (.cursor/rules)

Best for: Cursor or Grok Build users who want rules that apply only to certain files or only when relevant.

Cost range: free, part of the editor; Team Rules need a Team or Enterprise plan.

- Pros: per-rule activation by file pattern, description or always-on; team-enforced rules.
- Cons: tool-specific .mdc format; more files to keep in sync.

## Which tools read which file?

AGENTS.md is read by the largest number of agents, CLAUDE.md mainly by Claude Code, and .cursor/rules mainly by Cursor, now Grok Build, though the lines are blurring.

Claude Code's memory docs say it reads AGENTS.md as project instructions when you have no CLAUDE.md or CLAUDE.local.md in your working directory or above it, and that reading AGENTS.md directly requires a recent version. If both exist, by default it reads only your CLAUDE.md files. You can change that in /config with the Project instructions setting, for example to load both.

Grok Build's Agents Window reads project rules from .cursor/rules, user rules from its settings, team rules from its dashboard, and AGENTS.md in the project root and in subfolders. Its command line tool goes further: its project rules page says it loads AGENTS.md, CLAUDE.md and CLAUDE.local.md in each directory, plus markdown files in .grok/rules, .claude/rules and .cursor/rules, with .mdc rules that set alwaysApply loaded in full.

Bolt's context guide says it automatically finds and uses an agents.md file as the entry point for agent instructions.

## Where does each file live, and which one wins?

Each format layers files from broad to specific, but they resolve conflicts differently: AGENTS.md picks the nearest file, Claude Code reads them all in order, and Cursor rules rank by source.

### AGENTS.md

Put one at the repository root, and optionally one per package. The site says agents read the nearest file in the directory tree, so the closest one takes precedence, and that explicit chat prompts override everything.

### CLAUDE.md

- Managed policy: a system-wide file set by IT for every user on the machine.
- User: a CLAUDE.md in the .claude folder in your home directory, for all your projects.
- Project: CLAUDE.md or .claude/CLAUDE.md at the project root, committed for the team.
- Local: CLAUDE.local.md, personal and git-ignored.

Anthropic's docs say the files are concatenated rather than overriding each other, ordered from the highest directory down, so closer instructions are read last. Subfolder files load when Claude works in that folder. If two instructions contradict, the docs warn Claude may pick one arbitrarily.

### Cursor rules

Grok Build's rules docs say project rules must use the .mdc extension in .cursor/rules, and each can set a description, globs and alwaysApply. Precedence runs Team, then Project, then User, with earlier sources winning conflicts. Nested AGENTS.md files combine with parent ones, and the more specific one wins.

> Whatever the format, never let two files give different answers to the same question. Conflicts are where agents start guessing.

## What should go in an instruction file?

Put in what an agent cannot reliably work out by reading the code: the exact commands, the conventions you chose, what must not be touched and how to check a change.

- Stack: framework and version, language, database, auth provider, host.
- Commands: install, dev server, test, lint, type check, build.
- Conventions: where shared helpers live, naming, which component library, how data is fetched.
- Do not touch: payment webhooks, auth flow, migrations, generated files, anything legal or billing.
- Verification: what to run before saying a task is done.
- Gotchas: environment variables that must exist, ports, a flaky test, a deprecated folder.

Leave out long explanations, whole style guides and anything the linter already enforces. Anthropic suggests keeping each CLAUDE.md under 200 lines, and Grok Build suggests keeping rules under 500 lines and pointing to files instead of pasting their contents. Shorter files are followed more reliably.

## What does a good instruction file look like?

Here is a worked example described in plain bullets, for an illustrative Next.js booking app for a salon, not a real client.

The file opens with a one-line overview: a booking site for a hair salon, built with Next.js, TypeScript, Prisma and Postgres, deployed on Vercel, with Stripe for deposits. Then it has short sections:

- Commands: install with npm install, run the dev server with npm run dev, run type checks with npx tsc, and run the test suite before finishing any task.
- Conventions: all database access goes through the single Prisma client in the lib folder; server actions live next to the page that uses them; use the existing Button and Input components instead of creating new ones.
- Do not touch: the Stripe webhook route, anything in the prisma migrations folder, and the auth configuration, unless the task explicitly says so.
- Environment: DATABASE_URL, STRIPE_SECRET_KEY and NEXTAUTH_SECRET must exist; never print their values.
- Done means: type check passes, tests pass, and the booking flow still works from service selection to confirmation.

That is roughly thirty lines. An agent reading it will not invent a second database client, will not rewrite the webhook, and knows how to prove its own work.

## How do I keep one source of truth across all three?

Make AGENTS.md the master file, have CLAUDE.md import it, and use .cursor/rules only for rules that genuinely apply to specific files.

- Write AGENTS.md at the repository root with everything shared.
- Create a CLAUDE.md whose first line is an import of AGENTS.md (the at sign followed by the file path, as Anthropic's docs describe), then add only Claude-specific notes below it. Claude Code expands the import, up to four levels deep.
- Let Cursor or Grok Build read AGENTS.md directly, and add .mdc rules in .cursor/rules only for scoped cases, like a rule with globs that applies to files in the API folder.
- Put personal preferences in CLAUDE.local.md or your user-level files, not the shared file.
- Review the files when the stack changes. Claude Code's /init can suggest improvements to an existing CLAUDE.md.

A symlink from CLAUDE.md to AGENTS.md also works, and the agents.md site shows symlinking for older file names, but an import is clearer and lets you add Claude-only notes.

## What mistakes make instruction files useless?

The most common mistake is a file that is too long, too vague or out of date, because the agent either ignores it or follows rules that are no longer true.

When I open an AI-built project, the instruction file is often worse than none. These are the problems I see most:

- Generated and never edited. A file an agent wrote about itself tends to describe the code in general terms and miss the rules that actually matter.
- Stale commands. If the file says npm test but the project moved to a different runner, every agent will run the wrong thing and report false failures.
- Wishes instead of rules. "Write clean code" changes nothing; "use the Prisma client in the lib folder" does.
- Three files that disagree. A CLAUDE.md, an AGENTS.md and a .cursor/rules folder written at different times will contradict each other.
- Secrets pasted in. Instruction files are committed to git, so never put keys or passwords in them; name the variable instead.

Read the file once a month, or whenever the stack changes, and delete anything that is no longer true.

## The bottom line

AGENTS.md vs CLAUDE.md vs Cursor rules is less a choice than a layering. Use AGENTS.md as the single shared file because the most agents read it, add a thin CLAUDE.md that imports it for Claude Code, and keep .cursor/rules for rules scoped to certain files. Keep each file short, specific and free of contradictions. If your AI-built app already has drifting rules and half-finished fixes, my Fix Plus Features package from $200 can clean up the code and leave a working instruction file behind.`,
  },
];
