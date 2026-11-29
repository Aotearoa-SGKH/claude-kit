---
name: client-setup
description: Sets Claude up for a new person by interviewing them and writing their personal CLAUDE.md and safe-working settings. Use when setting up Claude for someone new, onboarding, or "get to know me".
---

# Set Claude up for a new person

## Must-follow (read first)
- This machine and this account belong to the person in front of you. Write about them only.
- Never ask for passwords, API keys, bank or card details. If they offer one, tell them not
  to paste it and to log in to the site themselves.
- Before writing or changing any file, show what you'll write and get a yes. If
  `~/.claude/CLAUDE.md` already exists, read it and offer to add to it rather than replace it.

## Steps
1. **Explain in two lines** what you're doing: a short interview (about 10 minutes), then
   you'll save a page about them that Claude reads at the start of every session.
2. **Interview: one question at a time**, up to 10. Wait for each answer. Ask a follow-up
   only when an answer is vague. Cover:
   - Name, what they do, business name and what it sells (if any), where they are
   - Who their customers or audience are
   - The 3 jobs they most want help with (these become skill ideas)
   - How they like answers: short or detailed, plain words or technical, bullet points or prose
   - Spelling and tone (default NZ English, friendly and plain)
   - Words or habits they dislike in writing
   - Tools they use (email, Google or Microsoft, accounting, website, social media)
   - Anything Claude must never do (e.g. send emails without asking, post publicly)
3. **Draft their CLAUDE.md** from `templates/CLAUDE.md` in this skill's folder (or the
   outline below): an "About me" section from the answers, then the "How to work with me"
   and "Safety" sections as written. Under 60 lines. Their words, not marketing.
4. **Show it, change it until they're happy, then save** to `~/.claude/CLAUDE.md`
   (on Windows `C:\Users\<name>\.claude\CLAUDE.md`).
5. **Settings (optional).** Offer the safer settings in `templates/settings.json` (this skill's folder)
   (fewer prompts for read-only commands; blocks reading .env and key files). Merge into
   `~/.claude/settings.json` only with a yes, and keep anything already there.
6. **First skill.** From their 3 jobs, suggest the one they repeat most and offer to build it
   now with the `build-a-skill` skill.

## Outline if the template isn't available
About me (who, business, customers, location) · How I like answers · My top jobs ·
Writing (NZ English, banned words) · Safety: never handle passwords or keys; ask before
sending, posting, buying, deleting or publishing anything; say plainly if unsure; never make
up facts, reviews or numbers.

## Final self-check
- [ ] Nothing in the file came from anyone except this person
- [ ] No passwords, keys or financial details anywhere
- [ ] The Safety section is in place
- [ ] They saw the final text and said yes before it was saved
- [ ] An existing CLAUDE.md or settings.json was added to, not overwritten
