---
layout: ../../../../../layouts/Manual.astro
title: "Getting a second opinion"
nav: "Second opinion"
part: 2
order: 7
purpose: >-
  You have another AI check a session's work, read its findings and pass the important ones on to the session that carries on with the work.
translation: /codedeck/manual/de/tutorial/07-zweite-meinung/
---

An AI that has just built something easily overlooks its own mistakes, just like a person. Before you commit, a second look is therefore sometimes worth it: another AI session reads the changes with a fresh mind and tells you what strikes it. In CodeDeck this is called **Second opinion**. It is most useful when the reviewing session runs with a different coding agent, for example Codex for the work of Claude Code or the other way round.

## Asking for a second opinion

You find the button **Second opinion** in several places: on the card of a session whose turn is finished, in the header of every repository and every session group in the Changes tab, and in a file's menu. A click opens the dialog.

![The dialog "Second opinion on Config defaults": under "What" the choice "its latest turn" or "all uncommitted changes", under "Who" the accounts "Codex · codex" (chosen), "Claude · Work", "Claude · Private" and one more, plus the field "Look at", under "As" the choice "Report" or "Conversation" with an explanation, at the bottom "Cancel" and "Ask for it"](/codedeck/manual/en/zweite-meinung-dialog.webp)

- **What** decides what is checked: the session's latest turn, all uncommitted changes, or everything that isn't pushed yet.
- **Who** chooses the account the reviewing session runs with. Accounts with a different coding agent come first, because they have the most independent view. Accounts that aren't connected are greyed out.
- **Look at** is free. Here you write what the review should pay special attention to, for example "error cases" or "readability".
- **As** decides how the review runs. A **report** runs without a window of its own and may only read. The findings then appear on the files and on its card. A **conversation** starts in a terminal of its own, likewise only reading, and there you can ask follow-up questions.

CodeDeck writes the task for the review for you. It names the changes and quotes what the session was asked for and what it said at the end. The task is saved as a file in `.scratch/handovers/`, so you can read it at any time. **Ask for it** starts the reviewing session.

## While the review runs

The reviewing session appears as a card of its own in the sessions column, with the chip **Reviewer**. If it runs as a report, the button **Read along** opens its terminal in case you want to watch. When it is finished, its card shows how many **findings** it has.

![The card of a reviewing session with the chip "Reviewer" and the state "finished", below it its last words and the buttons "Turn" and "3 findings"](/codedeck/manual/en/zweite-meinung-karte.webp)

You also see the findings where they belong: on the files concerned in the Changes tab and in a file's file card, each with the line it is about.

## Passing the findings on

A click on **Findings** opens the result of the review.

![The dialog "Findings of “Config defaults”": at the top the verdict "Nearly done: catch the empty value first.", below it the whole report to unfold, then under "1 Choose the findings to work through" the groups Must, Should and Could with one finding each and "take all", under "2 Instruction for …" the suggested text, at the bottom "Hand it over to" with the session "Per-client rate limit for orders" and the buttons "Cancel" and "Keep and copy the instruction"](/codedeck/manual/en/zweite-meinung-befunde.webp)

At the top is the review's **verdict** in one sentence. Below it you can unfold the whole **report**, as the reviewing session wrote it. The findings are sorted by weight: **Must**, **Should** and **Could**. With the check boxes you choose which of them are to be worked through. **take all** chooses a whole group.

From your choice, CodeDeck suggests an **instruction**, which you can change freely. Under **Hand it over to** you choose the session that carries on with the work, usually the one whose work was reviewed. **Keep and copy the instruction** puts the instruction on the clipboard and opens the session. There you paste it yourself and send it, because CodeDeck never types anything into a session.

Once the session has worked through the findings, its card offers **Second opinion again**. The request then goes to the same reviewing session, which still knows its first report and can check specifically whether the findings have been dealt with.

## Passing on a file

Sometimes you don't want a review but simply to give a task to a fresh session, for example a concept another session wrote. For this, a file's menu has **Pass on to…**. It starts a new session that works with this file as its task. In the dialog you can add what it should do with it. If you then want its result checked, you get a second opinion against the same file.

## Try it out

Have a session make a small change. After its turn, click **Second opinion**, choose an account with a different coding agent if you have one, and ask for a **report**. Watch the reviewing session appear in the column and finish. Then open its **findings**, choose one, copy the instruction and give it to the first session. When it is finished, have it checked with **Second opinion again**.

## More on this

- [AI sessions](/codedeck/manual/en/reference/sessions/): sessions that only read, and sessions in the background.
- [Accounts and usage](/codedeck/manual/en/reference/accounts/): several accounts and coding agents side by side.
