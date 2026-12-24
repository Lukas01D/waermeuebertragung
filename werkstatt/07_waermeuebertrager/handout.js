window.WUE_TOPIC_DATA["T07"].handout = {
  "referenceAliases": {},
  "source": "Beleg im Projekt",
  "source_version": "0.1",
  "overview": {
    "id": "overview",
    "title": "Wärmeübertrager auf einen Blick",
    "blocks": [
      {
        "id": "HEX-H01",
        "markdown": "> **Text folgt.** Der Text zu „Überblick“ ist noch in Arbeit."
      },
      {
        "id": "HEX-H02",
        "markdown": "> **Text folgt.** Die Begriffsliste ist noch in Arbeit."
      }
    ]
  },
  "sections": [
    {
      "id": "lernziele",
      "title": "Lernziele",
      "blocks": [
        {
          "id": "HEX-LZ01",
          "markdown": "**Nach Bearbeitung dieses Themas kannst du …**\n\n1. Temperaturprofile für Gleichstrom und Gegenstrom skizzieren und erklären.\n2. mit der Bilanz beider Ströme den Wärmestrom und fehlende Austrittstemperaturen berechnen.\n3. mit der mittleren logarithmischen Temperaturdifferenz die nötige Fläche berechnen und begründen, warum ein einfacher Mittelwert nicht reicht.\n4. begründen, warum Gegenstrom mehr überträgt als Gleichstrom.\n\n> **Entwurf.** Die Lernziele können sich noch ändern."
        },
        {
          "id": "HEX-VF01",
          "markdown": "**Vorab zum Nachdenken**\n\n- Kann das kalte Fluid am Ende wärmer sein als das heiße am Austritt?\n- Fläche, k, beide Massenströme und beide Eintrittstemperaturen sind bekannt, aber keine Austrittstemperatur: Kommst du trotzdem zum Wärmestrom?"
        }
      ]
    },
    {
      "id": "grundlagen",
      "title": "Grundlagen",
      "blocks": [
        {
          "id": "HEX-H03",
          "markdown": "### Gleichstrom, Gegenstrom, Kreuzstrom\n\n> **Text folgt.** Der Text zu „Gleichstrom, Gegenstrom, Kreuzstrom“ ist noch in Arbeit.\n\n![Gleichstrom, Gegenstrom und Kreuzstrom](07_waermeuebertrager/abbildungen/skizze_stromfuehrung.svg)\n\n![Temperaturprofile im Gleichstrom und im Gegenstrom](07_waermeuebertrager/abbildungen/skizze_gleich_gegen.svg)"
        },
        {
          "id": "HEX-H04",
          "markdown": "### Energiebilanz der beiden Ströme\n\n> **Text folgt.** Der Text zu „Energiebilanz der beiden Ströme“ ist noch in Arbeit.\n\n$$\\dot Q = \\dot C_\\mathrm{heiß} \\cdot (T_\\mathrm{heiß,ein} - T_\\mathrm{heiß,aus})$$\n\n$$\\dot Q = \\dot C_\\mathrm{kalt} \\cdot (T_\\mathrm{kalt,aus} - T_\\mathrm{kalt,ein})$$\n\n![Bilanz des heißen und des kalten Stroms](07_waermeuebertrager/abbildungen/skizze_bilanz.svg)"
        },
        {
          "id": "HEX-H05",
          "markdown": "### Die mittlere logarithmische Temperaturdifferenz\n\n> **Text folgt.** Der Text zu „Die mittlere logarithmische Temperaturdifferenz“ ist noch in Arbeit.\n\n$$\\dot Q = k \\cdot A \\cdot \\Delta T_{\\ln}$$\n\n$$\\Delta T_{\\ln} = \\frac{\\Delta T_1 - \\Delta T_2}{\\ln(\\Delta T_1/\\Delta T_2)}$$\n\n![Temperaturdifferenz und Mittelwerte im Gleichstrom](07_waermeuebertrager/abbildungen/skizze_dt_ln.svg)"
        },
        {
          "id": "HEX-H06",
          "markdown": "### Warum Gegenstrom mehr schafft\n\n> **Text folgt.** Der Text zu „Warum Gegenstrom mehr schafft“ ist noch in Arbeit."
        },
        {
          "id": "HEX-H07",
          "markdown": "### Effektivität und NTU\n\n> **Text folgt.** Der Text zu „Effektivität und NTU“ ist noch in Arbeit.\n\n$$\\varepsilon = \\frac{\\dot Q}{\\dot Q_\\mathrm{max}}$$\n\n$$\\dot Q_\\mathrm{max} = \\dot C_\\mathrm{min} \\cdot (T_\\mathrm{heiß,ein} - T_\\mathrm{kalt,ein})$$\n\n$$\\mathrm{NTU} = \\frac{k \\cdot A}{\\dot C_\\mathrm{min}}$$\n\n![Effektivität über NTU](07_waermeuebertrager/abbildungen/skizze_eps_ntu.svg)"
        },
        {
          "id": "HEX-H08",
          "markdown": "> **Text folgt.** Der Text zu „Häufiger Denkfehler“ ist noch in Arbeit."
        },
        {
          "id": "HEX-H09",
          "markdown": "> **Text folgt.** Der Text zu „Beispiel“ ist noch in Arbeit."
        }
      ]
    },
    {
      "id": "vertiefung",
      "title": "Vertiefung: Kreuzstrom und Fouling",
      "blocks": [
        {
          "id": "HEX-H10",
          "markdown": "> **Text folgt.** Der Text zu „Vertiefung: Kreuzstrom und Fouling“ ist noch in Arbeit.\n\n$$\\dot Q = k \\cdot A \\cdot \\phi \\cdot \\Delta T_{\\ln,\\mathrm{Gegenstrom}}$$\n\n![Rohrwand mit Belag und Widerstände in Reihe](07_waermeuebertrager/abbildungen/skizze_fouling.svg)"
        }
      ]
    },
    {
      "id": "problem",
      "title": "Physikalisches Problem",
      "blocks": [
        {
          "id": "HEX-H11",
          "markdown": "> **Text folgt.** Der Text zu „Problem und Annahmen der Simulationen“ ist noch in Arbeit."
        },
        {
          "id": "HEX-H13",
          "markdown": "### Annahmen der Simulationen\n\n> **Text folgt.** Die Annahmen sind noch in Arbeit.",
          "reiter": "annahmen"
        }
      ]
    },
    {
      "id": "copilot",
      "title": "Was die Simulationen machen",
      "blocks": [
        {
          "id": "HEX-H16",
          "markdown": "| Simulation | So wird gerechnet | Das kannst du verändern | Das siehst du |\n|---|---|---|---|\n| **Gleichstrom** | 200 Abschnitte nacheinander, vom gemeinsamen Eintritt aus | $L$, $d_\\mathrm{i}$, $k$, $T_\\mathrm{heiß,ein}$, $T_\\mathrm{kalt,ein}$, $\\dot m_\\mathrm{heiß}$, $\\dot m_\\mathrm{kalt}$ | Temperatur von Öl und Wasser entlang des Rohrs, Wärmestrom |\n| **Gegenstrom** | 200 Abschnitte, so angepasst, dass beide Eintritte stimmen | nichts, feste Werte | Temperatur von Öl und Wasser entlang des Rohrs, Wärmestrom |\n| **ε-NTU** | Gleichung für die Effektivität, daraus Wärmestrom und Austrittstemperaturen | Stromführung, $L$, $d_\\mathrm{i}$, $k$, $T_\\mathrm{heiß,ein}$, $T_\\mathrm{kalt,ein}$, $\\dot m_\\mathrm{heiß}$, $\\dot m_\\mathrm{kalt}$ | Temperaturverlauf, Effektivität, NTU, Wärmestrom |\n| **Kreuzstrom** | Austrittstemperaturen mit der Gleichung für Kreuzstrom, daraus φ | $k \\cdot A$, $T_\\mathrm{heiß,ein}$, $T_\\mathrm{kalt,ein}$, $\\dot m_\\mathrm{heiß}$, $\\dot m_\\mathrm{kalt}$ | Korrekturfaktor über P, dein Betriebspunkt, Wärmestrom |"
        }
      ]
    },
    {
      "id": "ergebnisse",
      "title": "So liest du die Ergebnisse",
      "blocks": [
        {
          "id": "HEX-H14",
          "markdown": "> **Text folgt.** Der Text zu „So liest du die Ergebnisse“ ist noch in Arbeit."
        }
      ]
    },
    {
      "id": "kernaussagen",
      "title": "Kernaussagen",
      "blocks": [
        {
          "id": "HEX-H15",
          "markdown": "> **Text folgt.** Der Text zu „Kernaussagen“ ist noch in Arbeit."
        }
      ]
    }
  ]
};
