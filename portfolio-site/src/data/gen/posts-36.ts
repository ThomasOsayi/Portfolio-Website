// Generated articles, batch 36 (Dec 7 2026). Prices come only from the packages in seo.ts.
// Third-party prices and facts verified on Dec 7 2026 against the pages listed in each post's sources.
import type { Post } from '../seo';

const d = '2026-12-07';

export const postsGen36: Post[] = [
  {
    slug: 'stripe-checkout-vs-payment-element',
    title: 'Stripe Checkout vs Payment Element: hosted page, embedded form, Elements or Payment Links?',
    description: 'Stripe Checkout vs Payment Element for a SaaS or small business: hosted page, embedded form, Elements and Payment Links compared on effort, control and fit.',
    date: d,
    keywords: ['Stripe Checkout vs Payment Element', 'Stripe embedded checkout', 'Checkout Sessions ui_mode elements', 'Stripe Payment Links vs Checkout', 'Stripe Elements vs Checkout'],
    service: 'saas-mvp-development',
    shortAnswer: "Stripe Checkout is a ready-made payment page (hosted on Stripe or embedded in your site) that handles tax, discounts and subscriptions for you, while the Payment Element is a payment form component you place inside your own checkout design. For most MVPs I start with hosted Checkout, and I only move to the Payment Element (backed by the Checkout Sessions API) when the brand or flow truly needs it.",
    takeaways: [
      'Stripe now treats Checkout Sessions as the backend for every option: a hosted page, an embedded form, or your own page built with the Payment Element.',
      'In the current API version the ui_mode values are hosted_page (the default), embedded_page, elements and form, and the API version you pin decides which names your code sends.',
      'Stripe recommends Checkout Sessions over the Payment Intents API for most integrations because tax, discounts, subscriptions and Adaptive Pricing come built in.',
      'Payment Links need no code at all and support subscriptions, which makes them the fastest way to validate that anyone will pay.',
      'Whichever option you choose, fulfillment should run from a webhook, never from the redirect to your success page.',
    ],
    faqs: [
      { q: 'Is Stripe Checkout the same as Stripe Elements?', a: 'No, Checkout is a complete payment page that Stripe builds and hosts or embeds, while Elements are individual components such as the Payment Element that you place inside a checkout page you design yourself.' },
      { q: 'Does embedded Checkout keep customers on my site?', a: 'Yes, embedded Checkout renders the Stripe payment form inside your own page, so the URL stays on your domain while Stripe still controls the form layout.' },
      { q: 'Can I use the Payment Element for subscriptions?', a: 'Yes, and the simplest way is to pair it with a Checkout Session in subscription mode, so Stripe creates the subscription for you instead of you wiring Subscriptions and Payment Intents together by hand.' },
      { q: 'Are Payment Links good enough for a SaaS?', a: 'They are good enough to test demand and sell a simple plan, but because they are not tied to a signed-in user in your app you still need a webhook to match payments to accounts.' },
      { q: 'Which option does Thomas Osayi use in a SaaS MVP build?', a: 'In the SaaS MVP package from $1,200 over 21 days I usually ship hosted or embedded Checkout with subscriptions and webhooks, and move to the Payment Element only when the design calls for it.' },
    ],
    sources: [
      { title: 'Compare the Checkout Sessions and Payment Intents APIs', publisher: 'Stripe Docs', url: 'https://docs.stripe.com/payments/checkout-sessions-and-payment-intents-comparison' },
      { title: 'Create a Checkout Session (API reference, ui_mode)', publisher: 'Stripe Docs', url: 'https://docs.stripe.com/api/checkout/sessions/create' },
      { title: 'The Checkout Sessions API', publisher: 'Stripe Docs', url: 'https://docs.stripe.com/payments/checkout-sessions' },
      { title: 'Accept payments online without writing code (Payment Links)', publisher: 'Stripe Docs', url: 'https://docs.stripe.com/payment-links' },
    ],
    body: `Every Stripe integration starts with the same fork in the road: do you send people to a payment page Stripe built, or do you build your own page around Stripe components? The names make it harder than it should be. Checkout, embedded Checkout, Elements, the Payment Element, Checkout Sessions, Payment Intents and Payment Links all sound like they overlap, and several of them do.
This post sorts them out the way I do on real builds. I will explain what each option is, how the Checkout Sessions ui_mode setting changed, what each costs you in development time, and which one I would pick for different kinds of products. If you are setting up recurring plans, read this alongside "Setting up Stripe subscriptions for a SaaS MVP: what you actually need", because the choice here decides how much of that work Stripe does for you.
## What is the difference between Stripe Checkout and the Payment Element?
Stripe Checkout is a complete payment page with its own layout and logic, and the Payment Element is a single form component you drop into a page you design.
Checkout handles the whole purchase: line items, quantities, discounts, tax, address collection, the payment form, 3D Secure, receipts and, in subscription mode, creating the subscription. You give it prices and a return URL, and it gives you a finished page. The trade-off is that the layout is Stripe's. You can change colors, fonts, logo and button styles, but you cannot move the order summary or add a step in the middle.
The Payment Element is the card and wallet form on its own. It shows the payment methods that fit the customer (cards, Apple Pay, Google Pay, Link and local methods), validates input and handles authentication. Everything around it is yours: the plan picker, the order summary, the coupon box, the copy. That freedom is the point, and it is also the cost, because every piece you design is a piece you maintain.
The part most tutorials miss is that these are no longer two separate worlds. Stripe now uses the Checkout Sessions API as the backend for the hosted page, the embedded form and a custom page built with the Payment Element. So the real question is less "Checkout or Elements" and more "how much of the page do I want Stripe to draw".
## How do the Checkout Sessions UI modes work now?
A Checkout Session has a ui_mode setting, and in the current API version it can be hosted_page, embedded_page, elements or form, with hosted_page as the default.
Here is what each one means in practice, based on Stripe's API reference at the time of writing:
- hosted_page: you create a session on your server and redirect the customer to a checkout.stripe.com URL. When they finish, Stripe sends them to your success_url.
- embedded_page: the same Stripe-built form renders inside your page. You pass a return_url instead of a success_url, and the customer never sees a Stripe domain in the address bar.
- elements: the session hands a client secret to your front end, and you build the page yourself with the Payment Element and other Checkout components. You confirm the payment from your own button.
- form: a newer option that displays the Checkout form on your website. I have not shipped it yet, so I treat it as one to watch rather than a default.
Tutorials from 2024 or 2025 may use different names for these modes. The API version you pin in your Stripe client decides which names you send, so check it before you copy code. Some parameters also change by mode: for example, success_url and cancel_url are not allowed when ui_mode is embedded_page or elements, and custom_fields and custom_text cannot be used with elements.
> Pin your Stripe API version in code and write it in your README. Half the "Stripe broke my checkout" tickets I see come from copying a snippet written for a different version.
## Which Stripe checkout option should you pick?
Pick the option that gives you the least custom code for the control you actually need, because every step further from the hosted page adds work you will maintain.
### Stripe-hosted Checkout page
Best for: most SaaS MVPs, service businesses, digital products and anyone who wants payments live this week. Effort: roughly half a day to a day including the webhook. Pros: Stripe maintains the page, wallets and local payment methods appear automatically, tax and discounts are settings, and conversion work happens without you touching it. Cons: the customer leaves your domain for a moment, and layout changes are limited to branding settings.
### Embedded Checkout form
Best for: products that want the payment step to feel like part of the app, such as an onboarding flow. Effort: about a day, a little more than hosted because you render the form and handle the return page. Pros: same features as hosted, customers stay on your URL. Cons: you still cannot change the form layout, and you need to think about how the page behaves on small screens around the embedded frame.
### Payment Element with Checkout Sessions
Best for: a brand-led checkout with a custom order summary, multi-step forms, or a plan picker that changes the price live. Effort: two to four days for a solid version with error states, loading states and tests. Pros: full design control while Stripe still handles tax, discounts and subscriptions through the session. Cons: more front-end code, more states to test, and some session options are not available in this mode.
### Payment Links
Best for: validating demand, selling one plan or one product, coaches and agencies, and links in emails or social posts. Effort: minutes in the Stripe Dashboard, with no code. Pros: supports one-time payments and subscriptions, reusable, and Stripe documents limited customization of 20 preset fonts, 3 border radius options and your logo, background and button colors. Cons: not tied to a signed-in user in your app, so matching a payment to an account needs a webhook and usually the customer email.
## Should the Payment Element sit on Checkout Sessions or Payment Intents?
For almost every new build, put it on Checkout Sessions, because that is what Stripe itself recommends and it saves you rebuilding tax, discounts and subscriptions.
The Payment Intents API is Stripe's lower-level payment primitive. It existed long before the elements ui_mode, so most older Payment Element tutorials use it. Stripe's own comparison page is now blunt about the trade-off: with Payment Intents you must build discount logic, tax calculation and currency conversion yourself, subscriptions need a separate integration, and Adaptive Pricing is only available with Checkout Sessions. Sessions also expire automatically after 24 hours, which keeps abandoned carts tidy.
There are still reasons to use Payment Intents directly:
- You already have a working Payment Intents integration and nothing is broken.
- Your pricing logic lives entirely in your own system and Stripe should only move money.
- You are building something unusual, such as a marketplace flow with custom fund handling, where you want every step in your own code.
If none of those apply, Checkout Sessions with ui_mode set to elements gives you the custom page without the custom billing engine. Stripe also publishes a migration guide from Payment Intents to Checkout Sessions if you want to move an older integration over.
## Which option works best for SaaS subscriptions?
Hosted or embedded Checkout in subscription mode is the best default for a SaaS, because Stripe creates the customer, the subscription and the first invoice in one step.
For a typical SaaS, the pricing page is where design matters, not the card form. People compare plans, pick monthly or annual, and then they just want to pay. That is why I keep the custom work on the pricing page and hand off to Checkout for the payment itself.
My own product SQWAD is a good example of the shape: three monthly tiers on the pricing page with a free first month, where the work that sells the plan happens before the card form ever appears.
![SQWAD pricing tiers: Starter $99/month, Pro $399/month, Scale $999/month plus 1%, first month free](/shots/sqwad-home-s4.jpg)
After the purchase, customers need a way to change plans, update cards and cancel. You do not have to build those screens either. "Stripe customer portal for a SaaS MVP: setup, plan switching, cancellations and webhooks" covers how I wire that up. The combination of Checkout for buying and the portal for managing is the least code you can write for a complete subscription flow, and it leaves you time for the parts of the product customers are actually paying for.
## How do conversion, branding and trust compare?
The hosted page wins on trust and payment method coverage, the Payment Element wins on brand consistency, and embedded Checkout sits in between.
A few honest observations from building these:
- Customers recognize the Stripe page. For a small or new brand, borrowing that familiarity can help more than a perfectly matched design.
- Wallets matter on mobile. All three Checkout Session options can show Apple Pay, Google Pay and Link, but with the Payment Element you are responsible for making sure the surrounding page does not push them below the fold.
- Every extra field you add to a custom page is a field Stripe did not test. Ask for less, not more.
- Redirects are rarely the conversion killer people fear. Slow pages, surprise fees and confusing plan names lose far more buyers than a jump to checkout.stripe.com and back.
If brand consistency is the real goal, start with the branding settings on hosted Checkout: logo, colors, fonts and button shape. Many founders who think they need a custom checkout are happy once the hosted page matches their palette.
## How do fulfillment and webhooks differ between the options?
They do not differ much: in every option the safe pattern is to grant access from the checkout.session.completed webhook, never from the success page redirect.
The redirect is a convenience for the customer, not proof of payment. People close tabs, lose signal and hit the back button. If your app only unlocks the account when the success page loads, some paying customers will end up stuck on the free plan. I have rescued apps built by AI tools that did exactly this.
The pattern I use is the same for hosted, embedded and Elements sessions:
- Create the Checkout Session on the server with client_reference_id set to your user or team ID, plus metadata such as the plan key.
- Listen for checkout.session.completed, verify the signature with the raw request body, look up the user by client_reference_id, and grant access.
- For subscriptions, also handle customer.subscription.updated and customer.subscription.deleted so plan changes and cancellations stay in sync.
- Make the handler idempotent by storing the event ID, since Stripe can deliver the same event more than once.
Payment Links are the exception, because there is no client_reference_id unless you add it as a URL parameter. If your app updates late or not at all, "Stripe payment went through but your app did not update? Fix the webhook" walks through the usual causes.
## A worked example: choosing checkout for a booking SaaS
As an illustration, picture a made-up scheduling SaaS for dog groomers with two plans, a 14-day trial and a goal of launching in three weeks.
Week one is the product: calendars, bookings, reminders. Payments should not eat that week. So I would start with a Payment Link for each plan while the founder runs a small pre-sale, then switch to hosted Checkout in subscription mode once sign-up exists, with client_reference_id set to the team ID and the trial configured on the session.
Three months later, the founder wants the upgrade step inside the app because customers upgrade mid-booking. That is the moment to move to embedded Checkout, which is about a day of work, since the session code and webhooks stay the same. Only if the design team then asks for a custom summary that recalculates add-ons live would I move to the Payment Element with ui_mode set to elements.
Each step is small because the backend never changes. That is the real advantage of building on Checkout Sessions from the start: you can change how the page looks without rewriting how billing works.
In my packages, hosted or embedded Checkout with subscriptions and webhooks is part of the SaaS MVP from $1,200 over 21 days. A fully custom Payment Element checkout fits better in the Full SaaS Platform from $3,000, where there is room to test every state properly.
## The bottom line
Start with the hosted Checkout page unless you have a specific reason not to, move to the embedded form when the payment step needs to live inside your app, and save the Payment Element for flows where design genuinely drives revenue. Use Payment Links to test whether anyone will pay before you build anything. Whatever you choose, build it on Checkout Sessions, pin your API version, and grant access from webhooks rather than redirects.`,
  },
  {
    slug: 'openai-vs-claude-api-for-saas',
    title: 'OpenAI API vs Claude API for a SaaS: pricing, strengths, data policies and how to stay flexible',
    description: 'OpenAI API vs Claude API (plus Gemini) for adding AI to a SaaS: current per-token prices, data use policies, cost control and provider-agnostic code.',
    date: d,
    keywords: ['OpenAI API vs Claude API', 'Claude API pricing', 'OpenAI API pricing for SaaS', 'Gemini API vs OpenAI', 'LLM API for SaaS'],
    service: 'saas-mvp-development',
    shortAnswer: "Both the OpenAI API and the Claude API are strong enough for most SaaS features, and at the time of writing their mid-tier models cost a few dollars per million input tokens. Pick based on how each model performs on your own test prompts, then put a thin provider layer in your code so you can switch or mix models later.",
    takeaways: [
      'At the time of writing, OpenAI lists models from gpt-5-nano at $0.05 input and $0.40 output per million tokens up to gpt-5.5 at $5 and $30.',
      'At the time of writing, Anthropic lists Claude Haiku 5.5 at $0.10 input and $0.50 output per million tokens (prompts up to 100,000 tokens), Sonnet 5.5 at $2 and $10, and Opus 5.5 at $4 and $20.',
      'Google Gemini paid tiers do not use your content to improve Google products, but its free tier does, so never send customer data through a free key.',
      'Both OpenAI and Anthropic batch APIs cost half the standard price, which suits overnight summaries and bulk classification.',
      'A small provider interface in your server code is cheap insurance, because prices and model rankings change every few months.',
    ],
    faqs: [
      { q: 'Is the Claude API cheaper than the OpenAI API?', a: 'It depends on the model tier, since both companies sell cheap small models and expensive flagship ones, so compare the specific models you would use on the official pricing pages and on your own prompts.' },
      { q: 'Does OpenAI or Anthropic train on my API data?', a: 'OpenAI says API data is not used to train its models unless you opt in, and Anthropic commercial terms say it may not train models on customer content from its services.' },
      { q: 'Can I use both OpenAI and Claude in the same app?', a: 'Yes, many apps route simple tasks to a cheap model and harder ones to a stronger model, often from different providers, behind one internal interface.' },
      { q: 'Should I call the AI API from the browser?', a: 'No, keep API keys on the server, call the model from a server route, and enforce per-user limits there so nobody can run up your bill.' },
      { q: 'Can Thomas Osayi add AI features to my SaaS?', a: 'Yes, a single AI-powered workflow fits the MVP Starter from $250 over 7 days, and AI features inside a full product fit the SaaS MVP from $1,200 over 21 days.' },
    ],
    sources: [
      { title: 'API pricing', publisher: 'OpenAI', url: 'https://developers.openai.com/api/docs/pricing' },
      { title: 'Pricing', publisher: 'Anthropic (Claude Platform Docs)', url: 'https://platform.claude.com/en/docs/about-claude/pricing' },
      { title: 'Gemini Developer API pricing', publisher: 'Google', url: 'https://ai.google.dev/gemini-api/docs/pricing' },
      { title: 'Data controls in the OpenAI platform', publisher: 'OpenAI', url: 'https://developers.openai.com/api/docs/guides/your-data' },
      { title: 'Commercial Terms of Service', publisher: 'Anthropic', url: 'https://www.anthropic.com/legal/commercial-terms' },
    ],
    body: `Once founders decide to add AI to their product, the next question is almost always "OpenAI or Claude?" It is a fair question, and the honest answer is less dramatic than the online debates suggest. Both are excellent, both are priced in tiers, and the right choice depends more on your feature, your budget per user and how you handle customer data than on any leaderboard.
I wrote "How to add AI to your SaaS app: practical features, server routes, costs and guardrails" about what to build and how to wire it safely. This post is narrower: it compares the OpenAI API, the Anthropic Claude API and Google Gemini as a third option, with prices I checked on the official pages today, and shows how I structure code so the choice is never permanent.
## Which is better for a SaaS, the OpenAI API or the Claude API?
Neither is better across the board, so the best one for you is whichever performs better on twenty or thirty of your own real prompts at a price your margins can carry.
Benchmarks measure general ability. Your product needs one specific thing: summarizing support threads, drafting replies in a brand voice, pulling fields out of PDFs, answering questions over your data. Models that are close on a leaderboard can feel very different on that one task. One writes tighter summaries, another follows a JSON schema more reliably, another handles long documents better.
So I run a small bake-off before writing feature code:
- Collect 20 to 30 real inputs, including messy and edge cases.
- Write the prompt once and run it against two or three models from different providers.
- Score the outputs blind on what matters: accuracy, format, tone, length.
- Record tokens used per call, then multiply by expected volume.
This takes an afternoon and removes most of the guesswork. It also gives you a test set you can rerun every time a provider releases a new model, which happens often enough that it pays for itself.
## How much do OpenAI, Claude and Gemini cost per token?
At the time of writing, all three sell small models for well under a dollar per million input tokens and flagship models for a few dollars, with output tokens costing several times more than input.
Prices here are per million tokens, standard tier, as listed on the official pages on the day I wrote this:
- OpenAI: gpt-5-nano $0.05 input and $0.40 output, gpt-5.4-mini $0.75 and $4.50, gpt-5.4 $2.50 and $15, gpt-5.5 $5 and $30.
- Anthropic: Claude Haiku 5.5 $0.10 input and $0.50 output for prompts up to 100,000 tokens ($0.50 and $2.50 above that), Sonnet 5.5 $2 and $10, Opus 5.5 $4 and $20.
- Google: Gemini 3.5 Flash-Lite $0.30 input and $2.50 output, Gemini 3.6 and 3.8 Flash $0.75 and $3.75 through December 31, 2026, rising to $1.50 and $7.50 from January 1, 2027, and Gemini 3.1 Pro Preview $2 and $12 for prompts up to 200,000 tokens.
Two discounts matter for SaaS. OpenAI and Anthropic both price batch requests at half the standard rate. And all three discount cached input heavily, which helps when every request starts with the same long system prompt.
> Output tokens usually dominate the bill. Asking for a 150 word answer instead of a 600 word one often saves more than switching providers.
## How do the three providers compare for a SaaS?
Each provider has a sensible default model for SaaS work, and the differences that matter are ecosystem, limits and data terms more than raw quality.
### OpenAI API
Best for: teams that want the broadest ecosystem, lots of tutorials, and built-in tools such as file search, image input and realtime voice. Cost range: from $0.05 to $5 per million input tokens at the time of writing, depending on model. Pros: huge community, many SDKs and integrations, a wide model range from tiny to flagship. Cons: the model lineup changes often, so names in your code go stale quickly, and the number of options can make choosing slower.
### Anthropic Claude API
Best for: writing quality, long documents, careful instruction following and agent-style workflows with tool use. Cost range: from $0.10 to $4 per million input tokens across Haiku 5.5, Sonnet 5.5 and Opus 5.5 at the time of writing, with higher-priced models also listed. Pros: strong at long-form text and structured tool calls, prompt caching reads on Sonnet 5.5 and Opus 5.5 billed at 0.05 times the input price. Cons: fewer built-in extras than OpenAI, so some features such as image generation need another provider.
### Google Gemini API
Best for: very long inputs, video and audio, and teams already on Google Cloud or Firebase. Cost range: from $0.30 to $2 per million input tokens for the models above at the time of writing. Pros: competitive pricing, large context, a free tier for prototyping. Cons: the free tier uses your content to improve Google products, and announced Flash price increases mean you should re-check costs before budgeting next year.
## What does an AI feature actually cost per user?
Most single-request features cost a fraction of a cent per call, so the real risk is volume and runaway usage, not the price of one request.
Here is an illustration with made-up numbers. Say your feature summarizes a customer support thread. Each call sends about 2,000 input tokens (instructions plus the thread) and gets back about 500 output tokens. Using the standard prices above:
- Claude Haiku 5.5: about $0.0002 input plus $0.00025 output, roughly $0.0005 per summary.
- gpt-5.4-mini: about $0.0015 plus $0.00225, roughly $0.004 per summary.
- Claude Sonnet 5.5: about $0.004 plus $0.005, roughly $0.009 per summary.
If an active customer runs 300 summaries a month, that is about $0.14 on Haiku, $1.13 on gpt-5.4-mini and $2.70 on Sonnet. On a $29 a month plan, all three are affordable. On a free plan with thousands of users, the gap between them is your whole hosting budget.
That is why I estimate tokens per action and actions per user before choosing, and why I log real token counts from day one. Your estimate will be wrong in the first month, and the logs tell you by how much.
## What happens to your customers' data?
Both OpenAI and Anthropic say they do not train on business API data by default, but retention, free tiers and your own privacy policy still need attention.
What I verified today on the official pages:
- OpenAI states that data sent to the API is not used to train or improve its models unless you explicitly opt in. Abuse monitoring logs are kept for up to 30 days by default, and Zero Data Retention is available only to approved customers.
- Anthropic's Commercial Terms state that Anthropic may not train models on customer content from its services.
- Google's Gemini pricing page shows content used to improve its products on the free tier and not used on the paid tier.
For your product, that means three practical steps. Use paid keys for anything touching customer data. Update your privacy policy to name the AI provider as a subprocessor. And send the minimum: strip emails, phone numbers and IDs from prompts when the model does not need them. If you work with health or financial data, check whether the provider will sign the agreements your industry requires before you write any code. This is general information, not legal advice.
## How do you keep your AI code provider-agnostic?
Put every model call behind one small internal function with your own input and output types, so switching providers is a configuration change, not a rewrite.
The mistake I fix most often in AI-built apps is provider SDK calls scattered through components and API routes, each with its own prompt string. Switching models then means touching dozens of files. Instead, I create a single module, something like lib/ai.ts, that exposes functions named after what the product does: summarizeThread, draftReply, extractInvoiceFields. Inside, each function picks a model from config and calls the provider.
- Keep prompts in their own files with version numbers, so you can compare prompt v3 against v4.
- Define your own response types and validate model output against a schema before using it.
- Store the provider, model, token counts and latency for every call.
- Keep the model name in an environment variable or config table, not hard-coded.
Libraries such as the Vercel AI SDK give you a common interface across providers, which helps. But even with a library, your own thin layer is what lets you route cheap tasks to a small model and hard ones to a stronger model from a different company.
## How do you keep AI costs under control?
Cap usage per user, cache repeated prompts, batch anything that can wait, and use the smallest model that passes your test set.
The cost controls I add to every AI feature:
- Per-user and per-team limits enforced on the server, tied to the plan. Free users get a small daily allowance; paid plans get more.
- A hard monthly spending cap in the provider dashboard as a last line of defense.
- Prompt caching for the long fixed part of the prompt, which all three providers discount.
- Batch requests for work that does not need an instant answer, such as nightly digests, at half price on OpenAI and Anthropic.
- Maximum output length on every call.
- Model routing: try the small model first and escalate only when a check fails.
I also show usage in the admin panel. When the founder can see which customers and features spend the most, pricing decisions get much easier.
## Which should you choose for your product?
Choose by product type: OpenAI for broad multimodal features, Claude for writing-heavy and document-heavy features, and Gemini when long media inputs or Google Cloud integration matter most.
- A B2B tool that drafts emails, reports or summaries: start the bake-off with Claude Sonnet 5.5 and gpt-5.4-mini.
- A high-volume consumer feature on a free plan: start with the cheapest models, such as gpt-5-nano or Claude Haiku 5.5, and measure quality before moving up.
- An internal assistant over company data: Claude works well here. THG Brain, the internal data platform I built for The Hoop Gang, puts sales, email, ads, support and creator portal data in one place that the team queries from their own Claude. "How to connect Claude to your business data with MCP" explains that setup.
- A product with video or audio input: test Gemini alongside the others.
## The bottom line
OpenAI and Claude are both strong, fairly priced options for a SaaS, and Gemini is a real third choice. Test them on your own prompts, check today's prices on the official pages, use paid keys for customer data, and put a thin provider layer in your code. Then the decision you make this month is easy to revisit when prices or models change, which they will.`,
  },
  {
    slug: 'magic-link-vs-password-login',
    title: 'Magic link vs password login: passkeys, email codes and which sign-in to ship first',
    description: 'Magic link vs password login for a SaaS or app: passwords, magic links, email codes, passkeys and Google sign-in compared, with what NIST says and what to ship first.',
    date: d,
    keywords: ['magic link vs password login', 'magic link login problems', 'passkeys vs passwords', 'email OTP login', 'passwordless login for SaaS'],
    service: 'saas-mvp-development',
    shortAnswer: "Magic links remove password resets and weak passwords, but they fail when emails are slow, land in spam, get pre-clicked by security scanners or open in a different browser. For most MVPs I ship Google sign-in plus a six-digit email code, keep passwords optional, and add passkeys once people are logging in regularly.",
    takeaways: [
      'Magic links trade password problems for email problems: deliverability, link scanners, in-app browsers and device switching.',
      'Email one-time codes keep the passwordless benefit but let the user finish sign-in in the same browser tab, which avoids most magic link failures.',
      'NIST SP 800-63B-4 sets a 15 character minimum for passwords used alone, bans composition rules and forced periodic changes, and requires checking new passwords against breached lists.',
      'The FIDO Alliance describes passkeys as phishing-resistant credentials that can sync across a user\'s devices, which makes them the strongest option to add once you have regular users.',
      'B2B products should plan for Google and Microsoft sign-in early, because work accounts are how teams expect to log in.',
    ],
    faqs: [
      { q: 'Are magic links more secure than passwords?', a: 'They avoid weak and reused passwords, but anyone with access to the email inbox can sign in, so their security is roughly the security of the user\'s email account.' },
      { q: 'Why do magic links stop working for some users?', a: 'Common causes are email security scanners clicking the link before the user does, links opening inside an email app\'s built-in browser, links expiring while the email sits in spam, and users opening the email on a different device.' },
      { q: 'Should I use magic links or email codes?', a: 'For most apps I prefer a six-digit email code with a short expiry, because the user types it into the same tab they started in and scanners cannot use it up.' },
      { q: 'Are passkeys ready for a small app?', a: 'Yes, major platforms and several auth providers support them, but I add them as an extra option alongside email or Google sign-in rather than as the only way in.' },
      { q: 'Can Thomas Osayi set up login for my app?', a: 'Yes, authentication with Google sign-in, email codes and role-based access is included in the SaaS MVP package from $1,200 over about 21 days.' },
    ],
    sources: [
      { title: 'NIST SP 800-63B-4: Authenticators and verifiers', publisher: 'NIST', url: 'https://pages.nist.gov/800-63-4/sp800-63b/authenticators' },
      { title: 'Passkeys', publisher: 'FIDO Alliance', url: 'https://fidoalliance.org/passkeys/' },
    ],
    body: `Login screens look like a solved problem until you are the one choosing what goes on yours. Passwords feel old. Magic links feel modern. Passkeys feel like the future. Google sign-in feels like cheating. And every choice changes your support inbox: forgotten passwords, emails that never arrive, users locked out after a new phone.
I have built sign-in flows for SaaS products, client portals and creator platforms, and my view is simple: the best login is the one your specific users finish on the first try. This post compares passwords, magic links, email one-time codes, passkeys and Google sign-in, explains what actually breaks with magic links, and ends with what I ship first for B2B and consumer products.
## Is a magic link better than a password?
A magic link is better than a password for users who forget passwords and check email on the same device, and worse for anyone whose email is slow, filtered or on another device.
The appeal is real. No password to forget means no reset flow, no weak passwords like Summer2026!, and no reused passwords leaked from another site. The user types an email, clicks a link and is in.
The cost is that you have moved the whole login onto email delivery. If the email takes two minutes, the user waits two minutes. If it lands in spam, they think your app is broken. If they requested it on a laptop and open it on their phone, they are now signed in on the wrong device. Each of these is small, but at the login screen, small problems become lost users.
Security also moves. A magic link is only as strong as the user's inbox. That is often fine, since most password reset flows already trust the inbox, but it is not stronger than a good password plus a second factor.
So "better" depends on your users. For an internal tool used weekly, magic links are lovely. For a consumer app where people sign in on phones inside other apps, they cause real pain.
## How do the five login options compare?
Each option trades convenience for a different failure mode, so I pick based on who signs in, how often and on what device.
### Passwords
Best for: users who expect them, products with offline or shared-device use. Pros: familiar, works without email delivery, works in any browser. Cons: reset flows, weak and reused passwords, and you must store hashes properly and check new passwords against breach lists.
### Magic links
Best for: tools used occasionally on the same device as email, such as dashboards checked once a week. Pros: no passwords, simple screen. Cons: depends on email speed and spam filters, breaks in in-app browsers and across devices, and links can be consumed by scanners.
### Email one-time codes
Best for: most passwordless MVPs. Pros: same benefit as magic links, but the user types a six-digit code into the tab they started in, so device and browser problems mostly disappear. Cons: still depends on email delivery, and codes need rate limits and short expiry.
### Passkeys
Best for: returning users on modern phones and laptops. Pros: phishing-resistant, nothing to type, fast. Cons: account recovery still needs a fallback, and some users are confused the first time they see the prompt.
### Google sign-in and other social logins
Best for: consumer apps and B2B products used by teams on Google Workspace or Microsoft 365. Pros: one tap, no email delivery, the provider handles security. Cons: users who signed up with email and later click Google can end up with two accounts unless you link them by verified email.
## Why do magic links fail in real life?
Magic links usually fail for four reasons: slow or filtered email, security scanners that open links automatically, email apps that open links in their own browser, and users switching devices.
The scanner problem surprises people. Many company email systems open every link in an incoming message to check it for malware. If your magic link is single-use and the scanner opens it first, the token is spent before the user clicks, and they see "This link has expired". The fix is to make the link open a page with a "Sign in" button, and only consume the token when that button is pressed.
In-app browsers are the second trap. When someone taps your link inside a mail app or a social app, it may open in that app's built-in browser, not Safari or Chrome. They sign in there, close it, open your site in their normal browser, and they are signed out again. Some auth flows also break because the original browser stored a code verifier the in-app browser does not have.
Then there is device switching: requested on a laptop, opened on a phone. And deliverability: if your sending domain lacks SPF, DKIM and DMARC records, login emails go to spam. I compared email providers in "Resend vs SendGrid vs Postmark: transactional email for your AI-built app" for this reason.
> If you keep magic links, add a "Use a code instead" option on the same screen. It rescues most of the users the link would have lost.
## What does NIST say about passwords and email codes?
The current NIST guidance, SP 800-63B-4, says passwords used alone must be at least 15 characters, bans composition rules and forced periodic changes, and says email must not be used for out-of-band authentication.
NIST writes these rules for US federal systems, so they are not a law for your startup, but they are the most widely used benchmark and they line up with what works in practice. The points I apply to every app:
- Minimum length of 15 characters for passwords used as the only factor, or at least 8 when the password is one part of multi-factor login.
- Allow at least 64 characters, so password managers and passphrases work.
- No rules like "one uppercase, one number, one symbol". NIST says other composition requirements shall not be imposed.
- No forced password changes every 90 days. Force a change only when there is evidence of compromise.
- Check new passwords against lists of common and breached passwords, and tell the user why one was rejected.
On email, the document says email shall not be used for out-of-band authentication, while still allowing email confirmation codes for things like verifying an address or recovery. In plain terms, an email code is fine as a login method for most commercial apps, but it is not a strong second factor. For the out-of-band secrets it does allow, NIST uses at least six digits and a 10 minute expiry, which is a sensible benchmark for email codes too.
## Are passkeys ready for an MVP?
Passkeys are ready as an additional sign-in option for an MVP, but I do not make them the only way in until the product has users who log in regularly.
The FIDO Alliance describes a passkey as a credential based on FIDO standards, stored on a phone or computer, that is phishing-resistant and can sync across a user's devices or stay bound to one device. The phishing resistance is the big deal: a passkey only works on the real domain, so a fake login page cannot capture anything useful. The FIDO Alliance also cites a 2024 survey it commissioned in which 53% of people reported enabling passkeys on at least one account.
The practical issues in a small product:
- Recovery: if a user loses every device and their passkey did not sync, you still need email or another way back in.
- First-time confusion: the system prompt looks different on each platform, so the button text and a one-line explanation matter.
- Testing: you need to test on real phones and laptops, not just one browser.
My pattern is to let people sign up with Google or an email code, then offer "Add a passkey for faster sign-in" after their second or third visit, when they already trust the product.
## What should a B2B SaaS ship first?
For a B2B SaaS I ship Google sign-in, Microsoft sign-in if the customers use Microsoft 365, and an email code fallback, then add passkeys and single sign-on as customers ask.
Business users sign in from work accounts, often on managed laptops with strict email filtering. That makes magic links risky (scanners again) and makes Google or Microsoft sign-in feel natural. It also makes team management easier, because the email domain tells you which company the user belongs to.
Plan for two things early, even if you do not build them yet. First, organizations: users belong to teams, and roles decide what they can do. Second, enterprise single sign-on through SAML or OIDC, which larger customers will eventually require. Choosing an auth provider that supports both later saves a painful migration. Guardian MindCare, a therapy practice platform I built, has five roles (therapists, supervisors, trainees, clients and admins), and the sign-in method mattered less than getting each role's access right after sign-in.
## What should a consumer app ship first?
For a consumer app I ship Google sign-in and Sign in with Apple where relevant, plus email codes, and skip passwords unless the audience expects them.
Consumers sign in on phones, often by tapping a link inside another app. That is where magic links break most, and where one-tap social sign-in shines. Email codes cover people who do not want to connect a social account.
The TheHoopGang creator portal is a good example of the audience: creators applying from their phones, many of them arriving from social media links, who need to get to their dashboard quickly.
![The creator sign-in screen on the TheHoopGang creator portal](/shots/hoopgang-login.jpg)
For audiences like that, every extra step at the login screen costs sign-ups. Keep the screen to one email field and one or two big provider buttons, remember the device for 30 days, and make the error messages specific: "We sent a code to jo@example.com, check spam if it does not arrive in a minute" beats "Something went wrong".
## How much work is each login option to build?
With a hosted auth provider, any of these options is a configuration choice plus a day or two of screens, while building them yourself adds days of security-sensitive work.
Clerk, Supabase Auth, Firebase Auth and Better Auth all support some mix of email codes or magic links, social sign-in and passkeys, with different pricing and trade-offs. I compared them in "Clerk vs Supabase Auth vs Firebase Auth for a SaaS MVP: cost, trade-offs and picks". Whichever you pick, budget time for the parts providers do not decide for you:
- Account linking when the same email signs in with Google and with a code.
- Rate limits on code and link requests per email and per IP.
- A clear expired-code screen with a one-tap resend.
- Session length, remember-device behavior and sign-out on all devices.
- Logging sign-ins so you can answer "I never logged in from there" support tickets.
In my packages, login with Google sign-in, email codes and roles is part of the SaaS MVP from $1,200 over about 21 days, and the MVP Starter from $250 includes a simple sign-in for its one workflow.
## The bottom line
Magic links are not wrong, but they move your login onto email delivery and break in predictable ways. For most products I ship Google sign-in plus email codes, follow NIST on passwords if I offer them at all, and add passkeys once users return regularly. Pick the method your users can finish on the first try, then make every failure message tell them exactly what to do next.`,
  },
  {
    slug: 'stripe-failed-payments-dunning',
    title: 'Stripe failed payment retries for SaaS: Smart Retries, dunning emails and grace periods',
    description: 'Stripe failed payment retries for a SaaS: Smart Retries defaults, hard declines, past_due vs unpaid vs canceled, recovery emails, webhooks and an in-app grace period.',
    date: d,
    keywords: ['Stripe failed payment retries', 'Stripe dunning', 'Stripe Smart Retries', 'invoice.payment_failed webhook', 'Stripe past_due grace period'],
    service: 'saas-mvp-development',
    shortAnswer: "Stripe retries failed subscription payments automatically with Smart Retries, which new accounts get by default with up to 8 retries within 2 weeks at the time of writing. Turn on the failed payment and expiring card emails, choose what happens when retries run out, and handle invoice.payment_failed in your app to show a banner and a short grace period instead of locking users out on the first failure.",
    takeaways: [
      'Stripe documents that new accounts get Smart Retries by default, configured for up to 8 retries within 2 weeks, and you can choose a window from 1 week to 2 months.',
      'Hard declines such as lost_card, stolen_card or incorrect_number are not retried until the customer adds a new payment method.',
      'When retries run out, a subscription can be canceled, marked unpaid, left past_due or paused, and that choice decides what your app should do.',
      'Stripe can email customers after each failed card payment and one month before a card expires, with a link to update the payment method.',
      'Your app should treat past_due as a warning state with a visible banner, not an instant lockout.',
    ],
    faqs: [
      { q: 'How many times does Stripe retry a failed payment?', a: 'With Smart Retries you choose the number of retries and a window of 1 week, 2 weeks, 3 weeks, 1 month or 2 months, and Stripe documents a default of up to 8 retries within 2 weeks for new accounts.' },
      { q: 'What is the difference between past_due and unpaid in Stripe?', a: 'A past_due subscription has a failed invoice that Stripe is still trying to collect, while unpaid is a state you can choose for after retries end, where new invoices stay in draft until the customer pays.' },
      { q: 'Which webhook tells me a subscription payment failed?', a: 'Listen for invoice.payment_failed, which includes an attempt_count, and also customer.subscription.updated so your app sees the status change to past_due or beyond.' },
      { q: 'Should I cancel a subscription after the first failed payment?', a: 'No, most first failures are temporary, so let retries and emails run while the customer keeps access with a clear warning, and restrict access only after a grace period.' },
      { q: 'Can Thomas Osayi set up dunning in my Stripe SaaS?', a: 'Yes, failed payment handling, webhooks and in-app billing banners fit the Fix Plus Features package from $200 for an existing app, or are part of the SaaS MVP from $1,200 for a new build.' },
    ],
    sources: [
      { title: 'Automate payment retries (Smart Retries)', publisher: 'Stripe Docs', url: 'https://docs.stripe.com/billing/revenue-recovery/smart-retries' },
      { title: 'Automate customer emails', publisher: 'Stripe Docs', url: 'https://docs.stripe.com/billing/revenue-recovery/customer-emails' },
      { title: 'Revenue recovery', publisher: 'Stripe Docs', url: 'https://docs.stripe.com/billing/revenue-recovery' },
    ],
    body: `A subscription business loses customers in two ways. Some decide to leave. Others never decide anything: their card expires, their bank flags a charge, or they hit a credit limit for a day, and the subscription quietly dies. That second kind, involuntary churn, is the cheapest churn to fix, because the customer still wants your product.
Dunning is the name for the process that catches it: retrying failed payments, emailing the customer, and handling the gap in your app. Stripe does much of it for you if you turn the right settings on. This post covers how Stripe retries payments, which failures it will not retry, what to do when retries run out, and how I build the in-app side so customers fix their card instead of churning.
## How does Stripe retry a failed subscription payment?
When a renewal charge fails, Stripe marks the invoice as unpaid, moves the subscription to past_due, and schedules more attempts according to your retry settings.
The flow looks like this:
- The renewal invoice is created and Stripe tries the payment method on file.
- The charge fails. Stripe sends an invoice.payment_failed event with attempt_count set to 1, and the subscription status becomes past_due.
- Stripe schedules the next attempt. The invoice's next_payment_attempt field shows when.
- Each further failure sends another invoice.payment_failed with a higher attempt_count.
- If a retry succeeds, the invoice is paid and the subscription returns to active.
- If every retry fails, the subscription moves to whatever end state you chose.
One detail trips up custom billing pages. When retrying, Stripe uses the subscription's default payment method first, then the subscription's default source, then the customer's default payment method. Stripe's docs warn that if a subscription has its own default_payment_method and you only update the customer's default, Stripe keeps retrying the old card on the subscription. If you build your own "update card" screen, update the field where the payment failed.
## What are the default Smart Retries settings, and should you change them?
Stripe's docs say new accounts get Smart Retries by default, configured for up to 8 retries within 2 weeks, and that default is a sensible place to start for most SaaS products.
Smart Retries uses Stripe's model to pick when to retry, based on signals such as how many devices have recently used the card and the best time of day for certain card types. You control the number of retries and the maximum window, which can be 1 week, 2 weeks, 3 weeks, 1 month or 2 months, in the Dashboard under Billing, then Revenue recovery, then Retries.
The alternative is a custom schedule, where you turn Smart Retries off and set up to three retries, each a set number of days after the previous one. I only use custom schedules when a business has a reason, such as charging around a known payday.
How I think about the window:
- Monthly plans under about $100: 2 weeks is fine. Longer windows mean longer periods of free access.
- Annual or high-value plans: a longer window, such as 3 weeks or 1 month, is worth it, because one recovered payment is worth a lot.
- Usage-based plans: shorter windows limit how much unpaid usage builds up.
Stripe's automations feature also lets you set different retry policies for different customer segments if one rule does not fit everyone.
## Which failed payments will Stripe not retry?
Stripe will not actually charge again after a hard decline, such as a lost, stolen or incorrect card, until the customer adds a new payment method.
At the time of writing, Stripe lists these hard decline codes: incorrect_number, lost_card, pickup_card, stolen_card, revocation_of_authorization, revocation_of_all_authorizations, authentication_required, highest_risk_level and transaction_not_allowed. For these, retries stay scheduled and attempt_count keeps going up, but no charge happens until a new payment method appears.
Stripe also does not retry when there is no payment method at all, for India-issued cards, for disconnected Connect accounts, or for payment methods that do not support automatic retries, such as Cash App Pay and Amazon Pay. For those methods, Stripe makes one attempt and then moves straight to your end state, which can surprise you if you assumed two weeks of retries.
This is why emails and in-app messages matter so much. For a soft decline like insufficient funds, waiting often works. For a hard decline, nothing happens until the customer acts, so your job is to reach them fast with a direct link to update their card.
> Read the decline code in your invoice.payment_failed handler. A hard decline deserves an immediate, clear in-app message; a soft decline can wait for the next retry.
## What should happen when all retries fail?
You choose one of four outcomes in Stripe: cancel the subscription, mark it unpaid, leave it past_due, or pause it if it is eligible.
Here is how each one behaves according to Stripe's docs, and when I use it:
- Cancel the subscription: the status becomes canceled at the end of the retry window. Simple and clean. Good for self-serve products where a returning customer can just subscribe again.
- Mark as unpaid: the status becomes unpaid, and new invoices keep being created but stay in draft. Good when you want to keep the subscription record and let the customer reactivate by paying.
- Leave as past_due: the subscription stays past_due and new invoices keep charging on your retry settings. I rarely use this for self-serve SaaS, because access gets murky.
- Pause the subscription: for eligible subscriptions, Stripe stops creating new invoices until it resumes. Useful for products where pausing feels kinder than canceling.
For most early SaaS products I pick cancel or unpaid. Whatever you choose, make your app read the subscription status from webhooks and react to it, rather than guessing from dates.
## Which customer emails should you turn on?
Turn on failed payment emails and expiring card emails at minimum, because both link the customer straight to a page where they can update their payment method.
Stripe's customer emails live in the Dashboard under the revenue recovery and billing settings. The ones that matter for dunning:
- Send emails when card payments fail: Stripe emails the customer after each failed payment with a link to update their payment method.
- Send emails about expiring cards: sent one month before the default card expires.
- Payment confirmation emails: for payments that need 3D Secure, Stripe can email a hosted link so the customer can confirm.
The update link can point to the Stripe-hosted page or your own billing page. Stripe notes that the hosted link stops working if the subscription becomes canceled, incomplete_expired or unpaid, so do not rely on old emails after the retry window ends. Your own billing page, or the customer portal from "Stripe customer portal for a SaaS MVP: setup, plan switching, cancellations and webhooks", is the durable destination.
Two practical tips. Set your branding in Stripe so these emails look like they come from your product. And send a short email of your own on the first failure if your product has a distinct voice, because a personal note often gets read when a generic receipt-style email does not.
## How should your app handle invoice.payment_failed and past_due?
Your app should listen for invoice.payment_failed and customer.subscription.updated, store the subscription status, and change what the user sees based on that status.
The events I handle for dunning:
- invoice.payment_failed: record the attempt count and decline code, and flag the team as having a billing problem.
- customer.subscription.updated: store the new status, whether past_due, unpaid, paused or back to active.
- invoice.paid: clear the billing flag and hide the banner.
- customer.subscription.deleted: end access according to your rules.
Every handler should verify the Stripe signature with the raw body and be idempotent, storing processed event IDs, because events can arrive twice or out of order. When order matters, fetch the current subscription from Stripe instead of trusting the payload. If events seem to vanish, "Stripe payment went through but your app did not update? Fix the webhook" covers the usual causes, from the wrong signing secret to body parsing that breaks signature checks.
Store status on the team or account record, not only on the user, so every member sees the same state.
## How do you build an in-app grace period?
Keep full access while the subscription is past_due, show a persistent banner with a one-click fix, and restrict access only after the retry window ends.
The pattern I use has three stages:
- Warning (past_due, first days): everything works. A banner at the top reads something like "Your last payment failed. Update your card to keep your account active." The button goes to the customer portal or billing page. Only admins or billing owners see the button; other team members see a softer note.
- Urgent (past_due, last few days of the window): the banner turns red and names the date access will change. Send one more email from your app.
- Restricted (canceled or unpaid): the user can sign in, see and export their data, and pay, but cannot create new work. Never delete data on the same day.
Read-only access matters. Customers who can still see their data are far more likely to come back and pay than customers who hit a blank wall.
## A worked example: dunning for a small B2B SaaS
As an illustration, take a made-up invoicing SaaS with 200 customers on a $49 monthly plan.
Setup takes about a day. In Stripe, I keep Smart Retries at 8 retries within 2 weeks, set the end state to cancel, and turn on failed payment and expiring card emails with branding. In the app, I add a billing_status field on the team, handlers for the four events above, and the three-stage banner. The restricted state allows sign-in, viewing and exporting, and blocks creating new invoices.
Then I add one admin view: a list of teams with past_due status, attempt count, decline code and last email sent. That lets the founder personally email the five biggest accounts in trouble each week, which often recovers more than any automation.
For an existing app, this kind of fix fits the Fix Plus Features package from $200 over 5 days. In a new build, it is part of the SaaS MVP from $1,200.
## The bottom line
Failed payments are the easiest churn to recover. Keep Stripe's Smart Retries default, turn on failed payment and expiring card emails, choose a clear end state, and handle invoice.payment_failed and subscription updates in your app. Give customers a grace period with a visible banner and a one-click fix, and keep their data readable after access ends. Most customers whose card fails still want your product, so make paying again the easiest thing on the screen.`,
  },
  {
    slug: 'saas-data-export-feature',
    title: 'How to add data export to a SaaS app: CSV and JSON, background jobs, permissions and security',
    description: 'How to add data export to a SaaS app: CSV vs JSON, instant vs background export jobs, signed download URLs, permissions, audit logs and CSV injection protection.',
    date: d,
    keywords: ['how to add data export to a SaaS app', 'SaaS CSV export', 'export data to CSV in a web app', 'GDPR data portability export', 'CSV injection prevention'],
    service: 'saas-mvp-development',
    shortAnswer: "Add data export by offering CSV for anything people will open in a spreadsheet and JSON for full account exports, running small exports instantly and large ones as background jobs that save a file to storage and email a short-lived signed link. Limit who can export, log every export, and escape cells that start with formula characters to prevent CSV injection.",
    takeaways: [
      'Data export is a trust and sales feature: customers and procurement teams want to know they can leave with their data.',
      'GDPR Article 20 gives people the right to receive personal data they provided in a structured, commonly used and machine-readable format, where processing is based on consent or contract and automated.',
      'Small filtered exports can stream straight to the browser; full account exports should run as background jobs with a signed, expiring download link.',
      'OWASP lists =, +, -, @, tab, carriage return and line feed as characters that can start a formula, so exported cells beginning with them need escaping.',
      'Exports should respect the same roles as the rest of the app and be recorded in your audit log.',
    ],
    faqs: [
      { q: 'Should my SaaS export CSV or JSON?', a: 'Offer CSV for lists people will open in Excel or Google Sheets, and JSON for complete account exports or anything with nested data that another system will import.' },
      { q: 'Does GDPR require a data export button?', a: 'GDPR requires providing certain personal data in a structured, machine-readable format on request, which you can handle manually, but a self-serve export makes those requests quick and consistent; this is general information, not legal advice.' },
      { q: 'How do I export a large amount of data without timeouts?', a: 'Run the export as a background job that writes the file to storage in batches, then email or show the user a signed download link that expires after a short time.' },
      { q: 'What is CSV injection?', a: 'It is when a cell value starting with a character like = or + is treated as a formula when the exported file is opened in a spreadsheet, which attackers can abuse through data they entered into your app.' },
      { q: 'Can Thomas Osayi add export features to my app?', a: 'Yes, a CSV export with permissions and logging fits the Fix Plus Features package from $200 for an existing app, and full account exports fit naturally into the SaaS MVP or Full SaaS Platform builds.' },
    ],
    sources: [
      { title: 'Article 20 GDPR: Right to data portability', publisher: 'legislation.gov.uk (Regulation (EU) 2016/679 as adopted)', url: 'https://www.legislation.gov.uk/eur/2016/679/article/20/adopted' },
      { title: 'The right to data portability (Article 20 of the GDPR)', publisher: 'Data Protection Commission (Ireland)', url: 'https://dataprotection.ie/en/individuals/know-your-rights/right-data-portability-article-20-gdpr' },
      { title: 'CSV Injection', publisher: 'OWASP', url: 'https://community.owasp.org/attacks/CSV_Injection' },
    ],
    body: `Sooner or later a customer asks for an export. Sometimes it is a manager who wants last quarter's numbers in a spreadsheet. Sometimes it is a procurement checklist with a line that reads "Can we export all our data if we leave?" And sometimes it is a formal request under privacy law. If the answer is "email us and we will run a script", you have a support task that grows with every customer.
A good export feature is not hard to build, but the naive version fails in predictable ways: timeouts on big accounts, files anyone can download, and spreadsheets that run formulas hidden in user data. This post covers why customers ask for exports, what GDPR data portability actually says, how I choose formats, when to use background jobs, and how to keep exports secure.
## Why do SaaS customers ask for data export?
Customers ask for export because they want to analyze data in their own tools, share it with people who do not use your app, and know they will not be locked in.
The reasons I hear most:
- Reporting: finance and leadership live in spreadsheets, and your dashboard will never have every chart they want.
- Sharing: accountants, investors and partners need numbers without a login.
- Migration and backup: teams want a copy in case they switch tools or something goes wrong.
- Procurement: larger customers check for export during security and vendor reviews, often as a yes or no question.
- Privacy requests: individuals asking for a copy of their personal data.
Export also builds trust in the product itself. Take an attribution product such as SQWAD, where brands see revenue traced back to individual creators and videos. Numbers like that inevitably end up in board decks and budget meetings, and customers want to pull them into their own spreadsheets rather than screenshot a dashboard.
![SQWAD revenue attribution page: every Meta ad traced to the creator and video](/shots/sqwad-creator-revenue-attribution.jpg)
The first version of export does not need to be fancy. A "Download CSV" button on your main tables solves most requests. The full account export can come later, once a customer or a privacy request needs it.
## What does GDPR data portability actually require?
GDPR Article 20 gives people the right to receive personal data they provided to you in a structured, commonly used and machine-readable format, and to have it sent to another controller where technically feasible.
The text applies when two things are true: the processing is based on consent or a contract, and it is carried out by automated means. Ireland's Data Protection Commission summarizes the scope as personal data the individual supplied, with the limit that it should not affect the rights and freedoms of others. Data counts as machine-readable if a computer can easily process it, which is why CSV and JSON are the usual answers and a PDF report is not.
What this means for a SaaS in practice:
- You need a reliable way to produce one person's data, not just a whole team's data.
- The format should be something other software can import.
- Be careful with data about other people inside an export, such as comments written by teammates.
- Most SaaS companies are processors for their business customers' data, so the customer usually handles requests from their own end users, and your export tools help them do it.
A self-serve export is not strictly required, since you can answer requests manually, but once requests start arriving it saves real time. This is general information, not legal advice, so check your obligations with a lawyer for your situation.
## CSV, JSON or both: which formats should you offer?
Offer CSV for flat lists that people open in spreadsheets, and JSON for full account exports and anything nested that another system will import.
### CSV
Best for: tables such as customers, orders, invoices, bookings and activity. Pros: opens in Excel, Google Sheets and Numbers, easy for non-technical users. Cons: flat only, so nested data like line items needs either a separate file or repeated rows, and spreadsheet apps can misread dates, leading zeros and long numbers.
### JSON
Best for: complete exports, migrations and developer customers. Pros: keeps nesting and types, easy for scripts to import. Cons: useless to most non-technical people without a tool.
### What I usually ship
A CSV button on each main list view that respects the current filters, plus a full account export as a zip containing one CSV per table and a JSON file with everything. Some practical details:
- Write CSVs in UTF-8 with a byte order mark, so Excel shows accented names correctly.
- Use ISO dates such as 2026-12-07 and include the time zone.
- Use clear column headers, not database column names.
- Keep IDs as text so spreadsheets do not mangle them.
## Should exports run instantly or as a background job?
Run small, filtered exports instantly and stream them to the browser, and run anything large or account-wide as a background job.
An instant export works when the result is small: a filtered table with a few thousand rows. The request queries the data in pages and streams rows into the response, so memory stays flat and the download starts immediately.
Full account exports are different. They touch every table, can take minutes, and will hit serverless time limits. On platforms like Vercel, a function that runs too long simply stops, and the user gets a broken file. So I move those into a job:
- The user clicks "Export all data". The app creates an export record with status queued and returns at once.
- A worker or queue processes the export in batches, writes each file, zips them, and uploads the zip to storage.
- The record moves to ready, with a file path and an expiry time.
- The user gets an email and an in-app notification with a download link.
Show export history on the settings page with status and timestamps, so users are not left wondering whether anything happened. Limit how often one account can run a full export, such as once an hour, because each one is real work for your database.
## How do you deliver large exports safely?
Store export files in private storage and give users a signed URL that expires after a short time, never a public link.
A signed URL is a link that includes a cryptographic signature and an expiry, generated by your storage provider (S3, Google Cloud Storage, Firebase Storage, Supabase Storage and Vercel Blob all offer some form of private access). Anyone with the link can download until it expires, so keep the window short:
- Generate the signed link when the user clicks download, not when the email is sent. The email links to your app, the app checks the user is signed in and allowed, and then redirects to a fresh link that lasts a few minutes.
- Delete export files after a set period, such as 7 days, with a scheduled cleanup job.
- Never put export files in a public bucket or use guessable file names.
- Store files per account in separate paths so a bug in one place cannot expose another account's export.
> Treat an export file like a database backup, because that is what it is. If it would be a disaster in a stranger's inbox, it should never have a permanent link.
## Who should be allowed to export what?
Exports should follow the same permissions as the rest of the app, and full account exports should be limited to owners or admins.
The most common export bug I find is an endpoint that checks the user is signed in but not what they are allowed to see. A member who can only view their own projects should not be able to export the whole team's data by calling the export URL directly. The query behind an export must apply the same filters and role checks as the screen it comes from.
A permission setup that works for most products:
- Members can export what they can already see, with their current filters.
- Admins can export everything in the team.
- Only owners can request a full account export.
- Sensitive fields, such as internal notes or payment details, are excluded unless a specific permission allows them.
If your roles are not well defined yet, "Roles and permissions in a SaaS app: a practical guide for founders" walks through setting them up. Exports often expose a weak permission model, so they are a good test of it.
## What is CSV injection and how do you prevent it?
CSV injection happens when a cell in an exported file starts with a character that spreadsheet software treats as a formula, letting data typed into your app run as a formula on someone else's computer.
Imagine a customer name field where someone enters a value starting with an equals sign followed by a formula. Your app stores it as text. When an admin exports customers and opens the file in a spreadsheet, the app may treat that cell as a formula. Depending on the software and settings, that can mean misleading values, links that leak data, or worse.
OWASP's CSV Injection page lists the characters to watch: equals, plus, minus and at sign, plus tab, carriage return and line feed, and their full-width variants. Its guidance is to make sure no cell begins with them in a way a spreadsheet will execute. The approach it currently describes is prefixing such cells so the spreadsheet treats them as text, with an example that puts a tab character inside the quoted field, and it notes that the prefix stays in the data and can affect programmatic imports.
In practice, my export code:
- Quotes every field and escapes double quotes inside values.
- Prefixes any cell that starts with one of those characters, using one shared helper so no export forgets it.
- Leaves JSON exports untouched, since JSON is not opened as a spreadsheet.
## Should exports be recorded in your audit log?
Yes, every export should create an audit log entry with who exported, what they exported, the filters used and when.
An export is the moment data leaves your app in bulk. If a customer ever asks "who downloaded our client list last month?", you want a precise answer. Log the user, the team, the export type, filters, row count, file size and the IP address, and log each download of a ready file separately from the request that created it.
"Audit logs for a SaaS app: what to record, the schema, retention and who can see them" covers the table design. For exports, I also show admins a simple export history so they can see activity without contacting support.
As an illustration of effort: a CSV button on two or three tables with permission checks, injection protection and logging is a day or two of work, which fits the Fix Plus Features package from $200 for an existing app. A full account export with background jobs, signed links, cleanup and history is closer to three to five days, which fits inside a SaaS MVP from $1,200 or a Full SaaS Platform from $3,000.
## The bottom line
Data export is a trust feature that also wins deals. Start with a CSV button on your main tables, add a background full account export when customers or privacy requests need it, deliver files through short-lived signed links, apply the same permissions as the rest of the app, escape formula characters, and log every export. Done this way, export stops being a support task and becomes something you can point to in every sales conversation.`,
  },
];
