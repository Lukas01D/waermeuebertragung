window.WUE_TOPIC_DATA["T04"].handout = {
  "referenceAliases": {},
  "source": "Beleg im Projekt",
  "source_version": "0.1",
  "overview": {
    "id": "overview",
    "title": "Biot-Zahl auf einen Blick",
    "blocks": [
      {
        "id": "BIOT-H01",
        "markdown": "> **Text folgt.** Der Text zu „Überblick“ ist noch in Arbeit."
      },
      {
        "id": "BIOT-H02",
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
          "id": "BIOT-LZ01",
          "markdown": "**Nach Bearbeitung dieses Themas kannst du …**\n\n1. erklären, welche zwei Widerstände die Biot-Zahl vergleicht.\n2. aus der Biot-Zahl vorhersagen, wie das Temperaturprofil im Körper aussieht.\n3. entscheiden, ob mit überall gleicher Temperatur im Körper gerechnet werden darf.\n4. die Abkühlzeit eines Körpers mit kleiner Biot-Zahl berechnen.\n\n> **Entwurf.** Die Lernziele können sich noch ändern."
        },
        {
          "id": "BIOT-VF01",
          "markdown": "**Vorab zum Nachdenken**\n\n- Zwei Kartoffeln im selben Topf, eine klein, eine groß: Warum ist die große außen gar und innen noch hart?\n- Ein Stahllöffel und ein Holzlöffel gleicher Größe kühlen ab: Bei welchem ist der Unterschied zwischen innen und außen größer?"
        }
      ]
    },
    {
      "id": "grundlagen",
      "title": "Grundlagen",
      "blocks": [
        {
          "id": "BIOT-H03",
          "markdown": "### Was die Biot-Zahl vergleicht\n\n> **Text folgt.** Der Text zu „Was die Biot-Zahl vergleicht“ ist noch in Arbeit.\n\n$$\\frac{T_1 - T_\\mathrm{W}}{T_\\mathrm{W} - T_\\infty} = \\frac{\\alpha \\cdot L_\\mathrm{c}}{\\lambda} = \\mathrm{Bi}$$\n\n![Zwei thermische Widerstände hintereinander](04_biot/abbildungen/skizze_zwei_widerstaende.svg)"
        },
        {
          "id": "BIOT-H04",
          "markdown": "### Klein, etwa eins, groß\n\n> **Text folgt.** Der Text zu „Klein, etwa eins, groß“ ist noch in Arbeit.\n\n![Temperaturprofile bei drei Biot-Zahlen](04_biot/abbildungen/skizze_klein_mittel_gross.svg)"
        },
        {
          "id": "BIOT-H05",
          "markdown": "### Welche Länge?\n\n> **Text folgt.** Der Text zu „Welche Länge?“ ist noch in Arbeit.\n\n![Charakteristische Länge bei drei Körpern](04_biot/abbildungen/skizze_laenge.svg)"
        },
        {
          "id": "BIOT-H06",
          "markdown": "### Überall gleich warm: einfach rechnen\n\n> **Text folgt.** Der Text zu „Überall gleich warm: einfach rechnen“ ist noch in Arbeit.\n\n$$T(t) = T_\\infty + (T_0 - T_\\infty) \\cdot \\exp\\left(-\\frac{\\alpha \\cdot A}{\\rho \\cdot c_p \\cdot V} \\cdot t\\right)$$\n\n![Abkühlung bei kleiner Biot-Zahl](04_biot/abbildungen/skizze_abkuehlung.svg)"
        },
        {
          "id": "BIOT-H07",
          "markdown": "### Biot-Zahl oder Nußelt-Zahl?\n\n> **Text folgt.** Der Text zu „Biot-Zahl oder Nußelt-Zahl?“ ist noch in Arbeit.\n\n$$\\mathrm{Bi} = \\frac{\\alpha \\cdot L_\\mathrm{c}}{\\lambda}$$\n\n![Biot-Zahl und Nußelt-Zahl an derselben Oberfläche](04_biot/abbildungen/skizze_biot_nusselt.svg)"
        },
        {
          "id": "BIOT-H08",
          "markdown": "> **Text folgt.** Der Text zu „Häufiger Denkfehler“ ist noch in Arbeit."
        },
        {
          "id": "BIOT-H09",
          "markdown": "> **Text folgt.** Der Text zu „Beispiel“ ist noch in Arbeit."
        }
      ]
    },
    {
      "id": "vertiefung",
      "title": "Vertiefung: Wie lange dauert es?",
      "blocks": [
        {
          "id": "BIOT-H10",
          "markdown": "> **Text folgt.** Der Text zu „Vertiefung: Wie lange dauert es?“ ist noch in Arbeit.\n\n$$\\mathrm{Fo} = \\frac{a \\cdot t}{L_\\mathrm{c}^2}$$\n\n![Doppelte Dicke, vierfache Zeit](04_biot/abbildungen/skizze_dauer.svg)"
        }
      ]
    },
    {
      "id": "problem",
      "title": "Physikalisches Problem",
      "blocks": [
        {
          "id": "BIOT-H11",
          "markdown": "> **Text folgt.** Der Text zu „Problem und Annahmen der Simulationen“ ist noch in Arbeit."
        },
        {
          "id": "BIOT-H13",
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
          "id": "BIOT-H16",
          "markdown": "| Simulation | So wird gerechnet | Das kannst du verändern | Das siehst du |\n|---|---|---|---|\n| **Beide Seiten** | Wärmeleitungsgleichung in kleinen Zeitschritten (Differenzenverfahren) | $\\alpha$, $\\lambda$, $n$ | Temperatur über dem Ort zum gewählten Zeitpunkt, Rechenwerte |\n| **Eine Seite** | wie bei „Beide Seiten“, aber die linke Oberfläche bleibt fest bei 60 °C | $\\alpha$, $\\lambda$, $n$ | Temperatur über dem Ort zum gewählten Zeitpunkt, Rechenwerte |"
        }
      ]
    },
    {
      "id": "ergebnisse",
      "title": "So liest du die Ergebnisse",
      "blocks": [
        {
          "id": "BIOT-H14",
          "markdown": "> **Text folgt.** Der Text zu „So liest du die Ergebnisse“ ist noch in Arbeit."
        }
      ]
    },
    {
      "id": "kernaussagen",
      "title": "Kernaussagen",
      "blocks": [
        {
          "id": "BIOT-H15",
          "markdown": "> **Text folgt.** Der Text zu „Kernaussagen“ ist noch in Arbeit."
        }
      ]
    }
  ]
};
