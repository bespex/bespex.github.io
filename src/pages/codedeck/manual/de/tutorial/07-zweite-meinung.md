---
layout: ../../../../../layouts/Manual.astro
title: "Eine zweite Meinung einholen"
nav: "Zweite Meinung"
part: 2
order: 7
purpose: >-
  Du lässt eine andere KI die Arbeit einer Session prüfen, liest ihre Befunde und gibst die wichtigen an die Session weiter, die die Arbeit fortsetzt.
---

Eine KI, die gerade etwas gebaut hat, übersieht leicht ihre eigenen Fehler, genau wie ein Mensch. Bevor du committest, lohnt sich deshalb manchmal ein zweiter Blick: Eine andere KI-Session liest die Änderungen mit frischem Kopf und sagt dir, was ihr auffällt. In CodeDeck heißt das **Zweite Meinung**. Am meisten bringt sie, wenn die prüfende Session mit einem anderen Coding-Agent läuft, etwa Codex für die Arbeit von Claude Code oder umgekehrt.

## Eine zweite Meinung anfragen

Den Knopf **Zweite Meinung** findest du an mehreren Stellen: auf der Karte einer Session, deren Runde fertig ist, im Kopf jedes Repositorys und jeder Session-Gruppe im Reiter Änderungen und im Menü einer Datei. Ein Klick öffnet den Dialog.

![Der Dialog „Zweite Meinung zu Config defaults“: unter „Was“ die Wahl „ihre letzte Runde“ oder „alle nicht committeten Änderungen“, unter „Wer“ die Konten „Codex · codex“ (gewählt), „Claude · Work“, „Claude · Private“ und ein weiteres, dazu das Feld „Worauf achten“, unter „Als“ die Wahl „Bericht“ oder „Gespräch“ mit einer Erklärung, unten „Abbrechen“ und „Anfragen“](/codedeck/manual/de/zweite-meinung-dialog.webp)

- **Was** legt fest, was geprüft wird: die letzte Runde der Session, alle nicht committeten Änderungen oder alles, was noch nicht gepusht ist.
- **Wer** wählt das Konto, mit dem die prüfende Session läuft. Konten mit einem anderen Coding-Agent stehen vorn, weil sie den unabhängigsten Blick haben. Konten, die nicht verbunden sind, sind ausgegraut.
- **Worauf achten** ist frei. Hier schreibst du, worauf die Prüfung besonders schauen soll, etwa „Fehlerfälle“ oder „Lesbarkeit“.
- **Als** bestimmt, wie die Prüfung läuft. Ein **Bericht** läuft ohne eigenes Fenster und darf nur lesen. Die Befunde erscheinen danach an den Dateien und an ihrer Karte. Ein **Gespräch** startet in einem eigenen Terminal, ebenfalls nur lesend, und dort kannst du nachfragen.

Den Auftrag für die Prüfung schreibt CodeDeck für dich. Er nennt die Änderungen und zitiert, worum die Session gebeten wurde und was sie am Ende gesagt hat. Der Auftrag landet als Datei in `.scratch/handovers/`, sodass du ihn jederzeit nachlesen kannst. Mit **Anfragen** startet die prüfende Session.

## Während die Prüfung läuft

Die prüfende Session erscheint als eigene Karte in der Sessionspalte, mit dem Chip **Prüfer**. Läuft sie als Bericht, öffnet der Knopf **Mitlesen** ihr Terminal, falls du zusehen willst. Ist sie fertig, zeigt ihre Karte, wie viele **Befunde** sie hat.

![Die Karte einer prüfenden Session mit dem Chip „Prüfer“ und dem Zustand „fertig“, darunter ihre letzten Worte und die Knöpfe „Runde“ und „3 Befunde“](/codedeck/manual/de/zweite-meinung-karte.webp)

Die Befunde siehst du auch dort, wo sie hingehören: an den betroffenen Dateien im Reiter Änderungen und im Steckbrief einer Datei, jeweils mit der Zeile, um die es geht.

## Die Befunde weitergeben

Ein Klick auf **Befunde** öffnet das Ergebnis der Prüfung.

![Der Dialog „Befunde von „Config defaults““: oben das Urteil „Fast fertig: erst den leeren Wert abfangen.“, darunter aufklappbar der ganze Bericht, dann unter „1 Befunde zum Abarbeiten auswählen“ die Gruppen Muss, Sollte und Könnte mit je einem Befund und „alle übernehmen“, unter „2 Anweisung an …“ der vorgeschlagene Text, unten „Übergeben an“ mit der Session „Per-client rate limit for orders“ und die Knöpfe „Abbrechen“ und „Speichern und Anweisung kopieren“](/codedeck/manual/de/zweite-meinung-befunde.webp)

Oben steht das **Urteil** der Prüfung in einem Satz. Darunter kannst du den ganzen **Bericht** aufklappen, so wie die prüfende Session ihn geschrieben hat. Die Befunde sind nach Gewicht geordnet: **Muss**, **Sollte** und **Könnte**. Mit den Häkchen wählst du, welche davon abgearbeitet werden sollen. **alle übernehmen** wählt eine ganze Gruppe.

Aus deiner Auswahl schlägt CodeDeck eine **Anweisung** vor, die du frei ändern kannst. Unter **Übergeben an** wählst du die Session, die die Arbeit fortsetzt, meist die, deren Arbeit geprüft wurde. **Speichern und Anweisung kopieren** legt die Anweisung in die Zwischenablage und öffnet die Session. Dort fügst du sie selbst ein und schickst sie ab, denn CodeDeck tippt nie etwas in eine Session.

Hat die Session die Befunde abgearbeitet, bietet ihre Karte **Noch einmal prüfen** an. Die Anfrage geht dann an dieselbe prüfende Session, die ihren ersten Bericht noch kennt und gezielt nachsehen kann, ob die Befunde erledigt sind.

## Eine Datei weitergeben

Manchmal willst du keine Prüfung, sondern einfach eine Aufgabe an eine frische Session geben, zum Beispiel ein Konzept, das eine andere Session geschrieben hat. Dafür gibt es im Menü einer Datei **Weitergeben an …**. Es startet eine neue Session, die mit dieser Datei als Auftrag arbeitet. Im Dialog kannst du noch dazuschreiben, was sie damit tun soll. Willst du ihr Ergebnis danach prüfen lassen, holst du dir eine zweite Meinung gegen dieselbe Datei.

## Probier es aus

Lass eine Session eine kleine Änderung machen. Klicke nach ihrer Runde auf **Zweite Meinung**, wähle, wenn du hast, ein Konto mit einem anderen Coding-Agent, und frage einen **Bericht** an. Sieh zu, wie die prüfende Session in der Spalte erscheint und fertig wird. Öffne dann ihre **Befunde**, wähle einen aus, kopiere die Anweisung und gib sie der ersten Session. Wenn sie fertig ist, lass mit **Noch einmal prüfen** nachsehen.

## Mehr dazu

- [KI-Sessions](/codedeck/manual/de/nachschlagen/sessions/): Sessions, die nur lesen, und Sessions im Hintergrund.
- [Konten und Verbrauch](/codedeck/manual/de/nachschlagen/konten/): mehrere Konten und Coding-Agents nebeneinander.
