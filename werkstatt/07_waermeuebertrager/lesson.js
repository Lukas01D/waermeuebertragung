window.WUE_TOPIC_DATA ||= {};
window.WUE_TOPIC_DATA["T07"] = {
  "lesson": {
    "id": "T07",
    "chapter": "07_waermeuebertrager",
    "track": "core",
    "title": "Wärmeübertrager",
    "shortTitle": "Wärmeübertrager",
    "number": 7,
    "markdown": "> **Text folgt.** Der Text zu „Überblick“ ist noch in Arbeit.\n\n> **Text folgt.** Die Begriffsliste ist noch in Arbeit."
  },
  "simulations": [
    {
      "model": "gleichstrom",
      "name": "Doppelrohr im Gleichstrom",
      "shortName": "Gleichstrom",
      "original": "Parallel-flow.txt",
      "subtitle": "Öl außen, Wasser innen",
      "source": "Beleg im Projekt",
      "python": "07_waermeuebertrager/gleichstrom.py",
      "notebook": "07_waermeuebertrager/gleichstrom.ipynb",
      "readingHint": "Beide Ströme treten links ein und laufen nach rechts.",
      "intro": "So wird gerechnet: 200 Abschnitte nacheinander, vom gemeinsamen Eintritt aus.\n\n$$\\mathrm{d}\\dot Q = k \\cdot (T_\\mathrm{h} - T_\\mathrm{k}) \\cdot \\mathrm{d}A$$",
      "parameters": "| Regler | Bedeutung | Bereich | Standard |\n|---|---|---|---|\n| $L$ | Länge des Rohrs | 0,5 bis 3 m | 1,2 m |\n| $d_\\mathrm{i}$ | Innendurchmesser | 10 bis 50 mm | 20 mm |\n| $k$ | Wärmedurchgangskoeffizient | 50 bis 1500 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ | 350 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ |\n| $T_\\mathrm{heiß,ein}$ | Eintritt Öl | 40 bis 160 °C | 95 °C |\n| $T_\\mathrm{kalt,ein}$ | Eintritt Wasser | 0 bis 80 °C | 20 °C |\n| $\\dot m_\\mathrm{heiß}$ | Massenstrom Öl | 0,01 bis 0,3 $\\frac{\\mathrm{kg}}{\\mathrm{s}}$ | 0,06 $\\frac{\\mathrm{kg}}{\\mathrm{s}}$ |\n| $\\dot m_\\mathrm{kalt}$ | Massenstrom Wasser | 0,01 bis 0,3 $\\frac{\\mathrm{kg}}{\\mathrm{s}}$ | 0,1 $\\frac{\\mathrm{kg}}{\\mathrm{s}}$ |",
      "units": "| Zeichen | Größe | Einheit | Name im Code |\n|---|---|---|---|\n| $L$ | Länge des Rohrs | m | `L` |\n| $d_\\mathrm{i}$ | Innendurchmesser | mm | `Di` |\n| $k$ | Wärmedurchgangskoeffizient | $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ | `U` |\n| $T_\\mathrm{heiß,ein}$ | Eintritt Öl | °C | `Th_in` |\n| $T_\\mathrm{kalt,ein}$ | Eintritt Wasser | °C | `Tc_in` |\n| $\\dot m_\\mathrm{heiß}$ | Massenstrom Öl | $\\frac{\\mathrm{kg}}{\\mathrm{s}}$ | `m_dot_h` |\n| $\\dot m_\\mathrm{kalt}$ | Massenstrom Wasser | $\\frac{\\mathrm{kg}}{\\mathrm{s}}$ | `m_dot_c` |",
      "mathParts": [
        {
          "id": "HEX-M01",
          "markdown": "> **Text folgt.** Die Erklärung zum Rechenweg ist noch in Arbeit."
        }
      ],
      "math": "> **Text folgt.** Die Erklärung zum Rechenweg ist noch in Arbeit.",
      "experiments": [
        {
          "id": "HEX-EX01",
          "markdown": "### Versuch 1 · Weniger Kühlwasser\n\n**Stell dir vor:** Ölkühler, Kühlwasser fast zugedreht.\n\n- **Simulation:** Gleichstrom\n- **Das änderst du:** (1) $\\dot m_\\mathrm{kalt}$ = 0,03 $\\frac{\\mathrm{kg}}{\\mathrm{s}}$; (2) $\\dot m_\\mathrm{kalt}$ = 0,2 $\\frac{\\mathrm{kg}}{\\mathrm{s}}$\n- **Was vermutest du?** Kommt das Wasser wärmer oder kälter heraus, und wie ändert sich der Wärmestrom?",
          "aufloesung": "| | Ausgangslage | Geändert 1 | Geändert 2 |\n|---|---|---|---|\n| $\\dot m_\\mathrm{kalt}$ in $\\frac{\\mathrm{kg}}{\\mathrm{s}}$ | 0,1 | 0,03 | 0,2 |\n| Wärmestrom in W | 1736 | 1620 | 1762 |\n| Öl am Austritt in °C | 81,4 | 82,3 | 81,2 |\n| Wasser am Austritt in °C | 24,2 | 32,9 | 22,1 |\n\n> **Text folgt.** Die Erklärung zu Versuch 1 ist noch in Arbeit.",
          "ausgangslagen": [
            {
              "model": "gleichstrom",
              "parameters": {
                "L": 1.2,
                "Di_mm": 20.0,
                "U": 350.0,
                "Th": 95.0,
                "Tc": 20.0,
                "mh": 0.06,
                "mc": 0.1
              }
            }
          ]
        },
        {
          "id": "HEX-EX02",
          "markdown": "### Versuch 2 · Mehr Fläche\n\n**Stell dir vor:** Öl soll kälter werden, Rohr wird länger.\n\n- **Simulation:** Gleichstrom\n- **Das änderst du:** (1) $L$ = 2,4 m; (2) $L$ = 3 m, $d_\\mathrm{i}$ = 50 mm, $k$ = 1500 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$\n- **Was vermutest du?** Bringt doppelte Länge doppelten Wärmestrom? Wie weit lässt sich das Öl abkühlen?",
          "aufloesung": "| | Ausgangslage | Geändert 1 | Geändert 2 |\n|---|---|---|---|\n| $L$ in m | 1,2 | 2,4 | 3 |\n| $d_\\mathrm{i}$ in mm | 20 | 20 | 50 |\n| $k$ in $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ | 350 | 350 | 1500 |\n| Wärmestrom in W | 1736 | 3063 | 7338 |\n| Öl am Austritt in °C | 81,4 | 71,0 | 37,6 |\n| Wasser am Austritt in °C | 24,2 | 27,3 | 37,6 |\n\n> **Text folgt.** Die Erklärung zu Versuch 2 ist noch in Arbeit.",
          "ausgangslagen": [
            {
              "model": "gleichstrom",
              "parameters": {
                "L": 1.2,
                "Di_mm": 20.0,
                "U": 350.0,
                "Th": 95.0,
                "Tc": 20.0,
                "mh": 0.06,
                "mc": 0.1
              }
            }
          ]
        }
      ]
    },
    {
      "model": "gegenstrom",
      "name": "Doppelrohr im Gegenstrom",
      "shortName": "Gegenstrom",
      "original": "Counter-flow.txt",
      "subtitle": "feste Werte",
      "source": "Beleg im Projekt",
      "python": "07_waermeuebertrager/gegenstrom.py",
      "notebook": "07_waermeuebertrager/gegenstrom.ipynb",
      "readingHint": "Das Wasser tritt links ein, das Öl rechts.",
      "intro": "So wird gerechnet: 200 Abschnitte, so angepasst, dass beide Eintritte stimmen. Der Code ist gegenüber dem Original angepasst.\n\n$$\\mathrm{d}\\dot Q = k \\cdot (T_\\mathrm{h} - T_\\mathrm{k}) \\cdot \\mathrm{d}A$$",
      "parameters": "Diese Simulation hat keine Regler, sie zeigt einen festen Fall.",
      "units": "Rohr: $L$ = 1,0 m, $d_\\mathrm{i}$ = 25 mm, $k$ = 900 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$",
      "mathParts": [
        {
          "id": "HEX-M02",
          "markdown": "> **Text folgt.** Die Erklärung zum Rechenweg ist noch in Arbeit."
        }
      ],
      "math": "> **Text folgt.** Die Erklärung zum Rechenweg ist noch in Arbeit.",
      "experiments": [
        {
          "id": "HEX-EX91",
          "markdown": "### Zum Vergleich\n\n> **Hinweis.** Zu dieser Simulation gibt es keinen eigenen Versuch, sie dient dem Vergleich mit Versuch 6."
        }
      ]
    },
    {
      "model": "eps_ntu",
      "name": "Effektivität und NTU",
      "shortName": "ε-NTU",
      "original": "Cross-flow (Effectiveness–NTU method).txt",
      "subtitle": "drei Stromführungen",
      "source": "Beleg im Projekt",
      "python": "07_waermeuebertrager/eps_ntu.py",
      "notebook": "07_waermeuebertrager/eps_ntu.ipynb",
      "readingHint": "Wasser tritt immer links ein, das Öl nur im Gleichstrom ebenfalls links.",
      "intro": "So wird gerechnet: Gleichung für die Effektivität, daraus Wärmestrom und Austrittstemperaturen. Der Code ist gegenüber dem Original angepasst.\n\n$$\\varepsilon = \\frac{\\dot Q}{\\dot Q_\\mathrm{max}}$$\n\n$$\\dot Q_\\mathrm{max} = \\dot C_\\mathrm{min} \\cdot (T_\\mathrm{heiß,ein} - T_\\mathrm{kalt,ein})$$\n\n$$\\mathrm{NTU} = \\frac{k \\cdot A}{\\dot C_\\mathrm{min}}$$",
      "parameters": "| Regler | Bedeutung | Bereich | Standard |\n|---|---|---|---|\n| Stromführung | Stromführung | 3 Möglichkeiten | Gleichstrom |\n| $L$ | Länge des Rohrs | 0,5 bis 3 m | 1,2 m |\n| $d_\\mathrm{i}$ | Innendurchmesser | 10 bis 50 mm | 20 mm |\n| $k$ | Wärmedurchgangskoeffizient | 50 bis 1500 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ | 350 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ |\n| $T_\\mathrm{heiß,ein}$ | Eintritt Öl | 40 bis 160 °C | 95 °C |\n| $T_\\mathrm{kalt,ein}$ | Eintritt Wasser | 0 bis 80 °C | 20 °C |\n| $\\dot m_\\mathrm{heiß}$ | Massenstrom Öl | 0,01 bis 0,3 $\\frac{\\mathrm{kg}}{\\mathrm{s}}$ | 0,06 $\\frac{\\mathrm{kg}}{\\mathrm{s}}$ |\n| $\\dot m_\\mathrm{kalt}$ | Massenstrom Wasser | 0,01 bis 0,3 $\\frac{\\mathrm{kg}}{\\mathrm{s}}$ | 0,1 $\\frac{\\mathrm{kg}}{\\mathrm{s}}$ |",
      "units": "| Zeichen | Größe | Einheit | Name im Code |\n|---|---|---|---|\n| Stromführung | Stromführung | ohne Einheit | `arrangement` |\n| $L$ | Länge des Rohrs | m | `L` |\n| $d_\\mathrm{i}$ | Innendurchmesser | mm | `Di` |\n| $k$ | Wärmedurchgangskoeffizient | $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ | `U` |\n| $T_\\mathrm{heiß,ein}$ | Eintritt Öl | °C | `Th_in` |\n| $T_\\mathrm{kalt,ein}$ | Eintritt Wasser | °C | `Tc_in` |\n| $\\dot m_\\mathrm{heiß}$ | Massenstrom Öl | $\\frac{\\mathrm{kg}}{\\mathrm{s}}$ | `m_dot_h` |\n| $\\dot m_\\mathrm{kalt}$ | Massenstrom Wasser | $\\frac{\\mathrm{kg}}{\\mathrm{s}}$ | `m_dot_c` |",
      "mathParts": [
        {
          "id": "HEX-M03",
          "markdown": "> **Text folgt.** Die Erklärung zum Rechenweg ist noch in Arbeit."
        }
      ],
      "math": "> **Text folgt.** Die Erklärung zum Rechenweg ist noch in Arbeit.",
      "experiments": [
        {
          "id": "HEX-EX03",
          "markdown": "### Versuch 3 · Anschlüsse getauscht\n\n**Stell dir vor:** Doppelrohr, Ölanschlüsse getauscht.\n\n- **Simulation:** ε-NTU\n- **Das änderst du:** (1) Gegenstrom; (2) $L$ = 3 m, $d_\\mathrm{i}$ = 50 mm, $\\dot m_\\mathrm{kalt}$ = 0,03 $\\frac{\\mathrm{kg}}{\\mathrm{s}}$; (3) Gegenstrom, $L$ = 3 m, $d_\\mathrm{i}$ = 50 mm, $\\dot m_\\mathrm{kalt}$ = 0,03 $\\frac{\\mathrm{kg}}{\\mathrm{s}}$\n- **Was vermutest du?** An welchem der beiden Wärmeübertrager lohnt sich der Umbau?",
          "aufloesung": "| | Ausgangslage | Geändert 1 | Geändert 2 | Geändert 3 |\n|---|---|---|---|---|\n| Stromführung | Gleichstrom | Gegenstrom | Gleichstrom | Gegenstrom |\n| $L$ in m | 1,2 | 1,2 | 3 | 3 |\n| $d_\\mathrm{i}$ in mm | 20 | 20 | 50 | 50 |\n| $\\dot m_\\mathrm{kalt}$ in $\\frac{\\mathrm{kg}}{\\mathrm{s}}$ | 0,1 | 0,1 | 0,03 | 0,03 |\n| Wärmestrom in W | 1735 | 1742 | 4397 | 5371 |\n| Effektivität ε | 0,181 | 0,182 | 0,468 | 0,571 |\n| NTU | 0,206 | 0,206 | 1,32 | 1,32 |\n| Verhältnis C* | 0,306 | 0,306 | 0,980 | 0,980 |\n| Öl am Austritt in °C | 81,4 | 81,4 | 60,6 | 53,0 |\n| Wasser am Austritt in °C | 24,2 | 24,2 | 55,1 | 62,9 |\n\n> **Text folgt.** Die Erklärung zu Versuch 3 ist noch in Arbeit.",
          "ausgangslagen": [
            {
              "model": "eps_ntu",
              "parameters": {
                "art": 1.0,
                "L": 1.2,
                "Di_mm": 20.0,
                "U": 350.0,
                "Th": 95.0,
                "Tc": 20.0,
                "mh": 0.06,
                "mc": 0.1
              }
            }
          ]
        },
        {
          "id": "HEX-EX04",
          "markdown": "### Versuch 4 · Weniger Öl\n\n**Stell dir vor:** Ölpumpe läuft langsamer.\n\n- **Simulation:** ε-NTU\n- **Das änderst du:** $\\dot m_\\mathrm{heiß}$: 0,06 → 0,02 $\\frac{\\mathrm{kg}}{\\mathrm{s}}$\n- **Was vermutest du?** Effektivität und Wärmestrom: beide hoch, beide runter oder verschieden?",
          "aufloesung": "| | Ausgangslage | Geändert |\n|---|---|---|\n| $\\dot m_\\mathrm{heiß}$ in $\\frac{\\mathrm{kg}}{\\mathrm{s}}$ | 0,06 | 0,02 |\n| Wärmestrom in W | 1735 | 1435 |\n| Effektivität ε | 0,181 | 0,449 |\n| NTU | 0,206 | 0,619 |\n| Verhältnis C* | 0,306 | 0,102 |\n| Öl am Austritt in °C | 81,4 | 61,3 |\n| Wasser am Austritt in °C | 24,2 | 23,4 |\n\n> **Text folgt.** Die Erklärung zu Versuch 4 ist noch in Arbeit.",
          "ausgangslagen": [
            {
              "model": "eps_ntu",
              "parameters": {
                "art": 1.0,
                "L": 1.2,
                "Di_mm": 20.0,
                "U": 350.0,
                "Th": 95.0,
                "Tc": 20.0,
                "mh": 0.06,
                "mc": 0.1
              }
            }
          ]
        },
        {
          "id": "HEX-EX05",
          "markdown": "### Versuch 5 · Sehr viel Wasser\n\n**Stell dir vor:** Kühlung mit sehr viel Flusswasser.\n\n- **Simulation:** ε-NTU\n- **Das änderst du:** (1) Gegenstrom; (2) $\\dot m_\\mathrm{kalt}$ = 0,3 $\\frac{\\mathrm{kg}}{\\mathrm{s}}$; (3) Gegenstrom, $\\dot m_\\mathrm{kalt}$ = 0,3 $\\frac{\\mathrm{kg}}{\\mathrm{s}}$\n- **Was vermutest du?** Wird der Vorteil des Gegenstroms größer oder kleiner?",
          "aufloesung": "| | Ausgangslage | Geändert 1 | Geändert 2 | Geändert 3 |\n|---|---|---|---|---|\n| Stromführung | Gleichstrom | Gegenstrom | Gleichstrom | Gegenstrom |\n| $\\dot m_\\mathrm{kalt}$ in $\\frac{\\mathrm{kg}}{\\mathrm{s}}$ | 0,03 | 0,03 | 0,3 | 0,3 |\n| Wärmestrom in W | 4397 | 5371 | 6602 | 6796 |\n| Effektivität ε | 0,468 | 0,571 | 0,688 | 0,709 |\n| NTU | 1,32 | 1,32 | 1,29 | 1,29 |\n| Verhältnis C* | 0,980 | 0,980 | 0,102 | 0,102 |\n| Öl am Austritt in °C | 60,6 | 53,0 | 43,4 | 41,8 |\n| Wasser am Austritt in °C | 55,1 | 62,9 | 25,3 | 25,4 |\n\n> **Text folgt.** Die Erklärung zu Versuch 5 ist noch in Arbeit.",
          "ausgangslagen": [
            {
              "model": "eps_ntu",
              "parameters": {
                "art": 1.0,
                "L": 3.0,
                "Di_mm": 50.0,
                "U": 350.0,
                "Th": 95.0,
                "Tc": 20.0,
                "mh": 0.06,
                "mc": 0.03
              }
            }
          ]
        },
        {
          "id": "HEX-EX06",
          "markdown": "### Versuch 6 · Gegenstrom im Verlauf\n\n**Stell dir vor:** Öl tritt am anderen Ende ein.\n\n- **Simulation:** ε-NTU\n- **Das änderst du:** nichts, nur ablesen\n- **Was vermutest du?** Welcher Strom verlässt den Apparat wärmer?",
          "aufloesung": "| | Ausgangslage |\n|---|---|\n| Wärmestrom in W | 5371 |\n| Effektivität ε | 0,571 |\n| NTU | 1,32 |\n| Verhältnis C* | 0,980 |\n| Öl am Austritt in °C | 53,0 |\n| Wasser am Austritt in °C | 62,9 |\n\n> **Text folgt.** Die Erklärung zu Versuch 6 ist noch in Arbeit.",
          "ausgangslagen": [
            {
              "model": "eps_ntu",
              "parameters": {
                "art": 2.0,
                "L": 3.0,
                "Di_mm": 50.0,
                "U": 350.0,
                "Th": 95.0,
                "Tc": 20.0,
                "mh": 0.06,
                "mc": 0.03
              }
            }
          ]
        }
      ]
    },
    {
      "model": "kreuzstrom",
      "name": "Kreuzstrom mit Korrekturfaktor",
      "shortName": "Kreuzstrom",
      "original": "Cross-flow (Correction factor method).txt",
      "subtitle": "Öl vermischt, Wasser unvermischt",
      "source": "Beleg im Projekt",
      "python": "07_waermeuebertrager/kreuzstrom.py",
      "notebook": "07_waermeuebertrager/kreuzstrom.ipynb",
      "readingHint": "Der schwarze Punkt ist dein Betriebspunkt auf der blauen Kurve für dein R.",
      "intro": "So wird gerechnet: Austrittstemperaturen mit der Gleichung für Kreuzstrom, daraus φ. Der Code ist gegenüber dem Original angepasst.\n\n$$\\dot Q = k \\cdot A \\cdot \\phi \\cdot \\Delta T_{\\ln,\\mathrm{Gegenstrom}}$$\n\n$$P = \\frac{T_\\mathrm{kalt,aus} - T_\\mathrm{kalt,ein}}{T_\\mathrm{heiß,ein} - T_\\mathrm{kalt,ein}}$$\n\n$$R = \\frac{\\dot C_\\mathrm{kalt}}{\\dot C_\\mathrm{heiß}}$$",
      "parameters": "| Regler | Bedeutung | Bereich | Standard |\n|---|---|---|---|\n| $k \\cdot A$ | Wärmedurchgang mal Fläche | 50 bis 1500 $\\frac{\\mathrm{W}}{\\mathrm{K}}$ | 350 $\\frac{\\mathrm{W}}{\\mathrm{K}}$ |\n| $T_\\mathrm{heiß,ein}$ | Eintritt Öl | 81 bis 160 °C | 95 °C |\n| $T_\\mathrm{kalt,ein}$ | Eintritt Wasser | 0 bis 80 °C | 20 °C |\n| $\\dot m_\\mathrm{heiß}$ | Massenstrom Öl | 0,01 bis 0,3 $\\frac{\\mathrm{kg}}{\\mathrm{s}}$ | 0,06 $\\frac{\\mathrm{kg}}{\\mathrm{s}}$ |\n| $\\dot m_\\mathrm{kalt}$ | Massenstrom Wasser | 0,01 bis 0,3 $\\frac{\\mathrm{kg}}{\\mathrm{s}}$ | 0,1 $\\frac{\\mathrm{kg}}{\\mathrm{s}}$ |",
      "units": "| Zeichen | Größe | Einheit | Name im Code |\n|---|---|---|---|\n| $k \\cdot A$ | Wärmedurchgang mal Fläche | $\\frac{\\mathrm{W}}{\\mathrm{K}}$ | `UA` |\n| $T_\\mathrm{heiß,ein}$ | Eintritt Öl | °C | `Th_in` |\n| $T_\\mathrm{kalt,ein}$ | Eintritt Wasser | °C | `Tc_in` |\n| $\\dot m_\\mathrm{heiß}$ | Massenstrom Öl | $\\frac{\\mathrm{kg}}{\\mathrm{s}}$ | `m_dot_h` |\n| $\\dot m_\\mathrm{kalt}$ | Massenstrom Wasser | $\\frac{\\mathrm{kg}}{\\mathrm{s}}$ | `m_dot_c` |",
      "mathParts": [
        {
          "id": "HEX-M04",
          "markdown": "> **Text folgt.** Die Erklärung zum Rechenweg ist noch in Arbeit."
        }
      ],
      "math": "> **Text folgt.** Die Erklärung zum Rechenweg ist noch in Arbeit.",
      "experiments": [
        {
          "id": "HEX-EX07",
          "markdown": "### Versuch 7 · Kreuzstrom, Fläche wächst\n\n**Stell dir vor:** Ein Ölkühler im Kreuzstrom bekommt immer mehr Fläche.\n\n- **Simulation:** Kreuzstrom\n- **Das änderst du:** (1) $k \\cdot A$ = 350 $\\frac{\\mathrm{W}}{\\mathrm{K}}$; (2) $k \\cdot A$ = 1500 $\\frac{\\mathrm{W}}{\\mathrm{K}}$\n- **Was vermutest du?** Wie weit liegt der Kreuzstrom hinter dem Gegenstrom?",
          "aufloesung": "| | Ausgangslage | Geändert 1 | Geändert 2 |\n|---|---|---|---|\n| $k \\cdot A$ in $\\frac{\\mathrm{W}}{\\mathrm{K}}$ | 100 | 350 | 1500 |\n| Wärmestrom in W | 4806 | 8087 | 9190 |\n| Korrekturfaktor φ | 0,975 | 0,819 | 0,348 |\n| P | 0,153 | 0,258 | 0,293 |\n| R | 3,27 | 3,27 | 3,27 |\n| ΔT_ln im Gegenstrom in K | 49,3 | 28,2 | 17,6 |\n| Öl am Austritt in °C | 57,4 | 31,7 | 23,1 |\n| Wasser am Austritt in °C | 31,5 | 39,4 | 42,0 |\n\n> **Text folgt.** Die Erklärung zu Versuch 7 ist noch in Arbeit.",
          "ausgangslagen": [
            {
              "model": "kreuzstrom",
              "parameters": {
                "UA": 100.0,
                "Th": 95.0,
                "Tc": 20.0,
                "mh": 0.06,
                "mc": 0.1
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
        "id": "HEX-A01",
        "titel": "Milch kühlen mit Brunnenwasser",
        "source": "Beleg im Projekt",
        "bild": {
          "src": "07_waermeuebertrager/abbildungen/aufgabe_milch.svg",
          "alt": "Links Milchkanne und Brunnen mit den gegebenen Werten: Milch 0,5 Kilogramm pro Sekunde, von 36 auf 12 Grad Celsius; Wasser 1,0 Kilogramm pro Sekunde, Eintritt 9 Grad Celsius, Austritt mit Fragezeichen. Rechts ein leeres Diagramm, Temperatur über der Fläche, mit Marken bei 36, 12 und 9 Grad Celsius an der Temperaturachse."
        },
        "text": "Stell dir einen Bauernhof vor: Die frisch gemolkene Milch wird sofort mit Brunnenwasser gekühlt. Beide strömen im Gegenstrom durch einen Wärmeübertrager.\n\n**Gegeben:**\n\n- Milch: Massenstrom 0,5 $\\frac{\\mathrm{kg}}{\\mathrm{s}}$, $c_p$ = 3,94 $\\frac{\\mathrm{kJ}}{\\mathrm{kg}\\cdot\\mathrm{K}}$, Abkühlung von 36 °C auf 12 °C\n- Wasser: Massenstrom 1,0 $\\frac{\\mathrm{kg}}{\\mathrm{s}}$, $c_p$ = 4,18 $\\frac{\\mathrm{kJ}}{\\mathrm{kg}\\cdot\\mathrm{K}}$, Eintritt mit 9 °C\n- stationärer Betrieb, keine Wärmeabgabe nach außen, $k$ überall gleich\n\na) Berechne den Wärmestrom und die Austrittstemperatur des Wassers.\nb) Welche Temperaturen von Milch und Wasser stehen sich an den beiden Enden gegenüber? Berechne damit $\\Delta T_{\\ln}$ und $k \\cdot A$.\nc) Könnte die Milch mit denselben Massenströmen auch im Gleichstrom auf 12 °C abkühlen, wenn die Fläche beliebig groß wäre? Begründe es mit einer Temperatur.",
        "denkanstoss": "Für die Bilanz zählen Eintritt und Austritt desselben Stroms, für $\\Delta T_{\\ln}$ die Temperaturen von Milch und Wasser am selben Ende. Zeichne dir dafür beide Temperaturen entlang der Fläche auf. Zu c): Welcher gemeinsamen Temperatur nähern sich beide Ströme, wenn sie sehr lange nebeneinander in dieselbe Richtung strömen?",
        "musterantwort": "a) Die Milch gibt $\\dot Q = \\dot m \\cdot c_p \\cdot (T_\\mathrm{ein} - T_\\mathrm{aus}) = 0{,}5 \\cdot 3{,}94 \\cdot 24\\ \\mathrm{kW}$ = 47,3 kW ab. Das Wasser nimmt denselben Wärmestrom auf. Mit $\\dot m \\cdot c_p$ = 4,18 $\\frac{\\mathrm{kW}}{\\mathrm{K}}$ erwärmt es sich um 11,3 K und tritt mit 20,3 °C aus.\nb) Im Gegenstrom tritt das Wasser dort aus, wo die Milch eintritt: $\\Delta T_1$ = 36 °C − 20,3 °C = 15,7 K. Am anderen Ende tritt die Milch aus und das Wasser ein: $\\Delta T_2$ = 12 °C − 9 °C = 3 K. Daraus folgt $\\Delta T_{\\ln} = \\frac{15{,}7\\ \\mathrm{K} - 3\\ \\mathrm{K}}{\\ln(15{,}7/3)}$ = 7,67 K und $k \\cdot A = \\frac{\\dot Q}{\\Delta T_{\\ln}}$ = 6,2 $\\frac{\\mathrm{kW}}{\\mathrm{K}}$.\nc) Nein. Im Gleichstrom nähern sich beide Ströme einer gemeinsamen Temperatur $T$. Bis dahin hat die Milch so viel Wärme abgegeben, wie das Wasser aufgenommen hat. Für die Milch ist $\\dot m \\cdot c_p$ = 1,97 $\\frac{\\mathrm{kW}}{\\mathrm{K}}$, für das Wasser 4,18 $\\frac{\\mathrm{kW}}{\\mathrm{K}}$: $1{,}97 \\cdot (36\\ \\text{°C} - T) = 4{,}18 \\cdot (T - 9\\ \\text{°C})$, also $T$ = 17,6 °C. Kälter wird die Milch im Gleichstrom auch mit sehr großer Fläche nicht. Im Gegenstrom trifft sie zuletzt auf das 9 °C kalte Wasser und kann deshalb 12 °C erreichen.\nDu kannst auch so begründen: Das Wasser müsste mit 20,3 °C wärmer austreten als die Milch mit 12 °C. Das ist nur im Gegenstrom möglich.",
        "checkliste": [
          "Ich habe mit der Bilanz der Milch etwa 47,3 kW berechnet und daraus für das Wasser etwa 20,3 °C am Austritt.",
          "Ich habe die Enden richtig gepaart: Milch am Eintritt mit Wasser am Austritt (15,7 K), Milch am Austritt mit Wasser am Eintritt (3 K).",
          "Ich habe $\\Delta T_{\\ln}$ mit etwa 7,7 K und $k \\cdot A$ mit etwa 6,2 $\\frac{\\mathrm{kW}}{\\mathrm{K}}$ berechnet und die Einheit von $k \\cdot A$ angegeben.",
          "Ich habe mit einer Temperatur begründet, warum es im Gleichstrom nicht geht: Die Milch wird dort nie kälter als 17,6 °C, oder: Das Wasser müsste wärmer austreten als die Milch."
        ]
      },
      {
        "id": "HEX-A02",
        "titel": "Lüftung mit Wärmerückgewinnung",
        "source": "Beleg im Projekt",
        "bild": {
          "src": "07_waermeuebertrager/abbildungen/aufgabe_lueftung.svg",
          "alt": "Haus im Schnitt mit einem Wärmeübertrager als Kasten. Verbrauchte Luft geht mit 20 Grad Celsius aus der Wohnung hinein und weiter nach draußen, frische Luft geht mit 0 Grad Celsius von draußen hinein und weiter in die Wohnung, dort steht ein Fragezeichen. Beide Luftströme: je 0,05 Kilogramm pro Sekunde."
        },
        "text": "Stell dir eine Wohnung mit Lüftungsanlage im Winter vor. In einem Wärmeübertrager wärmt die verbrauchte Luft die frische Außenluft vor, ohne sich mit ihr zu mischen.\n\n**Gegeben:**\n\n- verbrauchte Luft: Eintritt mit 20 °C; frische Luft: Eintritt mit 0 °C\n- beide Luftströme: Massenstrom je 0,05 $\\frac{\\mathrm{kg}}{\\mathrm{s}}$, $c_p$ = 1006 $\\frac{\\mathrm{J}}{\\mathrm{kg}\\cdot\\mathrm{K}}$\n- $k$ = 20 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$, $A$ = 10 $\\mathrm{m}^2$\n- trockene Luft (nichts kondensiert), stationärer Betrieb, keine Wärmeabgabe nach außen, $k$ überall gleich\n- für $C^*$ = 1 gilt im Gegenstrom $\\varepsilon = \\frac{\\mathrm{NTU}}{1 + \\mathrm{NTU}}$, im Gleichstrom $\\varepsilon = \\frac{1 - \\exp(-2 \\cdot \\mathrm{NTU})}{2}$\n\na) Zeige, dass $C^*$ = 1 ist, und berechne NTU.\nb) Mit welcher Temperatur verlässt die frische Luft den Wärmeübertrager: im Gegenstrom und im Gleichstrom?\nc) Die Fläche wird verdoppelt. Vermute zuerst, bei welcher Stromführung das mehr bringt. Rechne dann nach und erkläre den Unterschied.",
        "denkanstoss": "Die Effektivität sagt dir, welchen Anteil der größtmöglichen Erwärmung die frische Luft erreicht. Wie warm könnte sie höchstens werden? Überlege für c), welcher Temperatur sich beide Luftströme im Gleichstrom nähern.",
        "musterantwort": "a) Massenstrom und $c_p$ sind für beide Luftströme gleich, also auch die Wärmekapazitätsströme: $\\dot C = \\dot m \\cdot c_p$ = 50,3 $\\frac{\\mathrm{W}}{\\mathrm{K}}$. Damit ist $C^* = \\frac{\\dot C_\\mathrm{min}}{\\dot C_\\mathrm{max}}$ = 1. Mit $k \\cdot A$ = 200 $\\frac{\\mathrm{W}}{\\mathrm{K}}$ folgt $\\mathrm{NTU} = \\frac{k \\cdot A}{\\dot C_\\mathrm{min}} \\approx$ 4,0.\nb) Die frische Luft könnte sich höchstens um 20 K erwärmen, von 0 °C auf 20 °C. Im Gegenstrom ist $\\varepsilon = \\frac{4}{5}$ = 0,80, sie tritt also mit 0,80 · 20 K über 0 °C aus, das sind 16 °C. Im Gleichstrom ist $\\varepsilon = \\frac{1 - \\exp(-8)}{2} \\approx$ 0,50, das ergibt 10 °C.\nc) Mit doppelter Fläche ist NTU etwa 8. Im Gegenstrom steigt $\\varepsilon$ auf 0,89, die frische Luft erreicht 17,8 °C. Im Gleichstrom bleibt es bei 10 °C. Dort nähern sich beide Luftströme derselben Temperatur, bei gleichen Wärmekapazitätsströmen genau der Mitte zwischen 0 °C und 20 °C. Danach fehlt die Temperaturdifferenz, und mehr Fläche überträgt keine Wärme mehr. Im Gegenstrom trifft die schon erwärmte frische Luft am Ende auf die 20 °C warme verbrauchte Luft. Deshalb bleibt an jeder Stelle eine Temperaturdifferenz.",
        "checkliste": [
          "Ich habe $C^*$ = 1 mit den gleichen Massenströmen und dem gleichen $c_p$ begründet und NTU mit etwa 4 berechnet.",
          "Ich habe aus der Effektivität die Temperatur der frischen Luft berechnet: etwa 16 °C im Gegenstrom, etwa 10 °C im Gleichstrom.",
          "Ich habe geprüft, dass beide Ergebnisse zwischen den Eintrittstemperaturen 0 °C und 20 °C liegen.",
          "Ich habe nachgerechnet, dass die doppelte Fläche im Gegenstrom etwa 17,8 °C bringt und im Gleichstrom fast nichts ändert.",
          "Ich habe erklärt, dass sich beide Luftströme im Gleichstrom einer gemeinsamen Temperatur von 10 °C nähern und die Temperaturdifferenz dort verschwindet."
        ]
      },
      {
        "id": "HEX-A03",
        "titel": "Wie lang muss das Rohr sein?",
        "source": "Beleg im Projekt",
        "bild": {
          "src": "07_waermeuebertrager/abbildungen/aufgabe_oelkuehler.svg",
          "alt": "Doppelrohr im Längsschnitt, innen Wasser, außen Öl, beide strömen nach rechts. Öl: Eintritt 95 Grad Celsius, Austritt 75 Grad Celsius. Wasser: Eintritt 20 Grad Celsius, Austritt mit Fragezeichen. Innendurchmesser des Innenrohrs 20 Millimeter, Länge mit Fragezeichen."
        },
        "text": "Stell dir einen Ölkühler aus zwei ineinanderliegenden Rohren vor: Innen strömt Wasser, außen Öl, beide in dieselbe Richtung. Das Öl soll mit 75 °C austreten.\n\n**Gegeben:**\n\n- Innenrohr: $d_\\mathrm{i}$ = 20 mm; $k$ = 350 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$, bezogen auf die Innenfläche dieses Rohrs\n- Öl: Massenstrom 0,06 $\\frac{\\mathrm{kg}}{\\mathrm{s}}$, $c_p$ = 2131 $\\frac{\\mathrm{J}}{\\mathrm{kg}\\cdot\\mathrm{K}}$, Eintritt mit 95 °C\n- Wasser: Massenstrom 0,10 $\\frac{\\mathrm{kg}}{\\mathrm{s}}$, $c_p$ = 4178 $\\frac{\\mathrm{J}}{\\mathrm{kg}\\cdot\\mathrm{K}}$, Eintritt mit 20 °C\n- stationärer Betrieb, keine Wärmeabgabe nach außen, $k$ überall gleich\n\na) Berechne den Wärmestrom und die Austrittstemperatur des Wassers.\nb) Berechne $\\Delta T_{\\ln}$, die nötige Fläche und die Länge des Rohrs. Prüfe dein Ergebnis in der Simulation „Gleichstrom“: Stelle bei den Standardwerten deine Länge ein, gerundet auf 0,1 m.\nc) Jemand rechnet statt mit $\\Delta T_{\\ln}$ mit der Temperaturdifferenz am Eintritt. Sag vorher, ob das Rohr damit zu kurz oder zu lang wird, und begründe es. Berechne dann diese Länge und prüfe sie auch in der Simulation.",
        "denkanstoss": "Die Wärme wird durch die Wand des Innenrohrs übertragen: Welche Fläche ist das, und wie hängt sie von der Länge ab? Im Gleichstrom liegen beide Eintritte am selben Ende.",
        "musterantwort": "a) Das Öl gibt $\\dot Q = \\dot m \\cdot c_p \\cdot (T_\\mathrm{ein} - T_\\mathrm{aus}) = 0{,}06 \\cdot 2131 \\cdot 20\\ \\mathrm{W}$ = 2557 W ab. Das Wasser nimmt denselben Wärmestrom auf. Mit $\\dot m \\cdot c_p$ = 417,8 $\\frac{\\mathrm{W}}{\\mathrm{K}}$ erwärmt es sich um 6,1 K und tritt mit 26,1 °C aus.\nb) Am Eintritt ist $\\Delta T_1$ = 95 °C − 20 °C = 75 K, am Austritt $\\Delta T_2$ = 75 °C − 26,1 °C = 48,9 K. Daraus folgt $\\Delta T_{\\ln} = \\frac{75\\ \\mathrm{K} - 48{,}9\\ \\mathrm{K}}{\\ln(75/48{,}9)}$ = 61,0 K und $A = \\frac{\\dot Q}{k \\cdot \\Delta T_{\\ln}}$ = 0,120 $\\mathrm{m}^2$. Übertragen wird durch die Mantelfläche $A = \\pi \\cdot d_\\mathrm{i} \\cdot L$, also ist $L$ = 1,91 m. Die Simulation zeigt mit $L$ = 1,9 m für das Öl 75,0 °C und für das Wasser 26,1 °C am Austritt.\nc) Das Rohr wird zu kurz. Im Gleichstrom ist die Temperaturdifferenz am Eintritt am größten, weiter hinten ist sie überall kleiner. Wer mit 75 K rechnet, tut so, als würde jedes Stück Rohr so viel Wärme übertragen wie das erste. Heraus kommen nur $A = \\frac{\\dot Q}{k \\cdot 75\\ \\mathrm{K}}$ = 0,097 $\\mathrm{m}^2$ und $L$ = 1,55 m. Mit $L$ = 1,6 m tritt das Öl in der Simulation noch mit 77,6 °C aus, also zu warm.",
        "checkliste": [
          "Ich habe den Wärmestrom mit etwa 2557 W und die Austrittstemperatur des Wassers mit etwa 26,1 °C berechnet.",
          "Ich habe $\\Delta T_{\\ln}$ mit etwa 61 K aus den Differenzen an beiden Enden berechnet (75 K und 48,9 K).",
          "Ich habe die Mantelfläche $\\pi \\cdot d_\\mathrm{i} \\cdot L$ verwendet, nicht den Querschnitt, und etwa 1,9 m erhalten.",
          "Ich habe mein Ergebnis in der Simulation „Gleichstrom“ geprüft: Das Öl tritt mit etwa 75 °C aus.",
          "Ich habe begründet, dass das Rohr mit der Temperaturdifferenz am Eintritt zu kurz wird, weil sie entlang des Rohrs kleiner wird, und es mit 1,6 m in der Simulation geprüft (Öl etwa 77,6 °C)."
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
      "overview": "Wärmeübertrager auf einen Blick",
      "lernziele": "Lernziele",
      "grundlagen": "Grundlagen",
      "problem": "Physikalisches Problem",
      "copilot": "Was die Simulationen machen",
      "ergebnisse": "So liest du die Ergebnisse",
      "vertiefung": "Vertiefung: Kreuzstrom und Fouling",
      "kernaussagen": "Kernaussagen"
    },
    "thema": {
      "nummer": 7,
      "titel": "Wärmeübertrager",
      "kurz": "Wärmeübertrager"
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
      "flow_arrangement": {
        "ziel": "HEX-H03",
        "text": "Temperaturprofile von Gleichstrom und Gegenstrom verwechselt"
      },
      "curves_cross": {
        "ziel": "HEX-H03",
        "text": "angenommen, die Temperaturkurven der beiden Ströme könnten sich kreuzen"
      },
      "phase_change_profile": {
        "ziel": "HEX-H03",
        "text": "Temperaturprofil mit Kondensation oder Verdampfung für eines ohne gehalten"
      },
      "outlet_temperature_as_heat": {
        "ziel": "HEX-H04",
        "text": "Wärmestrom allein an der Austrittstemperatur abgelesen"
      },
      "balance_incomplete": {
        "ziel": "HEX-H04",
        "text": "in der Energiebilanz Massenstrom und Temperaturänderung nicht zusammen betrachtet"
      },
      "wrong_delta_t": {
        "ziel": "HEX-H05",
        "text": "Temperaturänderung eines Stroms mit der Temperaturdifferenz zwischen beiden Strömen verwechselt"
      },
      "ends_mispaired": {
        "ziel": "HEX-H05",
        "text": "Temperaturen an den Enden des Gegenstroms falsch zugeordnet"
      },
      "arithmetic_mean": {
        "ziel": "HEX-H05",
        "text": "einfachen Mittelwert statt der mittleren logarithmischen Temperaturdifferenz verwendet"
      },
      "area_relation": {
        "ziel": "HEX-H05",
        "text": "Zusammenhang zwischen Fläche, k und Temperaturdifferenz falsch eingeschätzt"
      },
      "inlet_difference": {
        "ziel": "HEX-H06",
        "text": "nur die Temperaturdifferenz am Eintritt betrachtet"
      },
      "given_quantities": {
        "ziel": "HEX-H07",
        "text": "falsch eingeschätzt, welche Angaben ein Rechenweg braucht"
      },
      "effectiveness_as_heat": {
        "ziel": "HEX-H07",
        "text": "von der Effektivität allein auf den Wärmestrom geschlossen oder ihre Bedeutung übersehen"
      },
      "model_limits": {
        "ziel": "HEX-H13",
        "text": "Grenzen der Simulationen übersehen"
      }
    },
    "selbstcheck": {
      "explain": "Ich kann Temperaturprofile für Gleichstrom und Gegenstrom skizzieren und erklären.",
      "terms": "Ich kann mit der Bilanz beider Ströme den Wärmestrom und fehlende Austrittstemperaturen berechnen.",
      "reasoning": "Ich kann mit der mittleren logarithmischen Temperaturdifferenz die nötige Fläche berechnen und begründen, warum ein einfacher Mittelwert nicht reicht.",
      "oral": "Ich kann begründen, warum Gegenstrom mehr überträgt als Gleichstrom."
    }
  }
};
