---
layout: ../../../../../layouts/Manual.astro
title: "Eine KI-Session starten und verfolgen"
nav: "KI-Session starten"
part: 2
order: 3
purpose: >-
  Du startest eine KI-Session, erkennst an ihrer Karte, was sie gerade tut, und antwortest ihr, wenn sie dich etwas fragt.
---

Jetzt beginnt die eigentliche Arbeitsrunde. In diesem Kapitel startest du eine KI-Session, gibst ihr einen Auftrag und verfolgst in der Spalte **Sessions**, was sie tut. Wenn sie dich etwas fragt, antwortest du ihr. Zum Schluss lernst du die Prompts kennen, die du schon vorher aufschreiben kannst und die dann **Bereit zum Start** sind.

## Was eine KI-Session ist

Eine **KI-Session** ist ein Gespräch mit deinem Coding-Agent in einem bestimmten Projekt. Du schreibst im Chat der Session, was du möchtest, und die KI arbeitet daraufhin in deinem Projektordner: Sie liest Dateien, ändert sie und führt Befehle aus. Die Session läuft in einem Terminal oder in der Desktop-App deines Coding-Agents, nicht in CodeDeck. CodeDeck zeigt dir, was sie tut, und bringt dich mit einem Klick zu ihr.

In einem Projekt können mehrere Sessions gleichzeitig laufen, zum Beispiel eine für eine neue Funktion und eine für die Dokumentation. Jede bekommt in CodeDeck ein eigenes **Zeichen**: eine Farbe und einen Kurznamen aus einem Buchstaben. Dieses Zeichen behält sie überall, in der Sessionspalte, an den Dateien, die sie geändert hat, und an ihren Snapshots im Reiter Änderungen. Mehr über Sessions erfährst du auf der Seite [KI-Sessions](/codedeck/manual/de/nachschlagen/sessions/).

## Eine Session starten

Es gibt zwei Wege, eine Session zu starten. Beide führen zum selben Ergebnis: Die Session erscheint in der Sessionspalte, sobald sie ihren ersten Schritt meldet.

![Die Sessionspalte: oben Name und Ordner des Projekts und der Knopf „Neue Session“ mit dem Konto „Work“, darunter vier KI-Sessions als Karten, eine arbeitet, zwei fragen etwas, eine ist fertig, dazu eine Zeile „Wird gestartet…“ mit „fragt vielleicht“, darunter „Früher“ und „Bereit zum Start“, ganz unten der Verbrauch der Konten](/codedeck/manual/de/session-starten-spalte.webp)

**In CodeDeck** startest du eine Session mit dem Knopf **Neue Session** oben in der Spalte. Neben dem Wort steht das Konto, mit dem die Session startet. Ein **Konto** ist eine Konfiguration deines Coding-Agents, wie du sie in [Kapitel 1](/codedeck/manual/de/tutorial/01-vorbereitung/) verbunden hast, zum Beispiel „Work“ für die Arbeit und „Private“ für eigene Projekte. CodeDeck nimmt das Konto, das du in diesem Projekt zuletzt gewählt hast. Ist dessen Kontingent fast aufgebraucht, schlägt es ein anderes verbundenes Konto vor, und der Hinweis am Knopf sagt dir das.

Der kleine Pfeil rechts neben dem Knopf öffnet das **Startfeld**. Dort wählst du das Konto und damit auch den Coding-Agent, mit dem die Session läuft. Darunter kannst du gleich einen **ersten Prompt** schreiben oder einen **vorbereiteten Prompt** auswählen. Lässt du das Feld leer, wartet die Session auf deinen Prompt im Chat. Mit dem Häkchen **Nur lesend** startest du eine Session, die dein Projekt lesen, aber keine Dateien ändern darf. Das ist praktisch für Fragen, Pläne und Prüfungen. **Starten** oder die Eingabetaste startet die Session, im Textfeld nimmst du dafür **Strg+Enter**.

![Das geöffnete Startfeld unter „Neue Session“: oben die Konten Work mit 38 %, Private „nicht verbunden“ und codex mit 12 %, darunter „Konten einrichten…“, das Feld „Erster Prompt (optional)“ mit der Auswahl „Vorbereiteter Prompt …“, das Häkchen „Nur lesend“ und die Knöpfe „Abbrechen“ und „Starten“](/codedeck/manual/de/session-starten-neue-session.webp)

CodeDeck startet die Session in **tmux**, einem Programm, das Terminal-Sitzungen im Hintergrund weiterlaufen lässt. Das hat zwei Vorteile: Die Session läuft weiter, auch wenn du CodeDeck oder ein Terminalfenster schließt, und du kannst sie jederzeit in einem Terminal öffnen. Bei Claude Code startet CodeDeck die Session außerdem so, dass du sie auch aus der Desktop-App, im Browser oder vom Handy aus erreichst.

Gleich nach dem Klick erscheint in der Liste die Zeile **Wird gestartet…**. Sie bleibt, bis die Session ihren ersten Schritt meldet. Bei einer neuen Session in einem Ordner, in dem der Coding-Agent noch nie gearbeitet hat, fragt er oft zuerst, ob du dem Ordner vertraust. Bis diese Frage beantwortet ist, meldet er sich nicht, deshalb steht an der Zeile **fragt vielleicht**. Öffne die Session dann mit dem Knopf **Terminal** und beantworte die Frage. Danach kannst du das Terminalfenster einfach schließen: Die Session läuft in tmux weiter, nur das Fenster, das auf sie schaut, ist weg. Wer lieber mit der Tastatur arbeitet, verlässt tmux mit **Strg+B** und danach **D**.

**Von Hand** startest du eine Session wie gewohnt: Du öffnest ein Terminal im Projektordner und startest dort deinen Coding-Agent. Auch diese Session meldet sich in CodeDeck, sobald sie ihren ersten Schritt tut, vorausgesetzt, dein Coding-Agent ist mit CodeDeck verbunden. Sessions, die schon vor CodeDeck liefen, findet CodeDeck in den Protokollen des Coding-Agents und zeigt sie unter **Früher** an.

Gib deiner Session jetzt einen Auftrag, falls du nicht schon einen ersten Prompt mitgegeben hast. Schreibe dazu im Chat der Session, also im Terminal oder in der Desktop-App, was die KI tun soll, zum Beispiel „Ergänze die README um einen Abschnitt zur Installation“.

## Die Karte einer Session lesen

Jede Session steht in der Liste als **Karte**. Die Karten stehen in der Reihenfolge, in der die Sessions gestartet wurden, und behalten ihren Platz. So springt nichts, wenn eine Session fragt oder fertig wird.

Oben auf der Karte stehen das Zeichen und der Titel der Session und rechts ihr **Zustand**. In der Mitte steht, was gerade zählt, und darunter, mit welchem Konto und welchem Modell die Session läuft.

![Drei Session-Karten nebeneinander: links „arbeitet“ mit dem aktuellen Schritt „Edit tests/rate_limit.rs“ und dem Knopf „Desktop“, in der Mitte „fragt“ mit der Erlaubnisfrage, dem Befehl „Bash cargo test“ und dem Knopf „Antworten“, rechts „fertig“ mit den letzten Worten der Session und den Knöpfen „Runde“ und „Zweite Meinung“](/codedeck/manual/de/session-starten-zustaende.webp)

Die wichtigsten Zustände sind diese:

- **arbeitet** bedeutet, dass die Session gerade an deinem Auftrag arbeitet. Darunter steht der Schritt, an dem sie ist, zum Beispiel die Datei, die sie gerade bearbeitet.
- **fragt** bedeutet, dass die Session auf eine Antwort von dir wartet, und die Zeit unten rechts sagt, seit wann. Darunter steht ihre Frage. Wenn sie um Erlaubnis für einen Befehl oder eine Datei bittet, steht der Befehl oder die Datei gleich dabei, damit du ohne Umweg entscheiden kannst.
- **fertig** bedeutet, dass die Session mit ihrer Runde fertig ist und auf deine nächste Anweisung wartet. Darunter stehen ihre letzten Worte, meist eine kurze Zusammenfassung dessen, was sie getan hat.
- **untätig** bedeutet, dass die Session zwar noch läuft, aber schon länger nichts mehr getan hat.
- **beendet** bedeutet, dass das Programm der Session nicht mehr läuft. Die Unterhaltung ist aber nicht verloren, du kannst sie fortsetzen.

Sessions, die auf dich warten, weil sie fragen oder eine fertige Runde haben, die du noch nicht angesehen hast, sind **hervorgehoben**: Ihre Karte ist erhaben und farbig umrandet. Die Zahl neben der Überschrift „Sessions“ zählt sie. Eine fertige Runde bleibt so lange hervorgehoben, bis du sie dir angesehen hast oder sie beiseitelegst.

Ein Klick auf den **Titel** benennt die Session um. Der kleine Pfeil hinter dem Titel klappt ihre **Einzelheiten** auf: welche Dateien die Session geschrieben hat, wie sie läuft, in welchem Ordner sie arbeitet, ihren letzten Schritt und womit sie gestartet wurde. Unter **Art** siehst du zum Beispiel, dass sie in tmux läuft. Ein blaues Funksymbol zeigt, dass sie gerade **von überall erreichbar** ist, also auch von einem anderen Gerät oder im Browser.

Sessions, mit denen du gerade nicht beschäftigt bist, sammelt CodeDeck zugeklappt unter **Früher** am Ende der Liste. Dazu gehören beendete Sessions, Sessions, die CodeDeck nur aus den Protokollen kennt, und Sessions, die seit Stunden untätig sind. **Aufräumen** daneben nimmt alle Sessions aus der Liste, die nachweislich nicht mehr laufen. Gelöscht wird dabei nichts: Die Unterhaltung bleibt bei deinem Coding-Agent, und eine Session, die sich wieder meldet, erscheint von selbst wieder.

## Antworten und in die Session wechseln

Unten rechts auf jeder Karte steht der Knopf, der dich in die Session bringt. Welcher es ist, hängt davon ab, wo die Session läuft und was gerade gebraucht wird:

- **Antworten** erscheint, wenn die Session dich etwas fragt. Er bringt dich dorthin, wo die Session läuft, in die Desktop-App, wenn sie dort erreichbar ist, sonst ins Terminal.
- **Desktop** öffnet die Session in der Desktop-App deines Coding-Agents, wenn sie dort erreichbar ist.
- **Terminal** öffnet die Session in einem Terminalfenster. Läuft sie in tmux, hängt sich das neue Fenster an ihre tmux-Sitzung. Hast du sie selbst in einem Terminal gestartet, holt CodeDeck dieses Fenster nach vorn. Das geht allerdings nur unter X11, unter Wayland wechselst du selbst dorthin.

Ein Klick mit der mittleren Maustaste auf das Zeichen der Session öffnet sie immer im Terminal.

Eine Einschränkung solltest du kennen: Bei Claude Code kommen Erlaubnisfragen derzeit nicht immer in der Desktop-App an, im Terminal stehen sie dagegen immer. Wenn die Desktop-App keine Frage zeigt, obwohl CodeDeck **fragt** meldet, öffne die Session also im Terminal. Mehr dazu steht unter [Wenn etwas nicht klappt](/codedeck/manual/de/nachschlagen/probleme/#die-frage-steht-im-terminal-aber-nicht-in-der-desktop-app).

Ist eine Runde fertig, zeigt die Karte zusätzlich den Knopf **Runde**. Er öffnet im Deck den Reiter Änderungen mit genau dem, was die Session in dieser Runde geändert hat. Darum geht es in [Kapitel 5](/codedeck/manual/de/tutorial/05-aenderungen/). Daneben steht **Zweite Meinung**, mit dem du eine andere KI die Arbeit prüfen lässt, wie in [Kapitel 7](/codedeck/manual/de/tutorial/07-zweite-meinung/) beschrieben. Bei einer beendeten Session steht dort **Fortsetzen**: Damit setzt du ihre Unterhaltung in einer neuen Session in tmux fort.

Wenn du mit der Maus auf eine Karte zeigst, erscheinen an ihrem oberen Rand kleine Werkzeuge als Symbole. Was jedes Symbol tut, sagt dir sein Hinweis, wenn du darauf zeigst.

![Eine Session-Karte mit eingeblendeten Werkzeugen oben rechts, darunter das geöffnete Menü „Mehr“ mit „Umbenennen“, „Referenz für die KI kopieren“, „Startbefehl kopieren“ und „Aus der Liste nehmen“](/codedeck/manual/de/session-starten-werkzeuge.webp)

Je nach Session sind das **In der Desktop-App öffnen** und **In einem Terminal öffnen**, außerdem **Neu starten** und **Beenden** für Sessions, die CodeDeck gestartet hat. Beenden hält nur das Programm an: Die Unterhaltung bleibt erhalten und lässt sich fortsetzen. Eine Session, die du von Hand gestartet hast, endet dagegen dort, wo sie läuft. Bei einer fertigen Runde findest du außerdem das Häkchen **Angesehen**, das die Karte bis zur nächsten Runde beiseitelegt.

Das letzte Symbol, ⋯, öffnet das Menü **Mehr**. Dasselbe Menü öffnest du mit einem Rechtsklick auf die Karte. Darin kannst du die Session umbenennen, ihren Startbefehl kopieren oder eine Session, die nicht mehr läuft, aus der Liste nehmen. **Referenz für die KI kopieren** legt einen kurzen Verweis auf die Änderungen dieser Session in die Zwischenablage: ihren Titel und die Dateien, die sie geschrieben hat. Fügst du ihn im Chat einer anderen Session ein, weiß diese, welche Arbeit du meinst, und kann sie sich ansehen. Mehr über Referenzen steht im [nächsten Kapitel](/codedeck/manual/de/tutorial/04-dateien/).

## Das Zeichen einer Session ändern

CodeDeck wählt Farbe und Kurzname einer Session selbst. Wenn du lieber andere hättest, klickst du mit der rechten Maustaste auf das Zeichen links auf der Karte. Dann wählst du eine Farbe und tippst einen eigenen Kurznamen ein. **Zurücksetzen** stellt das Zeichen wieder her, das CodeDeck vergeben hat.

![Das Zeichen einer Session wird geändert: über der Karte eine Reihe von Farben für den Buchstaben B, darunter das Feld „Kurzname“ mit „B“ und „Zurücksetzen“](/codedeck/manual/de/session-starten-zeichen.webp)

## Prompts vorbereiten

Oft weißt du schon, was als Nächstes kommt, während eine Session noch arbeitet. Dann schreibst du den Prompt schon jetzt auf. Unten in der Sessionspalte steht dafür der Bereich **Bereit zum Start**. Mit **Prompt vorbereiten** öffnest du einen kleinen Editor. Die Eingabetaste macht dort eine neue Zeile, abgeschickt wird nichts, und CodeDeck speichert den Text von selbst. Die Prompts liegen als Markdown-Dateien im Ordner `.scratch/prompts/` deines Projekts. Auch eine KI-Session kann dort einen Prompt für später ablegen. Er trägt dann ihr Zeichen und die Marke **neu**.

![Der Bereich „Bereit zum Start“ mit zwei vorbereiteten Prompts als gestrichelte Karten, jede mit Titel, dem Anfang des Textes und dem Knopf „Starten“ mit dem Konto „Work“, darunter „Prompt vorbereiten“ und der Verbrauch der Konten](/codedeck/manual/de/session-starten-bereit.webp)

Mit einem vorbereiteten Prompt hast du zwei Möglichkeiten:

- **Starten** beginnt eine neue Session mit diesem Prompt. Der Pfeil daneben öffnet das Startfeld, in dem du das Konto wählst und den Text noch ändern kannst.
- **Ziehen auf eine Session** gibt den Prompt einer Session, die schon läuft. CodeDeck legt ihn in die Zwischenablage und öffnet die Session. Dort fügst du ihn selbst ein, denn CodeDeck tippt nie etwas in eine Session.

Ein gestarteter oder weitergegebener Prompt verschwindet aus der Liste und bleibt unter **Früher** im Bereich, falls du ihn noch einmal brauchst. Während eine Session dich etwas fragt, klappt CodeDeck den Bereich zu, damit die Frage zuerst kommt.

## Wenn ein Konto knapp wird

Ganz unten in der Spalte steht der **Verbrauch** deiner Konten, also wie viel von deinem Kontingent beim Anbieter schon verbraucht ist. Ein Klick darauf öffnet den Rückblick im Reiter Aktivität, mehr dazu in [Kapitel 8](/codedeck/manual/de/tutorial/08-aktivitaet/).

Erreicht ein Konto 90 Prozent seines Limits, bietet die Karte einer Session, die damit läuft, den Knopf **Ablösen** an. Damit übernimmt eine neue Session mit einem anderen Konto die Arbeit. Sie bekommt deine Prompts, die letzten Worte der bisherigen Session und das, was noch nicht committet ist, als Auftrag mit. Sobald das erste Konto wieder Luft hat, gibst du die Arbeit an der Karte der Ablösung mit **Zurückgeben** wieder ab.

## Probier es aus

Starte in deinem Projekt mit **Neue Session** eine Session. Wenn die Zeile **fragt vielleicht** zeigt, öffne die Session mit **Terminal**, beantworte die Frage und schließe das Terminalfenster wieder. Gib der Session im Chat eine kleine Aufgabe und beobachte, wie ihr Zustand von **arbeitet** zu **fertig** wechselt. Wenn sie zwischendurch um Erlaubnis fragt, antworte ihr über **Antworten**. Klappe danach die Einzelheiten ihrer Karte auf und sieh nach, welche Dateien sie geschrieben hat. Bereite zum Schluss mit **Prompt vorbereiten** den nächsten Auftrag vor und ziehe ihn auf die Karte.

## Mehr dazu

- [KI-Sessions](/codedeck/manual/de/nachschlagen/sessions/): alle Zustände, Wege in eine Session, Sessions im Hintergrund und Fernzugriff im Detail.
- [Konten und Verbrauch](/codedeck/manual/de/nachschlagen/konten/): mehrere Konten nutzen und den Verbrauch im Blick behalten.
- [Meldungen](/codedeck/manual/de/nachschlagen/aufmerksamkeit/): wie CodeDeck dir Bescheid gibt, wenn eine Session auf dich wartet.
- [Programme](/codedeck/manual/de/anhang/programme/): tmux und das Terminal-Programm.
