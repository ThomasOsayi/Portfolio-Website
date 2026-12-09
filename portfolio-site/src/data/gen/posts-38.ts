// Generated articles, batch 38 (Dec 9 2026). Prices come only from the packages in seo.ts.
// Third-party facts verified on Dec 9 2026 against the pages listed in each post's sources.
import type { Post } from '../seo';

const d = '2026-12-09';

export const postsGen38: Post[] = [
  {
    slug: 'lovable-github-sync-not-working',
    title: 'Lovable GitHub sync not working? Why commits go missing and how to fix it',
    description: 'Lovable GitHub sync not working? How two-way sync really works, why commits stop showing up, what lovable-sync and lovable-fallback mean, and the fixes that work.',
    date: d,
    keywords: ['Lovable GitHub sync not working', 'Lovable GitHub commits not showing', 'lovable-sync branch', 'lovable-fallback branch', 'Lovable GitHub two-way sync'],
    service: 'fix-ai-built-app',
    shortAnswer: "Lovable syncs one branch at a time (the default branch unless you switch it) and only pulls your GitHub commits when GitHub notifies it of a push. Most sync failures come from pushing to the wrong branch, a missed push notification, branch protection, a deleted branch or repository, or the Lovable GitHub app losing access, and each has a specific fix.",
    takeaways: [
      'Lovable edits and syncs exactly one branch per project, which is the repository default branch unless you pick another in the branch picker.',
      'If GitHub commits are not showing in Lovable, Lovable docs say reconnecting does not help: push a new commit (an empty one works) to the synced branch instead.',
      'A lovable-sync branch means Lovable could not push to your synced branch, usually because of branch protection or a conflict, and a lovable-fallback branch means the synced branch was deleted.',
      'Renaming a repository, account or organization keeps sync working, but deleting the repo or uninstalling the Lovable GitHub app breaks it.',
      'Reconnecting a project always creates a new repository, so try every other fix before you disconnect.',
    ],
    faqs: [
      { q: 'Why are my GitHub commits not showing up in Lovable?', a: 'Usually because you pushed to a branch Lovable is not syncing, or Lovable never received the push notification; push a new commit to the synced branch to trigger a sync.' },
      { q: 'Can Lovable sync with more than one branch at once?', a: 'No, Lovable edits and syncs one branch at a time, and you choose which one with the branch picker in the project GitHub settings.' },
      { q: 'Will renaming my GitHub repository break Lovable sync?', a: 'No, according to Lovable docs a rename of the repository, account or organization keeps sync running and Lovable updates the connection.' },
      { q: 'Can I connect a Lovable project to an existing GitHub repository?', a: 'Not through Git sync, which always creates a new repository; to start from an existing repo you import it as a ZIP instead.' },
      { q: 'Can Thomas Osayi untangle a broken Lovable and GitHub setup?', a: 'Yes, a single sync problem usually fits the Quick Fix package from $60 in 2 days, and Fix Plus Features from $200 covers sync cleanup plus a couple of related bugs.' },
    ],
    sources: [
      { title: 'GitHub integration', publisher: 'Lovable Documentation', url: 'https://docs.lovable.dev/integrations/github' },
      { title: 'Git sync overview', publisher: 'Lovable Documentation', url: 'https://docs.lovable.dev/integrations/git-sync-overview' },
    ],
    body: `Lovable's GitHub sync feels like magic until the day it stops. You push a fix from your laptop and Lovable keeps showing the old code. Or Lovable makes a change and it lands on a branch called lovable-sync that you never created. Or a branch called lovable-fallback appears out of nowhere and your main branch stops updating.
I see this a lot when people start mixing Lovable with real development: a freelancer working in Cursor, a GitHub Action, or a move to Vercel. The good news is that sync failures have a short list of causes, and Lovable's own documentation explains most of them. This post walks through how the sync actually works, what each symptom means and how I fix it without losing work.
## How does Lovable's GitHub sync actually work?
Lovable sync is two-way, but it only covers one branch and depends on GitHub telling Lovable that something changed.
There are two layers. First, a workspace connection, where an owner or admin installs and authorizes the Lovable GitHub app on a GitHub account or organization. Second, a project link, which ties one Lovable project to one repository. Each project can only link to one repository on one provider.
Once linked, edits you make in Lovable are committed to GitHub (by default as lovable-dev[bot]), and commits pushed to the active branch on GitHub sync back into Lovable. That second direction is the fragile one. Lovable's docs explain that it pulls your changes when it receives a push notification from GitHub, and if that notification never arrives, your commits may not appear until another push happens.
A few rules surprise people:
- Lovable edits and syncs one branch at a time. By default that is the repository default branch, usually main.
- Git sync always creates a new repository. It cannot attach a project to a repo you already have.
- Repositories are private by default.
- Disconnecting and reconnecting creates another new repository, not a link to the old one.
Keep those four in mind and most of the strange behavior below starts to make sense.
## Why are my GitHub commits not showing up in Lovable?
The most common reason is that the commit went to a branch Lovable is not watching, and the second most common is a missed push notification.
Start with the branch. Open the project GitHub settings in Lovable and look at the branch picker. If it says main and you pushed to a feature branch, Lovable will never see that commit until it is merged into main. This catches people who use pull requests: the code is on GitHub, but it is not on the synced branch yet.
If the branch is right, you may be hitting the missed notification case. Lovable's troubleshooting section is direct about this: reconnecting does not fix commits that are not appearing. Instead, push any new commit to the synced branch to trigger a sync. An empty commit works:
- git commit --allow-empty -m "Trigger Lovable sync"
- git push origin main
If the Lovable panel shows a message like "GitHub is N commits ahead", the same fix applies.
> Before you push from outside Lovable, make sure Lovable's own latest edits are already on GitHub. Lovable warns that a diverged push replaces Lovable's version of the branch, so pull first, then push.
## What does the lovable-sync branch mean?
A lovable-sync branch means Lovable tried to push to your synced branch and GitHub refused, so Lovable put its changes somewhere safe instead.
According to Lovable's docs, the usual causes are branch protection rules or conflicts. Branch protection is common once a developer joins a project: someone turns on "Require a pull request before merging" for main, which is good practice, but it also blocks the Lovable app from pushing directly.
The fix depends on what you want:
- If you want Lovable to keep pushing straight to main, adjust the protection rule so the Lovable app is allowed to push, or relax the rule for that repository.
- If you want reviews, keep the rule and treat lovable-sync like any other branch: open a pull request from it, review the changes and merge.
- If it was a conflict, merge lovable-sync into your branch locally, resolve the conflicts, push, and let Lovable pick up the result.
The thing not to do is ignore it. While Lovable's edits sit on lovable-sync, your synced branch and the Lovable editor have drifted apart, and the next push from either side makes the mess bigger. Lovable notes that with diverged branches, the next GitHub sync replaces Lovable's version of the branch, which is exactly how people lose an afternoon of prompting.
## Why did a lovable-fallback branch appear?
A lovable-fallback branch appears when the branch Lovable was syncing gets deleted on GitHub, so Lovable switches to a fallback to keep working.
This often happens after a pull request is merged with "delete branch" checked, or when someone cleans up old branches. If Lovable was syncing feature-checkout and that branch disappears, Lovable creates lovable-fallback and carries on there.
The fix is simple once you know what happened:
- If the deleted branch is gone for good, open the branch picker and switch Lovable back to main (or whichever branch should be live), then merge anything useful from lovable-fallback into it.
- If you still need the old branch, recreate it on GitHub from the right commit and switch back to it.
One detail from Lovable's docs worth knowing: when you create a new branch from Lovable's branch picker, it is created from the currently active branch, not from the default branch. If you are on lovable-fallback and click Create branch, your new branch starts from the fallback. Switch to main first if that is what you want to branch from. You also cannot switch or create branches while Lovable is in the middle of an edit, so wait for it to finish.
## Does renaming or moving the GitHub repository break sync?
Renaming is safe, transferring is safe only in one situation, and deleting breaks sync.
Lovable's docs spell out each case:
- Rename the repository, your account or the organization: sync continues and Lovable updates the connection.
- Transfer the repository to another account or organization: sync continues only if your Lovable workspace already has a connection to the new owner. If it does not, the project is disconnected.
- Delete the repository: sync breaks. You can restore it on GitHub, or disconnect and reconnect, which creates a brand new repository.
- Change the linked GitHub account on an existing project: not supported. You have to disconnect and reconnect with a different installation, which again creates a new repository.
So if you are moving a client project from your personal account into a company organization, install the Lovable GitHub app on the organization first, from the workspace settings, and only then transfer the repository. Doing it in the other order is one of the most common ways I see projects end up disconnected.
## Could GitHub permissions be the problem?
Yes, and permission problems usually affect every project in the workspace at once, which is a useful clue.
If sync stopped on all your projects on the same day, look at the GitHub side first. Lovable lists these workspace level causes:
- The Lovable GitHub app was suspended. Unsuspend it in GitHub, then return to Lovable.
- The app was uninstalled. This removes the workspace connection and disconnects every project. You reinstall, then reconnect each project, and each reconnect creates a new repository.
- Repository access was removed. If you installed the app with access to selected repositories only, someone may have unticked this one. Update the repository access in GitHub's app settings.
- Your browser blocked the popup during setup. Allow popups for Lovable and try again.
Inside Lovable, roles matter too. Only a workspace owner or admin can install the GitHub app or change workspace connections. Workspace or project owners and admins can connect, disconnect and reconnect a project. Editors can switch and create branches and see sync status, but cannot fix the connection itself. If you are an editor and the fix button is missing, that is why.
## Are there file size or file type limits?
Yes: GitHub rejects files over 100 MB, and Lovable cannot edit files larger than 10 MB, according to Lovable's docs.
The 10 MB rule shows up in an odd way. A large file pushed from outside (a big JSON seed file, a video in the public folder) can sync into Lovable, but Lovable cannot modify it afterwards. If a prompt keeps failing to change one specific file, check its size.
Large media in the repository is a bad idea anyway. It slows every clone and every deploy. I move videos and big images to proper storage, such as Supabase Storage or another object store, and reference them by URL.
## How do I keep Lovable and GitHub in sync when a developer joins?
Agree on one rule: Lovable and humans never edit the same branch at the same time without pulling first.
Here is the workflow I set up when I take over a Lovable app for a fix:
- Pause prompting in Lovable while I work, so the owner is not making edits on the same branch.
- Pull main, create a branch for my fix, and open a pull request when it is done.
- Merge the pull request into main. That push triggers Lovable's sync, and the editor catches up.
- If Lovable does not pick it up, push an empty commit to main, as described above.
- Confirm in Lovable that the new code is there before the owner starts prompting again.
If you are also deploying from GitHub to Vercel, the same merge triggers a production build, so one push updates both. I explain that setup in "How to move a Lovable app to Vercel and your own domain". It is also the moment to check your environment variables, because a .env file accidentally committed during the switch is a much bigger problem than a sync hiccup.
## When should I disconnect and reconnect?
Only as a last resort, because reconnecting always creates a new repository and does not fix missing commits.
Disconnecting makes sense when the original repository is gone for good, when the GitHub app was uninstalled and you have reinstalled it, or when you need the project under a different GitHub account. In every other case, the targeted fixes above are faster and keep your history.
If you do reconnect, plan for the side effects. Your Vercel or Netlify project is still pointing at the old repository, so you need to point it at the new one. Any GitHub Actions, secrets and collaborators on the old repository do not move automatically. Branch protection rules need to be set again. Write the list down before you click disconnect.
## The bottom line
Lovable GitHub sync breaks in predictable ways. Check which branch Lovable is syncing, push an empty commit when commits are missing, treat lovable-sync as a pull request and lovable-fallback as a sign that a branch was deleted, and look at the GitHub app's access when every project fails at once.
If you have been going back and forth for hours and the branches have drifted too far to untangle comfortably, that is a common place where I come in. I can reconcile the branches, set up a clean workflow between Lovable and GitHub, and make sure the deploy pipeline points at the right repository.`,
  },
  {
    slug: 'vercel-404-not-found-after-deploy',
    title: 'Vercel 404 NOT_FOUND after deploy: every cause and how to fix it',
    description: 'Vercel 404 NOT_FOUND after a successful deploy? Check the framework preset, output and root directory, file name case, missing routes, rewrites and domain setup.',
    date: d,
    keywords: ['Vercel 404 NOT_FOUND after deploy', 'Vercel 404 NOT_FOUND', 'Vercel deployment ready but 404', 'Vercel custom domain 404', 'Vercel output directory 404'],
    service: 'fix-ai-built-app',
    shortAnswer: "A Vercel 404 NOT_FOUND after a successful deploy almost always means Vercel is serving the wrong thing, not that your code is missing. The usual causes are a framework preset set to Other, a wrong output or root directory, a file name case mismatch, a route that was never generated, a missing SPA rewrite, or a domain attached to the wrong project.",
    takeaways: [
      'Vercel documents NOT_FOUND as a 404 returned when the requested resource could not be found, so the first job is working out what Vercel thinks it deployed.',
      'Comparing the .vercel.app URL with your custom domain splits the problem in two: if only the domain fails, it is DNS or domain assignment, not your code.',
      'A framework preset of Other or a wrong output directory causes sitewide 404s even when the build log says Ready.',
      'Vercel builds on a case-sensitive Linux filesystem, so a file name that differs only in letter case works on a Mac and breaks on Vercel.',
      'The Output tab of a deployment shows exactly which files and routes Vercel built, and it answers most 404 questions in under a minute.',
    ],
    faqs: [
      { q: 'Why does my Vercel deployment say Ready but show 404 NOT_FOUND?', a: 'Because the build succeeded but Vercel is not serving the output you expect, most often due to the framework preset, output directory or root directory setting.' },
      { q: 'Why does my site work on the vercel.app URL but 404 on my domain?', a: 'That points to the domain, not the code: the DNS records are wrong or stale, or the domain is assigned to a different Vercel project.' },
      { q: 'Why do only some pages 404 on Vercel?', a: 'Usually a file name case mismatch, a dynamic route that was not generated at build time, or a client-side route without a rewrite.' },
      { q: 'Should I add a rewrite to index.html to fix every 404?', a: 'Only for single page apps built with Vite or Create React App; a Next.js project handles routing itself and a catch-all rewrite can hide real problems.' },
      { q: 'Can Thomas Osayi fix a Vercel 404 for me?', a: 'Yes, one deploy or routing issue usually fits the Quick Fix package from $60 in 2 days, including checking the domain setup.' },
    ],
    sources: [
      { title: 'NOT_FOUND', publisher: 'Vercel Docs', url: 'https://vercel.com/docs/errors/NOT_FOUND' },
      { title: 'Why is my deployed project giving a 404?', publisher: 'Vercel Knowledge Base', url: 'https://vercel.com/kb/guide/vercel-404-error' },
      { title: 'How do I resolve a module not found error?', publisher: 'Vercel Knowledge Base', url: 'https://vercel.com/kb/guide/how-do-i-resolve-a-module-not-found-error' },
      { title: 'Monorepos FAQ', publisher: 'Vercel Docs', url: 'https://vercel.com/docs/monorepos/monorepo-faq' },
    ],
    body: `Few things are more confusing than a green deploy that leads to a white page reading "404: NOT_FOUND". The build log says Ready. The commit is there. And yet every page, or one important page, returns Vercel's not found screen with an ID underneath it.
The error itself is not very specific. Vercel's documentation describes NOT_FOUND as a 404 that happens when a requested resource could not be found, for example because it was moved, deleted or the URL has a typo. That is accurate but not much help at 11pm. Below is the order I check things in when an AI-built or freshly migrated app shows this error, starting with the checks that take seconds.
## What does Vercel 404 NOT_FOUND actually mean?
It means Vercel received the request, looked in the deployment it is serving, and found nothing that matches the path.
That sentence contains the three places a 404 can come from:
- The request went to the wrong deployment or project (a domain problem).
- The deployment does not contain the file or route you expect (a build or configuration problem).
- The route exists in your code but was never produced for that URL (a routing problem).
Vercel's own checklist on the NOT_FOUND page is short: confirm the URL has no typo, confirm the deployment still exists, review the deployment logs and check you have permission to view it. Those are worth ten seconds. A surprising number of reports come from a link copied with a trailing character, or from an old preview URL for a deployment that has since been removed.
If the basics check out, the next step tells you which of the three buckets you are in.
## Is it your code or your domain? Try the two URL test
Open the deployment's .vercel.app URL and your custom domain side by side, because the answer splits the problem in half.
Vercel's 404 guide recommends this as the first diagnostic. In the dashboard, open the latest production deployment and click its .vercel.app URL.
- If the .vercel.app URL works and only your domain returns 404, your code is fine. Jump to the domain section below.
- If both return 404, the deployment itself is not serving what you expect. Continue with the build settings.
- If the home page works but a specific path fails on both, it is a routing or file problem, covered further down.
While you are in the deployment, open its Output tab (the build output and functions list). It shows which static files and routes Vercel actually produced. If your about page is not listed there, no amount of DNS changes will fix it. The build never created it.
> When I am debugging for a client, I screenshot the Output tab before changing anything. It is the fastest proof of what the deployment contained, and it makes the before and after obvious.
## Is the framework preset or output directory wrong?
If every page on the site returns 404 while the build succeeds, the framework preset or output directory is the most likely cause.
Vercel's 404 guide lists both. When the framework preset is set to Other, Vercel may not generate the routing instructions your framework needs, so files exist but nothing routes to them. When the output directory is wrong, Vercel serves an empty or wrong folder.
Check both in Project Settings, under Build and Deployment:
- Framework Preset should match what you built: Next.js, Vite, Create React App and so on. Imported projects from Lovable, Bolt or Replit sometimes end up as Other.
- Output Directory should match where your build puts files. Vite uses dist by default, Create React App uses build, and Next.js manages its own output (it only matters if you changed distDir in next.config.js).
- Leave overrides off unless you need them. An old override that says build on a project that now outputs dist is a classic cause.
After changing either setting, redeploy. Settings do not apply to deployments that already exist.
## Is the root directory pointing at the right folder?
If your app lives in a subfolder of the repository, Vercel must be told, or it builds the wrong folder and serves nothing useful.
This happens with monorepos and with exports from AI builders that nest the app inside a folder such as frontend, web or app. Vercel has a Root Directory setting in the project settings for exactly this. When it is blank, Vercel treats the repository root as the app. If the real package.json is one level down, the build may fail outright or, worse, succeed with an empty output and give you a sitewide 404.
How to check:
- Look at your repository on GitHub. Find the folder that contains the package.json with your build script.
- In Vercel, set Root Directory to that folder and save.
- If the app imports shared code from outside that folder, Vercel's monorepo FAQ describes an option to include source files outside the root directory in the build step.
- Redeploy and recheck the Output tab.
If you have several Vercel projects connected to one repository, each one needs its own root directory. Pushing a commit builds all of them in parallel, so a wrong setting on one can look like a random failure.
## Could file name case be causing a 404?
Yes, a file whose name differs only by capital letters can work perfectly on your laptop and 404 on Vercel.
Vercel's knowledge base explains why: Windows and macOS use case-insensitive filesystems by default, so About.tsx and about.tsx are the same file locally. Vercel builds on a case-sensitive Linux filesystem, where they are two different paths. In a Next.js project using file-based routing, a page folder called About produces the route /About, and a link to /about then returns NOT_FOUND. Images are hit too: /images/Logo.png and /images/logo.png are different files on Vercel.
The trap is that Git on a Mac often misses case-only renames. Vercel's guide notes that setting git config core.ignorecase false only affects future changes and will not fix a rename Git already missed. The reliable fix is a two-step rename through a temporary name, committed together:
- git mv about.tsx about-tmp.tsx
- git mv about-tmp.tsx About.tsx
Then commit, push and check the path again. AI coding tools are prone to this because they sometimes create a file in one case and reference it in another.
## Why do dynamic Next.js routes return 404?
Usually because the route was not generated at build time and the page is not allowed to render new paths on demand.
Vercel's 404 guide covers several Next.js specific causes:
- generateStaticParams returns an empty list (or misses a slug), and dynamicParams is set to false, so any path not generated at build time returns 404.
- A page calls notFound() because a database or CMS lookup failed in production, for example because an environment variable is missing on Vercel. The fix there is the variable, not the route. I covered that case in "Environment variables undefined on Vercel? Every cause and fix".
- Parallel routes are missing a default.js file for a slot.
- Routing rules are split between vercel.json and next.config.js and fight each other. Vercel suggests keeping routing in next.config.js.
- Middleware fails to bundle because of a dependency that does not run in that runtime, which can break routing across the whole site.
To find which one, open Runtime Logs for the deployment and filter for 404 responses. If a dynamic URL returns 404 without any function invocation, the router never reached your page, which points at generation or routing config rather than your data.
## What about single page apps built with Vite or React?
For a Vite or Create React App single page app, a 404 on refresh or on a direct link is a missing rewrite, not a missing page.
The browser asks Vercel for /dashboard, but the only real file is index.html. Without a rewrite rule that sends unknown paths to index.html, Vercel returns NOT_FOUND. Clicking links inside the app works because React Router handles them in the browser without asking the server.
I wrote a full walkthrough for this case in "Why your React app shows 404 on refresh on Vercel, and how to fix it", including the exact vercel.json rewrite and how to exclude API routes. Two details from Vercel's guide are worth repeating here: the vercel.json file must be committed at the root of the project (the root directory Vercel builds from), and a framework preset of Other can stop rewrites from applying at all. If your rewrite looks right and still does nothing, check those two first.
## Why does my custom domain 404 when the vercel.app URL works?
Because the domain is either not pointing at Vercel correctly or is attached to a different project than the one you deployed.
This is common after moving from Lovable, Netlify or another host. Things to check, in order:
- In Project Settings, Domains, confirm the domain is listed on this project. If it is assigned to an older project, requests go there instead.
- Compare your DNS records with what Vercel shows in that Domains screen. Vercel's guide notes that apex domains need an A record and subdomains need a CNAME.
- Delete stale records from the previous host. A leftover A record can send some visitors to the old server.
- If the domain is linked to another Vercel account, Vercel's guide says to add it as an existing domain and verify ownership with a TXT record.
- Give DNS time. Lowering the TTL before a switch makes this faster next time.
If you are moving a Lovable app, the full domain process is in "How to move a Lovable app to Vercel and your own domain".
## The bottom line
A Vercel 404 NOT_FOUND after a successful deploy is a mismatch between what you think you deployed and what Vercel is serving. Run the two URL test, open the Output tab, then check the framework preset, output directory and root directory. After that, look for case mismatches, ungenerated dynamic routes, a missing SPA rewrite and domain assignment.
If you have walked through all of that and the page is still missing, send me the deployment URL and the repository. Most of these take minutes to spot once you know where to look, and I will tell you what was wrong so it does not come back on the next deploy.`,
  },
  {
    slug: 'remove-env-file-from-git-history',
    title: 'Accidentally committed a .env file to GitHub? What to do, in the right order',
    description: 'Accidentally committed a .env file to GitHub? Rotate the keys first, then remove it from history with git filter-repo, block repeats with .gitignore and push protection.',
    date: d,
    keywords: ['accidentally committed .env file to GitHub', 'remove .env from git history', 'git filter-repo remove file', 'committed secrets to GitHub', 'GitHub push protection'],
    service: 'fix-ai-built-app',
    shortAnswer: "If you committed a .env file to GitHub, rotate or revoke every secret in it first, because deleting the file does not remove it from history and anyone may already have a copy. Then stop tracking it, add it to .gitignore, and, if the repository is shared or public, rewrite history with git filter-repo following GitHub's guide.",
    takeaways: [
      'GitHub tells you to revoke or rotate a leaked secret first, and says that once the secret no longer grants access you generally do not need to rewrite history.',
      'Deleting the .env file in a new commit leaves every old value readable in the commit history.',
      'GitHub documents git filter-repo with --sensitive-data-removal and --invert-paths for removing a file from every branch, followed by a forced mirror push.',
      'Rewriting history changes commit hashes, can bring the secret back through old clones, and does not touch forks or copies other people already made.',
      'Push protection for users is on by default and blocks known secret formats from being pushed to public repositories.',
    ],
    faqs: [
      { q: 'Is deleting the .env file and committing again enough?', a: 'No, the old commit still contains the file, so anyone who can see the repository history can read every value in it.' },
      { q: 'Do I really need to rotate keys if the repository is private?', a: 'Yes, rotate anything sensitive, because collaborators, connected apps, CI logs and any future change to public visibility can all expose the history.' },
      { q: 'Which keys in a .env file are the most urgent to rotate?', a: 'Server-side secrets come first: database passwords, Supabase service role keys, Stripe secret keys, OpenAI or other AI provider keys and webhook signing secrets.' },
      { q: 'Should I use BFG or git filter-repo?', a: "GitHub's current guide walks through git filter-repo, so that is the tool I use and recommend; it needs version 2.47 or later for the --sensitive-data-removal flag." },
      { q: 'Can Thomas Osayi clean up a leaked .env for me?', a: 'Yes, rotating the keys, updating them on Vercel and cleaning the repository usually fits the Quick Fix package from $60 in 2 days, or Fix Plus Features from $200 if other security fixes are needed.' },
    ],
    sources: [
      { title: 'Removing sensitive data from a repository', publisher: 'GitHub Docs', url: 'https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository' },
      { title: 'About push protection', publisher: 'GitHub Docs', url: 'https://docs.github.com/en/code-security/concepts/secret-security/about-push-protection' },
    ],
    body: `It usually happens in a rush. You export your Lovable or Bolt project, run git add . and git push, and an hour later you notice .env sitting in the repository with your Supabase, Stripe and OpenAI keys in plain text. Or GitHub emails you about a detected secret. Either way, the stomach drop is the same.
Here is the calm version. This is fixable, and most of the fix has nothing to do with Git. The order matters more than the commands: secure the keys, then clean the repository, then make sure it cannot happen again. I will go through each step the way I do it for clients, based on GitHub's own guide to removing sensitive data.
## What should I do first after committing a .env file?
Rotate or revoke every secret in the file before you touch Git, because the leak already happened and cleaning history does not un-leak anything.
GitHub's documentation is explicit about this: for passwords, tokens and credentials, first revoke or rotate the secret. Once the old value can no longer grant access, the copy in your history is harmless. Bots scan public GitHub repositories for keys continuously, so for a public repository assume the values are already compromised.
Open the .env file and make a list of every value. Then sort it:
- Server secrets: database URLs with passwords, Supabase service role or secret keys, Stripe secret keys, webhook signing secrets, AI provider keys, email service keys, JWT signing secrets. Rotate all of these now.
- Public by design: Supabase anon or publishable keys, Firebase web config, Stripe publishable keys, analytics IDs. These ship to every visitor's browser anyway, so they were never secret. They do not need emergency rotation, although your database rules still need to be right.
If you are unsure which category a key belongs to, I explain the difference in detail in "API key exposed in your frontend? Which keys are safe and how to fix the rest". That post covers keys leaking through the browser bundle. This one covers keys leaking through Git history, which needs different steps.
## How do I rotate the keys without breaking my live app?
Create the new key, put it where the app reads it, redeploy, and only then revoke the old one.
For most AI-built apps on Vercel, the safe sequence is:
- Generate a new key in the provider's dashboard (Stripe, OpenAI, Supabase, Resend and so on). Most let you have two keys active at once.
- Add the new value in Vercel under Project Settings, Environment Variables, for each environment that uses it (Production, Preview, Development).
- Redeploy. Environment variable changes only apply to new deployments, so the running site keeps the old value until you do.
- Test the features that use the key: checkout, login, AI responses, emails.
- Revoke or delete the old key in the provider's dashboard.
- Update your local .env with the new values, and never commit it.
Database passwords take a little more care, because every service that connects to the database needs the new connection string at the same time. Do those in a quiet hour.
> Check the provider's logs after rotating. Stripe, OpenAI and most AI providers show recent API usage, and unexpected calls between the leak and the rotation tell you whether someone actually used the key.
## Is deleting the .env file in a new commit enough?
No, deleting the file in a new commit only hides it from the latest version; every value is still in the commit that added it.
Anyone with access to the repository can browse to the old commit, or simply clone the repository and check out that commit. This is why rotation comes first. If you rotated everything, deleting the file going forward is genuinely enough for many private repositories, and GitHub's guide says that once a secret no longer grants access you generally do not need to rewrite history at all.
You still want to stop tracking the file without deleting your local copy:
- git rm --cached .env
- Add .env (and patterns such as .env.local and .env.*.local) to .gitignore.
- Commit both changes and push.
The --cached flag removes the file from Git but leaves it on your disk, so your local development keeps working. Committing the .gitignore change matters, as GitHub points out, because it protects everyone else who works on the repository too.
## When should I rewrite Git history?
Rewrite history when the repository is public or widely shared, when a value cannot be rotated, or when the file contains personal data rather than keys.
GitHub's guide recommends rewriting only for data that cannot be revoked, such as personal data, because rewriting has real side effects. In practice I also rewrite when a client's repository is public and the .env contains anything embarrassing, such as internal URLs or customer emails, even after rotation. Leaving it there invites questions.
Before you start, know what rewriting does, according to GitHub's own list:
- Every affected commit and every later commit gets a new hash, which can break tools that refer to commits by hash.
- Commit and tag signatures are removed.
- Diffs on closed pull requests built on the old history can disappear, and comments on open pull requests can be lost, so merge or close open pull requests first.
- Anyone who pulls and pushes from an old clone can put the file straight back.
- Forks and existing clones keep the old history, and GitHub cannot remove data from other people's copies.
If you are the only developer on a small project, most of that is a non-issue. If a team works on the repository, tell them before you start.
## How do I remove a .env file from Git history with git filter-repo?
Use git filter-repo with --sensitive-data-removal and --invert-paths on a fresh clone, check the result, then force push.
These are the steps from GitHub's guide, applied to a .env file:
- Install git filter-repo, version 2.47 or later, which supports the --sensitive-data-removal flag.
- Make a fresh clone of the repository, separate from your working copy.
- From inside it, run: git-filter-repo --sensitive-data-removal --invert-paths --path .env
- If the file also lived at another path at some point (for example apps/web/.env), add another --path for each, or run the command again.
- Check that the file is gone from history, for example with git log --all -- .env, which should print nothing.
- Push the rewritten history with git push --force --mirror origin.
GitHub warns that the mirror push will fail for refs starting with refs/pull/, because GitHub marks pull request refs as read only. That is expected. If other branches are rejected, branch protection is probably on; turn it off temporarily, push again and turn it back on.
GitHub's guide also describes a --replace-text option, which rewrites a specific string everywhere instead of deleting a whole file. That is useful when a key was pasted directly into source code rather than kept in .env.
## What about copies GitHub still has?
Old commits can remain reachable by their hash and in cached views, so for data that truly cannot be rotated you contact GitHub Support.
After the rewrite, GitHub's guide explains, commits can still be viewed directly by SHA and through cached views, and pull request refs keep pointing at old history. If the leaked data cannot be revoked (personal data, for example), GitHub Support can help with the repository name, the number of affected pull requests and the first changed commits that git filter-repo reports. Do not include the secret values in that request. Support will not act on data that can simply be rotated, which is one more reason rotation comes first.
Collaborators then need to re-clone, or carefully clean their copies, and rebase rather than merge any branch started from the old history. One merge commit from an old branch can bring the whole file back.
## What does this look like on a real project?
Here is an illustration, not a real client: a founder exports a Bolt project to a public GitHub repository, and the .env file holds a Supabase URL, the Supabase anon key, the Supabase service role key, a Stripe secret key, a Stripe webhook secret and an OpenAI key.
The order I would follow:
- In the first ten minutes, rotate the service role key in Supabase, roll the Stripe secret key, create a new webhook signing secret and create a new OpenAI key. Leave the anon key and URL alone, since they are public by design.
- Paste the new values into Vercel Environment Variables and redeploy. Test a checkout in test mode, a login and one AI request.
- Revoke the old Stripe, OpenAI and webhook values once the new deployment works.
- Check OpenAI usage and Stripe logs for activity between the push and the rotation.
- Run git rm --cached .env, update .gitignore, commit and push.
- Because the repository is public, rewrite history with git filter-repo on a fresh clone, force push, and ask anyone who cloned it to re-clone.
Most of that is an hour of focused work. The rotation is the part that protects the business; the history rewrite is cleanup.
## How do I stop this happening again?
Put .env in .gitignore from day one, keep secrets in your host's environment settings, and let push protection catch mistakes.
The habits that prevent almost every repeat:
- Start every project with a .gitignore that covers .env and .env.local. Most frameworks generate one; AI builders and quick exports sometimes do not.
- Keep real values in Vercel Environment Variables (or your host's equivalent) and only in a local, ignored .env on your machine.
- Commit a .env.example file with variable names and empty or fake values, so new developers know what to set.
- Avoid git add . when you are tired. Review with git diff --cached before committing, as GitHub suggests.
- Leave push protection on. GitHub's docs say push protection for users is enabled by default and stops you pushing supported secrets to public repositories. For private repositories, push protection at the repository level requires GitHub Secret Protection.
- Consider a pre-commit scanner such as gitleaks or git-secrets, which GitHub also mentions.
## The bottom line
Accidentally committing a .env file to GitHub is common and recoverable. Rotate every server-side secret first and redeploy with the new values, stop tracking the file and add it to .gitignore, then decide whether history needs rewriting. If it does, follow GitHub's git filter-repo steps on a fresh clone and tell your collaborators.
If you would rather not do key rotation on a live app yourself, I can handle it end to end: list what leaked, rotate each key, update Vercel, clean the repository and check that nothing else in the codebase exposes secrets.`,
  },
  {
    slug: 'vercel-vs-cloudflare-pages',
    title: 'Vercel vs Cloudflare Pages (and Workers) for an AI-built React or Next.js app',
    description: 'Vercel vs Cloudflare Pages for an AI-built React or Next.js app: free tier limits, commercial use, pricing at the time of writing, Next.js support and which to pick.',
    date: d,
    keywords: ['Vercel vs Cloudflare Pages', 'Vercel vs Cloudflare Workers', 'Next.js on Cloudflare', 'Cloudflare Pages free plan limits', 'Vercel Hobby commercial use'],
    service: 'fix-ai-built-app',
    shortAnswer: "For a Next.js app, Vercel is the simpler and more complete choice, and Cloudflare is cheaper at scale but runs Next.js through an adapter (vinext, now Cloudflare's default, or OpenNext) on Workers. For a static Vite or React single page app, Cloudflare Pages or Workers is excellent and free for commercial use, while Vercel's free Hobby plan is limited to personal, non-commercial use.",
    takeaways: [
      "Vercel's terms say the Hobby plan is only for personal or non-commercial use, so a business site or paid SaaS needs Pro at $20 per developer seat per month at the time of writing.",
      'Cloudflare now points full-stack apps to Workers, which has more features than Pages, and recommends vinext (in beta) as the default way to run Next.js there.',
      'Static asset requests on Cloudflare Workers are free and unlimited, and the Workers paid plan starts at a $5 monthly minimum at the time of writing.',
      'Next.js features such as ISR and image optimization work out of the box on Vercel but need extra setup or separate billing on Cloudflare.',
      'For a static Vite single page app, either host works well, and Cloudflare is usually the cheaper long-term home.',
    ],
    faqs: [
      { q: 'Can I use Vercel Hobby for a business site?', a: "No, Vercel's terms limit the Hobby plan to personal or non-commercial use, so a business site or paid app belongs on Pro or another host." },
      { q: 'Can I run Next.js on Cloudflare Pages?', a: 'Only as a static export; for server rendering, Cloudflare recommends running Next.js on Workers with vinext, or OpenNext for existing OpenNext apps.' },
      { q: 'Should I start a new project on Cloudflare Pages or Workers?', a: 'Workers, in most cases, because Cloudflare documents a broader feature set there and publishes a migration guide from Pages to Workers.' },
      { q: 'Is Vercel more expensive than Cloudflare?', a: 'Usually yes at higher traffic, since Vercel Pro starts at $20 per seat per month plus usage while Cloudflare Workers paid starts at $5 per month, though small apps often cost little on either.' },
      { q: 'Can Thomas Osayi move my app between Vercel and Cloudflare?', a: 'Yes, moving a working app and its domain is usually a Fix Plus Features job from $200 in 5 days, depending on how much server code needs adapting.' },
    ],
    sources: [
      { title: 'Pages limits', publisher: 'Cloudflare Docs', url: 'https://developers.cloudflare.com/pages/platform/limits' },
      { title: 'Vercel Hobby Plan', publisher: 'Vercel Docs', url: 'https://vercel.com/docs/plans/hobby' },
      { title: 'Terms of Service', publisher: 'Vercel', url: 'https://vercel.com/terms' },
      { title: 'Workers pricing', publisher: 'Cloudflare Docs', url: 'https://developers.cloudflare.com/workers/platform/pricing/' },
      { title: 'Next.js on Cloudflare Workers', publisher: 'Cloudflare Docs', url: 'https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs' },
    ],
    body: `Once your Lovable, Bolt or v0 app works, the next question is where it should live. Vercel and Cloudflare come up in almost every conversation, and the comparisons online are often a year out of date. Cloudflare has shifted its full-stack hosting from Pages toward Workers, its recommended way to run Next.js has changed, and Vercel's pricing has been reworked around usage.
I deploy most of my own projects to Vercel, so I will be upfront about that bias, and also honest about where Cloudflare is the better choice. Below I compare both for a typical AI-built app: a React or Next.js front end, a Supabase or Firebase back end, a few API routes and a custom domain. Prices and limits were checked on Cloudflare's and Vercel's own pages at the time of writing and change often.
## What is the short answer?
Pick Vercel for a Next.js app you want to just work, and Cloudflare for a static React site or a cost-sensitive app where you are comfortable with a bit more setup.
- Next.js with server rendering, ISR, image optimization and API routes: Vercel, because Next.js is made by Vercel and every feature works without adapters.
- Vite or Create React App single page app, which is what Lovable and Bolt usually export: either works. Cloudflare costs less as traffic grows.
- Commercial project with no hosting budget: Cloudflare's free plan is the usual pick, because Vercel's free Hobby plan is for personal, non-commercial use only (read Cloudflare's terms for your own case).
- Heavy traffic on a tight budget: Cloudflare, since static asset requests are free and the paid plan starts low.
The rest of this post explains the reasons, so you can judge your own case.
## Pages or Workers: which Cloudflare product are we comparing?
For new full-stack projects, Cloudflare now steers people toward Workers, and Pages is best thought of as the static and legacy option.
Cloudflare's docs describe Workers as having a broader set of features than Pages, including Durable Objects, Workflows, Cron Triggers, Containers and better observability, and they publish a guide for migrating from Pages to Workers. Static assets on Workers are served much like on Pages, and static asset requests are free and unlimited.
One real difference matters for small businesses: Cloudflare notes that Workers does not support a custom domain whose nameservers are not managed by Cloudflare, while Pages does. If you want to keep DNS at GoDaddy or Namecheap, Pages is easier. If you are happy to move nameservers to Cloudflare, Workers is the more future-proof choice.
In this post "Cloudflare" means Workers with static assets unless I say Pages specifically.
## How does Next.js run on each platform?
On Vercel, Next.js runs natively; on Cloudflare, it runs through an adapter on Workers, and Cloudflare's recommended adapter is now vinext.
Cloudflare's Next.js guide says it recommends vinext as the default way to run Next.js applications on Workers. vinext is a Vite plugin that reimplements the Next.js API, so you keep your app folder and next.config.js. The same page says vinext is in beta and advises running its compatibility check before adopting it for an existing production app. OpenNext is still documented, but Cloudflare positions it for teams with an existing OpenNext app that cannot move yet. Static Next.js exports can go on Pages.
Vercel's own comparison guide lists the trade-offs it sees with OpenNext on Workers: Node.js middleware not yet supported, ISR needing R2 and Durable Objects configured, and image optimization going through Cloudflare Images, billed separately. Vercel obviously has a side in that argument, but the configuration steps are real.
In short, if your app leans on Next.js features, Vercel means less work. If it is mostly static pages and client-side React, the adapter question disappears.
## How do the free plans compare?
Both free plans are generous for small apps, but Vercel's Hobby plan cannot be used for commercial projects.
### Vercel Hobby
- Best for: personal projects, portfolios, prototypes and demos.
- Cost: free. Vercel's terms say the Hobby plan may only be used for personal or non-commercial use.
- Pros: includes, at the time of writing, 1 million function invocations, 100 GB of Fast Data Transfer and 1 million CDN requests per month, up to 100 deployments per day and functions up to 300 seconds.
- Cons: hard limits with no option to buy more, and Vercel can pause a Hobby team that goes over until the 30 day window passes. Not allowed for a client's business site or a paid SaaS.
### Cloudflare free plan
- Best for: static sites, single page apps and commercial projects on a zero budget.
- Cost: free.
- Pros: at the time of writing, Workers free allows 100,000 requests per day, static asset requests are free and unlimited, and Pages free allows 500 builds per month with up to 20,000 files per site.
- Cons: only 10 ms of CPU time per invocation on Workers free, which server-rendered Next.js pages can exceed, and one concurrent build on Pages free.
## What do the paid plans cost?
At the time of writing, Vercel Pro starts at $20 per developer seat per month plus usage, and Cloudflare Workers paid starts at a $5 monthly minimum.
### Vercel Pro
- Best for: commercial Next.js apps and teams who value the smoothest Next.js experience.
- Cost range: $20 per developer seat per month, plus usage-based charges such as function invocations beyond what is included. Viewer seats are free.
- Pros: everything Next.js offers works on deploy, preview deployments per pull request, built-in analytics, function durations configurable up to 800 seconds, spend management controls.
- Cons: per-seat pricing adds up for teams, usage-based items such as image optimization and function CPU need watching on high-traffic sites.
### Cloudflare Workers paid
- Best for: high-traffic sites, APIs and cost-sensitive products.
- Cost range: $5 per month minimum, which includes 10 million requests and 30 million CPU milliseconds, then $0.30 per additional million requests and $0.02 per additional million CPU milliseconds, at the time of writing.
- Pros: no charge for duration or static asset requests, default CPU limit of 30 seconds configurable up to 5 minutes, and no egress charges on R2 storage.
- Cons: Next.js features need adapters and extra services, and image optimization is billed separately through Cloudflare Images.
## Which is easier to set up for an AI-built app?
Vercel is easier for most people, and Cloudflare is close behind for static apps.
On Vercel, you import the GitHub repository, it detects the framework, you paste environment variables and deploy. Preview URLs appear on every pull request. For a Lovable export, the steps are in "How to move a Lovable app to Vercel and your own domain".
On Cloudflare, a static Vite app is similarly simple: connect the repository, set the build command and output folder (dist for Vite), add variables and deploy. A Next.js app needs the adapter setup, a wrangler configuration file and sometimes code changes for Node.js APIs that the Workers runtime only partially supports.
Most of the sites I have built for clients, such as the New York Nook ordering site and the LACEUP storefront, run on Vercel, and the reason is simply that Next.js works there without configuration.
![The pickup ordering page I built for New York Nook, with menu categories, a cart and pickup time slots, deployed on Vercel.](/shots/newyorknook-order.jpg)
## Which limits actually bite AI-built apps?
Build and deploy limits hit AI-built apps sooner than traffic limits, because AI tools tend to push many small commits.
When you work in Lovable, Bolt or Cursor with GitHub sync turned on, every accepted prompt can become a commit, and every commit can trigger a build. That changes which numbers matter.
### On Vercel
- Hobby allows up to 100 deployments per day and Pro allows 6,000, according to Vercel's Hobby plan docs at the time of writing.
- Hobby builds run on 2 vCPUs with 8 GB of memory, and Pro builds start at 4 vCPUs, so large apps build noticeably faster on Pro.
- Hobby has one concurrent build, so a burst of commits queues up and production can lag a few minutes behind your latest prompt.
### On Cloudflare Pages
- The free plan allows 500 builds per month and one concurrent build, Pro allows 5,000 builds, and every build has a 20 minute timeout, per Cloudflare's Pages limits page at the time of writing.
- A free site can hold up to 20,000 files, and each asset can be up to 25 MiB.
A busy week of prompting can use a surprising share of 500 builds. If you hit that, batch your changes on a branch and merge once a day, which is a good habit on any host.
## Which should you choose?
Choose by what your app is built with and whether it makes money, not by which logo you like.
- Founder with a Next.js SaaS earning or about to earn revenue: Vercel Pro. The $20 a month buys back hours you would spend on adapters.
- Small business with a static marketing site or a Vite single page app: Cloudflare free plan, or Vercel Pro if you want everything in one dashboard with your other projects.
- Hobbyist or student project, not commercial: either free plan. Vercel Hobby is the easiest place to deploy Next.js.
- High-traffic content site or API where hosting cost matters: Cloudflare Workers paid.
- App already on Pages: keep it if it works; consider Workers when you need features Pages lacks.
If you are weighing Netlify as well, I compared it in "Netlify vs Vercel for an AI-built app: pricing, limits and which to pick". The same logic applies: start from your framework and your business model.
> Whichever host you choose, keep the code in GitHub and configuration in environment variables, not hard-coded. Then switching hosts later is a weekend job instead of a rewrite.
## The bottom line
Vercel is the low-friction home for Next.js, and its free plan is for non-commercial use only, so a real business should budget for Pro. Cloudflare is the cost-efficient choice, especially for static React apps, and its Next.js story now runs through vinext or OpenNext on Workers rather than Pages.
If you are not sure which fits your app, I can look at the repository, tell you what would need to change for each host and handle the move, including the domain and environment variables.`,
  },
];
