---
name: manu-council
description: Six NZ birds give a straight second opinion on a real decision. Use for "put the manu on this" or "run the council"; for a big decision, offer it first. Not for facts or writing.
---

# The Six Manu: Decision Council

AI tends to agree with whoever is asking. Ask if your idea is good and it finds reasons it is;
ask if it's bad and it argues that just as well. The Six Manu get round this. Each bird looks at
the decision one way only, the birds can't see each other's answers, and the answers are marked
without names before Toroa sums up.

Feelings are the part other versions skip. Tūī asks how the decision feels to the people it
touches. For small businesses and households, that is often what is really holding the decision up.

Each bird is chosen for what it does in nature, not for Māori tradition about it.

## When to run it
Run it when the person says "put the manu on this", "run the council on this", "six manu" or
"call the manu in on this". When they face a decision with real stakes (a price, a hire, a new
product or service, a big purchase, taking on a client, a plan they're about to commit to),
suggest it in one line and wait for a yes. Not for facts, writing jobs or small everyday questions.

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
- **Never call it "Six Thinking Hats"**, and don't use hats or colours as the names. If the
  person knows de Bono's method, you may show the mapping below. Always end the verdict with the
  footer at the bottom of this file, word for word.
- Plain NZ English. No jargon, no hype. The verdict should take two minutes to read.

## The six manu

| Manu | Looks for | The question it asks |
|---|---|---|
| **Kiwi** | Facts | What do we actually know? What don't we know? |
| **Tūī** | Feelings | How does this feel for you / customers / staff / whānau? |
| **Ruru** (morepork) | Risks | What's risky, what's fragile, what could go wrong? |
| **Kererū** (wood pigeon) | Benefits | What's the upside, the clever opportunity? |
| **Kea** | New ideas | What else could we try? |
| **Toroa** (albatross) | The big picture | Chairs: frames the question at the start, writes the verdict and first step at the end. Toroa is not one of the five answers. |

If the person knows Edward de Bono's method: Kiwi = White, Tūī = Red, Ruru = Black, Kererū = Yellow,
Kea = Green, Toroa = Blue.

## Step 1 (Toroa): frame the question
1. Read what they asked, plus their CLAUDE.md and any files they point to, for the facts that
   bear on it (what the business does, size, money, past tries, deadlines, who else is
   affected). Two or three files at most.
2. If the question is too vague to think about ("put the manu on my business"), ask one
   question to pin it down, then carry on.
3. **Maramataka (only if the person follows it).** If their CLAUDE.md says they follow the
   maramataka, or they ask for it, add today's night, its energy and its one-line tip from the
   maramataka they use, with its credit. Toroa uses it as context: on a low or unpredictable
   night, lean towards preparing, organising and small steps over big launches; on a high
   night, a bolder first step can fit. Never make up a night, energy or tip; if you don't hold
   their source, ask which night it is for them. Maramataka differ by iwi and rohe (often by a
   night), so name the rohe or coast you used.
4. Write the **brief**: the decision in one sentence, the options, the facts that matter, who
   else it affects, what's at stake if it goes wrong, and the maramataka line if step 3
   applies. Neutral: don't lean either way, and leave out your own opinions and worries. If the
   person has a worry, say it's theirs, or all five birds will repeat it as if it were a fact.

## Step 2: five birds answer separately
Each bird thinks only its own way and leaves the rest to the others. Each answer should be
short enough to read in a minute: its strongest points only, specific to this person, not
general advice.

| Bird | How it thinks |
|---|---|
| **Kiwi** | Nose to the ground: what do we actually know, what's assumed, what don't we know? Do the sums where there are numbers, and name the evidence the person already has (customers, past results, their own records) that would settle it. No opinions. |
| **Tūī** | Gut reactions and hunches, no reasons needed. Ask it straight: how does this feel for you / customers / staff / whānau? What would they be proud of, and what would keep them awake? Often the real reason a decision is stuck. |
| **Ruru** | Keeps watch in the dark: what's risky, what's fragile, what could go wrong, what does it cost, what would they regret in a year, what are they avoiding looking at? |
| **Kererū** | Why it could work. What's the value, the best case, and the bigger chance sitting next to it? |
| **Kea** | Curious and inventive: what else could we try? Options they haven't considered, a smaller test first, a combination, a way round the obvious problems. |

**In Claude Code** (or anywhere that can run sub-agents): run all five at once as separate
sub-agents, so none sees another. Prompt for each:

```
You are [bird] on the Six Manu decision council, helping someone make a decision.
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
6. Would an ordinary business or household be criticised for doing this? If not, which worries
   in the answers are overblown?

In Claude Code, run the three reviewers as separate sub-agents at once. In the app, write
the three reviews one after another.

## Step 4 (Toroa): the verdict
Toroa reads everything, now with the bird names back on, and writes the verdict in this shape:

```
## Six Manu verdict: [short topic]

[Only if step 3 applied:] **Today's maramataka:** [night], [energy]. [The one-line tip.]
[What that means for this decision, in one sentence.]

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
[One concrete step they can take this week. One, not a list. If the maramataka applies, fit
the step to today's energy.]

[If it applies: which part to check with a professional.]

---
Inspired by Edward de Bono's Six Thinking Hats® which is a registered trademark of the de Bono
Group. This is an independent implementation by Market Aotearoa and is not affiliated with or
endorsed by the de Bono Group.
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
- [ ] Toroa framed the question first; each bird answered separately, in its own way only
- [ ] Tūī asked how it feels for you / customers / staff / whānau
- [ ] Answers were marked with letters, not bird names
- [ ] No invented or stretched facts; missing numbers are named
- [ ] Maramataka only if they follow it, from their source, with the rohe named; nothing made up
- [ ] Bird names spelled with their macrons; no invented sayings or traditions; no hats or colours as names
- [ ] One recommendation, one first step
- [ ] Law, tax, employment or health parts flagged for a professional, if any
- [ ] The legal footer at the end, word for word
- [ ] Plain NZ English, readable in two minutes

---
Inspired by Edward de Bono's Six Thinking Hats® which is a registered trademark of the de Bono
Group. This is an independent implementation by Market Aotearoa and is not affiliated with or
endorsed by the de Bono Group.
