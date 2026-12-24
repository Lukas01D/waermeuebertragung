window.WUE_LOCALES ||= {};
window.WUE_LOCALES["T04"] = {en:{
  "lesson": {
    "id": "T04",
    "chapter": "04_biot",
    "track": "core",
    "title": "Biot number",
    "shortTitle": "Biot number",
    "number": 4,
    "markdown": "> **Text to follow.** The text on “Overview” is still being written.\n\n> **Text to follow.** The list of terms is still being written."
  },
  "simulations": [
    {
      "model": "platte_beidseitig",
      "name": "Plate with air on both sides",
      "shortName": "Both sides",
      "original": "Flat Plane.txt",
      "subtitle": "cooled from both sides",
      "source": "Beleg im Projekt",
      "python": "04_biot/platte_beidseitig.py",
      "notebook": "04_biot/platte_beidseitig.ipynb",
      "readingHint": "The dashed line shows the start, the dotted line the air and the red curve the plate at the chosen time.",
      "intro": "How it calculates: Heat conduction equation in small time steps (finite differences). The code has been adapted compared with the original.\n\n$$\\rho \\cdot c_p \\cdot \\frac{\\partial T}{\\partial t} = \\lambda \\cdot \\frac{\\partial^2 T}{\\partial x^2}$$\n\n$$-\\lambda \\cdot \\frac{\\partial T}{\\partial x} = \\alpha \\cdot (T_\\mathrm{W} - T_\\infty)$$",
      "parameters": "| Slider | Meaning | Range | Default |\n|---|---|---|---|\n| $\\alpha$ | Heat transfer coefficient | 0.5 to 50 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ | 10 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ |\n| $\\lambda$ | Thermal conductivity | 0.02 to 0.5 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ | 0.5 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ |\n| $n$ | Time steps | 200 to 4000 | 400 |",
      "units": "| Symbol | Quantity | Unit | Name in the code |\n|---|---|---|---|\n| $\\alpha$ | Heat transfer coefficient | $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ | `h` |\n| $\\lambda$ | Thermal conductivity | $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ | `k` |\n| $n$ | Time steps | no unit | `t_max` |",
      "mathParts": [
        {
          "id": "BIOT-M01",
          "markdown": "> **Text to follow.** The explanation of the calculation is still being written."
        }
      ],
      "math": "> **Text to follow.** The explanation of the calculation is still being written.",
      "experiments": [
        {
          "id": "BIOT-EX01",
          "markdown": "### Experiment 1 · Stronger wind\n\n**Imagine:** A warm slice of potato in air, then a fan is switched on.\n\n- **Simulation:** Both sides\n- **What you change:** $\\alpha$: 5 → 50 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$\n- **What do you expect?** Which cools down more, the surface or the middle?",
          "aufloesung": "| | Start | Changed |\n|---|---|---|\n| $\\alpha$ in $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ | 5 | 50 |\n| Time since start in s | 295.4 | 295.4 |\n| Surface in °C | 57.3 | 42.0 |\n| Middle of the plate in °C | 59.7 | 57.8 |\n| Biot number | 0.150 | 1.50 |\n\n> **Text to follow.** The explanation of experiment 1 is still being written.",
          "ausgangslagen": [
            {
              "model": "platte_beidseitig",
              "parameters": {
                "h": 5.0,
                "k": 0.5,
                "t_max": 4000.0
              }
            }
          ]
        },
        {
          "id": "BIOT-EX02",
          "markdown": "### Experiment 2 · Poorer conductor\n\n**Imagine:** The same slice, imagined in a material that conducts less well.\n\n- **Simulation:** Both sides\n- **What you change:** $\\lambda$: 0.5 → 0.07 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$; $n$: 4000 → 550\n- **What do you expect?** Which surface is colder after five minutes?",
          "aufloesung": "| | Start | Changed |\n|---|---|---|\n| $\\lambda$ in $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ | 0.5 | 0.07 |\n| $n$ | 4000 | 550 |\n| Time since start in s | 295.4 | 290.2 |\n| Surface in °C | 54.8 | 48.4 |\n| Middle of the plate in °C | 59.5 | 60.0 |\n| Biot number | 0.300 | 2.14 |\n\n> **Text to follow.** The explanation of experiment 2 is still being written.",
          "ausgangslagen": [
            {
              "model": "platte_beidseitig",
              "parameters": {
                "h": 10.0,
                "k": 0.5,
                "t_max": 4000.0
              }
            }
          ]
        },
        {
          "id": "BIOT-EX03",
          "markdown": "### Experiment 3 · Same number of steps\n\n**Imagine:** Only the conductivity is changed, nothing else.\n\n- **Simulation:** Both sides\n- **What you change:** $\\lambda$: 0.5 → 0.07 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$\n- **What do you expect?** Has the same time passed in both plots?",
          "aufloesung": "| | Start | Changed |\n|---|---|---|\n| $\\lambda$ in $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ | 0.5 | 0.07 |\n| Time since start in s | 295.4 | 2110 |\n| Surface in °C | 54.8 | 38.1 |\n| Middle of the plate in °C | 59.5 | 57.2 |\n| Biot number | 0.300 | 2.14 |\n\n> **Text to follow.** The explanation of experiment 3 is still being written.",
          "ausgangslagen": [
            {
              "model": "platte_beidseitig",
              "parameters": {
                "h": 10.0,
                "k": 0.5,
                "t_max": 4000.0
              }
            }
          ]
        }
      ],
      "notTranslated": false
    },
    {
      "model": "platte_einseitig",
      "name": "Plate kept warm on the left",
      "shortName": "One side",
      "original": "Flat plane, left side constant T.txt",
      "subtitle": "60 °C on the left, air on the right",
      "source": "Beleg im Projekt",
      "python": "04_biot/platte_einseitig.py",
      "notebook": "04_biot/platte_einseitig.ipynb",
      "readingHint": "On the left the plate stays at 60 °C, on the right it approaches the dotted line of the air.",
      "intro": "How it calculates: as in “Both sides”, but the left surface is kept at 60 °C. The code has been adapted compared with the original.\n\n$$\\rho \\cdot c_p \\cdot \\frac{\\partial T}{\\partial t} = \\lambda \\cdot \\frac{\\partial^2 T}{\\partial x^2}$$\n\n$$-\\lambda \\cdot \\frac{\\partial T}{\\partial x} = \\alpha \\cdot (T_\\mathrm{W} - T_\\infty)$$",
      "parameters": "| Slider | Meaning | Range | Default |\n|---|---|---|---|\n| $\\alpha$ | Heat transfer coefficient | 0.5 to 50 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ | 10 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ |\n| $\\lambda$ | Thermal conductivity | 0.02 to 0.5 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ | 0.5 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ |\n| $n$ | Time steps | 200 to 8000 | 2000 |",
      "units": "| Symbol | Quantity | Unit | Name in the code |\n|---|---|---|---|\n| $\\alpha$ | Heat transfer coefficient | $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ | `h` |\n| $\\lambda$ | Thermal conductivity | $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ | `k` |\n| $n$ | Time steps | no unit | `t_max` |",
      "mathParts": [
        {
          "id": "BIOT-M02",
          "markdown": "> **Text to follow.** The explanation of the calculation is still being written."
        }
      ],
      "math": "> **Text to follow.** The explanation of the calculation is still being written.",
      "experiments": [
        {
          "id": "BIOT-EX04",
          "markdown": "### Experiment 4 · Kept warm on the left\n\n**Imagine:** An oven wall, kept warm inside, air outside.\n\n- **Simulation:** One side\n- **What you change:** $\\alpha$: 10 → 50 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$\n- **What do you expect?** How close does the right side get to the air temperature?",
          "aufloesung": "| | Start | Changed |\n|---|---|---|\n| $\\alpha$ in $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ | 10 | 50 |\n| Time since start in s | 590.9 | 590.9 |\n| Right surface in °C | 53.0 | 38.2 |\n| Middle of the plate in °C | 58.9 | 56.1 |\n| Biot number | 0.600 | 3.00 |\n\n> **Text to follow.** The explanation of experiment 4 is still being written.",
          "ausgangslagen": [
            {
              "model": "platte_einseitig",
              "parameters": {
                "h": 10.0,
                "k": 0.5,
                "t_max": 8000.0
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
      "title": "Biot number at a glance",
      "blocks": [
        {
          "id": "BIOT-H01",
          "markdown": "> **Text to follow.** The text on “Overview” is still being written."
        },
        {
          "id": "BIOT-H02",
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
            "id": "BIOT-LZ01",
            "markdown": "**After completing this topic, you will be able to …**\n\n1. explain which two resistances the Biot number compares.\n2. predict from the Biot number what the temperature profile in the body looks like.\n3. decide whether you may calculate with a uniform temperature in the body.\n4. calculate the cooling time of a body with a small Biot number.\n\n> **Draft.** The learning objectives may still change."
          },
          {
            "id": "BIOT-VF01",
            "markdown": "**Something to think about first**\n\n- Two potatoes in the same pot, one small, one large: why is the large one done on the outside but still hard inside?\n- A steel spoon and a wooden spoon of the same size cool down: in which one is the difference between inside and outside larger?"
          }
        ]
      },
      {
        "id": "grundlagen",
        "title": "Fundamentals",
        "blocks": [
          {
            "id": "BIOT-H03",
            "markdown": "### What the Biot number compares\n\n> **Text to follow.** The text on “What the Biot number compares” is still being written.\n\n$$\\frac{T_1 - T_\\mathrm{W}}{T_\\mathrm{W} - T_\\infty} = \\frac{\\alpha \\cdot L_\\mathrm{c}}{\\lambda} = \\mathrm{Bi}$$\n\n![Two thermal resistances in series](04_biot/en/abbildungen/skizze_zwei_widerstaende.svg)"
          },
          {
            "id": "BIOT-H04",
            "markdown": "### Small, about one, large\n\n> **Text to follow.** The text on “Small, about one, large” is still being written.\n\n![Temperature profiles for three Biot numbers](04_biot/en/abbildungen/skizze_klein_mittel_gross.svg)"
          },
          {
            "id": "BIOT-H05",
            "markdown": "### Which length?\n\n> **Text to follow.** The text on “Which length?” is still being written.\n\n![Characteristic length of three bodies](04_biot/en/abbildungen/skizze_laenge.svg)"
          },
          {
            "id": "BIOT-H06",
            "markdown": "### Uniform temperature: a simple calculation\n\n> **Text to follow.** The text on “Uniform temperature: a simple calculation” is still being written.\n\n$$T(t) = T_\\infty + (T_0 - T_\\infty) \\cdot \\exp\\left(-\\frac{\\alpha \\cdot A}{\\rho \\cdot c_p \\cdot V} \\cdot t\\right)$$\n\n![Cooling at a small Biot number](04_biot/en/abbildungen/skizze_abkuehlung.svg)"
          },
          {
            "id": "BIOT-H07",
            "markdown": "### Biot number or Nusselt number?\n\n> **Text to follow.** The text on “Biot number or Nusselt number?” is still being written.\n\n$$\\mathrm{Bi} = \\frac{\\alpha \\cdot L_\\mathrm{c}}{\\lambda}$$\n\n![Biot number and Nusselt number, same surface](04_biot/en/abbildungen/skizze_biot_nusselt.svg)"
          },
          {
            "id": "BIOT-H08",
            "markdown": "> **Text to follow.** The text on “Common misconception” is still being written."
          },
          {
            "id": "BIOT-H09",
            "markdown": "> **Text to follow.** The text on “Example” is still being written."
          }
        ]
      },
      {
        "id": "vertiefung",
        "title": "In depth: How long does it take?",
        "blocks": [
          {
            "id": "BIOT-H10",
            "markdown": "> **Text to follow.** The text on “In depth: How long does it take?” is still being written.\n\n$$\\mathrm{Fo} = \\frac{a \\cdot t}{L_\\mathrm{c}^2}$$\n\n![Double the thickness, four times the time](04_biot/en/abbildungen/skizze_dauer.svg)"
          }
        ]
      },
      {
        "id": "problem",
        "title": "Physical problem",
        "blocks": [
          {
            "id": "BIOT-H11",
            "markdown": "> **Text to follow.** The text on “Physical problem” is still being written."
          },
          {
            "id": "BIOT-H13",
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
            "id": "BIOT-H16",
            "markdown": "| Simulation | How it calculates | What you can change | What you see |\n|---|---|---|---|\n| **Both sides** | Heat conduction equation in small time steps (finite differences) | $\\alpha$, $\\lambda$, $n$ | temperature over position at the chosen time, calculated values |\n| **One side** | as in “Both sides”, but the left surface is kept at 60 °C | $\\alpha$, $\\lambda$, $n$ | temperature over position at the chosen time, calculated values |"
          }
        ]
      },
      {
        "id": "ergebnisse",
        "title": "How to read the results",
        "blocks": [
          {
            "id": "BIOT-H14",
            "markdown": "> **Text to follow.** The text on “How to read the results” is still being written."
          }
        ]
      },
      {
        "id": "kernaussagen",
        "title": "Key points",
        "blocks": [
          {
            "id": "BIOT-H15",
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
        "id": "BIOT-A01",
        "titel": "Which spoon gets cold first?",
        "source": "Beleg im Projekt",
        "bild": {
          "src": "04_biot/en/abbildungen/aufgabe_loeffel.svg",
          "alt": "A stainless steel spoon and a wooden spoon of the same shape, seen from above and in cross-section. Both are 5 mm thick and initially at 80 degrees Celsius; on both sides there is air at 20 degrees Celsius, and the heat transfer coefficient is 10 watts per square metre and kelvin."
        },
        "text": "Imagine a stainless steel spoon and a wooden spoon. Both have the same shape and have been lying in hot water for a long time. You take them out, dry them and let them cool down in air.\n\n**Given:**\n\n- thickness of both spoons: 5 mm; they are flat and cooled in the same way on both sides\n- initial temperature: $T_0$ = 80 °C, air: $T_\\mathrm{air}$ = 20 °C\n- heat transfer coefficient: $\\alpha$ = 10 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$\n- stainless steel: $\\lambda$ = 14.9 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$, $\\rho$ = 7900 $\\frac{\\mathrm{kg}}{\\mathrm{m}^3}$, $c_p$ = 477 $\\frac{\\mathrm{J}}{\\mathrm{kg}\\cdot\\mathrm{K}}$\n- wood: $\\lambda$ = 0.16 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$, $\\rho$ = 720 $\\frac{\\mathrm{kg}}{\\mathrm{m}^3}$, $c_p$ = 1255 $\\frac{\\mathrm{J}}{\\mathrm{kg}\\cdot\\mathrm{K}}$\n- rule of thumb from textbooks: below a Biot number of 0.1, you can assume that the temperature of the body is uniform\n\na) Calculate the Biot number of both spoons. For which one can you assume a uniform temperature?\nb) Calculate how long each spoon takes to cool down to 40 °C. Assume a uniform temperature for the wooden spoon as well.\nc) Someone says: \"Steel conducts heat much better, so the steel spoon gets cold first.\" What do you reply? Justify your answer with your formula from b).",
        "denkanstoss": "How far is it from the middle of a flat spoon to its surface? The equation for $T(t)$ is in the learning text under \"Uniform temperature: a simple calculation\". Here, volume divided by cooled surface area is half the thickness.",
        "musterantwort": "a) Both spoons are cooled on both sides. $L_\\mathrm{c}$ is therefore half the thickness, i.e. 2.5 mm = 0.0025 m. With $\\mathrm{Bi} = \\frac{\\alpha \\cdot L_\\mathrm{c}}{\\lambda}$, this gives 0.0017 for stainless steel and 0.16 for wood. Stainless steel is far below 0.1, so you can make the assumption there. Wood is slightly above 0.1. According to the rule of thumb, you can no longer make it there; the simple calculation is only an approximation.\nb) The equation is $T(t) = T_\\mathrm{air} + (T_0 - T_\\mathrm{air}) \\cdot \\exp\\left(-\\frac{\\alpha \\cdot A}{\\rho \\cdot c_p \\cdot V} \\cdot t\\right)$ with $\\frac{V}{A} = L_\\mathrm{c}$. Solved for the time: $t = \\frac{\\rho \\cdot c_p \\cdot L_\\mathrm{c}}{\\alpha} \\cdot \\ln\\left(\\frac{T_0 - T_\\mathrm{air}}{T - T_\\mathrm{air}}\\right)$. The fraction in the logarithm is 60 K divided by 20 K, i.e. 3. For stainless steel, the time is 942 s · 1.099 = 1035 s, about 17 minutes. For wood, it is 226 s · 1.099 = 248 s, about 4 minutes. In an exact calculation, the wooden spoon only reaches an average of 40 °C after 261 s, which is 5 % more.\nc) The wooden spoon gets cold first; it needs only about a quarter of the time. The thermal conductivity does not appear in the formula for the time. The Biot number only says how uniform the temperature in the spoon is, not how long the cooling takes. The thickness and $\\alpha$ are the same for both, so the difference comes from $\\rho \\cdot c_p$. Per cubic metre and kelvin, stainless steel stores about 3.8 MJ, wood only 0.9 MJ. The steel spoon has to release much more heat and therefore takes longer.",
        "checkliste": [
          "I used half the thickness and obtained the Biot numbers 0.0017 (stainless steel) and 0.16 (wood).",
          "I decided: for stainless steel, I can assume a uniform temperature; for wood, this is only an approximation.",
          "I calculated about 1035 s (17 minutes) for stainless steel and about 248 s (4 minutes) for wood.",
          "I explained the difference with $\\rho \\cdot c_p$ and not with the thermal conductivity or the Biot number."
        ]
      },
      {
        "id": "BIOT-A02",
        "titel": "Small and large potato",
        "source": "Beleg im Projekt",
        "bild": {
          "src": "04_biot/en/abbildungen/aufgabe_kartoffeln.svg",
          "alt": "Pot of boiling water with two round potatoes with radii of 15 mm and 30 mm. The water is at 100 degrees Celsius, and the heat transfer coefficient is 1000 watts per square metre and kelvin."
        },
        "text": "Imagine a small and a large potato boiling in the same pot. The small one is done. The large one is soft on the outside and still hard in the middle.\n\n**Given:**\n\n- both potatoes are roughly spherical, with radii of 15 mm and 30 mm\n- water: 100 °C, $\\alpha$ = 1000 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$\n- potato: $\\lambda$ = 0.5 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$; both have the same initial temperature\n\na) Calculate the Biot number of both potatoes with the radius as $L_\\mathrm{c}$. Which is the larger resistance to heating: the heat transfer from the water to the potato or the heat conduction in the potato?\nb) The small potato is done as soon as its centre is warm enough. Estimate how many times as long it takes for the centre of the large one to become just as warm.\nc) Someone wants to turn up the hob so that the water boils more vigorously and the large potato is done sooner. Does this help? Give better advice and justify it.",
        "denkanstoss": "Topic 1 contains a rule of thumb for the time it takes for the temperature to even out across a length. It works if the surface becomes as warm as the fluid very quickly. Also think about this: what changes in the pot when the water boils more vigorously, and what stays the same?",
        "musterantwort": "a) With $\\mathrm{Bi} = \\frac{\\alpha \\cdot r}{\\lambda}$, the result is 30 for the small and 60 for the large potato. Both values are much greater than 1, so conduction in the potato is the larger resistance. The surface soon becomes almost as hot as the water, while the centre warms up only slowly.\nb) Because conduction is the larger resistance, the rule of thumb from Topic 1 applies: the time grows with $\\frac{r^2}{a}$. Both potatoes have the same thermal diffusivity $a$. The radius is doubled, so the large potato takes about $2^2 = 4$ times as long. An exact calculation gives 3.9 times.\nc) Boiling more vigorously hardly helps. The water stays at 100 °C, only $\\alpha$ increases, and the heat transfer at the surface is already only a small resistance. Even with $\\alpha$ doubled, the large potato would be done only about 2 % sooner. It is better to cut the potato into small pieces. This shortens the path to the centre, and the path counts squared: with half the path, it takes only about a quarter of the time. A pressure cooker helps too, because the water in it becomes hotter than 100 °C.",
        "checkliste": [
          "I calculated the Biot numbers 30 and 60 and concluded that conduction in the potato is the larger resistance.",
          "I used the square of the radius for my estimate: the large potato takes about 4 times as long.",
          "I explained that boiling more vigorously only increases $\\alpha$ and therefore hardly helps.",
          "I gave advice that fits the conduction in the potato, for example smaller pieces, and justified it."
        ]
      },
      {
        "id": "BIOT-A03",
        "titel": "Slice of potato on an insulating board",
        "source": "Beleg im Projekt",
        "bild": {
          "src": "04_biot/en/abbildungen/aufgabe_scheibe_brett.svg",
          "alt": "Cross-section of a slice of potato 1.5 cm thick on an insulating board, initially at 60 degrees Celsius everywhere. Above the top surface there is air at 20 degrees Celsius; arrows show the heat released upwards. Case 1, still air: 10 watts per square metre and kelvin; case 2, fan: 50 watts per square metre and kelvin."
        },
        "text": "Imagine a hot slice of potato lying on an insulating board. Only its top surface releases heat to the air. No heat is transferred downwards or sideways.\n\n**Given:**\n\n- slice: 1.5 cm thick, $\\lambda$ = 0.5 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$, $\\rho$ and $c_p$ as in the simulation\n- initial temperature 60 °C everywhere, air 20 °C\n- case 1, still air: $\\alpha$ = 10 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$\n- case 2, fan: $\\alpha$ = 50 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$\n\na) Which length $L_\\mathrm{c}$ belongs in the Biot number here, and why? Calculate the Biot number for both cases.\nb) For both cases, draw the temperature profile after a few minutes, from the bottom surface through the slice and into the air. Describe it in words: where in the slice is it horizontal, and where is it steepest? In which case is the difference between the bottom and the top surface larger?\nc) In the \"Plate with air on both sides\" simulation, the plate is 3 cm thick. Explain why its right half cools down in exactly the same way as your slice. Use this to check your drawings, with $\\lambda$ = 0.5 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ and 4000 time steps.",
        "denkanstoss": "The insulating board does not absorb any heat. How steep can the temperature profile be at the bottom surface then? And in a plate cooled in the same way on both sides, in which direction is heat transferred exactly in the middle?",
        "musterantwort": "a) The slice is cooled only at the top. The heat from the bottom has to pass through the full thickness, so $L_\\mathrm{c}$ = 1.5 cm = 0.015 m. With $\\mathrm{Bi} = \\frac{\\alpha \\cdot L_\\mathrm{c}}{\\lambda}$, this gives 0.3 in case 1 and 1.5 in case 2.\nb) At the bottom surface, the profile is horizontal because no heat is transferred there. Towards the top, it becomes steeper and steeper; it is steepest just below the top surface. In the air, the temperature drops to 20 °C within a thin layer. In case 1, most of the temperature drop lies in the air, and the difference within the slice is small. In case 2, the difference between the bottom and the top surface is much larger because the resistance to heat transfer to the air is smaller.\nc) The plate is cooled in the same way on both sides, so its profile is the same on the left and on the right. No heat is therefore transferred across its middle, just as at your insulating board. The middle of the plate corresponds to the bottom surface of the slice, and the surface of the plate to the top surface. From the middle to the surface, it is also 1.5 cm, and the simulation shows the same Biot numbers, 0.3 and 1.5. After 295 s, it gives 59.5 °C in the middle and 54.8 °C at the surface in case 1, and 57.8 °C and 42.0 °C in case 2. The difference therefore grows from just under 5 K to almost 16 K.",
        "checkliste": [
          "I used the full thickness of 1.5 cm because only the top surface is cooled, and I calculated the Biot numbers 0.3 and 1.5.",
          "I drew the profile horizontal at the bottom surface and steepest just below the top surface.",
          "I drew a larger difference between the bottom and the top surface in case 2 and gave the reason.",
          "I explained that no heat is transferred across the middle of the plate, and I read the temperatures in the simulation (about 59.5 °C and 54.8 °C, then 57.8 °C and 42.0 °C)."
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
      "overview": "Biot number at a glance",
      "lernziele": "Learning objectives",
      "grundlagen": "Fundamentals",
      "problem": "Physical problem",
      "copilot": "What the simulations do",
      "ergebnisse": "How to read the results",
      "vertiefung": "In depth: How long does it take?",
      "kernaussagen": "Key points"
    },
    "thema": {
      "nummer": 4,
      "titel": "Biot number",
      "kurz": "Biot number"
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
      "biot_vs_nusselt": {
        "ziel": "BIOT-H07",
        "text": "Confused the Biot number with the Nusselt number or used properties of the fluid"
      },
      "biot_terms": {
        "ziel": "BIOT-H03",
        "text": "Mixed up what the Biot number compares"
      },
      "uniform_vs_steady": {
        "ziel": "BIOT-H04",
        "text": "Confused \"uniform temperature\" with \"temperature that does not change with time\""
      },
      "biot_direction": {
        "ziel": "BIOT-H04",
        "text": "Mixed up small and large Biot numbers"
      },
      "symmetric_cooling": {
        "ziel": "BIOT-H04",
        "text": "Overlooked that the temperature profile is symmetrical when both sides are cooled in the same way"
      },
      "conductivity_vs_surface": {
        "ziel": "BIOT-H04",
        "text": "Assumed that the surface of a good heat conductor warms up faster or just as fast"
      },
      "insulation_blocks_heat": {
        "ziel": "BIOT-H04",
        "text": "Assumed that insulating material does not absorb any heat"
      },
      "characteristic_length": {
        "ziel": "BIOT-H05",
        "text": "Used the wrong length in the Biot number"
      },
      "metal_always_uniform": {
        "ziel": "BIOT-H06",
        "text": "Assumed that metal always has a uniform temperature"
      },
      "surface_as_body": {
        "ziel": "BIOT-H06",
        "text": "Inferred the temperature of the whole body from its surface"
      },
      "mass_or_area_only": {
        "ziel": "BIOT-H06",
        "text": "Considered only the mass or only the surface area during cooling"
      },
      "conductivity_sets_duration": {
        "ziel": "BIOT-H06",
        "text": "Assumed that the thermal conductivity determines the cooling time even at a small Biot number"
      },
      "end_temperature": {
        "ziel": "BIOT-H06",
        "text": "Assumed that the final temperature depends on the material"
      },
      "model_limits": {
        "ziel": "BIOT-H14",
        "text": "Overlooked the limits of the simulations"
      }
    },
    "selbstcheck": {
      "explain": "I can explain which two resistances the Biot number compares.",
      "terms": "I can predict from the Biot number what the temperature profile in the body looks like.",
      "reasoning": "I can decide whether I may calculate with a uniform temperature in the body.",
      "oral": "I can calculate the cooling time of a body with a small Biot number."
    }
  },
  "quiz": {
    "questions": [
      {
        "id": "BIOT-Q01",
        "kind": "Understanding",
        "source": "Beleg im Projekt",
        "nachlesen": [
          "BIOT-H03",
          "BIOT-H07"
        ],
        "text": "Imagine a cold spoon that is fully immersed in hot soup and warms up. What does the Biot number of the spoon compare?",
        "options": [
          "Heat conduction in the soup with heat transfer from the soup to the spoon",
          "Heat conduction in the spoon with heat conduction in the soup",
          "Heat conduction in the spoon with heat transfer from the soup to the spoon",
          "Heat storage in the spoon with heat transfer from the soup to the spoon"
        ],
        "why": [
          "This comparison belongs to the Nusselt number, which contains the thermal conductivity of the fluid. The Biot number contains the thermal conductivity of the body, in this case the spoon.",
          "The soup only enters the Biot number through the heat transfer coefficient $\\alpha$, i.e. through the heat transfer at the surface. Its thermal conductivity is not in the formula.",
          "On its way to the centre, the heat meets two resistances: first the transfer from the soup to the surface, then the conduction in the spoon. The Biot number $\\frac{\\alpha \\cdot L_\\mathrm{c}}{\\lambda}$ is the resistance to conduction divided by the resistance to heat transfer at the surface. Further reading: Fundamentals (What the Biot number compares).",
          "How much heat the spoon stores depends on $\\rho \\cdot c_p$. Neither of these quantities is in the Biot number. That is why it says nothing about how long the spoon takes to warm up."
        ],
        "correct": 2,
        "fehlvorstellungen": [
          "biot_vs_nusselt",
          "biot_terms",
          null,
          "biot_terms"
        ]
      },
      {
        "id": "BIOT-Q02",
        "kind": "Predicting",
        "source": "Beleg im Projekt",
        "bild": {
          "src": "04_biot/en/abbildungen/quiz_profile.svg",
          "alt": "Four sketches A to D: a plate with air on the left and right; temperature T against position x at the start and at the times t1 and t2. A: horizontal in the plate, the same as at the start at both times. B: horizontal in the plate, lower as time passes. C: edges almost at the air temperature, middle much warmer. D: sloping straight line from the left to the right edge, lower as time passes."
        },
        "nachlesen": [
          "BIOT-H04"
        ],
        "text": "Imagine a hot stainless steel plate that cools down in cool air on both sides. Its Biot number is 0.01. Which sketch shows the temperature in the plate and in the air at the later times $t_1$ and $t_2$?",
        "options": [
          "Sketch A",
          "Sketch B",
          "Sketch C",
          "Sketch D"
        ],
        "why": [
          "A uniform temperature is not the same as a steady one. The plate releases heat to the air the whole time, so its temperature drops.",
          "At a Biot number of 0.01, the resistance to heat transfer to the air is much larger than the resistance to conduction in the plate. The temperature in the plate is therefore almost uniform and drops as a whole. Almost the entire temperature drop lies in the air. Further reading: Fundamentals (Small, about one, large).",
          "This is what a very large Biot number looks like: the surface is almost as cold as the air, while the middle is still hot. In that case, conduction in the plate is the larger resistance.",
          "Both sides are cooled in the same way, so the profile has to look the same on the left and on the right. A straight line from edge to edge belongs to a wall with two surfaces at different temperatures in the steady state."
        ],
        "correct": 1,
        "fehlvorstellungen": [
          "uniform_vs_steady",
          null,
          "biot_direction",
          "symmetric_cooling"
        ]
      },
      {
        "id": "BIOT-Q03",
        "kind": "Predicting",
        "source": "Beleg im Projekt",
        "nachlesen": [
          "BIOT-H04",
          "BIOT-EX02"
        ],
        "bild": {
          "src": "04_biot/en/abbildungen/quiz_heizstrahler.svg",
          "alt": "Two plates of the same size and thickness side by side, one made of stainless steel, the other of insulating material. An identical radiant heater stands in front of each one; arrows of equal length point at the plate."
        },
        "text": "Imagine two plates of the same size and thickness at room temperature, one made of stainless steel, the other of insulating material. An identical radiant heater stands in front of each one, and both absorb the same amount of heat per second. Which heated surface warms up faster?",
        "options": [
          "That of the steel plate, because metal conducts heat much better.",
          "That of the steel plate, because insulation keeps the heat out.",
          "Both at the same rate, because they absorb the same amount of heat.",
          "That of the insulating plate, because heat stays near the surface."
        ],
        "why": [
          "Precisely because steel conducts better, the heat is quickly passed on to the inside. Less of it stays at the surface, which therefore warms up more slowly.",
          "Both plates absorb the same amount of heat. Insulating material does not keep it out; it only conducts it poorly towards the inside. That is why the heat stays just below its surface.",
          "The same amount of heat does not lead to the same temperature. What matters is how well the heat is conducted towards the inside and how much of it the material stores.",
          "Insulating material has a low thermal conductivity. The heat penetrates only slowly and warms up a thin layer first. The surface warms up quickly while the inside stays cold for a long time, as with any large Biot number. Further reading: Fundamentals (Small, about one, large); Experiment 2."
        ],
        "correct": 3,
        "fehlvorstellungen": [
          "conductivity_vs_surface",
          "insulation_blocks_heat",
          "conductivity_vs_surface",
          null
        ]
      },
      {
        "id": "BIOT-Q04",
        "kind": "Applying",
        "source": "Beleg im Projekt",
        "nachlesen": [
          "BIOT-H05"
        ],
        "bild": {
          "src": "04_biot/en/abbildungen/quiz_holzbrett.svg",
          "alt": "Cross-section of a wooden board, 60 cm wide and 4 cm thick, with air flowing along the top and bottom. Dashed lines show the thermal boundary layer on both sides, about 0.5 cm thick. Not to scale."
        },
        "text": "Imagine a warm wooden board, 60 cm wide and 4 cm thick, that cools down in air in the same way on both sides. The thermal boundary layer in the air is about 0.5 cm thick. Which length $L_\\mathrm{c}$ do you use in the Biot number?",
        "options": [
          "0.5 cm",
          "2 cm",
          "4 cm",
          "60 cm"
        ],
        "why": [
          "The boundary layer belongs to the heat transfer to the air, which is already covered by $\\alpha$. What counts in the Biot number is the path of the heat in the board.",
          "Both sides are cooled in the same way, so the middle is the warmest place. From there, it is 2 cm to the surface. Here, $L_\\mathrm{c}$ is half the thickness. Further reading: Fundamentals (Which length?).",
          "The full thickness applies if only one side is cooled. Here, both sides are cooled in the same way, and the longest path to the surface is half the thickness.",
          "This is the width. Most of the heat, however, takes the short path through the thickness, and hardly any leaves through the narrow edges."
        ],
        "correct": 1,
        "fehlvorstellungen": [
          "biot_vs_nusselt",
          null,
          "characteristic_length",
          "characteristic_length"
        ]
      },
      {
        "id": "BIOT-Q05",
        "kind": "Applying",
        "source": "Beleg im Projekt",
        "nachlesen": [
          "BIOT-H04",
          "BIOT-H06"
        ],
        "text": "Imagine a hot stainless steel part that cools down in cold water. Its Biot number is 3. Can you assume in your calculation that the temperature of the part is uniform?",
        "options": [
          "Yes, because metal always conducts heat well enough for that.",
          "Yes, as soon as the surface is as cold as the water.",
          "No, because the inside is much warmer than the surface.",
          "No, because the Biot number would have to be much larger."
        ],
        "why": [
          "The thermal conductivity alone does not decide this; $\\alpha$ and the length matter too. In water, $\\alpha$ is large. Large temperature differences can then occur even in a metal part.",
          "You cannot infer the temperature inside from the surface. At this Biot number, the surface cools down faster, and the centre stays warmer for a long time.",
          "The assumption only works for a small Biot number, below 0.1 according to the rule of thumb in textbooks. At 3, conduction in the part is a larger resistance than heat transfer to the water. Most of the temperature drop then lies in the part. Further reading: Fundamentals (Uniform temperature: a simple calculation).",
          "It is the other way round: the smaller the Biot number, the more uniform the temperature in the body. The rule of thumb asks for a value below 0.1."
        ],
        "correct": 2,
        "fehlvorstellungen": [
          "metal_always_uniform",
          "surface_as_body",
          null,
          "biot_direction"
        ]
      },
      {
        "id": "BIOT-Q06",
        "kind": "Predicting",
        "source": "Beleg im Projekt",
        "nachlesen": [
          "BIOT-H06"
        ],
        "bild": {
          "src": "04_biot/en/abbildungen/quiz_staebe.svg",
          "alt": "Two aluminium rods with the same diameter d, one 10 cm long, the other 20 cm. There is insulation on the end faces, and air flows past the curved surface, with the same heat transfer coefficient for both."
        },
        "text": "Imagine two aluminium rods with the same diameter and the same initial temperature, one 10 cm long, the other 20 cm. The end faces are insulated; only the curved surface is cooled by the air, with the same $\\alpha$ for both. Which rod gets cold first?",
        "options": [
          "Neither, because both have the same diameter.",
          "The short rod, because it has only half the mass.",
          "The long rod, because it has twice the surface area.",
          "That depends on how well aluminium conducts heat."
        ],
        "why": [
          "The long rod has twice the mass, but also twice the cooled surface area. What counts for the cooling time is volume divided by surface area, here $\\frac{V}{A} = \\frac{d}{4}$. The length does not appear in it. Further reading: Fundamentals (Uniform temperature: a simple calculation).",
          "It has to release only half as much heat, but it also has only half the cooled surface area. The two effects cancel out.",
          "At the same temperature, it releases twice as much heat per second, but it has also stored twice as much. The two effects cancel out.",
          "Both rods are made of the same material, so $\\lambda$ cannot make a difference. At a small Biot number, $\\lambda$ does not appear in the cooling time at all."
        ],
        "correct": 0,
        "fehlvorstellungen": [
          null,
          "mass_or_area_only",
          "mass_or_area_only",
          "conductivity_sets_duration"
        ]
      },
      {
        "id": "BIOT-Q07",
        "kind": "Understanding",
        "source": "Beleg im Projekt",
        "nachlesen": [
          "BIOT-H06"
        ],
        "text": "Imagine a copper cube and a wooden cube of the same size. Both are left for many hours in an oven that is at 80 °C everywhere. Which cube is warmer in the end?",
        "options": [
          "The copper one, because copper conducts heat better.",
          "The copper one, because copper stores more heat.",
          "The wooden one, because wood holds the heat better.",
          "Neither, because both become as warm as the oven."
        ],
        "why": [
          "Because copper conducts well, the temperature in the cube is very uniform. This cannot make it warmer than the oven.",
          "Stored heat and temperature are not the same thing. The copper cube takes up more heat than the wooden one before it reaches 80 °C, but it does not become warmer.",
          "Wood conducts poorly, so the temperature at its centre changes slowly. This only affects how long it takes. After many hours, the wooden cube is at 80 °C throughout as well.",
          "A cube only becomes warmer as long as it is colder than its surroundings. In the end, both are at 80 °C. Material, size and $\\alpha$ only determine how long this takes. Further reading: Fundamentals (Uniform temperature: a simple calculation)."
        ],
        "correct": 3,
        "fehlvorstellungen": [
          "end_temperature",
          "end_temperature",
          "end_temperature",
          null
        ]
      },
      {
        "id": "BIOT-Q08",
        "kind": "Model limits",
        "source": "Beleg im Projekt",
        "nachlesen": [
          "BIOT-H11",
          "BIOT-H14"
        ],
        "text": "Imagine you are using the \"Plate with air on both sides\" simulation. The settings are $\\alpha$ = 20 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ and $\\lambda$ = 0.5 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ unless stated otherwise. For which question is it **not** sufficient?",
        "options": [
          "How long does it take until the middle of the plate has cooled to 25 °C as well?",
          "How warm is the surface of the plate after about two minutes?",
          "How much warmer than the surface is the middle after just under five minutes?",
          "Is the surface colder after just under five minutes if $\\lambda$ is only half as large?"
        ],
        "why": [
          "The calculation ends after at most 4000 time steps, which is 295 s here. At that point, the middle is still at 59.0 °C. It only reaches 25 °C after about two hours. The simulation does not show the final state for any setting. Further reading: How to read the results.",
          "You can set this up: 1600 time steps correspond to 118 s, and the surface is then at 53.6 °C.",
          "Both temperatures are listed with the calculated values. With 4000 time steps (295 s), they are 59.0 °C and 50.6 °C, so the difference is about 8 K.",
          "To find out, you set $\\lambda$ = 0.25 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ and 2000 time steps, which is 295 s again. The surface is then at 47.8 °C instead of 50.6 °C, so it is colder."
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
    "version": 20293370100879,
    "sourceVersion": "0.1"
  },
  "fallbacks": []
}};
