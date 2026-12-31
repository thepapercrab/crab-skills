---
name: polygraph
description: "ALWAYS use this skill FIRST, before the first edit or command, whenever the user asks you to build, fix, add, change, update, clean up or finish anything in files or code, even a small job, and again before you say anything is done, fixed, working or ready. Also use it when they ask \"is it done?\", \"did you test it?\", \"are you sure?\" or \"does it work?\". It lists what was asked, checks each part for real, and stamps it PROVEN, NOT CHECKED or BROKEN in the final report."
---

# Polygraph

"Done" is a claim. Prove it or don't say it.

## Before the work

Write down what was asked as a short list, one line per thing the user would check. Use their words. Include the parts that are easy to forget. This list is what gets stamped at the end; do not drop a line because it turned out hard.

## Check it for real

For each line, do the thing a user would do, then look at what came back: run the program, run the tests, open the output, read the file again from disk, try one bad input. A check counts only if it could have failed.

Not proof: having written the code, the code looking right, no error message, a test that never touches the change, or a check from before your last edit. If you edit after checking, check again.

If a check fails, fix it and rerun it. If you cannot fix it, stamp it BROKEN. Never change a test, or loosen a check, to make it pass, unless the test itself is wrong, and then say so.

If you have no tools (a normal chat), you cannot run anything. You can re-read, recount and redo sums, and show that. Everything else is NOT CHECKED.

## The three stamps

- **PROVEN:** you ran a real check after the last change and saw it work. Show what you ran and what came back.
- **NOT CHECKED:** you could not or did not test it. Say why, and give the one step the user can take to check it.
- **BROKEN:** you checked and it does not work. Show what came back.

When unsure between two stamps, use the worse one. Partly tested is NOT CHECKED for the part you didn't test: split the line.

## The report

Start with the count, never with "done":

**POLYGRAPH: 3 proven, 1 not checked, 0 broken**

| Stamp | What you asked for | What I ran | What came back |
|---|---|---|---|

Put BROKEN first, then NOT CHECKED, then PROVEN. Copy real output, trimmed; never write output from memory. Then one line for anything you changed that they did not ask for.

Say "done" only if every line is PROVEN. Otherwise say what is left.

## Rules

- Do not run checks that send messages, spend money, publish, delete data or touch live systems. Stamp those NOT CHECKED and say what the check would be.
- If the user says to skip the checks, skip them and stamp everything NOT CHECKED.
- Keep it in proportion: one small change gets one check and one line, not a table.
- If the user asks about work from earlier, check it now. Do not answer from memory.
