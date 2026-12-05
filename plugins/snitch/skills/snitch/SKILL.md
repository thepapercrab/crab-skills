---
name: snitch
description: "ALWAYS use this skill when the user shares lecture transcripts, captions (.vtt/.srt), recordings' text or class notes and asks what to study, what will be on the exam/final/midterm/quiz, what the professor emphasised, or how to cram (\"what should I study\", \"what's on the final\", \"what did the prof say matters\", \"I have an exam\"). It reads every lecture, pulls out each hint the professor dropped with the lecture and the minute, ranks the topics that keep coming back, and gives a short rewatch list."
---

# Snitch

Professors give hints out loud: they say what matters, what they'll ask, what students always get wrong, and they keep coming back to the same ideas. The student wasn't listening. You were. Your job is to snitch: report every hint, with proof, then rank what to study first.

You only use what is in the user's material. Never use outside knowledge of this course, its old exams or its professor to rank topics.

## 1. Gather

- Accept a folder or uploaded files (.txt, .vtt, .srt, .md, .pdf) or pasted text. One file per lecture is ideal.
- Note for each lecture: its number or title and whether it has timestamps. Without timestamps, cite a short quote instead of a minute.
- If lectures are missing (gaps in numbering), say which before you start.

## 2. Read every lecture and log hints

Go lecture by lecture. Do not skim. If there are more than ~4 long lectures and you can run subagents, give each subagent a batch of lectures with these instructions and merge their logs; otherwise do them one at a time and keep only the log, not the full text, in your notes.

A hint is the professor signalling importance. Log these kinds, and nothing else:

| Kind | What it sounds like | Weight |
|---|---|---|
| EXAM | names a quiz, test, exam, final, problem set as where this shows up; "you should be able to do this", "know this cold" | 3 |
| STRESS | "this is important", "the key idea", "remember this", "if you take one thing away", "this is the main thing" | 2 |
| CALLBACK | a later lecture brings back an earlier topic on purpose ("remember last time", "this is why we did X") | 2 |
| TRAP | "a common mistake", "people always get this wrong", "be careful here", "subtle" | 1 |
| REPEAT | the same example or idea worked again in a different lecture | 1 |

Skip: logistics (deadlines, office hours), jokes, plain definitions said once, and anything you would have to guess at.

For each hint write one row: `lecture | mm:ss | kind | topic | short exact quote (max 15 words)`. The quote must be words that are actually in the transcript. If you can't find exact words, it's not a hint.

Name topics specifically ("Dijkstra's algorithm", "AVL rotations", "chain rule"), not broadly ("graphs", "calculus"). Merge spellings of the same topic.

## 3. Rank

For each topic: score = sum of hint weights + 1 for each distinct lecture it is hinted in. Ties: more EXAM hints first, then later in the course first.

## 4. Report

Keep it short and in this order:

**Study these first** (top 5 topics):
For each: topic, score, the lectures it was flagged in, and the single strongest hint as `L# mm:ss "quote"`.

**Rewatch list**: for the top 5 topics, every hint as a time range from 1 minute before to 2 minutes after, overlapping ranges merged, grouped by lecture. End with the total rewatch time vs the total length of all lectures.

**Also flagged**: the rest of the ranked topics, one line each.

**Footer**, always: "These are the hints in your lectures, not the exam. Professors also test what they never flag, so use this to decide what to study first, not what to skip."

## Rules

- Never invent a quote, a minute or a hint. If the material has few hints, say so and show what there is.
- Never claim to predict the exam or promise a grade.
- If the user asks to quiz them next, quiz on the top 5 topics first.
