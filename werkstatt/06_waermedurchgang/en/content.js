window.WUE_LOCALES ||= {};
window.WUE_LOCALES["T06"] = {en:{
  "lesson": {
    "id": "T06",
    "chapter": "06_waermedurchgang",
    "track": "core",
    "title": "Overall heat transfer",
    "shortTitle": "Overall heat transfer",
    "number": 6,
    "markdown": "> **Text to follow.** The text on “Overview” is still being written.\n\n> **Text to follow.** The list of terms is still being written."
  },
  "simulations": [
    {
      "model": "widerstaende",
      "name": "Resistances in series and in parallel",
      "shortName": "Resistances",
      "original": "Resistance.txt",
      "subtitle": "three resistances",
      "source": "Beleg im Projekt",
      "python": "06_waermedurchgang/widerstaende.py",
      "notebook": "06_waermedurchgang/widerstaende.ipynb",
      "readingHint": "The orange bar is the total resistance of the three blue ones.",
      "intro": "How it calculates: individual resistances and total resistance.\n\n$$R_\\mathrm{tot} = R_1 + R_2 + R_3 \\quad \\text{(series)}$$\n\n$$\\frac{1}{R_\\mathrm{tot}} = \\frac{1}{R_1} + \\frac{1}{R_2} + \\frac{1}{R_3} \\quad \\text{(parallel)}$$",
      "parameters": "| Slider | Meaning | Range | Default |\n|---|---|---|---|\n| Case | Case | 5 options | Own values, in series |\n| $R_1$ | Resistance 1 | 0.01 to 2 $\\frac{\\mathrm{K}}{\\mathrm{W}}$ | 0.1 $\\frac{\\mathrm{K}}{\\mathrm{W}}$ |\n| $R_2$ | Resistance 2 | 0.01 to 2 $\\frac{\\mathrm{K}}{\\mathrm{W}}$ | 0.2 $\\frac{\\mathrm{K}}{\\mathrm{W}}$ |\n| $R_3$ | Resistance 3 | 0.01 to 2 $\\frac{\\mathrm{K}}{\\mathrm{W}}$ | 0.3 $\\frac{\\mathrm{K}}{\\mathrm{W}}$ |\n| $A$ | Area | 0.01 to 10 m² | 1 m² |\n| $L$ | Wall thickness | 0.001 to 0.3 m | 0.05 m |\n| $\\lambda$ | Thermal conductivity | 0.05 to 200 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ | 1 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ |\n| $\\alpha_1$ | Heat transfer, side 1 | 1 to 500 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ | 50 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ |\n| $\\alpha_2$ | Heat transfer, side 2 | 1 to 500 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ | 10 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ |",
      "units": "| Symbol | Quantity | Unit | Name in the code |\n|---|---|---|---|\n| Case | Case | no unit | `network, source, ht_mode` |\n| $R_1$ | Resistance 1 | $\\frac{\\mathrm{K}}{\\mathrm{W}}$ | `R1` |\n| $R_2$ | Resistance 2 | $\\frac{\\mathrm{K}}{\\mathrm{W}}$ | `R2` |\n| $R_3$ | Resistance 3 | $\\frac{\\mathrm{K}}{\\mathrm{W}}$ | `R3` |\n| $A$ | Area | m² | `A` |\n| $L$ | Wall thickness | m | `L` |\n| $\\lambda$ | Thermal conductivity | $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ | `k` |\n| $\\alpha_1$ | Heat transfer, side 1 | $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ | `h1` |\n| $\\alpha_2$ | Heat transfer, side 2 | $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ | `h2` |",
      "mathParts": [
        {
          "id": "OHT-M01",
          "markdown": "> **Text to follow.** The explanation of the calculation is still being written."
        }
      ],
      "math": "> **Text to follow.** The explanation of the calculation is still being written.",
      "experiments": [
        {
          "id": "OHT-EX01",
          "markdown": "### Experiment 1 · Thicker glass or thicker insulation\n\n**Imagine:** A single-glazed window in winter, next to it an insulating board.\n\n- **Simulation:** Resistances\n- **What you change:** (1) $L$ = 0.008 m; (2) $L$ = 0.05 m, $\\lambda$ = 0.05 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$; (3) $L$ = 0.1 m, $\\lambda$ = 0.05 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$\n- **What do you expect?** Which layer reduces the heat flow rate more?",
          "aufloesung": "| | Start | Changed 1 | Changed 2 | Changed 3 |\n|---|---|---|---|---|\n| $L$ in m | 0.004 | 0.008 | 0.05 | 0.1 |\n| $\\lambda$ in $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ | 1.4 | 1.4 | 0.05 | 0.05 |\n| Total resistance in $\\frac{\\mathrm{K}}{\\mathrm{W}}$ | 0.168 | 0.171 | 1.17 | 2.17 |\n| Resistance 1 in $\\frac{\\mathrm{K}}{\\mathrm{W}}$ | 0.125 | 0.125 | 0.125 | 0.125 |\n| Resistance 2 in $\\frac{\\mathrm{K}}{\\mathrm{W}}$ | 0.003 | 0.006 | 1.00 | 2.00 |\n| Resistance 3 in $\\frac{\\mathrm{K}}{\\mathrm{W}}$ | 0.040 | 0.040 | 0.040 | 0.040 |\n| Heat flow rate at 20 K in W | 119.1 | 117.2 | 17.2 | 9.24 |\n\n> **Text to follow.** The explanation of experiment 1 is still being written.",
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
          "markdown": "### Experiment 2 · Doubling one quantity\n\n**Imagine:** A partition wall, air from a blower on one side, still air on the other.\n\n- **Simulation:** Resistances\n- **What you change:** (1) $\\alpha_1$ = 100 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$; (2) $\\lambda$ = 2 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$; (3) $\\alpha_2$ = 20 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$\n- **What do you expect?** Which doubling has the strongest effect?",
          "aufloesung": "| | Start | Changed 1 | Changed 2 | Changed 3 |\n|---|---|---|---|---|\n| $\\lambda$ in $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ | 1 | 1 | 2 | 1 |\n| $\\alpha_1$ in $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ | 50 | 100 | 50 | 50 |\n| $\\alpha_2$ in $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ | 10 | 10 | 10 | 20 |\n| Total resistance in $\\frac{\\mathrm{K}}{\\mathrm{W}}$ | 0.170 | 0.160 | 0.145 | 0.120 |\n| Resistance 1 in $\\frac{\\mathrm{K}}{\\mathrm{W}}$ | 0.020 | 0.010 | 0.020 | 0.020 |\n| Resistance 2 in $\\frac{\\mathrm{K}}{\\mathrm{W}}$ | 0.050 | 0.050 | 0.025 | 0.050 |\n| Resistance 3 in $\\frac{\\mathrm{K}}{\\mathrm{W}}$ | 0.100 | 0.100 | 0.100 | 0.050 |\n| Heat flow rate at 20 K in W | 117.6 | 125.0 | 137.9 | 166.7 |\n\n> **Text to follow.** The explanation of experiment 2 is still being written.",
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
          "markdown": "### Experiment 3 · Three paths side by side\n\n**Imagine:** Three paths to the outside: window, wall and roof.\n\n- **Simulation:** Resistances\n- **What you change:** (1) $R_2$ = 2 $\\frac{\\mathrm{K}}{\\mathrm{W}}$, $R_3$ = 2 $\\frac{\\mathrm{K}}{\\mathrm{W}}$; (2) $R_1$ = 0.4 $\\frac{\\mathrm{K}}{\\mathrm{W}}$\n- **What do you expect?** What reduces the heat flow rate more?",
          "aufloesung": "| | Start | Changed 1 | Changed 2 |\n|---|---|---|---|\n| $R_1$ in $\\frac{\\mathrm{K}}{\\mathrm{W}}$ | 0.2 | 0.2 | 0.4 |\n| $R_2$ in $\\frac{\\mathrm{K}}{\\mathrm{W}}$ | 1 | 2 | 1 |\n| $R_3$ in $\\frac{\\mathrm{K}}{\\mathrm{W}}$ | 1 | 2 | 1 |\n| Total resistance in $\\frac{\\mathrm{K}}{\\mathrm{W}}$ | 0.143 | 0.167 | 0.222 |\n| Resistance 1 in $\\frac{\\mathrm{K}}{\\mathrm{W}}$ | 0.200 | 0.200 | 0.400 |\n| Resistance 2 in $\\frac{\\mathrm{K}}{\\mathrm{W}}$ | 1.00 | 2.00 | 1.00 |\n| Resistance 3 in $\\frac{\\mathrm{K}}{\\mathrm{W}}$ | 1.00 | 2.00 | 1.00 |\n| Heat flow rate at 20 K in W | 140.0 | 120.0 | 90.0 |\n\n> **Text to follow.** The explanation of experiment 3 is still being written.",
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
      ],
      "notTranslated": false
    },
    {
      "model": "hauswand",
      "name": "House wall with seven layers",
      "shortName": "House wall",
      "original": "Example.txt",
      "subtitle": "25 °C inside, air, sun and sky outside",
      "source": "Beleg im Projekt",
      "python": "06_waermedurchgang/hauswand.py",
      "notebook": "06_waermedurchgang/hauswand.ipynb",
      "readingHint": "The steeper the red line falls in a layer, the more resistance per millimetre it has.",
      "intro": "How it calculates: balance at the outer surface, then resistance by resistance.\n\n$$\\dot q = \\frac{T_\\mathrm{i} - T_\\mathrm{W}}{\\frac{1}{\\alpha_\\mathrm{i}} + \\sum \\frac{L}{\\lambda}}$$\n\n$$\\dot q + \\alpha_\\mathrm{S} \\cdot G = \\alpha_\\mathrm{a} \\cdot (T_\\mathrm{W} - T_\\mathrm{a}) + \\varepsilon \\cdot \\sigma \\cdot (T_\\mathrm{W}^4 - T_\\mathrm{sky}^4)$$",
      "parameters": "| Slider | Meaning | Range | Default |\n|---|---|---|---|\n| $G$ | Irradiance | 0 to 1000 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ | 400 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ |\n| $L_\\mathrm{D}$ | Insulation thickness | 10 to 200 mm | 50 mm |\n| $T_\\mathrm{a}$ | Outdoor air | −20 to 30 °C | 5 °C |",
      "units": "| Symbol | Quantity | Unit | Name in the code |\n|---|---|---|---|\n| $G$ | Irradiance | $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ | `G` |\n| $L_\\mathrm{D}$ | Insulation thickness | mm | `w` |\n| $T_\\mathrm{a}$ | Outdoor air | °C | `T_out_C` |",
      "mathParts": [
        {
          "id": "OHT-M02",
          "markdown": "> **Text to follow.** The explanation of the calculation is still being written."
        }
      ],
      "math": "> **Text to follow.** The explanation of the calculation is still being written.",
      "experiments": [
        {
          "id": "OHT-EX04",
          "markdown": "### Experiment 4 · Seven layers\n\n**Imagine:** A house wall with seven layers on a winter day with some sun.\n\n- **Simulation:** House wall\n- **What you change:** nothing, just read the plot\n- **What do you expect?** In which layer does the temperature fall most?",
          "aufloesung": "| | Start |\n|---|---|\n| Heat flux through the wall in $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ | 6.30 |\n| Inner surface in °C | 24.2 |\n| Outer surface in °C | 13.9 |\n| Convection outside in $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ | 223.7 |\n| Radiation outside in $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ | 62.6 |\n| absorbed from the sun in $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ | 280.0 |\n\n> **Text to follow.** The explanation of experiment 4 is still being written.",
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
          "markdown": "### Experiment 5 · Without sun\n\n**Imagine:** The same wall without sun.\n\n- **Simulation:** House wall\n- **What you change:** $G$: 400 → 0 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$\n- **What do you expect?** Can the wall become colder outside than the air?",
          "aufloesung": "| | Start | Changed |\n|---|---|---|\n| $G$ in $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ | 400 | 0 |\n| Heat flux through the wall in $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ | 6.30 | 11.6 |\n| Inner surface in °C | 24.2 | 23.6 |\n| Outer surface in °C | 13.9 | 4.67 |\n| Convection outside in $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ | 223.7 | −8.33 |\n| Radiation outside in $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ | 62.6 | 19.9 |\n| absorbed from the sun in $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ | 280.0 | 0.000 |\n\n> **Text to follow.** The explanation of experiment 5 is still being written.",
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
      ],
      "notTranslated": false
    }
  ],
  "handout": {
    "referenceAliases": {},
    "source": "Beleg im Projekt",
    "source_version": "0.1",
    "overview": {
      "id": "overview",
      "title": "Overall heat transfer at a glance",
      "blocks": [
        {
          "id": "OHT-H01",
          "markdown": "> **Text to follow.** The text on “Overview” is still being written."
        },
        {
          "id": "OHT-H02",
          "markdown": "> **Text to follow.** The list of terms is still being written."
        }
      ]
    },
    "sections": [
      {
        "id": "lernziele",
        "title": "Learning objectives",
        "blocks": [
          {
            "id": "OHT-LZ01",
            "markdown": "**After completing this topic, you will be able to …**\n\n1. calculate the total resistance of a multilayer wall with convection on both sides.\n2. calculate k and the heat flow rate, also for a pipe with the correct reference area.\n3. predict from the resistances where the temperature falls most.\n4. explain which change affects the heat flow rate most.\n\n> **Draft.** The learning objectives may still change."
          },
          {
            "id": "OHT-VF01",
            "markdown": "**Something to think about first**\n\n- Thicker insulation or stronger wind: which changes the heat flow rate through an insulated wall more?\n- Can insulation make a pipe lose more heat?"
          }
        ]
      },
      {
        "id": "grundlagen",
        "title": "Fundamentals",
        "blocks": [
          {
            "id": "OHT-H03",
            "markdown": "### The thermal resistance\n\n> **Text to follow.** The text on “The thermal resistance” is still being written.\n\n$$R_\\mathrm{th} = \\frac{T_1 - T_2}{\\dot Q}$$\n\n$$R_\\mathrm{th,cond} = \\frac{L}{\\lambda \\cdot A}$$\n\n$$R_\\mathrm{th,conv} = \\frac{1}{\\alpha \\cdot A}$$"
          },
          {
            "id": "OHT-H04",
            "markdown": "### Resistances in series\n\n> **Text to follow.** The text on “Resistances in series” is still being written.\n\n$$R_\\mathrm{th,tot} = R_\\mathrm{th,1} + R_\\mathrm{th,2} + R_\\mathrm{th,3}$$\n\n![Wall with three layers, three resistances in series](06_waermedurchgang/en/abbildungen/skizze_reihe.svg)"
          },
          {
            "id": "OHT-H05",
            "markdown": "### From fluid to fluid: k and the temperature profile\n\n> **Text to follow.** The text on “From fluid to fluid: k and the temperature profile” is still being written.\n\n$$\\dot Q = k \\cdot A \\cdot (T_{\\infty 1} - T_{\\infty 2})$$\n\n$$\\frac{1}{k} = \\frac{1}{\\alpha_1} + \\frac{L}{\\lambda} + \\frac{1}{\\alpha_2}$$\n\n![Temperature profile from fluid to fluid](06_waermedurchgang/en/abbildungen/skizze_fluid_zu_fluid.svg)"
          },
          {
            "id": "OHT-H06",
            "markdown": "### Resistances in parallel\n\n> **Text to follow.** The text on “Resistances in parallel” is still being written.\n\n$$\\frac{1}{R_\\mathrm{th,tot}} = \\frac{1}{R_\\mathrm{th,1}} + \\frac{1}{R_\\mathrm{th,2}}$$\n\n![Window and wall, two resistances in parallel](06_waermedurchgang/en/abbildungen/skizze_parallel.svg)"
          },
          {
            "id": "OHT-H07",
            "markdown": "### The pipe and its reference area\n\n> **Text to follow.** The text on “The pipe and its reference area” is still being written.\n\n$$R_\\mathrm{th,tot} = \\frac{1}{2 \\pi \\cdot L} \\cdot \\left(\\frac{1}{\\alpha_\\mathrm{i} \\cdot r_\\mathrm{i}} + \\frac{\\ln(r_\\mathrm{a}/r_\\mathrm{i})}{\\lambda} + \\frac{1}{\\alpha_\\mathrm{a} \\cdot r_\\mathrm{a}}\\right)$$\n\n$$k_\\mathrm{i} \\cdot A_\\mathrm{i} = k_\\mathrm{a} \\cdot A_\\mathrm{a} = \\frac{1}{R_\\mathrm{th,tot}}$$\n\n![Inner and outer surface of a pipe](06_waermedurchgang/en/abbildungen/skizze_rohr_flaechen.svg)"
          },
          {
            "id": "OHT-H08",
            "markdown": "> **Text to follow.** The text on “Common misconception” is still being written."
          },
          {
            "id": "OHT-H09",
            "markdown": "> **Text to follow.** The text on “Example” is still being written."
          }
        ]
      },
      {
        "id": "vertiefung",
        "title": "In depth: Can insulation do harm?",
        "blocks": [
          {
            "id": "OHT-H10",
            "markdown": "> **Text to follow.** The text on “In depth: Can insulation do harm?” is still being written.\n\n$$r_\\mathrm{crit} = \\frac{\\lambda}{\\alpha}$$\n\n![Resistances of a thin pipe against insulation thickness](06_waermedurchgang/en/abbildungen/skizze_daemmung_rohr.svg)"
          }
        ]
      },
      {
        "id": "problem",
        "title": "Physical problem",
        "blocks": [
          {
            "id": "OHT-H11",
            "markdown": "> **Text to follow.** The text on “Physical problem” is still being written."
          },
          {
            "id": "OHT-H13",
            "markdown": "### Assumptions of the simulations\n\n> **Text to follow.** The assumptions are still being written.",
            "reiter": "annahmen"
          }
        ]
      },
      {
        "id": "copilot",
        "title": "What the simulations do",
        "blocks": [
          {
            "id": "OHT-H16",
            "markdown": "| Simulation | How it calculates | What you can change | What you see |\n|---|---|---|---|\n| **Resistances** | individual resistances and total resistance | Case, $R_1$, $R_2$, $R_3$, $A$, $L$, $\\lambda$, $\\alpha_1$, $\\alpha_2$ | the three resistances and the total as bars, heat flow rate at 20 K |\n| **House wall** | balance at the outer surface, then resistance by resistance | $G$, $L_\\mathrm{D}$, $T_\\mathrm{a}$ | temperature in every layer, heat fluxes at the outside |"
          }
        ]
      },
      {
        "id": "ergebnisse",
        "title": "How to read the results",
        "blocks": [
          {
            "id": "OHT-H14",
            "markdown": "> **Text to follow.** The text on “How to read the results” is still being written."
          }
        ]
      },
      {
        "id": "kernaussagen",
        "title": "Key points",
        "blocks": [
          {
            "id": "OHT-H15",
            "markdown": "> **Text to follow.** The text on “Key points” is still being written."
          }
        ]
      }
    ]
  },
  "application": {
    "version": "0.1",
    "stand": "24.12.2026",
    "aufgaben": [
      {
        "id": "OHT-A01",
        "titel": "Is a second pane worth it?",
        "source": "Beleg im Projekt",
        "bild": {
          "src": "06_waermedurchgang/en/abbildungen/aufgabe_fenster.svg",
          "alt": "Two windows in section, the upper one with one glass pane 4 millimetres thick, the lower one with two such panes and 16 millimetres of still air between them; on the inside, alpha 1 is 8, on the outside, alpha 2 is 25 watts per square metre and kelvin."
        },
        "text": "Imagine an old window with only one pane. It is winter, and you are wondering whether a window with two panes is worth it. Calculate with $A$ = 1 $\\mathrm{m}^2$ of glass and without the frame.\n\n**Given:**\n\n- glass pane: 4 mm thick, $\\lambda$ = 1.4 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$\n- heat transfer coefficient at the inner surface: $\\alpha_1$ = 8 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$\n- heat transfer coefficient at the outer surface: $\\alpha_2$ = 25 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$\n- new window: two such panes with 16 mm of still air between them, $\\lambda$ = 0.0263 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$\n\na) For one pane, calculate the three resistances, the total resistance and $k$. Check the total resistance in the \"Resistances\" simulation, using the case \"Wall between two fluids\".\nb) Calculate $k$ for two panes. Which resistance is the largest now?\nc) A textbook gives $k$ = 2.3 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ for a window with two panes, which is much more than you calculated. What is missing in your calculation? Is the second pane worth it anyway?",
        "denkanstoss": "Count all resistances on the way from the indoor air to the outdoor air, including the one at each surface. For c): in which ways can heat be transferred from one pane to the other, apart from heat conduction in the air?",
        "musterantwort": "a) Inner surface: $\\frac{1}{\\alpha_1 \\cdot A}$ = 0.125 $\\frac{\\mathrm{K}}{\\mathrm{W}}$. Glass: $\\frac{L}{\\lambda \\cdot A}$ = 0.003 $\\frac{\\mathrm{K}}{\\mathrm{W}}$. Outer surface: $\\frac{1}{\\alpha_2 \\cdot A}$ = 0.040 $\\frac{\\mathrm{K}}{\\mathrm{W}}$. In series, this gives 0.168 $\\frac{\\mathrm{K}}{\\mathrm{W}}$, which is also what the simulation shows. Therefore, $k = \\frac{1}{R_\\mathrm{th,tot} \\cdot A}$ = 5.96 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$. The glass itself contributes hardly anything.\nb) The second pane adds 0.003 $\\frac{\\mathrm{K}}{\\mathrm{W}}$ and the air layer 0.608 $\\frac{\\mathrm{K}}{\\mathrm{W}}$. The total resistance is 0.779 $\\frac{\\mathrm{K}}{\\mathrm{W}}$, and $k$ = 1.28 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$. The air layer is the largest resistance, with 78 % of the total.\nc) For the gap, the calculation only includes heat conduction in still air. In reality, heat is also transferred from pane to pane by radiation, which is a second path parallel to the air. In addition, free convection can develop in the air, and the air itself then transfers more heat. Both make the resistance of the gap smaller, so $k$ is larger than calculated. The second pane is still worth it: with $k$ = 2.3 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ instead of 5.96 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$, the heat flow rate drops by about 60 % at the same air temperatures.",
        "checkliste": [
          "I added the resistances at both surfaces and the glass and got 0.168 $\\frac{\\mathrm{K}}{\\mathrm{W}}$, also in the simulation.",
          "I calculated $k$ with its unit: about 6.0 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ for one pane and 1.3 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ for two panes.",
          "I named the air layer as the largest resistance (78 %).",
          "I explained the larger textbook value with radiation and convection in the gap and gave a reason why the second pane is still worth it."
        ]
      },
      {
        "id": "OHT-A02",
        "titel": "Pump or fan?",
        "source": "Beleg im Projekt",
        "bild": {
          "src": "06_waermedurchgang/en/abbildungen/aufgabe_kuehler.svg",
          "alt": "Steel wall of a cooler, 2 millimetres thick; on the left, warm cooling water flows, driven by a pump; on the right, a fan blows air against the wall; labels show alpha 1 equal to 250 and alpha 2 equal to 25 watts per square metre and kelvin and a thermal conductivity of 50 watts per metre and kelvin."
        },
        "text": "Imagine the cooler of a machine. Warm cooling water flows inside, and a fan blows air against the steel wall on the outside. The heat flow rate is not sufficient. You can turn up either the pump or the fan.\n\n**Given:**\n\n- steel wall, treated as a plane wall: 2 mm thick, $\\lambda$ = 50 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$, $A$ = 1 $\\mathrm{m}^2$\n- water side: $\\alpha_1$ = 250 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$\n- air side: $\\alpha_2$ = 25 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$\n- assumption: turning up the pump doubles $\\alpha_1$, turning up the fan doubles $\\alpha_2$\n- the temperatures of the water and the air stay the same\n\na) Calculate the three resistances and put them in order of size. Then predict which change has the larger effect.\nb) For each change, calculate by what percentage the heat flow rate rises. Check both in the \"Resistances\" simulation, using the case \"Wall between two fluids\". Side 1 is the water side here.\nc) Many coolers have fins. On which side of the wall do they belong, and why?",
        "denkanstoss": "The heat flow rate is $\\dot Q = \\frac{\\Delta T}{R_\\mathrm{th,tot}}$. Which of the three resistances makes up the largest part of the sum? For c): what do fins increase in $\\frac{1}{\\alpha \\cdot A}$?",
        "musterantwort": "a) Air side: $\\frac{1}{\\alpha_2 \\cdot A}$ = 0.0400 $\\frac{\\mathrm{K}}{\\mathrm{W}}$. Water side: $\\frac{1}{\\alpha_1 \\cdot A}$ = 0.0040 $\\frac{\\mathrm{K}}{\\mathrm{W}}$. Steel wall: $\\frac{L}{\\lambda \\cdot A}$ = 0.00004 $\\frac{\\mathrm{K}}{\\mathrm{W}}$. The air side makes up 91 % of the total resistance of 0.0440 $\\frac{\\mathrm{K}}{\\mathrm{W}}$. That is why the fan has the larger effect.\nb) The temperatures stay the same, so $\\frac{\\dot Q_\\mathrm{new}}{\\dot Q_\\mathrm{old}} = \\frac{R_\\mathrm{old}}{R_\\mathrm{new}}$. With the pump turned up, the total resistance drops to 0.0420 $\\frac{\\mathrm{K}}{\\mathrm{W}}$, and the heat flow rate rises by about 5 %. With the fan turned up, the total resistance drops to 0.0240 $\\frac{\\mathrm{K}}{\\mathrm{W}}$, and the heat flow rate rises by about 83 %. At 20 K, the simulation shows 454 W at first, then 476 W with the pump or 832 W with the fan.\nc) On the air side. There, $\\alpha$ is smaller than on the water side, and the resistance is the largest. Fins increase the area $A$ and so reduce exactly this resistance. On the water side, they have little effect: even if the resistance there disappeared completely, the heat flow rate would only rise by about 10 %.",
        "checkliste": [
          "I put the resistances in order: air side, water side, steel wall.",
          "I calculated that the heat flow rate rises by about 5 % with the pump and by about 83 % with the fan.",
          "I read the values 454 W, 476 W and 832 W at 20 K in the simulation.",
          "I explained that fins belong on the air side, because that is where they reduce the largest resistance."
        ]
      },
      {
        "id": "OHT-A03",
        "titel": "The vacuum flask falls to the floor",
        "source": "Beleg im Projekt",
        "bild": {
          "src": "06_waermedurchgang/en/abbildungen/aufgabe_thermoskanne.svg",
          "alt": "Section through a vacuum flask, next to it the side wall enlarged: tea at 90 degrees Celsius, steel wall, vacuum layer from a radius of 4.0 to 4.5 centimetres, second steel wall, indoor air at 20 degrees Celsius; the steel walls are each 0.5 millimetres thick, and the side wall is 0.25 metres long."
        },
        "text": "Imagine a vacuum flask filled with hot tea. Its side wall consists of two thin steel walls with almost no air between them. Assume the steady state and calculate only the side wall, i.e. a pipe of length $L$ = 0.25 m.\n\n**Given:**\n\n- tea: 90 °C, indoor air: 20 °C\n- vacuum layer: from $r_\\mathrm{i}$ = 4.0 cm to $r_\\mathrm{a}$ = 4.5 cm, $\\lambda$ = 0.002 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ (this includes radiation between the walls)\n- inner surface at $r_\\mathrm{i}$: $\\alpha_\\mathrm{i}$ = 200 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$\n- outer surface at $r_\\mathrm{a}$: $\\alpha_\\mathrm{a}$ = 10 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$\n- steel walls: each 0.5 mm thick, $\\lambda$ = 15 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$\n\na) Which resistances lie in series between the tea and the indoor air? Which quantity is the same for all of them? Explain why you can leave out the steel walls.\nb) Calculate the other three resistances, the heat flow rate and $k_\\mathrm{a}$, based on the outer surface area. What share of the total resistance does the vacuum layer have?\nc) The flask falls to the floor, and air gets in between the steel walls. Calculate with still air, $\\lambda$ = 0.0263 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$, and now neglect radiation. How do the heat flow rate and the temperature of the outer surface change? How do you notice the damage?",
        "denkanstoss": "The resistance of a layer in a pipe is $\\frac{\\ln(r_\\mathrm{a}/r_\\mathrm{i})}{2 \\pi \\cdot L \\cdot \\lambda}$, and the inner and outer surfaces each have their own area. You get the temperature of the outer surface from the heat flow rate and the last resistance before the indoor air.",
        "musterantwort": "a) These resistances are in series: convection from the tea to the wall, conduction in the inner steel wall, the vacuum layer, conduction in the outer steel wall, and convection from the wall to the indoor air. The same heat flow rate passes through all of them. The steel walls are thin and conduct heat well. Together, they have only about 0.001 $\\frac{\\mathrm{K}}{\\mathrm{W}}$, which is negligible compared with the other resistances.\nb) Inner surface: $\\frac{1}{\\alpha_\\mathrm{i} \\cdot 2 \\pi \\cdot r_\\mathrm{i} \\cdot L}$ = 0.08 $\\frac{\\mathrm{K}}{\\mathrm{W}}$. Vacuum layer: $\\frac{\\ln(r_\\mathrm{a}/r_\\mathrm{i})}{2 \\pi \\cdot L \\cdot \\lambda}$ = 37.5 $\\frac{\\mathrm{K}}{\\mathrm{W}}$. Outer surface: $\\frac{1}{\\alpha_\\mathrm{a} \\cdot 2 \\pi \\cdot r_\\mathrm{a} \\cdot L}$ = 1.41 $\\frac{\\mathrm{K}}{\\mathrm{W}}$. Together, this gives 39.0 $\\frac{\\mathrm{K}}{\\mathrm{W}}$, so $\\dot Q$ = 70 K divided by 39.0 $\\frac{\\mathrm{K}}{\\mathrm{W}}$ = 1.8 W. With $A_\\mathrm{a} = 2 \\pi \\cdot r_\\mathrm{a} \\cdot L$ = 0.0707 $\\mathrm{m}^2$, $k_\\mathrm{a} = \\frac{1}{R_\\mathrm{th,tot} \\cdot A_\\mathrm{a}}$ = 0.36 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$. The vacuum layer has 96 % of the total resistance.\nc) With air, the layer has only 2.85 $\\frac{\\mathrm{K}}{\\mathrm{W}}$, and the total resistance drops to about 4.3 $\\frac{\\mathrm{K}}{\\mathrm{W}}$. The heat flow rate rises from 1.8 W to about 16 W, i.e. to nine times the original value. The outer surface is warmer than the indoor air by $\\dot Q$ times 1.41 $\\frac{\\mathrm{K}}{\\mathrm{W}}$: about 22.5 °C before, about 43 °C now. You notice the damage because the flask becomes warm on the outside and the tea cools down much faster.",
        "checkliste": [
          "I named all resistances in series from the tea to the indoor air and said that the same heat flow rate passes through all of them.",
          "I explained why I can leave out the steel walls: they are thin, conduct heat well and have only about 0.001 $\\frac{\\mathrm{K}}{\\mathrm{W}}$.",
          "I calculated about 1.8 W and $k_\\mathrm{a}$ = 0.36 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ and named the vacuum layer as the largest resistance (96 %).",
          "I calculated about 16 W and about 43 °C at the outer surface for the damaged flask and explained how I notice the damage."
        ]
      }
    ]
  },
  "templates": {},
  "page": {
    "version": "0.1",
    "stand": "24.12.2026",
    "hinweis": "Draft · The learning text of this topic will follow. The knowledge check and the tasks are drafts: they may still contain errors and may change.",
    "titel": {
      "overview": "Overall heat transfer at a glance",
      "lernziele": "Learning objectives",
      "grundlagen": "Fundamentals",
      "problem": "Physical problem",
      "copilot": "What the simulations do",
      "ergebnisse": "How to read the results",
      "vertiefung": "In depth: Can insulation do harm?",
      "kernaussagen": "Key points"
    },
    "thema": {
      "nummer": 6,
      "titel": "Overall heat transfer",
      "kurz": "Overall heat transfer"
    },
    "texte": {
      "versuch_knopf": "Show explanation",
      "vertiefung_titel": "How the code calculates",
      "vertiefung_hinweis": "For anyone who wants to know more. You do not need this for the knowledge check.",
      "notizen_titel": "Notes & questions",
      "notizen_hinweis": "Write down what you want to remember or what is still unclear. Your notes are stored only in this browser, not on a server.",
      "notizen_knopf": "Discuss with AI",
      "anwenden_hinweis": "Write your own answer first. Then you can compare it with the model answer and the checklist.",
      "anwenden_knopf_ki": "Get feedback from an AI",
      "ki_hinweis": "The text is only copied to the clipboard. Paste it into an AI tool of your choice yourself and do not enter any personal data. AI answers can be wrong: check formulas and numbers against the lecture and the formula sheet.",
      "bearbeitungszeit": "Time needed: follows with the learning text"
    },
    "fehlvorstellungen": {
      "series_heat_flow": {
        "ziel": "OHT-H04",
        "text": "Overlooked that in series, the same heat flow rate passes through every layer"
      },
      "series_vs_parallel": {
        "ziel": "OHT-H06",
        "text": "Confused resistances in series with resistances in parallel"
      },
      "thickness_vs_resistance": {
        "ziel": "OHT-H03",
        "text": "Judged the resistance of a layer by its thickness without considering its thermal conductivity"
      },
      "gradient_vs_drop": {
        "ziel": "OHT-H05",
        "text": "Confused the steepest temperature profile with the largest temperature drop"
      },
      "outer_layer": {
        "ziel": "OHT-H05",
        "text": "Assumed that the position of a layer in a plane wall determines its resistance"
      },
      "surface_temperature": {
        "ziel": "OHT-H05",
        "text": "Misjudged how a larger α affects the temperature of the wall surface"
      },
      "small_resistance": {
        "ziel": "OHT-H05",
        "text": "Assumed that a small resistance in series determines the heat flow rate"
      },
      "parallel_total": {
        "ziel": "OHT-H06",
        "text": "Overestimated the total resistance of parallel paths"
      },
      "reference_area": {
        "ziel": "OHT-H07",
        "text": "Did not consider the reference area of the overall heat transfer coefficient of a pipe"
      },
      "insulation_always": {
        "ziel": "OHT-H10",
        "text": "Assumed that more insulation always reduces the heat flow rate"
      },
      "optimal_thickness": {
        "ziel": "OHT-H10",
        "text": "Assumed that there is a best insulation thickness for a thin pipe"
      },
      "model_limits": {
        "ziel": "OHT-H13",
        "text": "Overlooked the limits of the simulations"
      }
    },
    "selbstcheck": {
      "explain": "I can calculate the total resistance of a multilayer wall with convection on both sides.",
      "terms": "I can calculate k and the heat flow rate, also for a pipe with the correct reference area.",
      "reasoning": "I can predict from the resistances where the temperature falls most.",
      "oral": "I can explain which change affects the heat flow rate most."
    }
  },
  "quiz": {
    "questions": [
      {
        "id": "OHT-Q01",
        "kind": "Understanding",
        "source": "Beleg im Projekt",
        "nachlesen": [
          "OHT-H04"
        ],
        "text": "Imagine the wall of a house in winter: plaster on the inside, brick in the middle, insulation on the outside. The wall has reached the steady state. What is the same in all three layers?",
        "options": [
          "The temperature difference between the warm and the cold side of the layer",
          "The temperature gradient, i.e. how steeply the temperature falls in the layer",
          "The heat flow rate that passes through the layer from the inside to the outside",
          "The thermal resistance with which the layer opposes heat transfer"
        ],
        "why": [
          "Paths that lie side by side, i.e. in parallel, have the same temperature difference. In series, $\\Delta T = \\dot Q \\cdot R_\\mathrm{th}$ holds for each layer: the temperature falls most across the largest resistance.",
          "The heat flux is the same in all layers, but the thermal conductivity is not. In the insulation, with its small $\\lambda$, the temperature therefore falls much more steeply than in the brick.",
          "In the steady state, no layer stores heat. The heat that enters a layer is passed on to the next one. That is why $\\dot Q$ is the same in all layers. Further reading: Fundamentals (resistances in series).",
          "The resistance of a layer is $R_\\mathrm{th} = \\frac{L}{\\lambda \\cdot A}$. It depends on the thickness and the thermal conductivity of the layer and therefore differs from layer to layer."
        ],
        "correct": 2,
        "fehlvorstellungen": [
          "series_vs_parallel",
          "series_heat_flow",
          null,
          "series_heat_flow"
        ]
      },
      {
        "id": "OHT-Q02",
        "kind": "Understanding",
        "source": "Beleg im Projekt",
        "bild": {
          "src": "06_waermedurchgang/en/abbildungen/quiz_vier_schichten.svg",
          "alt": "Temperature profile in a wall with four layers, numbered 1 to 4 from left to right. The warm side is on the left, the cold side on the right. Layer 1 is the thinnest, layer 3 the thickest. In every layer, the temperature falls along a straight line, but with a different slope."
        },
        "nachlesen": [
          "OHT-H05"
        ],
        "text": "Imagine a wall with four layers. The picture shows its steady-state temperature profile; the thicknesses are drawn to scale. Which layer has the largest thermal resistance?",
        "options": [
          "Layer 1",
          "Layer 2",
          "Layer 3",
          "Layer 4"
        ],
        "why": [
          "The temperature falls most steeply in layer 1, so this layer has the smallest thermal conductivity. But because it is thin, the total temperature drop across it is smaller than across layer 2.",
          "The same heat flow rate passes through all layers. According to $\\Delta T = \\dot Q \\cdot R_\\mathrm{th}$, the layer with the largest temperature drop has the largest resistance, and this is layer 2. Further reading: Fundamentals (k and the temperature profile).",
          "Layer 3 is the thickest, but the temperature falls only slightly in it: its material conducts heat well. What counts for the resistance is $\\frac{L}{\\lambda \\cdot A}$, not the thickness alone.",
          "Layer 4 is on the cold side, but it has the smallest temperature drop of all. In a plane wall, the position of a layer does not change its resistance."
        ],
        "correct": 1,
        "fehlvorstellungen": [
          "gradient_vs_drop",
          null,
          "thickness_vs_resistance",
          "outer_layer"
        ]
      },
      {
        "id": "OHT-Q03",
        "kind": "Predicting",
        "source": "Beleg im Projekt",
        "nachlesen": [
          "OHT-H05"
        ],
        "text": "Imagine a room in winter. The heating keeps the indoor air at 21 °C; outside it is 0 °C. Now a fan blows indoor air against the outside wall of the room, which makes $\\alpha$ at the inner surface of the wall larger. How does the temperature of this inner surface change?",
        "options": [
          "It stays the same, because neither of the air temperatures changes.",
          "It falls, because more heat is transferred through the wall.",
          "It rises to 21 °C, because moving air warms the wall completely.",
          "It rises, because the resistance between indoor air and wall drops."
        ],
        "why": [
          "The air temperatures only set the total temperature difference. How it is divided between the inner surface, the wall and the outer surface depends on the resistances, and one of them is now smaller.",
          "The heat flow rate does become slightly larger. But between the inner surface and the outdoor air, no resistance has changed. For a larger heat flow rate, the inner surface then has to be warmer, not colder.",
          "The resistance between the indoor air and the wall becomes smaller, but not zero. For heat to be transferred through it, the inner surface has to stay colder than the indoor air.",
          "A larger $\\alpha$ makes $\\frac{1}{\\alpha \\cdot A}$ smaller. The temperature drop across this resistance becomes smaller, so the inner surface becomes warmer. Example: if $\\alpha$ rises from 8 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ to 20 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$, the inner surface of a 30 cm thick brick wall is at about 19 °C instead of 17 °C. Further reading: Fundamentals (k and the temperature profile)."
        ],
        "correct": 3,
        "fehlvorstellungen": [
          "surface_temperature",
          "surface_temperature",
          "surface_temperature",
          null
        ]
      },
      {
        "id": "OHT-Q04",
        "kind": "Applying",
        "source": "Beleg im Projekt",
        "nachlesen": [
          "OHT-H03",
          "OHT-H05",
          "OHT-EX01"
        ],
        "bild": {
          "src": "06_waermedurchgang/en/abbildungen/quiz_wand_daemmung.svg",
          "alt": "Section through the wall of a house with three layers, from the inside to the outside plaster, concrete and insulation, each labelled with its thermal conductivity; outside, the wind blows along the wall. The thicknesses are not to scale."
        },
        "text": "Imagine the wall of a house in winter: insulation with $\\lambda$ = 0.04 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ on the outside, then concrete with $\\lambda$ = 1.4 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$, and plaster with $\\lambda$ = 0.8 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ on the inside. Which change reduces the heat flow rate the most?",
        "options": [
          "The insulation becomes 1 cm thicker.",
          "The plaster on the inside becomes 2 cm thicker.",
          "The concrete layer becomes 15 cm thicker.",
          "The wind drops, and $\\alpha$ at the outer surface falls from 25 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ to 10 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$."
        ],
        "why": [
          "What counts is how much resistance is added. For 1 m² of wall, 1 cm of insulation adds $\\frac{L}{\\lambda \\cdot A}$ = 0.25 $\\frac{\\mathrm{K}}{\\mathrm{W}}$, more than any other change. You would need 35 cm of concrete for the same resistance. Further reading: Fundamentals (thermal resistance); Experiment 1.",
          "For 1 m² of wall, 2 cm of plaster add only 0.025 $\\frac{\\mathrm{K}}{\\mathrm{W}}$. 1 cm of insulation adds ten times as much, because its thermal conductivity is much smaller.",
          "The thermal conductivity of concrete is 35 times that of the insulation. For 1 m² of wall, 15 cm of concrete therefore add only 0.11 $\\frac{\\mathrm{K}}{\\mathrm{W}}$, less than half of what 1 cm of insulation adds.",
          "For 1 m² of wall, the resistance at the outer surface rises from 0.04 $\\frac{\\mathrm{K}}{\\mathrm{W}}$ to 0.10 $\\frac{\\mathrm{K}}{\\mathrm{W}}$. This adds only 0.06 $\\frac{\\mathrm{K}}{\\mathrm{W}}$, about a quarter of what 1 cm of insulation adds."
        ],
        "correct": 0,
        "fehlvorstellungen": [
          null,
          "thickness_vs_resistance",
          "thickness_vs_resistance",
          "small_resistance"
        ]
      },
      {
        "id": "OHT-Q05",
        "kind": "Applying",
        "source": "Beleg im Projekt",
        "nachlesen": [
          "OHT-H06",
          "OHT-EX03"
        ],
        "bild": {
          "src": "06_waermedurchgang/en/abbildungen/quiz_fenster_wand.svg",
          "alt": "Outside wall of a room with a window, seen from the inside; labels show the window with a thermal resistance of 0.30 kelvin per watt and the wall with 0.60 kelvin per watt."
        },
        "text": "Imagine the outside wall of a room with a window in it. Between the indoor air and the outdoor air, the window has a thermal resistance of 0.30 $\\frac{\\mathrm{K}}{\\mathrm{W}}$ and the wall next to it 0.60 $\\frac{\\mathrm{K}}{\\mathrm{W}}$. What is the total resistance of window and wall together?",
        "options": [
          "0.20 $\\frac{\\mathrm{K}}{\\mathrm{W}}$",
          "0.30 $\\frac{\\mathrm{K}}{\\mathrm{W}}$",
          "0.45 $\\frac{\\mathrm{K}}{\\mathrm{W}}$",
          "0.90 $\\frac{\\mathrm{K}}{\\mathrm{W}}$"
        ],
        "why": [
          "Window and wall lie side by side, so the heat flow rates add up. For a difference of 20 K, they are 67 W and 33 W, i.e. 100 W in total. The total resistance is therefore 20 K divided by 100 W, which is 0.20 $\\frac{\\mathrm{K}}{\\mathrm{W}}$. Further reading: Fundamentals (resistances in parallel); Experiment 3.",
          "This would be the total resistance if heat were transferred through the window only. The wall is a second path, so the total resistance is even smaller than that of the window.",
          "This is the mean value of the two resistances. But an additional path to the outside always makes the total resistance smaller than the smallest individual resistance.",
          "The sum applies to resistances in series, i.e. to layers one behind the other. Window and wall lie side by side: here, the reciprocals $\\frac{1}{R_\\mathrm{th}}$ add up."
        ],
        "correct": 0,
        "fehlvorstellungen": [
          null,
          "parallel_total",
          "parallel_total",
          "series_vs_parallel"
        ]
      },
      {
        "id": "OHT-Q06",
        "kind": "Understanding",
        "source": "Beleg im Projekt",
        "nachlesen": [
          "OHT-H07"
        ],
        "text": "Imagine a pipe with a thick wall: hot water flows inside, and there is air outside. You calculate the same overall heat transfer once with $k_\\mathrm{i}$, based on the inner surface area, and once with $k_\\mathrm{a}$, based on the outer surface area. What is true of the two values?",
        "options": [
          "Both are equal, because they belong to the same pipe.",
          "$k_\\mathrm{a}$ is larger, because the outer surface area is larger.",
          "$k_\\mathrm{i}$ is larger, because the inner surface area is smaller.",
          "$k_\\mathrm{i}$ is larger, because more heat is transferred at the inner surface."
        ],
        "why": [
          "Only the product $k \\cdot A$ is the same. The inner and outer surface areas of a pipe differ, so $k_\\mathrm{i}$ and $k_\\mathrm{a}$ differ too. For a plane wall, there is no such difference.",
          "It is the other way round: $k_\\mathrm{i} \\cdot A_\\mathrm{i} = k_\\mathrm{a} \\cdot A_\\mathrm{a}$. The smaller value belongs to the larger area; otherwise the heat flow rate would be larger at the outer surface than at the inner surface.",
          "Both values describe the same heat flow rate, so $k_\\mathrm{i} \\cdot A_\\mathrm{i} = k_\\mathrm{a} \\cdot A_\\mathrm{a}$. The larger value belongs to the smaller area. Example: with radii of 20 mm and 30 mm, $k_\\mathrm{i}$ is 1.5 times $k_\\mathrm{a}$. Further reading: Fundamentals (the pipe and its reference area).",
          "In the steady state, the heat flow rate is the same at the inner and at the outer surface. $k_\\mathrm{i}$ is larger only because the inner surface area is smaller."
        ],
        "correct": 2,
        "fehlvorstellungen": [
          "reference_area",
          "reference_area",
          null,
          "series_heat_flow"
        ]
      },
      {
        "id": "OHT-Q07",
        "kind": "Predicting",
        "source": "Beleg im Projekt",
        "nachlesen": [
          "OHT-H10"
        ],
        "bild": {
          "src": "06_waermedurchgang/en/abbildungen/quiz_rohr_daemmung.svg",
          "alt": "Cross-section of a thin copper pipe with a cold coolant and an outer radius of 4 millimetres, surrounded by several layers of insulation with a thermal conductivity of 0.05 watts per metre and kelvin; outside, still indoor air with alpha equal to 5 watts per square metre and kelvin."
        },
        "text": "Imagine a thin copper pipe that carries a cold coolant and has an outer radius of 4 mm. You add layer after layer of insulation with $\\lambda$ = 0.05 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$; in the still indoor air, $\\alpha$ at the outer surface is always 5 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$. Is there a best insulation thickness at which the pipe absorbs the least heat?",
        "options": [
          "No, the heat flow rate drops with every layer, even with the first one.",
          "No, the heat flow rate first rises and then keeps falling.",
          "Yes, when the insulation extends to the radius $\\frac{\\lambda}{\\alpha}$ = 10 mm.",
          "Yes, where the insulation and the outer surface have the same resistance."
        ],
        "why": [
          "This is true for a plane wall and for thick pipes. Here, the pipe radius of 4 mm is smaller than $\\frac{\\lambda}{\\alpha}$ = 10 mm: the first layers mainly increase the surface area, and the pipe absorbs more heat.",
          "With every layer, the resistance of the insulation grows. The resistance at the outer surface, however, drops because the surface area grows. The sum is smallest at the radius $\\frac{\\lambda}{\\alpha}$ = 10 mm: there, the pipe absorbs about 30 % more heat than without insulation. It only absorbs less than without insulation once the insulation is more than about 33 mm thick. Further reading: In depth.",
          "At the critical radius $\\frac{\\lambda}{\\alpha}$, the total resistance is smallest, not largest. This is where the pipe absorbs the most heat. It is the worst radius, not the best one.",
          "What counts for the heat flow rate is the sum of the two resistances. It has a minimum but no maximum: as the insulation becomes thicker and thicker, the sum keeps growing. Equal resistances have no special meaning here."
        ],
        "correct": 1,
        "fehlvorstellungen": [
          "insulation_always",
          null,
          "optimal_thickness",
          "optimal_thickness"
        ]
      },
      {
        "id": "OHT-Q08",
        "kind": "Model limits",
        "source": "Beleg im Projekt",
        "nachlesen": [
          "OHT-H11",
          "OHT-H13"
        ],
        "text": "Imagine you want to answer a question with the \"Resistances\" simulation. For which question is it **not** sufficient?",
        "options": [
          "By what percentage does the heat flow rate drop if a window pane is 10 mm thick instead of 4 mm?",
          "What share of the total resistance does a 24 cm thick brick wall with air on both sides have?",
          "What is the total resistance if window, wall and roof are parallel paths to the outside?",
          "How warm does the outer surface of a house wall become when the sun shines on it on a winter day?"
        ],
        "why": [
          "This is the case \"Wall between two fluids\". With $\\lambda$ = 1.4 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$, $\\alpha_1$ = 8 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ and $\\alpha_2$ = 25 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$, you read 119 W and 116 W, so the drop is only about 2.5 %. This percentage holds for any temperature difference.",
          "The simulation shows all three resistances and their sum. With $\\lambda$ = 0.6 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$, $\\alpha_1$ = 8 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ and $\\alpha_2$ = 25 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$, it is 0.40 of 0.565 $\\frac{\\mathrm{K}}{\\mathrm{W}}$, i.e. 71 %.",
          "The case \"Own values, in parallel\" is made for this. You set the three resistances and read the total resistance.",
          "\"Resistances\" only shows resistances and the heat flow rate at 20 K, but no temperatures in the wall. The sun is not included either. For this, you need the \"House wall\" simulation: with the default values, the outer surface reaches about 14 °C, even though the air is only at 5 °C. Further reading: Problem and assumptions of the simulations."
        ],
        "correct": 3,
        "fehlvorstellungen": [
          "model_limits",
          "model_limits",
          "model_limits",
          null
        ]
      }
    ],
    "version": 280217989891956,
    "sourceVersion": "0.1"
  },
  "fallbacks": []
}};
