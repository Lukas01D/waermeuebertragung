window.WUE_LOCALES ||= {};
window.WUE_LOCALES["T07"] = {en:{
  "lesson": {
    "id": "T07",
    "chapter": "07_waermeuebertrager",
    "track": "core",
    "title": "Heat exchangers",
    "shortTitle": "Heat exchangers",
    "number": 7,
    "markdown": "> **Text to follow.** The text on “Overview” is still being written.\n\n> **Text to follow.** The list of terms is still being written."
  },
  "simulations": [
    {
      "model": "gleichstrom",
      "name": "Double pipe in parallel flow",
      "shortName": "Parallel flow",
      "original": "Parallel-flow.txt",
      "subtitle": "oil outside, water inside",
      "source": "Beleg im Projekt",
      "python": "07_waermeuebertrager/gleichstrom.py",
      "notebook": "07_waermeuebertrager/gleichstrom.ipynb",
      "readingHint": "Both streams enter on the left and run to the right.",
      "intro": "How it calculates: 200 sections one after another, starting at the common inlet.\n\n$$\\mathrm{d}\\dot Q = k \\cdot (T_\\mathrm{h} - T_\\mathrm{k}) \\cdot \\mathrm{d}A$$",
      "parameters": "| Slider | Meaning | Range | Default |\n|---|---|---|---|\n| $L$ | Pipe length | 0.5 to 3 m | 1.2 m |\n| $d_\\mathrm{i}$ | Inner diameter | 10 to 50 mm | 20 mm |\n| $k$ | Overall heat transfer coefficient | 50 to 1500 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ | 350 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ |\n| $T_\\mathrm{hot,in}$ | Oil inlet | 40 to 160 °C | 95 °C |\n| $T_\\mathrm{cold,in}$ | Water inlet | 0 to 80 °C | 20 °C |\n| $\\dot m_\\mathrm{hot}$ | Oil mass flow rate | 0.01 to 0.3 $\\frac{\\mathrm{kg}}{\\mathrm{s}}$ | 0.06 $\\frac{\\mathrm{kg}}{\\mathrm{s}}$ |\n| $\\dot m_\\mathrm{cold}$ | Water mass flow rate | 0.01 to 0.3 $\\frac{\\mathrm{kg}}{\\mathrm{s}}$ | 0.1 $\\frac{\\mathrm{kg}}{\\mathrm{s}}$ |",
      "units": "| Symbol | Quantity | Unit | Name in the code |\n|---|---|---|---|\n| $L$ | Pipe length | m | `L` |\n| $d_\\mathrm{i}$ | Inner diameter | mm | `Di` |\n| $k$ | Overall heat transfer coefficient | $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ | `U` |\n| $T_\\mathrm{hot,in}$ | Oil inlet | °C | `Th_in` |\n| $T_\\mathrm{cold,in}$ | Water inlet | °C | `Tc_in` |\n| $\\dot m_\\mathrm{hot}$ | Oil mass flow rate | $\\frac{\\mathrm{kg}}{\\mathrm{s}}$ | `m_dot_h` |\n| $\\dot m_\\mathrm{cold}$ | Water mass flow rate | $\\frac{\\mathrm{kg}}{\\mathrm{s}}$ | `m_dot_c` |",
      "mathParts": [
        {
          "id": "HEX-M01",
          "markdown": "> **Text to follow.** The explanation of the calculation is still being written."
        }
      ],
      "math": "> **Text to follow.** The explanation of the calculation is still being written.",
      "experiments": [
        {
          "id": "HEX-EX01",
          "markdown": "### Experiment 1 · Less cooling water\n\n**Imagine:** An oil cooler, the cooling water is almost shut off.\n\n- **Simulation:** Parallel flow\n- **What you change:** (1) $\\dot m_\\mathrm{cold}$ = 0.03 $\\frac{\\mathrm{kg}}{\\mathrm{s}}$; (2) $\\dot m_\\mathrm{cold}$ = 0.2 $\\frac{\\mathrm{kg}}{\\mathrm{s}}$\n- **What do you expect?** Does the water leave warmer or colder, and how does the heat flow rate change?",
          "aufloesung": "| | Start | Changed 1 | Changed 2 |\n|---|---|---|---|\n| $\\dot m_\\mathrm{cold}$ in $\\frac{\\mathrm{kg}}{\\mathrm{s}}$ | 0.1 | 0.03 | 0.2 |\n| Heat flow rate in W | 1736 | 1620 | 1762 |\n| Oil outlet in °C | 81.4 | 82.3 | 81.2 |\n| Water outlet in °C | 24.2 | 32.9 | 22.1 |\n\n> **Text to follow.** The explanation of experiment 1 is still being written.",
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
          "markdown": "### Experiment 2 · More area\n\n**Imagine:** The oil is to become colder, so the pipe is made longer.\n\n- **Simulation:** Parallel flow\n- **What you change:** (1) $L$ = 2.4 m; (2) $L$ = 3 m, $d_\\mathrm{i}$ = 50 mm, $k$ = 1500 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$\n- **What do you expect?** Does twice the length give twice the heat flow rate? How far can the oil be cooled?",
          "aufloesung": "| | Start | Changed 1 | Changed 2 |\n|---|---|---|---|\n| $L$ in m | 1.2 | 2.4 | 3 |\n| $d_\\mathrm{i}$ in mm | 20 | 20 | 50 |\n| $k$ in $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ | 350 | 350 | 1500 |\n| Heat flow rate in W | 1736 | 3063 | 7338 |\n| Oil outlet in °C | 81.4 | 71.0 | 37.6 |\n| Water outlet in °C | 24.2 | 27.3 | 37.6 |\n\n> **Text to follow.** The explanation of experiment 2 is still being written.",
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
      ],
      "notTranslated": false
    },
    {
      "model": "gegenstrom",
      "name": "Double pipe in counterflow",
      "shortName": "Counterflow",
      "original": "Counter-flow.txt",
      "subtitle": "fixed values",
      "source": "Beleg im Projekt",
      "python": "07_waermeuebertrager/gegenstrom.py",
      "notebook": "07_waermeuebertrager/gegenstrom.ipynb",
      "readingHint": "The water enters on the left, the oil on the right.",
      "intro": "How it calculates: 200 sections, matched to both inlet temperatures. The code has been adapted compared with the original.\n\n$$\\mathrm{d}\\dot Q = k \\cdot (T_\\mathrm{h} - T_\\mathrm{k}) \\cdot \\mathrm{d}A$$",
      "parameters": "This simulation has no sliders, it shows one fixed case.",
      "units": "Pipe: $L$ = 1.0 m, $d_\\mathrm{i}$ = 25 mm, $k$ = 900 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$",
      "mathParts": [
        {
          "id": "HEX-M02",
          "markdown": "> **Text to follow.** The explanation of the calculation is still being written."
        }
      ],
      "math": "> **Text to follow.** The explanation of the calculation is still being written.",
      "experiments": [
        {
          "id": "HEX-EX91",
          "markdown": "### For comparison\n\n> **Note.** There is no separate experiment for this simulation; compare it with experiment 6."
        }
      ],
      "notTranslated": false
    },
    {
      "model": "eps_ntu",
      "name": "Effectiveness and NTU",
      "shortName": "ε-NTU",
      "original": "Cross-flow (Effectiveness–NTU method).txt",
      "subtitle": "three flow arrangements",
      "source": "Beleg im Projekt",
      "python": "07_waermeuebertrager/eps_ntu.py",
      "notebook": "07_waermeuebertrager/eps_ntu.ipynb",
      "readingHint": "The water always enters on the left, the oil only in parallel flow.",
      "intro": "How it calculates: equation for the effectiveness, then heat flow rate and outlet temperatures. The code has been adapted compared with the original.\n\n$$\\varepsilon = \\frac{\\dot Q}{\\dot Q_\\mathrm{max}}$$\n\n$$\\dot Q_\\mathrm{max} = \\dot C_\\mathrm{min} \\cdot (T_\\mathrm{hot,in} - T_\\mathrm{cold,in})$$\n\n$$\\mathrm{NTU} = \\frac{k \\cdot A}{\\dot C_\\mathrm{min}}$$",
      "parameters": "| Slider | Meaning | Range | Default |\n|---|---|---|---|\n| Flow arrangement | Flow arrangement | 3 options | Parallel flow |\n| $L$ | Pipe length | 0.5 to 3 m | 1.2 m |\n| $d_\\mathrm{i}$ | Inner diameter | 10 to 50 mm | 20 mm |\n| $k$ | Overall heat transfer coefficient | 50 to 1500 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ | 350 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ |\n| $T_\\mathrm{hot,in}$ | Oil inlet | 40 to 160 °C | 95 °C |\n| $T_\\mathrm{cold,in}$ | Water inlet | 0 to 80 °C | 20 °C |\n| $\\dot m_\\mathrm{hot}$ | Oil mass flow rate | 0.01 to 0.3 $\\frac{\\mathrm{kg}}{\\mathrm{s}}$ | 0.06 $\\frac{\\mathrm{kg}}{\\mathrm{s}}$ |\n| $\\dot m_\\mathrm{cold}$ | Water mass flow rate | 0.01 to 0.3 $\\frac{\\mathrm{kg}}{\\mathrm{s}}$ | 0.1 $\\frac{\\mathrm{kg}}{\\mathrm{s}}$ |",
      "units": "| Symbol | Quantity | Unit | Name in the code |\n|---|---|---|---|\n| Flow arrangement | Flow arrangement | no unit | `arrangement` |\n| $L$ | Pipe length | m | `L` |\n| $d_\\mathrm{i}$ | Inner diameter | mm | `Di` |\n| $k$ | Overall heat transfer coefficient | $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ | `U` |\n| $T_\\mathrm{hot,in}$ | Oil inlet | °C | `Th_in` |\n| $T_\\mathrm{cold,in}$ | Water inlet | °C | `Tc_in` |\n| $\\dot m_\\mathrm{hot}$ | Oil mass flow rate | $\\frac{\\mathrm{kg}}{\\mathrm{s}}$ | `m_dot_h` |\n| $\\dot m_\\mathrm{cold}$ | Water mass flow rate | $\\frac{\\mathrm{kg}}{\\mathrm{s}}$ | `m_dot_c` |",
      "mathParts": [
        {
          "id": "HEX-M03",
          "markdown": "> **Text to follow.** The explanation of the calculation is still being written."
        }
      ],
      "math": "> **Text to follow.** The explanation of the calculation is still being written.",
      "experiments": [
        {
          "id": "HEX-EX03",
          "markdown": "### Experiment 3 · Connections swapped\n\n**Imagine:** A double pipe, the oil connections are swapped.\n\n- **Simulation:** ε-NTU\n- **What you change:** (1) Counterflow; (2) $L$ = 3 m, $d_\\mathrm{i}$ = 50 mm, $\\dot m_\\mathrm{cold}$ = 0.03 $\\frac{\\mathrm{kg}}{\\mathrm{s}}$; (3) Counterflow, $L$ = 3 m, $d_\\mathrm{i}$ = 50 mm, $\\dot m_\\mathrm{cold}$ = 0.03 $\\frac{\\mathrm{kg}}{\\mathrm{s}}$\n- **What do you expect?** For which of the two heat exchangers is the change worthwhile?",
          "aufloesung": "| | Start | Changed 1 | Changed 2 | Changed 3 |\n|---|---|---|---|---|\n| Flow arrangement | Parallel flow | Counterflow | Parallel flow | Counterflow |\n| $L$ in m | 1.2 | 1.2 | 3 | 3 |\n| $d_\\mathrm{i}$ in mm | 20 | 20 | 50 | 50 |\n| $\\dot m_\\mathrm{cold}$ in $\\frac{\\mathrm{kg}}{\\mathrm{s}}$ | 0.1 | 0.1 | 0.03 | 0.03 |\n| Heat flow rate in W | 1735 | 1742 | 4397 | 5371 |\n| Effectiveness ε | 0.181 | 0.182 | 0.468 | 0.571 |\n| NTU | 0.206 | 0.206 | 1.32 | 1.32 |\n| Ratio C* | 0.306 | 0.306 | 0.980 | 0.980 |\n| Oil outlet in °C | 81.4 | 81.4 | 60.6 | 53.0 |\n| Water outlet in °C | 24.2 | 24.2 | 55.1 | 62.9 |\n\n> **Text to follow.** The explanation of experiment 3 is still being written.",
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
          "markdown": "### Experiment 4 · Less oil\n\n**Imagine:** The oil pump runs more slowly.\n\n- **Simulation:** ε-NTU\n- **What you change:** $\\dot m_\\mathrm{hot}$: 0.06 → 0.02 $\\frac{\\mathrm{kg}}{\\mathrm{s}}$\n- **What do you expect?** Effectiveness and heat flow rate: both up, both down or different?",
          "aufloesung": "| | Start | Changed |\n|---|---|---|\n| $\\dot m_\\mathrm{hot}$ in $\\frac{\\mathrm{kg}}{\\mathrm{s}}$ | 0.06 | 0.02 |\n| Heat flow rate in W | 1735 | 1435 |\n| Effectiveness ε | 0.181 | 0.449 |\n| NTU | 0.206 | 0.619 |\n| Ratio C* | 0.306 | 0.102 |\n| Oil outlet in °C | 81.4 | 61.3 |\n| Water outlet in °C | 24.2 | 23.4 |\n\n> **Text to follow.** The explanation of experiment 4 is still being written.",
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
          "markdown": "### Experiment 5 · A lot of water\n\n**Imagine:** Cooling with a lot of river water.\n\n- **Simulation:** ε-NTU\n- **What you change:** (1) Counterflow; (2) $\\dot m_\\mathrm{cold}$ = 0.3 $\\frac{\\mathrm{kg}}{\\mathrm{s}}$; (3) Counterflow, $\\dot m_\\mathrm{cold}$ = 0.3 $\\frac{\\mathrm{kg}}{\\mathrm{s}}$\n- **What do you expect?** Does the advantage of counterflow become larger or smaller?",
          "aufloesung": "| | Start | Changed 1 | Changed 2 | Changed 3 |\n|---|---|---|---|---|\n| Flow arrangement | Parallel flow | Counterflow | Parallel flow | Counterflow |\n| $\\dot m_\\mathrm{cold}$ in $\\frac{\\mathrm{kg}}{\\mathrm{s}}$ | 0.03 | 0.03 | 0.3 | 0.3 |\n| Heat flow rate in W | 4397 | 5371 | 6602 | 6796 |\n| Effectiveness ε | 0.468 | 0.571 | 0.688 | 0.709 |\n| NTU | 1.32 | 1.32 | 1.29 | 1.29 |\n| Ratio C* | 0.980 | 0.980 | 0.102 | 0.102 |\n| Oil outlet in °C | 60.6 | 53.0 | 43.4 | 41.8 |\n| Water outlet in °C | 55.1 | 62.9 | 25.3 | 25.4 |\n\n> **Text to follow.** The explanation of experiment 5 is still being written.",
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
          "markdown": "### Experiment 6 · Counterflow along the pipe\n\n**Imagine:** The oil enters at the other end.\n\n- **Simulation:** ε-NTU\n- **What you change:** nothing, just read the plot\n- **What do you expect?** Which stream leaves the heat exchanger warmer?",
          "aufloesung": "| | Start |\n|---|---|\n| Heat flow rate in W | 5371 |\n| Effectiveness ε | 0.571 |\n| NTU | 1.32 |\n| Ratio C* | 0.980 |\n| Oil outlet in °C | 53.0 |\n| Water outlet in °C | 62.9 |\n\n> **Text to follow.** The explanation of experiment 6 is still being written.",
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
      ],
      "notTranslated": false
    },
    {
      "model": "kreuzstrom",
      "name": "Cross-flow with correction factor",
      "shortName": "Cross-flow",
      "original": "Cross-flow (Correction factor method).txt",
      "subtitle": "oil mixed, water unmixed",
      "source": "Beleg im Projekt",
      "python": "07_waermeuebertrager/kreuzstrom.py",
      "notebook": "07_waermeuebertrager/kreuzstrom.ipynb",
      "readingHint": "The black dot is your operating point on the blue curve for your R.",
      "intro": "How it calculates: outlet temperatures from the cross-flow equation, then φ. The code has been adapted compared with the original.\n\n$$\\dot Q = k \\cdot A \\cdot \\phi \\cdot \\Delta T_{\\ln,\\mathrm{counter}}$$\n\n$$P = \\frac{T_\\mathrm{cold,out} - T_\\mathrm{cold,in}}{T_\\mathrm{hot,in} - T_\\mathrm{cold,in}}$$\n\n$$R = \\frac{\\dot C_\\mathrm{cold}}{\\dot C_\\mathrm{hot}}$$",
      "parameters": "| Slider | Meaning | Range | Default |\n|---|---|---|---|\n| $k \\cdot A$ | Overall coefficient times area | 50 to 1500 $\\frac{\\mathrm{W}}{\\mathrm{K}}$ | 350 $\\frac{\\mathrm{W}}{\\mathrm{K}}$ |\n| $T_\\mathrm{hot,in}$ | Oil inlet | 81 to 160 °C | 95 °C |\n| $T_\\mathrm{cold,in}$ | Water inlet | 0 to 80 °C | 20 °C |\n| $\\dot m_\\mathrm{hot}$ | Oil mass flow rate | 0.01 to 0.3 $\\frac{\\mathrm{kg}}{\\mathrm{s}}$ | 0.06 $\\frac{\\mathrm{kg}}{\\mathrm{s}}$ |\n| $\\dot m_\\mathrm{cold}$ | Water mass flow rate | 0.01 to 0.3 $\\frac{\\mathrm{kg}}{\\mathrm{s}}$ | 0.1 $\\frac{\\mathrm{kg}}{\\mathrm{s}}$ |",
      "units": "| Symbol | Quantity | Unit | Name in the code |\n|---|---|---|---|\n| $k \\cdot A$ | Overall coefficient times area | $\\frac{\\mathrm{W}}{\\mathrm{K}}$ | `UA` |\n| $T_\\mathrm{hot,in}$ | Oil inlet | °C | `Th_in` |\n| $T_\\mathrm{cold,in}$ | Water inlet | °C | `Tc_in` |\n| $\\dot m_\\mathrm{hot}$ | Oil mass flow rate | $\\frac{\\mathrm{kg}}{\\mathrm{s}}$ | `m_dot_h` |\n| $\\dot m_\\mathrm{cold}$ | Water mass flow rate | $\\frac{\\mathrm{kg}}{\\mathrm{s}}$ | `m_dot_c` |",
      "mathParts": [
        {
          "id": "HEX-M04",
          "markdown": "> **Text to follow.** The explanation of the calculation is still being written."
        }
      ],
      "math": "> **Text to follow.** The explanation of the calculation is still being written.",
      "experiments": [
        {
          "id": "HEX-EX07",
          "markdown": "### Experiment 7 · Cross-flow, growing area\n\n**Imagine:** An oil cooler in cross-flow is given more and more area.\n\n- **Simulation:** Cross-flow\n- **What you change:** (1) $k \\cdot A$ = 350 $\\frac{\\mathrm{W}}{\\mathrm{K}}$; (2) $k \\cdot A$ = 1500 $\\frac{\\mathrm{W}}{\\mathrm{K}}$\n- **What do you expect?** How far does cross-flow fall behind counterflow?",
          "aufloesung": "| | Start | Changed 1 | Changed 2 |\n|---|---|---|---|\n| $k \\cdot A$ in $\\frac{\\mathrm{W}}{\\mathrm{K}}$ | 100 | 350 | 1500 |\n| Heat flow rate in W | 4806 | 8087 | 9190 |\n| Correction factor φ | 0.975 | 0.819 | 0.348 |\n| P | 0.153 | 0.258 | 0.293 |\n| R | 3.27 | 3.27 | 3.27 |\n| ΔT_ln in counterflow in K | 49.3 | 28.2 | 17.6 |\n| Oil outlet in °C | 57.4 | 31.7 | 23.1 |\n| Water outlet in °C | 31.5 | 39.4 | 42.0 |\n\n> **Text to follow.** The explanation of experiment 7 is still being written.",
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
      "title": "Heat exchangers at a glance",
      "blocks": [
        {
          "id": "HEX-H01",
          "markdown": "> **Text to follow.** The text on “Overview” is still being written."
        },
        {
          "id": "HEX-H02",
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
            "id": "HEX-LZ01",
            "markdown": "**After completing this topic, you will be able to …**\n\n1. sketch and explain the temperature profiles for parallel flow and counterflow.\n2. use the energy balance of both streams to calculate the heat flow rate and missing outlet temperatures.\n3. calculate the required area with the log mean temperature difference and explain why a simple mean value is not enough.\n4. explain why counterflow transfers more heat than parallel flow.\n\n> **Draft.** The learning objectives may still change."
          },
          {
            "id": "HEX-VF01",
            "markdown": "**Something to think about first**\n\n- Can the cold fluid leave warmer than the hot fluid at its outlet?\n- Area, k, both mass flow rates and both inlet temperatures are known, but no outlet temperature: can you still find the heat flow rate?"
          }
        ]
      },
      {
        "id": "grundlagen",
        "title": "Fundamentals",
        "blocks": [
          {
            "id": "HEX-H03",
            "markdown": "### Parallel flow, counterflow, cross-flow\n\n> **Text to follow.** The text on “Parallel flow, counterflow, cross-flow” is still being written.\n\n![Parallel flow, counterflow and cross-flow](07_waermeuebertrager/en/abbildungen/skizze_stromfuehrung.svg)\n\n![Temperature profiles in parallel flow and counterflow](07_waermeuebertrager/en/abbildungen/skizze_gleich_gegen.svg)"
          },
          {
            "id": "HEX-H04",
            "markdown": "### Energy balance of the two streams\n\n> **Text to follow.** The text on “Energy balance of the two streams” is still being written.\n\n$$\\dot Q = \\dot C_\\mathrm{hot} \\cdot (T_\\mathrm{hot,in} - T_\\mathrm{hot,out})$$\n\n$$\\dot Q = \\dot C_\\mathrm{cold} \\cdot (T_\\mathrm{cold,out} - T_\\mathrm{cold,in})$$\n\n![Balance of the hot and the cold stream](07_waermeuebertrager/en/abbildungen/skizze_bilanz.svg)"
          },
          {
            "id": "HEX-H05",
            "markdown": "### The log mean temperature difference\n\n> **Text to follow.** The text on “The log mean temperature difference” is still being written.\n\n$$\\dot Q = k \\cdot A \\cdot \\Delta T_{\\ln}$$\n\n$$\\Delta T_{\\ln} = \\frac{\\Delta T_1 - \\Delta T_2}{\\ln(\\Delta T_1/\\Delta T_2)}$$\n\n![Temperature difference and mean values in parallel flow](07_waermeuebertrager/en/abbildungen/skizze_dt_ln.svg)"
          },
          {
            "id": "HEX-H06",
            "markdown": "### Why counterflow transfers more\n\n> **Text to follow.** The text on “Why counterflow transfers more” is still being written."
          },
          {
            "id": "HEX-H07",
            "markdown": "### Effectiveness and NTU\n\n> **Text to follow.** The text on “Effectiveness and NTU” is still being written.\n\n$$\\varepsilon = \\frac{\\dot Q}{\\dot Q_\\mathrm{max}}$$\n\n$$\\dot Q_\\mathrm{max} = \\dot C_\\mathrm{min} \\cdot (T_\\mathrm{hot,in} - T_\\mathrm{cold,in})$$\n\n$$\\mathrm{NTU} = \\frac{k \\cdot A}{\\dot C_\\mathrm{min}}$$\n\n![Effectiveness over NTU](07_waermeuebertrager/en/abbildungen/skizze_eps_ntu.svg)"
          },
          {
            "id": "HEX-H08",
            "markdown": "> **Text to follow.** The text on “Common misconception” is still being written."
          },
          {
            "id": "HEX-H09",
            "markdown": "> **Text to follow.** The text on “Example” is still being written."
          }
        ]
      },
      {
        "id": "vertiefung",
        "title": "In depth: Cross-flow and fouling",
        "blocks": [
          {
            "id": "HEX-H10",
            "markdown": "> **Text to follow.** The text on “In depth: Cross-flow and fouling” is still being written.\n\n$$\\dot Q = k \\cdot A \\cdot \\phi \\cdot \\Delta T_{\\ln,\\mathrm{counter}}$$\n\n![Pipe wall with fouling and resistances in series](07_waermeuebertrager/en/abbildungen/skizze_fouling.svg)"
          }
        ]
      },
      {
        "id": "problem",
        "title": "Physical problem",
        "blocks": [
          {
            "id": "HEX-H11",
            "markdown": "> **Text to follow.** The text on “Physical problem” is still being written."
          },
          {
            "id": "HEX-H13",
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
            "id": "HEX-H16",
            "markdown": "| Simulation | How it calculates | What you can change | What you see |\n|---|---|---|---|\n| **Parallel flow** | 200 sections one after another, starting at the common inlet | $L$, $d_\\mathrm{i}$, $k$, $T_\\mathrm{hot,in}$, $T_\\mathrm{cold,in}$, $\\dot m_\\mathrm{hot}$, $\\dot m_\\mathrm{cold}$ | temperature of oil and water along the pipe, heat flow rate |\n| **Counterflow** | 200 sections, matched to both inlet temperatures | nothing, fixed values | temperature of oil and water along the pipe, heat flow rate |\n| **ε-NTU** | equation for the effectiveness, then heat flow rate and outlet temperatures | Flow arrangement, $L$, $d_\\mathrm{i}$, $k$, $T_\\mathrm{hot,in}$, $T_\\mathrm{cold,in}$, $\\dot m_\\mathrm{hot}$, $\\dot m_\\mathrm{cold}$ | temperature profile, effectiveness, NTU, heat flow rate |\n| **Cross-flow** | outlet temperatures from the cross-flow equation, then φ | $k \\cdot A$, $T_\\mathrm{hot,in}$, $T_\\mathrm{cold,in}$, $\\dot m_\\mathrm{hot}$, $\\dot m_\\mathrm{cold}$ | correction factor over P, your operating point, heat flow rate |"
          }
        ]
      },
      {
        "id": "ergebnisse",
        "title": "How to read the results",
        "blocks": [
          {
            "id": "HEX-H14",
            "markdown": "> **Text to follow.** The text on “How to read the results” is still being written."
          }
        ]
      },
      {
        "id": "kernaussagen",
        "title": "Key points",
        "blocks": [
          {
            "id": "HEX-H15",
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
        "id": "HEX-A01",
        "titel": "Cooling milk with well water",
        "source": "Beleg im Projekt",
        "bild": {
          "src": "07_waermeuebertrager/en/abbildungen/aufgabe_milch.svg",
          "alt": "On the left, a milk churn and a well with the given values: milk 0.5 kilograms per second, from 36 to 12 degrees Celsius; water 1.0 kilogram per second, inlet 9 degrees Celsius, outlet with a question mark. On the right, an empty diagram, temperature over area, with marks at 36, 12 and 9 degrees Celsius on the temperature axis."
        },
        "text": "Imagine a farm where fresh milk is cooled with well water straight after milking. Milk and water flow through a heat exchanger in counterflow.\n\n**Given:**\n\n- milk: mass flow rate 0.5 $\\frac{\\mathrm{kg}}{\\mathrm{s}}$, $c_p$ = 3.94 $\\frac{\\mathrm{kJ}}{\\mathrm{kg}\\cdot\\mathrm{K}}$, cooled from 36 °C to 12 °C\n- water: mass flow rate 1.0 $\\frac{\\mathrm{kg}}{\\mathrm{s}}$, $c_p$ = 4.18 $\\frac{\\mathrm{kJ}}{\\mathrm{kg}\\cdot\\mathrm{K}}$, enters at 9 °C\n- steady-state operation, no heat loss to the surroundings, $k$ is uniform\n\na) Calculate the heat flow rate and the outlet temperature of the water.\nb) Which temperatures of milk and water face each other at the two ends? Use them to calculate $\\Delta T_{\\ln}$ and $k \\cdot A$.\nc) Could the milk also be cooled to 12 °C in parallel flow with the same mass flow rates if the area were as large as you like? Justify your answer with a temperature.",
        "denkanstoss": "For the balance, you need the inlet and outlet of the same stream; for $\\Delta T_{\\ln}$, you need the temperatures of milk and water at the same end. It helps to sketch both temperatures along the area. For c): which common temperature do the two streams approach if they flow side by side in the same direction for a very long distance?",
        "musterantwort": "a) The milk releases $\\dot Q = \\dot m \\cdot c_p \\cdot (T_\\mathrm{in} - T_\\mathrm{out}) = 0.5 \\cdot 3.94 \\cdot 24\\ \\mathrm{kW}$ = 47.3 kW. The water absorbs the same heat flow rate. With $\\dot m \\cdot c_p$ = 4.18 $\\frac{\\mathrm{kW}}{\\mathrm{K}}$, it warms up by 11.3 K and leaves at 20.3 °C.\nb) In counterflow, the water leaves where the milk enters: $\\Delta T_1$ = 36 °C − 20.3 °C = 15.7 K. At the other end, the milk leaves and the water enters: $\\Delta T_2$ = 12 °C − 9 °C = 3 K. This gives $\\Delta T_{\\ln} = \\frac{15.7\\ \\mathrm{K} - 3\\ \\mathrm{K}}{\\ln(15.7/3)}$ = 7.67 K and $k \\cdot A = \\frac{\\dot Q}{\\Delta T_{\\ln}}$ = 6.2 $\\frac{\\mathrm{kW}}{\\mathrm{K}}$.\nc) No. In parallel flow, the two streams approach a common temperature $T$. By then, the milk has released as much heat as the water has absorbed. For the milk, $\\dot m \\cdot c_p$ is 1.97 $\\frac{\\mathrm{kW}}{\\mathrm{K}}$; for the water, it is 4.18 $\\frac{\\mathrm{kW}}{\\mathrm{K}}$: $1.97 \\cdot (36\\ \\text{°C} - T) = 4.18 \\cdot (T - 9\\ \\text{°C})$, so $T$ = 17.6 °C. In parallel flow, the milk does not get any colder than this, even with a very large area. In counterflow, it finally meets the water entering at 9 °C and can therefore reach 12 °C.\nYou can also argue like this: the water would have to leave at 20.3 °C, warmer than the milk at 12 °C. This is only possible in counterflow.",
        "checkliste": [
          "I used the balance of the milk to calculate about 47.3 kW and then an outlet temperature of about 20.3 °C for the water.",
          "I paired the ends correctly: milk at its inlet with water at its outlet (15.7 K), milk at its outlet with water at its inlet (3 K).",
          "I calculated about 7.7 K for $\\Delta T_{\\ln}$ and about 6.2 $\\frac{\\mathrm{kW}}{\\mathrm{K}}$ for $k \\cdot A$, and I gave the unit of $k \\cdot A$.",
          "I used a temperature to justify why it does not work in parallel flow: the milk never gets colder than 17.6 °C there, or: the water would have to leave warmer than the milk."
        ]
      },
      {
        "id": "HEX-A02",
        "titel": "Ventilation with heat recovery",
        "source": "Beleg im Projekt",
        "bild": {
          "src": "07_waermeuebertrager/en/abbildungen/aufgabe_lueftung.svg",
          "alt": "Section through a house with a heat exchanger drawn as a box. Stale air at 20 degrees Celsius goes from the flat into the box and then outdoors; fresh air at 0 degrees Celsius goes from outdoors into the box and then into the flat, where there is a question mark. Both air streams: 0.05 kilograms per second each."
        },
        "text": "Imagine a flat with a ventilation system in winter. In a heat exchanger, the stale air preheats the fresh outdoor air without mixing with it.\n\n**Given:**\n\n- stale air: enters at 20 °C; fresh air: enters at 0 °C\n- both air streams: mass flow rate 0.05 $\\frac{\\mathrm{kg}}{\\mathrm{s}}$ each, $c_p$ = 1006 $\\frac{\\mathrm{J}}{\\mathrm{kg}\\cdot\\mathrm{K}}$\n- $k$ = 20 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$, $A$ = 10 $\\mathrm{m}^2$\n- dry air (nothing condenses), steady-state operation, no heat loss to the surroundings, $k$ is uniform\n- for $C^*$ = 1: $\\varepsilon = \\frac{\\mathrm{NTU}}{1 + \\mathrm{NTU}}$ in counterflow and $\\varepsilon = \\frac{1 - \\exp(-2 \\cdot \\mathrm{NTU})}{2}$ in parallel flow\n\na) Show that $C^*$ = 1 and calculate NTU.\nb) At what temperature does the fresh air leave the heat exchanger in counterflow, and at what temperature in parallel flow?\nc) The area is doubled. First predict which flow arrangement benefits more. Then calculate it and explain the difference.",
        "denkanstoss": "The effectiveness tells you what fraction of the maximum possible temperature rise the fresh air reaches. How warm could it become at most? For c), think about which temperature the two air streams approach in parallel flow.",
        "musterantwort": "a) The mass flow rate and $c_p$ are the same for both air streams, so their heat capacity rates are the same too: $\\dot C = \\dot m \\cdot c_p$ = 50.3 $\\frac{\\mathrm{W}}{\\mathrm{K}}$. Therefore $C^* = \\frac{\\dot C_\\mathrm{min}}{\\dot C_\\mathrm{max}}$ = 1. With $k \\cdot A$ = 200 $\\frac{\\mathrm{W}}{\\mathrm{K}}$, this gives $\\mathrm{NTU} = \\frac{k \\cdot A}{\\dot C_\\mathrm{min}} \\approx$ 4.0.\nb) The fresh air could warm up by 20 K at most, from 0 °C to 20 °C. In counterflow, $\\varepsilon = \\frac{4}{5}$ = 0.80, so the fresh air leaves at 0.80 · 20 K above 0 °C, which is 16 °C. In parallel flow, $\\varepsilon = \\frac{1 - \\exp(-8)}{2} \\approx$ 0.50, which gives 10 °C.\nc) With twice the area, NTU is about 8. In counterflow, $\\varepsilon$ rises to 0.89, and the fresh air reaches 17.8 °C. In parallel flow, it stays at 10 °C. There, the two air streams approach the same temperature; with equal heat capacity rates, this is exactly halfway between 0 °C and 20 °C. After that, there is no temperature difference left, and more area does not transfer any more heat. In counterflow, the fresh air that has already warmed up meets the stale air entering at 20 °C at the end. That is why a temperature difference remains at every point.",
        "checkliste": [
          "I justified $C^*$ = 1 with the equal mass flow rates and the equal $c_p$, and I calculated an NTU of about 4.",
          "I calculated the temperature of the fresh air from the effectiveness: about 16 °C in counterflow, about 10 °C in parallel flow.",
          "I checked that both results lie between the inlet temperatures of 0 °C and 20 °C.",
          "I calculated that twice the area gives about 17.8 °C in counterflow and changes almost nothing in parallel flow.",
          "I explained that in parallel flow the two air streams approach a common temperature of 10 °C and the temperature difference disappears there."
        ]
      },
      {
        "id": "HEX-A03",
        "titel": "How long does the pipe have to be?",
        "source": "Beleg im Projekt",
        "bild": {
          "src": "07_waermeuebertrager/en/abbildungen/aufgabe_oelkuehler.svg",
          "alt": "Longitudinal section through a double pipe, water inside, oil outside, both flowing to the right. Oil: inlet 95 degrees Celsius, outlet 75 degrees Celsius. Water: inlet 20 degrees Celsius, outlet with a question mark. Inner diameter of the inner pipe 20 millimetres, length with a question mark."
        },
        "text": "Imagine an oil cooler made of two pipes, one inside the other: water flows inside, oil outside, both in the same direction. The oil has to leave at 75 °C.\n\n**Given:**\n\n- inner pipe: $d_\\mathrm{i}$ = 20 mm; $k$ = 350 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$, based on the inner surface of this pipe\n- oil: mass flow rate 0.06 $\\frac{\\mathrm{kg}}{\\mathrm{s}}$, $c_p$ = 2131 $\\frac{\\mathrm{J}}{\\mathrm{kg}\\cdot\\mathrm{K}}$, enters at 95 °C\n- water: mass flow rate 0.10 $\\frac{\\mathrm{kg}}{\\mathrm{s}}$, $c_p$ = 4178 $\\frac{\\mathrm{J}}{\\mathrm{kg}\\cdot\\mathrm{K}}$, enters at 20 °C\n- steady-state operation, no heat loss to the surroundings, $k$ is uniform\n\na) Calculate the heat flow rate and the outlet temperature of the water.\nb) Calculate $\\Delta T_{\\ln}$, the required area and the length of the pipe. Check your result in the \"Parallel flow\" simulation: keep the default values and set your length, rounded to 0.1 m.\nc) Someone uses the temperature difference at the inlet instead of $\\Delta T_{\\ln}$. Predict whether this makes the pipe too short or too long, and explain why. Then calculate this length and check it in the simulation as well.",
        "denkanstoss": "The heat is transferred through the wall of the inner pipe: which area is this, and how does it depend on the length? In parallel flow, both inlets are at the same end.",
        "musterantwort": "a) The oil releases $\\dot Q = \\dot m \\cdot c_p \\cdot (T_\\mathrm{in} - T_\\mathrm{out}) = 0.06 \\cdot 2131 \\cdot 20\\ \\mathrm{W}$ = 2557 W. The water absorbs the same heat flow rate. With $\\dot m \\cdot c_p$ = 417.8 $\\frac{\\mathrm{W}}{\\mathrm{K}}$, it warms up by 6.1 K and leaves at 26.1 °C.\nb) At the inlet, $\\Delta T_1$ = 95 °C − 20 °C = 75 K; at the outlet, $\\Delta T_2$ = 75 °C − 26.1 °C = 48.9 K. This gives $\\Delta T_{\\ln} = \\frac{75\\ \\mathrm{K} - 48.9\\ \\mathrm{K}}{\\ln(75/48.9)}$ = 61.0 K and $A = \\frac{\\dot Q}{k \\cdot \\Delta T_{\\ln}}$ = 0.120 $\\mathrm{m}^2$. The heat is transferred through the lateral surface $A = \\pi \\cdot d_\\mathrm{i} \\cdot L$, so $L$ = 1.91 m. With $L$ = 1.9 m, the simulation shows outlet temperatures of 75.0 °C for the oil and 26.1 °C for the water.\nc) The pipe will be too short. In parallel flow, the temperature difference is largest at the inlet and smaller everywhere further along the pipe. If you calculate with 75 K, you treat every section of the pipe as if it transferred as much heat as the first one. The result is only $A = \\frac{\\dot Q}{k \\cdot 75\\ \\mathrm{K}}$ = 0.097 $\\mathrm{m}^2$ and $L$ = 1.55 m. With $L$ = 1.6 m, the oil in the simulation still leaves at 77.6 °C, which is too warm.",
        "checkliste": [
          "I calculated a heat flow rate of about 2557 W and an outlet temperature of about 26.1 °C for the water.",
          "I calculated a $\\Delta T_{\\ln}$ of about 61 K from the differences at both ends (75 K and 48.9 K).",
          "I used the lateral surface $\\pi \\cdot d_\\mathrm{i} \\cdot L$, not the cross-section, and obtained about 1.9 m.",
          "I checked my result in the \"Parallel flow\" simulation: the oil leaves at about 75 °C.",
          "I explained that the temperature difference at the inlet makes the pipe too short, because the difference becomes smaller along the pipe, and I checked this in the simulation with 1.6 m (oil at about 77.6 °C)."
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
      "overview": "Heat exchangers at a glance",
      "lernziele": "Learning objectives",
      "grundlagen": "Fundamentals",
      "problem": "Physical problem",
      "copilot": "What the simulations do",
      "ergebnisse": "How to read the results",
      "vertiefung": "In depth: Cross-flow and fouling",
      "kernaussagen": "Key points"
    },
    "thema": {
      "nummer": 7,
      "titel": "Heat exchangers",
      "kurz": "Heat exchangers"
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
      "flow_arrangement": {
        "ziel": "HEX-H03",
        "text": "Confused the temperature profiles of parallel flow and counterflow"
      },
      "curves_cross": {
        "ziel": "HEX-H03",
        "text": "Assumed that the temperature curves of the two streams can cross"
      },
      "phase_change_profile": {
        "ziel": "HEX-H03",
        "text": "Mistook a temperature profile with condensation or evaporation for one without"
      },
      "outlet_temperature_as_heat": {
        "ziel": "HEX-H04",
        "text": "Judged the heat flow rate by the outlet temperature alone"
      },
      "balance_incomplete": {
        "ziel": "HEX-H04",
        "text": "Did not consider mass flow rate and temperature change together in the energy balance"
      },
      "wrong_delta_t": {
        "ziel": "HEX-H05",
        "text": "Confused the temperature change of one stream with the temperature difference between the two streams"
      },
      "ends_mispaired": {
        "ziel": "HEX-H05",
        "text": "Paired the temperatures at the ends of a counterflow heat exchanger incorrectly"
      },
      "arithmetic_mean": {
        "ziel": "HEX-H05",
        "text": "Used the arithmetic mean instead of the log mean temperature difference"
      },
      "area_relation": {
        "ziel": "HEX-H05",
        "text": "Misjudged how area, k and temperature difference are related"
      },
      "inlet_difference": {
        "ziel": "HEX-H06",
        "text": "Considered only the temperature difference at the inlet"
      },
      "given_quantities": {
        "ziel": "HEX-H07",
        "text": "Misjudged which data a calculation method needs"
      },
      "effectiveness_as_heat": {
        "ziel": "HEX-H07",
        "text": "Inferred the heat flow rate from the effectiveness alone or overlooked what it means"
      },
      "model_limits": {
        "ziel": "HEX-H13",
        "text": "Overlooked the limits of the simulations"
      }
    },
    "selbstcheck": {
      "explain": "I can sketch and explain the temperature profiles for parallel flow and counterflow.",
      "terms": "I can use the energy balance of both streams to calculate the heat flow rate and missing outlet temperatures.",
      "reasoning": "I can calculate the required area with the log mean temperature difference and explain why a simple mean value is not enough.",
      "oral": "I can explain why counterflow transfers more heat than parallel flow."
    }
  },
  "quiz": {
    "questions": [
      {
        "id": "HEX-Q01",
        "kind": "Understanding",
        "source": "Beleg im Projekt",
        "bild": {
          "src": "07_waermeuebertrager/en/abbildungen/quiz_profile.svg",
          "alt": "Four diagrams A to D, temperature over area, each with one curve for oil and one for water. A: oil falls, water rises, the curves approach each other. B: oil falls, water rises, the curves cross. C: both curves fall, oil is above water everywhere. D: oil is horizontal, water rises."
        },
        "nachlesen": [
          "HEX-H03",
          "HEX-EX06"
        ],
        "text": "Imagine a double pipe: hot oil heats water, and neither of them boils or condenses. The sketches show the temperature of both streams along the area. Which one matches counterflow?",
        "options": [
          "Sketch A",
          "Sketch B",
          "Sketch C",
          "Sketch D"
        ],
        "why": [
          "Here, both streams enter on the left: the oil becomes colder towards the right, the water becomes warmer, and the curves approach each other. This is parallel flow.",
          "To the right of the crossing point, the water would be warmer than the oil and would still keep heating up. This is impossible in any flow arrangement: heat is only transferred from the warmer to the colder stream.",
          "The oil enters on the left and becomes colder towards the right. The water enters on the right and becomes warmer towards the left. That is why both curves fall towards the right, and the oil is warmer than the water at every point. In Experiment 6, the oil enters on the right, so both curves rise. Further reading: Fundamentals (Parallel flow, counterflow, cross-flow); Experiment 6.",
          "The oil releases heat here but still has the same temperature everywhere. This is only possible if it condenses, and that is ruled out here."
        ],
        "correct": 2,
        "fehlvorstellungen": [
          "flow_arrangement",
          "curves_cross",
          null,
          "phase_change_profile"
        ]
      },
      {
        "id": "HEX-Q02",
        "kind": "Applying",
        "source": "Beleg im Projekt",
        "nachlesen": [
          "HEX-H04",
          "HEX-EX01"
        ],
        "bild": {
          "src": "07_waermeuebertrager/en/abbildungen/quiz_kuehlwasser.svg",
          "alt": "Two identical oil coolers side by side, oil flowing at the top and water at the bottom. On the left, the original mass flow rate of the water: inlet 15 degrees Celsius, outlet 30 degrees Celsius. On the right, twice the mass flow rate: inlet 15 degrees Celsius, outlet 23 degrees Celsius."
        },
        "text": "Imagine an oil cooler: the cooling water enters at 15 °C and leaves at 30 °C. You double its mass flow rate, and now it leaves at only 23 °C. How does the heat flow rate from the oil to the water change?",
        "options": [
          "It decreases by about 47 %.",
          "It stays the same.",
          "It increases by about 7 %.",
          "It doubles."
        ],
        "why": [
          "This is only the change in the temperature rise: 8 K instead of 15 K. The doubled mass flow rate is missing. The outlet temperature alone says nothing about the heat flow rate.",
          "Then the temperature rise of the water would have to drop to exactly half, 7.5 K, when the mass flow rate is doubled. But it is 8 K. On average, the water is colder than before, so the temperature difference between oil and water is larger.",
          "The heat flow rate is the mass flow rate times $c_p$ times the temperature rise of the water. The mass flow rate doubles, and the temperature rise drops from 15 K to 8 K: $2 \\cdot 8/15 \\approx 1.07$. Further reading: Fundamentals (Energy balance of the two streams); Experiment 1.",
          "That would be true if the water still warmed up by 15 K. But it now warms up by only 8 K. In the balance, mass flow rate and temperature change count together."
        ],
        "correct": 2,
        "fehlvorstellungen": [
          "outlet_temperature_as_heat",
          "balance_incomplete",
          null,
          "balance_incomplete"
        ]
      },
      {
        "id": "HEX-Q03",
        "kind": "Understanding",
        "source": "Beleg im Projekt",
        "nachlesen": [
          "HEX-H05"
        ],
        "text": "Imagine an oil cooler in counterflow. For $\\Delta T_{\\ln}$, you need the temperature difference at both ends. Which difference acts at the end where the oil enters?",
        "options": [
          "Oil at its inlet minus water at its inlet",
          "Oil at its inlet minus water at its outlet",
          "Oil at its inlet minus oil at its outlet",
          "Mean oil temperature minus mean water temperature"
        ],
        "why": [
          "This applies to parallel flow, where both streams enter at the same end. In counterflow, the two inlets are at opposite ends.",
          "In counterflow, the water leaves where the oil enters. At the other end, it is oil at its outlet minus water at its inlet. It does not matter which of the two differences you call $\\Delta T_1$: $\\Delta T_{\\ln}$ stays the same. Further reading: Fundamentals (The log mean temperature difference).",
          "This is how much the oil cools down, and it belongs in the energy balance. Heat transfer is driven by the difference between oil and water at the same point.",
          "Mean values do not belong to either end. For $\\Delta T_{\\ln}$, you need the difference at each end separately."
        ],
        "correct": 1,
        "fehlvorstellungen": [
          "ends_mispaired",
          null,
          "wrong_delta_t",
          "arithmetic_mean"
        ]
      },
      {
        "id": "HEX-Q04",
        "kind": "Predicting",
        "source": "Beleg im Projekt",
        "nachlesen": [
          "HEX-H05"
        ],
        "bild": {
          "src": "07_waermeuebertrager/en/abbildungen/quiz_enden.svg",
          "alt": "Side view of a heat exchanger in parallel flow, the hot and the cold stream flow to the right. A temperature difference of 60 kelvin is shown at the left end and one of 15 kelvin at the right end, nothing in between."
        },
        "text": "Imagine you are calculating the area of a heat exchanger in parallel flow. The temperature differences at the ends are 60 K and 15 K. Instead of $\\Delta T_{\\ln}$, you use the arithmetic mean of 37.5 K. What happens to the calculated area?",
        "options": [
          "It is too small, because the arithmetic mean is larger than $\\Delta T_{\\ln}$.",
          "It is correct, because the mean gives both ends equal weight.",
          "It is too large, because a larger temperature difference needs more area.",
          "That depends on $k$, because a large $k$ makes up for the difference."
        ],
        "why": [
          "Here, $\\Delta T_{\\ln}$ is $\\frac{60\\ \\mathrm{K} - 15\\ \\mathrm{K}}{\\ln(60/15)}$ = 32.5 K. The area is $A = \\frac{\\dot Q}{k \\cdot \\Delta T_{\\ln}}$. With 37.5 K, it comes out about 13 % too small. Further reading: Fundamentals (The log mean temperature difference).",
          "The temperature difference does not drop evenly along the area; it drops faster at the inlet than at the outlet. Over the larger part of the area, it is therefore below 37.5 K.",
          "It is the other way round: for the same heat flow rate and the same $k$, a larger mean temperature difference needs less area.",
          "$k$ appears in both calculations and cancels out in the comparison. The ratio of the areas is 32.5 K to 37.5 K for any $k$."
        ],
        "correct": 0,
        "fehlvorstellungen": [
          null,
          "arithmetic_mean",
          "area_relation",
          "area_relation"
        ]
      },
      {
        "id": "HEX-Q05",
        "kind": "Predicting",
        "source": "Beleg im Projekt",
        "nachlesen": [
          "HEX-H06",
          "HEX-H05"
        ],
        "bild": {
          "src": "07_waermeuebertrager/en/abbildungen/quiz_zwei_rohre.svg",
          "alt": "Two double pipes, oil outside, water inside. In both, the oil flows to the right, from 90 to 50 degrees Celsius. At the top, in parallel flow, the water also flows to the right, from 15 to 40 degrees Celsius. At the bottom, in counterflow, the water flows to the left, from 15 to 40 degrees Celsius. The lengths are not to scale."
        },
        "text": "Imagine you are designing an oil cooler. The oil has to cool down from 90 °C to 50 °C while the water warms up from 15 °C to 40 °C. The heat flow rate and $k$ are the same for both flow arrangements: which one needs less area?",
        "options": [
          "Parallel flow, because its temperature difference at the inlet is the largest.",
          "Both need the same, because the mean temperature difference is the same.",
          "You cannot tell, because the two mass flow rates are not known.",
          "Counterflow, because its mean temperature difference is larger."
        ],
        "why": [
          "At the inlet, this is true: 75 K. But the difference drops to 10 K by the outlet. What counts for the area is the right mean value, $\\Delta T_{\\ln}$, and it is smaller in parallel flow.",
          "Only the arithmetic mean of the two ends is the same, 42.5 K. $\\Delta T_{\\ln}$ is about 32 K in parallel flow and about 42 K in counterflow.",
          "The area follows from $A = \\frac{\\dot Q}{k \\cdot \\Delta T_{\\ln}}$. $\\dot Q$ and $k$ are the same, and the four temperatures are enough for $\\Delta T_{\\ln}$. You do not need the mass flow rates for this comparison.",
          "In counterflow, the differences at the ends are 50 K and 35 K, so $\\Delta T_{\\ln} \\approx$ 42 K. In parallel flow, they are 75 K and 10 K, which gives only about 32 K. Here, counterflow needs about 23 % less area. Further reading: Fundamentals (Why counterflow transfers more); Fundamentals (The log mean temperature difference)."
        ],
        "correct": 3,
        "fehlvorstellungen": [
          "inlet_difference",
          "arithmetic_mean",
          "given_quantities",
          null
        ]
      },
      {
        "id": "HEX-Q06",
        "kind": "Applying",
        "source": "Beleg im Projekt",
        "nachlesen": [
          "HEX-H07"
        ],
        "text": "Imagine there is already a heat exchanger in the plant. You know its area, $k$, the flow arrangement, both mass flow rates with $c_p$ and both inlet temperatures. Which method gives you the outlet temperatures without trial and error?",
        "options": [
          "Find the effectiveness from NTU and $C^*$, then the heat flow rate and the balance.",
          "Find $\\Delta T_{\\ln}$ from both inlet temperatures, then the heat flow rate and the balance.",
          "Set the balances of both streams equal and solve them for the outlet temperatures.",
          "Multiply the difference of the inlet temperatures by $k \\cdot A$, then use the balance."
        ],
        "why": [
          "NTU and $C^*$ contain only quantities that you know. Together with the flow arrangement, they give the effectiveness $\\varepsilon$, and then $\\dot Q = \\varepsilon \\cdot \\dot Q_\\mathrm{max}$. Finally, the balance of each stream gives its outlet temperature. Further reading: Fundamentals (Effectiveness and NTU).",
          "For $\\Delta T_{\\ln}$, you need the temperature difference at both ends, so you also need the outlet temperatures. These are what you are looking for. With $\\Delta T_{\\ln}$, you would have to guess them and keep trying until everything fits together.",
          "The balance only links the two outlet temperatures to each other: one equation for two unknowns. How much heat is transferred also depends on $k$ and the area, and neither appears in the balance.",
          "The temperature difference is this large at one point at most; everywhere else it is smaller. The calculated heat flow rate would therefore be too large."
        ],
        "correct": 0,
        "fehlvorstellungen": [
          null,
          "given_quantities",
          "given_quantities",
          "inlet_difference"
        ]
      },
      {
        "id": "HEX-Q07",
        "kind": "Understanding",
        "source": "Beleg im Projekt",
        "nachlesen": [
          "HEX-H07",
          "HEX-EX04"
        ],
        "text": "Imagine an oil cooler. On Monday, it runs with an effectiveness of $\\varepsilon$ = 0.30, on Tuesday with $\\varepsilon$ = 0.50; the mass flow rates and inlet temperatures differ between the two days. On which day is the heat flow rate larger?",
        "options": [
          "On Monday, because a smaller $\\varepsilon$ goes with a larger mass flow rate.",
          "On Tuesday, because a larger $\\varepsilon$ means that more heat is transferred.",
          "The same on both days, because it is the same heat exchanger.",
          "You cannot tell, because $\\varepsilon$ is only a fraction of the maximum."
        ],
        "why": [
          "This may be the case, but it does not have to be. $\\varepsilon$ depends on NTU, $C^*$ and the flow arrangement. From $\\varepsilon$ alone, you can read neither the mass flow rate nor the heat flow rate.",
          "A larger $\\varepsilon$ only means a larger fraction of the maximum possible heat flow rate on that day. If this maximum is smaller, less heat may still be transferred.",
          "The area and the design are the same. But the heat flow rate also depends on the mass flow rates and the inlet temperatures, and these are different.",
          "The heat flow rate is $\\dot Q = \\varepsilon \\cdot \\dot Q_\\mathrm{max}$. The maximum possible heat flow rate $\\dot Q_\\mathrm{max}$ depends on the mass flow rates and inlet temperatures. For example, 0.30 · 10 kW = 3 kW is more than 0.50 · 5 kW = 2.5 kW. Further reading: Fundamentals (Effectiveness and NTU); Experiment 4."
        ],
        "correct": 3,
        "fehlvorstellungen": [
          "effectiveness_as_heat",
          "effectiveness_as_heat",
          "effectiveness_as_heat",
          null
        ]
      },
      {
        "id": "HEX-Q08",
        "kind": "Model limits",
        "source": "Beleg im Projekt",
        "nachlesen": [
          "HEX-H11",
          "HEX-H13"
        ],
        "text": "Imagine you halve the mass flow rate of the oil in the \"Parallel flow\" simulation. Which quantity can change in a real oil cooler when you do this, but stays the same in the simulation?",
        "options": [
          "The outlet temperature of the water",
          "The overall heat transfer coefficient $k$",
          "The heat flow rate $\\dot Q$ to the water",
          "The distance between the curves at the outlet"
        ],
        "why": [
          "It also changes in the simulation: with the default values, from 24.2 °C to 23.8 °C, because less heat is transferred.",
          "$k$ depends on the heat transfer coefficients $\\alpha$ on both sides of the wall, and $\\alpha$ usually changes with the flow velocity. In the simulation, $k$ is a slider and stays at the value you set. Further reading: Assumptions of the simulations.",
          "It also changes in the simulation: with the default values, it drops from 1736 W to 1576 W.",
          "It also changes in the simulation: with a smaller mass flow rate, the oil cools down more, and with the default values the distance drops from 57.3 K to 46.6 K."
        ],
        "correct": 1,
        "fehlvorstellungen": [
          "model_limits",
          null,
          "model_limits",
          "model_limits"
        ]
      }
    ],
    "version": 214632724283038,
    "sourceVersion": "0.1"
  },
  "fallbacks": []
}};
