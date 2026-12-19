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


## Neu in Version 22 – weniger Rückfragen, klarere Auswahl

- Mit Dropbox oder Google Drive zählt für alle Speicher-Hinweise nur noch, ob die Änderungen dort angekommen sind. Erinnerungen und Rückfragen beim Sperren/Abmelden erscheinen nur, wenn wirklich etwas nicht hochgeladen werden konnte.
- Sperren ohne Änderung erzeugt keinen neuen Stand in der Cloud mehr (vermeidet unnötige Rückfragen auf anderen Geräten).
- Einstieg nach Komfort geordnet: Dropbox („am bequemsten“), Google Drive, Cloud-Datei, Sicherung – mit aufklappbarem „Was ist der Unterschied?“.
- About-Seite: Cloud-Nutzung kurz zusammengefasst.

## Neu in Version 20 – Google Drive

- Google Drive steht neben Dropbox zur Auswahl (`cloud.google.clientId` in `config.js`). Die Datei `NotiQ.notiq` liegt sichtbar in „Meine Ablage“; NotiQ sieht nur Dateien, die es selbst angelegt hat (Bereich `drive.file`).
- Google erlaubt Web-Apps ohne eigenen Server keine Dauer-Anmeldung: Nach etwa einer Stunde zeigt NotiQ „Neu anmelden“. Ein Tipp darauf (oder auf Speichern) öffnet kurz das Google-Fenster; bis dahin wird auf dem Gerät gespeichert, danach wird nachgeholt.
- Dienste ohne Schlüssel in `config.js` werden nicht mehr angezeigt.
- Einrichtung Google: console.cloud.google.com → Projekt → Google Drive API aktivieren → Google Auth Platform (Extern, Bereich `…/auth/drive.file`, Testnutzer bzw. „App veröffentlichen“) → Client „Webanwendung“ mit JavaScript-Quelle `https://robert-wlr.github.io` → Client-ID in `config.js`.

## Neu in Version 19 – Dropbox und OneDrive direkt

NotiQ kann sich jetzt direkt mit **Dropbox** oder **OneDrive** verbinden – auch auf iPad und Handy, wo das Einbinden einer Cloud-Datei vom Browser her nicht geht.

- Jede Änderung wird nach wenigen Sekunden **verschlüsselt** in einem eigenen App-Ordner gespeichert (`Apps/<App-Name>/NotiQ.notiq` bzw. OneDrive `Apps/<App-Name>`). NotiQ sieht nur diesen Ordner, nichts sonst.
- Beim Entsperren und beim Zurückkehren in die App holt NotiQ den neuesten Stand.
- Wurde auf zwei Geräten gleichzeitig geändert, fragt NotiQ, welcher Stand gelten soll. Nichts wird stillschweigend überschrieben.
- Neues Gerät: Startseite → „Mit Dropbox verbinden“ bzw. „Mit OneDrive verbinden“ → anmelden → Passwort eingeben.
- Verbinden auf einem Gerät, das schon läuft: Sicherung → „Cloud-Konto verbinden …“.
- Die bisherige „Cloud-Datei einbinden“ (am Computer) bleibt daneben bestehen.

### Einmalig einrichten (je ca. 5 Minuten)

Damit NotiQ mit den Diensten sprechen darf, braucht es pro Dienst einen App-Schlüssel. Er ist nicht geheim und kommt in `config.js`. Du brauchst nur einen der beiden, wenn du nur einen Dienst nutzen willst – nicht eingetragene Dienste erscheinen ausgegraut.

**Dropbox**
1. https://www.dropbox.com/developers/apps → „Create app“.
2. „Scoped access“ → „App folder“ → Name, z. B. `NotiQ-Robert`.
3. Reiter **Permissions**: `files.content.write` und `files.content.read` anhaken → „Submit“.
4. Reiter **Settings** → „OAuth 2“ → **Redirect URIs**: `https://robert-wlr.github.io/NotiQ/` eintragen → „Add“. „Allow public clients (Implicit Grant & PKCE)“ auf **Allow** lassen.
5. Den **App key** kopieren und in `config.js` bei `cloud.dropbox.appKey` eintragen.
6. Hinweis: Neue Dropbox-Apps sind im „Development“-Status. Für dich und bis zu 50 Personen reicht das ohne Antrag.

**OneDrive (Microsoft)**
1. https://entra.microsoft.com → „App-Registrierungen“ → „Neue Registrierung“ (geht auch mit einem privaten Microsoft-Konto über https://portal.azure.com).
2. Name `NotiQ`; Kontotypen: **„Konten in einem beliebigen Organisationsverzeichnis und persönliche Microsoft-Konten“**.
3. Umleitungs-URI: Plattform **„Single-Page-Anwendung (SPA)“**, Adresse `https://robert-wlr.github.io/NotiQ/`.
4. „API-Berechtigungen“ → Microsoft Graph → Delegiert → `Files.ReadWrite.AppFolder` und `offline_access` hinzufügen.
5. Die **Anwendungs-ID (Client-ID)** aus der Übersicht kopieren und in `config.js` bei `cloud.onedrive.clientId` eintragen.
6. Hinweise: Microsoft lässt Web-Apps nur 24 Stunden angemeldet. Danach erscheint in der Seitenleiste „Neu anmelden“ – ein Tipp, fertig; bis dahin speichert NotiQ lokal weiter. Mit einem **Schulkonto** kann es sein, dass die IT der App erst zustimmen muss; mit einem privaten Microsoft-Konto geht es sofort.

Die Redirect-Adresse muss genau der Adresse entsprechen, unter der NotiQ läuft (mit Schrägstrich am Ende). Läuft NotiQ unter einer anderen Adresse, diese eintragen.

**Datenschutz:** In der Cloud liegt nur die mit deinem Passwort verschlüsselte Datei (AES-256). Ohne Passwort kann weder der Dienst noch sonst jemand die Noten lesen. Ob die Nutzung eines privaten Cloud-Kontos für Schuldaten erlaubt ist, regelt deine Schule – im Zweifel kurz mit der Schulleitung oder dem Datenschutzbeauftragten abklären.

## Neu in Version 18 – eine Version für alle

NotiQ ist jetzt die einzige Version (NotiQ base ist darin aufgegangen). Der Code liegt in `config.js`, `css/app.css` und `js/…`. Persönliches steht nicht mehr im Code, sondern kommt über Dateien dazu. Deine Daten bleiben im gleichen Browserspeicher (`notiq.v1`), Sicherungen und Cloud-Datei funktionieren weiter.

- **Alles aus NotiQ base:** frei gewichtete Leistungsarten je Klasse (Tests, GFS, Projekte, praktische Noten, eigene), Korrektur für jede Art von Leistung mit Assistent (Arbeit → Punkte → Zusätze → Fertig), Vorlagen, eigene Notenschlüssel und -formate, Ergebnis-Leiste, einklappbare Einstellungen, Handy-Ansichten Liste / Einzeln / Spalte / Schnell.
- **Hilfen beim Korrigieren**, pro Korrektur anklickbar (Assistent „Zusätze“ oder Einstellungen der Korrektur): *Fehler pro Seite*, *Additionshilfe*, *Inhalt & Sprache*. Sprache entsteht aus Korrektheit und Ausdruck – Gewichtung wählbar (Standard 50 : 50, z. B. auch 60 : 40), die Rechnung steht darunter. Summe bzw. Gesamt lassen sich mit „→ in A… übernehmen“ in die zuletzt angetippte Punktezelle eintragen.
- **Vorlagen als Datei:** Korrektur → Vorlagen → *Exportieren* sichert alle Klassen- und Korrektur-Vorlagen in eine JSON-Datei, *Importieren …* fügt sie wieder hinzu (gleichnamige ersetzen oder als Kopie dazulegen). So lassen sich Vorlagen wiederherstellen oder an Kolleg:innen weitergeben – ohne Schülerdaten.
- **Ältere Daten einlesen:** Unter *Sicherung → Sicherung öffnen …* nimmt NotiQ verschlüsselte Sicherungen aller früheren Versionen (NotiQ, NotiQ base, Notenwerk) und unverschlüsselte JSON-Dateien alter Versionen. Die werden nach Rückfrage übernommen und mit dem aktuellen Passwort verschlüsselt. Vorhandene Vorlagen bleiben dabei erhalten.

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
| **Korrektur-Timer** | Pomodoro-Timer für Korrekturstapel: Arbeiten, Stapelgröße und Minuten pro Arbeit, abhakbare Stapel, Pausenhinweis, Restzeit, Überzeit, Hintergrundklänge (Regen, Lagerfeuer, Uhr, Vögel, Brown Noise) und Endsignal mit Klangauswahl. Läuft als kleines Fenster unten rechts, minimiert oder rechts angedockt. |
| **Verschlüsselt** | Passwortschutz mit AES-256, automatische Sperre nach einstellbarer Zeit (oder aus). |
| **Hell und dunkel** | Folgt der Systemeinstellung oder wird per Schalter gewählt. |

<p align="center">
  <img src="assets/screenshot-dunkel.png" alt="NotiQ im dunklen Design" width="100%">
</p>

## Datenschutz zuerst

NotiQ hat **keinen Server**. Die App ist eine einzige Webseite, die vollständig in deinem Browser läuft.

- **Lokal und verschlüsselt:** Alle Namen und Noten werden mit deinem Passwort verschlüsselt (AES-GCM 256 Bit, Schlüssel per PBKDF2 mit 310 000 Runden) und nur im Speicher deines Browsers abgelegt.
- **Keine fremden Verbindungen:** Schrift und Excel-Modul liegen im Repository. Beim Öffnen werden keine Dateien von Drittanbietern geladen, es gibt keine Analyse und kein Tracking.
- **Sicherung:** Die Sicherungsdatei (`.notiq`) ist ebenfalls verschlüsselt. In Chrome und Edge verbindest du sie einmal pro Gerät mit einem Platz in deinem OneDrive-, Google-Drive- oder Dropbox-Ordner; NotiQ speichert dann jede Änderung automatisch hinein und meldet einen neueren Stand von einem anderen Gerät. In Safari, Firefox und auf iPad/iPhone: „Sicherung teilen“ → „In Dateien sichern“. Eine Erinnerung (Standard: nach 60 Minuten, einstellbar oder aus) meldet sich, wenn länger nicht gesichert wurde.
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

## Bedienung

- **Tastatur:** ↑/↓ und Enter/Umschalt+Enter wechseln in Notenbuch und Korrektur die Zeile in derselben Spalte, ←/→ am Anfang bzw. Ende eines Eintrags die Spalte. Strg+L bzw. ⌘+L sperrt sofort, Strg+S bzw. ⌘+S speichert.
- **Sperre:** greift nach der eingestellten Zeit **ohne Nutzung** – Mausbewegung, Klick, Tippen, Scrollen und Berührung setzen sie zurück.
- **Erster Start:** zwei Bereiche. *Neu hier:* „Neues Notenbuch anlegen“ (Passwort festlegen) oder klein „Erst mal ansehen (Demo)“. *Schon in Benutzung:* „Cloud-Datei einbinden“ (Chrome/Edge am Laptop, speichert danach automatisch hinein; auf iPad/iPhone ausgegraut mit Erklärung) oder „Sicherung einlesen“.
- **Entsperren:** Passwort oder Face ID/Fingerabdruck. Darunter dezent „Anderes Notenbuch laden“ (ersetzt den Stand auf diesem Gerät nach Rückfrage), „Demo ansehen“ und ganz unten „Von diesem Gerät entfernen“: löscht nur das Notenbuch, die Biometrie und die Cloud-Verbindung **auf diesem Gerät** – Cloud-Datei, Sicherungen und andere Geräte bleiben. Gibt es keine aktuelle Sicherung, warnt NotiQ vorher.
- **Sperren und Abmelden:** *Sperren* (Strg/⌘+L, auch die automatische Sperre) lässt Ansicht und Timer stehen. Ab 2 Stunden Sperre wird der Timer angehalten, die gesperrte Zeit zählt nicht, NotiQ fragt nach „fortsetzen?“. *Abmelden* speichert zuerst (Cloud-Datei sofort; ohne Cloud Frage „Sicherung herunterladen?“, wenn sich seit der letzten Sicherung etwas geändert hat), beendet die Timer-Sitzung und setzt die Ansicht aufs Notenbuch zurück.
- **Speichern:** Knopf in der Sicherungs-Karte, unter „Mehr“ oder Strg/⌘+S. Mit Cloud-Datei wird sofort hineingeschrieben („In Cloud-Datei gespeichert · hh:mm“), sonst eine .notiq-Sicherung gespeichert (am iPad über das Teilen-Menü → „In Dateien sichern“).
- **Leistungen je Klasse:** Anzahl Klassenarbeiten und mündlicher Noten im Schuljahr; NotiQ verteilt gleichmäßig auf die Halbjahre und fragt bei ungerader Zahl, wohin die zusätzliche kommt. Spalten mit Noten fallen nur nach Rückfrage weg. Gewichtung schriftlich standardmäßig 75 %.
- **Einzelansicht:** Name anklicken oder „Einzelansicht“ – Noten je Halbjahr, Notenverlauf, Zielnote („Was braucht sie noch?“), Bemerkung und Schülerakte (datierte Notizen, nicht im Export). In der Korrektur: Punkte, Noten, Aufgaben als Balken, Punkte bis zur nächsten Note, Einzelblatt drucken. Solange eine Einzelansicht offen ist, ist die Liste dahinter unscharf – die Noten der anderen sind nicht lesbar (wichtig am iPad im Gespräch).
- **Einzelblatt (Druck/Export):** zusätzlich der Notenverlauf als Kurve (schwarz-weiß: ● Klassenarbeit, ○ mündlich, gestrichelt laufender Schnitt) und „Was wird noch gebraucht?“ – für jede erreichbare Endnote (Noten 1–4, Notenpunkte 15/13/10/7/5) die nötige Note in der nächsten offenen Klassenarbeit, „schon sicher“ oder „nicht mehr erreichbar“. Bleibt eine Seite.
- **Mündlich:** eigener Bereich, jede Klasse aus dem Notenbuch ist automatisch da. Einheiten als Reiter (laufende und frühere). Name antippen → Note 1–6 plus „+“ (2+ = 1,75), „,5“ oder „−“ (2− = 2,25), ohne Zusatz glatt; Notenpunkte-Klassen 0–15; Datum und Notiz optional. „✓ Eintragen“ speichert und schließt (zurück zur Liste), „Eintragen & nächste ›“ öffnet gleich die nächste Person. Breite Ansicht: je Stunde eine Spalte mit Datum, Einfügen aus Excel (Kopfzeile mit Daten). „Einheit beenden“: Vorschlag = Ø der Einträge (Viertel oder wie im Notenbuch gerundet), mit + / − anpassen, dann ins Notenbuch (mdl.-Spalte) oder in eine vorhandene Korrektur senden oder nur festlegen. Frühere Einheiten bleiben einsehbar und änderbar; nach dem Senden fragt NotiQ, ob die Änderung auch dort übernommen wird. Drucken/Excel für eine, mehrere oder alle Einheiten mit Datum der Einträge. Im Bewertungsfenster stehen unten die Einheiten als Karten (laufende offen, frühere zum Aufklappen) mit Trend; Notiz-Labels lassen sich in den Einstellungen von „Mündlich“ verwalten.
- **Einfügen aus Excel:** Schreibweisen aus Auswahllisten werden umgewandelt – 2+ = 1,75, 2– bzw. 2- = 2,25, 2–3 = 2,5, dazu Dezimalzahlen wie 1,75 oder 2,25 (Mündlich, Notenbuch und mdl. Note in der Korrektur).
- **Statistik:** Notenspiegel je Spalte, Klassenvergleich, Liste gefährdeter Schüler:innen (Schwelle in den App-Einstellungen, Standard Ø ab 4,5 bzw. unter 5 NP). In der Tabelle selbst gibt es kein rotes „!“ mehr; „gefährdet“ steht in der Einzelansicht und in der Statistik.
- **Nachschreiber:** „f“ in eine Zelle tippen = fehlt; Liste mit Nachterminen, druckbar. Fehlende Noten zählen nie als 0 – alle Schnitte rechnen nur mit vorhandenen Noten (z. B. Vokabeltests: 2 von 3 geschrieben → Schnitt aus 2). Die Nachschreiber-Übersicht trennt *Klassenarbeiten* (je Arbeit und Halbjahr eine eigene Gruppe mit Nachtermin) von *Tests*. Für Tests gilt die 2-aus-3-Regel: Wer bei Test 1 oder 2 fehlt („f“), steht auf der Liste „Pflichttermin Test 3“ (Termin je Klasse und Halbjahr eintragbar); sobald 2 der 3 Tests eine Note haben, fällt die Person heraus. Wer Test 1 und 2 geschrieben hat, muss nicht zu Test 3. Beide Listen lassen sich drucken.
- **Korrektur – Aufgaben ändern:** „+“ und „−“ im Tabellenkopf nach der letzten Aufgabe (am Handy unter der Tabelle). Steht in der entfernten Aufgabe schon etwas, fragt NotiQ nach; die Punkte bleiben gespeichert und sind beim erneuten Hinzufügen wieder da. Gezählt werden nur sichtbare Aufgaben (höchstens 8).
- **Korrektur – „f“ = fehlt:** „f“ in A1 (oder eine andere Punktezelle) graut die Zeile aus. Sie zählt nicht in Ø, Verteilung, Zähler („korrigiert x von y“ – y wird kleiner) und Timer-Stapel. Punkte eintragen oder A1 leeren hebt es auf. Beim Übernehmen ins Notenbuch landen fehlende Arbeiten in der Nachschreiber-Liste (eine vorhandene Note bleibt). Druck, Excel und CSV zeigen „fehlt“; der CSV-Import erkennt „f“/„fehlt“ in A1.
- **Korrektur → Notenbuch:** Note der Arbeit, mdl. Note und (Pflege) Note Einzel/gesamt gehen in einem Schritt in je eine eigene Spalte; spätere Änderungen werden je Note mit der richtigen Spalte abgefragt.
- **Pflege:** beim Anlegen „Weitere Kolleg:innen“ 0–4. Allein = eine Note aus deinen Punkten (Schlüssel der Gesamtarbeit); mit Kolleg:innen Note Einzel und Note gesamt.
- **Korrektur-Timer:** Beim Sperren läuft er weiter – dauert die Sperre 2 Stunden oder länger, zählt die gesperrte Zeit nicht und er ist angehalten; nach dem Entsperren fragt NotiQ, ob er weiterlaufen soll. Abmelden beendet die Timer-Sitzung.
- **iPad und iPhone:** Sicherungsdateien sind beim Einlesen nicht mehr ausgegraut (NotiQ prüft den Inhalt und meldet falsche Dateien). Drucken öffnet direkt den Druckdialog; in der Home-Bildschirm-App öffnet sich eine Druckansicht mit Hinweis „Teilen → Drucken“ bzw. „In Dateien sichern“ als PDF. Excel, CSV und Sicherungen gehen über das Teilen-Menü (In Dateien sichern, Mail, AirDrop). Cloud-Dateien lassen sich in Safari nicht dauerhaft verbinden – dort „Sicherung einlesen“ und die Datei in Dateien → OneDrive oder Downloads wählen.
- **Face ID / Fingerabdruck:** Einrichtung in Schritten mit je einem Antippen (Passwort → „Mit Face ID einrichten“ → ggf. „Einmal bestätigen“). Nötig: iPhone/iPad ab iOS 18 mit iCloud-Schlüsselbund bzw. Android mit aktuellem Chrome und Google Passwortmanager. Safari und Home-Bildschirm-App werden getrennt eingerichtet. Unter „Diagnose“ stehen Gerät, Fähigkeiten und letzter Fehler zum Kopieren.
- **Handy:** Leiste unten (Noten · Mündlich · Korrektur · Mehr; Export unter „Mehr“), Personen-Symbol für die Einzelansicht neben dem Halbjahr-Umschalter, Klasse oben wählen, Einstellungen und Werkzeuge eingeklappt, Umschalter 1. HJ / 2. HJ / Ergebnis, Namen als „Vorname N.“.
- **Neues Schuljahr:** pro Klasse weiterführen (mit Schüler:innen, Notensystem und Ausgabe neu wählbar, z. B. GG2 → Kursstufe), leer behalten (für den neuen Jahrgang), beides oder nicht übernehmen.

## NotiQ light

Der Korrekturteil als eigene kleine App ohne Passwort: Auswertungen für Deutsch, Englisch und Pflege, Timer, Drucken, Export als CSV im unten beschriebenen Format. Namen und Punkte liegen nur im Arbeitsspeicher; vor dem Schließen warnt der Browser, solange nicht exportiert wurde. Import in NotiQ unter Korrektur → „Aus NotiQ light importieren“. Eigener Ordner `notiq-light/` (eigenes Repository oder Unterordner `light/`), Anleitung in dessen README.

## Notenschlüssel

Unter Korrektur → Notenschlüssel lassen sich alle Schlüssel bearbeiten (Prozent-Untergrenzen je Note), auf Standard zurücksetzen oder als eigene Schlüssel speichern. Jede Auswertung friert beim Anlegen ihre Grenzen ein; spätere Änderungen gelten nur für neue Arbeiten. In einer Auswertung kannst du die Grenzen nur für diese Arbeit oder dauerhaft ändern. Über „notenschluessel.json …“ exportierst du die Schlüssel – liegt die Datei im Repository neben `index.html`, lesen NotiQ und NotiQ light sie beim Start.

## Austauschformat NotiQ light (CSV)

Semikolon-getrennt, UTF-8. Zeile 1 `NotiQ light;1`, danach Schlüssel/Wert-Zeilen: `Bezeichnung`, `Fach` (Deutsch/Englisch/Pflege), `Notenschlüssel` (Name), `Basis` (Standard-Typ), `Grenzen` (je Zelle `Note=Prozent`, z. B. `1,25=86`), `Gesamtpunkte`, `Schrittweite`, `Aufgaben`, `Abzug Sprache` (an/aus), `x,5` (besser/schlechter), `Datum`; bei Pflege zusätzlich `Gesamtwertung` (Name;Basis;Punkte;Schrittweite) und `Grenzen Gesamt`. Optional die Rechenhilfe-Zeilen `Ab Punkten`/`Note` für die Excel-Formeln. Nach einer Leerzeile folgt die Tabelle mit der Kopfzeile

`Nr.;Nachname;Vorname;A1;A2;A3;A4;A5;A6;A7;A8;Punkte;Note;Abzug Sprache;Note final;mdl. Note;Pkt. KuK 1;Pkt. KuK 2;Pkt. KuK 3;Pkt. KuK 4;Pkt. gesamt;Note gesamt`

Bei Pflege steht zusätzlich `Kolleg:innen` (0–4) in den Kopfzeilen; 0 heißt allein korrigiert – dann gibt es nur `Note`. Ältere Dateien mit nur KuK 1–2 werden weiterhin gelesen.

Punkte und Noten stehen als Excel-Formeln (deutsche Funktionsnamen) in der Datei; beim Import ignoriert NotiQ alle Zellen, die mit `=` beginnen, und rechnet aus den Punkten mit den Grenzen aus der Datei neu. Namen werden unscharf zugeordnet (Umlaute, Reihenfolge, Tippfehler) und vor dem Import angezeigt.

## Fahrplan

- [x] Notenbuch mit Viertel-, Dezimalnoten und Notenpunkten
- [x] Einfügen aus Excel mit Spaltenzuordnung
- [x] PDF-Vorlagen und Excel-Export mit Formeln
- [x] Verschlüsselung, einstellbare Sperre, Hell- und Dunkelmodus
- [x] Mehrere Schuljahre mit Archiv, Klassen ins nächste Jahr übernehmen
- [x] Korrektur-Timer (Pomodoro) als Begleitfenster
- [x] Cloud-Datei: einmal pro Gerät eine Datei im OneDrive-/Google-Drive-/Dropbox-Ordner verbinden, automatisches verschlüsseltes Speichern (Chrome/Edge), Erinnerung zum Sichern
- [x] Notenschlüssel anpassen und eigene anlegen, `notenschluessel.json` für NotiQ light und neue Geräte
- [ ] NotiQ light – schnelle Korrektur unterwegs ohne Speichern, Export im Austauschformat
- [x] Bereich **Korrektur**: Klassenarbeiten auswerten und mit einem Klick ins Notenbuch übernehmen
- [x] Entsperren mit Face ID / Touch ID / Fingerabdruck / Windows Hello (Passkey mit PRF)
- [x] Einzelansicht mit Notenverlauf, Zielnote und Schülerakte
- [x] Statistik, Gefährdungsliste, Nachschreiber
- [x] Handyansicht mit Leiste unten
- [x] Mündliche Noten mit Einheiten, Vorschlägen und Übernahme
- [ ] Individuell anpassbare Exportvorlagen speichern

## Danksagung

- Schrift: [IBM Plex Sans](https://github.com/IBM/plex) (SIL Open Font License 1.1)
- Excel-Export: [ExcelJS](https://github.com/exceljs/exceljs) (MIT)

<p align="center"><sub><b>Weil Noten mehr verdienen als graue Kästchen.</b><br>© 2026 Robert Willrich · Alle Beispieldaten sind fiktiv.</sub></p>
