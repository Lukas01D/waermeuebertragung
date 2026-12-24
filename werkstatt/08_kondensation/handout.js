window.WUE_TOPIC_DATA["T08"].handout = {
  "referenceAliases": {},
  "source": "Beleg im Projekt",
  "source_version": "0.1",
  "overview": {
    "id": "overview",
    "title": "Kondensation und Verdampfung auf einen Blick",
    "blocks": [
      {
        "id": "PHA-H01",
        "markdown": "> **Text folgt.** Der Text zu „Überblick“ ist noch in Arbeit."
      },
      {
        "id": "PHA-H02",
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
          "id": "PHA-LZ01",
          "markdown": "**Nach Bearbeitung dieses Themas kannst du …**\n\n1. erklären, warum die Temperatur beim Verdampfen und Kondensieren gleich bleibt, und die nötige Wärme berechnen.\n2. die Annahmen der Nußelt'schen Wasserhauttheorie nennen und begründen, wie die Filmdicke den Wärmeübergang bestimmt.\n3. die Siedekurve lesen: Bereiche, kritische Wärmestromdichte, Leidenfrost-Punkt.\n4. vorhersagen, was passiert, wenn die kritische Wärmestromdichte überschritten wird.\n\n> **Entwurf.** Die Lernziele können sich noch ändern."
        },
        {
          "id": "PHA-VF01",
          "markdown": "**Vorab zum Nachdenken**\n\n- Wasser kocht schon: Wird es heißer, wenn du den Herd höher drehst?\n- Warum tanzt ein Wassertropfen auf einer sehr heißen Pfanne länger als auf einer nur heißen?"
        }
      ]
    },
    {
      "id": "grundlagen",
      "title": "Grundlagen",
      "blocks": [
        {
          "id": "PHA-H03",
          "markdown": "### Wärme ohne Temperaturänderung\n\n> **Text folgt.** Der Text zu „Wärme ohne Temperaturänderung“ ist noch in Arbeit.\n\n$$\\dot Q = \\dot m \\cdot \\Delta H_\\mathrm{v}$$\n\n![Temperatur beim Verdampfen von Wasser](08_kondensation/abbildungen/skizze_phasenwechsel.svg)"
        },
        {
          "id": "PHA-H04",
          "markdown": "### Kondensation: Film oder Tropfen\n\n> **Text folgt.** Der Text zu „Kondensation: Film oder Tropfen“ ist noch in Arbeit.\n\n![Filmkondensation und Tropfenkondensation an gleich kalten Wänden](08_kondensation/abbildungen/skizze_film_tropfen.svg)"
        },
        {
          "id": "PHA-H05",
          "markdown": "### Der Kondensatfilm: die Wasserhauttheorie\n\n> **Text folgt.** Der Text zu „Der Kondensatfilm: die Wasserhauttheorie“ ist noch in Arbeit.\n\n$$\\alpha = \\frac{\\lambda_\\mathrm{l}}{\\delta}$$\n\n$$\\mathrm{Nu} = 0{,}943 \\cdot \\left[\\frac{\\rho_\\mathrm{l} \\cdot g \\cdot (\\rho_\\mathrm{l} - \\rho_\\mathrm{v}) \\cdot \\Delta H_\\mathrm{v} \\cdot L^3}{\\eta_\\mathrm{l} \\cdot \\lambda_\\mathrm{l} \\cdot (T_\\mathrm{sat} - T_\\mathrm{W})}\\right]^{1/4}$$\n\n![Kondensatfilm mit Temperaturprofil an zwei Höhen](08_kondensation/abbildungen/skizze_kondensatfilm.svg)"
        },
        {
          "id": "PHA-H06",
          "markdown": "### Sieden: Blasen und Überhitzung\n\n> **Text folgt.** Der Text zu „Sieden: Blasen und Überhitzung“ ist noch in Arbeit.\n\n$$\\dot q = \\alpha \\cdot (T_\\mathrm{W} - T_\\mathrm{sat})$$\n\n![Dampfblasen an der Heizfläche und Überhitzung](08_kondensation/abbildungen/skizze_blasen.svg)"
        },
        {
          "id": "PHA-H07",
          "markdown": "### Die Siedekurve\n\n> **Text folgt.** Der Text zu „Die Siedekurve“ ist noch in Arbeit.\n\n![Siedekurve mit vier Bereichen](08_kondensation/abbildungen/skizze_siedekurve.svg)"
        },
        {
          "id": "PHA-H08",
          "markdown": "> **Text folgt.** Der Text zu „Häufiger Denkfehler“ ist noch in Arbeit."
        },
        {
          "id": "PHA-H09",
          "markdown": "> **Text folgt.** Der Text zu „Beispiel“ ist noch in Arbeit."
        }
      ]
    },
    {
      "id": "vertiefung",
      "title": "Vertiefung: Wärme speichern mit Phasenwechsel",
      "blocks": [
        {
          "id": "PHA-H10",
          "markdown": "> **Text folgt.** Der Text zu „Vertiefung: Wärme speichern mit Phasenwechsel“ ist noch in Arbeit.\n\n![Wärmespeicher mit und ohne Phasenwechsel beim Entladen](08_kondensation/abbildungen/skizze_speicher.svg)"
        }
      ]
    },
    {
      "id": "problem",
      "title": "Physikalisches Problem",
      "blocks": [
        {
          "id": "PHA-H11",
          "markdown": "> **Text folgt.** Der Text zu „Problem und Annahmen der Simulationen“ ist noch in Arbeit."
        },
        {
          "id": "PHA-H13",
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
          "id": "PHA-H16",
          "markdown": "| Simulation | So wird gerechnet | Das kannst du verändern | Das siehst du |\n|---|---|---|---|\n| **Phasenwechsel** | drei Wärmemengen nacheinander, Dampf um 40 K überhitzt | $m$, $c_{p,\\mathrm{l}}$, $c_{p,\\mathrm{v}}$, $\\Delta H_\\mathrm{v}$, $T_0$, $T_\\mathrm{sat}$ | Temperatur über der zugeführten Wärme, die drei Wärmemengen |\n| **Kondensatfilm** | Filmdicke als Potenz von x, daraus der Wärmeübergangskoeffizient | $a$, $n$, $\\lambda_\\mathrm{l}$ | Filmdicke und Wärmeübergangskoeffizient über dem Weg nach unten |\n| **Siedekurve** | vier einfache Kurvenstücke, kein Stoffmodell | $\\Delta T$ | Wärmestromdichte über der Überhitzung, dein Punkt |"
        }
      ]
    },
    {
      "id": "ergebnisse",
      "title": "So liest du die Ergebnisse",
      "blocks": [
        {
          "id": "PHA-H14",
          "markdown": "> **Text folgt.** Der Text zu „So liest du die Ergebnisse“ ist noch in Arbeit."
        }
      ]
    },
    {
      "id": "kernaussagen",
      "title": "Kernaussagen",
      "blocks": [
        {
          "id": "PHA-H15",
          "markdown": "> **Text folgt.** Der Text zu „Kernaussagen“ ist noch in Arbeit."
        }
      ]
    }
  ]
};
