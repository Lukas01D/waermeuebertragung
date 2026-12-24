window.WUE_TOPIC_DATA["T06"].handout = {
  "referenceAliases": {},
  "source": "Beleg im Projekt",
  "source_version": "0.1",
  "overview": {
    "id": "overview",
    "title": "Wärmedurchgang auf einen Blick",
    "blocks": [
      {
        "id": "OHT-H01",
        "markdown": "> **Text folgt.** Der Text zu „Überblick“ ist noch in Arbeit."
      },
      {
        "id": "OHT-H02",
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
          "id": "OHT-LZ01",
          "markdown": "**Nach Bearbeitung dieses Themas kannst du …**\n\n1. den Gesamtwiderstand einer Schichtenwand mit Konvektion auf beiden Seiten berechnen.\n2. k und den Wärmestrom berechnen, auch am Rohr mit der richtigen Bezugsfläche.\n3. aus den Widerständen vorhersagen, wo die Temperatur am stärksten fällt.\n4. begründen, welche Änderung den Wärmestrom am stärksten verändert.\n\n> **Entwurf.** Die Lernziele können sich noch ändern."
        },
        {
          "id": "OHT-VF01",
          "markdown": "**Vorab zum Nachdenken**\n\n- Dickere Dämmung oder stärkerer Wind: Was ändert den Wärmestrom durch eine gedämmte Wand mehr?\n- Kann eine Dämmung ein Rohr mehr Wärme verlieren lassen?"
        }
      ]
    },
    {
      "id": "grundlagen",
      "title": "Grundlagen",
      "blocks": [
        {
          "id": "OHT-H03",
          "markdown": "### Der thermische Widerstand\n\n> **Text folgt.** Der Text zu „Der thermische Widerstand“ ist noch in Arbeit.\n\n$$R_\\mathrm{th} = \\frac{T_1 - T_2}{\\dot Q}$$\n\n$$R_\\mathrm{th,Leitung} = \\frac{L}{\\lambda \\cdot A}$$\n\n$$R_\\mathrm{th,konv} = \\frac{1}{\\alpha \\cdot A}$$"
        },
        {
          "id": "OHT-H04",
          "markdown": "### Widerstände in Reihe\n\n> **Text folgt.** Der Text zu „Widerstände in Reihe“ ist noch in Arbeit.\n\n$$R_\\mathrm{th,ges} = R_\\mathrm{th,1} + R_\\mathrm{th,2} + R_\\mathrm{th,3}$$\n\n![Wand aus drei Schichten, drei Widerstände in Reihe](06_waermedurchgang/abbildungen/skizze_reihe.svg)"
        },
        {
          "id": "OHT-H05",
          "markdown": "### Von Fluid zu Fluid: k und das Temperaturprofil\n\n> **Text folgt.** Der Text zu „Von Fluid zu Fluid: k und das Temperaturprofil“ ist noch in Arbeit.\n\n$$\\dot Q = k \\cdot A \\cdot (T_{\\infty 1} - T_{\\infty 2})$$\n\n$$\\frac{1}{k} = \\frac{1}{\\alpha_1} + \\frac{L}{\\lambda} + \\frac{1}{\\alpha_2}$$\n\n![Temperaturprofil von Fluid zu Fluid](06_waermedurchgang/abbildungen/skizze_fluid_zu_fluid.svg)"
        },
        {
          "id": "OHT-H06",
          "markdown": "### Widerstände parallel\n\n> **Text folgt.** Der Text zu „Widerstände parallel“ ist noch in Arbeit.\n\n$$\\frac{1}{R_\\mathrm{th,ges}} = \\frac{1}{R_\\mathrm{th,1}} + \\frac{1}{R_\\mathrm{th,2}}$$\n\n![Fenster und Wand, zwei Widerstände parallel](06_waermedurchgang/abbildungen/skizze_parallel.svg)"
        },
        {
          "id": "OHT-H07",
          "markdown": "### Das Rohr und seine Bezugsfläche\n\n> **Text folgt.** Der Text zu „Das Rohr und seine Bezugsfläche“ ist noch in Arbeit.\n\n$$R_\\mathrm{th,ges} = \\frac{1}{2 \\pi \\cdot L} \\cdot \\left(\\frac{1}{\\alpha_\\mathrm{i} \\cdot r_\\mathrm{i}} + \\frac{\\ln(r_\\mathrm{a}/r_\\mathrm{i})}{\\lambda} + \\frac{1}{\\alpha_\\mathrm{a} \\cdot r_\\mathrm{a}}\\right)$$\n\n$$k_\\mathrm{i} \\cdot A_\\mathrm{i} = k_\\mathrm{a} \\cdot A_\\mathrm{a} = \\frac{1}{R_\\mathrm{th,ges}}$$\n\n![Innenfläche und Außenfläche eines Rohrs](06_waermedurchgang/abbildungen/skizze_rohr_flaechen.svg)"
        },
        {
          "id": "OHT-H08",
          "markdown": "> **Text folgt.** Der Text zu „Häufiger Denkfehler“ ist noch in Arbeit."
        },
        {
          "id": "OHT-H09",
          "markdown": "> **Text folgt.** Der Text zu „Beispiel“ ist noch in Arbeit."
        }
      ]
    },
    {
      "id": "vertiefung",
      "title": "Vertiefung: Kann Dämmung schaden?",
      "blocks": [
        {
          "id": "OHT-H10",
          "markdown": "> **Text folgt.** Der Text zu „Vertiefung: Kann Dämmung schaden?“ ist noch in Arbeit.\n\n$$r_\\mathrm{krit} = \\frac{\\lambda}{\\alpha}$$\n\n![Widerstände am dünnen Rohr über der Dämmdicke](06_waermedurchgang/abbildungen/skizze_daemmung_rohr.svg)"
        }
      ]
    },
    {
      "id": "problem",
      "title": "Physikalisches Problem",
      "blocks": [
        {
          "id": "OHT-H11",
          "markdown": "> **Text folgt.** Der Text zu „Problem und Annahmen der Simulationen“ ist noch in Arbeit."
        },
        {
          "id": "OHT-H13",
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
          "id": "OHT-H16",
          "markdown": "| Simulation | So wird gerechnet | Das kannst du verändern | Das siehst du |\n|---|---|---|---|\n| **Widerstände** | Einzelwiderstände und Gesamtwiderstand | Fall, $R_1$, $R_2$, $R_3$, $A$, $L$, $\\lambda$, $\\alpha_1$, $\\alpha_2$ | die drei Widerstände und den Gesamtwiderstand als Balken, Wärmestrom bei 20 K |\n| **Hauswand** | Bilanz an der Außenseite, danach Widerstand für Widerstand | $G$, $L_\\mathrm{D}$, $T_\\mathrm{a}$ | Temperatur in jeder Schicht, Wärmestromdichten außen |"
        }
      ]
    },
    {
      "id": "ergebnisse",
      "title": "So liest du die Ergebnisse",
      "blocks": [
        {
          "id": "OHT-H14",
          "markdown": "> **Text folgt.** Der Text zu „So liest du die Ergebnisse“ ist noch in Arbeit."
        }
      ]
    },
    {
      "id": "kernaussagen",
      "title": "Kernaussagen",
      "blocks": [
        {
          "id": "OHT-H15",
          "markdown": "> **Text folgt.** Der Text zu „Kernaussagen“ ist noch in Arbeit."
        }
      ]
    }
  ]
};
