# Day 8: Capstone

## Why this matters

You have seven days of vocabulary. Vocabulary in isolation is trivia. Today you connect it
into a single story, because that story is the actual product of these eight days.

There are no new terms today. Every word you use has been defined earlier in this program.
If you reach for one you cannot define, that is the signal for where to go back.

## Learning objectives

By the end of today you will be able to:

1. Narrate the complete path from a business idea to a change in front of a customer, using
   every term correctly and in the right order
2. Explain why each safety mechanism in that path exists
3. Identify, in that path, the four places a designer has real leverage
4. Present all of the above to your manager, out loud, without notes

## Terms introduced today

None. Today consolidates the terms from days 1 through 7.

If you want a checklist of what should be in your glossary by now:

| Day | Term count | Theme |
|-----|-----------|-------|
| Setup | 4 | terminal, command, Linux, WSL |
| 1 | 12 | requirements and tickets |
| 2 | 13 | product-technical vocabulary |
| 3 | 16 | source code, builds, environments |
| 4 | 16 | deploys, rollouts, incidents |
| 5 | 16 | git basics |
| 6 | 15 | collaboration on code |
| 7 | 18 | APIs and architecture |
| **Total** | **~110** | |

## Hands-on task

**Time: 150 minutes. This is the whole day's work.**

### Step 1: The end-to-end narrative

Create the final document:

```bash
cd ~/dev-vocab
touch capstone-narrative.md
code .
```

Write the complete journey of **one real feature in your product**. Pick something small
enough to hold in your head. If nothing comes to mind, use the ticket you dissected on day 1.

Structure it in eight sections. Each one must use the terms from the day it corresponds to,
correctly and naturally, not as a list.

1. **Where it came from.** The problem, the requirement, the scope decision, the ticket, its
   acceptance criteria, and the estimate. What was deliberately left out and why. *(day 1)*
2. **What the product context was.** Which parts are platform, which are third party, whether
   any of it is white-label, and what tech debt or dependency shaped the approach. *(day 2)*
3. **How it was written and built.** The source code involved, the dependencies, what the
   build produces, and which environments it passed through. *(day 3)*
4. **How it reached users.** The deploy, the rollout strategy, whether a feature flag was
   involved, what was monitored, and what the rollback plan was. *(day 4)*
5. **How the work was organized in git.** The branch, the commits, what was pushed and when
   it became visible to the team. *(day 5)*
6. **How it was reviewed.** The merge request, the checks, the review comments, any conflicts,
   and the merge. *(day 6)*
7. **How it works at runtime.** Which endpoints the screen calls, what the response contains,
   the latency, the status codes that are possible, and which screen state corresponds to
   each. *(day 7)*
8. **Where a designer had leverage.** Name four specific moments in this story where a
   designer's input would have changed the outcome, and say what that input should have been.

Target 800 to 1200 words. Prose, not bullet points. If you cannot write a section, that is
information: go back to that day's chapter, or ask.

### Step 2: The one-page map

On a single page, in Figma or on paper, draw the whole path from idea to customer. This is
the diagram you started on day 3 and extended on day 4, now complete and clean.

It must include: ticket, branch, commit, push, merge request, checks, merge, build, artifact,
deploy, staging, production, rollout, monitoring, and the rollback arrow going backwards.

Make it good. This is a genuinely useful artifact for the next designer who joins, and it
should be legible to someone who has read none of this program.

### Step 3: Check your day 1 prediction

Open `day-01-ticket-analysis.md` and find the prediction you wrote at the bottom about what
would come back as a bug. Look at what actually happened to that ticket, or ask whoever
owns it.

Write two or three sentences on whether you were right and what you would predict
differently now. This is a small thing and it is one of the more honest measures of what
changed in these eight days.

### Step 4: Prepare the presentation

Prepare a 20-minute walkthrough for your manager, plus 25 minutes of questions.

- 5 minutes: the map, walked through end to end
- 10 minutes: the narrative, told as a story, not read aloud
- 5 minutes: the four points of designer leverage and what you intend to do about them
- No slides required. The map is your only visual aid.
- **Do not use notes for the narrative.** If you need notes, the vocabulary is not yours yet,
  and it is better to find that out today than in a sprint planning meeting.

Also bring:

- Your `my-glossary.md`
- Your list of words you still do not know, from all eight days

That last list is not a failure. It is the agenda for the next month, and a designer who
tracks what they do not know is worth more than one who pretends.

## Conversation task

**Time: 45 minutes. This is the presentation itself.**

Present to your manager. If they want to invite the PM or tech lead, agree to it. Presenting
to an engineer is the real test.

After presenting, ask:

1. Where in that story was I wrong or imprecise?
2. Which of my four leverage points is realistic to act on in the next month?
3. What vocabulary am I still missing that will come up in my first real project?

## Written exercise

**Time: 45 minutes.**

1. **Final glossary pass.** Read `my-glossary.md` end to end. Fix every definition that now
   reads as wrong or vague. This document is now your reference, and you will actually use
   it. Consider committing it to your GitHub repository so it is versioned. You know how to
   do that now.

2. **The confusion list.** Write down every pair of terms that still gets tangled in your
   head, with your own way of distinguishing them. Start with the four this program flagged:
   staging area versus staging environment, pull versus pull request, revert versus rollback,
   deploy versus release. Add your own.

3. **The forward list.** Write down the five terms you heard during these eight days that
   this program never explained. Send that list to your manager.

## Time budget

| Activity | Time |
|---|---|
| Narrative writing | 90 min |
| The map | 45 min |
| Day 1 prediction review | 15 min |
| Presentation prep | 30 min |
| Presentation and questions | 45 min |
| Final glossary pass and lists | 45 min |
| **Total** | **~4h 30m** (the longest day; start early) |

## End-of-day check-in

This is the presentation itself. Guidance for the manager:

**What you are assessing.** Not whether they memorized 110 terms. Whether they can hold a
technical conversation without bluffing. Those are different things, and the second one is
what you hired for.

**Signals it worked:**

- They use terms without stopping to define them for themselves
- They correct themselves mid-sentence when they reach for the wrong one
- Their four leverage points are specific and real, not generic
- They say "I do not know" cleanly at least once
- The forward list is honest and specific

**Signals to act on:**

- The narrative is a list of definitions with a story stapled on
- They cannot answer a question that departs from their prepared path
- The leverage points are things any designer would say without this program
- The confusion list is empty, which almost always means they have not noticed the collisions
  yet rather than that they have resolved them

**Questions worth asking after the presentation:**

1. Walk me backwards. Something is broken in production right now. Trace it back to the
   ticket it came from, naming every step.
2. I want to change a button's colour in the design system. What happens between my decision
   and a customer seeing it?
3. A developer tells you a change is impossible. What are the three questions you ask?
4. Where in this whole process are we, as a design team, currently absent, and what would it
   take to be there?

**Close by agreeing on two or three concrete things** they will now do differently in their
real work. Suggestions, if you want a starting point: writing acceptance criteria for their
own designs, being added as a reviewer on design system merge requests, checking DevTools
before speccing a data-heavy screen, and proposing feature flags for risky changes.

## By now you should be able to

- [ ] Tell the complete story from idea to customer, out loud, without notes
- [ ] Explain why each safety mechanism in that story exists
- [ ] Say where a designer has real leverage in an engineering process
- [ ] Sit in a technical conversation and follow it
- [ ] Ask a precise follow-up question instead of nodding
- [ ] Know exactly what you still do not know, and have written it down

## Resources

- [The Twelve-Factor App](https://12factor.net/) — a short, opinionated summary of how modern services are structured. Much of it will now be readable to you, which is a good self-test. 30 minutes.
- [Google SRE book, chapter 1](https://sre.google/sre-book/introduction/) — how the reliability side of all this thinks. 20 minutes.
- [Julia Evans' zines and blog](https://jvns.ca/) — the best writer working on explaining infrastructure to people who did not study it. Browse and pick what interests you.
- [MDN Web Docs](https://developer.mozilla.org/) — the reference you will return to for years. Bookmark it.

### If you want to keep going

Three directions, pick one:

1. **Depth on the frontend.** Learn enough HTML, CSS, and JavaScript to read your product's
   components and understand what your design system actually compiles to.
2. **Depth on data.** Learn to read your product's analytics and monitoring so your design
   arguments come with evidence attached.
3. **Depth on the design system in code.** Tokens, theming, and how a Figma variable becomes
   a CSS custom property. This is where the white-label conversation from day 2 becomes real
   work.
