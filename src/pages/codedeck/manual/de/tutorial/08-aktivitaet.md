---
layout: ../../../../../layouts/Manual.astro
title: "Rückblick und Meldungen: Aktivität"
nav: "Aktivität"
part: 2
order: 8
purpose: >-
  Du blickst auf die letzten Stunden zurück, behältst den Verbrauch deiner Konten im Blick und legst fest, wann CodeDeck sich bei dir meldet.
---

Wenn mehrere KI-Sessions über den Tag verteilt arbeiten, verliert man leicht den Überblick: Was habe ich heute alles angestoßen? Wie lange hat die KI gearbeitet, und wie lange hat sie auf mich gewartet? Reicht mein Kontingent noch bis zum Abend? Darauf antwortet der Reiter **Aktivität**. Am Ende dieses Kapitels erfährst du außerdem, wie CodeDeck dir Bescheid gibt, wenn eine Session dich braucht, während du in einem anderen Fenster arbeitest.

## Der Zeitraum

Oben im Reiter wählst du unter **Rückblick auf**, wie weit du zurückschauen willst: **2 Std**, **6 Std**, **24 Std**, **48 Std**, **3 Tage** oder **7 Tage**. Alle Karten darunter richten sich nach diesem Zeitraum.

## Verbrauch und was noch übrig ist

Die meisten Coding-Agents arbeiten mit einem **Kontingent**: In einem bestimmten Zeitraum darfst du nur eine gewisse Menge nutzen, danach musst du warten, bis es neu beginnt. Die erste Karte zeigt für jedes deiner Konten, wie viel davon verbraucht ist, bei Claude Code zum Beispiel für die letzten fünf Stunden und für die Woche.

![Die Karte „Verbrauch und was noch übrig ist“ mit dem Zeitraum „24 Std“ darüber: für Work je ein Balken für die letzten 5 Stunden (38 %) und die Woche (31 %), für Private 86 % in den letzten 5 Stunden mit der Warnung „reicht nicht bis zum Reset“ und 48 % in der Woche, für codex 12 % im Monat; unter jedem Balken die Zeit bis zum Reset und wie viel des Zeitraums vorbei ist](/codedeck/manual/de/aktivitaet-verbrauch.webp)

Jeder Balken nennt, wie viel Prozent verbraucht sind, wann das Kontingent neu beginnt und wie viel des Zeitraums schon vorbei ist. Die senkrechte Markierung im Balken zeigt diesen Anteil der Zeit: Reicht der Balken über die Markierung hinaus, verbrauchst du schneller, als die Zeit vergeht. Rechnet CodeDeck mit deinem bisherigen Tempo hoch und es wird knapp, färbt sich der Balken und warnt **reicht nicht bis zum Reset**.

CodeDeck schätzt dabei nichts, die Zahlen kommen vom Coding-Agent selbst. Deshalb erscheinen sie erst, wenn eine Session mit diesem Konto gearbeitet hat. Eine Kurzfassung steht immer ganz unten in der Sessionspalte. Ein Klick darauf bringt dich hierher. Mehr dazu steht unter [Konten und Verbrauch](/codedeck/manual/de/nachschlagen/konten/).

## Deine Anfragen

Die Karte **Deine Anfragen** listet alle Prompts, die du deinen Sessions im gewählten Zeitraum gegeben hast, die neueste oben. Darüber steht eine **Zeitleiste**, in der jede Session eine eigene Zeile hat.

![Die Karte „Deine Anfragen“: oben die Zeitleiste von 13:00 bis 16:30 mit drei Sessions und ihren Blöcken, darunter die Legende „arbeitet“, „fragt“, „im Hintergrund“, „Snapshot vor einer Runde“ und „jetzt“; darunter die Anfragen von heute, jede mit dem Zeichen der Session, der Uhrzeit, dem Prompt in Anführungszeichen, der Antwort der Session, der Dauer und der Zahl der Dateien, bei einer zusätzlich „wartete 8 min auf deine Erlaubnis“](/codedeck/manual/de/aktivitaet-anfragen.webp)

Die Blöcke in der Zeitleiste zeigen, was eine Session wann getan hat:

- Ein **gefüllter Block** bedeutet, dass die Session gearbeitet hat.
- Ein **gerahmter Block** bedeutet, dass die Session dich etwas gefragt und auf deine Antwort gewartet hat.
- Ein **gestreifter Block** bedeutet, dass die Runde zwar vorbei war, aber etwas weiterlief, das die Session gestartet hatte, zum Beispiel ein Build. Weiß CodeDeck nicht, wann es endete, läuft der Block blass aus.
- Ein kleines **Dreieck** unter der Zeile markiert einen Snapshot vor einer Runde, also eine Sicherung deiner Projektdateien, zu der du zurückkehren kannst.
- Die senkrechte Linie zeigt die aktuelle Uhrzeit.

Mit **Strg** und dem Mausrad zoomst du an der Stelle des Mauszeigers hinein, durch Ziehen verschiebst du den Ausschnitt, und ein Doppelklick zeigt wieder alles. Dasselbe geht mit den Knöpfen oben links. Das Fragezeichen daneben erklärt alle Zeichen.

Unter der Zeitleiste steht jede **Anfrage** mit dem Zeichen der Session und der Uhrzeit. Du siehst deinen Prompt, den Anfang dessen, was die Session am Ende geantwortet hat, wie lange die Runde gedauert hat und wie viele Dateien sie geschrieben hat. Hat die Session unterwegs auf deine Erlaubnis gewartet, steht auch das dabei, mit dem Befehl, um den es ging. Ein Klick auf eine Anfrage öffnet die Runde im Reiter Änderungen, wie du es aus [Kapitel 5](/codedeck/manual/de/tutorial/05-aenderungen/) kennst.

## Wie du mit der KI gearbeitet hast

Die letzte Karte fasst den Zeitraum in ein paar Zahlen zusammen: wie viele Anfragen du gestellt hast, wie lange die KI gearbeitet hat, wie lange eine Anfrage im Mittel dauert, wie viele Sessions gleichzeitig liefen und wie lange Sessions auf dich gewartet haben.

![Die Karte „Wie du mit der KI gearbeitet hast“: 4 Anfragen in 3 KI-Sessions, 1 h 12 min hat die KI gearbeitet, 18 min dauert eine Anfrage im Mittel, 1 Session auf einmal, 8 min warteten Sessions auf dich, davon 8 min auf Erlaubnisse; darunter ein Balkendiagramm über den Zeitraum und „Am häufigsten auf Erlaubnis gewartet für: cargo test“](/codedeck/manual/de/aktivitaet-arbeit.webp)

Die letzte Zeile nennt den Befehl, für den Sessions am häufigsten auf deine Erlaubnis gewartet haben. Taucht dort immer wieder derselbe harmlose Befehl auf, lohnt es sich, ihn in den Einstellungen deines Coding-Agents dauerhaft zu erlauben. Dann arbeiten deine Sessions ohne Unterbrechung weiter.

## Die Glocke

Die **Glocke** rechts in der Reiterleiste öffnet **Hinweise und Tipps**. Dort findest du Tipps zum gerade offenen Reiter unter **Gut zu wissen** und die letzten Ereignisse im Projekt unter **Was geschah**: wer welche Runde begonnen und beendet und welche Dateien geschrieben hat.

![Die geöffnete Glocke „Hinweise und Tipps“: oben „Gut zu wissen“ mit zwei Tipps, darunter „Was geschah“ mit den letzten Ereignissen und ihren Uhrzeiten, dann „Was jeder Coding-Agent mit CodeDeck kann“ mit je einer Liste für Claude Code und Codex CLI, ganz unten „Erkannt auf diesem Rechner“](/codedeck/manual/de/aktivitaet-glocke.webp)

Darunter zeigt **Was jeder Coding-Agent mit CodeDeck kann**, welche Fähigkeiten CodeDeck mit jedem deiner Coding-Agents nutzen kann. Codex zum Beispiel lässt sich nicht in einer Desktop-App öffnen. **Erkannt auf diesem Rechner** nennt die Programme, die CodeDeck gefunden hat, etwa Git, tmux und dein Terminal.

## Wann CodeDeck sich meldet

Wenn du in einem anderen Fenster arbeitest, siehst du nicht, dass eine Session dich etwas fragt. Deshalb meldet CodeDeck sich auf mehreren Wegen. Die Marke eines Projekts in der Projektleiste trägt eine **Zahl**, wenn dort Sessions fragen, und einen **Punkt**, wenn eine Runde fertig ist. Dasselbe Zeichen trägt das Symbol des Fensters in der Taskleiste, und der Fenstertitel sagt, was wartet.

Wann CodeDeck sich zusätzlich aktiv meldet, legst du in den **Schnelleinstellungen** fest, die du über das Symbol unten in der Projektleiste öffnest. Unter **Melden, wenn ich woanders bin** wählst du, wofür: wenn eine Session fragt, wenn eine Runde fertig ist oder wenn ein Git-Befehl scheitert. Darunter wählst du, wie: in der Taskleiste oder als Meldung deines Desktops. Mit **Nicht stören** schaltest du die Meldungen für eine Weile ab, etwa während einer Besprechung. Dann sagt es nur noch der Fenstertitel.

## Probier es aus

Gib einer Session einen Auftrag und öffne den Reiter **Aktivität**, während sie arbeitet. Wähle **2 Std** und beobachte, wie in ihrer Zeile ein Block wächst. Wenn sie fertig ist, klicke auf ihre Anfrage und sieh dir die Runde an. Schalte danach in den Schnelleinstellungen **Nicht stören** für eine Stunde ein und wieder aus.

## Mehr dazu

- [Konten und Verbrauch](/codedeck/manual/de/nachschlagen/konten/): Verbrauch einrichten und mehrere Konten.
- [Meldungen](/codedeck/manual/de/nachschlagen/aufmerksamkeit/): alle Wege, auf denen CodeDeck sich meldet, und „Nicht stören“.
- [Snapshots](/codedeck/manual/de/nachschlagen/snapshots/): wann CodeDeck sie anlegt und wie lange sie bleiben.
