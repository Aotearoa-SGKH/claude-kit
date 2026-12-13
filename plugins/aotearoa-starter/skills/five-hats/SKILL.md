---
name: five-hats
description: Claude's 5 Hats. Gets a straight second opinion on a real decision. Five hats (Investigator, Innovator, Critic, Developer, Implementer) each look at it separately, their answers are marked blind, and a chair gives one recommendation and one first step. Run it when the person says "5 hats", "put the 5 hats on this" or "Claude's 5 hats". When they face a decision with real stakes (a price, a hire, a new product or service, a big purchase, taking on a client, a plan they're about to commit to), suggest it in one line and wait for a yes. Not for facts, writing jobs or small everyday questions.
---

# Claude's 5 Hats

AI tends to agree with whoever is asking. Ask if your idea is good and it finds reasons it is;
ask if it's bad and it argues that just as well. The 5 Hats get round this. Each hat has one
job and only that job, the hats can't see each other's answers, and the answers are marked
without names before anyone sums up.

Based on the 5 Hats technique from business analysis, which grew out of Edward de Bono's Six
Thinking Hats.

## Must-follow (read first)
- **Ask before running.** If the person didn't ask for the 5 hats, say in one line why it fits
  and ask. It takes a few minutes and uses more of their plan than a normal question. If they
  say no, just answer normally.
- **Never make up facts** about the person, their business, their customers or their numbers.
  Use only what they told you and what's in their notes. If a number matters and you don't have
  it, say so in the verdict. Don't stretch their experience either: say what they did, not more.
- **It's an opinion, not advice.** If the decision turns on law, tax, employment, health or
  safety, say plainly in the verdict that they should check that part with a professional
  (lawyer, accountant, IRD, Employment NZ, their doctor).
- **The person decides.** The verdict recommends; it never says the decision has been made.
- Plain NZ English. No jargon, no hype. The verdict should take two minutes to read.

## Step 1: get the question straight
1. Read what they asked, plus their CLAUDE.md and any files they point to, for the facts that
   bear on it (what the business does, size, money, past tries, deadlines, who else is
   affected). Two or three files at most.
2. If the question is too vague to argue about ("5 hats on my business"), ask one question to
   pin it down, then carry on.
3. Write the **brief**: the decision in one sentence, the options, the facts that matter, who
   else it affects, and what's at stake if it goes wrong. Neutral: don't lean either way.

## Step 2: the five hats answer separately
Each hat leans fully into its job and ignores the others' jobs. 150 to 250 words each, no
preamble, specific to this person's situation, not general advice.

| Hat | Its job |
|---|---|
| **The Investigator** | Facts first. What do we actually know, what's assumed, what's missing? What's the real cause behind the question? Do the sums where there are numbers, and name the evidence the person already has (customers, past results, their own records) that would settle it. |
| **The Innovator** | New ideas and upside. What options haven't they considered? What if this works better than expected, and what bigger chance sits next to it? |
| **The Critic** | Risks and drawbacks. What goes wrong, what does it cost, what would they regret in a year, what are they avoiding looking at? |
| **The Developer** | Make it workable. Take the strongest option and shape it into something that fits this person's business, time and money. What would it actually take? |
| **The Implementer** | Get it done. Who does what, by when? What's the first step this week? If an idea has no first step, say so. |

**In Claude Code** (or anywhere that can run sub-agents): run all five at once as separate
sub-agents, so none sees another. Prompt for each:

```
You are wearing [hat] in Claude's 5 Hats, helping someone make a decision.
Your job, and only your job: [its job from the table].
Here is the decision:
---
[the brief]
---
Answer from your hat alone. Be direct and specific to this situation. Don't balance it out;
the other hats cover the other angles. 150-250 words, no preamble.
```

**In the Claude app** (one conversation): write the five answers one after another, each
written fresh from its own hat, and don't revise an earlier answer after writing a later one.
Tell the person once that this is a little less independent than running in Claude Code.

## Step 3: blind marking
Shuffle the five answers and label them A to E, so the order and hat names give nothing away.
Keep a note of which letter is which hat.

Three reviewers each read the brief and all five answers (letters only) and answer, in under
150 words:
1. Which answer is most useful to this person, and why?
2. Which has the biggest blind spot, and what is it?
3. What did all five miss? Check especially for evidence they already have and could ask for
   today, and for people the decision affects who weren't asked.
4. How would a customer, or a stranger with no background, read this decision?
5. Is this even the right question? If not, what is?

In Claude Code, run the three reviewers as separate sub-agents at once. In the app, write
the three reviews one after another.

## Step 4: the chair's verdict
The chair reads everything, now with hat names back on, and writes the verdict in this shape:

```
## 5 Hats verdict: [short topic]

**What the hats agree on**
[Points two or more hats reached on their own. The strongest signals.]

**Where they disagree**
[Real disagreements, both sides, and why sensible people differ. Don't smooth them over.]

**What the marking turned up**
[Blind spots and misses the reviewers caught, and whether it's the right question.]

**Our recommendation**
[A clear answer, not "it depends", with the main reason. The chair may side with one hat
against the rest if its case is strongest; say so.]

**Do this first**
[One concrete step they can take this week. One, not a list.]

[If it applies: which part to check with a professional.]
```

Then offer, in one line: "Want me to save all five hats and the marking as a file?" Save only
if they say yes, in the folder their CLAUDE.md names for saved work, or ask where.

## Good and bad questions for the 5 Hats
- Good: "Should I charge $95 or $150 an hour?" "Do I hire a part-timer or pay for software
  first?" "Which of these three names is strongest?" "Should we open on Sundays?"
- Not for it: anything with one right answer (a fact, a rule, a date), writing jobs ("write my
  newsletter"), or coming up with ideas from nothing. It judges much better than it invents, so
  bring it an idea or a shortlist of two or three.

## Final self-check
- [ ] They asked for the 5 hats, or said yes when it was suggested
- [ ] Each hat answered separately, from its own job only
- [ ] Answers were marked with letters, not hat names
- [ ] No invented or stretched facts; missing numbers are named
- [ ] One recommendation, one first step
- [ ] Law, tax, employment or health parts flagged for a professional, if any
- [ ] Plain NZ English, readable in two minutes
