---
layout: ../../../../../layouts/Manual.astro
title: "Dateien, Referenzen und Kommentare"
nav: "Dateien"
part: 2
order: 4
purpose: >-
  Du findest dich in den Dateien deines Projekts zurecht, siehst, wer was geändert hat, und sagst der KI mit Referenzen und @ai-Kommentaren genau, welche Datei und welche Stelle du meinst.
---

Während deine Session arbeitet, ändert sie Dateien in deinem Projekt. Die Spalte **Dateien** zeigt dir dein ganzes Projekt als Baum und an jeder Datei, was mit ihr los ist. Von hier aus sagst du der KI auch, um welche Datei es dir geht: mit einer **Referenz**, die du in den Chat einfügst, oder mit einem **@ai-Kommentar** direkt in der Datei.

## Der Dateibaum

Der Baum zeigt alle Dateien und Verzeichnisse deines Projekts, nicht nur die, die die KI angefasst hat. Ein Klick auf ein Verzeichnis klappt es auf. Mit den beiden Knöpfen rechts in der Werkzeugleiste klappst du alles auf oder zu.

![Die Spalte Dateien: oben die Werkzeugleiste mit „Neue Datei“, „Neues Verzeichnis“, dem Branch „feature/rate-limit“ und den Knöpfen zum Auf- und Zuklappen, darunter die Gruppe „Angeheftet“ mit docs und rate_limit.rs, dann der Baum mit CLAUDE.md, README.md, TODO.md und ROADMAP.md oben und den Verzeichnissen src, tests, fixtures und docs; rechts an den Zeilen Zeichen der Sessions, @ai-Zähler, Fähnchen, Git-Buchstaben und Kreise](/codedeck/manual/de/dateien-baum.webp)

Ganz oben im Baum stehen die **Leitdateien** deines Projekts mit einem eigenen Zeichen: die Anweisungen für den Coding-Agent (etwa `CLAUDE.md` oder `AGENTS.md`), die Beschreibung (`README.md`), die Aufgaben (`TODO.md`) und die Roadmap (`ROADMAP.md`). Diese Dateien bestimmen, wie die KI in deinem Projekt arbeitet und was als Nächstes ansteht, deshalb findest du sie immer an derselben Stelle.

Rechts an jeder Zeile stehen Zeichen, die dir sagen, was mit der Datei los ist:

- Ein **Buchstabe** am rechten Rand zeigt den Git-Zustand: **M** für geändert, **A** für neu, **D** für gelöscht und **R** für umbenannt. Was das genau heißt, erklären die [Git-Grundlagen](/codedeck/manual/de/nachschlagen/git-grundlagen/).
- Die **Zeichen der Sessions** zeigen, welche KI-Sessions die Datei seit dem letzten Commit geändert haben. An einem Verzeichnis stehen alle Sessions, die darin etwas geändert haben.
- Der **Kreis** zeigt, ob du die Änderung schon **angesehen** hast. Ein leerer Kreis bedeutet: noch nicht. Ein Klick auf den Kreis setzt oder löscht das Häkchen.
- **@ai 1/3** zählt die @ai-Kommentare in der Datei: einer ist noch offen, drei sind es insgesamt seit dem Commit. Mehr dazu weiter unten.
- Das **Fähnchen** bedeutet **Schau dir das an**: CodeDeck hat in der Änderung etwas gefunden, das du dir ansehen solltest, zum Beispiel eine vergessene Testausgabe. Darum geht es im [nächsten Kapitel](/codedeck/manual/de/tutorial/05-aenderungen/).
- Ein Branch-Zeichen mit Namen zeigt ein **weiteres Git-Repository** in deinem Projekt, etwa ein Verzeichnis `docs` mit eigenem Branch.

Dateien, die du immer wieder brauchst, **heftest** du an. Sie stehen dann in der Gruppe **Angeheftet** über dem Baum. Ein Klick darauf zeigt die Datei im Baum. Dateien, die dich nicht interessieren, kannst du dagegen **ausblenden**. Beides findest du im Menü einer Datei.

## Dateien finden

Unten in der Spalte steht das Suchfeld **Im Projekt suchen**. Sobald du etwas eintippst, zeigt die Spalte statt des Baums eine flache Liste aller passenden Dateien im ganzen Projekt, auch in Verzeichnissen, die gerade zugeklappt sind.

Der **Trichter** rechts im Suchfeld öffnet die Filter. Damit zeigst du zum Beispiel nur Dateien, die eine bestimmte Session geändert hat, oder nur solche mit offenen @ai-Kommentaren.

![Die geöffneten Filter über dem Suchfeld: unter „Was“ geändert, neu, gelöscht und noch nicht angesehen, unter „Von“ die beiden Sessions und „ohne Session“, unter „Markiert“ @ai offen, Schau dir das an, angeheftet und Leitdateien, unter „Auch“ von Git ignoriert und ausgeblendet](/codedeck/manual/de/dateien-filter.webp)

- **Was** filtert nach der Art der Änderung: geändert, neu, gelöscht oder noch nicht angesehen.
- **Von** zeigt nur, was eine bestimmte Session geändert hat, oder nur Änderungen **ohne Session**, also deine eigenen.
- **Markiert** zeigt Dateien mit offenen @ai-Kommentaren, mit **Schau dir das an**, angeheftete Dateien oder die Leitdateien.
- **Auch** nimmt Dateien hinzu, die sonst fehlen: solche, die Git ignoriert, zum Beispiel Build-Ergebnisse, und solche, die du ausgeblendet hast.

Wählst du in einer Zeile mehrere Filter, reicht einer davon. Filter aus verschiedenen Zeilen müssen alle passen. Die gewählten Filter stehen als kleine Chips über dem Suchfeld, mit einem Klick darauf entfernst du sie wieder.

## Der Steckbrief

Wählst du eine Datei mit einem Klick aus, erscheint unter dem Baum ihr **Steckbrief**. Er fasst zusammen, was du über die Datei wissen musst.

![Der Steckbrief von rate_limit.rs: oben Name, Pfad und Sprache, Knöpfe zum Ansehen und Bearbeiten, „Diff in Dirq“ und „Referenz mit Kommentaren“, darunter „Seit dem Commit“ mit zwei Sessions, „Angesehen: noch nicht“, „Schau dir das an: Neues TODO, Zeile 2“, „@ai: 1 offener @ai-Kommentar, 2 erledigt seit dem Commit“ und der Verlauf mit den Runden der Sessions und den letzten Commits](/codedeck/manual/de/dateien-steckbrief.webp)

- **Seit dem Commit** nennt die Sessions, die die Datei geändert haben, mit der Zahl der Zeilen.
- **Angesehen** zeigt, ob du die Änderung schon angesehen hast.
- **Schau dir das an** nennt, was CodeDeck in der Änderung aufgefallen ist.
- **@ai** zählt die offenen und die erledigten @ai-Kommentare.
- **Verlauf** zeigt die Runden, in denen eine Session die Datei geändert hat, mit ihrem Prompt, und darunter die letzten Commits. Zeigst du auf eine Runde, kannst du die Datei mit **Zurücksetzen** auf den Stand vor dieser Runde bringen. Der jetzige Stand bleibt dabei erhalten, du kannst also wieder zurück.

Mit **Diff in Dirq** öffnest du die Änderungen der Datei in Dirq, einem Programm, das Unterschiede übersichtlich nebeneinander zeigt. Der Reiter **Vorschau** oben zeigt Bilder und andere Dateien direkt im Steckbrief. Ohne ausgewählte Datei zeigt der Steckbrief eine **Übersicht** über das ganze Projekt.

## Das Menü einer Datei

Ein Rechtsklick auf eine Datei öffnet ihr Menü. Dort findest du alles, was du mit der Datei tun kannst.

![Das Menü von src/middleware/rate_limit.rs: Ansehen (Doppelklick), Bearbeiten (Mittelklick), Ansehen mit…, Bearbeiten mit…, Änderung zeigen, Pfad, Referenz für die KI kopieren, Referenz mit Kommentaren kopieren, Zweite Meinung …, Weitergeben an …, Umbenennen…, In den Papierkorb, Lösen und Ausblenden](/codedeck/manual/de/dateien-menue.webp)

- **Ansehen** öffnet die Datei in dem Programm, mit dem du solche Dateien liest, **Bearbeiten** in deinem Editor. Dasselbe erreichst du mit einem Doppelklick und mit der mittleren Maustaste. Unter **Ansehen mit…** und **Bearbeiten mit…** wählst du ein anderes Programm.
- **Änderung zeigen** springt in den Reiter Änderungen zu dieser Datei.
- **Pfad** kopiert den Pfad der Datei im Projekt oder den vollständigen Pfad und öffnet ihren Ordner im Dateimanager oder in einem Terminal.
- **Referenz für die KI kopieren** und **Referenz mit Kommentaren kopieren** erklärt der nächste Abschnitt.
- **Zweite Meinung …** lässt eine andere KI die Datei prüfen, und **Weitergeben an …** startet eine neue Session, die mit dieser Datei als Auftrag arbeitet. Beides beschreibt [Kapitel 7](/codedeck/manual/de/tutorial/07-zweite-meinung/).
- **Umbenennen…**, **In den Papierkorb**, **Anheften** oder **Lösen** und **Ausblenden** verwalten die Datei selbst. Was im Papierkorb landet, kannst du von dort zurückholen.

Mit **Strg** oder **Umschalt** wählst du mehrere Dateien aus und tust etwas mit allen zugleich. Auch mit der Tastatur kommst du durch den Baum: Die Pfeiltasten bewegen die Auswahl, **Enter** öffnet die Datei zum Ansehen, **Strg+Enter** zum Bearbeiten, die **Leertaste** heftet an oder löst, und die Kontextmenü-Taste öffnet das Menü.

Neue Dateien und Verzeichnisse legst du mit den beiden Knöpfen links in der Werkzeugleiste an. Verschieben kannst du Dateien, indem du sie mit der Maus in ein anderes Verzeichnis ziehst.

## Der KI sagen, welche Datei du meinst

CodeDeck schickt der KI nichts von selbst. Wenn du willst, dass sich eine Session eine bestimmte Datei ansieht, sagst du es ihr im Chat. Damit du dabei keine Pfade abtippen musst, gibt es die **Referenz**.

**Referenz für die KI kopieren** legt den Pfad der Datei in die Zwischenablage, so wie die KI ihn braucht. Du fügst ihn in deinen Prompt ein, etwa „Sieh dir src/middleware/rate_limit.rs an und …“. Das geht auch mit Verzeichnissen und mit mehreren ausgewählten Dateien zugleich. Referenzen gibt es nicht nur für Dateien: Im Menü einer Session und an den Aufgaben im Plan findest du denselben Eintrag.

## @ai-Kommentare

Manchmal geht es nicht um eine ganze Datei, sondern um eine bestimmte Stelle. Dann schreibst du einen **@ai-Kommentar** direkt an diese Stelle in der Datei. Ein @ai-Kommentar ist ein gewöhnlicher Kommentar in der Sprache der Datei, der mit `@ai` beginnt, zum Beispiel in Rust:

```rust
// @ai Hier bitte auch den Fall ohne Client-ID abdecken.
```

In Markdown und HTML schreibst du ihn als HTML-Kommentar, also `<!-- @ai … -->`. Jede Session, die CodeDeck gestartet hat oder die mit CodeDeck verbunden ist, kennt diese Regel: Ein @ai-Kommentar ist eine Anweisung an genau dieser Stelle. Hat die KI getan, was er verlangt, löscht sie ihn.

Einen @ai-Kommentar schreibst du in deinem Editor, aus einem Diff im Reiter Änderungen heraus (siehe [nächstes Kapitel](/codedeck/manual/de/tutorial/05-aenderungen/)) oder in Dirq. CodeDeck findet ihn in jedem Fall und zählt ihn an der Datei, an ihrem Verzeichnis und an der Session. Ein Kommentar gilt als **erledigt**, wenn die KI ihn gelöscht hat. In Markdown-Editoren wie Marq kannst du einen Kommentar auch abhaken, dann wird daraus `@ai#erledigt`. Gezählt wird immer seit dem letzten Commit: **@ai 1/3** heißt also, dass von drei Kommentaren seit dem Commit noch einer offen ist.

Damit die Session die Kommentare auch abarbeitet, sagst du es ihr. Dafür gibt es **Referenz mit Kommentaren kopieren**: Diese Referenz nennt die Datei, jeden offenen @ai-Kommentar mit seiner Zeile und den Auftrag, sie abzuarbeiten. Du fügst sie in den Chat ein, und die Session weiß genau, was zu tun ist.

## Git von hier aus

In der Mitte der Werkzeugleiste steht der **Branch**, auf dem du arbeitest. Ein Klick darauf oder **Strg+G** öffnet die **Git-Aktionen**: **Fetch**, **Pull**, **Commit** mit einem Feld für die Commit-Nachricht und **Push**. Jede Aktion erklärt in einem Satz, was sie gerade tun würde. Hat dein Projekt noch kein Remote, bietet CodeDeck hier an, eines hinzuzufügen.

![Die Git-Aktionen unter dem Branch „feature/rate-limit“: Fetch, Pull (gerade gesperrt), darunter „5 nicht committete Änderungen: 3 geändert, 2 neu“ mit dem Feld „Commit-Nachricht“ und dem Knopf Commit, darunter „2 Commits noch nicht gepusht“ mit dem Knopf Push](/codedeck/manual/de/dateien-git.webp)

Das Symbol neben dem Branch öffnet das **Protokoll der Git-Befehle** (**Strg+Umschalt+G**). Dort steht jeder Git-Befehl, den CodeDeck ausgeführt hat, mit seiner Ausgabe. So siehst du jederzeit, was CodeDeck in deinem Repository getan hat. Ausführlicher geht es um Commit und Push im [nächsten Kapitel](/codedeck/manual/de/tutorial/05-aenderungen/).

## Probier es aus

Wähle eine Datei, die deine Session geändert hat, und lies ihren Steckbrief. Öffne mit dem Trichter die Filter und zeige nur, was diese Session geändert hat. Schreibe dann in deinem Editor einen @ai-Kommentar in eine Datei, zum Beispiel „@ai Erkläre diese Funktion in einem Kommentar“. Kopiere über das Menü der Datei die **Referenz mit Kommentaren**, füge sie im Chat der Session ein und sieh zu, wie der Zähler an der Datei auf erledigt springt.

## Mehr dazu

- [Änderungen](/codedeck/manual/de/nachschlagen/aenderungen/): Diffs, Kommentare und „angesehen“ im Detail.
- [Git-Grundlagen](/codedeck/manual/de/nachschlagen/git-grundlagen/): Branch, Commit, Push und Pull für Einsteiger.
- [Tastenkürzel](/codedeck/manual/de/nachschlagen/tastenkuerzel/): alle Tastenkürzel auf einen Blick.
