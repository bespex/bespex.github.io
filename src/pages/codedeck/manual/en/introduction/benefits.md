---
layout: ../../../../../layouts/Manual.astro
title: "What CodeDeck takes off your hands"
nav: "What it does for you"
part: 1
order: 2
purpose: >-
  This page uses six everyday questions to show how CodeDeck helps you when you program with an AI.
translation: /codedeck/manual/de/einleitung/nutzen/
---

When you work with a coding agent, the same questions come up again and again. On this page you'll find them in order, the way they turn up over a working day, each with the answer CodeDeck gives.

## What are my AI sessions doing right now?

As soon as more than one **AI session** is running, it's easy to lose track. Perhaps one session is working on a new feature while a second is revising the documentation, and a third one you started last night and almost forgot.

CodeDeck shows you all sessions of a project in one list. Each session says in a few words what it is doing right now and how long it has been at it. Each session also gets a **colour** of its own and a short name, which it keeps everywhere. So even on a changed file or on a snapshot you immediately recognize which session is behind it.

If you work on several projects, the **project bar** at the left edge of the window shows you in which project a session needs something from you right now. You don't have to open each project one by one for that.

## Is a session waiting for me?

An AI session often stops because it has a question or asks for permission to run a command. If you are working in another window at the moment, it can sit there waiting unnoticed for a long time.

CodeDeck clearly highlights such sessions and tells you **what they are waiting for**. In the same way you find out when a session has finished its work and is waiting for your next task. If you like, CodeDeck then also lets you know through the taskbar and with a notification on the desktop. If you don't want to be disturbed right now, you switch these notifications off for a while.

## What did the AI change?

When a session has finished a task, you want to know what it changed in your project. In the chat, that has long scrolled out of sight and is spread over many messages.

CodeDeck shows you the changes in one place, sorted by the sessions that made them. For each file you see whether it is new, deleted, renamed or edited, and with one click the changed lines, the so-called **diff**. You can also look at exactly one **turn**, that is everything a session did in response to a single prompt. You tick off the files you have looked at, so you don't lose the thread when there are many changes.

Whatever deserves special attention, CodeDeck highlights under **Look at this**, for example a disabled test, a new dependency or a forgotten test output. And when you aren't sure about a larger change, you get a **second opinion**: another AI session, preferably with a different coding agent, checks the work and tells you its findings.

## How safe is my work, and how do I get back?

Sometimes you don't like the result of a turn, or the AI has gone down the wrong path. Without precautions it is tedious to restore the state from before, especially if you have changed other things since the last commit.

That's why CodeDeck creates a **snapshot** on its own, a backup of your project files, before a session changes something in your project for the first time in a turn, and another one when it is done. Under **Earlier states** you see these snapshots next to your commits. Click a snapshot and you see what has changed since then, and with **Go back to here…** you restore the files as they were at that moment. Before CodeDeck does that, it also saves the current state. So you can undo the step back as well.

The Changes tab also shows your work as a **way** with three stations: what isn't committed yet, what is committed but not pushed yet, and what is already on the server. So you see at a glance how safe your work is right now, and you commit and push right there in the same place.

## How do I tell the AI exactly what I mean?

Often you want to show the AI something specific for the next step: a file it should take as a model, the work of another session, or a single line where something caught your eye. Typing out paths and describing places is tedious and error-prone.

In CodeDeck you copy a **reference** to a file, a folder, a session or a task from your plan with one click and paste it in the chat. If it is about a particular place, you write an **@ai comment** directly into the file, either in your editor or from the diff. Every session CodeDeck knows understands that such a comment is an instruction at exactly that place, and deletes it once it has dealt with it. CodeDeck keeps count of which comments are still open.

If you already know what comes next while a session is still working, you write the prompt down in advance. It then waits at the bottom of the session column under **Ready to start** until you start it with a new session or give it to a running one.

## What's next, and what did the AI draft along the way?

Besides the single turn there is the bigger question of how the project goes on. And during a turn, more than the actual code often comes into being: a sketch, a concept to look at, a small test script or a page the AI has published somewhere. Such things usually don't belong in the project, but they shouldn't get lost either.

The **Workbench** shows you both. At the top is the **plan** of your project from the files `ROADMAP.md` and `TODO.md`, with the current stage and the next task. Below it are the AI's **drafts**. CodeDeck asks every session at its start to put drafts into a folder of their own in the project, which Git ignores. What you want to keep you move into the project or pin; the rest CodeDeck clears away on its own after a while.
