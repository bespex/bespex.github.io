---
layout: ../../../../../layouts/Manual.astro
title: "Vorbereitung: CodeDeck einrichten"
nav: "Vorbereitung"
part: 2
order: 1
purpose: >-
  Nach diesem Kapitel läuft CodeDeck, kennt deinen Coding-Agent und hat dein erstes Projekt auf der Liste.
---

Bevor die erste Arbeitsrunde beginnen kann, sind drei Dinge zu erledigen: CodeDeck muss auf deinem Rechner laufen, es muss mit deinem Coding-Agent verbunden sein, und es muss wissen, an welchen Projekten du arbeitest. Das dauert nur ein paar Minuten, und du machst es nur einmal.

## CodeDeck installieren

Wie du CodeDeck installierst und später aktualisierst, beschreibt der Anhang unter [Installation](/codedeck/manual/de/anhang/installation/). Wenn CodeDeck installiert ist, startest du es wie jedes andere Programm über das Menü deines Desktops oder mit dem Befehl `codedeck` im Terminal.

## Willkommen und Rechner-Check

Beim ersten Start öffnet sich das Fenster **Willkommen bei CodeDeck**. CodeDeck hat zu diesem Zeitpunkt bereits nachgesehen, mit welchen Programmen es auf deinem Rechner zusammenarbeiten kann, und zeigt dir das Ergebnis als Liste.

![Das Willkommensfenster: oben „Alles, was CodeDeck braucht, ist da“, darunter die Liste der gefundenen Programme wie Claude Code, git und tmux, jeweils mit „gefunden“ oder „fehlt“ und einer Einstufung; unter Claude Code der Hinweis „Noch nicht verbunden“ und für die Konfiguration „Private“ der Knopf „Verbinden“](/codedeck/manual/de/vorbereitung-willkommen.webp)

Jede Zeile nennt ein Programm und sagt dir, ob CodeDeck es **gefunden** hat oder ob es **fehlt**. Daneben steht, wie wichtig das Programm für CodeDeck ist:

- **essenziell** bedeutet, dass CodeDeck es für seine eigentliche Arbeit braucht. Dazu gehören dein Coding-Agent, git und tmux.
- **hilfreich** bedeutet, dass ohne das Programm ein Teil von CodeDeck fehlt, etwa das Öffnen einer Session im Terminal mit einem Klick oder das Symbol in der Leiste deines Desktops.
- **nice to have** bedeutet, dass das Programm die Arbeit angenehmer macht, zum Beispiel ein kleiner Betrachter für Markdown-Dateien, HTML-Seiten oder Diffs.

Wenn du mit der Maus auf das Symbol ⓘ am Ende einer Zeile zeigst, erklärt CodeDeck dir, wofür es das Programm braucht. Fehlt ein Programm, das sich über die Paketverwaltung deines Systems installieren lässt, zeigt CodeDeck unter der Zeile den passenden Befehl zum Kopieren an. Nachdem du etwas installiert hast, klickst du auf **Erneut prüfen**, und die Liste wird aktualisiert. Ausführliche Hinweise zu jedem Programm findest du im Anhang unter [Programme](/codedeck/manual/de/anhang/programme/).

Wenn dein Desktop unter Wayland läuft, zeigt das Willkommensfenster zusätzlich einen Hinweis, welche Funktionen dort eingeschränkt sind und wie du dir trotzdem ein Tastenkürzel für CodeDeck einrichtest. Die Hintergründe stehen auf der Seite [Wayland und X11](/codedeck/manual/de/anhang/wayland/).

Unter deinem Coding-Agent steht außerdem, ob er schon mit CodeDeck verbunden ist. Was es damit auf sich hat, erklärt der nächste Abschnitt.

Mit **Erzähl mir mehr** kommst du auf eine zweite Seite. Sie erklärt in kurzen Abschnitten, was ein Projekt ist, wie die Projektverwaltung aufgebaut ist, wie CodeDeck von deinen KI-Sessions erfährt und wie du Projekte hinzufügst. Du kannst sie jetzt lesen oder dich auf dieses Tutorial verlassen, das dieselben Dinge ausführlicher erklärt.

![Die zweite Seite des Willkommensfensters, „Deine Projekte“, mit den Abschnitten Ein Projekt, Die Projektverwaltung, KI-Sessions hören sowie Hinzufügen und öffnen](/codedeck/manual/de/vorbereitung-deine-projekte.webp)

Das Willkommensfenster erscheint bei jedem Start von CodeDeck, bis du unten **Beim Start nicht mehr zeigen** ankreuzt. Sollte später ein essenzielles Programm verschwinden, zum Beispiel nach einem Systemwechsel, zeigt CodeDeck es von selbst wieder an. Du kannst es außerdem jederzeit über das CodeDeck-Menü öffnen, mit dem Eintrag **Willkommen und Rechner-Check**.

## Den Coding-Agent verbinden

Damit CodeDeck sieht, was deine KI-Sessions tun, muss dein Coding-Agent CodeDeck Bescheid geben: wenn eine Session startet, wenn sie arbeitet, wenn sie dich etwas fragt und wenn sie mit ihrer Runde fertig ist. Dafür verbindest du den Coding-Agent einmal mit CodeDeck. CodeDeck arbeitet heute mit **Claude Code** und **Codex** zusammen.

Am einfachsten geht das gleich im Willkommensfenster. Ist dein Coding-Agent noch nicht verbunden, steht unter seiner Zeile **Noch nicht verbunden** und daneben der Knopf **Verbinden**. Ein Klick darauf genügt, danach steht dort **Mit CodeDeck verbunden**.

CodeDeck trägt dabei einen kleinen Befehl in die Einstellungen deines Coding-Agents ein, der ihm künftig jeden Schritt einer Session meldet. Sonst ändert sich nichts in der Datei, und die Fassung von vorher bleibt als Kopie daneben erhalten. KI-Sessions, die schon liefen, bevor du verbunden hast, melden sich ab ihrem nächsten Schritt. Du musst sie also nicht neu starten. Bei Codex musst du die neuen Einträge danach einmal in Codex selbst freigeben, mit dem Befehl `/hooks`. CodeDeck sagt dir, wenn das noch aussteht.

### Mehrere Konfigurationen und die Einstellungen

Eine **Konfiguration** ist ein Ordner wie `~/.claude` oder `~/.codex`, in dem der Coding-Agent seine Einstellungen und seine Anmeldung aufbewahrt. Die meisten Menschen haben genau eine je Coding-Agent. Wer zum Beispiel ein Konto für die Arbeit und eines für private Projekte nutzt, hat zwei. Das Willkommensfenster bietet dir für jede Konfiguration, die noch nicht verbunden ist, einen eigenen Knopf an.

Alles Weitere dazu findest du in den Einstellungen im Bereich **Coding-Agents**. Die Einstellungen öffnen sich in einem eigenen Fenster, und du erreichst sie jederzeit, auch wenn noch kein Projekt geöffnet ist: auf der Startseite über das Menü ☰ oben links, im Projektfenster über das CodeDeck-Menü mit **Einstellungen…** oder über die Schnelleinstellungen mit **Alle Einstellungen…** und außerdem über das Symbol von CodeDeck in der Leiste deines Desktops.

![Die Einstellungen im Bereich Coding-Agents, Seite Claude Code: drei Konten, „Work“ mit „Verbunden“ und dem Knopf „Trennen“, „Private“ und ein drittes mit „Nicht verbunden“ und dem Knopf „Verbinden“, jeweils mit Konfigurationsverzeichnis und Desktop-App-Profil](/codedeck/manual/de/vorbereitung-coding-agents.webp)

Jeder Coding-Agent hat dort eine eigene Seite. CodeDeck behandelt jede Konfiguration als eigenes **Konto** und zeigt dessen Namen, Zeichen und Farbe später an den Sessions an. Den Namen kannst du hier ändern. Hier verbindest du auch weitere Konfigurationen, und mit **Trennen** löst du eine Verbindung wieder. Auf der Übersichtsseite **Coding-Agents** steht außerdem unter **Was jede Session beim Start bekommt** im Wortlaut, welche wenigen Regeln CodeDeck jeder neuen KI-Session mitgibt.

Wie die Meldungen technisch funktionieren, erklären die [KI-Grundlagen](/codedeck/manual/de/nachschlagen/ki-grundlagen/). Was jeder unterstützte Coding-Agent mit CodeDeck kann, steht im Anhang unter [Coding-Agents](/codedeck/manual/de/anhang/coding-agents/).

## Das erste Projekt hinzufügen

Für CodeDeck ist ein **Projekt** ein Ordner, in dem du mit einem Coding-Agent arbeitest. Meist ist das ein Git-Repository, es kann aber auch ein Ordner sein, der mehrere Repositorys enthält. CodeDeck merkt sich deine Projekte auf einer Liste und verfolgt die KI-Sessions jedes Projekts darauf, auch wenn das Fenster des Projekts gerade geschlossen ist.

Diese Liste ist die **Projektverwaltung**. Sie ist die **Startseite** von CodeDeck, die sich öffnet, wenn noch kein Projekt offen ist. Beim ersten Start ist sie noch leer, und CodeDeck bietet dir an, sie zu füllen.

![Die leere Projektverwaltung mit dem Hinweis „Noch keine Projekte“ und den Knöpfen „Projekt hinzufügen…“, „Alle Projekte in einem Verzeichnis…“ und „Projekt öffnen …“](/codedeck/manual/de/vorbereitung-leere-liste.webp)

Mit **Projekt hinzufügen…** wählst du einen einzelnen Ordner aus, der dann auf die Liste kommt. Mit **Alle Projekte in einem Verzeichnis…** wählst du einen übergeordneten Ordner, und CodeDeck nimmt jeden Ordner darin als eigenes Projekt auf. Das ist praktisch, wenn du alle deine Projekte zum Beispiel unter `~/projects` sammelst. **Projekt öffnen …** nimmt einen Ordner auf und öffnet ihn gleich in einem Projektfenster.

Später, wenn die Liste nicht mehr leer ist, findest du dieselben Befehle hinter dem Knopf **Hinzufügen** oben rechts. Die Projekte stehen dann in **Gruppenkarten**, eine Karte je Ordner, in dem sie liegen.

![Die Startseite mit zwei Gruppenkarten „acme“ und „projects“, rechts die Übersicht mit „Wartet auf dich“ und den KI-Sessions; oben rechts das geöffnete Menü „Hinzufügen“ mit „Projekt hinzufügen…“, „Alle Projekte in einem Verzeichnis…“ und „Projekt öffnen …“](/codedeck/manual/de/vorbereitung-startseite.webp)

Ein **Klick** auf ein Projekt zeigt rechts seine Einzelheiten, ein **Doppelklick** öffnet es in einem **Projektfenster**. Wie dieses Fenster aufgebaut ist und wie du die Projektverwaltung von dort aus erreichst, zeigt dir das nächste Kapitel.

### Wenn der Ordner noch kein Git-Repository ist

CodeDeck braucht für viele seiner Aufgaben ein **Git-Repository**: Nur dann kann es **Snapshots** anlegen, also Sicherungen deiner Projektdateien, zu denen du zurückkehren kannst, dir zeigen, was sich geändert hat, und zu einem früheren Stand zurückgehen. Ein Git-Repository ist dabei nichts Aufwendiges. Es entsteht einfach in deinem Projektordner, du brauchst dafür weder einen Server noch ein Konto irgendwo.

Wenn der Ordner, den du aufgenommen hast, noch kein Git-Repository ist, musst du dafür nicht ins Terminal wechseln. CodeDeck erledigt das auf Wunsch für dich. Sobald du das Projekt öffnest, siehst du im Reiter Änderungen den Hinweis **Dieser Ordner hat kein Git-Repository**. Er erklärt kurz, wozu das Repository gut ist, und darunter steht der Knopf **git init**.

![Der Hinweis „Dieser Ordner hat kein Git-Repository“ im Projektfenster: Er erklärt, was ein lokales Repository ermöglicht und was ohne es leer bleibt, darunter der Knopf „git init“](/codedeck/manual/de/vorbereitung-git-init.webp)

Ein Klick auf **git init** macht den Ordner zu einem Git-Repository mit dem Branch `main`. CodeDeck tut das nie von selbst, weil es dein Projekt verändert, sondern nur, wenn du den Knopf drückst. An deinen Dateien ändert sich dabei nichts. Denselben Knopf findest du außerdem oben in der Werkzeugleiste der Dateiliste, wo sonst der Branch steht.

## Probier es aus

Sieh im Willkommensfenster nach, ob alle Programme gefunden wurden, die als essenziell eingestuft sind, und ob unter deinem Coding-Agent **Mit CodeDeck verbunden** steht. Füge danach ein eigenes kleines Projekt hinzu und öffne es mit einem Doppelklick. Wenn es noch kein Git-Repository ist, mach es mit **git init** zu einem. Öffne zum Schluss die Einstellungen und sieh dir im Bereich **Coding-Agents** an, unter welchem Namen CodeDeck deine Konfiguration führt.

## Mehr dazu

- [Projekte und Fenster](/codedeck/manual/de/nachschlagen/projekte/): alles über die Projektverwaltung, Gruppen und mehrere Projektfenster.
- [Konten und Verbrauch](/codedeck/manual/de/nachschlagen/konten/): mehrere Konfigurationen deines Coding-Agents nutzen.
- [Programme](/codedeck/manual/de/anhang/programme/), [Coding-Agents](/codedeck/manual/de/anhang/coding-agents/) und [Wayland und X11](/codedeck/manual/de/anhang/wayland/) im Anhang.
