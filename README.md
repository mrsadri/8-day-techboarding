# Speaking Engineering: A Two-Week Vocabulary Program for Product Designers

A practical, hands-on program that takes a designer with no technical background from "I
nod along in standups" to "I understand what they are saying, and I can ask the right
follow-up question."

This is not a coding course. You will not learn to build software. You will learn the
words engineers use, what they actually mean, and where each one sits in the process that
turns an idea into something a customer uses.

---

## Who this is for

Someone who:

- works on a product team as a designer, PM, researcher, or analyst
- has never opened a terminal
- has no computer-science background
- keeps hearing words like *staging*, *rollback*, *merge request*, *endpoint*, and
  *white-label* without knowing what they mean

If that is you, you are in exactly the right place. Nothing here assumes you know anything
beyond how to use a browser, Figma, and your laptop.

---

## How the two weeks are structured

- **8 working days**, roughly **4 hours per day**
- One chapter per day, plus a setup chapter to complete before day 1
- Every day has the same shape: read a little, **do** something real, **ask** a real person
  something, then **write** what you understood in your own words
- Every day ends with a short check-in with your manager

The order is deliberate. Each day only uses words that an earlier day already defined. Do
not skip ahead.

### Why the day order looks the way it does

Most technical glossaries start with code. This one starts with the words you already hear
in meetings every week, because those are the ones costing you the most right now. Code
vocabulary comes later, once the surrounding process makes sense.

---

## Prerequisites

Complete `00-setup.md` **before** day 1. It takes about 2 to 3 hours and covers:

- turning your Windows terminal into a standard Linux terminal (WSL2 with Ubuntu)
- creating a GitHub account
- installing VS Code and Postman
- learning the six terminal commands you will use for the rest of the program

Some items in the setup chapter need your manager to arrange access in advance. They are
flagged clearly. Send that list to your manager at least two days before you start.

---

## The 8 days

| Day | File | Theme | Core terms |
|-----|------|-------|------------|
| Setup | `00-setup.md` | Getting your machine ready | terminal, shell, Linux, WSL, command, directory |
| 1 | `01-day-one-how-software-gets-built.md` | How software gets built | scope, requirement, ticket, backlog, MVP, acceptance criteria, edge case, estimate |
| 2 | `02-day-two-product-technical-vocabulary.md` | The words in your meetings | white-label, multi-tenant, platform, integration, third party, tech debt, refactor, legacy, SLA, uptime |
| 3 | `03-day-three-environments-and-builds.md` | Where code lives and how it becomes software | source code, repository (light), build, artifact, dependency, environment, local, staging, production, version, changelog |
| 4 | `04-day-four-shipping-to-users.md` | Getting it to real users safely | deploy, release, rollout, canary, feature flag, rollback, hotfix, downtime, monitoring, alert, regression, smoke test |
| 5 | `05-day-five-git-basics.md` | Git, part one | repository, clone, commit, staging area, branch, main, remote, push, pull, .gitignore |
| 6 | `06-day-six-working-together-on-code.md` | Git, part two | merge request, pull request, code review, approve, merge, conflict, revert, tag, CI check |
| 7 | `07-day-seven-apis-and-architecture.md` | How the pieces talk | client, server, frontend, backend, API, endpoint, request, response, HTTP method, status code, JSON, payload, header, token, latency, database, BFF, mock |
| 8 | `08-day-eight-capstone.md` | Tying it all together | no new terms; end-to-end synthesis |

---

## Progress tracker

Tick each box when the day is genuinely done, meaning the hands-on task ran, the
conversation happened, and the written exercise exists.

| Day | Read | Hands-on done | Conversation done | Written exercise done | Check-in done |
|-----|------|---------------|-------------------|-----------------------|---------------|
| Setup | [ ] | [ ] | n/a | n/a | [ ] |
| 1 | [ ] | [ ] | [ ] | [ ] | [ ] |
| 2 | [ ] | [ ] | [ ] | [ ] | [ ] |
| 3 | [ ] | [ ] | [ ] | [ ] | [ ] |
| 4 | [ ] | [ ] | [ ] | [ ] | [ ] |
| 5 | [ ] | [ ] | [ ] | [ ] | [ ] |
| 6 | [ ] | [ ] | [ ] | [ ] | [ ] |
| 7 | [ ] | [ ] | [ ] | [ ] | [ ] |
| 8 | [ ] | [ ] | [ ] | [ ] | [ ] |

### Personal glossary

Keep one file, `my-glossary.md`, from day 1 to day 8. Every term you meet goes in it, in
**your own words**, never copied from this program. On day 8 that file becomes the thing
you are assessed on.

---

## Guidance for the manager

You hold a **15 to 20 minute check-in at the end of every day**. It is not a status report.
Its only job is to catch a term that was memorized instead of understood.

Each chapter ends with a `## End-of-day check-in` section containing the questions to ask.
Use them, but hold to these rules:

1. **Ask at least one question they can only answer if they actually did the hands-on task.**
   Each day's list has one marked `(proof question)`. If they cannot answer it, the day is
   not finished. Say so plainly and let them finish it tomorrow morning.
2. **Make them explain in their own words.** If they recite this document back at you, ask
   "and what would that look like on our product?" A term they cannot attach to a real example
   is a term they do not have yet.
3. **Let them be wrong out loud.** The whole point of these two weeks is that being confused
   in front of you is safe, so that they are not confused silently in front of engineers for
   the next two years.
4. **Do not add scope mid-week.** If they ask about something from a later day, write it
   down and tell them which day it lands on.

### What you need to arrange before day 1

- Admin rights on their laptop, or IT support available, so they can install WSL2
- Confirmed time slots with the people they need to interview. Each conversation task is 15
  to 30 minutes. Warn them in advance that a new designer will be asking deliberately basic
  questions and that this is intentional.
- Read-only access to whatever internal systems the flagged tasks need, or a screen-share
  session with someone who has that access
- Every `[Manager to fill in: ...]` marker in these files filled in before they open the file

### The people they will need

| Day | Who | Topic | Time |
|-----|-----|-------|------|
| 1 | PM | How a ticket comes to exist | 20 min |
| 2 | Manager or tech lead | White-label and tech debt in this product | 25 min |
| 3 | Frontend developer | What happens between "code is written" and "I can click it" | 20 min |
| 4 | Tech lead or DevOps | A real release and a real rollback | 30 min |
| 5 | Any developer | Watch them commit and push something real | 20 min |
| 6 | Frontend developer | Walk through a real merge request together | 30 min |
| 7 | Backend developer | One real endpoint, end to end | 30 min |
| 8 | Manager (plus optional guests) | Capstone presentation | 45 min |

---

## After the program

Day 8 ends with a personal glossary and an end-to-end narrative in their own words. Two good
next steps:

- Sit in on one full sprint cycle and mark every term they now recognize
- Take the vocabulary into design work: writing acceptance criteria, reading API responses
  when speccing empty states, and knowing which states exist because the system can fail

<!-- pr-preview smoke test, safe to ignore/close -->
