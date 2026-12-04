---
layout: ../../../../../layouts/Manual.astro
title: "The project window"
nav: "The project window"
part: 2
order: 2
purpose: >-
  You get to know the parts of the project window, know where to find what, and switch between your projects.
translation: /codedeck/manual/de/tutorial/02-projektfenster/
---

In the previous chapter you opened your first project. The window that opened is the **project window**. It always shows you one project with everything that belongs to it: its AI sessions, its files, what has changed in it and what's next. This window is where you spend most of your time with CodeDeck. This chapter gives you an overview of its parts, shows you how to switch between projects, and introduces the menus you can reach from anywhere.

## The parts at a glance

The project window is divided into columns, which you read from left to right. Each one answers a question that comes up when you work with the AI.

![The project window with all parts, numbered 1 to 5: on the far left the narrow project bar, next to it the AI sessions, then the files of the project, on the right the deck with the line "Next up" and the tabs Changes, Workbench and Activity](/codedeck/manual/en/projektfenster-bereiche.webp)

1. **The project bar** on the far left shows your pinned projects and whether an AI session is waiting for you in another project. You use it to switch projects. The section [Switching projects](#switching-projects) further down explains how.
2. **The sessions** show all AI sessions of this project, what they are doing right now and whether one is waiting for you. At the top of this column are the name and the folder of the project and the button **New session**, further down the prompts that are **Ready to start**, and at the very bottom the usage of your accounts. That is the subject of chapter 3, [Start an AI session](/codedeck/manual/en/tutorial/03-start-session/).
3. **The files** show your whole project as a tree, not just what the AI has touched. The toolbar above them shows the branch you are working on, and from there you reach the git actions. Below the tree is the **file card** of the selected file. That is the subject of chapter 4, [Files, references and comments](/codedeck/manual/en/tutorial/04-files/).
4. **Next up** is the line at the top of the deck. It shows the current stage from your project's plan and the next task, provided your project has a file `ROADMAP.md`. A click on it opens the plan in the Workbench; more on this in chapter 6, [Workbench](/codedeck/manual/en/tutorial/06-workbench/).
5. **The deck** is the large working area on the right. It has three tabs: **Changes** shows the way of your work from what isn't committed yet to the server (chapter 5, [Changes](/codedeck/manual/en/tutorial/05-changes/)), **Workbench** shows the plan and the AI's drafts (chapter 6), and **Activity** a look back over the last few hours and the usage (chapter 8, [Activity and notifications](/codedeck/manual/en/tutorial/08-activity/)). The number on the Changes tab counts the files that aren't committed yet; a dot on the Workbench tab shows that something new is there. On the right of the tab bar is the question the open tab answers, and next to it the bell opens the latest events and tips.

A project opens in the Changes tab. You don't have to memorise this layout right away. Every symbol in CodeDeck explains itself in a small tooltip when you point at it with the mouse. And the tour **Tutorial: project window** in the CodeDeck menu highlights the parts one after another again whenever you want.

## Switching projects

The **project bar** is narrow and shows each project as a **mark** with a short name below it. CodeDeck gives every project a colour of its own and at first shows the first letter of its name, so that you can tell the projects apart in your desktop's taskbar as well. The project this window is showing right now is highlighted.

At the top of the bar are the projects you have **pinned**. On the first start, CodeDeck pins the three projects you opened last. Below them, other projects appear **for a while** as well, namely those in which an AI session is asking you something or has finished its turn. They stay there until you have looked at them. A **number** on a mark means that sessions there are asking something, a **dot** that a turn is finished. That way you see whether something is going on in another project without opening it.

**A click on a mark** shows the project in this window. CodeDeck remembers for each project which tab was open and what you were looking at, so when you switch back you carry on where you left off. **Ctrl+Tab** takes you back to the previous project at any time. If you would rather have a project in a window of its own next to the current one, click it while holding **Ctrl**, or with the middle mouse button. A right click on a mark opens a small menu in which you pin or unpin the project.

You reach a project that isn't in the bar with a **right click on an empty spot** of the bar. A selection of all your projects then opens, sorted by groups and with a search field. With the pin next to a project you pin it to the bar.

![The selection of all projects after a right click on the project bar: at the top the field "Search projects…", below it the groups "acme" and "projects" with their projects, pins for pinning and "asks" or "done" on projects in which a session is waiting, at the very bottom "Manage projects…"](/codedeck/manual/en/projektfenster-auswahl.webp)

## The project management

The **CodeDeck logo** at the very top left opens the **project management** above the window. **Ctrl+Shift+P** does the same, and the same key combination or **Esc** closes it again. It is the same list you know as the start page from the [previous chapter](/codedeck/manual/en/tutorial/01-preparation/).

![The project management above the project window: at the top the search, "Sort by name" and "Add", below it the filters "All", "Pinned" and "Needs you", the group cards "acme" and "projects" and on the right the summary with "Needs you", AI sessions, plans and "Last started with"](/codedeck/manual/en/projektfenster-verwaltung.webp)

The projects stand here in **group cards**, one card for each folder that holds several of your projects. With the filters at the top you show all projects, only the pinned ones or only those in which something **needs you**. **Ctrl+F** takes you to the search field. Within a group you arrange the projects by dragging them with the mouse to another place.

A **click** on a project selects it, and its details appear on the right: its AI sessions with the ways into them, its plan and buttons for opening it, for the folder, the terminal and for pinning. Without a selection, the right side shows a summary of all projects. A **double click** opens a project in this window. A right click on a project opens its menu. There you find, for example, **Change mark…**: you pick a symbol, an emoji or a letter and set the colour. The mark then appears in the project bar and in the window's icon in the taskbar.

You add new projects here with **Add**, as described in the [previous chapter](/codedeck/manual/en/tutorial/01-preparation/).

## The CodeDeck menu and the quick settings

Below the logo, at the top of the project bar, the ☰ symbol opens the **CodeDeck menu**. It holds everything that does not belong to a particular project.

![The CodeDeck menu with the entries About CodeDeck, Settings…, Welcome and computer check, Tutorial: project window, Tutorial: keyboard shortcuts, Manual, Website, Copy diagnostics, Report a problem… and Close project](/codedeck/manual/en/projektfenster-menue.webp)

- **About CodeDeck** shows the version and the licence.
- **Settings…** opens the settings in a window of their own, among them the language and the colour scheme under **Interface** and your coding agents under **Coding agents**.
- **Welcome and computer check** opens the welcome window from the first chapter again, for example after you have installed a missing program.
- **Tutorial: project window** starts the tour of the window, and **Tutorial: keyboard shortcuts** shows you the most important keyboard shortcuts.
- **Manual** and **Website** open CodeDeck's pages in the browser.
- **Copy diagnostics** puts details about your CodeDeck version, your desktop and the connections on the clipboard. You need them when you report a problem with **Report a problem…**.
- **Close project** closes the project and its window with it. **Ctrl+W** does the same.

At the very bottom of the project bar, the symbol with the sliders opens the **Quick settings**. Here you find what you change more often in everyday work.

![The quick settings: "Do not disturb" with a choice, below it "Tell me when I look elsewhere" with the checkboxes "a session asks", "a turn is finished", "a git command fails", "in the taskbar" and "as a notification", at the very bottom "All settings…"](/codedeck/manual/en/projektfenster-schnelleinstellungen.webp)

**Do not disturb** turns off CodeDeck's notifications for a while, for example during a meeting. Under **Tell me when I look elsewhere** you decide when CodeDeck lets you know something while you are working in another window, and in which way. More on this in [chapter 8](/codedeck/manual/en/tutorial/08-activity/). **All settings…** opens the settings in their own window.

## Adjusting the columns

You can change the width of the sessions and of the files by dragging the dividing line between two columns with the mouse. The deck on the right takes the room that is left. The project bar always stays equally narrow. No column can be folded away: everything you need for working with the AI stays in view.

CodeDeck remembers the widths for each project separately. That way each project can look the way that suits working on it best.

## Try it out

Add a second project if you don't have one yet, and pin it to the bar in the project management. Switch to it with a click on its mark, go back to the first project with **Ctrl+Tab**, and back again to the second. Open the project management with **Ctrl+Shift+P**, select a project with a click and look at its details on the right. Finally, drag the dividing line next to the sessions a little to the right. If you then switch projects and come back, CodeDeck has remembered the new width.

## More on this

- [Projects and windows](/codedeck/manual/en/reference/projects/): the project management, groups, several windows and the start page in detail.
- [Notifications](/codedeck/manual/en/reference/attention/): when and how CodeDeck lets you know, and "Do not disturb".
- [Settings](/codedeck/manual/en/reference/settings/): all settings, themes and the language.
- [Keyboard shortcuts](/codedeck/manual/en/reference/keyboard-shortcuts/): all keyboard shortcuts at a glance.
