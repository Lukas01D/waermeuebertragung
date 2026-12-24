window.WUE_LOCALES ||= {};
window.WUE_LOCALES["T05"] = {en:{
  "lesson": {
    "id": "T05",
    "chapter": "05_waermequellen",
    "track": "core",
    "title": "Heat generation",
    "shortTitle": "Heat generation",
    "number": 5,
    "markdown": "> **Text to follow.** The text on “Overview” is still being written.\n\n> **Text to follow.** The list of terms is still being written."
  },
  "simulations": [
    {
      "model": "quelle_fest",
      "name": "Wall with heat generation, fixed surface temperatures",
      "shortName": "Fixed surfaces",
      "original": "Only Conduction.txt",
      "subtitle": "wall 100 mm thick",
      "source": "Beleg im Projekt",
      "python": "05_waermequellen/quelle_fest.py",
      "notebook": "05_waermequellen/quelle_fest.ipynb",
      "readingHint": "The black dot shows the highest temperature in the wall.",
      "intro": "How it calculates: equation for the temperature profile (analytical solution).\n\n$$T(x) = -\\frac{\\dot q_\\mathrm{KV}}{2 \\cdot \\lambda} \\cdot x^2 + C_1 \\cdot x + C_2$$",
      "parameters": "| Slider | Meaning | Range | Default |\n|---|---|---|---|\n| $\\dot q_\\mathrm{KV}$ | Heat generation per volume | 0 to 200 000 $\\frac{\\mathrm{W}}{\\mathrm{m}^3}$ | 200 000 $\\frac{\\mathrm{W}}{\\mathrm{m}^3}$ |\n| $\\lambda$ | Thermal conductivity | 2 to 20 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ | 15 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ |\n| $T_{\\mathrm{W},1}$ | Left surface | 0 to 120 °C | 20 °C |\n| $T_{\\mathrm{W},2}$ | Right surface | 0 to 120 °C | 20 °C |",
      "units": "| Symbol | Quantity | Unit | Name in the code |\n|---|---|---|---|\n| $\\dot q_\\mathrm{KV}$ | Heat generation per volume | $\\frac{\\mathrm{W}}{\\mathrm{m}^3}$ | `qdot = q''/0,002 m` |\n| $\\lambda$ | Thermal conductivity | $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ | `k` |\n| $T_{\\mathrm{W},1}$ | Left surface | °C | `Ts1` |\n| $T_{\\mathrm{W},2}$ | Right surface | °C | `Ts2` |",
      "mathParts": [
        {
          "id": "GEN-M01",
          "markdown": "> **Text to follow.** The explanation of the calculation is still being written."
        }
      ],
      "math": "> **Text to follow.** The explanation of the calculation is still being written.",
      "experiments": [
        {
          "id": "GEN-EX01",
          "markdown": "### Experiment 1 · Poorer conductor\n\n**Imagine:** A block carrying electric current, cooled by water outside.\n\n- **Simulation:** Fixed surfaces\n- **What you change:** $\\lambda$: 15 → 5 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$\n- **What do you expect?** What changes: the temperature inside, the heat released, or both?",
          "aufloesung": "| | Start | Changed |\n|---|---|---|\n| $\\lambda$ in $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ | 15 | 5 |\n| Highest temperature in °C | 36.7 | 70.0 |\n| Position of the highest temperature in mm | 0.000 | 0.000 |\n| Released to the left in $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ | 10,000 | 10,000 |\n| Released to the right in $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ | 10,000 | 10,000 |\n\n> **Text to follow.** The explanation of experiment 1 is still being written.",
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
          "markdown": "### Experiment 2 · One side warmer\n\n**Imagine:** The same block, cooled less well on the right.\n\n- **Simulation:** Fixed surfaces\n- **What you change:** (1) $T_{\\mathrm{W},2}$ = 60 °C; (2) $T_{\\mathrm{W},2}$ = 120 °C\n- **What do you expect?** Is a difference of 40 K enough for the right side to take up heat? And 100 K?",
          "aufloesung": "| | Start | Changed 1 | Changed 2 |\n|---|---|---|---|\n| $T_{\\mathrm{W},2}$ in °C | 20 | 60 | 120 |\n| Highest temperature in °C | 36.7 | 62.7 | 120.0 |\n| Position of the highest temperature in mm | 0.000 | 30.0 | 50.0 |\n| Released to the left in $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ | 10,000 | 16,000 | 25,000 |\n| Released to the right in $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ | 10,000 | 4000 | −5000 |\n\n> **Text to follow.** The explanation of experiment 2 is still being written.",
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
      ],
      "notTranslated": false
    },
    {
      "model": "quelle_konvektion",
      "name": "Wall with heat generation, cooled by air",
      "shortName": "Cooled by air",
      "original": "Conduction and convection.txt",
      "subtitle": "air at 15 °C on both sides",
      "source": "Beleg im Projekt",
      "python": "05_waermequellen/quelle_konvektion.py",
      "notebook": "05_waermequellen/quelle_konvektion.ipynb",
      "readingHint": "The dotted line is the air and the black dot the highest temperature in the middle of the wall.",
      "intro": "How it calculates: balance at the surface and equation for the profile (analytical solution).\n\n$$T_\\mathrm{W} = T_\\infty + \\frac{\\dot q_\\mathrm{KV} \\cdot L}{2 \\cdot \\alpha}$$\n\n$$T_\\mathrm{max} - T_\\mathrm{W} = \\frac{\\dot q_\\mathrm{KV} \\cdot L^2}{8 \\cdot \\lambda}$$",
      "parameters": "| Slider | Meaning | Range | Default |\n|---|---|---|---|\n| $\\dot q_\\mathrm{KV}$ | Heat generation per volume | 0 to 100 000 $\\frac{\\mathrm{W}}{\\mathrm{m}^3}$ | 12 500 $\\frac{\\mathrm{W}}{\\mathrm{m}^3}$ |\n| $\\lambda$ | Thermal conductivity | 0.2 to 1.4 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ | 1.4 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ |\n| $\\alpha$ | Heat transfer coefficient | 10 to 40 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ | 10 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ |",
      "units": "| Symbol | Quantity | Unit | Name in the code |\n|---|---|---|---|\n| $\\dot q_\\mathrm{KV}$ | Heat generation per volume | $\\frac{\\mathrm{W}}{\\mathrm{m}^3}$ | `qdot = q''/0,002 m` |\n| $\\lambda$ | Thermal conductivity | $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ | `k` |\n| $\\alpha$ | Heat transfer coefficient | $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ | `h` |",
      "mathParts": [
        {
          "id": "GEN-M02",
          "markdown": "> **Text to follow.** The explanation of the calculation is still being written."
        }
      ],
      "math": "> **Text to follow.** The explanation of the calculation is still being written.",
      "experiments": [
        {
          "id": "GEN-EX03",
          "markdown": "### Experiment 3 · Stronger cooling\n\n**Imagine:** A reacting layer, then a fan is switched on.\n\n- **Simulation:** Cooled by air\n- **What you change:** $\\alpha$: 10 → 40 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$\n- **What do you expect?** Does the difference between middle and surface become smaller?",
          "aufloesung": "| | Start | Changed |\n|---|---|---|\n| $\\alpha$ in $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ | 10 | 40 |\n| Surface in °C | 77.5 | 30.6 |\n| Highest temperature in °C | 88.7 | 41.8 |\n| Middle minus surface in K | 11.2 | 11.2 |\n| Released per side in $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ | 625.0 | 625.0 |\n\n> **Text to follow.** The explanation of experiment 3 is still being written.",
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
          "markdown": "### Experiment 4 · Poorer conductor\n\n**Imagine:** The same layer in a material that conducts less well.\n\n- **Simulation:** Cooled by air\n- **What you change:** $\\lambda$: 1.4 → 0.2 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$\n- **What do you expect?** What changes at the surface, what in the middle?",
          "aufloesung": "| | Start | Changed |\n|---|---|---|\n| $\\lambda$ in $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ | 1.4 | 0.2 |\n| Surface in °C | 77.5 | 77.5 |\n| Highest temperature in °C | 88.7 | 155.6 |\n| Middle minus surface in K | 11.2 | 78.1 |\n| Released per side in $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ | 625.0 | 625.0 |\n\n> **Text to follow.** The explanation of experiment 4 is still being written.",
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
          "markdown": "### Experiment 5 · Twice the heat generation\n\n**Imagine:** The same layer, the reaction runs twice as fast.\n\n- **Simulation:** Cooled by air\n- **What you change:** $\\dot q_\\mathrm{KV}$: 12500 → 25000 $\\frac{\\mathrm{W}}{\\mathrm{m}^3}$\n- **What do you expect?** How warm does the surface get?",
          "aufloesung": "| | Start | Changed |\n|---|---|---|\n| $\\dot q_\\mathrm{KV}$ in $\\frac{\\mathrm{W}}{\\mathrm{m}^3}$ | 12 500 | 25 000 |\n| Surface in °C | 77.5 | 140.0 |\n| Highest temperature in °C | 88.7 | 162.3 |\n| Middle minus surface in K | 11.2 | 22.3 |\n| Released per side in $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ | 625.0 | 1250 |\n\n> **Text to follow.** The explanation of experiment 5 is still being written.",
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
      "title": "Heat generation at a glance",
      "blocks": [
        {
          "id": "GEN-H01",
          "markdown": "> **Text to follow.** The text on “Overview” is still being written."
        },
        {
          "id": "GEN-H02",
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
            "id": "GEN-LZ01",
            "markdown": "**After completing this topic, you will be able to …**\n\n1. set up the energy balance of a body with a heat source.\n2. explain why the temperature profile is curved and where the highest temperature occurs.\n3. select and state the boundary conditions for a problem.\n4. calculate the surface temperature and the highest temperature.\n\n> **Draft.** The learning objectives may still change."
          },
          {
            "id": "GEN-VF01",
            "markdown": "**Something to think about first**\n\n- Heat is generated inside a plate, and both surfaces are equally warm: where is it warmest?\n- The cooling outside becomes twice as good: does the temperature in the middle drop to half?"
          }
        ]
      },
      {
        "id": "grundlagen",
        "title": "Fundamentals",
        "blocks": [
          {
            "id": "GEN-H03",
            "markdown": "### Energy balance with a heat source\n\n> **Text to follow.** The text on “Energy balance with a heat source” is still being written.\n\n$$\\dot Q_\\mathrm{out} = \\dot Q_\\mathrm{in} + \\dot Q_\\mathrm{KV}$$\n\n![Energy balance with a heat source](05_waermequellen/en/abbildungen/skizze_bilanz_quelle.svg)"
          },
          {
            "id": "GEN-H04",
            "markdown": "### Why the profile is curved\n\n> **Text to follow.** The text on “Why the profile is curved” is still being written.\n\n$$T_\\mathrm{max} - T_\\mathrm{W} = \\frac{\\dot q_\\mathrm{KV} \\cdot (L/2)^2}{2 \\cdot \\lambda}$$\n\n![Wall without and with a heat source](05_waermequellen/en/abbildungen/skizze_ohne_mit_quelle.svg)"
          },
          {
            "id": "GEN-H05",
            "markdown": "### Three kinds of boundary conditions\n\n> **Text to follow.** The text on “Three kinds of boundary conditions” is still being written.\n\n$$-\\lambda \\cdot \\frac{\\mathrm{d}T}{\\mathrm{d}x} = \\alpha \\cdot (T_\\mathrm{W} - T_\\infty)$$\n\n![Three kinds of boundary conditions](05_waermequellen/en/abbildungen/skizze_raender.svg)"
          },
          {
            "id": "GEN-H06",
            "markdown": "### Surfaces at different temperatures\n\n> **Text to follow.** The text on “Surfaces at different temperatures” is still being written.\n\n![Wall with a source, surfaces at different temperatures](05_waermequellen/en/abbildungen/skizze_verschieden_warm.svg)"
          },
          {
            "id": "GEN-H07",
            "markdown": "### Cooled by a fluid\n\n> **Text to follow.** The text on “Cooled by a fluid” is still being written.\n\n$$T_\\mathrm{W} = T_\\infty + \\frac{\\dot q_\\mathrm{KV} \\cdot L/2}{\\alpha}$$\n\n![Wall with a source, air-cooled on both sides](05_waermequellen/en/abbildungen/skizze_fluid.svg)"
          },
          {
            "id": "GEN-H08",
            "markdown": "> **Text to follow.** The text on “Common misconception” is still being written."
          },
          {
            "id": "GEN-H09",
            "markdown": "> **Text to follow.** The text on “Example” is still being written."
          }
        ]
      },
      {
        "id": "vertiefung",
        "title": "In depth: Heat generation in a wire",
        "blocks": [
          {
            "id": "GEN-H10",
            "markdown": "> **Text to follow.** The text on “In depth: Heat generation in a wire” is still being written.\n\n$$T_\\mathrm{max} - T_\\mathrm{W} = \\frac{\\dot q_\\mathrm{KV} \\cdot R^2}{4 \\cdot \\lambda}$$\n\n![Wall and wire with the same heat source](05_waermequellen/en/abbildungen/skizze_draht.svg)"
          }
        ]
      },
      {
        "id": "problem",
        "title": "Physical problem",
        "blocks": [
          {
            "id": "GEN-H11",
            "markdown": "> **Text to follow.** The text on “Physical problem” is still being written."
          },
          {
            "id": "GEN-H13",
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
            "id": "GEN-H16",
            "markdown": "| Simulation | How it calculates | What you can change | What you see |\n|---|---|---|---|\n| **Fixed surfaces** | equation for the temperature profile (analytical solution) | $\\dot q_\\mathrm{KV}$, $\\lambda$, $T_{\\mathrm{W},1}$, $T_{\\mathrm{W},2}$ | temperature over position, highest temperature, heat released left and right |\n| **Cooled by air** | balance at the surface and equation for the profile (analytical solution) | $\\dot q_\\mathrm{KV}$, $\\lambda$, $\\alpha$ | temperature over position, temperature in the middle and at the surface |"
          }
        ]
      },
      {
        "id": "ergebnisse",
        "title": "How to read the results",
        "blocks": [
          {
            "id": "GEN-H14",
            "markdown": "> **Text to follow.** The text on “How to read the results” is still being written."
          }
        ]
      },
      {
        "id": "kernaussagen",
        "title": "Key points",
        "blocks": [
          {
            "id": "GEN-H15",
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
        "id": "GEN-A01",
        "titel": "A copper bar carrying a current",
        "source": "Beleg im Projekt",
        "bild": {
          "src": "05_waermequellen/en/abbildungen/aufgabe_kupferstab.svg",
          "alt": "Cross-section of a flat copper bar of width b on a cooling plate. The electric current I flows into the plane of the picture, and air with T infinity and alpha flows over the top surface. The x axis points upwards, with x equal to 0 at the bottom surface and x equal to h at the top surface. Not to scale."
        },
        "text": "Imagine a flat copper bar lying on a cooling plate. Air flows over its top surface. At time $t$ = 0, you switch on an electric current that generates heat uniformly throughout the bar. You want to calculate the temperature in the bar, so you first write down the complete problem. You do not have to solve it.\n\n**Given:**\n\n- bar: height $h$, width $b$, very long; $x$ runs from the bottom surface ($x$ = 0) to the top surface ($x$ = $h$)\n- copper: $\\lambda$, $\\rho$ and $c_p$, uniform and constant in time\n- electric current $I$, electrical resistance per volume $r_\\mathrm{el}$ in $\\frac{\\mathrm{Ω}}{\\mathrm{m}^3}$\n- bottom surface: always held at $T_0$\n- top surface: air with $T_\\infty$ and $\\alpha$\n- before the current is switched on, everything is at the same temperature: the whole bar is at $T_0$, and $T_\\infty$ is equal to $T_0$\n\na) Which assumption do you need so that the temperature depends only on $x$ and $t$? State the heat generation per volume $\\dot q_\\mathrm{KV}$ and check its unit.\nb) Set up the heat conduction equation for the temperature $T(x, t)$ in the bar. Say what each term means.\nc) State all the conditions you need to solve it. How do you check the sign at the top surface? Which condition do you no longer need if you are only looking for the steady state?",
        "denkanstoss": "The heat conduction equation is the energy balance of a small piece of the bar: stored heat = heat conduction + heat generation. You can find it in Lecture 02 (Heat conduction). You need one condition for time and two for position. For the sign: imagine that the top surface is warmer than the air. Does the temperature in the bar then rise or fall towards the top?",
        "musterantwort": "a) The width $b$ is much larger than the height $h$, and the bar is very long. Heat is then transferred almost only upwards and downwards, and the temperature depends only on $x$ and $t$. The heat generation per volume is $\\dot q_\\mathrm{KV} = I^2 \\cdot r_\\mathrm{el}$. Its unit is $\\mathrm{A}^2 \\cdot \\frac{\\mathrm{Ω}}{\\mathrm{m}^3} = \\frac{\\mathrm{W}}{\\mathrm{m}^3}$, i.e. power per volume.\nb) $\\rho \\cdot c_p \\cdot \\frac{\\partial T}{\\partial t} = \\lambda \\cdot \\frac{\\partial^2 T}{\\partial x^2} + \\dot q_\\mathrm{KV}$. The left-hand side is the heat stored in a small piece. The first term on the right is how much more heat the piece receives by conduction than it passes on; the second is the heat that the current generates in it. Each term is a power per volume.\nc) You need one initial condition and two boundary conditions:\n\n- start: $T(x, t = 0) = T_0$ in the whole bar\n- bottom surface, $x$ = 0: $T = T_0$, the temperature is prescribed\n- top surface, $x$ = $h$: $-\\lambda \\cdot \\frac{\\partial T}{\\partial x} = \\alpha \\cdot (T - T_\\infty)$, heat conduction in the bar = heat transfer to the air\n\nChecking the sign: if the top surface is warmer than the air, it releases heat upwards. The temperature in the bar then falls towards the top, so $\\frac{\\partial T}{\\partial x}$ is negative and the left-hand side is positive. On the right, $T - T_\\infty$ is positive too, so the sign is correct. In the steady state, $\\frac{\\partial T}{\\partial t}$ = 0, and the initial condition is no longer needed. You still need both boundary conditions.",
        "checkliste": [
          "I stated the assumption: the bar is much wider than it is high and very long, so one direction is enough.",
          "I stated $\\dot q_\\mathrm{KV} = I^2 \\cdot r_\\mathrm{el}$ and checked the unit $\\frac{\\mathrm{W}}{\\mathrm{m}^3}$.",
          "I set up the equation with storage, heat conduction and heat generation and explained each term.",
          "I stated one initial condition and two boundary conditions: the temperature at the bottom and the heat transfer to the air at the top.",
          "I checked the sign at the top with an example and said that the initial condition is not needed in the steady state."
        ]
      },
      {
        "id": "GEN-A02",
        "titel": "How long does the heated pipe have to be?",
        "source": "Beleg im Projekt",
        "bild": {
          "src": "05_waermequellen/en/abbildungen/aufgabe_heizrohr.svg",
          "alt": "Longitudinal section of a pipe with an inner diameter of 20 mm and an outer diameter of 30 mm and perfect insulation around the outside. The heat source of 5 000 000 watts per cubic metre is drawn in the pipe wall. Water flows through the pipe at 0.05 kilograms per second, entering at 15 degrees Celsius and leaving at 45 degrees Celsius. The length is to be found."
        },
        "text": "Imagine a stainless steel pipe with water flowing through it. The pipe is heated electrically: heat is generated uniformly in the pipe wall. The outside of the pipe is perfectly insulated. Assume the steady state.\n\n**Given:**\n\n- inner diameter: 20 mm, outer diameter: 30 mm\n- heat generation per volume in the pipe wall: $\\dot q_\\mathrm{KV}$ = 5 000 000 $\\frac{\\mathrm{W}}{\\mathrm{m}^3}$\n- mass flow rate of the water: $\\dot m$ = 0.05 $\\frac{\\mathrm{kg}}{\\mathrm{s}}$, $c_p$ = 4200 $\\frac{\\mathrm{J}}{\\mathrm{kg}\\cdot\\mathrm{K}}$\n- water at the inlet: 15 °C, at the outlet: 45 °C\n\na) At what rate is heat generated in each metre of pipe? State the unit.\nb) How long does the pipe have to be?\nc) Neither $\\lambda$ of the steel nor $\\alpha$ between the pipe and the water appears in your calculation. Why not? And where is the pipe wall warmer, at its inner or its outer surface?",
        "denkanstoss": "In which part of the cross-section is the heat generated, in the pipe wall or in the water? And where can the heat go if the outside of the pipe is perfectly insulated?",
        "musterantwort": "a) Heat is only generated in the pipe wall. Its cross-sectional area is $\\frac{\\pi}{4} \\cdot (0.030^2 - 0.020^2)\\ \\mathrm{m}^2$ = $3.93 \\cdot 10^{-4}\\ \\mathrm{m}^2$. Multiplied by $\\dot q_\\mathrm{KV}$, this gives 1963 $\\frac{\\mathrm{W}}{\\mathrm{m}}$, i.e. around 2 kW per metre of pipe.\nb) The water absorbs $\\dot m \\cdot c_p \\cdot (T_\\mathrm{out} - T_\\mathrm{in})$ = 0.05 $\\frac{\\mathrm{kg}}{\\mathrm{s}}$ · 4200 $\\frac{\\mathrm{J}}{\\mathrm{kg}\\cdot\\mathrm{K}}$ · 30 K = 6300 W. The length is 6300 W divided by 1963 $\\frac{\\mathrm{W}}{\\mathrm{m}}$, i.e. 3.2 m.\nc) The energy balance is enough to find the length. In the steady state, the pipe wall does not store any additional heat, and it cannot release any to the outside. All the heat that is generated therefore goes into the water, no matter how well the steel conducts and how large $\\alpha$ is. These two only determine how warm the pipe wall becomes: $\\alpha$ sets the difference between the water and the inner surface, $\\lambda$ the difference within the pipe wall. The outer surface is warmer: heat is transferred inwards to the water, i.e. from warm to cold. With $\\lambda$ = 15 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$, the outer surface is about 5 K warmer than the inner surface.",
        "checkliste": [
          "I used the cross-sectional area of the pipe wall, not that of the water, and obtained about 1960 $\\frac{\\mathrm{W}}{\\mathrm{m}}$.",
          "I calculated that the water absorbs 6300 W and that the pipe has to be about 3.2 m long.",
          "I used the balance to explain why $\\lambda$ and $\\alpha$ do not appear: in the steady state, all the heat that is generated goes into the water.",
          "I explained that the pipe wall is warmer on the outside, at the insulation, than on the inside, at the water."
        ]
      },
      {
        "id": "GEN-A03",
        "titel": "One battery cell and a whole block",
        "source": "Beleg im Projekt",
        "bild": {
          "src": "05_waermequellen/en/abbildungen/aufgabe_akku.svg",
          "alt": "Left: a single battery cell, 65 mm long with a radius of 9 mm, in which 1 watt of heat is generated. Right: a block of many cells, 10 cm thick, with 62 500 watts per cubic metre. Air at 15 degrees Celsius flows past both on both sides; alpha is 10 watts per square metre and kelvin."
        },
        "text": "Imagine a cylindrical battery cell like the ones in power tools. While it discharges, 1 W of heat is generated in it. On its own in air, it only becomes slightly warm. Now many of these cells stand close together and form a block that is 10 cm thick. Assume the steady state and neglect radiation.\n\n**Given:**\n\n- cell: radius $R$ = 9 mm, 65 mm long; heat is generated uniformly and released only through the curved surface\n- block: plane wall, 10 cm thick, with $\\dot q_\\mathrm{KV}$ = 62 500 $\\frac{\\mathrm{W}}{\\mathrm{m}^3}$, cooled by air on both sides\n- cell and block: $\\lambda$ = 1.0 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ (assumption)\n- air: 15 °C, $\\alpha$ = 10 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$\n\na) Calculate the heat generation per volume of the single cell. How warm do its surface and its centre become?\nb) First predict how warm the block becomes. Then calculate the temperatures of the surface and the middle and check both values in the \"Cooled by air\" simulation (enter the heat generation as 62500, without a thousands separator). After that, set $\\alpha$ = 40 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$: what does the stronger cooling improve, and what does it not improve?\nc) Name at least two assumptions of the calculation that are questionable for the block. Do they make the calculated temperature too high or too low?",
        "denkanstoss": "For the surface of the cell, the balance is enough: 1 W is released to the air through the curved surface. For the centre, $T_\\mathrm{max} - T_\\mathrm{W} = \\frac{\\dot q_\\mathrm{KV} \\cdot R^2}{4 \\cdot \\lambda}$. For the block, which thickness counts for the path from the middle? For c): by which paths does a hot body release heat?",
        "musterantwort": "a) The volume of the cell is $\\pi \\cdot R^2$ · 0.065 m = $1.65 \\cdot 10^{-5}\\ \\mathrm{m}^3$. 1 W divided by this volume is about 60 500 $\\frac{\\mathrm{W}}{\\mathrm{m}^3}$. The area of the curved surface is $2 \\pi \\cdot R$ · 0.065 m = 0.00368 $\\mathrm{m}^2$. According to Newton's law of cooling, the surface is $\\frac{\\dot Q}{\\alpha \\cdot A}$ = 27 K warmer than the air, i.e. at 42 °C. The centre is only 1.2 K warmer, i.e. at about 43 °C.\nb) The heat from half of the block has to leave on each side: $\\dot q_\\mathrm{KV} \\cdot L/2$ = 3125 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$. The surface is therefore 312.5 K warmer than the air, i.e. at 327.5 °C. The middle is another $\\frac{\\dot q_\\mathrm{KV} \\cdot (L/2)^2}{2 \\cdot \\lambda}$ = 78.1 K warmer, which gives 405.6 °C. The simulation shows the same values. The heat generation per volume is almost the same as in the cell; it is only rounded to a step of the slider in the simulation. But the block has about 11 times as much volume for each square metre of surface.\nWith $\\alpha$ = 40 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$, the surface drops to 93.1 °C and the middle to 171.2 °C. The stronger cooling only reduces the difference between the air and the surface. The middle also becomes cooler, but it stays 78.1 K warmer than the surface. A thinner block, a material with a larger $\\lambda$ or cooling between the cells would help here, for example.\nc) For example:\n\n- Radiation is missing. At this temperature, the block emits a lot of heat, so the calculated temperature is too high. With $\\varepsilon$ = 0.9 and surroundings at 15 °C, it would be about 169 °C at the surface and 247 °C in the middle.\n- The block has gaps between the cylindrical cells. Less heat is therefore generated per volume, at most about 55 000 $\\frac{\\mathrm{W}}{\\mathrm{m}^3}$. This makes the calculated temperature too high. But the air in the gaps conducts heat poorly, so the middle becomes warmer than calculated.\n- The block also releases heat through its other sides. This also makes the calculated temperature too high.\n- The calculation assumes the steady state. But the block needs several hours to become this hot. If the cells are discharged before then, the calculated temperature is too high.\n\nEven with radiation, the block would be much hotter than a single cell in the steady state.",
        "checkliste": [
          "For the cell, I calculated about 60 500 $\\frac{\\mathrm{W}}{\\mathrm{m}^3}$ and about 42 °C at the surface and 43 °C in the centre.",
          "For the block, I used half the thickness and obtained 327.5 °C and 405.6 °C, also in the simulation.",
          "I explained that a larger $\\alpha$ only reduces the difference between the air and the surface and that the middle stays 78.1 K warmer than the surface.",
          "I named at least two assumptions, including the missing radiation, and said in which direction they shift the result."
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
      "overview": "Heat generation at a glance",
      "lernziele": "Learning objectives",
      "grundlagen": "Fundamentals",
      "problem": "Physical problem",
      "copilot": "What the simulations do",
      "ergebnisse": "How to read the results",
      "vertiefung": "In depth: Heat generation in a wire",
      "kernaussagen": "Key points"
    },
    "thema": {
      "nummer": 5,
      "titel": "Heat generation",
      "kurz": "Heat generation"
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
      "steady_no_heatflow": {
        "ziel": "GEN-H03",
        "text": "Confused \"steady state\" with \"no heat transfer\""
      },
      "source_never_steady": {
        "ziel": "GEN-H03",
        "text": "Assumed that a body with heat generation keeps getting warmer"
      },
      "source_vs_storage": {
        "ziel": "GEN-H03",
        "text": "Confused generated heat with stored heat"
      },
      "wall_without_source": {
        "ziel": "GEN-H04",
        "text": "Treated a wall with heat generation like a wall without it"
      },
      "source_in_middle": {
        "ziel": "GEN-H04",
        "text": "Assumed that heat is generated only in the middle"
      },
      "hottest_at_surface": {
        "ziel": "GEN-H04",
        "text": "Expected the highest temperature at the surface instead of inside"
      },
      "thickness_squared": {
        "ziel": "GEN-H04",
        "text": "Overlooked that the temperature difference in the wall depends on the square of the thickness"
      },
      "half_thickness": {
        "ziel": "GEN-H04",
        "text": "Used the full wall thickness instead of half of it"
      },
      "adiabatic_boundary": {
        "ziel": "GEN-H05",
        "text": "Overlooked that at a perfectly insulated boundary, the temperature gradient is zero, not the change in temperature"
      },
      "surface_vs_air": {
        "ziel": "GEN-H07",
        "text": "Assumed that the surface is only as warm as the air next to it"
      },
      "equal_split": {
        "ziel": "GEN-H06",
        "text": "Assumed that the wall always releases the same amount of heat on both sides"
      },
      "warmer_side": {
        "ziel": "GEN-H06",
        "text": "Assumed that the warmer surface releases more heat"
      },
      "conductivity_vs_surface": {
        "ziel": "GEN-H07",
        "text": "Assumed that the thermal conductivity changes the temperature of the surface"
      },
      "model_limits": {
        "ziel": "GEN-H13",
        "text": "Overlooked the limits of the simulations"
      }
    },
    "selbstcheck": {
      "explain": "I can set up the energy balance of a body with a heat source.",
      "terms": "I can explain why the temperature profile is curved and where the highest temperature occurs.",
      "reasoning": "I can select and state the boundary conditions for a problem.",
      "oral": "I can calculate the surface temperature and the highest temperature."
    }
  },
  "quiz": {
    "questions": [
      {
        "id": "GEN-Q01",
        "kind": "Understanding",
        "source": "Beleg im Projekt",
        "nachlesen": [
          "GEN-H03"
        ],
        "text": "Imagine a metal rod that has been carrying the same electric current for many hours. Heat is generated throughout the rod, and air at a constant temperature flows past it. What is the heat flow rate from the rod to its surroundings now?",
        "options": [
          "Zero, because no more heat is transferred once the steady state is reached.",
          "Less than the rate of heat generation, because the rod keeps getting warmer.",
          "Equal to the rate of heat generation, because the rod no longer gets warmer.",
          "More than the rate of heat generation, because stored heat is released as well."
        ],
        "why": [
          "Steady state only means that the temperatures no longer change. The current keeps generating heat in the rod. If the rod did not release this heat, it would become warmer again.",
          "This is only true at the beginning. The warmer the rod becomes, the more heat it releases. After many hours, it releases exactly as much heat as is generated in it, and its temperature no longer rises.",
          "In the steady state, the stored heat no longer changes. No heat is supplied from outside, so all that remains of the energy balance is $\\dot Q_\\mathrm{out} = \\dot Q_\\mathrm{KV}$: the rod releases exactly the heat that is generated in it. Further reading: Fundamentals (energy balance with a heat source).",
          "The rod only releases stored heat when it cools down. Here, its temperature stays the same, so the stored heat stays the same too."
        ],
        "correct": 2,
        "fehlvorstellungen": [
          "steady_no_heatflow",
          "source_never_steady",
          null,
          "source_vs_storage"
        ]
      },
      {
        "id": "GEN-Q02",
        "kind": "Understanding",
        "source": "Beleg im Projekt",
        "bild": {
          "src": "05_waermequellen/en/abbildungen/quiz_quelle_profile.svg",
          "alt": "Four sketches A to D: temperature over the position in the wall; in each sketch, both surfaces are at the same temperature. A: horizontal straight line. B: curve with its highest point in the middle. C: two straight lines that meet in a peak in the middle. D: curve with its lowest point in the middle."
        },
        "nachlesen": [
          "GEN-H04"
        ],
        "text": "Imagine a wall in which heat is generated uniformly, for example by an electric current. Both sides are cooled in the same way, so both surfaces are at the same temperature. Which sketch shows the steady-state temperature profile in the wall?",
        "options": [
          "Sketch A",
          "Sketch B",
          "Sketch C",
          "Sketch D"
        ],
        "why": [
          "This is what the temperature profile would look like without heat generation. With heat generation, the heat has to be transferred from the inside of the wall to its surfaces. For this, the inside has to be warmer than the surfaces.",
          "On the way from the middle to the surface, more and more generated heat is added. The heat flux therefore increases towards the surface, and according to Fourier's law, the profile becomes steeper there. In the middle, the profile is horizontal, and this is where the wall is warmest. Because the same amount of heat is added everywhere, the curve is a parabola. Further reading: Fundamentals (why the profile is curved).",
          "The profile is only straight where no heat is added along the way. It would look like this if only a thin layer exactly in the middle generated heat. Here, however, heat is generated throughout the wall.",
          "Heat is transferred from warm to cold. With this profile, it would be transferred from the surfaces to the middle and could not leave the wall."
        ],
        "correct": 1,
        "fehlvorstellungen": [
          "wall_without_source",
          null,
          "source_in_middle",
          "hottest_at_surface"
        ]
      },
      {
        "id": "GEN-Q03",
        "kind": "Predicting",
        "source": "Beleg im Projekt",
        "nachlesen": [
          "GEN-H04"
        ],
        "text": "Imagine a wall that is 4 cm thick and in which heat is generated uniformly. Both sides are cooled in the same way; in the steady state, the middle is 5 K warmer than the surfaces. A second wall made of the same material has the same heat generation per volume and is cooled in the same way, but it is 12 cm thick: how much warmer is its middle than its surfaces?",
        "options": [
          "5 K",
          "15 K",
          "30 K",
          "45 K"
        ],
        "why": [
          "The heat generation per volume is the same, but the total heat generation is not. In the thicker wall, more heat is generated in total, and the path from the middle to the surface is longer. Both increase the difference.",
          "This would be correct if only one quantity tripled. Here, two quantities triple: the heat that has to leave through each surface and the path from the middle to that surface.",
          "Here, the two factors of three have been added: 3 + 3 = 6. But three times the heat over three times the distance has to be multiplied: 3 · 3 = 9.",
          "For the middle, $T_\\mathrm{max} - T_\\mathrm{W} = \\frac{\\dot q_\\mathrm{KV} \\cdot (L/2)^2}{2 \\cdot \\lambda}$. The thickness $L$ is squared. If the thickness triples, the difference increases by a factor of $3^2 = 9$: 9 · 5 K = 45 K. Further reading: Fundamentals (why the profile is curved)."
        ],
        "correct": 3,
        "fehlvorstellungen": [
          "thickness_squared",
          "thickness_squared",
          "thickness_squared",
          null
        ]
      },
      {
        "id": "GEN-Q04",
        "kind": "Understanding",
        "source": "Beleg im Projekt",
        "nachlesen": [
          "GEN-H05"
        ],
        "bild": {
          "src": "05_waermequellen/en/abbildungen/quiz_wand_gedaemmt.svg",
          "alt": "Section through a wall with a heat source that has just been switched on. On the left, perfect insulation is attached to the wall; on the right, air flows along it; the left boundary of the wall is also labelled."
        },
        "text": "Imagine a wall in which a heat source has just been switched on: heat is now generated uniformly throughout the wall. On the left, the wall is perfectly insulated; on the right, it is cooled by air. What is always true at the left boundary of the wall from now on?",
        "options": [
          "The temperature stays the same there, because no heat is transferred across the boundary.",
          "The temperature there equals the air temperature, because there is air behind the insulation.",
          "The temperature gradient is zero there, because no heat is transferred across the boundary.",
          "The temperature gradient is largest there, because the heat builds up at the insulation."
        ],
        "why": [
          "It is true that no heat is transferred across the boundary. But heat is also generated right next to it, and this heat can only leave to the right. The temperature on the left therefore rises; in the steady state, this is even the warmest point.",
          "The perfect insulation separates the wall from the air, and no heat is transferred between them. Their temperatures therefore do not even out. On the right, too, the wall is warmer than the air; otherwise it could not release any heat there.",
          "According to Fourier's law, $\\dot q = -\\lambda \\cdot \\frac{dT}{dx}$. If $\\dot q$ is zero at the boundary, so is the temperature gradient: the temperature profile is horizontal where it meets the boundary. This does not prescribe how warm it becomes there; that temperature results from the balance. Further reading: Fundamentals (three kinds of boundary conditions).",
          "A large temperature gradient goes with a large heat flux, and the heat flux is zero at the insulated boundary. Both are largest on the right, because that is where the wall releases all its heat."
        ],
        "correct": 2,
        "fehlvorstellungen": [
          "adiabatic_boundary",
          "surface_vs_air",
          null,
          "adiabatic_boundary"
        ]
      },
      {
        "id": "GEN-Q05",
        "kind": "Predicting",
        "source": "Beleg im Projekt",
        "nachlesen": [
          "GEN-H06",
          "GEN-EX02"
        ],
        "bild": {
          "src": "05_waermequellen/en/abbildungen/quiz_wand_zwei_temperaturen.svg",
          "alt": "Section through a wall with a uniform heat source. The left surface is labelled as the colder one, the right surface as the warmer one; the middle and, slightly to the right of it, the warmest point are marked in the wall. Not to scale."
        },
        "text": "Imagine a wall in which heat is generated uniformly. Its right surface is warmer than its left surface; the warmest point is inside the wall, slightly to the right of the middle. How is the heat released in the steady state divided between the two sides?",
        "options": [
          "More on the left, less on the right",
          "The same amount on both sides",
          "More on the right, less on the left",
          "All on the left, none on the right"
        ],
        "why": [
          "From the warmest point, heat is transferred to both sides. More than half of the wall lies to the left of this point, and all the heat generated there is released on the left. Example: a wall 10 cm thick with 150 000 $\\frac{\\mathrm{W}}{\\mathrm{m}^3}$ and $\\lambda$ = 15 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ is at 20 °C on the left and 40 °C on the right. It releases 10 500 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ on the left and 4500 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ on the right. Further reading: Fundamentals (surfaces at different temperatures); Experiment 2.",
          "This is only true if both surfaces are at the same temperature. Then the warmest point is exactly in the middle. Here, it lies further to the right, so more than half of the heat is transferred to the left.",
          "How much heat reaches a surface from inside the wall depends on the temperature gradient there, not on the temperature of the surface. On the right, the path from the warmest point is short, and the profile is flatter at the surface than on the left.",
          "Without heat generation, the wall would absorb heat on the right and release it on the left. Here, however, the warmest point is inside the wall. The temperature therefore also falls towards the right surface, and heat is released there too."
        ],
        "correct": 0,
        "fehlvorstellungen": [
          null,
          "equal_split",
          "warmer_side",
          "wall_without_source"
        ]
      },
      {
        "id": "GEN-Q06",
        "kind": "Applying",
        "source": "Beleg im Projekt",
        "nachlesen": [
          "GEN-H07",
          "GEN-H04"
        ],
        "bild": {
          "src": "05_waermequellen/en/abbildungen/quiz_schicht.svg",
          "alt": "Section through a layer 8 cm thick in which a reaction generates 25 000 watts per cubic metre everywhere, thermal conductivity 0.8 watts per metre and kelvin; on the left and right, air at 20 degrees Celsius flows past, and alpha is 20 watts per square metre and kelvin."
        },
        "text": "Imagine a layer that is 8 cm thick and in which a reaction generates 25 000 $\\frac{\\mathrm{W}}{\\mathrm{m}^3}$ everywhere; its material has $\\lambda$ = 0.8 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$. Air at 20 °C cools both sides with $\\alpha$ = 20 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$; radiation is neglected. How warm is the layer at its warmest point in the steady state?",
        "options": [
          "45 °C",
          "95 °C",
          "120 °C",
          "170 °C"
        ],
        "why": [
          "This is the air temperature of 20 °C plus the 25 K between the surface and the middle. It would mean that the surface is only as warm as the air, so it could not release any heat. The 50 K between the air and the surface are missing.",
          "The heat from half of the layer has to leave on each side: $\\dot q_\\mathrm{KV} \\cdot L/2$ = 1000 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$. For this, the surface has to be $\\frac{\\dot q_\\mathrm{KV} \\cdot L/2}{\\alpha}$ = 50 K warmer than the air, i.e. at 70 °C. The middle is another $\\frac{\\dot q_\\mathrm{KV} \\cdot (L/2)^2}{2 \\cdot \\lambda}$ = 25 K warmer. Further reading: Fundamentals (cooled by a fluid).",
          "Here, half of the layer has been treated like a wall without heat generation, with 1000 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ everywhere. This gives 50 K instead of 25 K. With heat generation, the heat flux is zero in the middle and only reaches 1000 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ at the surface.",
          "Here, the full thickness of 8 cm has been used for the path from the middle. This gives 100 K instead of 25 K. The layer is cooled on both sides, so it is only 4 cm from the middle to the surface."
        ],
        "correct": 1,
        "fehlvorstellungen": [
          "surface_vs_air",
          null,
          "wall_without_source",
          "half_thickness"
        ]
      },
      {
        "id": "GEN-Q07",
        "kind": "Predicting",
        "source": "Beleg im Projekt",
        "nachlesen": [
          "GEN-H07",
          "GEN-EX04"
        ],
        "text": "Imagine a layer in which a reaction generates heat uniformly; air cools both sides. You replace the material with one that conducts heat less well. Thickness, heat generation and cooling stay the same: how warm are the surface and the middle in the new steady state?",
        "options": [
          "Surface as before, middle as before",
          "Surface colder, middle warmer",
          "Surface warmer, middle warmer",
          "Surface as before, middle warmer"
        ],
        "why": [
          "This is true for a wall without heat generation and with prescribed surface temperatures (Topic 1). Here, the same amount of heat has to leave the inside of the layer. If the material conducts less well, this takes a larger temperature difference.",
          "A colder surface would release less heat. In the steady state, however, all the heat that is generated has to leave the layer, and this is as much as before. The surface therefore stays as warm as before.",
          "This is true for the middle. But a warmer surface would release more heat than is generated. With the same $\\alpha$ and the same air temperature, the same heat release requires the same surface temperature.",
          "The surface temperature follows from the balance: $T_\\mathrm{W} = T_\\infty + \\frac{\\dot q_\\mathrm{KV} \\cdot L/2}{\\alpha}$, which does not contain $\\lambda$. The difference from the middle grows when $\\lambda$ decreases. Example: 10 cm thick, 37 500 $\\frac{\\mathrm{W}}{\\mathrm{m}^3}$, $\\alpha$ = 25 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$, air at 15 °C. If $\\lambda$ drops from 1.2 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ to 0.6 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$, the surface stays at 90 °C, while the middle reaches 168 °C instead of 129 °C. Further reading: Fundamentals (cooled by a fluid); Experiment 4."
        ],
        "correct": 3,
        "fehlvorstellungen": [
          "wall_without_source",
          "conductivity_vs_surface",
          "conductivity_vs_surface",
          null
        ]
      },
      {
        "id": "GEN-Q08",
        "kind": "Model limits",
        "source": "Beleg im Projekt",
        "nachlesen": [
          "GEN-H11",
          "GEN-H13"
        ],
        "text": "Imagine you set 100 000 $\\frac{\\mathrm{W}}{\\mathrm{m}^3}$ and $\\alpha$ = 10 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ in the \"Cooled by air\" simulation. In the simulation, the surface reaches 515 °C. A real wall would stay much cooler: which path of heat transfer does the simulation leave out?",
        "options": [
          "Radiation from the surface to the surroundings",
          "Heat conduction from the middle to the surface",
          "Convection from the surface to the air",
          "Heat release through the second surface of the wall"
        ],
        "why": [
          "According to the Stefan-Boltzmann law, a hot surface emits a lot of heat (Topic 3). If you include radiation with $\\varepsilon$ = 0.9 and surroundings at 15 °C, the surface reaches about 228 °C instead of 515 °C. At the surface, the simulation only includes convection. When the surface is hot, the temperatures it shows are therefore much too high. Further reading: Physical problem and assumptions of the simulations.",
          "This is included and determines how much warmer the middle is than the surface. You set it with $\\lambda$. The surface temperature does not depend on $\\lambda$.",
          "This is the only path by which the wall releases heat in the simulation. Each side has to release 5000 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$, and with $\\alpha$ = 10 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$, this takes a difference of 500 K from the air.",
          "In the simulation, both sides are cooled in the same way, and each side releases half of the heat. You can see this in the temperature profile: it is the same on the left and on the right."
        ],
        "correct": 0,
        "fehlvorstellungen": [
          null,
          "model_limits",
          "model_limits",
          "model_limits"
        ]
      }
    ],
    "version": 92184508830905,
    "sourceVersion": "0.1"
  },
  "fallbacks": []
}};
