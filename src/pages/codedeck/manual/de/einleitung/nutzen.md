---
layout: ../../../../../layouts/Manual.astro
title: "Was CodeDeck dir abnimmt"
nav: "Was es dir abnimmt"
part: 1
order: 2
purpose: >-
  Diese Seite zeigt an sechs alltäglichen Fragen, wobei dir CodeDeck hilft, wenn du mit einer KI programmierst.
---

Bei der Arbeit mit einem Coding-Agent stellen sich immer wieder dieselben Fragen. Auf dieser Seite findest du sie der Reihe nach, so wie sie im Lauf eines Arbeitstags auftauchen, und jeweils die Antwort, die CodeDeck darauf gibt.

## Was tun meine KI-Sessions gerade?

Sobald mehr als eine **KI-Session** läuft, verliert man leicht den Überblick. Vielleicht arbeitet eine Session an einer neuen Funktion, während eine zweite die Dokumentation überarbeitet, und eine dritte hast du gestern Abend gestartet und fast vergessen.

CodeDeck zeigt dir alle Sessions eines Projekts in einer Liste. An jeder Session steht in wenigen Worten, was sie gerade tut, und wie lange sie schon dabei ist. Jede Session bekommt außerdem eine eigene **Farbe** und einen Kurznamen, die sie überall behält. So erkennst du auch an einer geänderten Datei oder an einem Snapshot sofort, welche Session dahintersteckt.

Arbeitest du an mehreren Projekten, zeigt dir die **Projektleiste** am linken Rand des Fensters, in welchem Projekt eine Session gerade etwas von dir braucht. Du musst dafür nicht jedes Projekt einzeln öffnen.

## Wartet eine Session auf mich?

Eine KI-Session hält oft an, weil sie eine Rückfrage hat oder um Erlaubnis für einen Befehl bittet. Wenn du gerade in einem anderen Fenster arbeitest, kann sie dort lange unbemerkt warten.

CodeDeck hebt solche Sessions deutlich hervor und sagt dir, **worauf sie warten**. Genauso erfährst du, wenn eine Session mit ihrer Arbeit fertig ist und auf deinen nächsten Auftrag wartet. Auf Wunsch meldet sich CodeDeck dann auch über die Taskleiste und mit einer Nachricht auf dem Desktop. Wenn du gerade nicht gestört werden willst, schaltest du diese Meldungen für eine Weile ab.

## Was hat die KI geändert?

Wenn eine Session mit einer Aufgabe fertig ist, möchtest du wissen, was sie in deinem Projekt verändert hat. Im Chat ist das längst hochgescrollt und über viele Meldungen verteilt.

CodeDeck zeigt dir die Änderungen an einem Ort, nach den Sessions geordnet, die sie gemacht haben. Zu jeder Datei siehst du, ob sie neu ist, gelöscht, umbenannt oder bearbeitet wurde, und mit einem Klick die geänderten Zeilen, den sogenannten **Diff**. Du kannst dir auch genau eine **Runde** ansehen, also alles, was eine Session auf einen einzelnen Prompt hin getan hat. Dateien, die du dir angesehen hast, hakst du ab, damit du bei vielen Änderungen nicht den Faden verlierst.

Was dabei besondere Aufmerksamkeit verdient, hebt CodeDeck unter **Schau dir das an** hervor, etwa einen abgeschalteten Test, eine neue Abhängigkeit oder eine vergessene Testausgabe. Und wenn du dir bei einer größeren Änderung nicht sicher bist, holst du dir eine **Zweite Meinung**: Eine andere KI-Session, gern mit einem anderen Coding-Agent, prüft die Arbeit und nennt dir ihre Befunde.

## Wie sicher ist meine Arbeit, und wie komme ich zurück?

Manchmal gefällt dir das Ergebnis einer Runde nicht, oder die KI hat sich verrannt. Ohne Vorsorge ist es mühsam, den Stand von vorher wiederherzustellen, besonders wenn du seit dem letzten Commit noch anderes geändert hast.

CodeDeck legt deshalb von selbst einen **Snapshot** an, also eine Sicherung deiner Projektdateien, bevor eine Session in einer Runde zum ersten Mal etwas in deinem Projekt ändert, und einen weiteren, wenn sie fertig ist. Unter **Frühere Stände** siehst du diese Snapshots neben deinen Commits. Mit einem Klick auf einen Snapshot siehst du, was sich seitdem geändert hat, und mit **Auf diesen Stand …** stellst du die Dateien so wieder her, wie sie zu diesem Zeitpunkt waren. Bevor CodeDeck das tut, sichert es auch den aktuellen Stand. Du kannst den Schritt zurück also ebenfalls wieder rückgängig machen.

Der Reiter Änderungen zeigt deine Arbeit außerdem als **Weg** mit drei Stationen: was noch nicht committet ist, was committet, aber noch nicht gepusht ist, und was schon auf dem Server liegt. So siehst du auf einen Blick, wie sicher deine Arbeit gerade ist, und committest und pushst gleich an derselben Stelle.

## Wie sage ich der KI genau, was ich meine?

Oft möchtest du der KI für den nächsten Schritt etwas Bestimmtes zeigen: eine Datei, an der sie sich orientieren soll, die Arbeit einer anderen Session oder eine einzelne Zeile, an der dir etwas auffällt. Pfade abzutippen und Stellen zu beschreiben ist umständlich und fehleranfällig.

In CodeDeck kopierst du dafür mit einem Klick eine **Referenz** auf eine Datei, einen Ordner, eine Session oder eine Aufgabe aus deinem Plan und fügst sie im Chat ein. Geht es um eine bestimmte Stelle, schreibst du einen **@ai-Kommentar** direkt in die Datei, entweder in deinem Editor oder aus dem Diff heraus. Jede Session, die CodeDeck kennt, weiß, dass ein solcher Kommentar eine Anweisung an genau dieser Stelle ist, und löscht ihn, wenn sie ihn erledigt hat. CodeDeck zählt dabei mit, welche Kommentare noch offen sind.

Weißt du schon, was als Nächstes kommt, während eine Session noch arbeitet, schreibst du den Prompt vorab auf. Er wartet dann unten in der Sessionspalte als **Bereit zum Start**, bis du ihn mit einer neuen Session startest oder einer laufenden gibst.

## Was steht als Nächstes an, und was hat die KI nebenbei entworfen?

Neben der einzelnen Runde gibt es die größere Frage, wie es im Projekt weitergeht. Und während einer Runde entsteht oft mehr als der eigentliche Code: eine Skizze, ein Konzept zum Ansehen, ein kleines Testskript oder eine Seite, die die KI irgendwo veröffentlicht hat. Solche Dinge gehören meist nicht ins Projekt, sollen aber auch nicht verloren gehen.

Die **Werkbank** zeigt dir beides. Oben steht der **Plan** deines Projekts aus den Dateien `ROADMAP.md` und `TODO.md`, mit der aktuellen Etappe und der nächsten Aufgabe. Darunter stehen die **Entwürfe** der KI. CodeDeck bittet jede Session beim Start, Entwürfe in einem eigenen Ordner im Projekt abzulegen, den Git nicht beachtet. Was du behalten willst, verschiebst du ins Projekt oder heftest es an, den Rest räumt CodeDeck nach einiger Zeit von selbst weg.
