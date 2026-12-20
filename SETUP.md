# Setting up Claude on a client's computer

About 30–45 minutes. The client signs in with **their own** Claude account. Never use
yours on their machine, and never type their passwords for them.

## A. Client codes or wants Claude working in their files (Claude Code)
1. Install **VS Code** (code.visualstudio.com) and **Git** (git-scm.com, default options).
2. In VS Code: Extensions → search "Claude Code" → Install. Click the Claude icon and
   sign in with their Claude account (Pro or higher).
3. In the Claude panel, type (one line at a time, each as its own message; Claude can't run these for you):
   ```
   /plugin marketplace add Aotearoa-SGKH/claude-kit
   /plugin install aotearoa-starter@market-aotearoa
   /plugin install habit-nudge@market-aotearoa
   ```
   (The repo is public and holds no client data, so no GitHub account is needed.)
4. Restart the Claude panel, then type: **"set me up"**. The `client-setup` skill
   interviews them and writes their own CLAUDE.md.
5. Build their first skill together: **"make a skill for <their most repeated job>"**.
6. Test it in a **new** session with a real example. Fix with "fix the skill".

## B. Client uses the Claude app only (claude.ai, desktop or phone)
1. Settings → Capabilities → turn on **Code execution and file creation**.
2. Download the ZIPs straight from GitHub (no install needed, works on a Mac too):
   - https://github.com/Aotearoa-SGKH/claude-kit/raw/main/dist/plain-writing.zip
   - https://github.com/Aotearoa-SGKH/claude-kit/raw/main/dist/manu-council.zip
   - https://github.com/Aotearoa-SGKH/claude-kit/raw/main/dist/build-a-skill.zip
   - https://github.com/Aotearoa-SGKH/claude-kit/raw/main/dist/client-setup.zip
3. In their app: Customize → Skills → + → Upload a skill → pick each ZIP. Check each is on.
4. Settings → Profile → paste a short "About me" (use
   `plugins/aotearoa-starter/skills/client-setup/templates/CLAUDE.md` as the outline).
5. Then the same: "set me up" isn't needed; go straight to "make a skill for …".

## Before you leave
- [ ] They're signed in to their own account; you've signed out of anything of yours
- [ ] No passwords or keys were typed into a chat or saved in a file
- [ ] Their CLAUDE.md / About me has the Safety section
- [ ] One working skill, tested in a fresh session
- [ ] They know the three habits: new session per job; "fix the skill, not the chat";
      Claude asks before sending, posting, buying or deleting

## Updating clients later
Rebuild the ZIPs (`powershell -File scripts\zip-skills.ps1`) and commit `dist\` with the change, so the download
links above stay current. Push changes to this repo, bump `version` in `plugins/aotearoa-starter/.claude-plugin/plugin.json`.
Clients get it with `/plugin marketplace update market-aotearoa` (or automatically if they
turned on auto-update in /plugin).
