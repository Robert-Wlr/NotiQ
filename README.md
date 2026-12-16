<p align="center">
  <img src="icon.svg" width="88" alt="NotiQ-Icon">
</p>

<h1 align="center">NotiQ</h1>

<p align="center">
  <b>Das verschlüsselte Notenbuch für Lehrkräfte.</b><br>
  Alle Klassen eines Schuljahres an einem Ort: Noten eintragen, Schnitte und Tendenzen automatisch berechnen,<br>
  Zeugnislisten drucken, nach Excel exportieren. Läuft im Browser, die Daten bleiben bei dir.
</p>

<p align="center">
  <img src="assets/screenshot-notenbuch.png" alt="NotiQ – Notenbuch einer Klasse im hellen Design" width="100%">
</p>

---

> Die Vorstellungsseite mit allen Funktionen findest du unter **`about.html`** – auf GitHub Pages z. B. `https://<dein-name>.github.io/NotiQ/about.html`.

## Auf einen Blick

| | |
|---|---|
| **Notenbuch** | Eine Tabelle pro Klasse: KA, GFS, Vokabeltests und mündliche Noten beider Halbjahre, rechts daneben Schnitte, Tendenznote und Zeugnisnote. |
| **Rechnet wie du** | Viertelnoten, Dezimalnoten (z. B. Pflege) oder Notenpunkte. Gewichtung schriftlich/mündlich, Jahresschnitt oder Ausgabe je Halbjahr. All das lässt sich pro Klasse einstellen. |
| **Pädagogischer Spielraum** | Jede Halbjahres- und Zeugnisnote lässt sich manuell festlegen. Weicht sie von der Rundung ab, warnt NotiQ, und die Note bleibt sichtbar markiert. |
| **Aus Excel einfügen** | Namenslisten (auf Wunsch mit Noten) aus Excel kopieren, einfügen, Spalten zuordnen, fertig. Vorhandene Namen werden erkannt. |
| **Export** | Druckfertige PDF-Vorlagen (Zeugnisliste, alle Einzelnoten im Hoch- oder Querformat mit automatischer Empfehlung, Einzelblatt pro Schüler:in) sowie eine voll funktionsfähige Excel-Datei mit Formeln. Für Konferenzen: mehrere Klassen auf einmal – ein Druckauftrag oder eine Excel-Datei mit einem Blatt je Klasse. |
| **Mehrere Schuljahre** | Neues Schuljahr anlegen, Klassen samt Einstellungen (und auf Wunsch Namen) übernehmen und hochstufen. Ältere Jahre bleiben als schreibgeschütztes Archiv abrufbar. |
| **Klassen weiterführen** | Eine Klasse mit einem Klick ins nächste Schuljahr übernehmen, Abgänge abwählen, Neuzugänge ergänzen. Schüler:innen jederzeit hinzufügen, umbenennen oder entfernen. |
| **Korrektur** | Klassenarbeiten auswerten wie in der persönlichen Notenberechnungs-Excel: Deutsch (Abzug Sprache, Note final, Fehler pro Seite), Englisch (zwei Zähler, Berechnung Inhalt/Sprache), Pflege (Einzel- und Gesamtwertung mit KuK). Notenschlüssel 2BFS, BK Viertel/Zehntel, BG Eingangsklasse, Kursstufe, Pflege 3BFP. Notenverteilung, Druck/PDF jeder Auswertung (einzeln oder alle eines Schuljahres, Hoch-/Querformat automatisch), Punkteverteilung zum Drucken, Export im Excel-Aufbau, Übernahme ins Notenbuch mit Vorschau. Neue Auswertungen entstehen aus einer Klasse des Notenbuchs (Namen automatisch) mit fester Zielspalte (z. B. KA 2 · 1. HJ). Die Auswertung bleibt als Original erhalten; ändert sich später eine Note, fragt NotiQ nach, bevor genau diese Zelle im Notenbuch aktualisiert wird. Auswertungen sind getrennt vom Notenbuch gespeichert: Wird eine Klasse gelöscht, bleiben die Einzelleistungen erhalten und die Klasse lässt sich daraus neu anlegen. Löschen von Klassen, Schüler:innen und Auswertungen immer mit Ja/Nein-Sicherheitsfrage. |
| **Biometrie** | Entsperren mit Face ID, Touch ID, Fingerabdruck oder Windows Hello. Ein Passkey (WebAuthn-PRF) schaltet einen gerätegebundenen Schlüssel frei, mit dem das Passwort verschlüsselt auf dem Gerät liegt. Einrichten unter App-Einstellungen; das Passwort bleibt der Hauptschlüssel. Unterstützt u. a. iOS/iPadOS 18+, macOS 15+, Android (Chrome), Windows Hello (Chrome/Edge). |
| **Korrektur-Timer** | Pomodoro-Timer für Korrekturstapel: Arbeiten, Stapelgröße und Minuten pro Arbeit, abhakbare Stapel, Pausenhinweis, Restzeit, Überzeit, Ticken und Endsignal mit Klangauswahl. Läuft als kleines Fenster unten rechts, minimiert oder rechts angedockt. |
| **Verschlüsselt** | Passwortschutz mit AES-256, automatische Sperre nach einstellbarer Zeit (oder aus). |
| **Hell und dunkel** | Folgt der Systemeinstellung oder wird per Schalter gewählt. |

<p align="center">
  <img src="assets/screenshot-dunkel.png" alt="NotiQ im dunklen Design" width="100%">
</p>

## Datenschutz zuerst

NotiQ hat **keinen Server**. Die App ist eine einzige Webseite, die vollständig in deinem Browser läuft.

- **Lokal und verschlüsselt:** Alle Namen und Noten werden mit deinem Passwort verschlüsselt (AES-GCM 256 Bit, Schlüssel per PBKDF2 mit 310 000 Runden) und nur im Speicher deines Browsers abgelegt.
- **Keine fremden Verbindungen:** Schrift und Excel-Modul liegen im Repository. Beim Öffnen werden keine Dateien von Drittanbietern geladen, es gibt keine Analyse und kein Tracking.
- **Sicherung:** Die Sicherungsdatei (`.notiq`) ist ebenfalls verschlüsselt. Du kannst sie in OneDrive, Google Drive oder Dropbox ablegen, ohne Passwort ist sie unlesbar.
- **Wichtig:** Es gibt keine Passwort-Wiederherstellung. Wer das Passwort vergisst, kommt nicht mehr an die Daten, auch der Entwickler nicht.

> Ob und wie personenbezogene Schülerdaten auf privaten Geräten verarbeitet werden dürfen, regeln die Vorgaben deines Landes und deiner Schule. NotiQ unterstützt eine datensparsame Nutzung, ersetzt aber keine Genehmigung.

## Schnellstart

1. Öffne NotiQ im Browser (siehe *Installation*). Neugierig? Mit **„Demo mit Musterdaten“** auf der Startseite (oder `index.html#demo`) lässt sich alles ohne Passwort ausprobieren – gespeichert wird dabei nichts.
2. Lege beim ersten Start ein Passwort fest (mindestens 8 Zeichen).
3. Wähle links eine Klasse. Über **Aus Excel einfügen** holst du die Namensliste herein.
4. Trag die Noten direkt in die Tabelle ein. **Enter** springt eine Zeile nach unten, `2-` wird zu 2,25 und `2+` zu 1,75.
5. Über **Export** erstellst du eine Zeugnisliste als PDF oder eine Excel-Datei.

<p align="center">
  <img src="assets/screenshot-einfuegen.png" alt="Dialog „Aus Excel einfügen“ mit Spaltenzuordnung" width="49%">
  <img src="assets/screenshot-export.png" alt="Export-Dialog mit PDF-Vorlagen" width="49%">
</p>

## Rechenregeln

| | |
|---|---|
| **Schriftlich (je Halbjahr)** | Mittel aus allen KA, dem Schnitt der Vokabeltests (zählt wie eine KA) und der GFS (zählt wie eine KA). |
| **Mündlich (je Halbjahr)** | Mittel der mündlichen Noten. |
| **Halbjahresschnitt** | Schriftlich und mündlich nach der eingestellten Gewichtung. Fehlt eine Seite, zählt die andere allein. |
| **Schuljahr** | Alle schriftlichen Noten beider Halbjahre werden neu gemittelt (jede KA und GFS einzeln, der Vokabeltest-Schnitt je Halbjahr einmal), ebenso alle mündlichen Noten. Danach wird gewichtet. |
| **Ausgabe „Jahresschnitt“** | Halbjahresnote als Tendenznote (Viertelnote, bei Dezimal Zehntelnote), Zeugnisnote glatt. Bei Dezimalnoten zusätzlich die halbe Note (z. B. 2,5). |
| **Ausgabe „Halbjahre“** | Jedes Halbjahr wird auf eine glatte Note bzw. volle Notenpunkte gerundet (Kursstufe). |
| **Rundung** | Mathematisch. x,5 wird aufgerundet, bei Noten also zur schlechteren Note. |
| **Nicht ausreichend** | Schlechter als 4,0 bzw. unter 5 NP, rot markiert, auch bei allen Schnitten. |

## Installation

NotiQ braucht keinen Build-Schritt. Am einfachsten ist **GitHub Pages**:

1. Dieses Repository forken oder die Dateien in ein eigenes Repository hochladen.
2. *Settings → Pages → Branch: `main` / Ordner `/ (root)`* wählen und speichern.
3. Nach etwa einer Minute ist NotiQ unter `https://<dein-name>.github.io/<repo>/` erreichbar.
4. Auf dem Handy oder Tablet über *Teilen → Zum Home-Bildschirm* installieren. NotiQ läuft dann wie eine App und auch offline.

Ohne Server lässt sich `index.html` auch direkt im Browser öffnen. Offline-Modus und Installation funktionieren dann aber nicht.

> **Hinweis für iPhone und iPad:** Safari löscht Daten von Webseiten, die längere Zeit nicht geöffnet wurden. Installiere NotiQ deshalb auf dem Home-Bildschirm und lade regelmäßig eine Sicherung herunter.

### Dateien

```
index.html             die komplette App
about.html             Vorstellungsseite mit Screenshots
icon.svg               App-Icon
manifest.webmanifest   macht NotiQ installierbar
sw.js                  Offline-Betrieb (enthält keine Daten)
fonts/                 IBM Plex Sans (SIL Open Font License)
vendor/exceljs.min.js  Excel-Export (ExcelJS, MIT-Lizenz)
assets/                Bilder für diese Seite
```

## Fahrplan

- [x] Notenbuch mit Viertel-, Dezimalnoten und Notenpunkten
- [x] Einfügen aus Excel mit Spaltenzuordnung
- [x] PDF-Vorlagen und Excel-Export mit Formeln
- [x] Verschlüsselung, einstellbare Sperre, Hell- und Dunkelmodus
- [x] Mehrere Schuljahre mit Archiv, Klassen ins nächste Jahr übernehmen
- [x] Korrektur-Timer (Pomodoro) als Begleitfenster
- [ ] Direkter Abgleich mit OneDrive, Google Drive und Dropbox (nur die verschlüsselte Datei)
- [x] Bereich **Korrektur**: Klassenarbeiten auswerten und mit einem Klick ins Notenbuch übernehmen
- [x] Entsperren mit Face ID / Touch ID / Fingerabdruck / Windows Hello (Passkey mit PRF)
- [ ] Individuell anpassbare Exportvorlagen speichern

## Danksagung

- Schrift: [IBM Plex Sans](https://github.com/IBM/plex) (SIL Open Font License 1.1)
- Excel-Export: [ExcelJS](https://github.com/exceljs/exceljs) (MIT)

<p align="center"><sub><b>Weil Noten mehr verdienen als graue Kästchen.</b><br>© 2026 Robert Willrich · Alle Beispieldaten sind fiktiv.</sub></p>
