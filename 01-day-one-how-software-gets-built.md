# Day 1: How Software Gets Built

## Why this matters

Before you can understand any technical word, you need the shape of the thing those words
describe. Software is not written the way a document is written. It arrives in small pieces,
each one negotiated, each one estimated, each one either in or out of something called
scope. Almost every argument you will witness on a product team is an argument about the
words in today's chapter, not about code.

Today has no terminal work. It is the map you will hang everything else on.

## Learning objectives

By the end of today you will be able to:

1. Describe the path from "someone wants something" to "an engineer starts working," using
   the correct name for each stage
2. Read a real ticket from your team's tracker and identify its requirement, its acceptance
   criteria, and what was deliberately left out
3. Explain why an engineer asks "what happens if the user has no data?" and name that
   category of question
4. Explain what an estimate is and, more importantly, what it is not
5. Use the words *scope*, *MVP*, and *acceptance criteria* in a sentence about your own
   design work

## Terms introduced today

### `requirement`

**In plain words.** A statement of something the product must do, written before anyone
builds it.

**Example.** "A partner must be able to see the status of every policy they have sold in the
last 12 months."

**Why a designer cares.** Your design is an answer to a requirement. If the requirement is
vague, your design will be judged against whatever the reader imagined instead.

### `scope`

**In plain words.** The agreed boundary around what is being built right now. Everything
inside the line gets built; everything outside waits.

**Example.** "Filtering by date is in scope. Exporting to Excel is out of scope for this
release."

**Why a designer cares.** "That is out of scope" is not a rejection of your idea. It is a
statement about this release. Learning to hear it that way changes how the conversation
goes.

### `scope creep`

**In plain words.** Work quietly getting added to an agreed scope without the timeline or
the team changing to match.

**Example.** A ticket for a status list gradually acquires sorting, then filtering, then a
summary chart, and the developer who estimated two days is now on day six.

**Why a designer cares.** Designers cause a lot of scope creep, usually with good
intentions, usually in review comments. Knowing the word makes you notice when you are doing
it.

### `ticket`

**In plain words.** One unit of work, written down in a tracking tool, that one person can
pick up and finish.

**Example.** "Add an empty state to the partner policy list when the partner has sold no
policies yet."

**Why a designer cares.** A ticket is the atom of everything that happens. If your design
is not represented by tickets, it is not being built, no matter how many people liked it in
review.

### `backlog`

**In plain words.** The ordered list of tickets that are agreed but not yet being worked on.

**Example.** Forty tickets sit in the backlog; the top eight were pulled into this sprint.

**Why a designer cares.** "It is in the backlog" means agreed but unscheduled. That is a
very different answer from "we are not doing it," and people often use it to mean both.

### `sprint`

**In plain words.** A fixed block of time, usually one or two weeks, in which a team commits
to finishing a specific set of tickets.

**Example.** A two-week sprint starts Saturday, the team commits to twelve tickets, and
whatever is unfinished on the last day rolls over.

**Why a designer cares.** Your design needs to be ready *before* the sprint that builds it
starts, not during it. This single fact reorganizes a designer's calendar.

### `estimate`

**In plain words.** A developer's honest guess at how much work a ticket is, given what is
known right now.

**Example.** "Three days, assuming the API already returns the seller name. If it does not,
add two."

**Why a designer cares.** An estimate is a probability, not a promise. When you hear one,
the useful follow-up is "what would make that number bigger?" The answer is usually a design
decision you can still change.

### `acceptance criteria`

**In plain words.** The specific, checkable conditions that must be true for a ticket to be
considered done.

**Example.** "Given a partner with zero policies, when they open the policy list, then the
empty state is shown with the 'Sell your first policy' button."

**Why a designer cares.** This is the single highest-leverage place a designer can put
effort. Whatever is not written here will be interpreted by a developer at 6pm on a
deadline, and it will not be interpreted the way you pictured it.

### `edge case`

**In plain words.** A situation that is rare but possible, and that the normal design does
not cover.

**Example.** A partner with 4,000 policies. A partner name that is 90 characters long. A
policy sold at 23:59 on the last day of the month.

**Why a designer cares.** Engineers ask about edge cases constantly, and it can feel like
obstruction. It is not. Every unanswered edge case becomes a decision made without you.

### `happy path`

**In plain words.** The version of a flow where everything works and the user does exactly
what you expected.

**Example.** The partner logs in, has policies, clicks one, and sees its detail. No errors,
no empty lists, no expired session.

**Why a designer cares.** Most design files show only the happy path. Most engineering time
goes to everything else. That gap is where the disagreements come from.

### `MVP` (Minimum Viable Product)

**In plain words.** The smallest version of an idea that still delivers real value to a real
user, built to learn whether the idea is right before investing more.

**Example.** Instead of a full CRM, an MVP is a single list of partner contacts with a note
field, shipped to five partners to find out whether anyone uses it.

**Why a designer cares.** MVP is the most abused term in product work. It is frequently used
to mean "cheap and unfinished." A useful test: can you name what you are trying to learn?
If not, it is not an MVP, it is just a small release.

### `spec`

**In plain words.** The document, file, or set of notes that describes what should be built,
in enough detail to build from.

**Example.** Your Figma file plus the written notes on states, validation rules, and copy.

**Why a designer cares.** Your Figma file is part of a spec, not the whole spec. The parts
that are hardest to draw, like rules and error behavior, are the parts most often missing.

## Hands-on task

**Time: 90 minutes. No terminal today.**

You are going to take one real ticket apart.

### Step 1: Get a ticket

Ask your manager or PM to send you the link to **one real ticket** from your team's tracker
that is currently in progress or was recently completed. Ideally one you have some design
context on.

`[Manager to fill in: the name and URL of the team's ticket tracker, and one specific
ticket to use for this exercise]`

**No team right now?** Use a public issue from a large open-source project instead (for
example, search issues on a popular GitHub repository for one labelled "bug" or "good first
issue" that already has some discussion on it). The dissection questions below work the same
way on a public issue as on a private ticket.

### Step 2: Dissect it

Create a new file in your `dev-vocab` folder. In your terminal:

```bash
cd ~/dev-vocab
touch day-01-ticket-analysis.md
code .
```

In `day-01-ticket-analysis.md`, answer these in writing. Full sentences, not fragments.

1. **The requirement.** In one sentence, what must the product be able to do after this
   ticket is finished?
2. **The acceptance criteria.** Copy them out. If the ticket has none, write "none written"
   and then write the three you think should have been there.
3. **The scope line.** What is explicitly in? Is anything explicitly declared out? If
   nothing is declared out, write down two things you think a reader might reasonably
   assume are included but probably are not.
4. **The happy path.** Describe it in three to five steps.
5. **Three edge cases.** Find three situations this ticket does not appear to cover. At
   least one must be about data (empty, huge, or malformed) and at least one about timing
   or state (expired, in progress, already done).
6. **The estimate.** Find it if there is one. Write down what you think would make it
   larger.

### Step 3: The prediction

At the bottom of the file, write one prediction:

> If this ticket ships exactly as written, the thing most likely to come back as a bug is
> ______, because ______.

Keep this. On day 8 you will look at whether you were right.

## Conversation task

**Time: 20 minutes. Person: your PM.**

Book 20 minutes with your PM. Tell them upfront: "I am learning the vocabulary, so I am
going to ask deliberately basic questions."

Ask exactly these, and write the answers down:

1. Where do the ideas in our backlog come from? Walk me through the last three.
2. Who decides what is in scope for a release, and how is that decision recorded?
3. What does "done" officially mean on this team? Who declares it?
4. Show me a ticket that got much bigger than its estimate. What made it grow?
5. When was the last time we shipped something you would honestly call an MVP, and what did
   we learn from it?

Add anything you did not understand to a running list called "words I still do not know."
Bring that list to your check-in.

## Written exercise

**Time: 30 minutes.**

Open `my-glossary.md` and add a `## Day 1` section. For each of the twelve terms above,
write:

- a one-sentence definition **in your own words**, with this document closed
- one concrete example from your own product, not the example given here

Then write a short paragraph, 100 to 150 words, answering: *What is the difference between
a requirement, a ticket, and acceptance criteria?* Many people conflate all three. Being
able to separate them cleanly is the real test of today.

## Time budget

| Activity | Time |
|---|---|
| Reading this chapter and the terms | 45 min |
| Hands-on: ticket dissection | 90 min |
| Conversation with the PM | 20 min |
| Written exercise and glossary | 30 min |
| Buffer, rereading, questions list | 35 min |
| **Total** | **~3h 40m** |

## End-of-day check-in

Questions for the manager to ask:

1. **(proof question)** Which ticket did you take apart, and what are the three edge cases
   you found that it does not cover? Talk me through one of them.
2. What is the difference between a requirement and an acceptance criterion? Give me one of
   each from your ticket.
3. Your PM said something about scope. What did they say, and do you agree with it?
4. What is on your "words I still do not know" list?

## By now you should be able to

- [ ] Explain the path from idea to backlog to sprint to ticket without looking anything up
- [ ] Read a ticket and say what is in scope and what is not
- [ ] Write acceptance criteria for a simple design decision
- [ ] Name three edge cases for any screen you have designed
- [ ] Say what an estimate is and what makes it grow
- [ ] Explain why "MVP" is usually used incorrectly

## Resources

- [Atlassian: what is a user story](https://www.atlassian.com/agile/project-management/user-stories) — the standard way requirements get written down as tickets. 12 minutes.
- [Atlassian: acceptance criteria](https://www.atlassian.com/work-management/project-management/acceptance-criteria) — the Given/When/Then format used in the example above. 10 minutes.
- [Scrum Guide, official](https://scrumguides.org/scrum-guide.html) — short, dry, and the actual source of most of the ceremony vocabulary you hear. Read only the sections on Sprint and Increment. 20 minutes.
- [Basecamp: Shape Up, chapter on appetite](https://basecamp.com/shapeup/1.2-chapter-03) — a different and very clear way of thinking about estimates and scope. 15 minutes.
