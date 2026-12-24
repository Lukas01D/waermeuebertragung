window.WUE_TOPIC_DATA ||= {};
window.WUE_TOPIC_DATA["T05"] = {
  "lesson": {
    "id": "T05",
    "chapter": "05_waermequellen",
    "track": "core",
    "title": "Wärmequellen",
    "shortTitle": "Wärmequellen",
    "number": 5,
    "markdown": "> **Text folgt.** Der Text zu „Überblick“ ist noch in Arbeit.\n\n> **Text folgt.** Die Begriffsliste ist noch in Arbeit."
  },
  "simulations": [
    {
      "model": "quelle_fest",
      "name": "Wand mit Quelle, Oberflächen vorgegeben",
      "shortName": "Oberflächen fest",
      "original": "Only Conduction.txt",
      "subtitle": "Wand 100 mm dick",
      "source": "Beleg im Projekt",
      "python": "05_waermequellen/quelle_fest.py",
      "notebook": "05_waermequellen/quelle_fest.ipynb",
      "readingHint": "Der schwarze Punkt zeigt die höchste Temperatur in der Wand.",
      "intro": "So wird gerechnet: Gleichung für das Temperaturprofil (analytische Lösung).\n\n$$T(x) = -\\frac{\\dot q_\\mathrm{KV}}{2 \\cdot \\lambda} \\cdot x^2 + C_1 \\cdot x + C_2$$",
      "parameters": "| Regler | Bedeutung | Bereich | Standard |\n|---|---|---|---|\n| $\\dot q_\\mathrm{KV}$ | Wärmequelle je Volumen | 0 bis 200.000 $\\frac{\\mathrm{W}}{\\mathrm{m}^3}$ | 200.000 $\\frac{\\mathrm{W}}{\\mathrm{m}^3}$ |\n| $\\lambda$ | Wärmeleitfähigkeit | 2 bis 20 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ | 15 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ |\n| $T_{\\mathrm{W},1}$ | Oberfläche links | 0 bis 120 °C | 20 °C |\n| $T_{\\mathrm{W},2}$ | Oberfläche rechts | 0 bis 120 °C | 20 °C |",
      "units": "| Zeichen | Größe | Einheit | Name im Code |\n|---|---|---|---|\n| $\\dot q_\\mathrm{KV}$ | Wärmequelle je Volumen | $\\frac{\\mathrm{W}}{\\mathrm{m}^3}$ | `qdot = q''/0,002 m` |\n| $\\lambda$ | Wärmeleitfähigkeit | $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ | `k` |\n| $T_{\\mathrm{W},1}$ | Oberfläche links | °C | `Ts1` |\n| $T_{\\mathrm{W},2}$ | Oberfläche rechts | °C | `Ts2` |",
      "mathParts": [
        {
          "id": "GEN-M01",
          "markdown": "> **Text folgt.** Die Erklärung zum Rechenweg ist noch in Arbeit."
        }
      ],
      "math": "> **Text folgt.** Die Erklärung zum Rechenweg ist noch in Arbeit.",
      "experiments": [
        {
          "id": "GEN-EX01",
          "markdown": "### Versuch 1 · Schlechterer Leiter\n\n**Stell dir vor:** Block unter Strom, außen mit Wasser gekühlt.\n\n- **Simulation:** Oberflächen fest\n- **Das änderst du:** $\\lambda$: 15 → 5 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$\n- **Was vermutest du?** Ändert sich die Temperatur innen, die Abgabe oder beides?",
          "aufloesung": "| | Ausgangslage | Geändert |\n|---|---|---|\n| $\\lambda$ in $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ | 15 | 5 |\n| Höchste Temperatur in °C | 36,7 | 70,0 |\n| Ort der höchsten Temperatur in mm | 0,000 | 0,000 |\n| Abgabe nach links in $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ | 10.000 | 10.000 |\n| Abgabe nach rechts in $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ | 10.000 | 10.000 |\n\n> **Text folgt.** Die Erklärung zu Versuch 1 ist noch in Arbeit.",
          "ausgangslagen": [
            {
              "model": "quelle_fest",
              "parameters": {
                "qv": 200000.0,
                "k": 15.0,
                "T1": 20.0,
                "T2": 20.0
              }
            }
          ]
        },
        {
          "id": "GEN-EX02",
          "markdown": "### Versuch 2 · Eine Seite wärmer\n\n**Stell dir vor:** Derselbe Block, rechts schlechter gekühlt.\n\n- **Simulation:** Oberflächen fest\n- **Das änderst du:** (1) $T_{\\mathrm{W},2}$ = 60 °C; (2) $T_{\\mathrm{W},2}$ = 120 °C\n- **Was vermutest du?** Reichen 40 K Unterschied, damit die rechte Seite Wärme aufnimmt statt abgibt? Und 100 K?",
          "aufloesung": "| | Ausgangslage | Geändert 1 | Geändert 2 |\n|---|---|---|---|\n| $T_{\\mathrm{W},2}$ in °C | 20 | 60 | 120 |\n| Höchste Temperatur in °C | 36,7 | 62,7 | 120,0 |\n| Ort der höchsten Temperatur in mm | 0,000 | 30,0 | 50,0 |\n| Abgabe nach links in $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ | 10.000 | 16.000 | 25.000 |\n| Abgabe nach rechts in $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ | 10.000 | 4000 | −5000 |\n\n> **Text folgt.** Die Erklärung zu Versuch 2 ist noch in Arbeit.",
          "ausgangslagen": [
            {
              "model": "quelle_fest",
              "parameters": {
                "qv": 200000.0,
                "k": 15.0,
                "T1": 20.0,
                "T2": 20.0
              }
            }
          ]
        }
      ]
    },
    {
      "model": "quelle_konvektion",
      "name": "Wand mit Quelle, von Luft gekühlt",
      "shortName": "Von Luft gekühlt",
      "original": "Conduction and convection.txt",
      "subtitle": "Luft 15 °C auf beiden Seiten",
      "source": "Beleg im Projekt",
      "python": "05_waermequellen/quelle_konvektion.py",
      "notebook": "05_waermequellen/quelle_konvektion.ipynb",
      "readingHint": "Die gepunktete Linie ist die Luft, der schwarze Punkt die höchste Temperatur in der Mitte der Wand.",
      "intro": "So wird gerechnet: Bilanz an der Oberfläche und Gleichung für das Profil (analytische Lösung).\n\n$$T_\\mathrm{W} = T_\\infty + \\frac{\\dot q_\\mathrm{KV} \\cdot L}{2 \\cdot \\alpha}$$\n\n$$T_\\mathrm{max} - T_\\mathrm{W} = \\frac{\\dot q_\\mathrm{KV} \\cdot L^2}{8 \\cdot \\lambda}$$",
      "parameters": "| Regler | Bedeutung | Bereich | Standard |\n|---|---|---|---|\n| $\\dot q_\\mathrm{KV}$ | Wärmequelle je Volumen | 0 bis 100.000 $\\frac{\\mathrm{W}}{\\mathrm{m}^3}$ | 12.500 $\\frac{\\mathrm{W}}{\\mathrm{m}^3}$ |\n| $\\lambda$ | Wärmeleitfähigkeit | 0,2 bis 1,4 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ | 1,4 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ |\n| $\\alpha$ | Wärmeübergangskoeffizient | 10 bis 40 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ | 10 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ |",
      "units": "| Zeichen | Größe | Einheit | Name im Code |\n|---|---|---|---|\n| $\\dot q_\\mathrm{KV}$ | Wärmequelle je Volumen | $\\frac{\\mathrm{W}}{\\mathrm{m}^3}$ | `qdot = q''/0,002 m` |\n| $\\lambda$ | Wärmeleitfähigkeit | $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ | `k` |\n| $\\alpha$ | Wärmeübergangskoeffizient | $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ | `h` |",
      "mathParts": [
        {
          "id": "GEN-M02",
          "markdown": "> **Text folgt.** Die Erklärung zum Rechenweg ist noch in Arbeit."
        }
      ],
      "math": "> **Text folgt.** Die Erklärung zum Rechenweg ist noch in Arbeit.",
      "experiments": [
        {
          "id": "GEN-EX03",
          "markdown": "### Versuch 3 · Stärker gekühlt\n\n**Stell dir vor:** Reagierende Schicht, Ventilator an.\n\n- **Simulation:** Von Luft gekühlt\n- **Das änderst du:** $\\alpha$: 10 → 40 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$\n- **Was vermutest du?** Wird der Abstand zwischen Mitte und Oberfläche kleiner?",
          "aufloesung": "| | Ausgangslage | Geändert |\n|---|---|---|\n| $\\alpha$ in $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ | 10 | 40 |\n| Oberfläche in °C | 77,5 | 30,6 |\n| Höchste Temperatur in °C | 88,7 | 41,8 |\n| Mitte minus Oberfläche in K | 11,2 | 11,2 |\n| Abgabe je Seite in $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ | 625,0 | 625,0 |\n\n> **Text folgt.** Die Erklärung zu Versuch 3 ist noch in Arbeit.",
          "ausgangslagen": [
            {
              "model": "quelle_konvektion",
              "parameters": {
                "qv": 12500.0,
                "k": 1.4,
                "h": 10.0
              }
            }
          ]
        },
        {
          "id": "GEN-EX04",
          "markdown": "### Versuch 4 · Schlechterer Leiter\n\n**Stell dir vor:** Dieselbe Schicht aus schlechter leitendem Material.\n\n- **Simulation:** Von Luft gekühlt\n- **Das änderst du:** $\\lambda$: 1,4 → 0,2 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$\n- **Was vermutest du?** Was ändert sich an der Oberfläche, was in der Mitte?",
          "aufloesung": "| | Ausgangslage | Geändert |\n|---|---|---|\n| $\\lambda$ in $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ | 1,4 | 0,2 |\n| Oberfläche in °C | 77,5 | 77,5 |\n| Höchste Temperatur in °C | 88,7 | 155,6 |\n| Mitte minus Oberfläche in K | 11,2 | 78,1 |\n| Abgabe je Seite in $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ | 625,0 | 625,0 |\n\n> **Text folgt.** Die Erklärung zu Versuch 4 ist noch in Arbeit.",
          "ausgangslagen": [
            {
              "model": "quelle_konvektion",
              "parameters": {
                "qv": 12500.0,
                "k": 1.4,
                "h": 10.0
              }
            }
          ]
        },
        {
          "id": "GEN-EX05",
          "markdown": "### Versuch 5 · Doppelte Quelle\n\n**Stell dir vor:** Dieselbe Schicht, Reaktion läuft doppelt so stark.\n\n- **Simulation:** Von Luft gekühlt\n- **Das änderst du:** $\\dot q_\\mathrm{KV}$: 12500 → 25000 $\\frac{\\mathrm{W}}{\\mathrm{m}^3}$\n- **Was vermutest du?** Wie warm wird die Oberfläche?",
          "aufloesung": "| | Ausgangslage | Geändert |\n|---|---|---|\n| $\\dot q_\\mathrm{KV}$ in $\\frac{\\mathrm{W}}{\\mathrm{m}^3}$ | 12.500 | 25.000 |\n| Oberfläche in °C | 77,5 | 140,0 |\n| Höchste Temperatur in °C | 88,7 | 162,3 |\n| Mitte minus Oberfläche in K | 11,2 | 22,3 |\n| Abgabe je Seite in $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ | 625,0 | 1250 |\n\n> **Text folgt.** Die Erklärung zu Versuch 5 ist noch in Arbeit.",
          "ausgangslagen": [
            {
              "model": "quelle_konvektion",
              "parameters": {
                "qv": 12500.0,
                "k": 1.4,
                "h": 10.0
              }
            }
          ]
        }
      ]
    }
  ],
  "application": {
    "version": "0.1",
    "stand": "24.12.2026",
    "aufgaben": [
      {
        "id": "GEN-A01",
        "titel": "Der Kupferstab unter Strom",
        "source": "Beleg im Projekt",
        "bild": {
          "src": "05_waermequellen/abbildungen/aufgabe_kupferstab.svg",
          "alt": "Querschnitt durch einen flachen Kupferstab der Breite b auf einer Kühlplatte. Der elektrische Strom I geht in die Bildebene, über die Oberseite strömt Luft mit T unendlich und alpha. Die Achse x zeigt nach oben, x gleich 0 an der Unterseite und x gleich h an der Oberseite. Nicht maßstäblich."
        },
        "text": "Stell dir einen flachen Kupferstab vor, der auf einer Kühlplatte liegt. Über seine Oberseite strömt Luft. Zur Zeit $t$ = 0 schaltest du einen elektrischen Strom ein, der im ganzen Stab gleichmäßig Wärme freisetzt. Du willst die Temperatur im Stab berechnen und schreibst dafür zuerst das Problem vollständig auf. Lösen musst du es nicht.\n\n**Gegeben:**\n\n- Stab: Höhe $h$, Breite $b$, sehr lang; $x$ läuft von der Unterseite ($x$ = 0) zur Oberseite ($x$ = $h$)\n- Kupfer: $\\lambda$, $\\rho$ und $c_p$, überall gleich und zeitlich konstant\n- elektrischer Strom $I$, elektrischer Widerstand je Volumen $r_\\mathrm{el}$ in $\\frac{\\mathrm{Ω}}{\\mathrm{m}^3}$\n- Unterseite: immer auf $T_0$ gehalten\n- Oberseite: Luft mit $T_\\infty$ und $\\alpha$\n- vor dem Einschalten ist alles gleich warm: der ganze Stab hat $T_0$, und $T_\\infty$ ist gleich $T_0$\n\na) Mit welcher Annahme hängt die Temperatur nur von $x$ und $t$ ab? Gib die Quelldichte $\\dot q_\\mathrm{KV}$ (Leistung je Volumen) an und prüfe ihre Einheit.\nb) Stelle die Wärmeleitungsgleichung für die Temperatur $T(x, t)$ im Stab auf. Sag zu jedem Term, was er bedeutet.\nc) Gib alle Bedingungen an, die du zum Lösen brauchst. Wie prüfst du das Vorzeichen an der Oberseite? Welche Bedingung brauchst du nicht mehr, wenn du nur den stationären Zustand suchst?",
        "denkanstoss": "Die Wärmeleitungsgleichung ist die Energiebilanz für ein kleines Stück des Stabs: gespeicherte Wärme = Wärmeleitung + Quelle. Du findest sie in Vorlesung 02 (Wärmeleitung). Für die Zeit brauchst du eine Bedingung, für den Ort zwei. Für das Vorzeichen: Stell dir vor, die Oberseite ist wärmer als die Luft. Steigt oder fällt die Temperatur dann im Stab nach oben?",
        "musterantwort": "a) Die Breite $b$ ist viel größer als die Höhe $h$, und der Stab ist sehr lang. Dann wird die Wärme praktisch nur nach oben und unten übertragen, und die Temperatur hängt nur von $x$ und $t$ ab. Die Quelldichte ist $\\dot q_\\mathrm{KV} = I^2 \\cdot r_\\mathrm{el}$. Ihre Einheit ist $\\mathrm{A}^2 \\cdot \\frac{\\mathrm{Ω}}{\\mathrm{m}^3} = \\frac{\\mathrm{W}}{\\mathrm{m}^3}$, also Leistung je Volumen.\nb) $\\rho \\cdot c_p \\cdot \\frac{\\partial T}{\\partial t} = \\lambda \\cdot \\frac{\\partial^2 T}{\\partial x^2} + \\dot q_\\mathrm{KV}$. Links steht die Wärme, die ein kleines Stück speichert. Rechts steht zuerst, was es durch Wärmeleitung mehr bekommt als abgibt, und dann, was der Strom in ihm freisetzt. Jeder Term ist eine Leistung je Volumen.\nc) Du brauchst eine Anfangsbedingung und zwei Randbedingungen:\n\n- Anfang: $T(x, t = 0) = T_0$ im ganzen Stab\n- Unterseite, $x$ = 0: $T = T_0$, die Temperatur ist vorgegeben\n- Oberseite, $x$ = $h$: $-\\lambda \\cdot \\frac{\\partial T}{\\partial x} = \\alpha \\cdot (T - T_\\infty)$, Wärmeleitung im Stab = Übergang an die Luft\n\nProbe für das Vorzeichen: Ist die Oberseite wärmer als die Luft, gibt sie Wärme nach oben ab. Dann fällt die Temperatur im Stab nach oben, $\\frac{\\partial T}{\\partial x}$ ist negativ und die linke Seite positiv. Rechts ist $T - T_\\infty$ auch positiv, es passt also. Im stationären Zustand ist $\\frac{\\partial T}{\\partial t}$ = 0, und die Anfangsbedingung entfällt. Beide Randbedingungen brauchst du weiter.",
        "checkliste": [
          "Ich habe die Annahme genannt: Der Stab ist viel breiter als hoch und sehr lang, deshalb reicht eine Richtung.",
          "Ich habe $\\dot q_\\mathrm{KV} = I^2 \\cdot r_\\mathrm{el}$ angegeben und die Einheit $\\frac{\\mathrm{W}}{\\mathrm{m}^3}$ geprüft.",
          "Ich habe die Gleichung mit Speicherung, Wärmeleitung und Quelle aufgestellt und jeden Term erklärt.",
          "Ich habe eine Anfangsbedingung und zwei Randbedingungen angegeben: unten die Temperatur, oben den Übergang an die Luft.",
          "Ich habe das Vorzeichen oben mit einem Beispiel geprüft und gesagt, dass stationär die Anfangsbedingung entfällt."
        ]
      },
      {
        "id": "GEN-A02",
        "titel": "Wie lang muss das Heizrohr sein?",
        "source": "Beleg im Projekt",
        "bild": {
          "src": "05_waermequellen/abbildungen/aufgabe_heizrohr.svg",
          "alt": "Längsschnitt durch ein Rohr, innen 20 mm und außen 30 mm im Durchmesser, außen mit idealer Dämmung. In der Rohrwand ist die Wärmequelle mit 5.000.000 Watt pro Kubikmeter eingezeichnet. Innen strömt Wasser, 0,05 Kilogramm pro Sekunde, am Eintritt 15 Grad Celsius, am Austritt 45 Grad Celsius. Die Länge ist gesucht."
        },
        "text": "Stell dir ein Rohr aus Edelstahl vor, durch das Wasser strömt. Das Rohr wird elektrisch beheizt: In der Rohrwand wird überall gleich viel Wärme freigesetzt. Außen ist das Rohr ideal gedämmt. Rechne stationär.\n\n**Gegeben:**\n\n- Innendurchmesser: 20 mm, Außendurchmesser: 30 mm\n- Quelldichte in der Rohrwand: $\\dot q_\\mathrm{KV}$ = 5.000.000 $\\frac{\\mathrm{W}}{\\mathrm{m}^3}$\n- Massenstrom des Wassers: $\\dot m$ = 0,05 $\\frac{\\mathrm{kg}}{\\mathrm{s}}$, $c_p$ = 4200 $\\frac{\\mathrm{J}}{\\mathrm{kg}\\cdot\\mathrm{K}}$\n- Wasser am Eintritt: 15 °C, am Austritt: 45 °C\n\na) Welche Leistung wird in jedem Meter Rohr als Wärme freigesetzt? Gib die Einheit an.\nb) Wie lang muss das Rohr sein?\nc) In deiner Rechnung kommen weder $\\lambda$ des Stahls noch $\\alpha$ zwischen Rohr und Wasser vor. Warum nicht? Und wo ist die Rohrwand wärmer, innen oder außen?",
        "denkanstoss": "In welchem Teil des Querschnitts wird die Wärme freigesetzt, in der Rohrwand oder im Wasser? Und wohin kann die Wärme, wenn das Rohr außen ideal gedämmt ist?",
        "musterantwort": "a) Freigesetzt wird die Wärme nur in der Rohrwand. Ihr Querschnitt ist $\\frac{\\pi}{4} \\cdot (0{,}030^2 - 0{,}020^2)\\ \\mathrm{m}^2$ = $3{,}93 \\cdot 10^{-4}\\ \\mathrm{m}^2$. Mal $\\dot q_\\mathrm{KV}$ sind das 1963 $\\frac{\\mathrm{W}}{\\mathrm{m}}$, also rund 2 kW je Meter Rohr.\nb) Das Wasser nimmt $\\dot m \\cdot c_p \\cdot (T_\\mathrm{aus} - T_\\mathrm{ein})$ = 0,05 $\\frac{\\mathrm{kg}}{\\mathrm{s}}$ · 4200 $\\frac{\\mathrm{J}}{\\mathrm{kg}\\cdot\\mathrm{K}}$ · 30 K = 6300 W auf. Die Länge ist 6300 W geteilt durch 1963 $\\frac{\\mathrm{W}}{\\mathrm{m}}$, also 3,2 m.\nc) Für die Länge reicht die Energiebilanz. Stationär speichert die Rohrwand keine zusätzliche Wärme, und nach außen kann sie keine abgeben. Alles, was freigesetzt wird, geht deshalb in das Wasser, egal wie gut der Stahl leitet und wie groß $\\alpha$ ist. Beide bestimmen nur, wie warm die Rohrwand dabei wird: $\\alpha$ den Unterschied zwischen Wasser und Innenseite, $\\lambda$ den Unterschied in der Rohrwand. Wärmer ist sie außen: Die Wärme wird nach innen zum Wasser übertragen, also vom Warmen zum Kalten. Mit $\\lambda$ = 15 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ ist die Außenseite etwa 5 K wärmer als die Innenseite.",
        "checkliste": [
          "Ich habe den Querschnitt der Rohrwand eingesetzt, nicht den des Wassers, und etwa 1960 $\\frac{\\mathrm{W}}{\\mathrm{m}}$ erhalten.",
          "Ich habe berechnet, dass das Wasser 6300 W aufnimmt und das Rohr etwa 3,2 m lang sein muss.",
          "Ich habe mit der Bilanz begründet, warum $\\lambda$ und $\\alpha$ fehlen: Alles, was freigesetzt wird, geht stationär in das Wasser.",
          "Ich habe erklärt, dass die Rohrwand außen an der Dämmung wärmer ist als innen am Wasser."
        ]
      },
      {
        "id": "GEN-A03",
        "titel": "Eine Akkuzelle und ein ganzer Block",
        "source": "Beleg im Projekt",
        "bild": {
          "src": "05_waermequellen/abbildungen/aufgabe_akku.svg",
          "alt": "Links eine einzelne Akkuzelle, 65 mm lang mit 9 mm Radius, in der 1 Watt Wärme freigesetzt wird. Rechts ein 10 cm dicker Block aus vielen Zellen mit 62.500 Watt pro Kubikmeter. An beiden strömt auf beiden Seiten Luft mit 15 Grad Celsius vorbei, alpha ist 10 Watt pro Quadratmeter und Kelvin."
        },
        "text": "Stell dir eine runde Akkuzelle vor, wie sie in Werkzeugen steckt. Beim Entladen wird in ihr 1 W als Wärme freigesetzt. Einzeln an der Luft wird sie nur etwas warm. Jetzt stehen viele solche Zellen dicht an dicht und bilden einen 10 cm dicken Block. Rechne stationär und ohne Strahlung.\n\n**Gegeben:**\n\n- Zelle: Radius $R$ = 9 mm, 65 mm lang; Wärme wird überall gleich freigesetzt und nur über den Mantel abgegeben\n- Block: 10 cm dicke ebene Wand mit $\\dot q_\\mathrm{KV}$ = 62.500 $\\frac{\\mathrm{W}}{\\mathrm{m}^3}$, auf beiden Seiten von Luft gekühlt\n- Zelle und Block: $\\lambda$ = 1,0 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ (Annahme)\n- Luft: 15 °C, $\\alpha$ = 10 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$\n\na) Berechne die Quelldichte der einzelnen Zelle. Wie warm werden ihre Oberfläche und ihre Mitte?\nb) Vermute zuerst, wie warm der Block wird. Berechne dann die Temperatur der Oberfläche und der Mitte und prüfe beide Werte in der Simulation „Von Luft gekühlt“ (Quelle als 62500 eintippen, ohne Tausenderpunkt). Stelle danach $\\alpha$ = 40 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ ein: Was hilft die stärkere Kühlung und was nicht?\nc) Nenne mindestens zwei Annahmen der Rechnung, die für den Block fraglich sind. Ist die berechnete Temperatur dadurch zu hoch oder zu niedrig?",
        "denkanstoss": "Für die Oberfläche der Zelle reicht die Bilanz: 1 W wird über die Mantelfläche an die Luft abgegeben. Für die Mitte gilt $T_\\mathrm{max} - T_\\mathrm{W} = \\frac{\\dot q_\\mathrm{KV} \\cdot R^2}{4 \\cdot \\lambda}$. Welche Dicke zählt beim Block für den Weg aus der Mitte? Zu c): Auf welchen Wegen gibt ein heißer Körper Wärme ab?",
        "musterantwort": "a) Das Volumen der Zelle ist $\\pi \\cdot R^2$ · 0,065 m = $1{,}65 \\cdot 10^{-5}\\ \\mathrm{m}^3$. 1 W geteilt durch dieses Volumen sind etwa 60.500 $\\frac{\\mathrm{W}}{\\mathrm{m}^3}$. Die Mantelfläche ist $2 \\pi \\cdot R$ · 0,065 m = 0,00368 $\\mathrm{m}^2$. Nach dem Newton'schen Abkühlungsgesetz ist die Oberfläche $\\frac{\\dot Q}{\\alpha \\cdot A}$ = 27 K wärmer als die Luft, also 42 °C warm. Die Mitte ist nur 1,2 K wärmer, also etwa 43 °C.\nb) Auf jeder Seite muss die Wärme des halben Blocks hinaus: $\\dot q_\\mathrm{KV} \\cdot L/2$ = 3125 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$. Die Oberfläche ist deshalb 312,5 K wärmer als die Luft, also 327,5 °C warm. Bis zur Mitte kommen $\\frac{\\dot q_\\mathrm{KV} \\cdot (L/2)^2}{2 \\cdot \\lambda}$ = 78,1 K dazu, das ergibt 405,6 °C. Die Simulation zeigt dieselben Werte. Die Quelldichte ist fast dieselbe wie in der Zelle, nur auf eine Reglerstufe der Simulation gerundet. Aber im Block kommt auf jeden Quadratmeter Oberfläche etwa 11-mal so viel Volumen.\nMit $\\alpha$ = 40 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ sinkt die Oberfläche auf 93,1 °C und die Mitte auf 171,2 °C. Die stärkere Kühlung verkleinert nur den Unterschied zwischen Luft und Oberfläche. Die Mitte wird dadurch auch kälter, bleibt aber 78,1 K wärmer als die Oberfläche. Dagegen hilft zum Beispiel ein dünnerer Block, ein Material mit größerem $\\lambda$ oder eine Kühlung zwischen den Zellen.\nc) Zum Beispiel:\n\n- Die Strahlung fehlt. So heiß strahlt der Block viel Wärme ab, die berechnete Temperatur ist also zu hoch. Mit $\\varepsilon$ = 0,9 und einer Umgebung von 15 °C wären es etwa 169 °C an der Oberfläche und 247 °C in der Mitte.\n- Der Block hat Hohlräume zwischen den runden Zellen. Je Volumen wird deshalb weniger Wärme freigesetzt, höchstens etwa 55.000 $\\frac{\\mathrm{W}}{\\mathrm{m}^3}$. Dadurch ist die berechnete Temperatur zu hoch. Die Luft in den Hohlräumen leitet aber schlecht, dadurch wird die Mitte wärmer als berechnet.\n- Der Block gibt auch über die übrigen Seiten Wärme ab. Auch dadurch ist die berechnete Temperatur zu hoch.\n- Die Rechnung ist stationär. Der Block braucht aber mehrere Stunden, bis er so heiß ist. Sind die Zellen vorher entladen, ist die berechnete Temperatur zu hoch.\n\nAuch mit Strahlung wäre der Block im stationären Zustand viel heißer als eine einzelne Zelle.",
        "checkliste": [
          "Ich habe für die Zelle etwa 60.500 $\\frac{\\mathrm{W}}{\\mathrm{m}^3}$ und etwa 42 °C außen und 43 °C in der Mitte berechnet.",
          "Ich habe beim Block die halbe Dicke eingesetzt und 327,5 °C und 405,6 °C erhalten, auch in der Simulation.",
          "Ich habe erklärt, dass ein größeres $\\alpha$ nur den Unterschied zwischen Luft und Oberfläche verkleinert und die Mitte 78,1 K wärmer bleibt als die Oberfläche.",
          "Ich habe mindestens zwei Annahmen genannt, darunter die fehlende Strahlung, und gesagt, in welche Richtung sie das Ergebnis verschieben."
        ]
      }
    ]
  },
  "templates": {},
  "page": {
    "version": "0.1",
    "stand": "24.12.2026",
    "hinweis": "Entwurf · Die Lerntexte dieses Themas folgen noch. Wissenstest und Aufgaben sind Entwürfe: Sie können noch Fehler enthalten und sich ändern.",
    "titel": {
      "overview": "Wärmequellen auf einen Blick",
      "lernziele": "Lernziele",
      "grundlagen": "Grundlagen",
      "problem": "Physikalisches Problem",
      "copilot": "Was die Simulationen machen",
      "ergebnisse": "So liest du die Ergebnisse",
      "vertiefung": "Vertiefung: Quelle im Draht",
      "kernaussagen": "Kernaussagen"
    },
    "thema": {
      "nummer": 5,
      "titel": "Wärmequellen",
      "kurz": "Wärmequellen"
    },
    "texte": {
      "versuch_knopf": "Auflösung zeigen",
      "vertiefung_titel": "So rechnet der Code",
      "vertiefung_hinweis": "Für alle, die es genauer wissen wollen. Für den Wissenstest brauchst du das nicht.",
      "notizen_titel": "Notizen & Fragen",
      "notizen_hinweis": "Schreib hier auf, was du dir merken willst oder was noch unklar ist. Deine Notizen werden nur in diesem Browser gespeichert, nicht auf einem Server.",
      "notizen_knopf": "Mit KI besprechen",
      "anwenden_hinweis": "Schreib zuerst deine eigene Antwort. Danach kannst du sie mit der Musterantwort und der Checkliste vergleichen.",
      "anwenden_knopf_ki": "Rückmeldung von einer KI holen",
      "ki_hinweis": "Der Text wird nur in die Zwischenablage kopiert. Füge ihn selbst in eine KI deiner Wahl ein und trage keine persönlichen Daten ein. KI-Antworten können falsch sein: Prüfe Formeln und Zahlen mit Vorlesung und Formelsammlung.",
      "bearbeitungszeit": "Bearbeitungszeit: folgt mit dem Lerntext"
    },
    "fehlvorstellungen": {
      "steady_no_heatflow": {
        "ziel": "GEN-H03",
        "text": "„stationär“ mit „keine Wärmeübertragung“ verwechselt"
      },
      "source_never_steady": {
        "ziel": "GEN-H03",
        "text": "angenommen, ein Körper mit Wärmequelle werde immer wärmer"
      },
      "source_vs_storage": {
        "ziel": "GEN-H03",
        "text": "freigesetzte und gespeicherte Wärme verwechselt"
      },
      "wall_without_source": {
        "ziel": "GEN-H04",
        "text": "eine Wand mit Quelle wie eine Wand ohne Quelle behandelt"
      },
      "source_in_middle": {
        "ziel": "GEN-H04",
        "text": "angenommen, die Wärme werde nur in der Mitte freigesetzt"
      },
      "hottest_at_surface": {
        "ziel": "GEN-H04",
        "text": "die höchste Temperatur an der Oberfläche statt im Inneren erwartet"
      },
      "thickness_squared": {
        "ziel": "GEN-H04",
        "text": "übersehen, dass die Dicke im Quadrat auf den Temperaturunterschied in der Wand wirkt"
      },
      "half_thickness": {
        "ziel": "GEN-H04",
        "text": "die ganze statt der halben Wanddicke eingesetzt"
      },
      "adiabatic_boundary": {
        "ziel": "GEN-H05",
        "text": "übersehen, dass am ideal gedämmten Rand der Temperaturgradient null ist, nicht die Änderung der Temperatur"
      },
      "surface_vs_air": {
        "ziel": "GEN-H07",
        "text": "die Oberfläche für so warm gehalten wie die Luft davor"
      },
      "equal_split": {
        "ziel": "GEN-H06",
        "text": "angenommen, die Wand gebe nach beiden Seiten immer gleich viel Wärme ab"
      },
      "warmer_side": {
        "ziel": "GEN-H06",
        "text": "angenommen, die wärmere Oberfläche gebe mehr Wärme ab"
      },
      "conductivity_vs_surface": {
        "ziel": "GEN-H07",
        "text": "angenommen, die Wärmeleitfähigkeit ändere die Temperatur der Oberfläche"
      },
      "model_limits": {
        "ziel": "GEN-H13",
        "text": "Grenzen der Simulationen übersehen"
      }
    },
    "selbstcheck": {
      "explain": "Ich kann die Energiebilanz eines Körpers mit Wärmequelle aufstellen.",
      "terms": "Ich kann erklären, warum das Temperaturprofil gekrümmt ist und wo die höchste Temperatur liegt.",
      "reasoning": "Ich kann Randbedingungen für eine Aufgabe auswählen und angeben.",
      "oral": "Ich kann die Oberflächentemperatur und die höchste Temperatur berechnen."
    }
  }
};
