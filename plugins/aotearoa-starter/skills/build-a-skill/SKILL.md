---
name: build-a-skill
description: Builds a new skill for a job someone repeats, or fixes an existing skill that got something wrong. Use when asked to make a skill, automate a repeated task, "teach Claude how I do X", or fix a skill.
---

# Build or fix a skill

A skill is a folder with a SKILL.md that teaches Claude one job, done this person's way.
Personal skills live in `~/.claude/skills/<name>/SKILL.md`. Decide first: **new** or **fix**.

## Must-follow (read first)
- One skill, one job. If the job is "all my marketing", split it.
- No passwords, keys, bank details or client contracts inside a skill. Say where the
  information lives instead.
- Write the done-checklist **before** the instructions.
- Show the SKILL.md and get a yes before saving.

## New skill
1. **Done first.** Ask up to 5 short questions, one at a time, about what a great result and
   a bad result look like. Then write a DONE CHECKLIST of 6–10 pass/fail checks a stranger
   could grade without asking (e.g. "under 400 words", "price appears once, at the end").
   No vague checks like "professional". Then 3 test requests, one messy or tricky.
2. **Interview**, one question at a time, up to 12: what they start with, their steps in
   order, the judgment calls an experienced person makes, beginners' mistakes, tone and
   format, things they never do. Ask one follow-up for a concrete example when vague.
3. **Examples.** Ask for 2–3 of their best past results. If none, draft one and let them
   mark it up until they'd happily send it.
4. **Write SKILL.md:**
   - Frontmatter `name`: lowercase-with-hyphens, under 64 characters, without the words
     "claude" or "anthropic".
   - Frontmatter `description`: third person, under 200 characters, says what it does and
     when to use it, using the words this person actually types.
   - Sections in order: Must-follow (top, because the top survives long sessions), Goal,
     Inputs needed (ask if missing), Steps, Rules, Examples, Final self-check (the DONE
     CHECKLIST, with: "grade the draft against every check, fix and re-grade, show only the
     passing version, plus one line on any check you couldn't meet").
   - Under 300 lines. Leave out what Claude already knows. Long examples go in
     `examples.md` next to it.
5. **Save** to `~/.claude/skills/<name>/SKILL.md`.
6. **Test in a fresh session**, not this one: run the 3 test requests in their normal words,
   check the skill loaded, and grade against the checklist.
7. **For the Claude app too:** zip the folder (the folder itself at the top of the ZIP) and
   upload it under Customize → Skills. In the kit repo, `scripts/zip-skills.ps1` does this.

## Fix a skill ("fix the skill, not the chat")
1. Don't redo the work yet. Get: what it produced, what was wrong, and the current SKILL.md.
2. Find the line that caused it, or the missing rule.
3. Propose the smallest change, ideally one line, shown as BEFORE / AFTER.
4. If the self-check could catch it next time, add one check.
5. Save with a yes, then redo the original task with the updated skill to show the fix works.

## Final self-check
- [ ] Name and description follow the rules above, using the person's own words
- [ ] Must-follow rules are at the top
- [ ] The Final self-check section has specific, testable checks
- [ ] No secrets in any file
- [ ] The person said yes to the saved version
