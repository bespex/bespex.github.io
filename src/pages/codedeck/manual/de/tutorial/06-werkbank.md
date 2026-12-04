---
layout: ../../../../../layouts/Manual.astro
title: "Plan und Entwürfe: die Werkbank"
nav: "Werkbank"
part: 2
order: 6
purpose: >-
  Du siehst im Plan, was in deinem Projekt als Nächstes ansteht, sichtest die Entwürfe der KI und entscheidest, was davon ins Projekt kommt.
---

Nicht alles, was bei der Arbeit mit der KI entsteht, gehört gleich ins Projekt. Eine Session skizziert eine Oberfläche, schreibt ein Konzept zum Ansehen oder legt ein Testskript an. Und neben der einzelnen Runde gibt es die größere Frage, was als Nächstes ansteht. Beides findest du im Reiter **Werkbank**: oben den **Plan** deines Projekts, darunter die **Entwürfe** der KI.

## Der Plan

Der Plan kommt aus zwei Dateien in deinem Projekt: aus `ROADMAP.md` und `TODO.md`. CodeDeck liest sie und zeigt dir, was gerade ansteht. Ändern musst du dafür nichts in CodeDeck. Du pflegst die Dateien selbst oder lässt die KI das tun.

![Die Karte Plan aus ROADMAP.md: die Etappe „M2 · Limits per client“ in Arbeit, „1 von 4 erledigt“, darunter die Aufgaben T9 durchgestrichen und „fertig“, T11 mit dem Chip „als Nächstes“, T12 und T13, unten der Hinweis zum Ziehen und die Zeile „Ebenfalls in Arbeit: 2 Etappen“, „TODO: 1 offener Punkt · 4 Aufgaben“ und „4 Ideen“](/codedeck/manual/de/werkbank-plan.webp)

In `ROADMAP.md` teilst du eine größere Arbeit in **Etappen**. Jede Etappe ist eine Überschrift wie `## M2: Limits per client` mit einer Zeile `Status: in Arbeit` und darunter ihren Aufgaben als Liste mit Kästchen. In `TODO.md` stehen alle Aufgaben, offenen Punkte und Ideen mit ihren Einzelheiten. Eine Aufgabe trägt in beiden Dateien dieselbe Kennung, etwa `T11`, so findet CodeDeck sie in beiden.

Die Karte zeigt die **aktuelle Etappe** mit ihren Aufgaben. Erledigte Aufgaben sind durchgestrichen und tragen **fertig**, die nächste offene trägt den Chip **als Nächstes**. Rechts oben siehst du, wie viele Aufgaben schon erledigt sind.

Die Reihenfolge bestimmst du selbst: Ziehe eine Aufgabe mit der Maus an eine andere Stelle, oder wähle beim Überfahren **Als Nächstes**. CodeDeck schreibt die neue Reihenfolge in `ROADMAP.md`. Beim Überfahren findest du außerdem **Referenz kopieren**. Damit legst du die Aufgabe mit ihrer Kennung und ihrer Etappe in die Zwischenablage und gibst sie einer Session im Chat, etwa mit „Setze das um:“ davor.

Die Zeile unten auf der Karte klappt weitere Teile auf: andere Etappen, die ebenfalls in Arbeit sind, die offenen Punkte und Aufgaben aus `TODO.md` und die **Ideen**. Ideen sind Entwürfe für später: Nichts davon wird ohne deine Freigabe gebaut.

Die nächste Aufgabe siehst du auch, ohne die Werkbank zu öffnen: Die Zeile **Als Nächstes** oben im Deck zeigt die aktuelle Etappe mit ihrem Fortschritt und die nächste Aufgabe. Ein Klick darauf öffnet den Plan und hebt die Aufgabe hervor.

## Die Entwürfe

Wenn eine KI-Session etwas für dich zum Ansehen anlegt, eine Skizze, ein Konzept oder eine Probeseite, legt sie es in den Ordner `.scratch/` deines Projekts. Das sagen ihr die Startregeln, die CodeDeck jeder Session mitgibt. Git ignoriert diesen Ordner, sodass nichts davon versehentlich in einem Commit landet. Jeder Unterordner in `.scratch/` ist ein **Entwurf**.

![Die Karte Entwürfe mit 5 Einträgen, angeheftete zuerst: „Limiter: Grenzen je Client“ mit einer Nadel und limiter-sketch.html, „Werkbank neu: drei Zonen“ mit der Marke NEU, einem Vorschaubild und den Dateien index.html, variante-b.html und Zonen.tsx, „Icons“ mit vier SVG-Dateien](/codedeck/manual/de/werkbank-entwuerfe.webp)

Jeder Entwurf steht als Eintrag mit einem Titel, den CodeDeck aus dem Inhalt nimmt, mit seinem Alter und seinem Ordner. Darunter stehen die Dateien, die du öffnen sollst, jede mit dem Programm, in dem sie sich öffnet. Ein Doppelklick öffnet eine Datei zum Ansehen, die mittlere Maustaste zum Bearbeiten. Was sonst noch im Ordner liegt, fasst eine Zeile zusammen. Entwürfe, die du noch nicht gesehen hast, tragen die Marke **neu**, und ein Punkt am Reiter Werkbank zeigt dir, dass es etwas Neues gibt.

Für jeden Entwurf entscheidest du, was aus ihm wird:

- **Anheften** hält ihn oben in der Liste. Angeheftete Entwürfe räumt CodeDeck nie von selbst weg.
- **Ins Projekt verschieben …** übernimmt ihn in dein Projekt. CodeDeck zeigt dir den Ordnerbaum deines Projekts und schlägt einen passenden Ort vor. Du kannst einen Entwurf auch einfach in die Spalte Dateien ziehen.
- **In den Papierkorb** wirft ihn weg. Von dort kannst du ihn zurückholen.

Alles andere räumt CodeDeck nach einiger Zeit von selbst auf. Wann das geschieht, steht am Entwurf, etwa „aufgeräumt in 3 Tagen“. Wie lange welche Art von Datei bleibt, stellst du in den Einstellungen ein.

Manche Sessions veröffentlichen eine Seite auch woanders, zum Beispiel als geteilte Seite im Web. Dann steht am Entwurf derselben Session **↗ veröffentlicht** mit dem Link. Gibt es keinen Entwurf dazu, erscheint die Seite als eigener Eintrag mit **↗ nur veröffentlicht**.

## Was sonst anfiel

Unter den Entwürfen fasst eine Fußzeile zusammen, was sonst noch anfiel. Jede Zeile klappst du mit einem Klick auf.

![Die Fußzeile der Entwürfe: „Übergaben und Prüfungen 1 · in .scratch/, von CodeDeck geschrieben“, „Lose Dateien 5 · Skripte, Daten und Ausgaben; sie laufen nach den Regeln ab“ mit „Aufräumen…“ und „Außerhalb des Projekts 1 · von KI-Sessions woanders abgelegt, etwa in /tmp; hol dir, was du behalten willst“](/codedeck/manual/de/werkbank-fusszeile.webp)

- **Übergaben und Prüfungen** sind die Aufträge, die CodeDeck für eine zweite Meinung oder eine Ablösung geschrieben hat, mit ihren Ergebnissen.
- **Lose Dateien** sind Dateien, die direkt in `.scratch/` liegen statt in einem Entwurfsordner, etwa Skripte, Testdaten oder Ausgaben. **Aufräumen…** schlägt dir vor, was weg kann, was du erst ansehen solltest und was bleibt. Was du abhakst, wandert in den Papierkorb.
- **Außerhalb des Projekts** nennt Dateien, die Sessions woanders abgelegt haben, zum Beispiel in `/tmp`. Mit **In den Scratch-Ordner** kopierst du, was du behalten willst, in dein Projekt; das Original bleibt, wo es ist. Mit **Vergessen** nimmst du einen Eintrag aus der Liste.

## Probier es aus

Lege in deinem Projekt eine Datei `ROADMAP.md` mit einer Etappe und drei Aufgaben an, oder bitte deine Session, das zu tun. Öffne die Werkbank und sieh dir den Plan an. Ziehe die letzte Aufgabe nach oben und sieh nach, wie sich `ROADMAP.md` geändert hat. Bitte danach eine Session, dir eine kleine HTML-Skizze zu entwerfen. Sobald sie unter **Entwürfe** erscheint, öffne sie mit einem Doppelklick und hefte sie an.

## Mehr dazu

- [Werkbank](/codedeck/manual/de/nachschlagen/werkbank/): der Scratch-Ordner, Fundstücke und „neu“ im Detail.
- [Einstellungen](/codedeck/manual/de/nachschlagen/einstellungen/): wie lange Dateien im Scratch-Ordner bleiben.
