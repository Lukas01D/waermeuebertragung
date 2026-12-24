window.WUE_LOCALES ||= {};
window.WUE_LOCALES["T08"] = {en:{
  "lesson": {
    "id": "T08",
    "chapter": "08_kondensation",
    "track": "core",
    "title": "Condensation and evaporation",
    "shortTitle": "Condensation and evaporation",
    "number": 8,
    "markdown": "> **Text to follow.** The text on “Overview” is still being written.\n\n> **Text to follow.** The list of terms is still being written."
  },
  "simulations": [
    {
      "model": "phasenwechsel",
      "name": "Heating and evaporating",
      "shortName": "Phase change",
      "original": "Phase change and latent heat.txt",
      "subtitle": "temperature over the heat supplied",
      "source": "Beleg im Projekt",
      "python": "08_kondensation/phasenwechsel.py",
      "notebook": "08_kondensation/phasenwechsel.ipynb",
      "readingHint": "In the horizontal part the liquid evaporates at constant temperature.",
      "intro": "How it calculates: three amounts of heat one after another, vapour superheated by 40 K.\n\n$$Q_1 = m \\cdot c_{p,\\mathrm{l}} \\cdot (T_\\mathrm{sat} - T_0)$$\n\n$$Q_2 = m \\cdot \\Delta H_\\mathrm{v}$$\n\n$$Q_3 = m \\cdot c_{p,\\mathrm{v}} \\cdot 40\\ \\mathrm{K}$$",
      "parameters": "| Slider | Meaning | Range | Default |\n|---|---|---|---|\n| $m$ | Mass | 0.5 to 5 kg | 1 kg |\n| $c_{p,\\mathrm{l}}$ | Heat capacity of the liquid | 2 to 6 $\\frac{\\mathrm{kJ}}{\\mathrm{kg}\\cdot\\mathrm{K}}$ | 4.2 $\\frac{\\mathrm{kJ}}{\\mathrm{kg}\\cdot\\mathrm{K}}$ |\n| $c_{p,\\mathrm{v}}$ | Heat capacity of the vapour | 1 to 3.5 $\\frac{\\mathrm{kJ}}{\\mathrm{kg}\\cdot\\mathrm{K}}$ | 2 $\\frac{\\mathrm{kJ}}{\\mathrm{kg}\\cdot\\mathrm{K}}$ |\n| $\\Delta H_\\mathrm{v}$ | Enthalpy of vaporisation | 1000 to 3000 $\\frac{\\mathrm{kJ}}{\\mathrm{kg}}$ | 2257 $\\frac{\\mathrm{kJ}}{\\mathrm{kg}}$ |\n| $T_0$ | Start temperature | 0 to 95 °C | 20 °C |\n| $T_\\mathrm{sat}$ | Boiling temperature | 60 to 120 °C | 100 °C |",
      "units": "| Symbol | Quantity | Unit | Name in the code |\n|---|---|---|---|\n| $m$ | Mass | kg | `m` |\n| $c_{p,\\mathrm{l}}$ | Heat capacity of the liquid | $\\frac{\\mathrm{kJ}}{\\mathrm{kg}\\cdot\\mathrm{K}}$ | `cp_liquid` |\n| $c_{p,\\mathrm{v}}$ | Heat capacity of the vapour | $\\frac{\\mathrm{kJ}}{\\mathrm{kg}\\cdot\\mathrm{K}}$ | `cp_vapor` |\n| $\\Delta H_\\mathrm{v}$ | Enthalpy of vaporisation | $\\frac{\\mathrm{kJ}}{\\mathrm{kg}}$ | `L` |\n| $T_0$ | Start temperature | °C | `T0` |\n| $T_\\mathrm{sat}$ | Boiling temperature | °C | `Tsat` |",
      "mathParts": [
        {
          "id": "PHA-M01",
          "markdown": "> **Text to follow.** The explanation of the calculation is still being written."
        }
      ],
      "math": "> **Text to follow.** The explanation of the calculation is still being written.",
      "experiments": [
        {
          "id": "PHA-EX01",
          "markdown": "### Experiment 1 · Warm water in the pot\n\n**Imagine:** Pasta water, once cold, once from the kettle; all of it is to evaporate.\n\n- **Simulation:** Phase change\n- **What you change:** $T_0$: 20 → 80 °C\n- **What do you expect?** How much of the total heat does preheating save: a tenth, half or three quarters?",
          "aufloesung": "| | Start | Changed |\n|---|---|---|\n| $T_0$ in °C | 20 | 80 |\n| Heating in kJ | 336.0 | 84.0 |\n| Evaporating in kJ | 2257 | 2257 |\n| Superheating in kJ | 80.0 | 80.0 |\n| total in kJ | 2673 | 2421 |\n| Share of evaporation in % | 84.4 | 93.2 |\n\n> **Text to follow.** The explanation of experiment 1 is still being written.",
          "ausgangslagen": [
            {
              "model": "phasenwechsel",
              "parameters": {
                "m": 1.0,
                "cpl": 4.2,
                "cpv": 2.0,
                "dHv": 2257.0,
                "T0": 20.0,
                "Ts": 100.0
              }
            }
          ]
        },
        {
          "id": "PHA-EX02",
          "markdown": "### Experiment 2 · Evaporating under vacuum\n\n**Imagine:** A solution is concentrated, at 1 bar and at 0.2 bar.\n\n- **Simulation:** Phase change\n- **What you change:** $\\Delta H_\\mathrm{v}$: 2257 → 2350 $\\frac{\\mathrm{kJ}}{\\mathrm{kg}}$; $T_\\mathrm{sat}$: 100 → 60 °C\n- **What do you expect?** Does the vacuum save a lot of heat, a little or none?",
          "aufloesung": "| | Start | Changed |\n|---|---|---|\n| $\\Delta H_\\mathrm{v}$ in $\\frac{\\mathrm{kJ}}{\\mathrm{kg}}$ | 2257 | 2350 |\n| $T_\\mathrm{sat}$ in °C | 100 | 60 |\n| Heating in kJ | 336.0 | 168.0 |\n| Evaporating in kJ | 2257 | 2350 |\n| Superheating in kJ | 80.0 | 80.0 |\n| total in kJ | 2673 | 2598 |\n| Share of evaporation in % | 84.4 | 90.5 |\n\n> **Text to follow.** The explanation of experiment 2 is still being written.",
          "ausgangslagen": [
            {
              "model": "phasenwechsel",
              "parameters": {
                "m": 1.0,
                "cpl": 4.2,
                "cpv": 2.0,
                "dHv": 2257.0,
                "T0": 20.0,
                "Ts": 100.0
              }
            }
          ]
        }
      ],
      "notTranslated": false
    },
    {
      "model": "film",
      "name": "Condensate film on a vertical wall",
      "shortName": "Condensate film",
      "original": "Laminar film condensation.txt",
      "subtitle": "wall 1 m high",
      "source": "Beleg im Projekt",
      "python": "08_kondensation/film.py",
      "notebook": "08_kondensation/film.ipynb",
      "readingHint": "On the left you see the film thickness, on the right the heat transfer coefficient at the same position.",
      "intro": "How it calculates: film thickness as a power of x, then the heat transfer coefficient.\n\n$$\\delta(x) = a \\cdot x^n$$\n\n$$\\alpha(x) = \\frac{\\lambda_\\mathrm{l}}{\\delta(x)}$$",
      "parameters": "| Slider | Meaning | Range | Default |\n|---|---|---|---|\n| $a$ | Film thickness at the lower end | 0.05 to 0.3 mm | 0.2 mm |\n| $n$ | Exponent | 0.1 to 0.5 | 0.25 |\n| $\\lambda_\\mathrm{l}$ | Conductivity of the condensate | 0.2 to 1 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ | 0.6 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ |",
      "units": "| Symbol | Quantity | Unit | Name in the code |\n|---|---|---|---|\n| $a$ | Film thickness at the lower end | mm | `A` |\n| $n$ | Exponent | no unit | `n` |\n| $\\lambda_\\mathrm{l}$ | Conductivity of the condensate | $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ | `lam` |",
      "mathParts": [
        {
          "id": "PHA-M02",
          "markdown": "> **Text to follow.** The explanation of the calculation is still being written."
        }
      ],
      "math": "> **Text to follow.** The explanation of the calculation is still being written.",
      "experiments": [
        {
          "id": "PHA-EX03",
          "markdown": "### Experiment 3 · Top or bottom?\n\n**Imagine:** Vapour on a cold vertical wall.\n\n- **Simulation:** Condensate film\n- **What you change:** nothing, just read the plot\n- **What do you expect?** Where is α largest? Is the film four times as thick four times further down?",
          "aufloesung": "| | Start |\n|---|---|\n| Film thickness at 5 cm in mm | 0.095 |\n| Film thickness at 1 m in mm | 0.200 |\n| α at 5 cm in $\\frac{\\mathrm{kW}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ | 6.34 |\n| α at 1 m in $\\frac{\\mathrm{kW}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ | 3.00 |\n\n> **Text to follow.** The explanation of experiment 3 is still being written.",
          "ausgangslagen": [
            {
              "model": "film",
              "parameters": {
                "A": 0.2,
                "n": 0.25,
                "lam": 0.6
              }
            }
          ]
        },
        {
          "id": "PHA-EX04",
          "markdown": "### Experiment 4 · Colder wall\n\n**Imagine:** The wall is cooled more, the temperature difference doubles.\n\n- **Simulation:** Condensate film\n- **What you change:** $a$: 0.2 → 0.24 mm\n- **What do you expect?** Does the heat flow rate double?",
          "aufloesung": "| | Start | Changed |\n|---|---|---|\n| $a$ in mm | 0.2 | 0.24 |\n| Film thickness at 5 cm in mm | 0.095 | 0.113 |\n| Film thickness at 1 m in mm | 0.200 | 0.240 |\n| α at 5 cm in $\\frac{\\mathrm{kW}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ | 6.34 | 5.29 |\n| α at 1 m in $\\frac{\\mathrm{kW}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ | 3.00 | 2.50 |\n\n> **Text to follow.** The explanation of experiment 4 is still being written.",
          "ausgangslagen": [
            {
              "model": "film",
              "parameters": {
                "A": 0.2,
                "n": 0.25,
                "lam": 0.6
              }
            }
          ]
        }
      ],
      "notTranslated": false
    },
    {
      "model": "siedekurve",
      "name": "Boiling curve",
      "shortName": "Boiling curve",
      "original": "Boiling curve.txt",
      "subtitle": "schematic",
      "source": "Beleg im Projekt",
      "python": "08_kondensation/siedekurve.py",
      "notebook": "08_kondensation/siedekurve.ipynb",
      "readingHint": "The curve is a schematic, only its shape matters, not the numerical values.",
      "intro": "How it calculates: four simple curve pieces, no material model.\n\n$$\\dot q = \\alpha \\cdot (T_\\mathrm{W} - T_\\mathrm{sat})$$\n\n$$\\Delta T = T_\\mathrm{W} - T_\\mathrm{sat}$$",
      "parameters": "| Slider | Meaning | Range | Default |\n|---|---|---|---|\n| $\\Delta T$ | Wall superheat | 0 to 220 K | 50 K |",
      "units": "| Symbol | Quantity | Unit | Name in the code |\n|---|---|---|---|\n| $\\Delta T$ | Wall superheat | K | `selected_dT` |",
      "mathParts": [
        {
          "id": "PHA-M03",
          "markdown": "> **Text to follow.** The explanation of the calculation is still being written."
        }
      ],
      "math": "> **Text to follow.** The explanation of the calculation is still being written.",
      "experiments": [
        {
          "id": "PHA-EX05",
          "markdown": "### Experiment 5 · Hotter wall\n\n**Imagine:** The heating surface in a water bath gets hotter.\n\n- **Simulation:** Boiling curve\n- **What you change:** (1) $\\Delta T$ = 110 K; (2) $\\Delta T$ = 220 K\n- **What do you expect?** At 110 K, is more, less or the same heat transferred as at 60 K? And at 220 K?",
          "aufloesung": "| | Start | Changed 1 | Changed 2 |\n|---|---|---|---|\n| $\\Delta T$ in K | 60 | 110 | 220 |\n| Value at your point (schematic) | 96.0 | 96.0 | 82.0 |\n| highest value (schematic) | 152.0 | 152.0 | 152.0 |\n\n> **Text to follow.** The explanation of experiment 5 is still being written.",
          "ausgangslagen": [
            {
              "model": "siedekurve",
              "parameters": {
                "dT": 60.0
              }
            }
          ]
        },
        {
          "id": "PHA-EX06",
          "markdown": "### Experiment 6 · Beyond the highest point\n\n**Imagine:** The heating surface becomes hotter than at the highest point of the curve.\n\n- **Simulation:** Boiling curve\n- **What you change:** $\\Delta T$: 70 → 140 K\n- **What do you expect?** Twice the superheat: twice, the same or a smaller heat flux?",
          "aufloesung": "| | Start | Changed |\n|---|---|---|\n| $\\Delta T$ in K | 70 | 140 |\n| Value at your point (schematic) | 152.0 | 54.0 |\n| highest value (schematic) | 152.0 | 152.0 |\n\n> **Text to follow.** The explanation of experiment 6 is still being written.",
          "ausgangslagen": [
            {
              "model": "siedekurve",
              "parameters": {
                "dT": 70.0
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
      "title": "Condensation and evaporation at a glance",
      "blocks": [
        {
          "id": "PHA-H01",
          "markdown": "> **Text to follow.** The text on “Overview” is still being written."
        },
        {
          "id": "PHA-H02",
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
            "id": "PHA-LZ01",
            "markdown": "**After completing this topic, you will be able to …**\n\n1. explain why the temperature stays the same during evaporation and condensation, and calculate the heat required.\n2. name the assumptions of Nusselt’s film theory and explain how the film thickness determines the heat transfer.\n3. read the boiling curve: regions, critical heat flux, Leidenfrost point.\n4. predict what happens when the critical heat flux is exceeded.\n\n> **Draft.** The learning objectives may still change."
          },
          {
            "id": "PHA-VF01",
            "markdown": "**Something to think about first**\n\n- The water is already boiling: does it get hotter if you turn up the stove?\n- Why does a drop of water dance longer on a very hot pan than on one that is merely hot?"
          }
        ]
      },
      {
        "id": "grundlagen",
        "title": "Fundamentals",
        "blocks": [
          {
            "id": "PHA-H03",
            "markdown": "### Heat without a change in temperature\n\n> **Text to follow.** The text on “Heat without a change in temperature” is still being written.\n\n$$\\dot Q = \\dot m \\cdot \\Delta H_\\mathrm{v}$$\n\n![Temperature during the evaporation of water](08_kondensation/en/abbildungen/skizze_phasenwechsel.svg)"
          },
          {
            "id": "PHA-H04",
            "markdown": "### Condensation: film or droplets\n\n> **Text to follow.** The text on “Condensation: film or droplets” is still being written.\n\n![Film and dropwise condensation at equal wall temperature](08_kondensation/en/abbildungen/skizze_film_tropfen.svg)"
          },
          {
            "id": "PHA-H05",
            "markdown": "### The condensate film: Nusselt’s film theory\n\n> **Text to follow.** The text on “The condensate film: Nusselt’s film theory” is still being written.\n\n$$\\alpha = \\frac{\\lambda_\\mathrm{l}}{\\delta}$$\n\n$$\\mathrm{Nu} = 0{.}943 \\cdot \\left[\\frac{\\rho_\\mathrm{l} \\cdot g \\cdot (\\rho_\\mathrm{l} - \\rho_\\mathrm{v}) \\cdot \\Delta H_\\mathrm{v} \\cdot L^3}{\\eta_\\mathrm{l} \\cdot \\lambda_\\mathrm{l} \\cdot (T_\\mathrm{sat} - T_\\mathrm{W})}\\right]^{1/4}$$\n\n![Condensate film with temperature profiles at two heights](08_kondensation/en/abbildungen/skizze_kondensatfilm.svg)"
          },
          {
            "id": "PHA-H06",
            "markdown": "### Boiling: bubbles and superheat\n\n> **Text to follow.** The text on “Boiling: bubbles and superheat” is still being written.\n\n$$\\dot q = \\alpha \\cdot (T_\\mathrm{W} - T_\\mathrm{sat})$$\n\n![Vapour bubbles on the heating surface and superheat](08_kondensation/en/abbildungen/skizze_blasen.svg)"
          },
          {
            "id": "PHA-H07",
            "markdown": "### The boiling curve\n\n> **Text to follow.** The text on “The boiling curve” is still being written.\n\n![Boiling curve with four regions](08_kondensation/en/abbildungen/skizze_siedekurve.svg)"
          },
          {
            "id": "PHA-H08",
            "markdown": "> **Text to follow.** The text on “Common misconception” is still being written."
          },
          {
            "id": "PHA-H09",
            "markdown": "> **Text to follow.** The text on “Example” is still being written."
          }
        ]
      },
      {
        "id": "vertiefung",
        "title": "In depth: Storing heat with a phase change",
        "blocks": [
          {
            "id": "PHA-H10",
            "markdown": "> **Text to follow.** The text on “In depth: Storing heat with a phase change” is still being written.\n\n![Discharging heat storage with and without phase change](08_kondensation/en/abbildungen/skizze_speicher.svg)"
          }
        ]
      },
      {
        "id": "problem",
        "title": "Physical problem",
        "blocks": [
          {
            "id": "PHA-H11",
            "markdown": "> **Text to follow.** The text on “Physical problem” is still being written."
          },
          {
            "id": "PHA-H13",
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
            "id": "PHA-H16",
            "markdown": "| Simulation | How it calculates | What you can change | What you see |\n|---|---|---|---|\n| **Phase change** | three amounts of heat one after another, vapour superheated by 40 K | $m$, $c_{p,\\mathrm{l}}$, $c_{p,\\mathrm{v}}$, $\\Delta H_\\mathrm{v}$, $T_0$, $T_\\mathrm{sat}$ | temperature over the heat supplied, the three amounts of heat |\n| **Condensate film** | film thickness as a power of x, then the heat transfer coefficient | $a$, $n$, $\\lambda_\\mathrm{l}$ | film thickness and heat transfer coefficient over the way down |\n| **Boiling curve** | four simple curve pieces, no material model | $\\Delta T$ | heat flux over the superheat, your point |"
          }
        ]
      },
      {
        "id": "ergebnisse",
        "title": "How to read the results",
        "blocks": [
          {
            "id": "PHA-H14",
            "markdown": "> **Text to follow.** The text on “How to read the results” is still being written."
          }
        ]
      },
      {
        "id": "kernaussagen",
        "title": "Key points",
        "blocks": [
          {
            "id": "PHA-H15",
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
        "id": "PHA-A01",
        "titel": "A kettle that does not switch off",
        "source": "Beleg im Projekt",
        "bild": {
          "src": "08_kondensation/en/abbildungen/aufgabe_wasserkocher.svg",
          "alt": "Left: a kettle with 1.5 kilograms of water, heating with 2 kilowatts; right: an empty diagram for the temperature over time, with 20 degrees Celsius and 100 degrees Celsius marked on the axis."
        },
        "text": "Imagine a kettle whose automatic switch-off is broken. It keeps heating until no water is left. This is a calculation only; please do not try it out.\n\n**Given:**\n\n- water: $m$ = 1.5 kg, initially at $T_0$ = 20 °C, $c_p$ = 4.2 $\\frac{\\mathrm{kJ}}{\\mathrm{kg}\\cdot\\mathrm{K}}$\n- boiling temperature: $T_\\mathrm{sat}$ = 100 °C, enthalpy of vaporisation: $\\Delta H_\\mathrm{v}$ = 2257 $\\frac{\\mathrm{kJ}}{\\mathrm{kg}}$\n- heating power: 2 kW, constant over time; all of it goes into the water\n\na) How long does it take for the water to boil?\nb) How much longer does it take until all the water has evaporated? Check your two amounts of heat in the \"Phase change\" simulation with $m$ = 1.5 kg and default values otherwise.\nc) Sketch the temperature of the water over time, from switching on to the last drop, and describe the curve. Someone says: \"While the water boils, the temperature stays the same, so the water does not absorb any more energy.\" What do you reply?",
        "denkanstoss": "Calculate the two amounts of heat separately first. Which of them contains a temperature difference, and which does not? 1 kW is 1 $\\frac{\\mathrm{kJ}}{\\mathrm{s}}$. The simulation also shows a third amount of heat for superheating the vapour; you do not need it here.",
        "musterantwort": "a) To heat up, the water needs $Q = m \\cdot c_p \\cdot (T_\\mathrm{sat} - T_0) = 1.5 \\cdot 4.2 \\cdot 80\\ \\mathrm{kJ}$ = 504 kJ. With 2 kW, this takes 252 s, i.e. 4.2 minutes.\nb) To evaporate, it needs $Q = m \\cdot \\Delta H_\\mathrm{v} = 1.5 \\cdot 2257\\ \\mathrm{kJ}$ = 3386 kJ. This takes 1693 s, i.e. another 28.2 minutes. The simulation shows the same amounts of heat: 504 kJ and 3386 kJ.\nc) The temperature rises steadily from 20 °C to 100 °C in just over 4 minutes. Then it stays at 100 °C for 28 minutes until the water has evaporated. The statement is wrong: while boiling, the water still absorbs 2 kJ every second. This heat does not make it warmer; it turns liquid into vapour. Here, evaporating takes 6.7 times as much heat as heating up.\nIn reality, both take a little longer, because the kettle also loses heat to the air.",
        "checkliste": [
          "I calculated 504 kJ and about 4.2 minutes for heating up.",
          "I calculated evaporation with $m \\cdot \\Delta H_\\mathrm{v}$, without a temperature difference, and got 3386 kJ and about 28 minutes.",
          "I converted kJ and kW correctly: heat divided by power gives the time in seconds.",
          "I checked both amounts of heat in the \"Phase change\" simulation.",
          "I sketched the temperature rising first and then horizontal at 100 °C. The horizontal part is much longer.",
          "I explained that the water keeps absorbing heat while it boils and that this heat is needed for the phase change."
        ]
      },
      {
        "id": "PHA-A02",
        "titel": "Does turning up the stove help?",
        "source": "Beleg im Projekt",
        "bild": {
          "src": "08_kondensation/en/abbildungen/aufgabe_nudeltopf.svg",
          "alt": "Section through a pot with boiling water and pasta, base 30 centimetres wide; an arrow shows the heat flow rate from the base of the pot to the water, first 1 kilowatt, then 2 kilowatts; the vapour, the water and the base of the pot are each labelled with a temperature and a question mark."
        },
        "text": "Imagine a pot in which the pasta water is already boiling. Someone turns the stove up so that the pasta cooks faster.\n\n**Given:**\n\n- water: $T_\\mathrm{sat}$ = 100 °C, $\\Delta H_\\mathrm{v}$ = 2257 $\\frac{\\mathrm{kJ}}{\\mathrm{kg}}$\n- heat flow rate from the base of the pot to the water: first 1 kW, then 2 kW\n- base of the pot: diameter 30 cm\n- the entire heat flow rate goes into evaporation\n- critical heat flux of water at ambient pressure: about 1260 $\\frac{\\mathrm{kW}}{\\mathrm{m}^2}$\n\na) How much water evaporates per hour, before and after?\nb) Does the pasta cook faster? Think about what becomes warmer at the higher setting: the water, the vapour or the base of the pot.\nc) Calculate the heat flux at the base of the pot for both settings and compare it with the critical heat flux. Where on the boiling curve is the pot, and what does this mean for it?",
        "denkanstoss": "The pasta is in the water. What does the temperature of boiling water depend on, and what does it not depend on? For c), the plot in the \"Boiling curve\" simulation helps: find the highest point and think about how far away from it the pot is.",
        "musterantwort": "a) The mass flow rate of the vapour is $\\dot m = \\frac{\\dot Q}{\\Delta H_\\mathrm{v}}$. With 1 kW, this is 0.00044 $\\frac{\\mathrm{kg}}{\\mathrm{s}}$, i.e. 1.6 $\\frac{\\mathrm{kg}}{\\mathrm{h}}$. With 2 kW, it doubles to 3.2 $\\frac{\\mathrm{kg}}{\\mathrm{h}}$.\nb) No. The boiling temperature depends on the pressure, not on the stove setting. The water therefore stays at 100 °C, and so does the vapour. The pasta is in water at the same temperature; more of the water simply evaporates. What becomes warmer is the base of the pot: to transfer more heat, the superheat $T_\\mathrm{W} - T_\\mathrm{sat}$ has to increase. It does not double, however, because more bubbles form and $\\alpha$ increases.\nc) The base of the pot has an area of $A = \\frac{\\pi}{4} \\cdot (0.30\\ \\mathrm{m})^2$ = 0.0707 $\\mathrm{m}^2$. The heat flux is 14 $\\frac{\\mathrm{kW}}{\\mathrm{m}^2}$ before and 28 $\\frac{\\mathrm{kW}}{\\mathrm{m}^2}$ after. This is only about 1 % and 2 % of the critical heat flux. The pot is far to the left of the highest point of the boiling curve. There, a hotter base transfers more heat, and no closed vapour film forms.",
        "checkliste": [
          "I calculated the amount of vapour from the heat flow rate and the enthalpy of vaporisation instead of guessing: about 1.6 $\\frac{\\mathrm{kg}}{\\mathrm{h}}$ and 3.2 $\\frac{\\mathrm{kg}}{\\mathrm{h}}$.",
          "I converted kW to $\\frac{\\mathrm{kJ}}{\\mathrm{s}}$ and seconds to hours.",
          "I explained that water and vapour stay at 100 °C and that the pasta therefore does not cook faster.",
          "I explained that only the base of the pot becomes slightly warmer.",
          "I compared the heat fluxes (about 14 $\\frac{\\mathrm{kW}}{\\mathrm{m}^2}$ and 28 $\\frac{\\mathrm{kW}}{\\mathrm{m}^2}$) with the critical heat flux and placed the pot far to the left of the highest point."
        ]
      },
      {
        "id": "PHA-A03",
        "titel": "One tall wall or four low ones?",
        "source": "Beleg im Projekt",
        "bild": {
          "src": "08_kondensation/en/abbildungen/aufgabe_hohe_niedrige_wand.svg",
          "alt": "Two designs seen from the front, drawn to the same scale: one wall 2 metres high and four walls each 0.5 metres high, all 1.5 metres wide; the condensate drains off each wall separately; steam at 100 degrees Celsius, walls at 70 degrees Celsius."
        },
        "text": "Imagine a condenser for which there are two designs: one tall vertical wall or four low ones side by side. The area is the same in both cases.\n\n**Given:**\n\n- design 1: one wall, height 2 m, width 1.5 m\n- design 2: four walls, each with a height of 0.5 m and a width of 1.5 m; the condensate drains off each wall separately\n- pure steam with $T_\\mathrm{sat}$ = 100 °C, wall with $T_\\mathrm{W}$ = 70 °C, $\\Delta H_\\mathrm{v}$ = 2257 $\\frac{\\mathrm{kJ}}{\\mathrm{kg}}$\n- condensate: $\\lambda_\\mathrm{l}$ = 0.673 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$, $\\rho_\\mathrm{l}$ = 969 $\\frac{\\mathrm{kg}}{\\mathrm{m}^3}$, $\\eta_\\mathrm{l}$ = $3.31 \\cdot 10^{-4}$ $\\mathrm{Pa}\\cdot\\mathrm{s}$; steam: $\\rho_\\mathrm{v}$ = 0.596 $\\frac{\\mathrm{kg}}{\\mathrm{m}^3}$\n- gravitational acceleration: $g$ = 9.81 $\\frac{\\mathrm{m}}{\\mathrm{s}^2}$\n\nYou get the mean $\\alpha$ on a wall of height $L$ from $\\mathrm{Nu} = \\frac{\\alpha \\cdot L}{\\lambda_\\mathrm{l}}$. For a smooth film:\n\n$$\\mathrm{Nu} = 0.943 \\cdot \\left[\\frac{\\rho_\\mathrm{l} \\cdot g \\cdot (\\rho_\\mathrm{l} - \\rho_\\mathrm{v}) \\cdot \\Delta H_\\mathrm{v} \\cdot L^3}{\\eta_\\mathrm{l} \\cdot \\lambda_\\mathrm{l} \\cdot (T_\\mathrm{sat} - T_\\mathrm{W})}\\right]^{1/4}$$\n\na) Calculate the mean $\\alpha$ and the total heat flow rate for both designs.\nb) Use the condensate film to explain why the results differ even though the area is the same.\nc) Which assumption of Nusselt's film theory is most likely to be violated on the tall wall? Is the real $\\alpha$ then more likely to be larger or smaller than the one you calculated?",
        "denkanstoss": "Use $\\Delta H_\\mathrm{v}$ in $\\frac{\\mathrm{J}}{\\mathrm{kg}}$. For the second $\\alpha$, you do not have to recalculate everything: what is different in the equation compared with the tall wall? For c), a picture helps: rainwater runs down a tall window pane. Does its surface stay smooth all the way down?",
        "musterantwort": "a) For the tall wall with $L$ = 2 m, the equation gives $\\mathrm{Nu}$ = 11 842. This leads to $\\alpha = \\frac{\\mathrm{Nu} \\cdot \\lambda_\\mathrm{l}}{L}$, i.e. about 3985 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$. $\\mathrm{Nu}$ grows with $L^{3/4}$, and you divide by $L$ to get $\\alpha$. Therefore, $\\alpha \\sim L^{-1/4}$: at a quarter of the height, $\\alpha$ is larger by a factor of $4^{1/4}$ = 1.414, i.e. about 5636 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$. The area is 3 $\\mathrm{m}^2$ in each case. With $\\dot Q = \\alpha \\cdot A \\cdot (T_\\mathrm{sat} - T_\\mathrm{W})$, the tall wall transfers about 359 kW and the four low walls together about 507 kW.\nb) The film is thin at the top and becomes thicker on its way down, because new vapour condenses everywhere. Heat is conducted less well through a thick film, so $\\alpha$ is smaller at the bottom. On each low wall, the film starts again as a thin film. On average, it is thinner there and $\\alpha$ is larger.\nc) The assumption most likely to be violated is that the film is smooth and laminar. On the tall wall, the film becomes thicker and faster on its way down and develops waves. The waves mix the film and improve the heat transfer. On even taller walls, the film becomes turbulent and mixes more strongly. The real $\\alpha$ is therefore more likely to be larger than calculated. This is also true for the low walls, but the effect is stronger on the tall one. The advantage of the low walls becomes smaller as a result, but it remains.",
        "checkliste": [
          "I used the height for $L$, 2 m and 0.5 m, not the width.",
          "I used $\\Delta H_\\mathrm{v}$ in $\\frac{\\mathrm{J}}{\\mathrm{kg}}$.",
          "I calculated about 3985 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ and 5636 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ for $\\alpha$ and, from these, about 359 kW and 507 kW. Small deviations come from rounding.",
          "I explained the difference with the film thickness: on each low wall, the film starts thin again.",
          "I questioned the assumption of a smooth, laminar film and said that waves or turbulence make the real $\\alpha$ larger."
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
      "overview": "Condensation and evaporation at a glance",
      "lernziele": "Learning objectives",
      "grundlagen": "Fundamentals",
      "problem": "Physical problem",
      "copilot": "What the simulations do",
      "ergebnisse": "How to read the results",
      "vertiefung": "In depth: Storing heat with a phase change",
      "kernaussagen": "Key points"
    },
    "thema": {
      "nummer": 8,
      "titel": "Condensation and evaporation",
      "kurz": "Condensation and evaporation"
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
      "temperature_as_energy": {
        "ziel": "PHA-H03",
        "text": "Inferred from a constant temperature that no energy is transferred"
      },
      "boiling_heat_lost": {
        "ziel": "PHA-H03",
        "text": "Assumed that the heat supplied is lost during boiling"
      },
      "sensible_for_latent": {
        "ziel": "PHA-H03",
        "text": "Calculated a phase change with c_p and a temperature difference instead of the enthalpy of vaporisation"
      },
      "latent_times_delta_t": {
        "ziel": "PHA-H03",
        "text": "Multiplied the enthalpy of vaporisation by a temperature difference as well"
      },
      "latent_sets_rate": {
        "ziel": "PHA-H04",
        "text": "Inferred the same heat flow rate from the same enthalpy of vaporisation"
      },
      "delta_t_only": {
        "ziel": "PHA-H05",
        "text": "Considered only the temperature difference and overlooked the heat transfer coefficient"
      },
      "thicker_film": {
        "ziel": "PHA-H05",
        "text": "Assumed that more condensate on the wall improves the heat transfer"
      },
      "film_speed": {
        "ziel": "PHA-H05",
        "text": "Assumed that a faster film improves the heat transfer even if it is thicker"
      },
      "nusselt_assumptions": {
        "ziel": "PHA-H05",
        "text": "Did not recognise the assumptions of Nusselt's film theory"
      },
      "wall_vs_saturation": {
        "ziel": "PHA-H06",
        "text": "Confused the temperature of the heating surface with the boiling temperature"
      },
      "hotter_wall_more_heat": {
        "ziel": "PHA-H07",
        "text": "Assumed that wall temperature and heat flux always rise together during boiling"
      },
      "critical_heat_flux": {
        "ziel": "PHA-H07",
        "text": "Took the highest point of the boiling curve for a value that is maintained"
      },
      "vapour_blocks_heat": {
        "ziel": "PHA-H07",
        "text": "Assumed that no heat at all is transferred through vapour"
      },
      "given_power": {
        "ziel": "PHA-H07",
        "text": "Overlooked that the heating power that was set is still being supplied"
      },
      "model_limits": {
        "ziel": "PHA-H13",
        "text": "Overlooked the limits of the simulations"
      }
    },
    "selbstcheck": {
      "explain": "I can explain why the temperature stays the same during evaporation and condensation, and calculate the heat required.",
      "terms": "I can name the assumptions of Nusselt’s film theory and explain how the film thickness determines the heat transfer.",
      "reasoning": "I can read the boiling curve: regions, critical heat flux, Leidenfrost point.",
      "oral": "I can predict what happens when the critical heat flux is exceeded."
    }
  },
  "quiz": {
    "questions": [
      {
        "id": "PHA-Q01",
        "kind": "Understanding",
        "source": "Beleg im Projekt",
        "nachlesen": [
          "PHA-H03",
          "PHA-EX01"
        ],
        "bild": {
          "src": "08_kondensation/en/abbildungen/quiz_topf.svg",
          "alt": "Pot of boiling water on a hotplate that is switched on; a thermometer in the water shows 100 degrees Celsius, and vapour rises above the pot."
        },
        "text": "Imagine a pot on the stove. The water is boiling, the thermometer stays at 100 °C, and the stove keeps heating. What happens to the energy of the water and the vapour it has produced, taken together?",
        "options": [
          "It decreases, because the vapour carries heat away from the pot.",
          "It increases, because the water absorbs heat as it evaporates.",
          "It stays the same, because the temperature does not change.",
          "It stays the same, because the stove now only heats the air."
        ],
        "why": [
          "The vapour does carry energy away. But the question is about water and vapour together, and the stove keeps supplying heat to them.",
          "Every kilogram of water absorbs the enthalpy of vaporisation $\\Delta H_\\mathrm{v}$ when it evaporates; at 100 °C, this is 2257 $\\frac{\\mathrm{kJ}}{\\mathrm{kg}}$. It does not become any warmer in the process. Further reading: Fundamentals (Heat without a change in temperature); Experiment 1.",
          "The same temperature does not mean the same energy. The heat supplied is needed for the phase change, not for a higher temperature.",
          "Some of the heat goes to the air, but that was also the case before the water boiled. New vapour keeps forming. This shows that the water is still absorbing heat."
        ],
        "correct": 1,
        "fehlvorstellungen": [
          "boiling_heat_lost",
          null,
          "temperature_as_energy",
          "boiling_heat_lost"
        ]
      },
      {
        "id": "PHA-Q02",
        "kind": "Applying",
        "source": "Beleg im Projekt",
        "nachlesen": [
          "PHA-H03",
          "PHA-H09"
        ],
        "text": "Imagine a wall at 80 °C on which 0.01 kg of saturated steam at 100 °C condenses every second. The condensate drains off without cooling any further. For water, $\\Delta H_\\mathrm{v}$ = 2257 $\\frac{\\mathrm{kJ}}{\\mathrm{kg}}$ and $c_p$ = 4.2 $\\frac{\\mathrm{kJ}}{\\mathrm{kg}\\cdot\\mathrm{K}}$. What heat flow rate is transferred to the wall?",
        "options": [
          "0 kW",
          "0.84 kW",
          "22.6 kW",
          "451 kW"
        ],
        "why": [
          "This is what $\\dot m \\cdot c_p \\cdot \\Delta T$ gives if steam and condensate are both at 100 °C. This equation only applies without a phase change. During condensation, the enthalpy of vaporisation is released even though the temperature stays the same.",
          "This is $\\dot m \\cdot c_p \\cdot 20\\ \\mathrm{K}$, i.e. the heat the condensate would release if it cooled to 80 °C. But it does not cool here, and the much larger enthalpy of vaporisation is missing.",
          "$\\dot Q = \\dot m \\cdot \\Delta H_\\mathrm{v} = 0.01 \\cdot 2257\\ \\mathrm{kW}$ = 22.6 kW. You do not need the wall temperature for this; it influences how much steam condenses per second. Further reading: Fundamentals (Heat without a change in temperature).",
          "Here, the result was also multiplied by 20 K. The enthalpy of vaporisation is per kilogram, not per kelvin. The unit gives it away: you get $\\mathrm{kW}\\cdot\\mathrm{K}$, which is not a heat flow rate."
        ],
        "correct": 2,
        "fehlvorstellungen": [
          "temperature_as_energy",
          "sensible_for_latent",
          null,
          "latent_times_delta_t"
        ]
      },
      {
        "id": "PHA-Q03",
        "kind": "Predicting",
        "source": "Beleg im Projekt",
        "nachlesen": [
          "PHA-H05",
          "PHA-EX03"
        ],
        "text": "Imagine a vertical wall on which vapour condenses. The wall is at the same cold temperature everywhere, and the film runs down smoothly and in laminar flow. Where is the local heat transfer coefficient $\\alpha$ largest?",
        "options": [
          "At the top, because the film is thinnest there.",
          "At the bottom, because most condensate arrives there.",
          "At the bottom, because the film runs fastest there.",
          "The same everywhere, because the wall is uniformly cold."
        ],
        "why": [
          "In a smooth film, heat is transferred only by conduction, so $\\alpha = \\frac{\\lambda_\\mathrm{l}}{\\delta}$. The film starts at the top. This is where $\\delta$ is smallest and $\\alpha$ is largest. Further reading: Fundamentals (The condensate film: Nusselt's film theory); Experiment 3.",
          "The bottom does carry the most condensate. But the film is also thickest there, and a thick film is a larger resistance to heat transfer.",
          "The film does get faster on its way down. As long as it is smooth and laminar, this does not help: across the film, heat is only conducted, and the film is thickest at the bottom.",
          "Only the temperature difference is the same. The film becomes thicker on its way down, because new vapour condenses everywhere. This is why $\\alpha$ decreases towards the bottom."
        ],
        "correct": 0,
        "fehlvorstellungen": [
          null,
          "thicker_film",
          "film_speed",
          "delta_t_only"
        ]
      },
      {
        "id": "PHA-Q04",
        "kind": "Understanding",
        "source": "Beleg im Projekt",
        "nachlesen": [
          "PHA-H05"
        ],
        "text": "Imagine you are explaining Nusselt's film theory for a vertical wall to someone. Which statement is **not** one of its assumptions?",
        "options": [
          "The vapour is a pure substance at the temperature $T_\\mathrm{sat}$.",
          "The properties of the condensed liquid are constant.",
          "Heat is transferred across the film only by conduction.",
          "The flow in the film is turbulent and mixes it well."
        ],
        "why": [
          "This is an assumption: pure vapour at $T_\\mathrm{sat}$ only releases heat by condensing on the film. Even a little air in the vapour can reduce the heat flow rate considerably.",
          "This is an assumption: thermal conductivity, density and viscosity have the same value throughout the film. This makes it possible to calculate the film thickness with a simple formula.",
          "This is an assumption, and it holds if the film moves slowly. It leads to the linear temperature profile and to $\\alpha = \\frac{\\lambda_\\mathrm{l}}{\\delta}$.",
          "Nusselt assumes the opposite: the flow in the film is laminar. In a turbulent film, heat would also be transferred by mixing, and $\\alpha = \\frac{\\lambda_\\mathrm{l}}{\\delta}$ would no longer hold. Further reading: Fundamentals (The condensate film: Nusselt's film theory)."
        ],
        "correct": 3,
        "fehlvorstellungen": [
          "nusselt_assumptions",
          "nusselt_assumptions",
          "nusselt_assumptions",
          null
        ]
      },
      {
        "id": "PHA-Q05",
        "kind": "Understanding",
        "source": "Beleg im Projekt",
        "nachlesen": [
          "PHA-H04"
        ],
        "bild": {
          "src": "08_kondensation/en/abbildungen/quiz_zwei_waende.svg",
          "alt": "Two vertical walls of the same size, cooled to the same temperature, in the same vapour; on wall A, the condensate runs down as a closed film; on wall B, there are separate droplets that roll off. Not to scale."
        },
        "text": "Imagine two walls of the same size, both cooled to the same temperature, in the same vapour. On wall A, the condensate runs down as a closed film. On wall B, it forms separate droplets that keep rolling off. Which wall transfers more heat?",
        "options": [
          "Wall A, because it is fully covered with condensate.",
          "Wall B, because no closed film hinders heat transfer.",
          "Both the same, because $\\Delta H_\\mathrm{v}$ is the same for both.",
          "Both the same, because the temperature difference is the same."
        ],
        "why": [
          "The closed film is a resistance between the vapour and the wall, because heat is only conducted through it. So more liquid on the wall does not mean more heat.",
          "There is no continuous film between the vapour and the wall to act as a resistance, so $\\alpha$ is larger. Engineers still often calculate with a film, because droplets are hard to maintain in the long run. Further reading: Fundamentals (Condensation: film or droplets).",
          "$\\Delta H_\\mathrm{v}$ tells you how much heat is released per kilogram of condensate. How much vapour condenses per second depends on the heat transfer at the wall, and this is better with droplets.",
          "The temperature difference alone is not enough: $\\dot q = \\alpha \\cdot (T_\\mathrm{sat} - T_\\mathrm{W})$. At the same temperature difference, $\\alpha$ decides, and it is larger with droplets."
        ],
        "correct": 1,
        "fehlvorstellungen": [
          "thicker_film",
          null,
          "latent_sets_rate",
          "delta_t_only"
        ]
      },
      {
        "id": "PHA-Q06",
        "kind": "Predicting",
        "source": "Beleg im Projekt",
        "nachlesen": [
          "PHA-H07",
          "PHA-EX05",
          "PHA-EX06"
        ],
        "bild": {
          "src": "08_kondensation/en/abbildungen/quiz_siedekurve_punkt.svg",
          "alt": "Diagram of the heat flux against the superheat; the curve is drawn only up to the point at which the critical heat flux has just been reached, and the region beyond it contains a question mark."
        },
        "text": "Imagine a heating surface in boiling water. You can set the temperature of this surface exactly. The critical heat flux has just been reached. Now you make the surface a little hotter. What happens to the heat flux?",
        "options": [
          "It keeps rising, because the temperature difference grows.",
          "It stays at the maximum, because more is not possible.",
          "It drops, because vapour covers a larger part of the surface.",
          "It drops to zero at once, because vapour transfers no heat."
        ],
        "why": [
          "This is only true up to the highest point of the boiling curve. In $\\dot q = \\alpha \\cdot (T_\\mathrm{W} - T_\\mathrm{sat})$, $\\alpha$ is not a fixed value. Beyond the highest point, $\\alpha$ drops faster than the temperature difference grows.",
          "The critical heat flux is only a single point on the boiling curve, the highest one. Beyond it, the value does not hold; the curve falls.",
          "Vapour is a much poorer conductor of heat than liquid water. This is why less heat is transferred even though the surface is hotter. The heat flux only rises again beyond the Leidenfrost point. Further reading: Fundamentals (The boiling curve); Experiments 5 and 6.",
          "Heat is also transferred through vapour, just much less well than through liquid water. Even at the lowest point beyond the maximum, the Leidenfrost point, the heat flux is not zero."
        ],
        "correct": 2,
        "fehlvorstellungen": [
          "hotter_wall_more_heat",
          "critical_heat_flux",
          null,
          "vapour_blocks_heat"
        ]
      },
      {
        "id": "PHA-Q07",
        "kind": "Predicting",
        "source": "Beleg im Projekt",
        "nachlesen": [
          "PHA-H07"
        ],
        "bild": {
          "src": "08_kondensation/en/abbildungen/quiz_heizstab.svg",
          "alt": "Electric heating rod in a vessel of boiling water; the power is set on a controller and increased slightly; the temperature of the surface is labelled with a question mark."
        },
        "text": "Imagine an electric heating rod in boiling water. You set its power, not its temperature. You increase the power slightly, so that the heat flux is now just above the critical heat flux. What happens to the temperature of its surface?",
        "options": [
          "It jumps to a much higher value, because vapour covers the rod.",
          "It rises only slightly, because the power also rises slightly.",
          "It stays just above 100 °C, because the water keeps boiling.",
          "It falls, because the rod can now release less heat."
        ],
        "why": [
          "The rod has to release the power you set. Beyond the highest point of the boiling curve, this is only possible again with a much hotter surface. For water at ambient pressure, the superheat jumps from around 30 K to around 1000 K, and the rod can melt. Further reading: Fundamentals (The boiling curve).",
          "This is how it works before the highest point of the boiling curve. Just beyond it, the rod can no longer release this much heat. It can only do so again far to the right, in film boiling, at a much higher temperature.",
          "100 °C is the temperature of the boiling water, not that of the rod. How hot its surface becomes depends on how well it can release heat to the water. With a vapour film around it, this works much less well.",
          "At first, the rod can indeed release less heat. But the electrical power is still being supplied. Whatever is not transferred to the water heats up the rod."
        ],
        "correct": 0,
        "fehlvorstellungen": [
          null,
          "hotter_wall_more_heat",
          "wall_vs_saturation",
          "given_power"
        ]
      },
      {
        "id": "PHA-Q08",
        "kind": "Model limits",
        "source": "Beleg im Projekt",
        "nachlesen": [
          "PHA-H11",
          "PHA-H13"
        ],
        "text": "Imagine you want to answer a question with the three simulations of this topic. For which question are they **not** sufficient?",
        "options": [
          "How much heat do you need to bring 2 kg of water from 20 °C to the boil and evaporate all of it?",
          "How large is $\\alpha$ at the lower end of a 1 m high wall for a 0.15 mm thick film and $\\lambda_\\mathrm{l}$ = 0.6 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$?",
          "In film boiling, is more or less heat transferred when the surface becomes even hotter?",
          "How large is the critical heat flux of boiling water at ambient pressure, in $\\frac{\\mathrm{kW}}{\\mathrm{m}^2}$?"
        ],
        "why": [
          "The \"Phase change\" simulation is sufficient: with $m$ = 2 kg, it shows 672 kJ for heating and 4514 kJ for evaporating, which adds up to 5186 kJ. It also shows the superheating of the vapour, but this does not count here.",
          "The \"Condensate film\" simulation is sufficient: with a film thickness of 0.15 mm at the lower end and $\\lambda_\\mathrm{l}$ = 0.6 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$, it shows 4.00 $\\frac{\\mathrm{kW}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ there.",
          "The \"Boiling curve\" simulation is sufficient: in film boiling, i.e. beyond the Leidenfrost point, the curve rises again. More heat is transferred. Only the shape of the curve matters here.",
          "The \"Boiling curve\" simulation only shows a schematic curve: the order of the four regions is correct, but the values do not belong to any substance or pressure. For a design, you need measured values or an equation for your substance. Further reading: Assumptions of the simulations."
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
    "version": 90245725205041,
    "sourceVersion": "0.1"
  },
  "fallbacks": []
}};
