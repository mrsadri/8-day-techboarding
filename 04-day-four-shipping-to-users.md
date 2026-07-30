# Day 4: Getting It to Real Users, Safely

## Why this matters

Yesterday you turned source code into an artifact and watched it run on your own machine.
Today that artifact reaches real people, and the entire vocabulary of release engineering
exists to answer one question: *how do we do that without breaking things for everyone at
once?*

Every term today, without exception, is a risk-management tool. Once you see that, the words
stop being jargon and start being a strategy you can participate in. Feature flags in
particular are a designer's tool as much as an engineer's.

## Learning objectives

By the end of today you will be able to:

1. Explain the difference between deploying and releasing, which are not the same thing
2. Describe three different rollout strategies and say when each is appropriate
3. Explain what a feature flag is and design a change that depends on one
4. Say what happens, step by step, when something goes wrong in production
5. Read a monitoring dashboard well enough to know whether something is on fire

## Terms introduced today

### `deploy`

**In plain words.** Putting a build artifact onto a server so it can run there.

**Example.** Version 2.15.0 is deployed to staging on Monday and to production on Wednesday.

**Why a designer cares.** Deploy is a technical event. It does not mean users can see the
change yet. That distinction is the next term.

### `release`

**In plain words.** Making a change actually available to users.

**Example.** The code was deployed on Wednesday but the feature stayed switched off until
the marketing announcement on Sunday. Deployed Wednesday, released Sunday.

**Why a designer cares.** This separation is what lets a launch date be a business decision
rather than an engineering one. When you understand it, you can ask "can we deploy it now
and release it when the campaign starts?" instead of accepting a delay.

### `pipeline` / `CI/CD`

**In plain words.** The automated assembly line that takes new code, checks it, builds it,
and deploys it. CI means continuous integration, the checking and building part. CD means
continuous delivery or deployment, the shipping part.

**Example.** A developer pushes code; within eight minutes the pipeline has run the tests,
built the artifact, and put it on staging with no human involved.

**Why a designer cares.** Pipeline speed determines how fast a fix to your design can reach
staging. It is why some teams can turn around a spacing fix in an hour and others take a
week.

### `rollout`

**In plain words.** The process of moving a new version from zero users to all users. It has
a shape and a speed, not just an on switch.

**Example.** 5 percent of users on Monday, 25 percent on Tuesday, 100 percent on Thursday.

**Why a designer cares.** During a partial rollout, two different designs exist in the world
at once. Support tickets, screenshots, and user complaints all have to be read with "which
version were they on?" in mind.

### `canary release`

**In plain words.** Releasing to a very small slice of users first, watching closely, and
only continuing if nothing goes wrong. Named after the canary in a coal mine: a small
sacrifice that warns you before the harm becomes general.

**Example.** The new checkout goes to 2 percent of traffic. Error rates and conversion are
watched for two hours. They hold steady, so it goes to 20 percent.

**Why a designer cares.** A canary needs something to watch. That means someone must decide
in advance which numbers indicate "this is going badly," and a designer should be in that
conversation, because those numbers are often about user behavior, not servers.

### `blue-green deployment`

**In plain words.** Running two complete production environments. One serves all traffic
while the other gets the new version. When the new one is ready, traffic switches over
instantly, and switching back is just as fast.

**Example.** Blue is live. Green gets 2.15.0. Traffic flips to green. If something is wrong,
it flips back to blue in seconds.

**Why a designer cares.** It is one of the reasons a rollback can be near-instant, which
changes how much risk a team is willing to take on a release.

### `feature flag` (feature toggle)

**In plain words.** A switch in the code that turns a feature on or off without deploying
anything new. Flags can be per user, per tenant, per percentage of traffic.

**Example.** The new dashboard is deployed but hidden. It is switched on for internal staff
first, then for ten pilot partners, then for everyone.

**Why a designer cares.** This is the most useful term on this list for a designer. It means
you can ship a redesign to a small group, run a real comparison, and turn it off without
drama. When you propose a risky change, "behind a flag" is often the sentence that gets it
approved.

### `rollback`

**In plain words.** Putting the previous working version back because the new one caused a
problem.

**Example.** Errors spike after a deploy at 14:00. At 14:09 the team rolls back to 2.14.3
and the errors stop.

**Why a designer cares.** Design changes get rolled back too. Do not read it as failure;
read it as the system working. The question afterward is what the monitoring saw that made
someone pull the trigger.

### `hotfix`

**In plain words.** A small, urgent fix that skips the normal process to reach production
fast.

**Example.** A validation bug blocks all payments. A one-line fix goes to production in 40
minutes instead of the usual two days.

**Why a designer cares.** Hotfixes are where design consistency slips, because there is no
time for review. Knowing one happened tells you where to look afterward.

### `downtime` / `outage`

**In plain words.** A period when the product is not working for users.

**Example.** The database becomes unreachable and nobody can log in for 25 minutes.

**Why a designer cares.** Someone has to have designed what users see during those 25
minutes. If nobody did, they see a browser error page with your competitor's ad next to it.

### `incident`

**In plain words.** A significant unplanned problem in production, usually with a defined
response process.

**Example.** An incident is declared, a channel is opened, someone takes the role of
incident commander, and the team works until the product is stable again.

**Why a designer cares.** Incident reviews afterward, sometimes called postmortems, are one
of the most honest documents a company produces. Reading old ones is the fastest way to
learn what actually breaks.

### `monitoring`

**In plain words.** Continuously measuring how the running system behaves, so problems are
noticed by a machine before they are noticed by customers.

**Example.** Dashboards showing requests per second, error rate, and response time.

**Why a designer cares.** Monitoring is where you find out whether the flow you designed is
actually being completed. Most designers never look at it. The ones who do argue from
evidence.

### `alert`

**In plain words.** An automated notification triggered when a monitored number crosses a
threshold.

**Example.** "Error rate above 2 percent for 5 minutes" pages the on-call engineer at 3am.

**Why a designer cares.** It explains what "on-call" means and why a release on a Thursday
afternoon is a different proposition from one on a Wednesday morning.

### `regression`

**In plain words.** Something that used to work and now does not, broken as a side effect of
a different change.

**Example.** A fix to the date filter breaks the empty state that had worked for a year.

**Why a designer cares.** Visual regressions are your domain specifically. A component
change that shifts spacing on 30 screens is a design regression, and often nobody but a
designer will catch it.

### `smoke test`

**In plain words.** A quick check of the most critical paths right after a deploy, to confirm
nothing major is broken.

**Example.** After every production deploy: log in, load the dashboard, open one policy,
start a quote.

**Why a designer cares.** You can and should propose what belongs in the smoke test for the
flows you own.

### `QA` (Quality Assurance)

**In plain words.** The practice, and often the people, responsible for testing that things
work as specified before release.

**Example.** A QA engineer works through the acceptance criteria on staging and files bugs
for anything that does not match.

**Why a designer cares.** QA tests against acceptance criteria. If your design intent is not
in the acceptance criteria, QA will not test for it, and it will not be caught. This is the
day-1 lesson arriving with teeth.

## Hands-on task

**Time: 100 minutes.**

Part of today is hands-on with your own project; part is observing the real system.

### Step 1: Build your own feature flag

Go back to yesterday's project:

```bash
cd ~/dev-vocab/build-demo
npm run dev
```

Open `src/App.jsx` in VS Code. Near the top of the file, above the component, add:

```jsx
const FEATURES = {
  newGreeting: false,
};
```

Then find the part that renders visible text and replace one piece of it with:

```jsx
{FEATURES.newGreeting ? <h1>Welcome back</h1> : <h1>Hello</h1>}
```

Save and look at the browser. You should see `Hello`.

Now change `newGreeting: false` to `newGreeting: true` and save. The browser shows
`Welcome back`.

**You just built a feature flag.** Real ones are configured remotely rather than in the file,
and can target specific users, but the idea is exactly this: both versions exist in the
shipped code, and a value decides which one a person sees.

Write in `day-04-notes.md`:

1. Both versions of the greeting are in the built code even when the flag is off. What does
   that mean for a competitor who inspects your JavaScript before launch?
2. Name one design change in your own product that you would want to ship behind a flag, and
   say why.

### Step 2: Simulate a rollback

Still in `build-demo`:

```bash
npm run build
cp -r dist dist-v1
```

Now make a deliberately bad visible change in `src/App.jsx`, for example set the main
heading colour to something unreadable or delete the heading entirely. Then:

```bash
npm run build
```

Look at `dist`. It now contains the bad version. To roll back:

```bash
rm -rf dist
mv dist-v1 dist
```

**That is a rollback in its simplest possible form:** keep the previous artifact, and put it
back. Write down how long that took you compared to how long it would take to find and fix
the bug.

### Step 3: Observe the real thing

`[Manager to fill in: link to the team's CI/CD pipeline, monitoring dashboard, and the
channel where deploy notifications are posted]`

**No team right now?** Browse a public GitHub Actions run instead: open any large active
open-source repository on GitHub, click its **Actions** tab, and open the most recent
workflow run. You will see the same shape — a pipeline, a pass/fail state, and a duration —
on a real deploy pipeline you did not have to be granted access to.

With read-only access or over a screen share with a developer:

1. Find the pipeline for your product. Look at the last five runs. How long does one take?
   Did any fail?
2. Open the monitoring dashboard. Find the error rate graph and the response time graph.
   Write down what "normal" looks like today, so you can recognize abnormal later.
3. Find the record of the most recent production deploy. What version is live right now?

### Step 4: Extend yesterday's diagram

Take your source-to-production diagram from day 3 and extend the right-hand end. Add: deploy,
smoke test, rollout percentages, monitoring, and the rollback arrow that goes backward. This
diagram is now the map of your team's entire delivery process, and you drew it yourself.

## Conversation task

**Time: 30 minutes. Person: tech lead or whoever handles releases.**

This is the most valuable conversation of the eight days. Ask:

1. Walk me through our last real production release, minute by minute. Who did what?
2. Do we do canary or percentage rollouts, or does everything go to everyone at once? Why
   that choice?
3. Do we use feature flags? How would I get one for a design change I want to test?
4. Tell me about the last rollback. What did you see that made you decide to do it, and how
   long did it take?
5. What does our on-call rotation look like, and what wakes someone up?
6. If I wanted a specific user flow watched during a release, who do I talk to?

## Written exercise

**Time: 30 minutes.**

1. Add `## Day 4` to `my-glossary.md` for all sixteen terms.

2. Write the story of one release in your own words, 200 to 250 words, using at least ten of
   today's terms correctly. Base it on the real release your tech lead described. Write it
   as a narrative with times, not as a list.

3. Add days 3 and 4 to your flashcards. You should now have around 55 cards.

## Time budget

| Activity | Time |
|---|---|
| Reading this chapter and the terms | 50 min |
| Hands-on: feature flag, rollback, observing real systems | 100 min |
| Conversation | 30 min |
| Written exercise and flashcards | 30 min |
| Buffer | 10 min |
| **Total** | **~3h 40m** |

## End-of-day check-in

Questions for the manager to ask:

1. **(proof question)** You built a feature flag in your own project. Show me the line of
   code, and tell me what happens to the code of the version that is switched off.
2. What is the difference between deploying and releasing? Give me an example where they
   happen on different days.
3. Describe a canary release and tell me what someone is watching during one.
4. What is currently deployed on our production environment, and how did you find out?
5. Name one design change of yours that should have been behind a feature flag.

## By now you should be able to

- [ ] Separate deploy from release and explain why the separation is useful
- [ ] Describe canary, percentage rollout, and blue-green in one sentence each
- [ ] Explain a feature flag and propose one for a real design change
- [ ] Say what happens during a rollback and roughly how fast it can be
- [ ] Find the current production version and the last deploy time yourself
- [ ] Read an error-rate graph well enough to say whether now is normal

## Resources

- [Martin Fowler on feature toggles](https://martinfowler.com/articles/feature-toggles.html) — long but the definitive piece. Read the first three sections. 20 minutes.
- [Google SRE book: release engineering](https://sre.google/sre-book/release-engineering/) — how a very large team thinks about this. Skim. 20 minutes.
- [Canary Release](https://martinfowler.com/bliki/CanaryRelease.html) — short and concrete. 6 minutes.
- [Atlassian: incident postmortems](https://www.atlassian.com/incident-management/postmortem) — the format and the blameless principle behind it. 12 minutes.
- [Google SRE book: monitoring distributed systems](https://sre.google/sre-book/monitoring-distributed-systems/) — read the section on the four golden signals only. 15 minutes.
