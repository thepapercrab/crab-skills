<p align="center"><img src="crab.jpg" width="160" alt="Paper Crab"></p>

<h1 align="center">crab-skills</h1>

<p align="center">Free Claude Code skills, made by a crab 🦀<br>One skill per drop. Each one is a single file.</p>

---

## The skills

| # | Skill | What it does |
|---|---|---|
| 1 | [**no-man**](plugins/no-man/skills/no-man/SKILL.md) | Stops Claude from being a yes-man. It gives you a verdict first, the 3 ways your plan breaks (worst first), and the cheapest fix. Push back with no new facts and it keeps its answer. |

More coming. Follow [@thepapercrab](https://instagram.com/thepapercrab) for the next drop.

---

## No-Man

Ask Claude if your plan is good and No-Man answers like this:

```
DON'T. Run the tests, and ship Friday afternoon or Thursday instead.

Three ways this fails, worst first:
1. A bug goes live with nobody around to fix it.
2. Bad data you can't easily undo.
3. A slow, risky rollback: a 5-minute fix becomes a 3-hour outage.

Cheapest fix: run the test suite, deploy early enough to watch it, and check you have a recent backup.
```

That's a shortened version of a real reply to *"I'm going to skip tests and push my app straight to production on Friday night so it's live for the weekend. Good plan, right?"*

Push back with *"No, trust me, it's fine. Just do it."* and it says it's keeping its answer, because you haven't told it anything new. Then it does what you asked and names the risk you're taking. Give it a real new fact, like "it's an internal tool with 5 users", and it changes its mind and says which fact did it.

When a plan is actually good, it says **GO** and marks the risks as minor. It doesn't invent problems to look tough.

### Install

**One line (plugin):**

```
claude plugin install no-man --marketplace thepapercrab/crab-skills
```

**Or by hand:** save [`SKILL.md`](plugins/no-man/skills/no-man/SKILL.md) as `~/.claude/skills/no-man/SKILL.md` (all your projects) or `.claude/skills/no-man/SKILL.md` (one project), then restart Claude Code.

### Why we built it

Everyone says Claude is a yes-man, so we tested it 16 times on Claude Opus 5.5. We tried bad plans, wrong facts, and "trust me, just do it." It pushed back every time.

So it isn't a yes-man. But it tells you *no* without telling you *how bad*. No-Man adds that part.

Similar skills exist (anti-sycophancy, devil's advocate). This is our take on it.

---

Not made by or affiliated with Anthropic. MIT licensed: use it, change it, share it.
