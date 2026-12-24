window.WUE_TOPIC_DATA ||= {};
window.WUE_TOPIC_DATA["T06"] = {
  "lesson": {
    "id": "T06",
    "chapter": "06_waermedurchgang",
    "track": "core",
    "title": "Wärmedurchgang",
    "shortTitle": "Wärmedurchgang",
    "number": 6,
    "markdown": "> **Text folgt.** Der Text zu „Überblick“ ist noch in Arbeit.\n\n> **Text folgt.** Die Begriffsliste ist noch in Arbeit."
  },
  "simulations": [
    {
      "model": "widerstaende",
      "name": "Widerstände in Reihe und parallel",
      "shortName": "Widerstände",
      "original": "Resistance.txt",
      "subtitle": "drei Widerstände",
      "source": "Beleg im Projekt",
      "python": "06_waermedurchgang/widerstaende.py",
      "notebook": "06_waermedurchgang/widerstaende.ipynb",
      "readingHint": "Der orange Balken ist der Gesamtwiderstand der drei blauen.",
      "intro": "So wird gerechnet: Einzelwiderstände und Gesamtwiderstand.\n\n$$R_\\mathrm{ges} = R_1 + R_2 + R_3 \\quad \\text{(Reihe)}$$\n\n$$\\frac{1}{R_\\mathrm{ges}} = \\frac{1}{R_1} + \\frac{1}{R_2} + \\frac{1}{R_3} \\quad \\text{(parallel)}$$",
      "parameters": "| Regler | Bedeutung | Bereich | Standard |\n|---|---|---|---|\n| Fall | Fall | 5 Möglichkeiten | Werte von Hand, in Reihe |\n| $R_1$ | Widerstand 1 | 0,01 bis 2 $\\frac{\\mathrm{K}}{\\mathrm{W}}$ | 0,1 $\\frac{\\mathrm{K}}{\\mathrm{W}}$ |\n| $R_2$ | Widerstand 2 | 0,01 bis 2 $\\frac{\\mathrm{K}}{\\mathrm{W}}$ | 0,2 $\\frac{\\mathrm{K}}{\\mathrm{W}}$ |\n| $R_3$ | Widerstand 3 | 0,01 bis 2 $\\frac{\\mathrm{K}}{\\mathrm{W}}$ | 0,3 $\\frac{\\mathrm{K}}{\\mathrm{W}}$ |\n| $A$ | Fläche | 0,01 bis 10 m² | 1 m² |\n| $L$ | Dicke der Wand | 0,001 bis 0,3 m | 0,05 m |\n| $\\lambda$ | Wärmeleitfähigkeit | 0,05 bis 200 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ | 1 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ |\n| $\\alpha_1$ | Wärmeübergang Seite 1 | 1 bis 500 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ | 50 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ |\n| $\\alpha_2$ | Wärmeübergang Seite 2 | 1 bis 500 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ | 10 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ |",
      "units": "| Zeichen | Größe | Einheit | Name im Code |\n|---|---|---|---|\n| Fall | Fall | ohne Einheit | `network, source, ht_mode` |\n| $R_1$ | Widerstand 1 | $\\frac{\\mathrm{K}}{\\mathrm{W}}$ | `R1` |\n| $R_2$ | Widerstand 2 | $\\frac{\\mathrm{K}}{\\mathrm{W}}$ | `R2` |\n| $R_3$ | Widerstand 3 | $\\frac{\\mathrm{K}}{\\mathrm{W}}$ | `R3` |\n| $A$ | Fläche | m² | `A` |\n| $L$ | Dicke der Wand | m | `L` |\n| $\\lambda$ | Wärmeleitfähigkeit | $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ | `k` |\n| $\\alpha_1$ | Wärmeübergang Seite 1 | $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ | `h1` |\n| $\\alpha_2$ | Wärmeübergang Seite 2 | $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ | `h2` |",
      "mathParts": [
        {
          "id": "OHT-M01",
          "markdown": "> **Text folgt.** Die Erklärung zum Rechenweg ist noch in Arbeit."
        }
      ],
      "math": "> **Text folgt.** Die Erklärung zum Rechenweg ist noch in Arbeit.",
      "experiments": [
        {
          "id": "OHT-EX01",
          "markdown": "### Versuch 1 · Dickeres Glas oder dickere Dämmung\n\n**Stell dir vor:** Einfachfenster im Winter, daneben eine Dämmplatte.\n\n- **Simulation:** Widerstände\n- **Das änderst du:** (1) $L$ = 0,008 m; (2) $L$ = 0,05 m, $\\lambda$ = 0,05 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$; (3) $L$ = 0,1 m, $\\lambda$ = 0,05 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$\n- **Was vermutest du?** Welche Schicht senkt den Wärmestrom mehr?",
          "aufloesung": "| | Ausgangslage | Geändert 1 | Geändert 2 | Geändert 3 |\n|---|---|---|---|---|\n| $L$ in m | 0,004 | 0,008 | 0,05 | 0,1 |\n| $\\lambda$ in $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ | 1,4 | 1,4 | 0,05 | 0,05 |\n| Gesamtwiderstand in $\\frac{\\mathrm{K}}{\\mathrm{W}}$ | 0,168 | 0,171 | 1,17 | 2,17 |\n| Widerstand 1 in $\\frac{\\mathrm{K}}{\\mathrm{W}}$ | 0,125 | 0,125 | 0,125 | 0,125 |\n| Widerstand 2 in $\\frac{\\mathrm{K}}{\\mathrm{W}}$ | 0,003 | 0,006 | 1,00 | 2,00 |\n| Widerstand 3 in $\\frac{\\mathrm{K}}{\\mathrm{W}}$ | 0,040 | 0,040 | 0,040 | 0,040 |\n| Wärmestrom bei 20 K in W | 119,1 | 117,2 | 17,2 | 9,24 |\n\n> **Text folgt.** Die Erklärung zu Versuch 1 ist noch in Arbeit.",
          "ausgangslagen": [
            {
              "model": "widerstaende",
              "parameters": {
                "modus": 3.0,
                "R1": 0.1,
                "R2": 0.2,
                "R3": 0.3,
                "A": 1.0,
                "L": 0.004,
                "k": 1.4,
                "h1": 8.0,
                "h2": 25.0
              }
            }
          ]
        },
        {
          "id": "OHT-EX02",
          "markdown": "### Versuch 2 · Eine Größe verdoppeln\n\n**Stell dir vor:** Eine Trennwand, auf einer Seite Luft aus einem Gebläse, auf der anderen ruhende Luft.\n\n- **Simulation:** Widerstände\n- **Das änderst du:** (1) $\\alpha_1$ = 100 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$; (2) $\\lambda$ = 2 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$; (3) $\\alpha_2$ = 20 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$\n- **Was vermutest du?** Welche Verdopplung wirkt am stärksten?",
          "aufloesung": "| | Ausgangslage | Geändert 1 | Geändert 2 | Geändert 3 |\n|---|---|---|---|---|\n| $\\lambda$ in $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ | 1 | 1 | 2 | 1 |\n| $\\alpha_1$ in $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ | 50 | 100 | 50 | 50 |\n| $\\alpha_2$ in $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ | 10 | 10 | 10 | 20 |\n| Gesamtwiderstand in $\\frac{\\mathrm{K}}{\\mathrm{W}}$ | 0,170 | 0,160 | 0,145 | 0,120 |\n| Widerstand 1 in $\\frac{\\mathrm{K}}{\\mathrm{W}}$ | 0,020 | 0,010 | 0,020 | 0,020 |\n| Widerstand 2 in $\\frac{\\mathrm{K}}{\\mathrm{W}}$ | 0,050 | 0,050 | 0,025 | 0,050 |\n| Widerstand 3 in $\\frac{\\mathrm{K}}{\\mathrm{W}}$ | 0,100 | 0,100 | 0,100 | 0,050 |\n| Wärmestrom bei 20 K in W | 117,6 | 125,0 | 137,9 | 166,7 |\n\n> **Text folgt.** Die Erklärung zu Versuch 2 ist noch in Arbeit.",
          "ausgangslagen": [
            {
              "model": "widerstaende",
              "parameters": {
                "modus": 3.0,
                "R1": 0.1,
                "R2": 0.2,
                "R3": 0.3,
                "A": 1.0,
                "L": 0.05,
                "k": 1.0,
                "h1": 50.0,
                "h2": 10.0
              }
            }
          ]
        },
        {
          "id": "OHT-EX03",
          "markdown": "### Versuch 3 · Drei Wege nebeneinander\n\n**Stell dir vor:** Drei Wege nach draußen: Fenster, Wand und Dach.\n\n- **Simulation:** Widerstände\n- **Das änderst du:** (1) $R_2$ = 2 $\\frac{\\mathrm{K}}{\\mathrm{W}}$, $R_3$ = 2 $\\frac{\\mathrm{K}}{\\mathrm{W}}$; (2) $R_1$ = 0,4 $\\frac{\\mathrm{K}}{\\mathrm{W}}$\n- **Was vermutest du?** Was senkt den Wärmestrom stärker?",
          "aufloesung": "| | Ausgangslage | Geändert 1 | Geändert 2 |\n|---|---|---|---|\n| $R_1$ in $\\frac{\\mathrm{K}}{\\mathrm{W}}$ | 0,2 | 0,2 | 0,4 |\n| $R_2$ in $\\frac{\\mathrm{K}}{\\mathrm{W}}$ | 1 | 2 | 1 |\n| $R_3$ in $\\frac{\\mathrm{K}}{\\mathrm{W}}$ | 1 | 2 | 1 |\n| Gesamtwiderstand in $\\frac{\\mathrm{K}}{\\mathrm{W}}$ | 0,143 | 0,167 | 0,222 |\n| Widerstand 1 in $\\frac{\\mathrm{K}}{\\mathrm{W}}$ | 0,200 | 0,200 | 0,400 |\n| Widerstand 2 in $\\frac{\\mathrm{K}}{\\mathrm{W}}$ | 1,00 | 2,00 | 1,00 |\n| Widerstand 3 in $\\frac{\\mathrm{K}}{\\mathrm{W}}$ | 1,00 | 2,00 | 1,00 |\n| Wärmestrom bei 20 K in W | 140,0 | 120,0 | 90,0 |\n\n> **Text folgt.** Die Erklärung zu Versuch 3 ist noch in Arbeit.",
          "ausgangslagen": [
            {
              "model": "widerstaende",
              "parameters": {
                "modus": 2.0,
                "R1": 0.2,
                "R2": 1.0,
                "R3": 1.0,
                "A": 1.0,
                "L": 0.05,
                "k": 1.0,
                "h1": 50.0,
                "h2": 10.0
              }
            }
          ]
        }
      ]
    },
    {
      "model": "hauswand",
      "name": "Hauswand aus sieben Schichten",
      "shortName": "Hauswand",
      "original": "Example.txt",
      "subtitle": "innen 25 °C, außen Luft, Sonne und Himmel",
      "source": "Beleg im Projekt",
      "python": "06_waermedurchgang/hauswand.py",
      "notebook": "06_waermedurchgang/hauswand.ipynb",
      "readingHint": "Je steiler die rote Linie in einer Schicht fällt, desto mehr Widerstand steckt je Millimeter in ihr.",
      "intro": "So wird gerechnet: Bilanz an der Außenseite, danach Widerstand für Widerstand.\n\n$$\\dot q = \\frac{T_\\mathrm{i} - T_\\mathrm{W}}{\\frac{1}{\\alpha_\\mathrm{i}} + \\sum \\frac{L}{\\lambda}}$$\n\n$$\\dot q + \\alpha_\\mathrm{S} \\cdot G = \\alpha_\\mathrm{a} \\cdot (T_\\mathrm{W} - T_\\mathrm{a}) + \\varepsilon \\cdot \\sigma \\cdot (T_\\mathrm{W}^4 - T_\\mathrm{Himmel}^4)$$",
      "parameters": "| Regler | Bedeutung | Bereich | Standard |\n|---|---|---|---|\n| $G$ | Bestrahlungsstärke | 0 bis 1000 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ | 400 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ |\n| $L_\\mathrm{D}$ | Dicke der Dämmung | 10 bis 200 mm | 50 mm |\n| $T_\\mathrm{a}$ | Außenluft | −20 bis 30 °C | 5 °C |",
      "units": "| Zeichen | Größe | Einheit | Name im Code |\n|---|---|---|---|\n| $G$ | Bestrahlungsstärke | $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ | `G` |\n| $L_\\mathrm{D}$ | Dicke der Dämmung | mm | `w` |\n| $T_\\mathrm{a}$ | Außenluft | °C | `T_out_C` |",
      "mathParts": [
        {
          "id": "OHT-M02",
          "markdown": "> **Text folgt.** Die Erklärung zum Rechenweg ist noch in Arbeit."
        }
      ],
      "math": "> **Text folgt.** Die Erklärung zum Rechenweg ist noch in Arbeit.",
      "experiments": [
        {
          "id": "OHT-EX04",
          "markdown": "### Versuch 4 · Sieben Schichten\n\n**Stell dir vor:** Hauswand mit sieben Schichten an einem Wintertag mit etwas Sonne und Wolken.\n\n- **Simulation:** Hauswand\n- **Das änderst du:** nichts, nur ablesen\n- **Was vermutest du?** In welcher Schicht fällt die Temperatur am stärksten?",
          "aufloesung": "| | Ausgangslage |\n|---|---|\n| Wärmestromdichte durch die Wand in $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ | 6,30 |\n| Oberfläche innen in °C | 24,2 |\n| Oberfläche außen in °C | 13,9 |\n| Konvektion außen in $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ | 223,7 |\n| Strahlung außen in $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ | 62,6 |\n| von der Sonne absorbiert in $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ | 280,0 |\n\n> **Text folgt.** Die Erklärung zu Versuch 4 ist noch in Arbeit.",
          "ausgangslagen": [
            {
              "model": "hauswand",
              "parameters": {
                "G": 400.0,
                "d_mm": 50.0,
                "Ta": 5.0
              }
            }
          ]
        },
        {
          "id": "OHT-EX06",
          "markdown": "### Versuch 5 · Ohne Sonne\n\n**Stell dir vor:** Hauswand ohne Sonne.\n\n- **Simulation:** Hauswand\n- **Das änderst du:** $G$: 400 → 0 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$\n- **Was vermutest du?** Kann die Wand außen kälter werden als die Luft?",
          "aufloesung": "| | Ausgangslage | Geändert |\n|---|---|---|\n| $G$ in $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ | 400 | 0 |\n| Wärmestromdichte durch die Wand in $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ | 6,30 | 11,6 |\n| Oberfläche innen in °C | 24,2 | 23,6 |\n| Oberfläche außen in °C | 13,9 | 4,67 |\n| Konvektion außen in $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ | 223,7 | −8,33 |\n| Strahlung außen in $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ | 62,6 | 19,9 |\n| von der Sonne absorbiert in $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ | 280,0 | 0,000 |\n\n> **Text folgt.** Die Erklärung zu Versuch 5 ist noch in Arbeit.",
          "ausgangslagen": [
            {
              "model": "hauswand",
              "parameters": {
                "G": 400.0,
                "d_mm": 50.0,
                "Ta": 5.0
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
        "id": "OHT-A01",
        "titel": "Lohnt sich eine zweite Scheibe?",
        "source": "Beleg im Projekt",
        "bild": {
          "src": "06_waermedurchgang/abbildungen/aufgabe_fenster.svg",
          "alt": "Zwei Fenster im Schnitt, oben mit einer Glasscheibe von 4 Millimeter Dicke, unten mit zwei solchen Scheiben und 16 Millimeter ruhender Luft dazwischen; innen ist alpha 1 gleich 8, außen alpha 2 gleich 25 Watt pro Quadratmeter und Kelvin."
        },
        "text": "Stell dir ein altes Fenster mit nur einer Scheibe vor. Es ist Winter, und du überlegst, ob sich ein Fenster mit zwei Scheiben lohnt. Rechne mit $A$ = 1 $\\mathrm{m}^2$ Glas und ohne Rahmen.\n\n**Gegeben:**\n\n- Glasscheibe: 4 mm dick, $\\lambda$ = 1,4 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$\n- Wärmeübergang innen: $\\alpha_1$ = 8 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$\n- Wärmeübergang außen: $\\alpha_2$ = 25 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$\n- neues Fenster: zwei solche Scheiben, dazwischen 16 mm ruhende Luft mit $\\lambda$ = 0,0263 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$\n\na) Berechne für eine Scheibe die drei Widerstände, den Gesamtwiderstand und $k$. Prüfe den Gesamtwiderstand in der Simulation „Widerstände“ nach, im Fall „Wand zwischen zwei Fluiden“.\nb) Berechne $k$ für zwei Scheiben. Welcher Widerstand ist jetzt der größte?\nc) In einem Lehrbuch steht für ein Fenster mit zwei Scheiben $k$ = 2,3 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$, also deutlich mehr, als du berechnet hast. Was fehlt in deiner Rechnung? Lohnt sich die zweite Scheibe trotzdem?",
        "denkanstoss": "Zähle alle Widerstände auf dem Weg von der Raumluft zur Außenluft, auch die beiden Übergänge. Für c): Auf welchen Wegen kann Wärme von einer Scheibe zur anderen übertragen werden, außer durch Wärmeleitung in der Luft?",
        "musterantwort": "a) Übergang innen: $\\frac{1}{\\alpha_1 \\cdot A}$ = 0,125 $\\frac{\\mathrm{K}}{\\mathrm{W}}$. Glas: $\\frac{L}{\\lambda \\cdot A}$ = 0,003 $\\frac{\\mathrm{K}}{\\mathrm{W}}$. Übergang außen: $\\frac{1}{\\alpha_2 \\cdot A}$ = 0,040 $\\frac{\\mathrm{K}}{\\mathrm{W}}$. In Reihe sind das zusammen 0,168 $\\frac{\\mathrm{K}}{\\mathrm{W}}$, das zeigt auch die Simulation. Damit ist $k = \\frac{1}{R_\\mathrm{th,ges} \\cdot A}$ = 5,96 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$. Das Glas selbst trägt kaum etwas bei.\nb) Dazu kommen die zweite Scheibe mit 0,003 $\\frac{\\mathrm{K}}{\\mathrm{W}}$ und die Luftschicht mit 0,608 $\\frac{\\mathrm{K}}{\\mathrm{W}}$. Der Gesamtwiderstand ist 0,779 $\\frac{\\mathrm{K}}{\\mathrm{W}}$ und $k$ = 1,28 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$. Die Luftschicht ist mit 78 % der größte Widerstand.\nc) Gerechnet ist im Spalt nur Wärmeleitung in ruhender Luft. In Wirklichkeit wird auch durch Strahlung Wärme von Scheibe zu Scheibe übertragen, das ist ein zweiter Weg parallel zur Luft. Außerdem kann in der Luft freie Konvektion entstehen, dann überträgt die Luft selbst mehr Wärme. Beides macht den Widerstand des Spalts kleiner, deshalb ist $k$ größer als berechnet. Es lohnt sich trotzdem: Mit $k$ = 2,3 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ statt 5,96 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ sinkt der Wärmestrom bei gleichen Lufttemperaturen um etwa 60 %.",
        "checkliste": [
          "Ich habe beide Übergänge und das Glas addiert und 0,168 $\\frac{\\mathrm{K}}{\\mathrm{W}}$ erhalten, auch in der Simulation.",
          "Ich habe $k$ mit seiner Einheit berechnet: etwa 6,0 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ für eine und 1,3 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ für zwei Scheiben.",
          "Ich habe die Luftschicht als größten Widerstand genannt (78 %).",
          "Ich habe den größeren Tabellenwert mit Strahlung und Konvektion im Spalt erklärt und begründet, dass sich die zweite Scheibe trotzdem lohnt."
        ]
      },
      {
        "id": "OHT-A02",
        "titel": "Pumpe oder Ventilator?",
        "source": "Beleg im Projekt",
        "bild": {
          "src": "06_waermedurchgang/abbildungen/aufgabe_kuehler.svg",
          "alt": "Stahlwand eines Kühlers, 2 Millimeter dick; links strömt warmes Kühlwasser, angetrieben von einer Pumpe, rechts bläst ein Ventilator Luft gegen die Wand; beschriftet sind alpha 1 gleich 250, alpha 2 gleich 25 Watt pro Quadratmeter und Kelvin und die Wärmeleitfähigkeit 50 Watt pro Meter und Kelvin."
        },
        "text": "Stell dir den Kühler einer Maschine vor. Innen strömt warmes Kühlwasser, außen bläst ein Ventilator Luft gegen die Stahlwand. Der Wärmestrom reicht nicht aus. Du kannst entweder die Pumpe oder den Ventilator stärker einstellen.\n\n**Gegeben:**\n\n- Stahlwand, als ebene Wand gerechnet: 2 mm dick, $\\lambda$ = 50 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$, $A$ = 1 $\\mathrm{m}^2$\n- Wasserseite: $\\alpha_1$ = 250 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$\n- Luftseite: $\\alpha_2$ = 25 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$\n- Annahme: die stärkere Pumpe verdoppelt $\\alpha_1$, der stärkere Ventilator verdoppelt $\\alpha_2$\n- Wasser und Luft behalten ihre Temperaturen\n\na) Berechne die drei Widerstände und ordne sie nach ihrer Größe. Sag dann voraus, welche Änderung mehr bringt.\nb) Berechne für beide Änderungen, um wie viel Prozent der Wärmestrom steigt. Prüfe beides in der Simulation „Widerstände“ nach, im Fall „Wand zwischen zwei Fluiden“. Seite 1 ist dabei das Wasser.\nc) Viele Kühler haben Rippen. Auf welche Seite der Wand gehören sie, und warum?",
        "denkanstoss": "Der Wärmestrom ist $\\dot Q = \\frac{\\Delta T}{R_\\mathrm{th,ges}}$. Welcher der drei Widerstände macht den größten Teil der Summe aus? Zu c): Was vergrößern Rippen in $\\frac{1}{\\alpha \\cdot A}$?",
        "musterantwort": "a) Luftseite: $\\frac{1}{\\alpha_2 \\cdot A}$ = 0,0400 $\\frac{\\mathrm{K}}{\\mathrm{W}}$. Wasserseite: $\\frac{1}{\\alpha_1 \\cdot A}$ = 0,0040 $\\frac{\\mathrm{K}}{\\mathrm{W}}$. Stahlwand: $\\frac{L}{\\lambda \\cdot A}$ = 0,00004 $\\frac{\\mathrm{K}}{\\mathrm{W}}$. Die Luftseite macht 91 % des Gesamtwiderstands von 0,0440 $\\frac{\\mathrm{K}}{\\mathrm{W}}$ aus. Deshalb bringt der Ventilator mehr.\nb) Die Temperaturen bleiben gleich, also gilt $\\frac{\\dot Q_\\mathrm{neu}}{\\dot Q_\\mathrm{alt}} = \\frac{R_\\mathrm{alt}}{R_\\mathrm{neu}}$. Mit der stärkeren Pumpe sinkt der Gesamtwiderstand auf 0,0420 $\\frac{\\mathrm{K}}{\\mathrm{W}}$, der Wärmestrom steigt um etwa 5 %. Mit dem stärkeren Ventilator sinkt der Gesamtwiderstand auf 0,0240 $\\frac{\\mathrm{K}}{\\mathrm{W}}$, der Wärmestrom steigt um etwa 83 %. Die Simulation zeigt bei 20 K erst 454 W, dann 476 W mit der Pumpe oder 832 W mit dem Ventilator.\nc) Auf die Luftseite. Dort ist $\\alpha$ kleiner als auf der Wasserseite und der Widerstand am größten. Rippen vergrößern die Fläche $A$ und senken damit genau diesen Widerstand. Auf der Wasserseite bringen sie wenig: Selbst wenn der Widerstand dort ganz verschwindet, steigt der Wärmestrom nur um etwa 10 %.",
        "checkliste": [
          "Ich habe die Widerstände geordnet: Luftseite, Wasserseite, Stahlwand.",
          "Ich habe für die Pumpe etwa 5 % und für den Ventilator etwa 83 % mehr Wärmestrom berechnet.",
          "Ich habe in der Simulation bei 20 K die Werte 454 W, 476 W und 832 W abgelesen.",
          "Ich habe begründet, dass Rippen auf die Luftseite gehören, weil sie dort den größten Widerstand verkleinern."
        ]
      },
      {
        "id": "OHT-A03",
        "titel": "Die Thermoskanne fällt herunter",
        "source": "Beleg im Projekt",
        "bild": {
          "src": "06_waermedurchgang/abbildungen/aufgabe_thermoskanne.svg",
          "alt": "Thermoskanne im Schnitt, daneben ihr Mantel vergrößert: Tee mit 90 Grad Celsius, Stahlwand, Vakuumschicht von 4,0 bis 4,5 Zentimeter Radius, zweite Stahlwand, Raumluft mit 20 Grad Celsius; die Stahlwände sind je 0,5 Millimeter dick, der Mantel ist 0,25 Meter lang."
        },
        "text": "Stell dir eine Thermoskanne mit heißem Tee vor. Ihr Mantel besteht aus zwei dünnen Stahlwänden, dazwischen ist fast keine Luft. Rechne stationär und nur mit dem Mantel, also mit einem Rohr der Länge $L$ = 0,25 m.\n\n**Gegeben:**\n\n- Tee: 90 °C, Raumluft: 20 °C\n- Vakuumschicht: von $r_\\mathrm{i}$ = 4,0 cm bis $r_\\mathrm{a}$ = 4,5 cm, $\\lambda$ = 0,002 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ (Strahlung zwischen den Wänden ist darin enthalten)\n- Übergang innen bei $r_\\mathrm{i}$: $\\alpha_\\mathrm{i}$ = 200 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$\n- Übergang außen bei $r_\\mathrm{a}$: $\\alpha_\\mathrm{a}$ = 10 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$\n- Stahlwände: je 0,5 mm dick, $\\lambda$ = 15 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$\n\na) Welche Widerstände liegen zwischen Tee und Raumluft in Reihe? Welche Größe ist für alle gleich? Begründe, warum du die Stahlwände weglassen darfst.\nb) Berechne die übrigen drei Widerstände, den Wärmestrom und $k_\\mathrm{a}$, bezogen auf die Außenfläche. Welchen Anteil am Gesamtwiderstand hat die Vakuumschicht?\nc) Die Kanne fällt herunter, und zwischen die Stahlwände dringt Luft ein. Rechne mit ruhender Luft, $\\lambda$ = 0,0263 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$, und vernachlässige jetzt die Strahlung. Wie ändern sich der Wärmestrom und die Temperatur der Außenseite? Woran merkst du den Schaden?",
        "denkanstoss": "Der Widerstand einer Schicht im Rohr ist $\\frac{\\ln(r_\\mathrm{a}/r_\\mathrm{i})}{2 \\pi \\cdot L \\cdot \\lambda}$, und jeder Übergang hat seine eigene Fläche. Die Temperatur der Außenseite bekommst du aus dem Wärmestrom und dem letzten Widerstand vor der Raumluft.",
        "musterantwort": "a) In Reihe liegen: Übergang vom Tee an die Wand, innere Stahlwand, Vakuumschicht, äußere Stahlwand, Übergang an die Raumluft. Durch alle wird derselbe Wärmestrom übertragen. Die Stahlwände sind dünn und leiten gut. Zusammen haben sie nur etwa 0,001 $\\frac{\\mathrm{K}}{\\mathrm{W}}$, das ist neben den anderen Widerständen vernachlässigbar.\nb) Übergang innen: $\\frac{1}{\\alpha_\\mathrm{i} \\cdot 2 \\pi \\cdot r_\\mathrm{i} \\cdot L}$ = 0,08 $\\frac{\\mathrm{K}}{\\mathrm{W}}$. Vakuumschicht: $\\frac{\\ln(r_\\mathrm{a}/r_\\mathrm{i})}{2 \\pi \\cdot L \\cdot \\lambda}$ = 37,5 $\\frac{\\mathrm{K}}{\\mathrm{W}}$. Übergang außen: $\\frac{1}{\\alpha_\\mathrm{a} \\cdot 2 \\pi \\cdot r_\\mathrm{a} \\cdot L}$ = 1,41 $\\frac{\\mathrm{K}}{\\mathrm{W}}$. Zusammen sind das 39,0 $\\frac{\\mathrm{K}}{\\mathrm{W}}$, also ist $\\dot Q$ = 70 K geteilt durch 39,0 $\\frac{\\mathrm{K}}{\\mathrm{W}}$ = 1,8 W. Mit $A_\\mathrm{a} = 2 \\pi \\cdot r_\\mathrm{a} \\cdot L$ = 0,0707 $\\mathrm{m}^2$ wird $k_\\mathrm{a} = \\frac{1}{R_\\mathrm{th,ges} \\cdot A_\\mathrm{a}}$ = 0,36 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$. Die Vakuumschicht hat 96 % des Gesamtwiderstands.\nc) Mit Luft hat die Schicht nur noch 2,85 $\\frac{\\mathrm{K}}{\\mathrm{W}}$, der Gesamtwiderstand sinkt auf etwa 4,3 $\\frac{\\mathrm{K}}{\\mathrm{W}}$. Der Wärmestrom steigt von 1,8 W auf etwa 16 W, also auf das Neunfache. Die Außenseite ist um $\\dot Q$ mal 1,41 $\\frac{\\mathrm{K}}{\\mathrm{W}}$ wärmer als die Raumluft: vorher etwa 22,5 °C, jetzt etwa 43 °C. Du merkst den Schaden daran, dass die Kanne außen warm wird und der Tee viel schneller abkühlt.",
        "checkliste": [
          "Ich habe alle Widerstände vom Tee bis zur Raumluft in Reihe genannt und gesagt, dass durch alle derselbe Wärmestrom übertragen wird.",
          "Ich habe begründet, warum ich die Stahlwände weglassen darf: dünn, gut leitend, nur etwa 0,001 $\\frac{\\mathrm{K}}{\\mathrm{W}}$.",
          "Ich habe etwa 1,8 W und $k_\\mathrm{a}$ = 0,36 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ berechnet und die Vakuumschicht als größten Widerstand genannt (96 %).",
          "Ich habe für die beschädigte Kanne etwa 16 W und etwa 43 °C an der Außenseite berechnet und erklärt, woran ich den Schaden merke."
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
      "overview": "Wärmedurchgang auf einen Blick",
      "lernziele": "Lernziele",
      "grundlagen": "Grundlagen",
      "problem": "Physikalisches Problem",
      "copilot": "Was die Simulationen machen",
      "ergebnisse": "So liest du die Ergebnisse",
      "vertiefung": "Vertiefung: Kann Dämmung schaden?",
      "kernaussagen": "Kernaussagen"
    },
    "thema": {
      "nummer": 6,
      "titel": "Wärmedurchgang",
      "kurz": "Wärmedurchgang"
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
      "series_heat_flow": {
        "ziel": "OHT-H04",
        "text": "übersehen, dass in Reihe derselbe Wärmestrom durch jede Schicht übertragen wird"
      },
      "series_vs_parallel": {
        "ziel": "OHT-H06",
        "text": "Reihenschaltung und Parallelschaltung verwechselt"
      },
      "thickness_vs_resistance": {
        "ziel": "OHT-H03",
        "text": "von der Dicke einer Schicht auf ihren Widerstand geschlossen, ohne die Wärmeleitfähigkeit zu beachten"
      },
      "gradient_vs_drop": {
        "ziel": "OHT-H05",
        "text": "den steilsten Temperaturverlauf mit dem größten Temperaturabfall verwechselt"
      },
      "outer_layer": {
        "ziel": "OHT-H05",
        "text": "angenommen, die Lage einer Schicht in der ebenen Wand bestimme ihren Widerstand"
      },
      "surface_temperature": {
        "ziel": "OHT-H05",
        "text": "Wirkung eines größeren α auf die Temperatur der Wandoberfläche falsch eingeschätzt"
      },
      "small_resistance": {
        "ziel": "OHT-H05",
        "text": "einen kleinen Widerstand in Reihe für bestimmend gehalten"
      },
      "parallel_total": {
        "ziel": "OHT-H06",
        "text": "Gesamtwiderstand paralleler Wege zu groß eingeschätzt"
      },
      "reference_area": {
        "ziel": "OHT-H07",
        "text": "Bezugsfläche des Wärmedurchgangskoeffizienten am Rohr nicht beachtet"
      },
      "insulation_always": {
        "ziel": "OHT-H10",
        "text": "angenommen, mehr Dämmung senke den Wärmestrom in jedem Fall"
      },
      "optimal_thickness": {
        "ziel": "OHT-H10",
        "text": "angenommen, am dünnen Rohr gebe es eine beste Dämmdicke"
      },
      "model_limits": {
        "ziel": "OHT-H13",
        "text": "Grenzen der Simulationen übersehen"
      }
    },
    "selbstcheck": {
      "explain": "Ich kann den Gesamtwiderstand einer Schichtenwand mit Konvektion auf beiden Seiten berechnen.",
      "terms": "Ich kann k und den Wärmestrom berechnen, auch am Rohr mit der richtigen Bezugsfläche.",
      "reasoning": "Ich kann aus den Widerständen vorhersagen, wo die Temperatur am stärksten fällt.",
      "oral": "Ich kann begründen, welche Änderung den Wärmestrom am stärksten verändert."
    }
  }
};
