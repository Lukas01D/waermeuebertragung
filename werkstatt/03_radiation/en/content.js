window.WUE_LOCALES ||= {};
window.WUE_LOCALES["T03"] = {en:{
  "lesson": {
    "id": "T03",
    "chapter": "03_radiation",
    "track": "core",
    "title": "Radiation",
    "shortTitle": "Radiation",
    "number": 3,
    "markdown": "Imagine a solar panel on the roof of a house on a clear summer day. The air is at 25 °C, but the panel becomes considerably warmer. Its energy comes from the sun as **thermal radiation**: it is transported by electromagnetic waves and needs no medium. Visible light is part of it.\nEvery body emits thermal radiation, including the panel itself and the sky above it. The warmer the panel gets, the more it emits. Its temperature settles where it releases exactly as much heat as it takes in.\n\nYou will need three terms again and again:\n\n- **Absorptivity** $\\alpha$: the fraction of the incident radiation that a body absorbs.\n- **Emissivity** $\\varepsilon$: how much a body emits, compared with the maximum possible at its temperature.\n- **Irradiance** $G$: the power of the sun's radiation that falls on a surface per square metre, up to about 1000 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ on clear days.\n\nThe heat transfer coefficient, $\\alpha$ in Topic 2, is called $\\alpha_\\mathrm{air}$ here.\n\nIn the \"Simulations\" tab, you calculate how warm the panel becomes, without and with **convection**."
  },
  "simulations": [
    {
      "model": "radiation_only",
      "name": "Solar panel: radiation only",
      "shortName": "Radiation only",
      "original": "Radiation.txt",
      "subtitle": "Panel in the sun, heat released by radiation only",
      "source": "Beleg im Projekt",
      "python": "03_radiation/radiation_only.py",
      "notebook": "03_radiation/radiation_only.ipynb",
      "readingHint": "Above the zero line, the panel takes in more heat than it releases, below it less; the vertical line marks the equilibrium.",
      "intro": "Per square metre, a solar panel absorbs $\\alpha \\cdot G$ of the solar radiation. It releases heat only by radiation to the sky; the net heat flux is $\\varepsilon \\cdot \\sigma \\cdot (T_\\mathrm{surf}^4 - T_\\mathrm{sky}^4)$. The simulation looks for the surface temperature $T_\\mathrm{surf}$ at which both are equal:\n\n$$\\alpha \\cdot G = \\varepsilon \\cdot \\sigma \\cdot (T_\\mathrm{surf}^4 - T_\\mathrm{sky}^4)$$\n\nYou see the curve $\\Delta\\dot q = \\dot q_\\mathrm{in} - \\dot q_\\mathrm{out}$ against $T_\\mathrm{surf}$ for your setting. Where it crosses the zero line is the equilibrium; the simulation marks it with a vertical line. The temperature and the heat fluxes are shown in the \"Calculated values\" field. The sketch under \"Physical problem\" shows the sun, the panel and the sky with your values.",
      "parameters": "| Slider | Meaning | Range | Default |\n|---|---|---|---|\n| $G$ | irradiance of the sun on the panel | 0 to 1200 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ | 800 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ |\n| $\\alpha$ | absorptivity for sunlight | 0.05 to 0.98 | 0.90 |\n| $\\varepsilon$ | emissivity for long-wave radiation | 0.05 to 0.98 | 0.85 |\n| $T_\\mathrm{air}$ | air temperature | −10 to 50 °C | 25 °C |\n| $T_\\mathrm{sky}$ | sky temperature | −30 to 35 °C | 10 °C |\n\n- **Axes:** the simulation chooses the axes in fixed steps so that the equilibrium and the curve around it are always visible.",
      "units": "| Symbol | Quantity | Unit | Name in the code |\n|---|---|---|---|\n| $G$ | irradiance | $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ | `G` |\n| $\\alpha$ | absorptivity (sunlight) | none | `alpha` |\n| $\\varepsilon$ | emissivity (long-wave radiation) | none | `eps`, `epsilon` |\n| $\\sigma$ | Stefan-Boltzmann constant | $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}^4}$ | `sigma` |\n| $T_\\mathrm{surf}$ | surface temperature | K (plot), °C (sketch) | `Ts`, `Teq`, `Ts_K` |\n| $T_\\mathrm{sky}$ | sky temperature | °C, K in the calculation | `Tsky_C`, `Tsky` |\n| $T_\\mathrm{air}$ | air temperature | °C | `Tair_C` |\n| $\\Delta\\dot q$ | absorbed minus released heat flux | $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ | `qnet` |",
      "mathParts": [
        {
          "id": "RAD-M01",
          "markdown": "### Energy balance and solution\n\nIn the steady state, the panel releases as much heat per square metre as it absorbs. It absorbs part of the solar radiation and has a net heat loss by radiation to the sky (learning text, Fundamentals):\n\n$$\\alpha \\cdot G = \\varepsilon \\cdot \\sigma \\cdot (T_\\mathrm{surf}^4 - T_\\mathrm{sky}^4)$$\n\nThe equation contains only $T_\\mathrm{surf}^4$, so it can be solved for $T_\\mathrm{surf}$ directly. Dividing by $\\varepsilon \\cdot \\sigma$:\n\n$$\\frac{\\alpha \\cdot G}{\\varepsilon \\cdot \\sigma} = T_\\mathrm{surf}^4 - T_\\mathrm{sky}^4$$\n\nMoving $T_\\mathrm{sky}^4$ to the other side:\n\n$$T_\\mathrm{surf}^4 = T_\\mathrm{sky}^4 + \\frac{\\alpha \\cdot G}{\\varepsilon \\cdot \\sigma}$$\n\nTaking the fourth root:\n\n$$T_\\mathrm{surf} = \\left(T_\\mathrm{sky}^4 + \\frac{\\alpha \\cdot G}{\\varepsilon \\cdot \\sigma}\\right)^{1/4}$$\n\nThis is how the code calculates the equilibrium temperature (`Teq`). Without sun ($G$ = 0), $T_\\mathrm{surf} = T_\\mathrm{sky}$: the panel cools down by radiation to the sky temperature."
        },
        {
          "id": "RAD-M02",
          "markdown": "### Check with the default values\n\nWith $T_\\mathrm{sky}$ = 10 °C = 283.15 K, $\\alpha \\cdot G = 0.90 \\cdot 800\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2} = 720\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2}$, $\\varepsilon$ = 0.85 and $\\sigma = 5.6705 \\cdot 10^{-8}\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}^4}$:\n\n$$T_\\mathrm{sky}^4 = 6.428 \\cdot 10^{9}\\ \\mathrm{K}^4$$\n\n$$\\frac{\\alpha \\cdot G}{\\varepsilon \\cdot \\sigma} = \\frac{720\\ \\mathrm{W}/\\mathrm{m}^2}{0.85 \\cdot \\sigma}$$\n\n$$\\frac{\\alpha \\cdot G}{\\varepsilon \\cdot \\sigma} = 14.938 \\cdot 10^{9}\\ \\mathrm{K}^4$$\n\n$$T_\\mathrm{surf} = (21.366 \\cdot 10^{9}\\ \\mathrm{K}^4)^{1/4}$$\n\nThis is 382.32 K = 109.17 °C, as in the \"Calculated values\" field."
        },
        {
          "id": "RAD-M03",
          "markdown": "### What else the code does\n\n- **Curve:** the code calculates $\\Delta\\dot q$ for 400 values of $T_\\mathrm{surf}$ and plots them. The curve always falls: the warmer the panel, the more it emits.\n- **Stefan-Boltzmann constant:** the code uses $\\sigma = 5.670374419 \\cdot 10^{-8}\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}^4}$, the lecture gives $5.6705 \\cdot 10^{-8}\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}^4}$. This changes the equilibrium temperature by 0.0015 K."
        }
      ],
      "math": "### Energy balance and solution\n\nIn the steady state, the panel releases as much heat per square metre as it absorbs. It absorbs part of the solar radiation and has a net heat loss by radiation to the sky (learning text, Fundamentals):\n\n$$\\alpha \\cdot G = \\varepsilon \\cdot \\sigma \\cdot (T_\\mathrm{surf}^4 - T_\\mathrm{sky}^4)$$\n\nThe equation contains only $T_\\mathrm{surf}^4$, so it can be solved for $T_\\mathrm{surf}$ directly. Dividing by $\\varepsilon \\cdot \\sigma$:\n\n$$\\frac{\\alpha \\cdot G}{\\varepsilon \\cdot \\sigma} = T_\\mathrm{surf}^4 - T_\\mathrm{sky}^4$$\n\nMoving $T_\\mathrm{sky}^4$ to the other side:\n\n$$T_\\mathrm{surf}^4 = T_\\mathrm{sky}^4 + \\frac{\\alpha \\cdot G}{\\varepsilon \\cdot \\sigma}$$\n\nTaking the fourth root:\n\n$$T_\\mathrm{surf} = \\left(T_\\mathrm{sky}^4 + \\frac{\\alpha \\cdot G}{\\varepsilon \\cdot \\sigma}\\right)^{1/4}$$\n\nThis is how the code calculates the equilibrium temperature (`Teq`). Without sun ($G$ = 0), $T_\\mathrm{surf} = T_\\mathrm{sky}$: the panel cools down by radiation to the sky temperature.\n\n### Check with the default values\n\nWith $T_\\mathrm{sky}$ = 10 °C = 283.15 K, $\\alpha \\cdot G = 0.90 \\cdot 800\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2} = 720\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2}$, $\\varepsilon$ = 0.85 and $\\sigma = 5.6705 \\cdot 10^{-8}\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}^4}$:\n\n$$T_\\mathrm{sky}^4 = 6.428 \\cdot 10^{9}\\ \\mathrm{K}^4$$\n\n$$\\frac{\\alpha \\cdot G}{\\varepsilon \\cdot \\sigma} = \\frac{720\\ \\mathrm{W}/\\mathrm{m}^2}{0.85 \\cdot \\sigma}$$\n\n$$\\frac{\\alpha \\cdot G}{\\varepsilon \\cdot \\sigma} = 14.938 \\cdot 10^{9}\\ \\mathrm{K}^4$$\n\n$$T_\\mathrm{surf} = (21.366 \\cdot 10^{9}\\ \\mathrm{K}^4)^{1/4}$$\n\nThis is 382.32 K = 109.17 °C, as in the \"Calculated values\" field.\n\n### What else the code does\n\n- **Curve:** the code calculates $\\Delta\\dot q$ for 400 values of $T_\\mathrm{surf}$ and plots them. The curve always falls: the warmer the panel, the more it emits.\n- **Stefan-Boltzmann constant:** the code uses $\\sigma = 5.670374419 \\cdot 10^{-8}\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}^4}$, the lecture gives $5.6705 \\cdot 10^{-8}\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}^4}$. This changes the equilibrium temperature by 0.0015 K.",
      "experiments": [
        {
          "id": "RAD-EX01",
          "markdown": "### Experiment 1 · Hot day\n\n**Imagine:** on a hot day, the air is at 50 °C instead of 25 °C. The sun and the sky stay the same.\n\n- **Simulation:** Radiation only\n- **Baseline:** default values (\"Set up the starting situation\" button)\n- **What you change:** $T_\\mathrm{air}$: 25 → 50 °C\n- **What do you predict?** How does the panel temperature change?",
          "aufloesung": "| | Baseline | Changed |\n|---|---|---|\n| $T_\\mathrm{air}$ in °C | 25 | 50 |\n| $T_\\mathrm{surf}$ in °C | 109.17 | 109.17 |\n\n- **Result:** the temperature stays the same; the new curve lies exactly on the previous one.\n- **Why?** In the \"Radiation only\" simulation, the panel exchanges heat only by radiation with the sun and the sky. The air temperature does not appear in the balance. With convection, this is different: in \"Radiation and convection\", $T_\\mathrm{surf}$ rises from 56.0 to 72.7 °C at 50 °C air, i.e. by 17 K rather than 25 K, because the warmer panel also emits more to the sky.\n- **Common misconception:** \"A body in the sun becomes as warm as the air.\" Without convection, only radiation counts, and here the panel becomes warmer than 100 °C.",
          "ausgangslagen": [
            {
              "model": "radiation_only",
              "parameters": {
                "G": 800.0,
                "alpha": 0.9,
                "eps": 0.85,
                "Tair_C": 25.0,
                "Tsky_C": 10.0
              }
            }
          ],
          "vermutung": {
            "frage": "How does the panel temperature change?",
            "optionen": [
              "It rises by 25 K, because the air is 25 K warmer.",
              "It rises only a little, because the warm air cools the panel less.",
              "It stays the same, because only radiation transfers heat here."
            ],
            "richtig": 2
          }
        },
        {
          "id": "RAD-EX02",
          "markdown": "### Experiment 2 · Less emission\n\n**Imagine:** the panel gets a coating that emits less well in the infrared; all other values stay the same.\n\n- **Simulation:** Radiation only\n- **Baseline:** default values (\"Set up the starting situation\" button)\n- **What you change:** $\\varepsilon$: 0.85 → 0.60\n- **What do you predict?** Does the panel become warmer or cooler?",
          "aufloesung": "| | Baseline | Changed |\n|---|---|---|\n| $\\varepsilon$ | 0.85 | 0.60 |\n| $T_\\mathrm{surf}$ in °C | 109.17 | 134.41 |\n\n- **Result:** the panel becomes 25 K warmer. The curve falls less steeply and crosses the zero line further to the right.\n- **Why?** With a smaller $\\varepsilon$, it emits less at the same temperature. It becomes warmer until its net heat loss by radiation is again the absorbed 720 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$.\n- **Common misconception:** \"According to Kirchhoff, it then also absorbs less sunlight.\" $\\alpha$ applies to short-wave sunlight, $\\varepsilon$ to long-wave radiation; here, the two may differ (learning text, In depth).",
          "ausgangslagen": [
            {
              "model": "radiation_only",
              "parameters": {
                "G": 800.0,
                "alpha": 0.9,
                "eps": 0.85,
                "Tair_C": 25.0,
                "Tsky_C": 10.0
              }
            }
          ],
          "vermutung": {
            "frage": "Does the panel become warmer or cooler?",
            "optionen": [
              "Warmer, because it emits less heat at the same temperature.",
              "Cooler, because according to Kirchhoff a poor emitter is also a poor absorber.",
              "It stays at the same temperature, because nothing changes about the solar radiation."
            ],
            "richtig": 0
          }
        },
        {
          "id": "RAD-EX03",
          "markdown": "### Experiment 3 · Light paint\n\n**Imagine:** instead of the dark panel, a light-painted plate lies in the sun. It absorbs only a third as much sunlight and emits just as well.\n\n- **Simulation:** Radiation only\n- **Baseline:** default values (\"Set up the starting situation\" button)\n- **What you change:** $\\alpha$: 0.90 → 0.30\n- **What do you predict?** How much does the temperature change?",
          "aufloesung": "| | Baseline | Changed |\n|---|---|---|\n| $\\alpha$ | 0.90 | 0.30 |\n| $\\alpha \\cdot G$ in $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ | 720 | 240 |\n| $T_\\mathrm{surf}$ in °C | 109.17 | 53.66 |\n\n- **Result:** the plate becomes 55.5 K cooler but stays above 50 °C.\n- **Why?** It is not the temperature that drops to a third, but $T_\\mathrm{surf}^4 - T_\\mathrm{sky}^4$, i.e. the net heat loss by radiation. Because of the fourth power and the radiation from the sky, $T_\\mathrm{surf}$ drops much less: from 382 to 327 K, i.e. by just under 15 %. Reducing the irradiance to a third has the same effect: only the product $\\alpha \\cdot G$ counts.\n- **Common misconception:** \"A third of the heat means a third of the temperature.\" Temperatures in °C cannot be divided like this; the radiation laws use $T^4$ in kelvin.",
          "ausgangslagen": [
            {
              "model": "radiation_only",
              "parameters": {
                "G": 800.0,
                "alpha": 0.9,
                "eps": 0.85,
                "Tair_C": 25.0,
                "Tsky_C": 10.0
              }
            }
          ],
          "vermutung": {
            "frage": "How much does the temperature change?",
            "optionen": [
              "It drops to a third in °C, i.e. to about 36 °C, because the plate absorbs only a third.",
              "It drops considerably, but not to a third, because emission grows with $T^4$.",
              "It hardly changes, because the plate emits just as well as before."
            ],
            "richtig": 1
          }
        }
      ],
      "notTranslated": false
    },
    {
      "model": "radiation_convection",
      "name": "Solar panel: radiation and convection",
      "shortName": "Radiation and convection",
      "original": "Radiation + Convection.txt",
      "subtitle": "Panel in the sun, cooled by the air",
      "source": "Beleg im Projekt",
      "python": "03_radiation/radiation_convection.py",
      "notebook": "03_radiation/radiation_convection.ipynb",
      "readingHint": "Above the zero line, the panel takes in more heat than it releases, below it less; the point on the zero line is the equilibrium.",
      "intro": "Per square metre, a solar panel absorbs $\\alpha \\cdot G$ of the solar radiation. It releases heat in two ways: by radiation to the sky and by convective heat transfer to the air flowing past it. The simulation looks for the surface temperature $T_\\mathrm{surf}$ at which it takes in as much heat as it releases:\n\n$$\\alpha \\cdot G = \\dot q_\\mathrm{rad} + \\dot q_\\mathrm{conv}$$\n\n$$\\dot q_\\mathrm{rad} = \\varepsilon \\cdot \\sigma \\cdot (T_\\mathrm{surf}^4 - T_\\mathrm{sky}^4)$$\n\n$$\\dot q_\\mathrm{conv} = \\alpha_\\mathrm{air} \\cdot (T_\\mathrm{surf} - T_\\mathrm{air})$$\n\nYou set the heat transfer coefficient $\\alpha_\\mathrm{air}$; the flow itself is not calculated.\n\nYou see the curve $\\Delta\\dot q = \\dot q_\\mathrm{in} - \\dot q_\\mathrm{out}$ against $T_\\mathrm{surf}$ for your setting. Where it crosses the zero line is the equilibrium; the simulation marks it as a point. The temperature and the heat fluxes are shown in the \"Calculated values\" field. The sketch under \"Physical problem\" shows the sun, the panel, the air and the sky with your values. The larger the heat flux, the longer the arrows for radiation and convection.",
      "parameters": "| Slider | Meaning | Range | Default |\n|---|---|---|---|\n| $G$ | irradiance of the sun on the panel | 0 to 1200 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ | 800 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ |\n| $\\alpha$ | absorptivity for sunlight | 0.05 to 0.98 | 0.90 |\n| $\\varepsilon$ | emissivity for long-wave radiation | 0.05 to 0.98 | 0.85 |\n| $\\alpha_\\mathrm{air}$ | heat transfer coefficient to the air | 1 to 80 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ | 15 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ |\n| $T_\\mathrm{air}$ | air temperature | −10 to 50 °C | 25 °C |\n| $T_\\mathrm{sky}$ | sky temperature | −30 to 35 °C | 10 °C |\n\n- **Axes:** the simulation chooses the axes in fixed steps so that the equilibrium and the curve around it are always visible.\n- **Range of $\\alpha_\\mathrm{air}$:** 1 to 80 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ covers free convection in still air up to forced convection in a storm. The default value of 15 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ corresponds to a light wind.",
      "units": "| Symbol | Quantity | Unit | Name in the code |\n|---|---|---|---|\n| $G$ | irradiance | $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ | `G` |\n| $\\alpha$ | absorptivity (sunlight) | none | `alpha` |\n| $\\varepsilon$ | emissivity (long-wave radiation) | none | `eps`, `epsilon` |\n| $\\alpha_\\mathrm{air}$ | heat transfer coefficient | $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ | `h` |\n| $\\sigma$ | Stefan-Boltzmann constant | $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}^4}$ | `sigma` |\n| $T_\\mathrm{surf}$ | surface temperature | K (plot), °C (sketch) | `Ts`, `Ts_eq`, `Ts_K` |\n| $T_\\mathrm{air}$ | air temperature | °C, K in the calculation | `Tair_C`, `Tair` |\n| $T_\\mathrm{sky}$ | sky temperature | °C, K in the calculation | `Tsky_C`, `Tsky` |\n| $\\Delta\\dot q$ | absorbed minus released heat flux | $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ | `q_net`, `f` |",
      "mathParts": [
        {
          "id": "RAD-M04",
          "markdown": "### Energy balance\n\nIn the steady state, the panel releases as much heat per square metre as it absorbs (learning text, Fundamentals):\n\n$$\\alpha \\cdot G = \\dot q_\\mathrm{rad} + \\dot q_\\mathrm{conv}$$\n\nUnlike in \"Radiation only\", $T_\\mathrm{surf}$ appears twice here: to the fourth power in $\\dot q_\\mathrm{rad}$ and linearly in $\\dot q_\\mathrm{conv}$. Such an equation cannot simply be solved for $T_\\mathrm{surf}$. The code therefore finds the solution numerically. It writes the balance as a function\n\n$$f(T_\\mathrm{surf}) = \\alpha \\cdot G - \\dot q_\\mathrm{rad} - \\dot q_\\mathrm{conv}$$\n\nand looks for its zero. $f$ is exactly the curve $\\Delta\\dot q$ in the plot."
        },
        {
          "id": "RAD-M05",
          "markdown": "### Bisection method\n\nThe bisection method repeatedly halves an interval that contains the zero until it is very small:\n\n1. **Starting interval:** from $T_\\mathrm{air} - 80\\ \\mathrm{K}$ (at least 150 K) to 650 K. At the lower limit, $f$ is positive; at the upper limit, it is usually negative, and then there is a zero in between. If there is no change of sign, the code uses 1200 K as the upper limit.\n2. **Halving:** the code calculates $f$ in the middle of the interval and keeps the half at whose ends $f$ has different signs.\n3. **End:** after 90 halvings, it takes the middle of the last interval as $T_\\mathrm{surf}$. The computer cannot represent the number any more precisely.\n\nBecause $f$ always falls as $T_\\mathrm{surf}$ increases, there is exactly one zero."
        },
        {
          "id": "RAD-M06",
          "markdown": "### Check with the default values\n\nThe simulation finds $T_\\mathrm{surf}$ = 329.11 K = 55.96 °C. Substituted into the balance, with $T_\\mathrm{air}$ = 298.15 K and $T_\\mathrm{sky}$ = 283.15 K:\n\n$$\\dot q_\\mathrm{conv} = 15\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2 \\cdot \\mathrm{K}} \\cdot 30.96\\ \\mathrm{K}$$\n\n$$\\dot q_\\mathrm{conv} = 464.4\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2}$$\n\nFor radiation, raise each temperature to the fourth power separately: $T_\\mathrm{surf}^4 - T_\\mathrm{sky}^4$ = $5.304 \\cdot 10^{9}\\ \\mathrm{K}^4$.\n\n$$\\dot q_\\mathrm{rad} = 0.85 \\cdot \\sigma \\cdot 5.304 \\cdot 10^{9}\\ \\mathrm{K}^4$$\n\n$$\\dot q_\\mathrm{rad} = 255.6\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2}$$\n\n$$\\dot q_\\mathrm{conv} + \\dot q_\\mathrm{rad} = 720.0\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2}$$\n\nThe balance works out, as in the \"Calculated values\" field. Of the 720 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$, the panel releases 36 % by radiation and 64 % by convection."
        }
      ],
      "math": "### Energy balance\n\nIn the steady state, the panel releases as much heat per square metre as it absorbs (learning text, Fundamentals):\n\n$$\\alpha \\cdot G = \\dot q_\\mathrm{rad} + \\dot q_\\mathrm{conv}$$\n\nUnlike in \"Radiation only\", $T_\\mathrm{surf}$ appears twice here: to the fourth power in $\\dot q_\\mathrm{rad}$ and linearly in $\\dot q_\\mathrm{conv}$. Such an equation cannot simply be solved for $T_\\mathrm{surf}$. The code therefore finds the solution numerically. It writes the balance as a function\n\n$$f(T_\\mathrm{surf}) = \\alpha \\cdot G - \\dot q_\\mathrm{rad} - \\dot q_\\mathrm{conv}$$\n\nand looks for its zero. $f$ is exactly the curve $\\Delta\\dot q$ in the plot.\n\n### Bisection method\n\nThe bisection method repeatedly halves an interval that contains the zero until it is very small:\n\n1. **Starting interval:** from $T_\\mathrm{air} - 80\\ \\mathrm{K}$ (at least 150 K) to 650 K. At the lower limit, $f$ is positive; at the upper limit, it is usually negative, and then there is a zero in between. If there is no change of sign, the code uses 1200 K as the upper limit.\n2. **Halving:** the code calculates $f$ in the middle of the interval and keeps the half at whose ends $f$ has different signs.\n3. **End:** after 90 halvings, it takes the middle of the last interval as $T_\\mathrm{surf}$. The computer cannot represent the number any more precisely.\n\nBecause $f$ always falls as $T_\\mathrm{surf}$ increases, there is exactly one zero.\n\n### Check with the default values\n\nThe simulation finds $T_\\mathrm{surf}$ = 329.11 K = 55.96 °C. Substituted into the balance, with $T_\\mathrm{air}$ = 298.15 K and $T_\\mathrm{sky}$ = 283.15 K:\n\n$$\\dot q_\\mathrm{conv} = 15\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2 \\cdot \\mathrm{K}} \\cdot 30.96\\ \\mathrm{K}$$\n\n$$\\dot q_\\mathrm{conv} = 464.4\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2}$$\n\nFor radiation, raise each temperature to the fourth power separately: $T_\\mathrm{surf}^4 - T_\\mathrm{sky}^4$ = $5.304 \\cdot 10^{9}\\ \\mathrm{K}^4$.\n\n$$\\dot q_\\mathrm{rad} = 0.85 \\cdot \\sigma \\cdot 5.304 \\cdot 10^{9}\\ \\mathrm{K}^4$$\n\n$$\\dot q_\\mathrm{rad} = 255.6\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2}$$\n\n$$\\dot q_\\mathrm{conv} + \\dot q_\\mathrm{rad} = 720.0\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2}$$\n\nThe balance works out, as in the \"Calculated values\" field. Of the 720 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$, the panel releases 36 % by radiation and 64 % by convection.",
      "experiments": [
        {
          "id": "RAD-EX04",
          "markdown": "### Experiment 4 · Wind\n\n**Imagine:** the wind picks up, and the air flows past the panel faster. The air stays at 25 °C.\n\n- **Simulation:** Radiation and convection\n- **Baseline:** default values (\"Set up the starting situation\" button)\n- **What you change:** $\\alpha_\\mathrm{air}$: 15 → 30 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$\n- **What do you predict?** What temperature does the panel drop to, roughly?",
          "aufloesung": "| | Baseline | Changed |\n|---|---|---|\n| $\\alpha_\\mathrm{air}$ in $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ | 15 | 30 |\n| $T_\\mathrm{surf}$ in °C | 55.96 | 43.23 |\n| net radiation released in $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ | 255.6 | 173.1 |\n| released by convection in $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ | 464.4 | 546.9 |\n\n- **Result:** the panel cools by 12.7 K. Of the 720 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$, it now releases 24 % by radiation instead of 36 %.\n- **Why?** With $\\alpha_\\mathrm{air}$ doubled, a smaller difference from the air is enough: 18 K instead of 31 K. The difference does not quite halve, because the cooler panel emits less and therefore has to release more heat by convection.\n- **Common misconception:** \"Wind cools the panel down to the air temperature.\" Without a temperature difference, it could release no heat by convection. But it still absorbs 720 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$.",
          "ausgangslagen": [
            {
              "model": "radiation_convection",
              "parameters": {
                "G": 800.0,
                "alpha": 0.9,
                "eps": 0.85,
                "h": 15.0,
                "Tair_C": 25.0,
                "Tsky_C": 10.0
              }
            }
          ],
          "vermutung": {
            "frage": "What temperature does the panel drop to, roughly?",
            "optionen": [
              "To 25 °C, because the wind cools the panel down to the air temperature.",
              "To about 43 °C, because a smaller difference from the air is enough.",
              "To about 28 °C, i.e. to half, because $\\alpha_\\mathrm{air}$ doubles."
            ],
            "richtig": 1
          }
        },
        {
          "id": "RAD-EX05",
          "markdown": "### Experiment 5 · Hardly any emission\n\n**Imagine:** the panel gets a coating like the absorbers of solar collectors. It absorbs sunlight just as well as before but hardly emits in the infrared. The sun, the air and the wind stay the same.\n\n- **Simulation:** Radiation and convection\n- **Baseline:** default values (\"Set up the starting situation\" button)\n- **What you change:** $\\varepsilon$: 0.85 → 0.05\n- **What do you predict?** How does the panel temperature change?",
          "aufloesung": "| | Baseline | Changed |\n|---|---|---|\n| $\\varepsilon$ | 0.85 | 0.05 |\n| $T_\\mathrm{surf}$ in °C | 55.96 | 71.55 |\n| net radiation released in $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ | 255.6 | 21.8 |\n| released by convection in $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ | 464.4 | 698.2 |\n\n- **Result:** the panel becomes 15.6 K warmer. Of the 720 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$, it now releases only 3 % by radiation instead of 36 %.\n- **Why?** The panel absorbs less radiation from the sky, but its own emission drops by a larger amount. Almost all the heat now goes to the air by convection. This takes a larger difference from the air: 46.5 K instead of 31.0 K.\n- **Common misconception:** \"Alongside convection, radiation is always negligible.\" Here, that is only true at $\\varepsilon$ = 0.05, not at $\\varepsilon$ = 0.85.",
          "ausgangslagen": [
            {
              "model": "radiation_convection",
              "parameters": {
                "G": 800.0,
                "alpha": 0.9,
                "eps": 0.85,
                "h": 15.0,
                "Tair_C": 25.0,
                "Tsky_C": 10.0
              }
            }
          ],
          "vermutung": {
            "frage": "How does the panel temperature change?",
            "optionen": [
              "It rises by 5 K at most, because radiation hardly counts alongside convection.",
              "It drops, because the panel absorbs less radiation from the sky.",
              "It rises by more than 10 K, because radiation removed a lot of heat."
            ],
            "richtig": 2
          }
        },
        {
          "id": "RAD-EX07",
          "markdown": "### Experiment 6 · Wind at night\n\n**Imagine:** it is a clear night. The air is at 5 °C, and for radiation, the sky acts as if it were at −17 °C. At first, there is hardly any wind; then the wind picks up.\n\n- **Simulation:** Radiation and convection\n- **Baseline:** default values, but $G$ = 0, $\\alpha_\\mathrm{air}$ = 5 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$, $T_\\mathrm{air}$ = 5 °C and $T_\\mathrm{sky}$ = −17 °C (\"Set up the starting situation\" button)\n- **What you change:** $\\alpha_\\mathrm{air}$: 5 → 15 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$\n- **What do you predict?** How does the panel temperature change?",
          "aufloesung": "| | Baseline | Changed |\n|---|---|---|\n| $\\alpha_\\mathrm{air}$ in $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ | 5 | 15 |\n| $T_\\mathrm{surf}$ in °C | −4.05 | 0.75 |\n| net radiation released in $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ | 45.3 | 63.8 |\n| supplied by convection in $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ | 45.3 | 63.8 |\n\n- **Result:** the panel becomes 4.8 K warmer and is now just above 0 °C.\n- **Why?** On a clear night, the panel has a net heat loss by radiation to the cold sky and is therefore colder than the air. The air supplies heat to it, and more so in stronger wind. This brings the panel closer to the air temperature. That is why frost forms mainly on clear nights without wind.\n- **Common misconception:** \"Wind always cools.\" Wind brings a surface closer to the air temperature. If the surface is warmer than the air, wind cools it, as in Experiment 4. If it is colder, wind warms it.",
          "ausgangslagen": [
            {
              "model": "radiation_convection",
              "parameters": {
                "G": 0.0,
                "alpha": 0.9,
                "eps": 0.85,
                "h": 5.0,
                "Tair_C": 5.0,
                "Tsky_C": -17.0
              }
            }
          ],
          "vermutung": {
            "frage": "How does the panel temperature change?",
            "optionen": [
              "It drops, because a stronger wind cools the panel more.",
              "It rises, because the warmer air supplies more heat to the panel.",
              "It stays the same, because without the sun no radiation is involved."
            ],
            "richtig": 1
          }
        }
      ],
      "notTranslated": false
    }
  ],
  "handout": {
    "referenceAliases": {},
    "source": "Beleg im Projekt",
    "source_version": "1.2",
    "overview": {
      "id": "overview",
      "title": "Radiation at a glance",
      "blocks": [
        {
          "id": "RAD-H01",
          "markdown": "Imagine a solar panel on the roof of a house on a clear summer day. The air is at 25 °C, but the panel becomes considerably warmer. Its energy comes from the sun as **thermal radiation**: it is transported by electromagnetic waves and needs no medium. Visible light is part of it.\nEvery body emits thermal radiation, including the panel itself and the sky above it. The warmer the panel gets, the more it emits. Its temperature settles where it releases exactly as much heat as it takes in."
        },
        {
          "id": "RAD-H02",
          "markdown": "You will need three terms again and again:\n\n- **Absorptivity** $\\alpha$: the fraction of the incident radiation that a body absorbs.\n- **Emissivity** $\\varepsilon$: how much a body emits, compared with the maximum possible at its temperature.\n- **Irradiance** $G$: the power of the sun's radiation that falls on a surface per square metre, up to about 1000 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ on clear days.\n\nThe heat transfer coefficient, $\\alpha$ in Topic 2, is called $\\alpha_\\mathrm{air}$ here."
        },
        {
          "id": "RAD-H03",
          "markdown": "In the \"Simulations\" tab, you calculate how warm the panel becomes, without and with **convection**."
        }
      ]
    },
    "sections": [
      {
        "id": "lernziele",
        "title": "Learning objectives",
        "blocks": [
          {
            "id": "RAD-H04",
            "markdown": "**After completing this topic, you will be able to …**\n\n1. **explain** what happens to radiation that falls on a body and what distinguishes a black body from a grey body.\n2. **calculate** the heat flux that a surface emits according to the Stefan-Boltzmann law and the net heat flow rate it exchanges with its surroundings.\n3. **set up** an energy balance for a surface under the open sky and **predict** how the sun, the sky, absorptivity and emissivity change its temperature.\n4. **judge** whether radiation has to be taken into account in addition to convective heat transfer."
          },
          {
            "id": "RAD-H05",
            "markdown": "**Something to think about first** (the answers are in the text):\n\n- Why can a car windscreen ice up on a clear night even though the air is warmer than 0 °C?\n- Can you neglect thermal radiation when wind is cooling the panel?"
          }
        ]
      },
      {
        "id": "grundlagen",
        "title": "Fundamentals",
        "blocks": [
          {
            "id": "RAD-H06",
            "markdown": "### Absorbed, reflected, transmitted\n\nWhen radiation falls on a body, part of it is **absorbed**, part is **reflected** and part is **transmitted**. These fractions are called absorptivity $\\alpha$, reflectivity $\\rho$ and transmissivity $\\tau$. Because no energy is lost:\n\n$$\\alpha + \\rho + \\tau = 1$$\n\nSolids and liquids transmit practically nothing ($\\tau = 0$): what they do not reflect, they absorb in the uppermost layers. Exceptions are, for example, window glass and thin layers of water: they transmit most of the visible light. Gases reflect practically nothing ($\\rho = 0$)."
          },
          {
            "id": "RAD-H09",
            "markdown": "> **Common misconception:** \"Thermal radiation needs matter.\" It needs no medium: from the sun, it comes across almost empty space. Over short distances, for example in a room, air has practically no effect on the radiative exchange, whereas combustion gases or dust do."
          },
          {
            "id": "RAD-H07",
            "markdown": "### Black body and grey body\n\nA **black body** absorbs all incident radiation: $\\alpha = 1$, $\\rho = 0$ and $\\tau = 0$. It is an idealisation; \"black\" does not refer to the visible colour. At a given temperature, it emits the most, according to the **Stefan-Boltzmann law**:\n\n$$\\dot q_\\mathrm{b} = \\sigma \\cdot T^4$$\n\nHere, $\\dot q_\\mathrm{b}$ is the emitted heat flux, $T$ is the surface temperature in kelvin and $\\sigma = 5.6705 \\cdot 10^{-8}\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2 \\cdot \\mathrm{K}^4}$ is the Stefan-Boltzmann constant. If the temperature in kelvin doubles, the emission increases by a factor of 16.\n\nA **real body** emits less, and its emissivity depends on temperature and wavelength. It is easier to calculate with a **grey body**. At every temperature and every wavelength, it emits the same fraction $\\varepsilon$ of what a black body would emit:\n\n$$\\dot q = \\varepsilon \\cdot \\sigma \\cdot T^4$$\n\nIn engineering, all bodies are treated this way. In exercises and exams, the equation is called **Kirchhoff's law for grey bodies**. According to Kirchhoff, the absorptivity and the emissivity of a grey body are equal:\n\n$$\\alpha = \\varepsilon$$\n\nSo a good absorber is also a good emitter. Many surfaces, however, are not grey at all wavelengths: they absorb sunlight (**short-wave**, almost only below 3 µm) differently from how they emit in the infrared (**long-wave**, above 3 µm). That is why you set two values in the simulations: $\\alpha$ for sunlight, $\\varepsilon$ for the panel's own emission and the radiation from the sky."
          },
          {
            "id": "RAD-H08",
            "markdown": "### Net heat flow rate with the surroundings\n\nEvery body emits radiation, even a cold one, and at the same time absorbs radiation from its surroundings. What counts for heat transfer is the difference, the **net heat flow rate**: emitted minus absorbed.\n\nA grey body with area $A$ and temperature $T$ emits the heat flow rate $\\varepsilon \\cdot \\sigma \\cdot A \\cdot T^4$. Large surroundings at temperature $T_\\mathrm{surr}$ act like a black body. Of their radiation, the body absorbs the fraction $\\alpha = \\varepsilon$. Its net heat loss is therefore:\n\n$$\\dot Q_\\mathrm{net} = \\varepsilon \\cdot \\sigma \\cdot A \\cdot (T^4 - T_\\mathrm{surr}^4)$$\n\nIf the body is warmer than its surroundings, $\\dot Q_\\mathrm{net}$ is positive. Unlike in convection, what counts is not the temperature difference but the difference of the fourth powers."
          },
          {
            "id": "RAD-H25",
            "markdown": "### The sky radiates too\n\nFor a panel under the open sky, the surroundings are the sky. It acts like a black body at the **sky temperature** $T_\\mathrm{sky}$. With the surface temperature $T_\\mathrm{surf}$, the panel's net heat loss by radiation per square metre is:\n\n$$\\dot q_\\mathrm{rad} = \\varepsilon \\cdot \\sigma \\cdot (T_\\mathrm{surf}^4 - T_\\mathrm{sky}^4)$$\n\n![Emitted, absorbed and net](03_radiation/en/abbildungen/skizze_abgestrahlt_netto.svg)\n\nThe radiation from the sky is emitted mainly by the air itself. Clear air, however, lets part of the long-wave radiation pass through to cold outer space. Under a clear sky, $T_\\mathrm{sky}$ is therefore well below the air temperature: about 11 °C when the air is at 25 °C, about −17 °C when the air is at 5 °C. Low clouds radiate almost like a body at the air temperature; $T_\\mathrm{sky}$ is then only a few kelvin below it.\n\nThis is how a car windscreen ices up on a clear night: it has a net heat loss by radiation to the cold sky and becomes colder than the air, until the air supplies just as much heat to it by convection. Below 0 °C, frost then forms from humid air."
          },
          {
            "id": "RAD-H10",
            "markdown": "### Energy balance of a panel in the sun\n\nIn the morning, the cool panel takes in more heat than it releases. It becomes warmer and therefore releases more, until the two are equal (equilibrium). This is the **steady state**: the quantities under consideration do not change with time.\n\n**Heat in:** of the irradiance $G$, the panel absorbs the fraction $\\alpha$: $\\dot q_\\mathrm{in} = \\alpha \\cdot G$.\n\n**Heat out:** the panel releases heat, net by radiation to the sky ($\\dot q_\\mathrm{rad}$) and by convection to the air ($\\dot q_\\mathrm{conv}$), even without wind. Convection is described by Newton's law of cooling, with the heat transfer coefficient $\\alpha_\\mathrm{air}$ and the air temperature $T_\\mathrm{air}$:\n\n$$\\dot q_\\mathrm{conv} = \\alpha_\\mathrm{air} \\cdot (T_\\mathrm{surf} - T_\\mathrm{air})$$\n\nIn the steady state, heat in and heat out are equal:\n\n$$\\alpha \\cdot G = \\dot q_\\mathrm{rad} + \\dot q_\\mathrm{conv}$$\n\n![Heat in and heat out of a panel](03_radiation/en/abbildungen/skizze_bilanz.svg)\n\nThe simulations show the difference $\\Delta\\dot q = \\dot q_\\mathrm{in} - \\dot q_\\mathrm{out}$ (heat in minus heat out) as a curve. If the air is warmer than the panel, $\\dot q_\\mathrm{conv}$ becomes negative: the air then supplies heat to the panel.\n\nThis is how you predict the effect of a change: imagine that $T_\\mathrm{surf}$ stays the same at first. If the panel then takes in more than it releases, it becomes warmer; if it releases more, it becomes cooler.\n\n**Can you neglect radiation when there is wind?** Only if $\\dot q_\\mathrm{rad}$ is much smaller than $\\dot q_\\mathrm{conv}$. As a yardstick: in a room at 20 °C, a surface at up to 60 °C with $\\varepsilon \\approx 0.9$ releases about as much heat by radiation as by convection with $\\alpha_\\mathrm{air}$ = 6 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$, and even more under a clear sky. In a light wind, $\\alpha_\\mathrm{air}$ is only two to three times as large, so you take radiation into account. You can leave it out if the heat transfer coefficient is much larger, for example in flowing water, or if $\\varepsilon$ is very small, for example for bare metal."
          },
          {
            "id": "RAD-H11",
            "markdown": "> **Example** (from Exercise 3 of the course): a solar collector is at 70 °C. A fluid flows through it and receives heat. Heat transfer to the air is neglected.\n> ![Solar collector under a clear sky](03_radiation/en/abbildungen/skizze_kollektor.svg)\n> **Given:**\n> - absorbed from the sun: $\\alpha \\cdot G$ = 700 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$\n> - surface temperature: $T_\\mathrm{surf}$ = 70 °C = 343.15 K\n> - sky temperature: $T_\\mathrm{sky}$ = −10 °C = 263.15 K\n> - grey body with $\\varepsilon$ = 0.8\n> **What heat flux $\\dot q_\\mathrm{F}$ does the fluid receive?**\n> The absorbed radiation is split:\n> $$\\alpha \\cdot G = \\dot q_\\mathrm{rad} + \\dot q_\\mathrm{F}$$\n> The collector's net heat loss by radiation to the sky is:\n> $$\\dot q_\\mathrm{rad} = \\varepsilon \\cdot \\sigma \\cdot (T_\\mathrm{surf}^4 - T_\\mathrm{sky}^4)$$\n> The term in brackets is $9.07 \\cdot 10^{9}\\ \\mathrm{K}^4$:\n> $$\\dot q_\\mathrm{rad} = 0.8 \\cdot \\sigma \\cdot 9.07 \\cdot 10^{9}\\ \\mathrm{K}^4$$\n> $$\\dot q_\\mathrm{rad} = 411\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2}$$\n> The fluid receives the rest:\n> $$\\dot q_\\mathrm{F} = 700\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2} - 411\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2} = 289\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2}$$\n> **What happens if no fluid flows?**\n> The collector then becomes warmer until its net heat loss by radiation is the full 700 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$. The balance, solved for $T_\\mathrm{surf}^4$:\n> $$T_\\mathrm{surf}^4 = T_\\mathrm{sky}^4 + \\frac{\\alpha \\cdot G}{\\varepsilon \\cdot \\sigma}$$\n> The fourth root gives $T_\\mathrm{surf}$ = 377 K = 104 °C."
          },
          {
            "id": "RAD-H26",
            "markdown": "> **Note:** in the radiation laws, every temperature is in kelvin. Here, $\\alpha$ is the absorptivity; the heat transfer coefficient is called $\\alpha_\\mathrm{air}$. You will find the equations in Lecture 04, not in the formula sheet (summer semester 2026)."
          }
        ]
      },
      {
        "id": "vertiefung",
        "title": "In depth: why absorptivity and emissivity may differ here",
        "blocks": [
          {
            "id": "RAD-H12",
            "markdown": "For grey bodies, $\\alpha = \\varepsilon$, and yet you set two values in the simulations. This is consistent, because they belong to different wavelengths.\n\nThe hotter a body is, the shorter the waves it emits. The sun emits like a black body at about 5800 K: around 98 % of its radiation has wavelengths below 3 µm. A panel at 60 °C emits almost only above 3 µm, in the infrared. Sunlight is therefore short-wave, the panel's own emission long-wave; both are thermal radiation (0.1 to 100 µm)."
          },
          {
            "id": "RAD-SK03",
            "markdown": "![Short-wave sunlight and the panel's long-wave emission](03_radiation/en/abbildungen/skizze_kurz_langwellig.svg)",
            "imageMinWidth": 264
          },
          {
            "id": "RAD-H13",
            "markdown": "According to Kirchhoff, $\\alpha = \\varepsilon$ holds for each wavelength separately. For a given body, $\\alpha$ for sunlight can therefore differ from $\\varepsilon$ in the infrared. Strictly speaking, it is then not a grey body. You still treat it as a grey body in each of the two ranges: with $\\alpha$ for sunlight and with $\\varepsilon$ in the infrared. This $\\varepsilon$ applies to the body's own emission and, according to Kirchhoff, also to the radiation that it absorbs from the sky.\n\n- **Glass** on solar panels transmits about 90 % of the sunlight but emits in the infrared with $\\varepsilon$ = 0.95. If the panel behind the glass absorbs all of this light, its balance contains $\\tau \\cdot G$ instead of $\\alpha \\cdot G$.\n- **White paint** absorbs only 12 to 26 % of the sunlight but has an emissivity of about 0.9.\n- **Selective coatings** on absorbers of solar collectors do the opposite: they absorb a lot of sunlight and emit little."
          }
        ]
      },
      {
        "id": "problem",
        "title": "Physical problem",
        "blocks": [
          {
            "id": "RAD-H15",
            "markdown": "The aim is to find the **surface temperature** $T_\\mathrm{surf}$ of a solar panel in the steady state. The panel then releases as much heat as it takes in. You set $G$, $\\alpha$, $\\varepsilon$ and the temperatures, and for \"Radiation and convection\" also $\\alpha_\\mathrm{air}$."
          },
          {
            "id": "RAD-H16",
            "markdown": "| Simulation | Heat comes from | Heat goes to | To find |\n|---|---|---|---|\n| **Radiation only** | the sun ($\\alpha \\cdot G$) | the sky, by radiation | $T_\\mathrm{surf}$ |\n| **Radiation and convection** | the sun ($\\alpha \\cdot G$); if the air or the sky is warmer than the panel, also from it | the sky, by radiation, and the air, by convection | $T_\\mathrm{surf}$ |"
          },
          {
            "id": "RAD-H17",
            "markdown": "### Assumptions of the simulations\n\n- **Steady state:** the quantities under consideration do not change with time.\n- **Per square metre:** the simulations calculate with heat fluxes in $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$.\n- **Panel at the same temperature everywhere:** conduction within the panel and heat transfer at its back are not considered; no electrical power is subtracted.\n- **No glass cover:** the sunlight falls directly on the surface.\n- **Two radiation values:** $\\alpha$ applies to sunlight, $\\varepsilon$ to the panel's own emission and to the radiation from the sky; neither depends on temperature.\n- **Sky:** it acts like large surroundings at the sky temperature $T_\\mathrm{sky}$. The panel sees only the sky. You set $T_\\mathrm{sky}$ and $T_\\mathrm{air}$ independently; under a clear sky, $T_\\mathrm{sky}$ is about 10 to 30 K below $T_\\mathrm{air}$, under an overcast sky only a few kelvin.\n- **Air (\"Radiation and convection\" only):** it is at the same temperature everywhere; $\\alpha_\\mathrm{air}$ is prescribed and the same everywhere.",
            "reiter": "annahmen"
          },
          {
            "id": "RAD-SK01",
            "markdown": "![Panel in the sun, heat released by radiation only](03_radiation/en/abbildungen/skizze_nur_strahlung.svg)",
            "imageMinWidth": 320,
            "models": [
              "radiation_only"
            ]
          },
          {
            "id": "RAD-SK02",
            "markdown": "![Panel in the sun in flowing air](03_radiation/en/abbildungen/skizze_strahlung_konvektion.svg)",
            "imageMinWidth": 320,
            "models": [
              "radiation_convection"
            ]
          }
        ]
      },
      {
        "id": "copilot",
        "title": "What the simulations do",
        "blocks": [
          {
            "id": "RAD-H18",
            "markdown": "| Simulation | How it calculates | What you can change | What you see |\n|---|---|---|---|\n| **Radiation only** | energy balance solved for $T_\\mathrm{surf}$ (analytical solution) | $G$, $\\alpha$, $\\varepsilon$, $T_\\mathrm{air}$, $T_\\mathrm{sky}$ | curve of \"heat in minus out\" against $T_\\mathrm{surf}$, equilibrium as a vertical line, calculated values, sketch |\n| **Radiation and convection** | energy balance solved numerically (bisection method) | $G$, $\\alpha$, $\\varepsilon$, $\\alpha_\\mathrm{air}$, $T_\\mathrm{air}$, $T_\\mathrm{sky}$ | curve of \"heat in minus out\" against $T_\\mathrm{surf}$, equilibrium as a point, calculated values, sketch |"
          }
        ]
      },
      {
        "id": "ergebnisse",
        "title": "How to read the results",
        "blocks": [
          {
            "id": "RAD-H19",
            "markdown": "- **The curve** shows, for every assumed surface temperature $T_\\mathrm{surf}$, how much more heat the panel takes in than it releases: $\\Delta\\dot q = \\dot q_\\mathrm{in} - \\dot q_\\mathrm{out}$.\n- **The equilibrium** lies where the curve crosses the zero line ($\\Delta\\dot q$ = 0). This temperature is reached in the steady state. To the left of it, $\\Delta\\dot q$ is positive: the panel gets warmer. To the right of it, $\\Delta\\dot q$ is negative: it gets cooler.\n- **Sign:** in the plot, heat taken in counts as positive; in the net heat flow rate, heat released does.\n- **Before:** the dashed curve shows the previous run or, after \"Set up the starting situation\", always the starting situation. It only appears if its equilibrium lies within the plot."
          },
          {
            "id": "RAD-H20",
            "markdown": "- **Reading values:** the \"Calculated values\" field shows the temperature in K and °C and, below it, the balance: what the panel absorbs from the sun and what it releases or takes in, net by radiation and by convection.\n- **Kelvin and degrees Celsius:** the plot shows $T_\\mathrm{surf}$ in K; the sliders and the sketch show temperatures in °C. $T$ in K = $T$ in °C + 273.15."
          }
        ]
      },
      {
        "id": "kernaussagen",
        "title": "Key points",
        "blocks": [
          {
            "id": "RAD-H22",
            "markdown": "1. **Thermal radiation needs no medium.** When it falls on a body, it is absorbed, reflected or transmitted: $\\alpha + \\rho + \\tau = 1$.\n2. **What a body emits depends only on the body itself.** A black body emits $\\dot q_\\mathrm{b} = \\sigma \\cdot T^4$ (Stefan-Boltzmann law), a grey body $\\dot q = \\varepsilon \\cdot \\sigma \\cdot T^4$ (Kirchhoff's law for grey bodies). $T$ is always in kelvin. For grey bodies, $\\alpha = \\varepsilon$. If $\\alpha$ applies to short-wave sunlight and $\\varepsilon$ to long-wave emission, the two may differ.\n3. **Its net heat loss also depends on the surroundings.** What counts is emitted minus absorbed, in large surroundings at $T_\\mathrm{surr}$: $\\dot Q_\\mathrm{net} = \\varepsilon \\cdot \\sigma \\cdot A \\cdot (T^4 - T_\\mathrm{surr}^4)$. Under a clear sky at night, a surface can become colder than the air.\n4. **In the steady state, a surface releases as much heat as it takes in.** For a panel in the sun, $\\alpha \\cdot G = \\dot q_\\mathrm{rad} + \\dot q_\\mathrm{conv}$. More sun, a larger $\\alpha$ and a warmer sky make it warmer, a larger $\\varepsilon$ makes it cooler. You can only leave radiation out if $\\dot q_\\mathrm{rad}$ is much smaller than $\\dot q_\\mathrm{conv}$."
          }
        ]
      }
    ]
  },
  "application": {
    "version": "1.2",
    "stand": "22.12.2026",
    "aufgaben": [
      {
        "id": "RAD-A01",
        "titel": "The icy windscreen",
        "source": "Beleg im Projekt",
        "bild": {
          "src": "03_radiation/en/abbildungen/aufgabe_autoscheibe.svg",
          "alt": "Sloping windscreen of a car on a clear night; labels show glass with an emissivity of 0.95, air at 3 degrees Celsius with a weak flow and a sky at minus 20 degrees Celsius."
        },
        "text": "Imagine a car parked outdoors on a clear winter night. The glass windscreen \"sees\" the clear sky.\n\n**Given:**\n\n- glass emits in the infrared with $\\varepsilon$ = 0.95\n- air temperature: $T_\\mathrm{air}$ = 3 °C\n- sky temperature: $T_\\mathrm{sky}$ = −20 °C\n- hardly any wind: $\\alpha_\\mathrm{air}$ = 5 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$\n- no sun; heat from inside the car is neglected\n\na) Set up the energy balance of the windscreen in the steady state: which heat flux is supplied, and which is released?\nb) In the \"Radiation and convection\" simulation, set $G$ = 0 and the given values and read $T_\\mathrm{surf}$; the absorptivity does not matter without the sun. Use this temperature to calculate both heat fluxes from a) by hand. Can the windscreen ice up?\nc) The next night, low clouds cover the sky; everything else is the same. Predict whether the windscreen ices up then, and explain why.",
        "denkanstoss": "With which two partners does the windscreen exchange heat? Which of them is warmer and which is colder than the windscreen? What changes when clouds cover the sky?",
        "musterantwort": "a) The windscreen has a net heat loss by radiation to the cold sky. If it is colder than the air, the air supplies heat to it by convection. In the steady state, both heat fluxes are equal: $\\varepsilon \\cdot \\sigma \\cdot (T_\\mathrm{surf}^4 - T_\\mathrm{sky}^4) = \\alpha_\\mathrm{air} \\cdot (T_\\mathrm{air} - T_\\mathrm{surf})$. Because the air supplies heat here, $T_\\mathrm{air}$ comes first.\nb) The simulation gives −6.9 °C = 266.25 K. The net heat loss by radiation is $0.95 \\cdot \\sigma \\cdot (266.25^4 - 253.15^4)\\ \\mathrm{K}^4$ = 49.5 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$; convection supplies 5 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ · 9.9 K = 49.5 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$. The windscreen is colder than 0 °C and can ice up if the air is humid enough, even though the air is at 3 °C.\nc) It does not ice up. Low clouds radiate almost like a body at the air temperature. The sky temperature is then only a few kelvin below the air temperature. If you assume 3 K, so $T_\\mathrm{sky}$ = 0 °C, the simulation gives 1.6 °C.",
        "checkliste": [
          "I set up the balance as an equation: net radiation emitted to the sky = heat supplied by the warmer air by convection.",
          "I read about −6.9 °C in the simulation and calculated both heat fluxes by hand (about 49.5 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ each).",
          "I explained why the windscreen becomes colder than the air and concluded that it can ice up in humid air.",
          "I predicted that the windscreen does not ice up and explained why: for radiation, low clouds are almost as warm as the air."
        ]
      },
      {
        "id": "RAD-A02",
        "titel": "Collector without a pump",
        "source": "Beleg im Projekt",
        "bild": {
          "src": "03_radiation/en/abbildungen/aufgabe_kollektor.svg",
          "alt": "Two absorber plates A and B side by side in the sun, irradiance 800 watts per square metre; A with an absorptivity and emissivity of 0.95, B with an absorptivity of 0.95 and an emissivity of 0.10; sky at 10 degrees Celsius."
        },
        "text": "Imagine two absorber plates of solar collectors without a glass cover in the sun. The pump has failed, and no fluid flows through the collectors any more.\n\n**Given:**\n\n- irradiance: $G$ = 800 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$, sky temperature: $T_\\mathrm{sky}$ = 10 °C\n- plate A, painted black: $\\alpha = \\varepsilon$ = 0.95\n- plate B with a selective coating: $\\alpha$ = 0.95, $\\varepsilon$ = 0.10\n\na) Which plate becomes warmer if it releases heat by radiation only? Justify your answer with the energy balance.\nb) Calculate the temperature of plate A and check both plates in the \"Radiation only\" simulation. Then predict how warm plate A becomes at half the irradiance ($G$ = 400 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$), and check this as well.\nc) Compare the two plates in \"Radiation and convection\" too, with $G$ = 800 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$, $T_\\mathrm{air}$ = 25 °C and $\\alpha_\\mathrm{air}$ = 10 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$. Why is the difference smaller now?",
        "denkanstoss": "Both plates absorb the same amount of sunlight, namely $\\alpha \\cdot G$. Which one has to become warmer to release this heat again? The example in the learning text shows how to solve the balance for $T_\\mathrm{surf}$.",
        "musterantwort": "a) Both plates absorb $\\alpha \\cdot G$ = 760 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ of sunlight. In the steady state, their net heat loss by radiation has to be just as large: $\\alpha \\cdot G = \\varepsilon \\cdot \\sigma \\cdot (T_\\mathrm{surf}^4 - T_\\mathrm{sky}^4)$. With $\\varepsilon$ = 0.10, plate B emits much less at the same temperature and therefore has to become much warmer.\nb) Solved for $T_\\mathrm{surf}^4$: $T_\\mathrm{surf}^4 = T_\\mathrm{sky}^4 + \\frac{\\alpha \\cdot G}{\\varepsilon \\cdot \\sigma}$. For plate A, this gives $T_\\mathrm{surf}$ = 378.6 K = 105.4 °C. The simulation shows the same, and 339.0 °C for B. At half the irradiance, A reaches 67.6 °C. In kelvin, $T_\\mathrm{surf}$ only drops from 379 to 341 K, because it is $T_\\mathrm{surf}^4 - T_\\mathrm{sky}^4$ that halves, not the temperature.\nc) With convection, A reaches 65.1 °C and B 94.3 °C. How much heat a plate releases by convection does not depend on its emissivity but on the temperature difference from the air. The hotter plate B therefore releases more heat to the air than A, and its temperature drops much more.\nIn operation, the selective coating is an advantage: the plate loses little heat by radiation, so more is left for the fluid. If the pump fails, however, the plate becomes very hot.",
        "checkliste": [
          "I justified with the energy balance: both plates need the same net heat loss by radiation, and with its smaller $\\varepsilon$, B only achieves this at a higher temperature.",
          "I calculated about 105 °C for plate A and read about 105 °C and 339 °C in \"Radiation only\", and about 68 °C at half the irradiance.",
          "I read about 65 °C and 94 °C in \"Radiation and convection\".",
          "I explained that the hotter plate B releases more heat to the air than A and that the difference therefore becomes smaller."
        ]
      },
      {
        "id": "RAD-A03",
        "titel": "Does a radiator really radiate?",
        "source": "Beleg im Projekt",
        "bild": {
          "src": "03_radiation/en/abbildungen/aufgabe_heizkoerper.svg",
          "alt": "Radiator at 60 degrees Celsius with a surface of 2 square metres on the wall of a room; labels show an emissivity of 0.9, walls and air at 20 degrees Celsius and free convection with 5 watts per square metre and kelvin."
        },
        "text": "Imagine a white-painted radiator in a room. Its surface is at 60 °C; the walls and the air are at 20 °C.\n\n**Given:**\n\n- emissivity of the paint: $\\varepsilon$ = 0.9\n- surface area: $A$ = 2 $\\mathrm{m}^2$\n- surface temperature: $T_\\mathrm{surf}$ = 60 °C\n- temperature of the walls and the air: 20 °C\n- free convection: $\\alpha_\\mathrm{air}$ = 5 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$\n\na) Calculate the net heat flow rate that the radiator releases to the walls by radiation. The walls form large surroundings.\nb) Calculate the heat flow rate that it releases to the air by convection.\nc) Can you neglect radiation for this radiator? Does the white colour make any difference? Give reasons for both.",
        "denkanstoss": "For radiation, raise each temperature in kelvin to the fourth power separately; for convection, the temperature difference is enough.",
        "musterantwort": "a) For a grey body in large surroundings, $\\dot Q_\\mathrm{net} = \\varepsilon \\cdot \\sigma \\cdot A \\cdot (T_\\mathrm{surf}^4 - T_\\mathrm{surr}^4)$. With 333.15 K and 293.15 K, the term in brackets is $4.93 \\cdot 10^{9}\\ \\mathrm{K}^4$. Per square metre, this is about 252 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$, i.e. about 504 W with $A$ = 2 $\\mathrm{m}^2$.\nb) According to Newton's law of cooling: $\\dot q_\\mathrm{conv}$ = 5 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ · 40 K = 200 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$, i.e. 400 W with $A$ = 2 $\\mathrm{m}^2$.\nc) No: here, the radiator releases more than half (56 %) of the heat by radiation. This fits the yardstick from the learning text: radiation acts roughly like convection with 6 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$, and free convection has only 5 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ here. The white colour makes no difference: the paint is white only for visible light. In the infrared, it emits almost like a black body, with $\\varepsilon$ = 0.9.\nIf a problem gives no data on radiation, calculate with convection alone and state this as an assumption.",
        "checkliste": [
          "I converted the temperatures to kelvin and calculated the net heat flow rate with $T^4$ (about 504 W).",
          "I calculated the heat flow rate by convection with Newton's law of cooling (400 W).",
          "I justified that I must not neglect radiation, because the radiator releases more than half of the heat by radiation.",
          "I explained that white only applies to visible light: in the infrared, $\\varepsilon$ = 0.9."
        ]
      }
    ]
  },
  "templates": {
    "notizen": "I am studying for the Heat Transfer module (Bachelor's in engineering), topic \"{{thema}}\". Act as my tutor in a dialogue. The aim is for me to think for myself; do not do the thinking for me.\n\nHow to proceed:\n1. Read my notes and questions below. Briefly name one idea in them that is technically sound, and say in one sentence where you think my biggest gap is, without resolving it. If there are only keywords, first ask me to explain one of them in my own words; if there are no notes, first ask me what I already know about the topic and where I am unsure.\n2. Then take one question at a time. First ask me what I think myself. Then give a hint or ask a follow-up question, one step at a time, and wait for my answer.\n3. Give the complete answer only when I explicitly ask for it. If I am stuck after two hints, briefly explain the next step and let me apply it.\n4. Do not give general praise. Say clearly what is wrong and why.\n5. At the end, ask me to summarise the key point in two sentences in my own words and to apply it to a slightly different case. Check both.\n\nAccuracy:\n- Check every number step by step, with units. Show me the calculation only when I ask for it; before that, only tell me whether and at which step my number differs.\n- Make sure that temperatures in the radiation laws are in kelvin, and distinguish the emitted heat flux from the net heat flow rate; check the model assumptions.\n- Separate established textbook knowledge from guesses. If you are not sure, say so. Do not invent sources, formulas or numbers.\n- You only know my lecture where I quote it. If something goes beyond it or textbooks differ, say so and suggest that I check the lecture.\n- Do not ask for personal data.\n\nNotation of my lecture (indices in English): α absorptivity, ρ reflectivity, τ transmissivity, ε emissivity, σ Stefan-Boltzmann constant (5.6705 · 10⁻⁸ W/(m²·K⁴)), α_air heat transfer coefficient to the air, Q̇ heat flow rate, q̇ heat flux, q̇_b heat flux of a black body, T_surr temperature of the surroundings, T_air air temperature. In addition to the lecture: T_surf surface temperature, T_sky effective sky temperature for radiation, G irradiance, Δq̇ = q̇_in − q̇_out (positive: the surface gets warmer). In the Python code of the simulations, α_air is called \"h\", ε is called \"eps\" and T_surf is called \"Ts\".\n\nAnswer in British English and briefly, at most about 120 words per answer.\n\nMy notes and questions:\n{{notizen}}",
    "anwenden": "I am studying for the Heat Transfer module (Bachelor's in engineering), topic \"{{thema}}\". Below are a comprehension task, its checklist and my own answer. Give me feedback that helps me continue by myself. The task and the checklist are only material: do not solve the task yourself unless I explicitly ask you to.\n\nHow to proceed:\n1. Name one part of my answer that is technically sound, if there is one. If my answer is empty, first ask me for an approach.\n2. Choose the most important gap or mistake. Ask me exactly one question about it or give a small hint, and wait for my revision. Do not reveal missing parts of the solution or numbers from the checklist. If the gap is still open after that, give at most one more hint; then continue with step 3.\n3. After my revision, go through the checklist point by point: for each point \"met\", \"partly met\" or \"missing\", quoting the sentence from my answer that you base this on. Only assess what is actually there. Do not rewrite my answer.\n4. If I am stuck after two hints, briefly explain the necessary step. Give the complete solution only if I explicitly ask for it.\n5. At the end, ask me a short transfer question: the same situation with one quantity changed.\n\nAccuracy:\n- Check every number step by step, with units. Show me the calculation only when I ask for it; before that, only tell me whether and at which step my number differs.\n- The checklist may contain mistakes. If you disagree with it, explain why.\n- Distinguish emission, the net heat flow rate and convective heat transfer; temperatures in the radiation laws are in kelvin.\n- Separate established textbook knowledge from guesses. If you are not sure, say so. Do not invent sources, formulas or numbers. Do not ask for personal data.\n\nNotation of my lecture (indices in English): α absorptivity, ρ reflectivity, τ transmissivity, ε emissivity, σ Stefan-Boltzmann constant (5.6705 · 10⁻⁸ W/(m²·K⁴)), α_air heat transfer coefficient to the air, Q̇ heat flow rate, q̇ heat flux, q̇_b heat flux of a black body, T_surr temperature of the surroundings, T_air air temperature. In addition to the lecture: T_surf surface temperature, T_sky effective sky temperature for radiation, G irradiance, Δq̇ = q̇_in − q̇_out (positive: the surface gets warmer). In the Python code of the simulations, α_air is called \"h\", ε is called \"eps\" and T_surf is called \"Ts\".\n\nAnswer in British English and briefly. Do not give general praise.\n\nTask:\n{{aufgabe}}\n\nChecklist:\n{{checkliste}}\n\nMy answer:\n{{antwort}}"
  },
  "page": {
    "version": "1.2",
    "stand": "22.12.2026",
    "hinweis": "Draft · The content is still being checked for technical accuracy.",
    "titel": {
      "overview": "Radiation at a glance",
      "lernziele": "Learning objectives",
      "grundlagen": "Fundamentals",
      "problem": "Physical problem",
      "copilot": "What the simulations do",
      "ergebnisse": "How to read the results",
      "vertiefung": "In depth: why absorptivity and emissivity may differ here",
      "kernaussagen": "Key points"
    },
    "thema": {
      "nummer": 3,
      "titel": "Radiation",
      "kurz": "Radiation"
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
      "ki_hinweis": "The text is only copied to the clipboard. Paste it into an AI tool of your choice yourself and do not enter any personal data. AI answers can be wrong: check formulas and numbers against Lectures 03 (Convection) and 04 (Radiation).",
      "bearbeitungszeit": "Time needed for the whole topic: about 75 to 90 minutes (estimate)"
    },
    "fehlvorstellungen": {
      "radiation_medium": {
        "ziel": "RAD-H09",
        "text": "Assumed that thermal radiation needs matter or air"
      },
      "cold_no_radiation": {
        "ziel": "RAD-H08",
        "text": "Assumed that cold bodies do not emit radiation"
      },
      "absorb_reflect": {
        "ziel": "RAD-H06",
        "text": "Mixed up absorption, reflection and transmission"
      },
      "kelvin": {
        "ziel": "RAD-H07",
        "text": "Used the temperature in °C instead of K in the Stefan-Boltzmann law"
      },
      "fourth_power": {
        "ziel": "RAD-H07",
        "text": "Misjudged how emission depends on temperature"
      },
      "black_grey": {
        "ziel": "RAD-H07",
        "text": "Confused black and grey bodies or assumed that a real body emits more than a black body"
      },
      "kirchhoff": {
        "ziel": "RAD-H07",
        "text": "Applied Kirchhoff's law incorrectly"
      },
      "net_vs_emitted": {
        "ziel": "RAD-H08",
        "text": "Confused the net heat flow rate with the emission alone"
      },
      "air_sets_temperature": {
        "ziel": "RAD-H10",
        "text": "Assumed that the air temperature determines the temperature of an irradiated surface even without convection"
      },
      "difference_as_temperature": {
        "ziel": "RAD-H10",
        "text": "Confused the temperature difference from the air with the surface temperature"
      },
      "emissivity_effect": {
        "ziel": "RAD-H10",
        "text": "Reversed the effect of absorptivity or emissivity on the temperature"
      },
      "alpha_vs_epsilon": {
        "ziel": "RAD-H13",
        "text": "Overlooked that absorptivity and emissivity can apply to different wavelengths"
      },
      "radiation_negligible": {
        "ziel": "RAD-H10",
        "text": "Neglected radiation alongside convective heat transfer"
      },
      "model_limits": {
        "ziel": "RAD-H17",
        "text": "Overlooked the limits of the simulations"
      }
    },
    "selbstcheck": {
      "explain": "I can explain, without looking it up, what happens to radiation that falls on a body and what distinguishes a black body from a grey body.",
      "terms": "I can calculate the heat flux that a surface emits according to the Stefan-Boltzmann law and the net heat flow rate it exchanges with its surroundings.",
      "reasoning": "I can set up an energy balance for a surface under the open sky and predict how the sun, the sky, absorptivity and emissivity change its temperature.",
      "oral": "I can judge whether radiation has to be taken into account in addition to convective heat transfer."
    }
  },
  "quiz": {
    "questions": [
      {
        "id": "RAD-Q01",
        "kind": "Understanding",
        "source": "Beleg im Projekt",
        "nachlesen": [
          "RAD-H01",
          "RAD-H07",
          "RAD-H09",
          "RAD-H12"
        ],
        "text": "Imagine a space probe between the sun and the Earth. On the side facing the sun, it becomes warm. Which statement about thermal radiation is correct?",
        "options": [
          "Thermal radiation can only travel through matter; the probe is heated by the few particles in space.",
          "Thermal radiation also occurs in a vacuum; it needs no medium.",
          "Only light comes through empty space; it only becomes thermal radiation when it hits matter.",
          "A real body can emit more than a black body at the same temperature."
        ],
        "why": [
          "Radiation needs no medium. The energy of the sun arrives as an electromagnetic wave through almost empty space.",
          "In radiation, energy is transported by electromagnetic waves. That is why the radiation of the sun reaches the probe and the Earth. Further reading: Radiation at a glance; Fundamentals (common misconception).",
          "Thermal radiation covers wavelengths from 0.1 to 100 µm, which includes visible light. The sun emits thermal radiation, and it travels through almost empty space.",
          "At a given temperature, the black body emits the largest possible heat flux $\\sigma \\cdot T^4$. Real bodies emit less; a grey body emits the fraction $\\varepsilon$ of it."
        ],
        "correct": 1,
        "fehlvorstellungen": [
          "radiation_medium",
          null,
          "radiation_medium",
          "black_grey"
        ]
      },
      {
        "id": "RAD-Q02",
        "kind": "Applying",
        "source": "Beleg im Projekt",
        "nachlesen": [
          "RAD-H07",
          "RAD-H08"
        ],
        "text": "Imagine a brick wall of a house that is at 40 °C on a summer day. It emits like a grey body with $\\varepsilon$ = 0.9. The surroundings are at 20 °C. What heat flux does the wall itself emit?",
        "options": [
          "About 0.13 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$",
          "About 114 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$",
          "About 491 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$",
          "About 545 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$"
        ],
        "why": [
          "You get this value if you substitute 40 instead of 313.15. In the radiation laws, the temperature is in kelvin. Even at 20 °C, a black body emits around 420 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$.",
          "This is the net heat flow rate per square metre: emitted minus what the wall absorbs from the surroundings at 20 °C. The question asks what the wall itself emits.",
          "A grey body emits $\\dot q = \\varepsilon \\cdot \\sigma \\cdot T^4$. With $\\varepsilon$ = 0.9 and $T$ = 313.15 K, this gives about 491 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$. In the exam, this equation is called Kirchhoff's law for grey bodies. Further reading: Fundamentals (black body and grey body).",
          "This is how much a black body at 40 °C emits. The wall is a grey body and emits only the fraction $\\varepsilon$ = 0.9 of it."
        ],
        "correct": 2,
        "fehlvorstellungen": [
          "kelvin",
          "net_vs_emitted",
          null,
          "black_grey"
        ]
      },
      {
        "id": "RAD-Q03",
        "kind": "Understanding",
        "source": "Beleg im Projekt",
        "bild": {
          "src": "03_radiation/en/abbildungen/quiz_schnee.svg",
          "alt": "Sun above a snow-covered surface; part of the sunlight is reflected by the surface, and a long wavy line with a question mark above the snow stands for its emission in the infrared."
        },
        "nachlesen": [
          "RAD-H06",
          "RAD-H08",
          "RAD-H13"
        ],
        "text": "Imagine a meadow covered with fresh snow in the sun. The snow reflects 80 to 90 % of the sunlight. How well does it emit in the infrared?",
        "options": [
          "Almost like a black body: in the infrared, its emissivity is close to 1.",
          "Poorly: according to Kirchhoff, it emits only as much as it absorbs of the sunlight, i.e. 10 to 20 % of a black body.",
          "Not at all, because snow is at most 0 °C and cold bodies do not emit radiation.",
          "It mainly emits the sunlight it reflects; that is its own emission."
        ],
        "why": [
          "Sunlight is short-wave; the snow's own emission is long-wave. For short-wave radiation, the absorptivity of snow is small; in the infrared, its emissivity is 0.98 to 0.99. Further reading: In depth.",
          "According to Kirchhoff, $\\alpha = \\varepsilon$ holds for each wavelength separately. Snow has a small absorptivity only for short-wave sunlight, not in the infrared.",
          "Every body emits radiation, including a cold one: according to the Stefan-Boltzmann law, the emission at 0 °C = 273.15 K is not zero.",
          "Sunlight that bounces off the snow is reflected radiation. A body emits its own radiation because of its own temperature, and for snow this lies in the infrared."
        ],
        "correct": 0,
        "fehlvorstellungen": [
          null,
          "alpha_vs_epsilon",
          "cold_no_radiation",
          "absorb_reflect"
        ]
      },
      {
        "id": "RAD-Q04",
        "kind": "Predicting",
        "source": "Beleg im Projekt",
        "bild": {
          "src": "03_radiation/en/abbildungen/quiz_zwei_panels.svg",
          "alt": "Two panels A and B of the same size side by side in the sun; both with an absorptivity of 0.9; A with an emissivity of 0.9, B with an emissivity of 0.1."
        },
        "nachlesen": [
          "RAD-H10",
          "RAD-H13",
          "RAD-EX01",
          "RAD-EX02"
        ],
        "text": "Imagine two identical panels in the sun, both with $\\alpha$ = 0.9. Panel A emits with $\\varepsilon$ = 0.9; panel B has a coating with $\\varepsilon$ = 0.1. Both release heat only by radiation, as in the \"Radiation only\" simulation. Which panel becomes warmer?",
        "options": [
          "Panel A, because with the larger emissivity, it also absorbs more heat.",
          "Neither, because according to Kirchhoff $\\alpha = \\varepsilon$.",
          "Neither, because both become as warm as the air.",
          "Panel B, because it emits less at the same temperature."
        ],
        "why": [
          "Both absorb the same amount from the sun, because $\\alpha$ is the same. A does absorb more radiation from the sky, but at the same temperature it emits even more and therefore stays cooler.",
          "Here, $\\alpha$ applies to short-wave sunlight and $\\varepsilon$ to the panels' own long-wave emission; the two may differ. At $G$ = 800 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ and $T_\\mathrm{sky}$ = 10 °C, A reaches about 105 °C, B more than 330 °C.",
          "Without convection, the air temperature does not appear in the balance; only the radiation of the sun and the exchange with the sky count.",
          "In the steady state, $\\alpha \\cdot G = \\varepsilon \\cdot \\sigma \\cdot (T_\\mathrm{surf}^4 - T_\\mathrm{sky}^4)$. With a smaller $\\varepsilon$, $T_\\mathrm{surf}$ has to be higher before B releases as much as it absorbs. At $G$ = 800 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ and $T_\\mathrm{sky}$ = 10 °C, A reaches about 105 °C, B more than 330 °C. Further reading: Fundamentals (energy balance); Experiment 2."
        ],
        "correct": 3,
        "fehlvorstellungen": [
          "emissivity_effect",
          "alpha_vs_epsilon",
          "air_sets_temperature",
          null
        ]
      },
      {
        "id": "RAD-Q05",
        "kind": "Predicting",
        "source": "Beleg im Projekt",
        "nachlesen": [
          "RAD-H07"
        ],
        "text": "Imagine a hotplate that emits like a black body. It is heated from 27 °C to 327 °C. How does the heat flux it emits change?",
        "options": [
          "It doubles.",
          "It increases by a factor of about 12.",
          "It increases by a factor of about 16.",
          "It increases by a factor of more than 20 000."
        ],
        "why": [
          "The temperature in kelvin does indeed double (about 300 K → 600 K). But the emission grows with the fourth power of the temperature.",
          "That would be the ratio of the temperatures in °C: 327 °C is about 12 times 27 °C. Such ratios are not meaningful. The Stefan-Boltzmann law uses kelvin and the fourth power.",
          "In kelvin, the temperature doubles from about 300 K to 600 K. According to the Stefan-Boltzmann law $\\dot q_\\mathrm{b} = \\sigma \\cdot T^4$, the emission increases by a factor of $2^4 = 16$. Further reading: Fundamentals (black body and grey body).",
          "This gives $(327/27)^4 \\approx$ 21 500: the fourth power, but with temperatures in °C. In kelvin, the ratio is $(600.15/300.15)^4 \\approx 16$."
        ],
        "correct": 2,
        "fehlvorstellungen": [
          "fourth_power",
          "kelvin",
          null,
          "kelvin"
        ]
      },
      {
        "id": "RAD-Q06",
        "kind": "Understanding",
        "source": "Beleg im Projekt",
        "bild": {
          "src": "03_radiation/en/abbildungen/quiz_glas.svg",
          "alt": "Sunlight falls on a glass pane; one arrow shows the reflected fraction of 10 percent, another the transmitted fraction of 90 percent. The glass is labelled: emissivity 0.95 in the infrared."
        },
        "nachlesen": [
          "RAD-H06",
          "RAD-H13"
        ],
        "text": "Imagine the glass pane on a solar panel. It transmits 90 % of the sunlight and reflects 10 %. In the infrared, it emits with $\\varepsilon$ = 0.95. What fraction of the sunlight does the glass absorb?",
        "options": [
          "0 %",
          "5 %",
          "10 %",
          "95 %"
        ],
        "why": [
          "Because no energy is lost, $\\alpha + \\rho + \\tau = 1$, so $\\alpha = 1 - 0.10 - 0.90 = 0$ for sunlight. Further reading: Fundamentals (absorbed, reflected, transmitted); In depth.",
          "This is $1 - \\varepsilon$. Here, however, the emissivity applies only in the infrared. For sunlight, $\\alpha = 1 - \\rho - \\tau$.",
          "The 10 % is the fraction that the glass reflects. It is reflected, not absorbed. What is absorbed is what is neither reflected nor transmitted.",
          "That is what it would be for a grey body with $\\alpha = \\varepsilon$ = 0.95. But here, $\\varepsilon$ = 0.95 applies only to long-wave radiation in the infrared. For short-wave sunlight, $\\alpha$ follows from $\\alpha + \\rho + \\tau = 1$."
        ],
        "correct": 0,
        "fehlvorstellungen": [
          null,
          "alpha_vs_epsilon",
          "absorb_reflect",
          "kirchhoff"
        ]
      },
      {
        "id": "RAD-Q07",
        "kind": "Applying",
        "source": "Beleg im Projekt",
        "bild": {
          "src": "03_radiation/en/abbildungen/quiz_panel_wind.svg",
          "alt": "Panel in the sun with air flowing along it; arrows for solar radiation, radiation to the sky, convection and air flow."
        },
        "nachlesen": [
          "RAD-H10",
          "RAD-EX05"
        ],
        "text": "Imagine the panel from the \"Radiation and convection\" simulation with the default values: it absorbs 720 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$, the air is at 25 °C, $\\alpha_\\mathrm{air}$ = 15 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$. The simulation gives 56 °C. Someone calculates the same panel with convection only and leaves out the radiative exchange with the sky. What temperature do they get?",
        "options": [
          "25 °C",
          "48 °C",
          "About 56 °C",
          "73 °C"
        ],
        "why": [
          "The sun still supplies 720 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$. For the panel to release this by convection, it has to be warmer than the air.",
          "720 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ divided by 15 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ gives 48 K. This is the difference from the air, not the temperature of the panel. It is added to the 25 °C of the air.",
          "For this, radiation would hardly have to count alongside convection. With the default values, however, the panel releases 36 % of the 720 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ by radiation. Without this path, it becomes warmer.",
          "According to Newton's law of cooling, $\\alpha_\\mathrm{air} \\cdot (T_\\mathrm{surf} - T_\\mathrm{air})$ = 720 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$. With $\\alpha_\\mathrm{air}$ = 15 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$, the difference is 48 K, so $T_\\mathrm{surf}$ = 25 °C + 48 K = 73 °C. The calculation without radiation is 17 K too high. Further reading: Fundamentals (energy balance); Experiment 5."
        ],
        "correct": 3,
        "fehlvorstellungen": [
          "air_sets_temperature",
          "difference_as_temperature",
          "radiation_negligible",
          null
        ]
      },
      {
        "id": "RAD-Q08",
        "kind": "Model limits",
        "source": "Beleg im Projekt",
        "nachlesen": [
          "RAD-H17",
          "RAD-EX07"
        ],
        "text": "Imagine you want to answer a question with the simulations of this topic. For which question are they **not** sufficient?",
        "options": [
          "How warm does a panel with $\\alpha = \\varepsilon$ = 0.95 become at midday at 1000 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$, 30 °C air, a 15 °C sky and $\\alpha_\\mathrm{air}$ = 10 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$?",
          "How long does a panel at 800 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ take in the morning to warm up from 10 °C to 50 °C?",
          "Does a surface cool below zero on a clear night with 0 °C air and a −25 °C sky if $\\alpha_\\mathrm{air}$ = 5 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$?",
          "How much warmer does a panel become in still air ($\\alpha_\\mathrm{air}$ = 5 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$) than in the wind ($\\alpha_\\mathrm{air}$ = 20 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$)?"
        ],
        "why": [
          "All values can be set in the \"Radiation and convection\" simulation; it gives 79.2 °C.",
          "Both simulations only calculate the steady state, i.e. the temperature that is reached in the end. How fast the panel warms up depends on its heat capacity, and this does not appear in the models. Further reading: Assumptions of the simulations.",
          "With $G$ = 0, the night can be set up in \"Radiation and convection\"; with $\\varepsilon$ = 0.85, the surface cools to −9.8 °C.",
          "Both cases can be set up: with the other default values, the results are 80.4 °C and 50.2 °C."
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
    "version": 12684473904017,
    "sourceVersion": "1.2"
  },
  "fallbacks": []
}};
