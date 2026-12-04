---
layout: ../../../../../layouts/Manual.astro
title: "Das Projektfenster"
nav: "Das Projektfenster"
part: 2
order: 2
purpose: >-
  Du lernst die Bereiche des Projektfensters kennen, weißt, wo du was findest, und wechselst zwischen deinen Projekten.
---

Im vorigen Kapitel hast du dein erstes Projekt geöffnet. Das Fenster, das sich dabei geöffnet hat, ist das **Projektfenster**. Es zeigt dir immer ein Projekt mit allem, was dazugehört: seine KI-Sessions, seine Dateien, was sich darin geändert hat und was als Nächstes ansteht. In diesem Fenster verbringst du die meiste Zeit mit CodeDeck. Dieses Kapitel verschafft dir einen Überblick über seine Bereiche, zeigt dir, wie du zwischen Projekten wechselst, und stellt die Menüs vor, die du von überall erreichst.

## Die Bereiche auf einen Blick

Das Projektfenster ist in Spalten aufgeteilt, die du von links nach rechts liest. Jede beantwortet eine Frage, die sich bei der Arbeit mit der KI stellt.

![Das Projektfenster mit allen Bereichen, nummeriert von 1 bis 5: ganz links die schmale Projektleiste, daneben die KI-Sessions, dann die Dateien des Projekts, rechts das Deck mit der Zeile „Als Nächstes“ und den Reitern Änderungen, Werkbank und Aktivität](/codedeck/manual/de/projektfenster-bereiche.webp)

1. **Die Projektleiste** ganz links zeigt deine angehefteten Projekte und, ob in einem anderen Projekt eine KI-Session auf dich wartet. Mit ihr wechselst du das Projekt. Wie das geht, erklärt der Abschnitt [Projekte wechseln](#projekte-wechseln) weiter unten.
2. **Die Sessions** zeigen alle KI-Sessions dieses Projekts, was sie gerade tun und ob eine auf dich wartet. Oben in dieser Spalte stehen der Name und der Ordner des Projekts und der Knopf **Neue Session**, unten die Prompts, die **Bereit zum Start** sind, und ganz unten der Verbrauch deiner Konten. Darum geht es in Kapitel 3, [KI-Session starten](/codedeck/manual/de/tutorial/03-session-starten/).
3. **Die Dateien** zeigen dein ganzes Projekt als Baum, nicht nur das, was die KI angefasst hat. In der Werkzeugleiste darüber steht der Branch, auf dem du arbeitest, und von dort erreichst du die Git-Aktionen. Unter dem Baum steht der **Steckbrief** der gewählten Datei. Darum geht es in Kapitel 4, [Dateien, Referenzen und Kommentare](/codedeck/manual/de/tutorial/04-dateien/).
4. **Als Nächstes** ist die Zeile oben im Deck. Sie zeigt die aktuelle Etappe aus dem Plan deines Projekts und die nächste Aufgabe, sofern dein Projekt eine Datei `ROADMAP.md` hat. Ein Klick darauf öffnet den Plan in der Werkbank, mehr dazu in Kapitel 6, [Werkbank](/codedeck/manual/de/tutorial/06-werkbank/).
5. **Das Deck** ist die große Arbeitsfläche rechts. Es hat drei Reiter: **Änderungen** zeigt den Weg deiner Arbeit vom nicht Committeten bis zum Server (Kapitel 5, [Änderungen](/codedeck/manual/de/tutorial/05-aenderungen/)), **Werkbank** den Plan und die Entwürfe der KI (Kapitel 6) und **Aktivität** einen Rückblick auf die letzten Stunden und den Verbrauch (Kapitel 8, [Aktivität und Meldungen](/codedeck/manual/de/tutorial/08-aktivitaet/)). Die Zahl am Reiter Änderungen nennt die Dateien, die noch nicht committet sind, ein Punkt am Reiter Werkbank zeigt, dass dort etwas Neues liegt. Rechts in der Reiterleiste steht die Frage, die der offene Reiter beantwortet, und daneben öffnet die Glocke die letzten Ereignisse und Tipps.

Ein Projekt öffnet im Reiter Änderungen. Du musst dir diese Aufteilung nicht sofort merken. Jedes Symbol in CodeDeck erklärt sich in einem kleinen Hinweis, wenn du mit der Maus darauf zeigst. Und die Führung **Tutorial: Projektfenster** im CodeDeck-Menü leuchtet die Bereiche bei Bedarf noch einmal der Reihe nach aus.

## Projekte wechseln

Die **Projektleiste** ist schmal und zeigt jedes Projekt als **Marke** mit einem kurzen Namen darunter. CodeDeck gibt jedem Projekt eine eigene Farbe und zeigt zunächst den Anfangsbuchstaben seines Namens, damit du die Projekte auch in der Taskleiste deines Desktops auseinanderhältst. Das Projekt, das dieses Fenster gerade zeigt, ist hervorgehoben.

Oben in der Leiste stehen die Projekte, die du **angeheftet** hast. Beim ersten Start heftet CodeDeck die drei Projekte an, die du zuletzt geöffnet hast. Darunter erscheinen **vorübergehend** auch andere Projekte, nämlich solche, in denen eine KI-Session dich etwas fragt oder mit ihrer Runde fertig ist. Sie bleiben dort, bis du sie dir angesehen hast. Eine **Zahl** an einer Marke bedeutet, dass dort Sessions etwas fragen, ein **Punkt**, dass eine Runde fertig ist. So siehst du, ob in einem anderen Projekt etwas los ist, ohne es zu öffnen.

**Ein Klick auf eine Marke** zeigt das Projekt in diesem Fenster. CodeDeck merkt sich dabei für jedes Projekt, welcher Reiter offen war und was du dir angesehen hast, sodass du beim Zurückwechseln dort weitermachst, wo du aufgehört hast. Mit **Strg+Tab** kommst du jederzeit zum vorigen Projekt zurück. Willst du ein Projekt lieber in einem eigenen Fenster neben dem aktuellen haben, klickst du es mit gedrückter **Strg**-Taste oder mit der mittleren Maustaste an. Ein Rechtsklick auf eine Marke öffnet ein kleines Menü, in dem du das Projekt anheftest oder löst.

Ein Projekt, das nicht in der Leiste steht, erreichst du mit einem **Rechtsklick auf eine freie Stelle** der Leiste. Dann öffnet sich eine Auswahl aller deiner Projekte, nach Gruppen geordnet und mit einem Suchfeld. Mit der Nadel neben einem Projekt heftest du es an die Leiste.

![Die Auswahl aller Projekte nach einem Rechtsklick auf die Projektleiste: oben das Feld „Projekte suchen …“, darunter die Gruppen „acme“ und „projects“ mit ihren Projekten, Nadeln zum Anheften und „fragt“ oder „fertig“ bei Projekten, in denen eine Session wartet, ganz unten „Projekte verwalten …“](/codedeck/manual/de/projektfenster-auswahl.webp)

## Die Projektverwaltung

Das **CodeDeck-Logo** ganz oben links öffnet die **Projektverwaltung** über dem Fenster. Das geht auch mit **Strg+Umschalt+P**, und mit derselben Tastenkombination oder **Esc** schließt du sie wieder. Es ist dieselbe Liste, die du als Startseite aus dem [vorigen Kapitel](/codedeck/manual/de/tutorial/01-vorbereitung/) kennst.

![Die Projektverwaltung über dem Projektfenster: oben die Suche, „Nach Namen sortieren“ und „Hinzufügen“, darunter die Filter „Alle“, „Angeheftet“ und „Wartet auf dich“, die Gruppenkarten „acme“ und „projects“ und rechts die Übersicht mit „Wartet auf dich“, KI-Sessions, Plänen und „Zuletzt gestartet mit“](/codedeck/manual/de/projektfenster-verwaltung.webp)

Die Projekte stehen hier in **Gruppenkarten**, eine Karte je Ordner, in dem mehrere deiner Projekte liegen. Mit den Filtern oben zeigst du alle Projekte, nur die angehefteten oder nur die, in denen etwas **auf dich wartet**. Mit **Strg+F** springst du ins Suchfeld. Innerhalb einer Gruppe ordnest du die Projekte, indem du sie mit der Maus an eine andere Stelle ziehst.

Ein **Klick** auf ein Projekt wählt es aus, und rechts erscheinen seine Einzelheiten: seine KI-Sessions mit den Wegen hinein, sein Plan und Knöpfe zum Öffnen, für den Ordner, das Terminal und zum Anheften. Ohne Auswahl steht rechts eine Übersicht über alle Projekte. Ein **Doppelklick** öffnet ein Projekt in diesem Fenster. Mit einem Rechtsklick auf ein Projekt öffnest du sein Menü. Dort findest du zum Beispiel **Marke ändern…**: Du suchst dir ein Symbol, ein Emoji oder einen Buchstaben aus und legst die Farbe fest. Die Marke erscheint danach in der Projektleiste und im Symbol des Fensters in der Taskleiste.

Neue Projekte nimmst du hier über **Hinzufügen** auf, wie im [vorigen Kapitel](/codedeck/manual/de/tutorial/01-vorbereitung/) beschrieben.

## Das CodeDeck-Menü und die Schnelleinstellungen

Unter dem Logo, oben in der Projektleiste, öffnet das Symbol ☰ das **CodeDeck-Menü**. Es enthält alles, was nicht zu einem bestimmten Projekt gehört.

![Das CodeDeck-Menü mit den Einträgen Über CodeDeck, Einstellungen…, Willkommen und Rechner-Check, Tutorial: Projektfenster, Tutorial: Tastenkürzel, Handbuch, Webseite, Diagnose kopieren, Fehler melden… und Projekt schließen](/codedeck/manual/de/projektfenster-menue.webp)

- **Über CodeDeck** zeigt die Version und die Lizenz.
- **Einstellungen…** öffnet die Einstellungen in einem eigenen Fenster, darunter die Sprache und das Farbschema unter **Benutzeroberfläche** und deine Coding-Agents unter **Coding-Agents**.
- **Willkommen und Rechner-Check** öffnet das Willkommensfenster aus dem ersten Kapitel wieder, etwa nachdem du ein fehlendes Programm installiert hast.
- **Tutorial: Projektfenster** startet die Führung durch das Fenster, und **Tutorial: Tastenkürzel** zeigt dir die wichtigsten Tastenkürzel.
- **Handbuch** und **Webseite** öffnen die Seiten von CodeDeck im Browser.
- **Diagnose kopieren** legt Angaben über deine CodeDeck-Version, deinen Desktop und die Verbindungen in die Zwischenablage. Die brauchst du, wenn du mit **Fehler melden…** ein Problem meldest.
- **Projekt schließen** schließt das Projekt und mit ihm das Fenster. Das geht auch mit **Strg+W**.

Ganz unten in der Projektleiste öffnet das Symbol mit den Schiebereglern die **Schnelleinstellungen**. Hier findest du, was du im Alltag öfter umstellst.

![Die Schnelleinstellungen: „Nicht stören“ mit einer Auswahl, darunter „Melden, wenn ich woanders bin“ mit den Häkchen „eine Session fragt“, „eine Runde ist fertig“, „ein Git-Befehl scheitert“, in der Taskleiste und als Meldung, ganz unten „Alle Einstellungen…“](/codedeck/manual/de/projektfenster-schnelleinstellungen.webp)

Mit **Nicht stören** schaltest du die Meldungen von CodeDeck für eine Weile ab, zum Beispiel während einer Besprechung. Unter **Melden, wenn ich woanders bin** legst du fest, wann CodeDeck sich meldet, während du in einem anderen Fenster arbeitest, und auf welche Art. Mehr dazu steht in [Kapitel 8](/codedeck/manual/de/tutorial/08-aktivitaet/). **Alle Einstellungen…** öffnet die Einstellungen in ihrem eigenen Fenster.

## Spalten anpassen

Die Breite der Sessions und der Dateien kannst du ändern, indem du die Trennlinie zwischen zwei Spalten mit der Maus ziehst. Das Deck rechts nimmt sich den Platz, der übrig bleibt. Die Projektleiste bleibt immer gleich schmal. Zuklappen lässt sich keine Spalte: Alles, was du für die Arbeit mit der KI brauchst, bleibt im Blick.

CodeDeck merkt sich die Breiten für jedes Projekt einzeln. So kann jedes Projekt so aussehen, wie es für die Arbeit daran am besten passt.

## Probier es aus

Füge ein zweites Projekt hinzu, falls du noch keines hast, und hefte es in der Projektverwaltung an die Leiste. Wechsle mit einem Klick auf seine Marke dorthin, kehre mit **Strg+Tab** zum ersten Projekt zurück und wieder zurück zum zweiten. Öffne mit **Strg+Umschalt+P** die Projektverwaltung, wähle ein Projekt mit einem Klick und sieh dir rechts seine Einzelheiten an. Ziehe zum Schluss die Trennlinie neben den Sessions ein Stück nach rechts. Wenn du danach das Projekt wechselst und zurückkommst, hat CodeDeck sich die neue Breite gemerkt.

## Mehr dazu

- [Projekte und Fenster](/codedeck/manual/de/nachschlagen/projekte/): die Projektverwaltung, Gruppen, mehrere Fenster und die Startseite im Detail.
- [Meldungen](/codedeck/manual/de/nachschlagen/aufmerksamkeit/): wann und wie CodeDeck sich meldet, und „Nicht stören“.
- [Einstellungen](/codedeck/manual/de/nachschlagen/einstellungen/): alle Einstellungen, Themes und die Sprache.
- [Tastenkürzel](/codedeck/manual/de/nachschlagen/tastenkuerzel/): alle Tastenkürzel auf einen Blick.
