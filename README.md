# Das ist sächsisch. – Demonstrator

Demonstrator der Berger Studios GmbH zum Angebot für die App „klasseSachsen“. Er zeigt die Grundidee: Sachsen ist ein weißes Modell, jeder entdeckte Ort bekommt Farbe, jedes Minispiel bringt eine Spielkarte.

**Live:** https://das-ist-saechsisch.vercel.app

Beispielinhalte, nicht mit der Auftraggeberin abgestimmt. Spielbar ist ein Minispiel: „Der Förderkorb“ in Freiberg (Schätzfrage im Team: drei Tipps reihum, ohne feste Rollen).

## Was er kann

- Karte von Sachsen aus zehn Stücken, sechs Ortsseiten
- ein spielbares Minispiel mit Spielkarte als Belohnung
- Bildbeitrag „Unser Sachsenbild“: regelbasierte Collage aus Spielkarten, ohne KI; Regler für Anordnung, Größe und Farbstimmung; PNG mit 2.048 × 2.048 Pixeln und Metadaten als JSON
- Vorlesen mit Aufnahmen einer KI-erzeugten Stimme (Ordner `audio/`, laufen offline), Tempo und einfache Sprache; Sätze mit wechselnden Zahlen liest die Stimme des Geräts
- Freigabe der Bildbeiträge durch die Lehrkraft (Beispieldaten, keine Punkte)
- läuft nach dem ersten Aufruf auch ohne Netz (Service Worker)
- Bedienung mit Maus, Finger und Tastatur; Beschriftungen für Screenreader; Bewegung richtet sich nach der Geräteeinstellung
- keine Anmeldung, keine Cookies, kein Tracking, keine Inhalte von Drittservern; Eingaben verlassen das Gerät nicht

## Aufbau

| Datei | Inhalt |
|---|---|
| `index.html` | die ganze Anwendung: HTML, CSS und JavaScript ohne Bibliotheken und ohne Build-Schritt |
| `sw.js` | Service Worker für den Offline-Betrieb |
| `img/` | Karte (weiß und bemalt), Maske der Kartenstücke, Ortsmodelle, Wolken |
| `fonts/` | Schrift Bricolage Grotesque |

## Lokal starten

```
python3 -m http.server 8000
```

Dann http://localhost:8000 öffnen. Ein Webserver ist nötig, weil die Karte die Maske der Kartenstücke ausliest. Der Offline-Betrieb ist nur über https aktiv.

## Lizenz

Quellcode: European Union Public Licence 1.2 (EUPL-1.2), siehe `LICENSE`.

Fremdkomponenten und Bilder: siehe `FREMDKOMPONENTEN.md`.

## Kontakt

Berger Studios GmbH, Weinheim · https://www.berger-studios.de/impressum
