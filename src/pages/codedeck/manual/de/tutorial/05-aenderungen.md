---
layout: ../../../../../layouts/Manual.astro
title: "Wenn eine Runde fertig ist: Änderungen"
nav: "Änderungen"
part: 2
order: 5
purpose: >-
  Du siehst dir an, was die KI geändert hat, kommentierst einzelne Zeilen, committest und pushst das Ergebnis und gehst bei Bedarf zu einem früheren Stand zurück.
---

Deine Session meldet **fertig**. Jetzt ist es Zeit nachzusehen, was sie getan hat. Dafür ist der Reiter **Änderungen** im Deck da. Er zeigt dir den Weg, den deine Arbeit nimmt: von den Änderungen, die nur in deinem Ordner liegen, über Commits auf deinem Rechner bis zum Server. Unterwegs prüfst du, was die KI geändert hat, sagst ihr, was noch fehlt, und sicherst das Ergebnis.

## Der Weg in drei Stationen

Für jedes Git-Repository in deinem Projekt zeigt der Reiter einen eigenen **Weg**. Oben steht der Name des Repositorys mit seinem Branch, rechts eine kurze Zusammenfassung, etwa „5 offen · 2 Commits nicht gepusht“. Darunter folgen drei **Stationen**, verbunden durch eine Linie am linken Rand:

![Der Reiter Änderungen mit dem Weg von orbit-api: oben „Nicht committet“ mit 11 Dateien und dem Knopf „Commit …“, darunter die Dateien gruppiert nach den Sessions „Config defaults“ und „Per-client rate limit for orders“, dann „Committet, nicht gepusht“ mit einem Commit und dem Knopf „Push“, dann der Remote-Branch „origin/feature/rate-limit“ mit „Frühere Stände: Commits und 9 Snapshots“, darunter der Weg eines zweiten Repositorys docs](/codedeck/manual/de/aenderungen-weg.webp)

1. **Nicht committet** sind Änderungen, die nur in deinem Projektordner liegen. Git kennt sie noch nicht.
2. **Committet, nicht gepusht** sind Commits, die auf deinem Rechner gesichert sind, aber noch nicht auf dem Server.
3. Die letzte Station ist der **Remote**, also der Branch auf dem Server, mit dem Stand deines letzten Fetch.

Je weiter unten deine Arbeit steht, desto sicherer ist sie. Was die Begriffe Commit, Push und Fetch genau bedeuten, erklären die [Git-Grundlagen](/codedeck/manual/de/nachschlagen/git-grundlagen/). Hat dein Projekt mehrere Repositorys, etwa eines für den Code und eines für die Dokumentation, steht für jedes ein eigener Weg untereinander.

## Was die KI geändert hat

Unter **Nicht committet** stehen die geänderten Dateien, gruppiert nach den KI-Sessions, die sie seit dem letzten Commit geändert haben. Jede Gruppe trägt das Zeichen und den Titel ihrer Session. Hast du selbst Dateien geändert, stehen sie in einer eigenen Gruppe ohne Session. Im Kopf der Station siehst du, wie viele Dateien und Zeilen sich geändert haben und wie viele davon du schon angesehen hast.

Jede Datei steht in einer Zeile mit ihrem Git-Zustand, ihrem Pfad und der Zahl der hinzugefügten und entfernten Zeilen. Der **Kreis** rechts zeigt, ob du die Änderung schon angesehen hast. So arbeitest du dich Datei für Datei durch:

- **Ein Klick** auf die Zeile klappt den **Diff** der Datei auf, also die Gegenüberstellung von altem und neuem Stand. Entfernte Zeilen sind rot, hinzugefügte grün.
- **Ein Doppelklick** öffnet die Datei in Dirq, wenn es installiert ist, und hakt sie als angesehen ab.
- **Ein Rechtsklick** öffnet das Menü der Zeile. Dort findest du unter anderem **Im Baum zeigen**, die Referenzen und **Änderungen verwerfen**, das die Datei auf den Stand des letzten Commits zurücksetzt.

Ist die Datei seit deinem letzten Blick wieder geändert worden, zeigt der Kreis das an, und du siehst sie dir noch einmal an.

Zeigst du mit der Maus auf den Kopf einer Session-Gruppe, erscheinen ihre Werkzeuge: **Bericht in Marq** zeigt alles, was du die Session gefragt hast und was sie am Ende jeder Runde geantwortet hat. Mit dem Dirq-Symbol öffnest du ihre Dateien in Dirq, mit **Referenz kopieren** legst du einen Verweis auf ihre Änderungen in die Zwischenablage, und **Zweite Meinung** lässt eine andere KI ihre Arbeit prüfen (siehe [Kapitel 7](/codedeck/manual/de/tutorial/07-zweite-meinung/)). **@ai 3 erledigt** am Kopf der Gruppe zählt die @ai-Kommentare, die diese Session seit dem Commit abgearbeitet hat.

## Eine Zeile kommentieren

Fällt dir im Diff etwas auf, sagst du es der KI genau an dieser Stelle. Zeige dazu im aufgeklappten Diff auf eine Zeile. An ihrer Zeilennummer erscheint ein kleines Sprechblasen-Symbol. Ein Klick darauf öffnet unter der Zeile ein Feld, in das du deinen Kommentar schreibst. Entfernte Zeilen lassen sich nicht kommentieren, denn sie stehen nicht mehr in der Datei.

![Ein aufgeklappter Diff von src/routes/orders.rs mit roten und grünen Zeilen, darunter ein Kommentarfeld mit dem Text „Hier bitte auch den Fall ohne Client-ID abdecken.“, dem Hinweis „Kommt als @ai-Kommentar über diese Zeile in die Datei; nenne die Datei im Chat.“ und den Knöpfen „Abbrechen“ und „In die Datei schreiben“](/codedeck/manual/de/aenderungen-diff.webp)

**In die Datei schreiben** setzt deinen Kommentar als **@ai-Kommentar** über die Zeile in die Datei, so wie du es aus dem [vorigen Kapitel](/codedeck/manual/de/tutorial/04-dateien/#ai-kommentare) kennst. Er bleibt dort, bis die KI ihn abgearbeitet und gelöscht hat. Damit sie das tut, nennst du ihr im Chat die Datei, am einfachsten mit **Referenz mit Kommentaren kopieren** aus dem Menü der Datei. Kommentare, die du in Dirq schreibst, landen auf dieselbe Weise in der Datei.

## Schau dir das an

Manche Änderungen verdienen einen zweiten Blick: ein abgeschalteter Test, eine neue Abhängigkeit, eine vergessene Testausgabe. CodeDeck sucht in jeder Änderung danach und zeigt am Kopf einer Session-Gruppe ein **Fähnchen** mit der Zahl der Funde. Ein Klick darauf klappt die Liste auf.

![Die aufgeklappte Liste „Schau dir das an“ der Session Config defaults: unter „Bitte prüfen“ ein gelöschter Ordner und ein abgeschalteter Test, unter „Wirkt über die Datei hinaus“ eine neue Abhängigkeit und eine jetzt ausführbare Datei, unter „Vor dem Commit aufräumen“ eine Debug-Ausgabe und ein neues TODO, jeweils mit Datei, Zeile und einer kurzen Erklärung](/codedeck/manual/de/aenderungen-schau.webp)

Die Funde sind nach Dringlichkeit geordnet. Jeder nennt die Datei und die Zeile, zeigt die auffällige Stelle und erklärt in einem Satz, warum sie auffällt. Ein Fund ist erledigt, sobald du ihn angesehen, nachgefragt oder für gut befunden hast. **Was wird geprüft?** unten rechts listet alle Regeln, nach denen CodeDeck sucht. Dieselben Fähnchen findest du auch an den Dateien in der Spalte Dateien.

## Die Runde einer Session

Der Knopf **Runde** auf der Karte einer Session bringt dich hierher und zeigt genau das, was die Session in ihrer letzten Runde geändert hat. CodeDeck vergleicht dazu zwei **Snapshots**. Ein Snapshot ist eine Sicherung deiner Projektdateien, zu der du später zurückkehren kannst. CodeDeck legt einen an, bevor eine Session in einer Runde zum ersten Mal schreibt, und einen weiteren, wenn die Runde zu Ende ist. Die Snapshots liegen in deinem Git-Repository, ohne deinen Branch oder deine Commits zu verändern.

Auf dieselbe Weise kannst du zwei beliebige Stände vergleichen: Klicke einen Commit oder Snapshot mit gedrückter **Strg**-Taste an, oder wähle **Vergleichen** beim Überfahren. Der Vergleich erscheint oben im Reiter, bis du ihn schließt.

## Commit

Bist du mit den Änderungen zufrieden, sicherst du sie mit einem **Commit**. Klicke dazu im Kopf der Station **Nicht committet** auf **Commit …**. Es öffnet sich ein Feld für die Commit-Nachricht, in die du in einem Satz schreibst, was sich geändert hat.

![Das geöffnete Commit-Feld von orbit-api: „Commit-Nachricht für orbit-api“, rechts der Knopf „Commit“, darunter der Hinweis „2 Dateien liegen schon im Index (von dir oder einer KI vorgemerkt). Der Commit nimmt trotzdem alle 11 Dateien. · 11 nicht angesehen“](/codedeck/manual/de/aenderungen-commit.webp)

Mit **Strg+Enter** oder dem Knopf **Commit** legst du den Commit an. Er nimmt immer alle Änderungen des Repositorys. Haben du oder eine KI einzelne Dateien schon vorgemerkt, sagt der Hinweis unter dem Feld das in Klartext, damit dich nichts überrascht. Er nennt auch, wie viele Dateien du noch nicht angesehen hast.

Danach steht dein Commit unter **Committet, nicht gepusht**. Ein Klick auf einen Commit klappt ihn auf und zeigt seine Dateien. Solange ein Commit noch nicht gepusht ist, kannst du beim Überfahren seine Nachricht mit **Nachricht ändern** korrigieren.

## Push und Remote

Mit **Push** im Kopf der zweiten Station schickst du deine Commits auf den Server. Erst dann sind sie auch dort sicher. Gibt es deinen Branch auf dem Server noch nicht, heißt der Knopf **Veröffentlichen**.

Die letzte Station zeigt den Branch auf dem Server mit dem Stand deines letzten **Fetch**. Zeigst du mit der Maus darauf, erscheinen **Fetch**, das nachsieht, ob es auf dem Server Neues gibt, und **Pull**, das die neuen Commits holt. Pull geht nur, wenn es dort etwas Neues gibt und du selbst nichts Ungepushtes hast.

## Zu einem früheren Stand zurückgehen

Manchmal geht etwas schief, und du willst zu einem Stand zurück, bevor die KI etwas geändert hat. Klappe dazu unter der letzten Station **Frühere Stände** auf. Dort stehen deine Commits und die Snapshots der letzten Tage, nach Tagen geordnet.

![„Frühere Stände: Commits und 9 Snapshots“: oben der Filter „Snapshots von“ mit „allen Sessions“, „Config defaults“ und „Per-client rate limit for orders“, darunter unter „Heute“ ein Stapel „7 Snapshots“, Commits und die Snapshots „Nach: Tighten the config defaults“ mit einer Fahne und „Vor: Tighten the config defaults“ mit einem Anker, darunter „Gestern“ und „Dienstag“ mit weiteren Commits](/codedeck/manual/de/aenderungen-frueher.webp)

Die Zeichen sagen, wann ein Snapshot entstand: Der **Anker** markiert den Stand **vor** einer Runde, die **Fahne** den Stand **nach** einer Runde, und ein gebogener Pfeil einen Stand, den CodeDeck vor einem Zurückgehen gesichert hat. Folgen drei oder mehr Snapshots aufeinander, fasst CodeDeck sie zu einem Stapel zusammen, den du mit einem Klick aufklappst. Mit **Snapshots von** zeigst du nur die Snapshots einer bestimmten Session.

Ein Klick auf einen Snapshot zeigt, welche Dateien sich seitdem geändert haben. Mit **Auf diesen Stand …** gehst du zurück. CodeDeck fragt vorher nach und erklärt, was passiert.

![Ein aufgeklappter Snapshot „Vor: Tighten the config defaults“ mit Datum und Session, darunter die Rückfrage „Setzt 11 Dateien in orbit-api zurück, wie sie waren; seitdem neue Dateien werden gelöscht. Der jetzige Stand wird vorher als Snapshot gesichert, du kannst also wieder zurück.“ mit den Knöpfen „Abbrechen“ und „Zurückgehen“, darunter die betroffenen Dateien](/codedeck/manual/de/aenderungen-snapshot.webp)

Mit **Zurückgehen** setzt CodeDeck die Dateien auf diesen Stand. Vorher sichert es den jetzigen Stand als Snapshot, du kannst also jederzeit wieder vor. Snapshots bleiben 14 Tage erhalten, höchstens 50 je Repository. Für alles, was länger bleiben soll, ist ein Commit da.

## Probier es aus

Öffne nach einer fertigen Runde mit **Runde** auf der Karte die Änderungen der Session. Klappe den Diff einer Datei auf, klicke an einer Zeile auf das Sprechblasen-Symbol und schreibe einen Kommentar in die Datei. Gib der Session im Chat die Referenz mit Kommentaren und warte, bis sie fertig ist. Sieh dir danach die Dateien an, bis alle Kreise abgehakt sind, und lege mit **Commit …** einen Commit an. Klappe zum Schluss **Frühere Stände** auf und sieh nach, welche Snapshots CodeDeck in dieser Runde angelegt hat.

## Mehr dazu

- [Änderungen](/codedeck/manual/de/nachschlagen/aenderungen/): Diffs, Kommentare, „angesehen“ und externe Betrachter im Detail.
- [Snapshots](/codedeck/manual/de/nachschlagen/snapshots/): wann CodeDeck sichert, wo die Snapshots liegen und wie lange sie bleiben.
- [Git-Grundlagen](/codedeck/manual/de/nachschlagen/git-grundlagen/): Commit, Push, Fetch und Pull für Einsteiger.
