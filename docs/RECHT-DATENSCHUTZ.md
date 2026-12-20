# Recht und Datenschutz
Stand: 21.10.2026

Zweck: Geklärte und offene Rechtsfragen, benötigte Texte, Zuständigkeit.

> **Keine Rechtsberatung.** Alle Aussagen hier sind Einschätzungen nach allgemeinem Kenntnisstand. Impressum und Datenschutzhinweis vor Veröffentlichung von einer fachkundigen Stelle prüfen lassen (zum Beispiel Anwalt für IT-Recht, Datenschutz-Generator eines seriösen Anbieters, Beratung der IHK für Selbstständige).

## Geklärt
- Entschieden: Markus ist freiberuflicher Dozent; Rechte an selbst erstellten Inhalten liegen grundsätzlich bei ihm. Dozentenvertrag geprüft (21.10.2026), Ergebnis privat abgelegt.
- Erledigt (21.10.2026): Markus hat den Bildungsträger über den Einsatz im Kurs informiert. PLZ im Impressum 93053 bestätigt.
- Entschieden: Abstandsregel zu IHK-Prüfungsaufgaben, siehe [ADR 002](adr/002-abstandsregel-pruefungsaufgaben.md).
- Entschieden: Schrift lokal einbinden statt Google Fonts (keine IP-Übertragung an Google).
- Entschieden: Im Pilot keine KI ([ADR 003](adr/003-pilot-ohne-ki.md)) und keine Spracheingabe der Seite (Aufnahme ginge in Chrome an Google-Server). Vorlesen bleibt (lokal). Diktieren über die Tastatur ist die eigene Wahl der Nutzer.
- Annahme: „IHK“ und „Industriemeister“ dürfen beschreibend verwendet werden („zur Vorbereitung auf die IHK-Prüfung“). Keine IHK- oder DIHK-Logos, kein Eindruck eines offiziellen Angebots.
- Annahme: Impressumspflicht besteht, weil die App im bezahlten Kurs eingesetzt wird. Adresse: Geschäftsadresse von Markus als Freiberufler.
- Annahme: Speichern des Lernstands im Browser (localStorage) ist für die vom Nutzer gewünschte Funktion nötig und braucht keine Einwilligung (§ 25 Abs. 2 TDDDG). Kein Cookie-Banner, weil keine Cookies, kein Tracking.

## Entwurf Impressum
```
Impressum
Angaben gemäß § 5 DDG

Dr. rer. nat. Markus Baum
Am alten Schlachthof 2
93053 Regensburg

E-Mail: [Projekt-E-Mail-Adresse]

Das Lernlabor ist ein privates Lernangebot. Es steht in keiner Verbindung zur IHK oder zum DIHK.
```
Offen: Umsatzsteuer-ID angeben, falls vorhanden.

## Entwurf Datenschutzhinweis
```
Datenschutz

Verantwortlich: Dr. rer. nat. Markus Baum, Am alten Schlachthof 2, 93053 Regensburg, [Projekt-E-Mail-Adresse]

Dein Lernstand: Das Lernlabor speichert Deinen Lernstand nur in Deinem Browser auf Deinem Gerät. Er wird nicht automatisch an mich oder andere übertragen. Du kannst ihn jederzeit exportieren oder unter „Lernstand → Daten“ löschen.

Lernfortschritt senden: Nur wenn Du im Lernstand „Lernfortschritt senden“ nutzt, schickst Du mir selbst eine Datei oder einen Text, zum Beispiel per Mail. Sie enthält den Namen oder das Kürzel, das Du einträgst, Deinen Kurs, Deine Ergebnisse je Thema, Deine Prüfungssimulationen, Deine aktiven Tage und Deine Fehlerarten. Ich nutze diese Angaben nur, um Dich im Kurs zu begleiten und den Unterricht anzupassen. Rechtsgrundlage ist Deine freiwillige Übermittlung (Art. 6 Abs. 1 lit. a DSGVO). Die Daten liegen nur auf meinem Rechner, niemand sonst sieht sie, und ich lösche sie spätestens nach Kursende. Ein Kürzel statt Deines Namens reicht.

Hosting: Die Seite liegt bei GitHub Pages (GitHub Inc., USA). Beim Aufruf verarbeitet GitHub technisch nötige Zugriffsdaten, zum Beispiel Deine IP-Adresse, um die Seite auszuliefern und vor Angriffen zu schützen. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an einer sicheren Bereitstellung). Die Übermittlung in die USA stützt sich auf [Angemessenheitsbeschluss bzw. EU-US Data Privacy Framework, vor Veröffentlichung prüfen].

Fehler melden: Wenn Du „Fehler melden“ nutzt, öffnet sich Dein eigenes E-Mail-Programm. Ich verarbeite Deine E-Mail nur, um den Fehler zu beheben, und lösche sie danach.

Keine Cookies, kein Tracking, keine KI und keine Spracherkennung durch diese Seite.

Deine Rechte: Auskunft, Berichtigung, Löschung, Einschränkung, Widerspruch und Beschwerde bei einer Datenschutz-Aufsichtsbehörde (in Bayern für Private: Bayerisches Landesamt für Datenschutzaufsicht).
```

## Entwurf Hinweise in der App
```
Alle Aufgaben sind eigene Aufgaben und keine IHK-Prüfungsaufgaben. Ich prüfe die Inhalte sorgfältig, Fehler sind trotzdem möglich. Melde sie bitte über „Fehler melden“. Das Lernlabor ersetzt keinen Lehrgang und garantiert keinen Prüfungserfolg.
```

## Offen
- Vollständiger Name für Impressum und Datenschutzhinweis. Entschieden: Markus legt eine neue E-Mail-Adresse nur für das Lernlabor an und trägt sie ein.
- Grundlage der Datenübermittlung an GitHub in die USA prüfen.
- Schriftliche Bestätigung des Bildungsträgers einholen und privat ablegen.
- Vor Verkauf an Träger: Lizenzvertrag, Haftung, Barrierefreiheitspflichten (BFSG), Gewerbe und Steuern. Nur benennen, fachlich beraten lassen.

## Vertragsfragen
Die Prüfung des Dozentenvertrags wird nicht öffentlich geführt, sondern nur privat abgelegt.
