---
title: Semmelpost
publishDate: 2026-11-15 00:00:00
order: 4
url: https://semmelpost.at
repo: https://github.com/Gnadi/0815baeckerei
blog: https://blog.gnadlinger.me/blog/semmelpost/
status: preview
tagline: Frühstück vom Bäcker, direkt an die Haustür — eine kostenlose Bestellseite für Bäckereien, die frühmorgens zustellen.
summary: "Mandantenfähige Bestellplattform für Bäckereien mit Hauszustellung am frühen Morgen: Die Kundschaft füllt bis zum Vorabend einen Frühstückszettel aus. Bestellungen werden serverseitig geprüft, die Sicherheitsregeln gegen den Firebase-Emulator getestet."
highlights:
  - Eigene Subdomain pro Bäckerei; Bestellen ohne Konto
  - Bestellungen in einer Cloud-Function-Transaktion geprüft und gezählt
  - Backliste, Tour und Packzettel pro Liefertag
platform: Web-App · Mobile-first-PWA
description: Eine kostenlose Bestellseite für Bäckereien mit Hauszustellung — jede Bäckerei bekommt ihre eigene Adresse, die Kundschaft bestellt ohne Konto bis zum Vorabend und zahlt an der Tür.
tags:
  - Side Project
  - Open Source
  - Free
  - Web App
stack:
  - group: Frontend
    items:
      - React 19
      - TypeScript
      - Vite
      - React Router
  - group: Backend
    items:
      - Firebase Auth
      - Cloud Functions
  - group: Daten
    items:
      - Cloud Firestore
      - Firebase Storage
  - group: Tooling
    items:
      - i18next
      - Workbox PWA
      - Vitest
      - Vercel
screenshots:
  - src: /assets/projects/semmelpost/de/zettel.webp
    alt: Frühstückszettel einer Bäckerei für Dienstag, mit einer Notiz der Bäckerei und einer Zeitleiste vom Bestellen bis zur Lieferung
    caption: Der Frühstückszettel. Er zeigt, wo der nächste Liefertag gerade steht — Bestellen, Teig ruht, Backstube, Lieferung — und wie lange noch bestellt werden kann.
  - src: /assets/projects/semmelpost/de/sortiment.webp
    alt: Sortiment auf dem Zettel mit Preisen, Allergenen, Restmengen und eingetragenen Stückzahlen
    caption: Das Sortiment mit Allergenen und Restmenge pro Gebäck. „Wie letztes Mal“ füllt die letzte Bestellung aus diesem Browser wieder ein — ganz ohne Konto.
  - src: /assets/projects/semmelpost/de/handy.webp
    alt: Der Frühstückszettel auf dem Handy
    orientation: portrait
    caption: Bestellt wird meist am Vorabend am Handy — dafür ist der Zettel gebaut.
  - src: /assets/projects/semmelpost/de/verwaltung.webp
    alt: Übersicht in der Verwaltung mit Bestellungen und belegten Sackerln für die nächsten Liefertage sowie Kennzahlen der letzten vier Wochen
    caption: Die Übersicht der Bäckerei — wie voll die nächsten Liefertage sind, samt den Bestellungen, die noch aus Abos kommen.
  - src: /assets/projects/semmelpost/de/backliste.webp
    alt: Backliste für einen Liefertag mit der Summe jedes Gebäcks über alle Bestellungen
    caption: Bestellungen pro Liefertag als Liste, Tour und Packzettel — und als Backliste, die Zahl, die die Backstube um zwei Uhr früh wirklich braucht.
  - src: /assets/projects/semmelpost/de/auswertung.webp
    alt: Auswertung mit Umsatz, Bestellungen, Stück, Bestellwert, Haushalten und Stammkundschaft über vier Wochen
    caption: Auswertungen über Wochen und Monate, getrennt nach Abo- und Einzelbestellungen.
  - src: /assets/projects/semmelpost/de/landing.webp
    alt: Startseite der Plattform, auf der eine Bäckerei ihre künftige Adresse prüft
    caption: Die Startseite der Plattform. Eine Bäckerei wählt ihre Adresse, legt ein Konto an und trägt Sortiment, Liefertage und Liefergebiet ein.
---

Viele kleine Bäckereien würden das Frühstück gern an die Haustür bringen, und manche tun es
schon — mit Telefon, Zettelwirtschaft und WhatsApp-Gruppe. Was dabei nicht mitwächst, ist das
Bestellen: Wer will was, bis wann, an welche Adresse, und wie viele Semmeln sind das um zwei
Uhr früh?

Semmelpost ist die Bestellseite, die ich ihnen geben wollte. Jede Bäckerei bekommt ihre eigene
Adresse, etwa `kornblume.semmelpost.at`. Ihre Kundschaft füllt bis zum Bestellschluss am
Vorabend einen Frühstückszettel aus, und frühmorgens hängt das Sackerl an der Tür. Bezahlt wird
an der Tür, bar oder mit Karte, wenn die Bäckerei ein Terminal dabeihat. Für die Bäckerei ist
das kostenlos: keine Grundgebühr, keine Provision.

## Für die Kundschaft

- **Kein Konto.** Zettel ausfüllen, abgeben, fertig. Adresse und letzte Bestellung merkt sich der Browser — „wie letztes Mal“ ist ein Tipp.
- **Ein Zettel, der die Uhrzeit kennt.** Eine Zeitleiste zeigt, wo der Liefertag gerade steht — Bestellen, Teig ruht, Backstube, Lieferung — und wie lange noch bestellt werden kann.
- **Ehrliche Mengen.** Restmengen pro Gebäck und die freien Plätze des Tages, damit niemand bestellt, was die Backstube nicht schafft.
- **Abos ohne Anmeldung.** „Jeden Dienstag wieder so, bis ich kündige“ — pausieren, ändern und kündigen über den Link in der Bestätigung.
- **Deutsch und Englisch**, als App installierbar, mit Erinnerung am Vorabend.

## Für die Bäckerei

- **Sortiment** mit Preisen, Tageskontingenten und Allergenen (A–R).
- **Lieferung** — Liefertage, Bestellschluss, Lieferfenster, Gebiet nach Postleitzahl, Gebühren, Schließtage und Feiertage.
- **Bestellungen pro Liefertag** als Liste, Tour, Backliste und Packzettel, druckbar und als CSV — dazu Bestellungen, die per Telefon oder im Geschäft hereinkommen.
- **Abos, Auswertungen und ein Team** mit Rollen und Einladungen, Logo und Akzentfarbe für den Zettel und ein Flyer mit QR-Code zum Ausdrucken.

## Wie es gebaut ist

React 19 und TypeScript auf Vite, dahinter Firebase. Bäckereien sind Mandanten auf eigenen
Subdomains; welche Bäckerei gemeint ist, erkennt der Browser an der Adresse, mit `/b/<slug>`
als Ausweg für die lokale Entwicklung und Vercel-Vorschauen.

Die Regel, um die herum das Backend gebaut ist: **Der Browser entscheidet nichts, worauf es
ankommt.** Bestellungen laufen über eine Cloud Function, die Preise, Kontingente,
Bestellschluss und Liefergebiet gegen die veröffentlichte Seite der Bäckerei prüft und die
Plätze in derselben Transaktion zählt. Jeden anderen Zugriff entscheiden die
Firestore-Regeln, und die sind gegen den Emulator getestet. Die geheimen Schlüssel in den
Links zu Bestellung und Abo liegen nur als SHA-256-Hash in der Datenbank. E-Mails —
Bestätigungen, Änderungen, Erinnerungen — schreiben die Functions nach Firestore, verschickt
werden sie von der Firebase-Erweiterung „Trigger Email“.

Die Seite der Kundschaft bleibt leicht: Die Startseite ist vorgerendert, der Zettel lädt nur
Firestore Lite, und Verwaltung samt Texten kommen erst, wenn sich eine Bäckerei anmeldet.

## Wo es steht

Work in Progress. Das Produkt ist von vorn bis hinten gebaut — Registrierung, Zettel, Abos,
Verwaltung, E-Mails — und läuft vollständig gegen die Firebase-Emulatoren und in einer
eingebauten Demo-Bäckerei; von dort stammen auch diese Screenshots. Was fehlt, ist der Start
selbst: die Domain mit ihren Wildcard-Subdomains, das echte Firebase-Projekt, App Check und
die rechtlichen Grundlagen dafür, die Kundendaten anderer zu verarbeiten.
