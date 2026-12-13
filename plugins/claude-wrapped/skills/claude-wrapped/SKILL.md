---
name: claude-wrapped
description: "ALWAYS use this skill when the user asks for their Claude Wrapped, their year (or month) in Claude Code, a recap or stats of how they use Claude Code (\"my Claude Wrapped\", \"how much have I used Claude this year\", \"what did I do with Claude\", \"my Claude stats\", \"year in review\", \"when do I code the most\"). It reads the session history Claude Code already keeps on this machine, read-only, and makes a set of shareable Wrapped cards: prompts, busiest day, your hour, what Claude built, how you talk to it, and your Claude personality."
---

# Claude Wrapped

Your year in Claude Code, Spotify Wrapped style, from the history already on this machine. Nothing is uploaded: the script only reads local files and writes two new ones.

## 1. Run it

Run the `wrapped.mjs` that sits in this skill's folder with Node (18 or newer):

```
node "<this skill's folder>/wrapped.mjs"
```

Options, only when the user asks for them:

- `--year 2025` for another year, `--all` for everything on the machine.
- `--hide-projects` to show "Project A, B, C" instead of folder names (suggest it if they want to share the cards publicly).
- `--out <folder>` to save somewhere other than their home folder.

It prints the numbers as JSON and saves `claude-wrapped-<year>.html` (the cards) and `claude-wrapped-<year>.json`. If Node is missing, say so and stop. Don't rebuild the stats by hand.

## 2. Open the cards

Open the HTML file for them (in a browser, or tell them the exact path). The cards play like a story and advance by themselves: tap the right side or press → for the next card, the left side or ← to go back, and hold or press space to pause. The last card has a Save image button that downloads a 1080×1920 summary for sharing. The page works offline and loads nothing from the web; it needs `template.html` next to `wrapped.mjs`.

## 3. Your verdict

After the cards, write a short read in chat, 5 lines at most, from the JSON only:

1. Their Claude personality and the number behind it.
2. The single most surprising number (a late night, a huge day, a word they say a lot).
3. One light roast, kind, about something real in the numbers.
4. One useful habit change the numbers suggest (for example: lots of "fix" and "again" means describe the expected result up front; lots of short prompts means more context per prompt).

Never invent a number, and never quote their prompts back to them: the cards use counts only.

## Honest limits, say them if relevant

- It only sees what Claude Code still keeps on this machine. By default Claude Code deletes session transcripts older than 30 days (the `cleanupPeriodDays` setting; sessions started in the Claude desktop app are kept longer). So in the terminal, "your year" is often just your last month. The first card shows the real date range.
- If their range is short, offer the fix for next year: add `"cleanupPeriodDays": 3650` to `~/.claude/settings.json` (0 is not allowed). Only change their settings if they say yes.
- Each machine has its own history: other computers and claude.ai chats are not included.
- Hours with Claude are an estimate from the gaps between your prompts, not a timer.
- "Novels" uses about 0.75 words a token and 90,000 words a novel: a fun scale, not a measurement.
- Prompts from temp folders (scripts and test runs) are skipped, so the count is what you typed.
