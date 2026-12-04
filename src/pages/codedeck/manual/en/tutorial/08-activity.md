---
layout: ../../../../../layouts/Manual.astro
title: "Looking back and notifications: Activity"
nav: "Activity"
part: 2
order: 8
purpose: >-
  You look back over the last few hours, keep an eye on your accounts' usage and decide when CodeDeck lets you know.
translation: /codedeck/manual/de/tutorial/08-aktivitaet/
---

When several AI sessions work spread over the day, it's easy to lose track: what did I set in motion today? How long did the AI work, and how long did it wait for me? Will my quota last until the evening? The **Activity** tab answers these questions. At the end of this chapter you also learn how CodeDeck lets you know when a session needs you while you are working in another window.

## The time range

At the top of the tab, under **Looking back on**, you choose how far back you want to look: **2 h**, **6 h**, **24 h**, **48 h**, **3 days** or **7 days**. All cards below it follow this time range.

## Usage and what is left

Most coding agents work with a **quota**: within a certain period you may use only a certain amount, after which you have to wait until it starts again. The first card shows for each of your accounts how much of it is used, with Claude Code for example for the last five hours and for the week.

![The card "Usage and what is left" with the time range "24 h" above it: for Work one bar each for the last 5 hours (38 %) and the week (31 %), for Private 86 % in the last 5 hours with the warning "won't last until the reset" and 48 % in the week, for codex 12 % in the month; below each bar the time until the reset and how much of the period has passed](/codedeck/manual/en/aktivitaet-verbrauch.webp)

Each bar says what percentage is used, when the quota starts again and how much of the period has already passed. The vertical mark in the bar shows that share of the time: if the bar reaches beyond the mark, you are using it up faster than time goes by. If CodeDeck projects your pace so far and it gets tight, the bar changes colour and warns **won't last until the reset**.

CodeDeck doesn't estimate anything here; the figures come from the coding agent itself. That is why they only appear once a session has worked with this account. A short version is always at the very bottom of the sessions column. A click on it brings you here. There is more on this under [Accounts and usage](/codedeck/manual/en/reference/accounts/).

## Your requests

The card **Your requests** lists all prompts you gave your sessions in the chosen time range, the newest at the top. Above them is a **timeline** in which each session has a row of its own.

![The card "Your requests": at the top the timeline from 13:00 to 16:30 with three sessions and their blocks, below it the legend "working", "asks", "in the background", "snapshot before a turn" and "now"; below that today's requests, each with the session's sign, the time, the prompt in quotation marks, the session's answer, the duration and the number of files, one of them also with "waited 8 min for your permission"](/codedeck/manual/en/aktivitaet-anfragen.webp)

The blocks in the timeline show what a session did when:

- A **filled block** means that the session was working.
- A **framed block** means that the session asked you something and waited for your answer.
- A **striped block** means that the turn was over, but something the session had started kept running, for example a build. If CodeDeck doesn't know when it ended, the block fades out.
- A small **triangle** below the row marks a snapshot before a turn, that is, a backup of your project files that you can return to.
- The vertical line shows the current time.

With **Ctrl** and the mouse wheel you zoom in at the position of the mouse pointer, dragging moves the view, and a double click shows everything again. The buttons at the top left do the same. The question mark next to them explains all the signs.

Below the timeline is each **request** with the session's sign and the time. You see your prompt, the beginning of what the session answered at the end, how long the turn took and how many files it wrote. If the session waited for your permission along the way, that is shown too, with the command it was about. A click on a request opens the turn in the Changes tab, as you know it from [chapter 5](/codedeck/manual/en/tutorial/05-changes/).

## How you worked with the AI

The last card sums up the time range in a few figures: how many requests you made, how long the AI worked, how long a request takes on average, how many sessions ran at the same time and how long sessions waited for you.

![The card "How you worked with the AI": 4 requests in 3 AI sessions, the AI worked 1 h 12 min, a request takes 18 min typically, 1 session at a time, sessions waited 8 min for you, 8 min of it for permissions; below it a bar chart over the time range and "Waited most often for permission to run: cargo test"](/codedeck/manual/en/aktivitaet-arbeit.webp)

The last line names the command for which sessions most often waited for your permission. If the same harmless command shows up there again and again, it's worth allowing it permanently in your coding agent's settings. Then your sessions carry on working without interruption.

## The bell

The **bell** on the right of the tab bar opens **Notices and tips**. There you find tips on the tab that is open right now under **Good to know here**, and the latest events in the project under **What happened**: who began and finished which turn and which files they wrote.

![The open bell "Notices and tips": at the top "Good to know here" with two tips, below it "What happened" with the latest events and their times, then "What each coding agent can do with CodeDeck" with one list each for Claude Code and Codex CLI, at the very bottom "Detected on this computer"](/codedeck/manual/en/aktivitaet-glocke.webp)

Below that, **What each coding agent can do with CodeDeck** shows which abilities CodeDeck can use with each of your coding agents. Codex, for example, cannot be opened in a desktop app. **Detected on this computer** names the programs CodeDeck has found, such as Git, tmux and your terminal.

## When CodeDeck lets you know

When you are working in another window, you don't see that a session is asking you something. That is why CodeDeck lets you know in several ways. A project's mark in the project bar carries a **number** when sessions there are asking, and a **dot** when a turn is finished. The window's icon in the taskbar carries the same sign, and the window title says what is waiting.

When CodeDeck should also actively let you know, you decide in the **quick settings**, which you open with the symbol at the bottom of the project bar. Under **Tell me when I look elsewhere** you choose for what: when a session asks, when a turn is finished or when a git command fails. Below that you choose how: in the taskbar or as a notification of your desktop. With **Do not disturb** you turn the notifications off for a while, for example during a meeting. Then only the window title says so.

## Try it out

Give a session a task and open the **Activity** tab while it works. Choose **2 h** and watch a block grow in its row. When it is finished, click its request and look at the turn. Then switch on **Do not disturb** for an hour in the quick settings, and off again.

## More on this

- [Accounts and usage](/codedeck/manual/en/reference/accounts/): setting up usage, and several accounts.
- [Notifications](/codedeck/manual/en/reference/attention/): all the ways CodeDeck lets you know, and "Do not disturb".
- [Snapshots](/codedeck/manual/en/reference/snapshots/): when CodeDeck creates them and how long they stay.
