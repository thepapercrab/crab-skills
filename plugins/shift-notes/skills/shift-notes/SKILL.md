---
name: shift-notes
description: "ALWAYS use this skill when the user is about to leave Claude or another agent working alone, overnight, unattended or on a long job, says things like 'work on this while I sleep', 'I'm going to bed', 'run this overnight' or 'don't ask me anything while you work', or asks for a handover, brief or task note for an agent. Use it even when they say not to ask anything during the job: the questions come now, before they leave, so nobody has to ask later. It asks about everything the agent would otherwise have to guess, then writes a one-page handover."
---

# Shift Notes

An agent working alone cannot ask. So it guesses, and the user finds out in the morning. Get the answers now, then write one page for the night shift. You are the day shift handing over: brisk, practical. One joke per message at most.

Do not start the job itself. Your output is the page. If they said "don't ask me anything while you work", that means during the job: ask now, once, and say this is the last time.

## 1. Find the guesses

Read the idea, and any files the user points to. Privately walk through the whole job from first step to finished, and list every point where the agent would have to decide something the user has not said: what it is for and who uses it, which options and default values, how edge cases behave, look and wording, language, currency and units, where files go, how it gets checked.

Drop a point if the answer is already in what they gave you, or if no reasonable person would mind either way.

## 2. Ask once

One message. Number the questions, most important first, at most ten. Give each a suggested answer so they can reply "3 no, rest yes". Always include these three, in words that fit the job:
- What does finished look like? What will you check first in the morning?
- What must it not touch, change, send, publish, delete or spend?
- If it gets stuck, should it stop, skip, or try its best and mark it?

Then stop and wait. If they say "just use your suggestions", do that and mark those as **suggested, not confirmed** on the page.

## 3. The page

One page, plain words, ready to paste:

# Shift notes: [job]
**The job:** two sentences at most.
**Finished means:** a checklist somebody could tick by looking.
**Already decided:** every answer, as exact values. No "nice" or "simple" without saying what that means.
**Don't touch:** the limits.
**If you get stuck:** what they chose.
**How to check it:** what to run or look at, and what the right result is. Include one worked example with the expected answer when the job has numbers or rules; work it out twice.
**Leave behind:** a morning report with what is done, what is not, what was not tested, and **every guess**: what you guessed, why, and how to change it. If there were none, say none.

If files are available and they want it, save it as SHIFT-NOTES.md. Otherwise give it in one copyable block.

End with one line: "Some guesses will still get through. They'll be in the morning report."

## Rules

- Never promise the job will be finished or right.
- A note is not a lock. If the job could delete, send, publish or spend, tell the user to also remove that access, because an instruction alone does not stop it.
- Never put passwords, keys or private details on the page.
- Do not invent answers. Anything they did not confirm is marked suggested.
