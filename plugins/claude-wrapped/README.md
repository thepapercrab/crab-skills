# Claude Wrapped

Your year in Claude Code, Wrapped style. A Claude Code skill that reads the session history Claude Code already keeps on your machine and turns it into 11 animated story cards (auto-advancing, with count-ups, a 24-hour clock, confetti and a save-as-image summary): how many prompts you sent, your hour, your biggest day, what Claude built, the words you say to it most, and your Claude personality.

Read-only and local: a small Node script (no dependencies) reads `~/.claude/projects` and writes one HTML file and one JSON file. Nothing is uploaded.

Install: `claude plugin install claude-wrapped --marketplace thepapercrab/crab-skills`, then ask Claude Code for "my Claude Wrapped".

By Paper Crab (@thepapercrab). Not made by or affiliated with Anthropic. MIT licensed.
