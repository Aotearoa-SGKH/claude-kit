# Market Aotearoa Claude kit

A Claude Code plugin marketplace with two plugins: **aotearoa-starter** for setting Claude up
for a person or small business, and **habit-nudge**, a reminder of good habits. Nothing in here is about any particular client.

| Skill | What it does | Say |
|---|---|---|
| client-setup | Interviews the person, writes their own `~/.claude/CLAUDE.md` with safety rules and how Claude should work (do small jobs without asking, ask everything up front on projects; check facts; folder notes), offers safer settings | "set me up" |
| build-a-skill | Builds a skill the right way (done-checklist → interview → examples → self-check), or fixes one | "make a skill for…", "fix the skill" |
| plain-writing | Plain NZ English that doesn't read as AI-written; answer first for emails, reports and board papers; never invents facts or reviews | "write a post about…", "make this sound human" |
| manu-council | The Six Manu decision council: a straight second opinion on a real decision from six NZ birds. Kiwi (facts), Tūī (feelings), Ruru (risks), Kererū (benefits) and Kea (new ideas) answer separately, are marked blind, and Toroa frames the question and gives one recommendation and one first step. Suggests itself for big decisions but asks first | "put the manu on this…" |

- **habit-nudge**: after 30 prompts, or once a session has been summarised, a quiet line above the prompt suggests a new session and "fix the skill, not the chat". "Later" snoozes it.
- Install (type each line yourself, as its own message): `/plugin marketplace add Aotearoa-SGKH/claude-kit`, then `/plugin install aotearoa-starter@market-aotearoa` and `/plugin install habit-nudge@market-aotearoa`. Client setup: see [SETUP.md](SETUP.md).
- ZIPs for the Claude app: download from [dist/](dist/) (e.g. https://github.com/Aotearoa-SGKH/claude-kit/raw/main/dist/plain-writing.zip). After changing a skill, rebuild them with `powershell -File scripts\zip-skills.ps1` and commit `dist/` too.

Rules for anything added here: no client details, no passwords or keys, one skill per job,
must-follow rules at the top, a Final self-check at the end.
