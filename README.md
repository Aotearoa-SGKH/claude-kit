# Market Aotearoa Claude kit

A Claude Code plugin marketplace with one plugin, **aotearoa-starter**, for setting Claude up
for a person or small business. Nothing in here is about any particular client.

| Skill | What it does | Say |
|---|---|---|
| client-setup | Interviews the person, writes their own `~/.claude/CLAUDE.md` with safety rules, offers safer settings | "set me up" |
| build-a-skill | Builds a skill the right way (done-checklist → interview → examples → self-check), or fixes one | "make a skill for…", "fix the skill" |
| plain-writing | Plain NZ English that doesn't read as AI-written; never invents facts or reviews | "write a post about…", "make this sound human" |

- Install: `/plugin install aotearoa-starter --marketplace Aotearoa-SGKH/claude-kit` (Claude Code 2.1.275+). Client setup: see [SETUP.md](SETUP.md).
- ZIPs for the Claude app: `powershell -File scripts\zip-skills.ps1`.
- Stephen's own skills (deploy-site, maramataka-content) stay in Stephen's own `~/.claude/skills`, not here.

Rules for anything added here: no client details, no passwords or keys, one skill per job,
must-follow rules at the top, a Final self-check at the end.
