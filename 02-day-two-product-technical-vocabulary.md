# Day 2: The Words in Your Meetings

## Why this matters

Yesterday covered how work gets organized. Today covers the words people use to describe the
product itself and the state it is in. These are the words that appear in strategy
discussions, in roadmap arguments, and in the sentence "we cannot do that because of tech
debt."

This vocabulary is the highest priority in the entire program, because it is the vocabulary
you are excluded from most often. A designer who does not know what *white-label* means
cannot participate in the decision about whether the product should be one.

Still no terminal today. That starts tomorrow.

## Learning objectives

By the end of today you will be able to:

1. Explain what white-label means and identify whether your own product is one
2. Explain tech debt to a non-technical person, using an analogy that is not "debt"
3. Tell the difference between a platform, a product, and a feature in your own company
4. Read a sentence like "the third-party integration has a 99.5 percent SLA" and understand
   every word
5. Recognize when someone is using a technical word to end a conversation rather than to
   describe something

## Terms introduced today

### `white-label`

**In plain words.** A product built by one company, then rebranded and sold as if it belongs
to another. The buyer puts their logo, colors, and domain on it; the underlying software is
the same.

**Example.** An insurance marketplace builds a quote-and-buy flow, then sells it to a bank.
Customers see the bank's brand, the bank's colors, and `insurance.bank.example`. The engine
underneath is the marketplace's.

**Why a designer cares.** White-label is a design constraint before it is a business model.
It means your design system cannot hardcode a single brand. Every color, logo, font, and
piece of copy has to be swappable, which is exactly why design tokens and theming exist.

### `design token`

**In plain words.** A named, reusable value — a color, a spacing amount, a font size — stored
once and referenced everywhere, instead of hardcoded in each place it is used. Changing the
token changes every place that uses it.

**Example.** `color-brand-primary` is a token. Today it might resolve to a specific blue for
one white-label partner and a specific green for another; the component code never hardcodes
either color, it just asks for `color-brand-primary`.

**Why a designer cares.** Design tokens are what make white-labeling and theming possible at
all. Without them, "swap the brand colors" means hunting down every hardcoded value in the
codebase by hand. **Do not confuse this with the `token` you will meet on day 7** — that one
means a piece of data proving who you are (an auth token). Same word, two unrelated meanings:
this one is a design value, day 7's is a credential.

### `multi-tenant`

**In plain words.** One running copy of the software serving many separate customers, with
each customer's data walled off from the others.

**Example.** One deployment of the partner portal serves 300 different insurance agencies.
Each agency sees only its own policies, but there is only one system running.

**Why a designer cares.** It explains why "can we just change this for one partner?" is
usually a hard question. In a multi-tenant system, one change touches everyone unless it was
designed to be configurable.

### `tenant`

**In plain words.** One customer organization inside a multi-tenant system.

**Example.** Each partner agency is a tenant. Their users, their branding, and their data
belong to that tenant.

**Why a designer cares.** When you design settings screens, you are usually designing at one
of three levels: the tenant, the user, or the whole system. Confusing them produces
settings that do not work.

### `platform`

**In plain words.** Software built to be built on. It provides shared capability that other
products or teams use, rather than serving an end user directly.

**Example.** A payment service, an authentication service, and a policy engine that four
different customer-facing products all call.

**Why a designer cares.** Platform work has no screens, which is why designers get left out
of it, which is why the products built on top of it end up constrained in ways nobody
designed for.

### `integration`

**In plain words.** A connection between your system and another system so the two can
exchange data.

**Example.** Your product connects to an insurer's system to fetch a live price quote.

**Why a designer cares.** Every integration is a place your product can be slow, wrong, or
down for reasons you do not control. Loading states and error states exist because
integrations exist.

### `third party`

**In plain words.** A company or service outside your own that your product depends on.

**Example.** The SMS provider that sends the verification code. The payment gateway. The
insurer's quote API.

**Why a designer cares.** "That is a third-party limitation" means you cannot design your
way out of it directly. You can only design around it. Knowing which constraints are
third-party tells you which fights are worth having.

### `SLA` (Service Level Agreement)

**In plain words.** A written promise about how reliable or fast a service will be, usually
with consequences if it is missed.

**Example.** "The insurer's quote service has a 99.5 percent uptime SLA and a 2-second
response time SLA."

**Why a designer cares.** 99.5 percent uptime sounds like nothing goes wrong. It is about
3.6 hours of downtime per month. Your design needs a state for those hours.

### `uptime` / `downtime`

**In plain words.** The percentage of time a service is working, and the time it is not.

**Example.** 99.9 percent uptime is roughly 43 minutes of downtime per month. 99 percent is
about 7 hours.

**Why a designer cares.** Once you can convert those percentages into hours, you stop
treating outages as theoretical.

### `tech debt` (technical debt)

**In plain words.** The accumulated cost of past shortcuts. Something was built quickly
rather than properly, which was often the right call, and now every future change in that
area is slower and riskier.

**Example.** The partner list was built in two days for a demo, hardcoded to show 50 items.
Two years later, adding pagination means rewriting it, because it was never built to
paginate.

**Why a designer cares.** Two reasons. First, "we cannot, tech debt" is sometimes a real
constraint and sometimes a conversation-ender; you need to be able to ask which. The useful
follow-up is "what specifically would have to change, and how long would it take?" Second,
design has debt too. An inconsistent component used 40 different ways is design debt, and it
slows everyone down exactly the same way.

### `refactor`

**In plain words.** Rewriting existing code so it is cleaner or easier to work with, without
changing what it does from the outside.

**Example.** The developer spends three days restructuring the policy list. Afterwards it
looks and behaves identically to users.

**Why a designer cares.** A refactor ticket has no visible output, which makes it look like
nothing happened. It is usually the thing that makes the next five design changes possible.

### `legacy`

**In plain words.** Older parts of the system that are still running, still important, and
that nobody wants to touch.

**Example.** The original quote engine from six years ago that still handles a third of
traffic.

**Why a designer cares.** Legacy areas are where design consistency goes to die. When you
find a screen that ignores the design system, the answer is often "that is legacy."

### `dependency`

**In plain words.** Something your work relies on, which can be another team's work, an
external service, or a piece of software written by someone else.

**Example.** "The design is blocked by a dependency on the pricing service."

**Why a designer cares.** Dependencies are the real reason timelines slip. Knowing your
design's dependencies lets you predict which parts will land late.

### `scalability`

**In plain words.** Whether the system keeps working properly as the number of users or the
amount of data grows.

**Example.** A screen that loads instantly for a partner with 20 policies and takes 40
seconds for one with 20,000.

**Why a designer cares.** It is the reason engineers push back on "just show them all." Any
design that assumes a small list needs a plan for the large one.

## Hands-on task

**Time: 90 minutes. Still no terminal.**

You are going to map your own product's technical shape.

### Step 1: The white-label test

Open your product, or your Figma design system, and answer in writing:

1. Is any part of your product sold or delivered under another company's brand? Which parts?
2. Open the design system. Find three things that would break if you had to rebrand the
   entire product for a different company tomorrow: a hardcoded color, a logo used as a
   component, a piece of copy with the company name in it. Screenshot or note each one.
3. Find three things that would survive the rebrand cleanly, and say why. Usually these are
   tokens or variables rather than fixed values.

If your design system uses variables with theme modes, you are looking at the mechanism that
makes white-label possible. Write one sentence connecting the two.

### Step 2: The dependency map

On paper or in Figma, draw a simple diagram of one flow in your product, from the user's
first click to the final confirmation. For each step, mark:

- **[us]** if your team builds it
- **[platform]** if it is another internal team's service
- **[3rd]** if it is an external company

You will not get this fully right, and that is fine. The point is to have a wrong version to
correct in your conversation task.

### Step 3: Find the debt

Pick one screen in your product that you find frustrating to design for. Write down:

1. What specifically is frustrating
2. Your guess at why it is that way
3. One question you would need answered to know whether it is tech debt, a deliberate
   constraint, or a third-party limitation

## Conversation task

**Time: 25 minutes. Person: your manager or the tech lead.**

Bring your dependency diagram and your debt question. Ask:

1. Here is my diagram of this flow. What did I get wrong?
2. Is our product white-label today, or could it become one? What would have to change on
   the design side?
3. What is the single largest piece of tech debt in the part of the product I will be
   working on, and what does it stop us from doing?
4. When someone says "we cannot do that," how do I tell the difference between "it is
   genuinely impossible", "it is expensive", and "nobody wants to"?
5. Which of our third-party dependencies fails most often, and what does the user see when
   it does?

Correct your diagram during or right after the conversation, in a different color.

## Written exercise

**Time: 40 minutes.**

1. Add a `## Day 2` section to `my-glossary.md` with all thirteen terms in your own words
   plus a product-specific example for each.

2. Write a short explanation, 150 to 200 words, of **tech debt for a non-technical
   audience**, using an analogy that is *not* financial debt. Everyone uses the debt analogy
   and it stops being informative. Try something from your own life: a kitchen, a wardrobe,
   a Figma file that has been worked in for two years.

3. Make flashcards for days 1 and 2 combined. Physical cards or a free app, your choice.
   Term on the front, your definition plus your example on the back. That is 25 cards. Test
   yourself once before the check-in.

## Time budget

| Activity | Time |
|---|---|
| Reading this chapter and the terms | 50 min |
| Hands-on: white-label test, dependency map, debt hunt | 90 min |
| Conversation | 25 min |
| Written exercise and flashcards | 40 min |
| Buffer | 15 min |
| **Total** | **~3h 40m** |

## End-of-day check-in

Questions for the manager to ask:

1. **(proof question)** Show me your dependency diagram. Which step did you get wrong, and
   what did you learn from correcting it?
2. Explain tech debt to me as if I have never heard the term, and do not use the word
   "debt."
3. What are the three things in our design system that would break in a rebrand?
4. What is the difference between a platform and a product, in our company specifically?
5. Quick-fire on the flashcards: pick five at random.

## By now you should be able to

- [ ] Define white-label and say whether your product is one
- [ ] Explain multi-tenant and why per-customer changes are hard
- [ ] Convert an uptime percentage into hours of downtime per month
- [ ] Explain tech debt without the debt analogy
- [ ] Point at a design system decision and connect it to a business requirement
- [ ] Ask a useful follow-up question when someone says "we cannot, because tech debt"

## Resources

- [Martin Fowler on technical debt](https://martinfowler.com/bliki/TechnicalDebt.html) — short, by the person who popularized the term, and clearer than most explanations. 8 minutes.
- [Martin Fowler: the technical debt quadrant](https://martinfowler.com/bliki/TechnicalDebtQuadrant.html) — deliberate versus accidental debt. Useful for asking better questions. 5 minutes.
- [What is multi-tenancy](https://www.cloudflare.com/learning/cloud/what-is-multitenancy/) — a clean, vendor-neutral explanation. 8 minutes.
- [Uptime percentage to downtime calculator](https://uptime.is/) — put in 99.5 and look at the monthly number. 2 minutes, and worth doing right now.
- [Design tokens: what they are](https://www.designtokens.org/glossary/) — the design-side mechanism behind white-label theming. 15 minutes.
