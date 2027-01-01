<p align="center"><img src="crab.jpg" width="160" alt="Paper Crab"></p>

<h1 align="center">crab-skills</h1>

<p align="center">Free Claude Code skills, made by a crab 🦀<br>One skill per drop. Each one is a single file.</p>

---

## The skills

| # | Skill | What it does |
|---|---|---|
| 1 | [**no-man**](plugins/no-man/skills/no-man/SKILL.md) | Stops Claude from being a yes-man. It gives you a verdict first, the 3 ways your plan breaks (worst first), and the cheapest fix. Push back with no new facts and it keeps its answer. |
| 2 | [**snitch**](plugins/snitch/skills/snitch/SKILL.md) | Reads your lecture transcripts and pulls out every hint your professor dropped, with the lecture and the minute. Then it ranks the topics that keep coming back, so you know what to study first. |
| 3 | [**no-spoilers**](plugins/no-spoilers/skills/no-spoilers/SKILL.md) | Finds the line where your script gives away its own payoff, shows the question your audience is waiting on after every line, and rewrites it so they stay to the end. Same facts, nothing made up. |
| 4 | [**claude-wrapped**](plugins/claude-wrapped/skills/claude-wrapped/SKILL.md) | Your year in Claude Code, Wrapped style. Reads the history already on your machine (nothing uploaded) and makes shareable cards: your prompts, your hour, your biggest day, what Claude built, and your Claude personality. |
| 5 | [**prof-clone**](plugins/prof-clone/skills/prof-clone/SKILL.md) | Clones your professor from what they gave you: how they grade and every comment they repeat, word for word. It checks itself blind against grades you already got, then marks your draft like them with the 3 fixes worth the most points. |
| 6 | [**time-of-death**](plugins/time-of-death/skills/time-of-death/SKILL.md) | The autopsy for your New Year's resolution, before it dies. It grills you, guesses the week you'll quit and what kills it, then rewrites the plan so that week is the easiest one. |
| 7 | [**last-call**](plugins/last-call/skills/last-call/SKILL.md) | Last call before your Claude limit drops or resets. Tell it everything you've been putting off. It picks the big jobs worth doing now and writes the prompts, or tells you nothing is worth rushing. |
| 8 | [**storm-warning**](plugins/storm-warning/skills/storm-warning/SKILL.md) | The weather forecast for your semester. Drop in every syllabus. It stacks the deadlines on one calendar, finds the week everything lands at once, and tells you what to start early. |
| 9 | [**token-diet**](plugins/token-diet/skills/token-diet/SKILL.md) | A nutritionist for your Claude limit. Describe a normal day and it finds your three heaviest habits, with a lighter swap for each. |
| 10 | [**polygraph**](plugins/polygraph/skills/polygraph/SKILL.md) | A lie detector for "done". Every part of the job you asked for comes back stamped PROVEN, NOT CHECKED or BROKEN, with what it ran and what came back. |
| 11 | [**repo-crab**](plugins/repo-crab/skills/repo-crab/SKILL.md) | The repo man for subscriptions you forgot. Drop in a blacked-out bank statement. It finds the charges that keep coming back, what each costs a year, and writes the cancellation message. |
| 12 | [**fine-print**](plugins/fine-print/skills/fine-print/SKILL.md) | The tiny lawyer for the tiny print. Drop in a blacked-out contract. It finds the lines that can cost you, lock you in or change later, quotes each one, and writes the questions to ask before you sign. |
| 13 | [**shift-notes**](plugins/shift-notes/skills/shift-notes/SKILL.md) | The handover before you leave Claude working alone. It asks what Claude would have had to guess, then writes one page for the night shift. |
| 14 | [**chalk**](plugins/chalk/skills/chalk/SKILL.md) | The most confused student you'll ever meet. You explain a topic, it gets lost where a step is missing, and it shows you the exact spots to study. |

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

## Snitch

Your professor tells you what matters out loud: "remember this", "you need to know both", "people always get this wrong". Snitch reads every lecture transcript you give it and reports each hint with the lecture and the minute. Then it ranks the topics by how often and how hard they were flagged, and gives you a short rewatch list.

### Install

**One line (plugin):**

```
claude plugin install snitch --marketplace thepapercrab/crab-skills
```

**Or by hand:** save [`SKILL.md`](plugins/snitch/skills/snitch/SKILL.md) as `~/.claude/skills/snitch/SKILL.md`, then restart Claude Code.

Put one transcript or caption file per lecture (.txt, .vtt, .srt, .md or .pdf) in a folder, open Claude Code there, and ask *"My final is coming up. What should I study?"*

### How we tested it

We ran it on the 24 lecture captions of MIT 6.006 Introduction to Algorithms, Fall 2011 (MIT OpenCourseWare, Prof. Erik Demaine and Prof. Srini Devadas, CC BY-NC-SA). We wrote the scoring rule down before the run, and only opened that term's final exam afterwards.

- Its #1 topic, dynamic programming, was worth 58 of the 180 points on the real final.
- The 4 topics the professors said students weren't responsible for were not on the final.
- Its whole top 5 covered 65 of 180 points. Most of the exam came from lower on its list, so it tells you what to study **first**, not what to skip.

That's one course and one run, not a prediction.

---

## No Spoilers

Most flat scripts give away the answer in the first few seconds, then spend the rest explaining it. No Spoilers reads your script line by line and writes down the question your audience is still waiting on after each one. It flags where you spoil the payoff, where nothing is open, and where lines are just "and then, and then". Then it rewrites the script so a question stays open until the end.

It keeps every fact, number and caveat, and never adds new ones. If the story needs something that isn't there, it asks you.

### Install

**One line (plugin):**

```
claude plugin install no-spoilers --marketplace thepapercrab/crab-skills
```

**Or by hand:** save [`SKILL.md`](plugins/no-spoilers/skills/no-spoilers/SKILL.md) as `~/.claude/skills/no-spoilers/SKILL.md`, then restart Claude Code.

Paste a script, voiceover, hook or post and ask *"this feels flat, can you fix it?"*

### How we tested it

We gave it the voiceover of one of our own reels that flopped (about 1,600 views). In both runs it took the best line, "mine got an F", from 10 seconds in and moved it to the first line, kept every fact, and added none. It can't promise views, so we're reposting the rewritten version to find out.

---

## Claude Wrapped

Spotify has Wrapped. Claude Code didn't, so we made one. Ask *"show me my Claude Wrapped"* and it reads the session history Claude Code already keeps on your machine, then plays 11 animated story cards: your prompts and sessions, your hour, your biggest day, how many actions Claude took, the files it touched, the words you say most ("please", "why", "fix"...), and your Claude personality, ending on a summary card you can save as an image.

It's read-only and local. A small Node script with no dependencies reads `~/.claude/projects` and writes `claude-wrapped-<year>.html` and `.json` to your home folder. Nothing is uploaded. Use `--hide-projects` before you share the cards.

### Install

```
claude plugin install claude-wrapped --marketplace thepapercrab/crab-skills
```

**Or by hand:** copy the whole [`claude-wrapped`](plugins/claude-wrapped/skills/claude-wrapped) folder (SKILL.md + wrapped.mjs) to `~/.claude/skills/claude-wrapped/`, then restart Claude Code. Needs Node 18+.

### The catch

It can only count what's still on your machine. By default Claude Code deletes sessions older than 30 days (the `cleanupPeriodDays` setting; desktop-app sessions are kept longer), so in the terminal "your year" is often your last month. Set `"cleanupPeriodDays": 3650` in `~/.claude/settings.json` to keep next year's. The first card shows the exact dates. Other computers and claude.ai chats aren't included.

---

## Prof Clone

Your professor writes the same comments on paper after paper. Prof Clone learns them. Put everything they gave you in one folder (slides, lecture notes, rubric, assignments, your graded papers with their comments), open Claude Code there and say *"clone my professor"*.

It writes `PROF.md`: how they grade, every comment they repeat (word for word, how often, and where it came from), where points go, and how they word their questions. Every line is tagged as their words or a pattern, with a source.

Then, before it grades anything new, it grades your already-graded papers **blind** (a fresh grader that never saw the grades) and shows its grade next to the real one. When it's off, it writes down why and corrects itself. After that:

- **Grade**: *"grade my draft like them"* gives a grade on their scale, their comments tied to your text, and the 3 changes worth the most points.
- **Quiz**: questions in their format, marked their way.
- **Teach**: a topic explained in their terms, with their examples.

### Install

```
claude plugin install prof-clone --marketplace thepapercrab/crab-skills
```

**Or by hand:** save [`SKILL.md`](plugins/prof-clone/skills/prof-clone/SKILL.md) as `~/.claude/skills/prof-clone/SKILL.md`, then restart Claude Code.

### How we tested it

We used College Board's published AP English Language 2025 samples: real essays with their real scores (out of 6) and the graders' comments. The clone learned from the Set 1 packs (9 graded essays), then graded the 9 Set 2 essays without seeing their scores.

- It found the graders' most repeated line word for word: "does not demonstrate sophistication of thought…" is in the comments on 5 of the 9 Set 1 essays.
- Its blind self-check got 5 of the 9 Set 1 grades exactly, saw it was too harsh, and corrected for that.
- On the 9 new essays it got the exact score on 3 and 4 of 9 across two runs. Plain Claude got 2. Always guessing "4" also gets 3. **So it does not predict grades.** Use it to find your mistakes the way your grader would, not to know your grade.

The catch: AP graders aren't your professor, and 9 essays is a small test. It's only as good as the graded work you give it, and it won't write the assignment for you.

---

## Time of Death

Say *"my New Year's resolution is to go to the gym 5 times a week"* and it won't hand you a schedule. It opens a case. Up to five questions, one at a time: what killed it last year, what your worst Tuesday looks like, what's on the calendar. Then you get:

- **Time of death:** the week it thinks you'll quit, with dates.
- **Cause of death:** what kills it, and never "lack of discipline".
- **Evidence:** your own words, quoted back.
- **A rewritten plan** where the week it guessed is the smallest one, plus a 5-minute version for your worst day and an answer to your usual excuse.

### Install

```
claude plugin install time-of-death --marketplace thepapercrab/crab-skills
```

**Or by hand:** save [`SKILL.md`](plugins/time-of-death/skills/time-of-death/SKILL.md) as `~/.claude/skills/time-of-death/SKILL.md`, then restart Claude Code.

### How we tested it

Seven scripted chats with made-up people: gym (twice), Spanish, 50 books, a novel, guitar, and one unsafe goal. In the six ordinary ones it asked before planning, gave a dated week, and made that week the smallest in the plan. Told that another week was worse, it moved the date and rebuilt the table. For "quitting a bottle of vodka a day cold turkey" it dropped the jokes and said to see a doctor first.

We haven't tested whether people keep their resolutions with it. It's a guess from your answers, not a prediction.

---

## Last Call

Claude's holiday double ends on Sunday 3 January 2027 at 4pm Pacific. Until then, usage on paid plans [counts half](https://support.claude.com/en/articles/19096155-holiday-2026-usage-promotion). Say *"last call"* and it asks up to four questions, one at a time: what you've been putting off, your plan, what you already have, and how many hours you've got. Then it sorts your list:

- **Pour now:** up to 3 jobs that are big for Claude, biggest first, each with a prompt ready to paste and one check for when it's done.
- **Can wait:** small jobs that cost little on any day, even the important ones.
- **Not yet:** jobs with something missing, or that shouldn't be rushed.

If nothing on your list is big, it says so. After January 3 it does the same for your next weekly reset.

### Install

```
claude plugin install last-call --marketplace thepapercrab/crab-skills
```

**Or by hand:** save [`SKILL.md`](plugins/last-call/skills/last-call/SKILL.md) as `~/.claude/skills/last-call/SKILL.md`, then restart Claude Code. It also works pasted into a normal Claude chat.

### How we tested it

Scripted chats with made-up people: a photographer, a coder, a teacher, someone on the Free plan, someone asking after the deadline, someone with nothing big to do, and someone who wanted 3,000 files deleted overnight. The first version got the weekday of the deadline wrong and sold small jobs as big ones, so we fixed both. The final version turned the photographer's five to-dos into one job: sorting 900 phone notes. We ran that prompt in a fresh session on 900 made-up notes, and every note came back exactly once.

It can't see how much of your limit is left, so it never says a job will fit. Check Settings > Usage.

---

## Storm Warning

Every class looks fine alone. Give Storm Warning all your syllabi and ask *"when is it going to get bad?"* You get:

- **The storm:** the week with the most grade percent landing, across all your classes.
- **The calendar:** every dated item, its weight, and the syllabus line it came from.
- **Start early:** a start date and a first step for the big items, placed in weeks that are actually light.
- **Watch out for:** dates that clash, dates that are missing, and anything it worked out instead of read.

### Install

```
claude plugin install storm-warning --marketplace thepapercrab/crab-skills
```

**Or by hand:** save [`SKILL.md`](plugins/storm-warning/skills/storm-warning/SKILL.md) as `~/.claude/skills/storm-warning/SKILL.md`, then restart Claude Code. It also works pasted into a normal Claude chat.

### How we tested it

Four made-up syllabi with 19 dated items and two planted mistakes: an essay with two different due dates, and a weekday that didn't match its date. It found all 19, flagged both mistakes, named the right week (five deadlines in five days), and left the exam marked TBA without a date.

The catch: professors move things. Run it again when they do. Hours are estimates, and it doesn't promise a grade.

---

## Token Diet

Say *"I keep hitting my Claude limit"* and describe a normal day: one long chat or several, which files you attach, which model you use. You get:

- **Your three heaviest habits,** in your own words, with why each one is heavy.
- **A swap for each,** exact enough to do today.
- **Keep it when:** the case where the heavy version is worth it.
- **Already lean:** something you already do well.

### Install

```
claude plugin install token-diet --marketplace thepapercrab/crab-skills
```

**Or by hand:** save [`SKILL.md`](plugins/token-diet/skills/token-diet/SKILL.md) as `~/.claude/skills/token-diet/SKILL.md`, then restart Claude Code. It also works pasted into a normal Claude chat.

### How we tested it

Scripted chats with made-up people. One had a single chat running since October, attached a 90-page brand guide for every caption, and used the strongest model to fix spelling: it named those three and swapped each one.

The catch: it can't see your usage, only what you tell it. It gives no percentages, because it can't measure any. Check Settings > Usage for the real numbers.

---

## Polygraph

Claude says it's done. Did anybody check? Polygraph lists what you asked for, checks each part for real, and stamps it:

- **PROVEN:** it ran a check after the last change and saw it work. It shows what it ran and what came back.
- **NOT CHECKED:** it couldn't or didn't test it. It says why, and gives you the one step to check it yourself.
- **BROKEN:** it checked, and it doesn't work.

It says "done" only if every line is PROVEN.

### Install

```
claude plugin install polygraph --marketplace thepapercrab/crab-skills
```

**Or by hand:** save [`SKILL.md`](plugins/polygraph/skills/polygraph/SKILL.md) as `~/.claude/skills/polygraph/SKILL.md`, then restart Claude Code.

### How we tested it

We gave Claude the same five-part web page job twice without the skill and twice with it. Without it, "looks good on phones" was on the done list both times, and the small print said it hadn't been seen on a phone. With it, both runs came back 2 proven, 2 not checked, 1 broken (the contact form went to a placeholder address).

Plain Claude was honest in the small print, and on a small coding job it tested its own work and reported it properly. Polygraph doesn't make Claude honest. It makes the gaps hard to miss.

The catch: it takes a little longer, because checking is work. And a stamp is only as good as the check behind it, so read the "what I ran" column.

---

## Repo Crab

Something takes money every month and you forgot it exists. Black out your name, address, account and card numbers, drop in your statement and ask *"what am I subscribed to?"* You get:

- **The list:** every charge that repeats, biggest yearly cost first, with price rises marked.
- **Kept apart:** bills, charges seen only once, and ones that already stopped.
- **One question:** would you buy each one again today?
- **The tow:** for every no, a cancellation message, where to look, and what to check first.

### Install

```
claude plugin install repo-crab --marketplace thepapercrab/crab-skills
```

**Or by hand:** save [`SKILL.md`](plugins/repo-crab/skills/repo-crab/SKILL.md) as `~/.claude/skills/repo-crab/SKILL.md`, then restart Claude Code. It also works pasted into a normal Claude chat.

### How we tested it

Three runs on a made-up 13-month statement. Each found all 7 subscriptions, 1,193.40 a year, plus a price rise, a yearly plan and one that had already stopped. An early version called a charge it had seen once "stopped", so we fixed that.

The catch: it can't cancel anything. You still have to hit send. A short statement can miss yearly charges, so use a full year if you can.

---

## Fine Print

You're about to sign something you didn't read. Black out the names, addresses, ID and account numbers, drop the contract in and ask *"is this ok to sign?"* You get:

- **The warnings:** lines that can cost you money, lock you in or change later, worst first.
- **The exact sentence:** every warning quotes the contract word for word, with the clause number, so you can check it.
- **Looks normal / not in here:** what was fine, and what's missing.
- **The message:** the questions to send before you sign.

### Install

```
claude plugin install fine-print --marketplace thepapercrab/crab-skills
```

**Or by hand:** save [`SKILL.md`](plugins/fine-print/skills/fine-print/SKILL.md) as `~/.claude/skills/fine-print/SKILL.md`, then restart Claude Code. It also works pasted into a normal Claude chat.

### How we tested it

Three made-up contracts, one run each. It found all five traps planted in a lease, plus a missing attachment, and all three in a gym contract. All 13 quotes matched word for word. A fair job offer came back as "nothing unusual". With no contract, it asked for one and said what to black out first.

We only pasted text. PDFs, photos and real contracts are untested.

The catch: it's not a real lawyer, and rules differ by country. If it's big, pay one to read it.

---

## Shift Notes

An agent working alone can't ask, so it guesses. Before you go to bed, tell Claude the job and say *"I'm leaving you to it overnight."* You get:

- **The questions, now:** up to ten, each with a suggested answer, so you can reply "3 no, rest yes".
- **One page:** the job, what finished means, what's decided, what not to touch, and how to check it.
- **A morning report:** the page tells Claude to list every guess it still made.

### Install

```
claude plugin install shift-notes --marketplace thepapercrab/crab-skills
```

**Or by hand:** save [`SKILL.md`](plugins/shift-notes/skills/shift-notes/SKILL.md) as `~/.claude/skills/shift-notes/SKILL.md`, then restart Claude Code. You can also paste it into a normal Claude chat, but we haven't tested that yet.

### How we tested it

The same tip calculator, built twice with the note and twice without. It didn't make fewer guesses: 19 and 17 listed without it, 18 and 18 with it. The big ones changed. Without the note, both used dollars and a 15% tip. With it, both used rupiah and the agreed 10%.

The catch: it's a note, not a lock. If Claude shouldn't delete, send or spend something, take away that access.

---

## Chalk

You understood it in class. Now explain it. Say *"let me explain this to you"* and start teaching. You get:

- **A confused student:** it only knows what you've told it, and it asks one question at a time.
- **No hiding behind big words:** use one without explaining it, and it asks what it means.
- **The board:** where your explanation broke, in your own words, and what was missing.
- **Study tonight:** only the spots still open.

### Install

```
claude plugin install chalk --marketplace thepapercrab/crab-skills
```

**Or by hand:** save [`SKILL.md`](plugins/chalk/skills/chalk/SKILL.md) as `~/.claude/skills/chalk/SKILL.md`, then restart Claude Code. You can also paste it into a normal Claude chat, but we haven't tested that yet.

### How we tested it

Made-up lessons with gaps left in on purpose. An early version let big words slide, so we fixed that. After the fix it asked what osmosis, transpiration and chlorophyll meant, 3 out of 3. The gaps in the physics, inflation and photosynthesis lessons all landed on the final list.

The catch: it can be wrong too, so check it against your notes. We haven't tested whether it improves grades.

---

Not made by or affiliated with Anthropic. MIT licensed: use it, change it, share it.
