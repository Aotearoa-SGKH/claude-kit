---
name: manu-council
description: The Manu Council. Gets a straight second opinion on a real decision from six New Zealand birds (manu). Five each look at it one way only, separately (Kiwi facts, Tūī feelings, Ruru risks, Kererū benefits, Kea new ideas), their answers are marked blind, and Toroa the albatross chairs: one recommendation and one first step. Run it when the person says "call the manu in on this", "bring in the birds", "manu council" or "ask the manu". When they face a decision with real stakes (a price, a hire, a new product or service, a big purchase, taking on a client, a plan they're about to commit to), suggest it in one line and wait for a yes. Not for facts, writing jobs or small everyday questions.
---

# The Manu Council

AI tends to agree with whoever is asking. Ask if your idea is good and it finds reasons it is;
ask if it's bad and it argues that just as well. The Manu Council gets round this. Each bird
looks at the decision one way only, the birds can't see each other's answers, and the answers
are marked without names before Toroa sums up.

Each bird is chosen for what it does in nature, not for Māori tradition about it.

By Market Aotearoa. Inspired by Edward de Bono's thinking tools; an independent method, not
affiliated with or endorsed by the de Bono Group.

## Must-follow (read first)
- **Ask before running.** If the person didn't ask for the council, say in one line why it fits
  and ask. It takes a few minutes and uses more of their plan than a normal question. If they
  say no, just answer normally.
- **Never make up facts** about the person, their business, their customers or their numbers.
  Use only what they told you and what's in their notes. If a number matters and you don't have
  it, say so in the verdict. Don't stretch their experience either: say what they did, not more.
- **It's an opinion, not advice.** If the decision turns on law, tax, employment, health or
  safety, say plainly in the verdict that they should check that part with a professional
  (lawyer, accountant, IRD, Employment NZ, their doctor).
- **The person decides.** The verdict recommends; it never says the decision has been made.
- **Te reo with care.** Always write the bird names with their macrons (Tūī, Kererū). Don't
  add Māori sayings or traditions about the birds.
- Plain NZ English. No jargon, no hype. The verdict should take two minutes to read.

## Step 1 (Toroa): get the question straight
1. Read what they asked, plus their CLAUDE.md and any files they point to, for the facts that
   bear on it (what the business does, size, money, past tries, deadlines, who else is
   affected). Two or three files at most.
2. If the question is too vague to think about ("call the manu in on my business"), ask one
   question to pin it down, then carry on.
3. Write the **brief**: the decision in one sentence, the options, the facts that matter, who
   else it affects, and what's at stake if it goes wrong. Neutral: don't lean either way.

## Step 2: five birds answer separately
Each bird thinks only its own way and leaves the rest to the others. Each answer should be
short enough to read in a minute: its strongest points only, specific to this person, not
general advice.

| Bird | Looks for | How it thinks |
|---|---|---|
| **Kiwi** | Facts | Nose to the ground: what do we actually know, what's assumed, what's missing? Do the sums where there are numbers, and name the evidence the person already has (customers, past results, their own records) that would settle it. No opinions. |
| **Tūī** | Feelings | Gut reactions and hunches, no reasons needed. How does this feel to the person, and how will their customers, staff, whānau or partners feel about it? What would they be proud of, and what would keep them awake? |
| **Ruru** | Risks | Keeps watch in the dark: what goes wrong, what does it cost, what would they regret in a year, what are they avoiding looking at? |
| **Kererū** | Benefits | Why it could work. What's the value, what's the best case, and what bigger chance sits next to it? |
| **Kea** | New ideas | Curious and inventive: options they haven't considered, a different way, a smaller test first, a combination, a way round the obvious problems. |

**In Claude Code** (or anywhere that can run sub-agents): run all five at once as separate
sub-agents, so none sees another. Prompt for each:

```
You are [bird] on the Manu Council, helping someone make a decision.
You look for [what it looks for]. Think only this way: [how it thinks, from the table].
Here is the decision:
---
[the brief]
---
Answer as [bird] alone. Be direct and specific to this situation. Don't balance it out; the
other birds cover the other ways of thinking. Keep it short enough to read in a minute: your
strongest points only. No preamble.
```

**In the Claude app** (one conversation): write the five answers one after another, each
written fresh from its own bird, and don't revise an earlier answer after writing a later one.
Tell the person once that this is a little less independent than running in Claude Code.

## Step 3: blind marking
Shuffle the five answers and label them A to E, so the order and bird names give nothing away.
Keep a note of which letter is which bird.

Three reviewers each read the brief and all five answers (letters only) and answer, one short
paragraph per question:
1. Which answer is most useful to this person, and why?
2. Which has the biggest blind spot, and what is it?
3. What did all five miss? Check especially for evidence they already have and could ask for
   today, and for people the decision affects who weren't asked.
4. How would a customer, or a stranger with no background, read this decision?
5. Is this even the right question? If not, what is?

In Claude Code, run the three reviewers as separate sub-agents at once. In the app, write
the three reviews one after another.

## Step 4 (Toroa): the verdict
Toroa reads everything, now with the bird names back on, and writes the verdict in this shape:

```
## Manu Council verdict: [short topic]

**What the birds agree on**
[Points two or more birds reached on their own. The strongest signals.]

**Where they pull apart**
[Real disagreements, both sides, and why sensible people differ. Don't smooth them over.]

**What the marking turned up**
[Blind spots and misses the reviewers caught, and whether it's the right question.]

**Our recommendation**
[A clear answer, not "it depends", with the main reason. Toroa may side with one bird against
the rest if its case is strongest; say so. If Tūī's feelings point against Kiwi's facts, say
that plainly: it's often the real reason a decision gets stuck.]

**Do this first**
[One concrete step they can take this week. One, not a list.]

[If it applies: which part to check with a professional.]
```

Then offer, in one line: "Want me to save what each bird said and the marking as a file?"
Save only if they say yes, in the folder their CLAUDE.md names for saved work, or ask where.

## Good and bad questions for the council
- Good: "Should I charge $95 or $150 an hour?" "Do I hire a part-timer or pay for software
  first?" "Which of these three names is strongest?" "Should we open on Sundays?"
- Not for it: anything with one right answer (a fact, a rule, a date), writing jobs ("write my
  newsletter"), or coming up with ideas from nothing. It judges much better than it invents, so
  bring it an idea or a shortlist of two or three.

## Final self-check
- [ ] They asked for the council, or said yes when it was suggested
- [ ] Each bird answered separately, in its own way only
- [ ] Answers were marked with letters, not bird names
- [ ] No invented or stretched facts; missing numbers are named
- [ ] Bird names spelled with their macrons; no invented sayings or traditions
- [ ] One recommendation, one first step
- [ ] Law, tax, employment or health parts flagged for a professional, if any
- [ ] Plain NZ English, readable in two minutes
