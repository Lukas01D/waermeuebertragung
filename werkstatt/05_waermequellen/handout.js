window.WUE_TOPIC_DATA["T05"].handout = {
  "referenceAliases": {},
  "source": "Beleg im Projekt",
  "source_version": "0.1",
  "overview": {
    "id": "overview",
    "title": "Wärmequellen auf einen Blick",
    "blocks": [
      {
        "id": "GEN-H01",
        "markdown": "> **Text folgt.** Der Text zu „Überblick“ ist noch in Arbeit."
      },
      {
        "id": "GEN-H02",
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
          "id": "GEN-LZ01",
          "markdown": "**Nach Bearbeitung dieses Themas kannst du …**\n\n1. die Energiebilanz eines Körpers mit Wärmequelle aufstellen.\n2. erklären, warum das Temperaturprofil gekrümmt ist und wo die höchste Temperatur liegt.\n3. Randbedingungen für eine Aufgabe auswählen und angeben.\n4. die Oberflächentemperatur und die höchste Temperatur berechnen.\n\n> **Entwurf.** Die Lernziele können sich noch ändern."
        },
        {
          "id": "GEN-VF01",
          "markdown": "**Vorab zum Nachdenken**\n\n- Eine Platte erzeugt innen Wärme, beide Oberflächen sind gleich warm: Wo ist es am wärmsten?\n- Die Kühlung außen wird doppelt so gut: Sinkt die Temperatur in der Mitte auf die Hälfte?"
        }
      ]
    },
    {
      "id": "grundlagen",
      "title": "Grundlagen",
      "blocks": [
        {
          "id": "GEN-H03",
          "markdown": "### Energiebilanz mit Quelle\n\n> **Text folgt.** Der Text zu „Energiebilanz mit Quelle“ ist noch in Arbeit.\n\n$$\\dot Q_\\mathrm{ab} = \\dot Q_\\mathrm{zu} + \\dot Q_\\mathrm{KV}$$\n\n![Energiebilanz eines Körpers mit Wärmequelle](05_waermequellen/abbildungen/skizze_bilanz_quelle.svg)"
        },
        {
          "id": "GEN-H04",
          "markdown": "### Warum das Profil gekrümmt ist\n\n> **Text folgt.** Der Text zu „Warum das Profil gekrümmt ist“ ist noch in Arbeit.\n\n$$T_\\mathrm{max} - T_\\mathrm{W} = \\frac{\\dot q_\\mathrm{KV} \\cdot (L/2)^2}{2 \\cdot \\lambda}$$\n\n![Wand ohne und mit Wärmequelle](05_waermequellen/abbildungen/skizze_ohne_mit_quelle.svg)"
        },
        {
          "id": "GEN-H05",
          "markdown": "### Drei Arten von Randbedingungen\n\n> **Text folgt.** Der Text zu „Drei Arten von Randbedingungen“ ist noch in Arbeit.\n\n$$-\\lambda \\cdot \\frac{\\mathrm{d}T}{\\mathrm{d}x} = \\alpha \\cdot (T_\\mathrm{W} - T_\\infty)$$\n\n![Drei Arten von Randbedingungen](05_waermequellen/abbildungen/skizze_raender.svg)"
        },
        {
          "id": "GEN-H06",
          "markdown": "### Oberflächen verschieden warm\n\n> **Text folgt.** Der Text zu „Oberflächen verschieden warm“ ist noch in Arbeit.\n\n![Wand mit Quelle, Oberflächen verschieden warm](05_waermequellen/abbildungen/skizze_verschieden_warm.svg)"
        },
        {
          "id": "GEN-H07",
          "markdown": "### Gekühlt durch ein Fluid\n\n> **Text folgt.** Der Text zu „Gekühlt durch ein Fluid“ ist noch in Arbeit.\n\n$$T_\\mathrm{W} = T_\\infty + \\frac{\\dot q_\\mathrm{KV} \\cdot L/2}{\\alpha}$$\n\n![Wand mit Quelle, beidseitig von Luft gekühlt](05_waermequellen/abbildungen/skizze_fluid.svg)"
        },
        {
          "id": "GEN-H08",
          "markdown": "> **Text folgt.** Der Text zu „Häufiger Denkfehler“ ist noch in Arbeit."
        },
        {
          "id": "GEN-H09",
          "markdown": "> **Text folgt.** Der Text zu „Beispiel“ ist noch in Arbeit."
        }
      ]
    },
    {
      "id": "vertiefung",
      "title": "Vertiefung: Quelle im Draht",
      "blocks": [
        {
          "id": "GEN-H10",
          "markdown": "> **Text folgt.** Der Text zu „Vertiefung: Quelle im Draht“ ist noch in Arbeit.\n\n$$T_\\mathrm{max} - T_\\mathrm{W} = \\frac{\\dot q_\\mathrm{KV} \\cdot R^2}{4 \\cdot \\lambda}$$\n\n![Wand und Draht mit gleicher Quelle](05_waermequellen/abbildungen/skizze_draht.svg)"
        }
      ]
    },
    {
      "id": "problem",
      "title": "Physikalisches Problem",
      "blocks": [
        {
          "id": "GEN-H11",
          "markdown": "> **Text folgt.** Der Text zu „Problem und Annahmen der Simulationen“ ist noch in Arbeit."
        },
        {
          "id": "GEN-H13",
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
          "id": "GEN-H16",
          "markdown": "| Simulation | So wird gerechnet | Das kannst du verändern | Das siehst du |\n|---|---|---|---|\n| **Oberflächen fest** | Gleichung für das Temperaturprofil (analytische Lösung) | $\\dot q_\\mathrm{KV}$, $\\lambda$, $T_{\\mathrm{W},1}$, $T_{\\mathrm{W},2}$ | Temperatur über dem Ort, höchste Temperatur, Abgabe links und rechts |\n| **Von Luft gekühlt** | Bilanz an der Oberfläche und Gleichung für das Profil (analytische Lösung) | $\\dot q_\\mathrm{KV}$, $\\lambda$, $\\alpha$ | Temperatur über dem Ort, Temperatur in der Mitte und an der Oberfläche |"
        }
      ]
    },
    {
      "id": "ergebnisse",
      "title": "So liest du die Ergebnisse",
      "blocks": [
        {
          "id": "GEN-H14",
          "markdown": "> **Text folgt.** Der Text zu „So liest du die Ergebnisse“ ist noch in Arbeit."
        }
      ]
    },
    {
      "id": "kernaussagen",
      "title": "Kernaussagen",
      "blocks": [
        {
          "id": "GEN-H15",
          "markdown": "> **Text folgt.** Der Text zu „Kernaussagen“ ist noch in Arbeit."
        }
      ]
    }
  ]
};
