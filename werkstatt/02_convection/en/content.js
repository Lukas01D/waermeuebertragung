window.WUE_LOCALES ||= {};
window.WUE_LOCALES["T02"] = {en:{
  "lesson": {
    "id": "T02",
    "chapter": "02_convection",
    "track": "core",
    "title": "Convection",
    "shortTitle": "Convection",
    "number": 2,
    "markdown": "Imagine standing in front of a fan on a warm summer day. The air does not become any colder, and yet it cools you as long as it is colder than your skin: the moving air carries heat away from your skin.\nThis is **convection**: in a flowing liquid or gas (fluid for short), energy is transported in two ways at once, by heat conduction in the fluid (as in Topic 1) and by the flow, which carries the fluid and its energy along.\nThis topic deals with **convective heat transfer**: heat transfer between the surface of a solid body and a fluid flowing past it. It is described by the heat transfer coefficient $\\alpha$.\n\nFour terms come up repeatedly in this topic:\n\n- **Heat transfer coefficient** $\\alpha$: heat flow rate per square metre of surface and per kelvin of temperature difference between the surface and the fluid (in $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$).\n- **Forced convection:** the flow is imposed from outside, for example by a fan or a pump.\n- **Free convection:** the flow is driven by buoyancy: warmer fluid has a lower density and rises, cooler fluid sinks, for example above a radiator or at a cold window pane.\n- **Fin (cooling fin):** a thin plate or pin that projects from a surface and increases the area available for heat transfer, for example on the heat sink of a processor.\n\nIn the \"Simulations\" tab, you can try out convection yourself in two simulations: a **plane surface without a fin** and a **fin on a warm wall**."
  },
  "simulations": [
    {
      "model": "convection_no_fin",
      "name": "Heat transfer without a fin",
      "shortName": "Without a fin",
      "original": "Non-fin(3).txt",
      "subtitle": "Plane surface in flowing air",
      "source": "Beleg im Projekt",
      "python": "02_convection/non_fin.py",
      "notebook": "02_convection/non_fin.ipynb",
      "readingHint": "The line shows the heat flow rate against the surface temperature; your case is the dot.",
      "intro": "A plane surface with area $A$ and temperature $T_\\mathrm{W}$ releases heat to air flowing along it. Far away from the surface, the air is at temperature $T_\\infty$. The simulation calculates the heat flow rate with Newton's law of cooling:\n\n$$\\dot Q = \\alpha \\cdot A \\cdot (T_\\mathrm{W} - T_\\infty)$$\n\nYou set the heat transfer coefficient $\\alpha$; the flow itself is not calculated.\n\nYou see the straight line of $\\dot Q$ against $T_\\mathrm{W}$ for your settings, with your case marked as a point. The numbers are shown in the \"Calculated values\" field. The sketch shows the surface (a flat plate) in the flowing air, with your values after a calculation.",
      "parameters": "| Slider | Meaning | Range | Default |\n|---|---|---|---|\n| $\\alpha$ | heat transfer coefficient | 1 to 50 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ | 25 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ |\n| $A$ | area of the surface | 0.01 to 5 m² | 0.20 m² |\n| $T_\\infty$ | air temperature far away from the surface | 0 to 40 °C | 20 °C |\n| $T_\\mathrm{W}$ | surface temperature | 20 to 200 °C | 80 °C |\n\n- **Axis:** the simulation chooses the axis for $\\dot Q$ to suit your case, in fixed steps (1000, 2000, 5000, 10 000, 20 000 or 50 000 W), so that your point is always fully visible. With the sliders, the heat flow rate cannot exceed 50 000 W.\n- **Zero line:** the bold horizontal line is $\\dot Q$ = 0. If your point lies below it, the surface is colder than the air and absorbs heat.\n- **Dashed line:** it marks the air temperature $T_\\infty$. This is where the straight line crosses zero.\n- **Range of $\\alpha$:** 1 to 50 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ corresponds to free and weak forced convection in gases; the processor example in the learning text ($\\alpha$ = 150) lies above it.",
      "units": "| Symbol | Quantity | Unit | Name in the code |\n|---|---|---|---|\n| $\\alpha$ | heat transfer coefficient | $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ | `h` |\n| $A$ | area | m² | `A` |\n| $T_\\mathrm{W}$ | surface (wall) temperature | °C | `Ts_case`, `Ts_values`, `Ts` |\n| $T_\\infty$ | air temperature | °C | `Tinf` |\n| $T_\\mathrm{W} - T_\\infty$ | temperature difference | K | `dT` |\n| $\\dot Q$ | heat flow rate | W | `Q_case`, `Q_values` |\n| $\\dot q$ | heat flux | $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ | (not in the code) |\n\nTemperature differences are given in K, as in the lecture.",
      "mathParts": [
        {
          "id": "CONV-M01",
          "markdown": "### What the heat transfer coefficient means\n\nHow $\\alpha$ is related to the temperature gradient of the fluid at the surface is explained in the learning text (Fundamentals). To calculate $\\alpha$ this way, you would need to know the temperature field in the flow. Roughly, $\\alpha \\approx \\frac{\\lambda}{\\delta_T}$, where $\\delta_T$ is the thickness of the thermal boundary layer. For air ($\\lambda \\approx 0.026\\ \\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ at room temperature), the default value $\\alpha = 25\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ therefore corresponds to a boundary layer of the order of 1 mm ($\\frac{\\lambda}{\\alpha}$ = 1.04 mm). In the lecture, you determine $\\alpha$ via the Nusselt number; in the simulation, you set $\\alpha$ directly."
        },
        {
          "id": "CONV-M02",
          "markdown": "### The calculation in the code\n\nThe code does not solve an equation; it substitutes values into Newton's law of cooling:\n\n$$\\dot Q = \\alpha \\cdot A \\cdot (T_\\mathrm{W} - T_\\infty)$$\n\n- **Your case:** once with your values. This is the point in the plot and the number in the \"Calculated values\" field.\n- **Straight line:** for 300 values of $T_\\mathrm{W}$ between 0 and 200 °C. It is zero at $T_\\mathrm{W} = T_\\infty$, and its slope is $\\alpha \\cdot A$.\n\n**Check with the default values:**\n\n$$\\dot Q = 25\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2 \\cdot \\mathrm{K}} \\cdot 0.20\\ \\mathrm{m}^2 \\cdot (80 - 20)\\ \\mathrm{K} = 300\\ \\mathrm{W}$$\n\nThe slope of the straight line is $\\alpha \\cdot A = 5\\ \\frac{\\mathrm{W}}{\\mathrm{K}}$: each kelvin by which the surface is warmer adds 5 W. At $T_\\mathrm{W}$ = 200 °C, it would be 900 W."
        }
      ],
      "math": "### What the heat transfer coefficient means\n\nHow $\\alpha$ is related to the temperature gradient of the fluid at the surface is explained in the learning text (Fundamentals). To calculate $\\alpha$ this way, you would need to know the temperature field in the flow. Roughly, $\\alpha \\approx \\frac{\\lambda}{\\delta_T}$, where $\\delta_T$ is the thickness of the thermal boundary layer. For air ($\\lambda \\approx 0.026\\ \\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ at room temperature), the default value $\\alpha = 25\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ therefore corresponds to a boundary layer of the order of 1 mm ($\\frac{\\lambda}{\\alpha}$ = 1.04 mm). In the lecture, you determine $\\alpha$ via the Nusselt number; in the simulation, you set $\\alpha$ directly.\n\n### The calculation in the code\n\nThe code does not solve an equation; it substitutes values into Newton's law of cooling:\n\n$$\\dot Q = \\alpha \\cdot A \\cdot (T_\\mathrm{W} - T_\\infty)$$\n\n- **Your case:** once with your values. This is the point in the plot and the number in the \"Calculated values\" field.\n- **Straight line:** for 300 values of $T_\\mathrm{W}$ between 0 and 200 °C. It is zero at $T_\\mathrm{W} = T_\\infty$, and its slope is $\\alpha \\cdot A$.\n\n**Check with the default values:**\n\n$$\\dot Q = 25\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2 \\cdot \\mathrm{K}} \\cdot 0.20\\ \\mathrm{m}^2 \\cdot (80 - 20)\\ \\mathrm{K} = 300\\ \\mathrm{W}$$\n\nThe slope of the straight line is $\\alpha \\cdot A = 5\\ \\frac{\\mathrm{W}}{\\mathrm{K}}$: each kelvin by which the surface is warmer adds 5 W. At $T_\\mathrm{W}$ = 200 °C, it would be 900 W.",
      "experiments": [
        {
          "id": "CONV-EX01",
          "markdown": "### Experiment 1 · Faster air flow\n\n**Imagine:** a fan blows harder over a warm plate. The air stays at 20 °C; it just flows faster.\n\n- **Simulation:** Without a fin\n- **Baseline:** default values (\"Set up the starting situation\" button)\n- **What you change:** $\\alpha$: 25 → 50 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$\n- **What do you predict?** How does the heat flow rate change?",
          "aufloesung": "| | Baseline | Changed |\n|---|---|---|\n| $\\alpha$ in $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ | 25 | 50 |\n| $\\dot Q$ in W | 300 | 600 |\n\n- **Result:** the heat flow rate doubles. The straight line becomes twice as steep.\n- **Why?** The heat flow rate is proportional to $\\alpha$: $\\dot Q = \\alpha \\cdot A \\cdot (T_\\mathrm{W} - T_\\infty)$. A faster flow makes the thermal boundary layer thinner, so $\\alpha$ becomes larger. According to Lecture 03 (convection), for laminar flow along a plate, $\\alpha$ grows roughly with the square root of the velocity ($Nu \\sim Re^{1/2}$); to double $\\alpha$, the air would have to flow about four times as fast.\n- **Common misconception:** \"Blowing harder cools because it makes the air colder.\" The air stays at 20 °C; only $\\alpha$ becomes larger.",
          "ausgangslagen": [
            {
              "model": "convection_no_fin",
              "parameters": {
                "h": 25.0,
                "A": 0.2,
                "Tinf": 20.0,
                "Ts_case": 80.0
              }
            }
          ],
          "vermutung": {
            "frage": "How does the heat flow rate change?",
            "optionen": [
              "It doubles, because it is proportional to the heat transfer coefficient.",
              "It more than doubles, because the air also becomes colder.",
              "It stays the same, because the temperatures do not change."
            ],
            "richtig": 0
          }
        },
        {
          "id": "CONV-EX02",
          "markdown": "### Experiment 2 · Both warmer\n\n**Imagine:** the surface and the air each become 20 K warmer: the surface is at 100 °C, the air at 40 °C. $\\alpha$ and $A$ stay the same.\n\n- **Simulation:** Without a fin\n- **Baseline:** default values (\"Set up the starting situation\" button)\n- **What you change:** $T_\\mathrm{W}$: 80 → 100 °C; $T_\\infty$: 20 → 40 °C\n- **What do you predict?** Is more, less or the same amount of heat transferred?",
          "aufloesung": "| | Baseline | Changed |\n|---|---|---|\n| $T_\\mathrm{W}$ in °C | 80 | 100 |\n| $T_\\infty$ in °C | 20 | 40 |\n| $T_\\mathrm{W} - T_\\infty$ in K | 60 | 60 |\n| $\\dot Q$ in W | 300 | 300 |\n\n- **Result:** the heat flow rate stays the same. The straight line moves 20 K to the right; its slope stays the same.\n- **Why?** In the simulation, $\\alpha$ stays the same. Then only the temperature difference $T_\\mathrm{W} - T_\\infty$ matters, and it remains 60 K.\n- **Common misconception:** \"A hotter surface always releases more heat.\" For a given $\\alpha$, what matters is the difference from the air temperature, not the temperatures themselves. In reality, the properties of the air, and thus $\\alpha$, change slightly with temperature. A hotter surface also releases more heat by radiation. The simulation includes neither effect.",
          "ausgangslagen": [
            {
              "model": "convection_no_fin",
              "parameters": {
                "h": 25.0,
                "A": 0.2,
                "Tinf": 20.0,
                "Ts_case": 80.0
              }
            }
          ],
          "vermutung": {
            "frage": "Is more, less or the same amount of heat transferred?",
            "optionen": [
              "More, because the surface is now 20 K hotter.",
              "Less, because the air is now 20 K warmer.",
              "The same amount, because the difference stays the same."
            ],
            "richtig": 2
          }
        },
        {
          "id": "CONV-EX03",
          "markdown": "### Experiment 3 · Same temperature\n\n**Imagine:** the surface cools down until it is at the same temperature as the air: both at 20 °C. The air keeps flowing along the surface.\n\n- **Simulation:** Without a fin\n- **Baseline:** default values (\"Set up the starting situation\" button)\n- **What you change:** $T_\\mathrm{W}$: 80 → 20 °C\n- **What do you predict?** Is heat still transferred?",
          "aufloesung": "| | Baseline | Changed |\n|---|---|---|\n| $T_\\mathrm{W}$ in °C | 80 | 20 |\n| $\\dot Q$ in W | 300 | 0 |\n\n- **Result:** no heat is transferred any more. The point lies on the zero line, exactly at the dashed line of the air temperature.\n- **Why?** Without a temperature difference, the heat flow rate is zero: $\\dot Q = \\alpha \\cdot A \\cdot 0\\ \\mathrm{K} = 0\\ \\mathrm{W}$, however large $\\alpha$ is.\n- **Common misconception:** \"Flowing air always cools.\" It only cools as long as it is colder than the surface. If it is warmer, the surface absorbs heat.",
          "ausgangslagen": [
            {
              "model": "convection_no_fin",
              "parameters": {
                "h": 25.0,
                "A": 0.2,
                "Tinf": 20.0,
                "Ts_case": 80.0
              }
            }
          ],
          "vermutung": {
            "frage": "Is heat still transferred?",
            "optionen": [
              "Yes, because the air keeps flowing along the surface.",
              "Yes, but only a little, because the surface still has heat stored in it.",
              "No, because there is no longer a temperature difference."
            ],
            "richtig": 2
          }
        }
      ],
      "notTranslated": false
    },
    {
      "model": "convection_fin",
      "name": "Heat transfer with a fin",
      "shortName": "With a fin",
      "original": "Fin(3).txt",
      "subtitle": "Straight fin on a warm wall",
      "source": "Beleg im Projekt",
      "python": "02_convection/fin.py",
      "notebook": "02_convection/fin.ipynb",
      "readingHint": "The curve shows the temperature of the fin from the base to the tip; the dashed line marks the air temperature.",
      "intro": "A straight fin with a uniform cross-section sits on a wall at temperature $T_\\mathrm{W}$. Heat is conducted in the fin from the base to the tip; over its surface and its tip, the fin releases heat by convection to the air at $T_\\infty$. The simulation calculates the temperature profile $T(x)$ with the analytical solution of the fin equation, together with the heat flow rate of the fin $\\dot Q_\\mathrm{f}$ and the fin effectiveness $\\varepsilon_\\mathrm{f}$.\n\nYou see the temperature profile from the base ($x = 0$) to the tip ($x = L$) and the dashed line at $T_\\infty$. In the \"Calculated values\" field, the simulation shows the heat flow rate with and without the fin, the effectiveness, the tip temperature and also $A_\\mathrm{c}$, $U$, $m$ and the heat flow rate through the tip. The sketch shows the fin, with your values after a calculation.",
      "parameters": "| Slider | Meaning | Range | Default |\n|---|---|---|---|\n| $\\alpha$ | heat transfer coefficient on the surface and the tip | 1 to 200 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ | 25 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ |\n| $\\lambda$ | thermal conductivity of the fin | 5 to 400 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ | 200 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ |\n| $L$ | length of the fin | 10 to 200 mm | 50 mm |\n| $b$ | width of the fin | 5 to 80 mm | 20 mm |\n| $s$ | thickness of the fin | 0.5 to 10 mm | 2 mm |\n| $T_\\mathrm{W}$ | wall temperature at the base of the fin | 30 to 200 °C | 80 °C |\n| $T_\\infty$ | air temperature | 0 to 60 °C | 20 °C |\n\n- **Material:** $\\lambda$ = 200 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ roughly corresponds to aluminium, 15 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ to stainless steel, just under 400 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ to copper.\n- **Effectiveness:** the simulation only displays it when the base is warmer than the air. Physically, it has the same value with a colder base; it is undefined only at equal temperatures.\n- **Plot:** the temperature axis covers at least 0 to 100 °C; it extends upwards when $T_\\mathrm{W}$ is above 95 °C and downwards when $T_\\infty$ is below 5 °C. The $x$ axis always runs from the base to the tip and is labelled in m (the $L$ slider is in mm).",
      "units": "| Symbol | Quantity | Unit | Name in the code |\n|---|---|---|---|\n| $\\alpha$ | heat transfer coefficient | $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ | `h` |\n| $\\lambda$ | thermal conductivity of the fin | $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ | `k` |\n| $L$ | length | m (slider in mm) | `L`, `L_mm` |\n| $b$ | width | m (slider in mm) | `w`, `w_mm` |\n| $s$ | thickness | m (slider in mm) | `t`, `t_mm` |\n| $A_\\mathrm{c} = b \\cdot s$ | cross-sectional area | m² | `Ac` |\n| $U = 2 \\cdot (b + s)$ | perimeter | m | `P` |\n| $m$ | fin parameter | 1/m | `m` |\n| $x$ | position, measured from the base | m | `x` |\n| $T_\\mathrm{W}$ | base temperature | °C | `Tb` |\n| $T_\\infty$ | air temperature | °C | `Tinf` |\n| $\\theta = T - T_\\infty$ | excess temperature | K | `theta` |\n| $\\theta_\\mathrm{W} = T_\\mathrm{W} - T_\\infty$ | excess temperature at the base | K | `theta_b` |\n| $\\dot Q_\\mathrm{f}$ | heat flow rate of the fin | W | `q_fin` |\n| $\\alpha \\cdot A_\\mathrm{c} \\cdot (T_\\mathrm{W} - T_\\infty)$ | heat flow rate without the fin | W | `q_no_fin` |\n| $\\varepsilon_\\mathrm{f}$ | effectiveness | 1 | `effectiveness` |\n\nNote: in the code, $\\lambda$ is called `k`; in the lecture, $k$ is the overall heat transfer coefficient.",
      "mathParts": [
        {
          "id": "CONV-M03",
          "markdown": "### Energy balance on a section of the fin\n\nThe fin equation supplements the lecture (based on Incropera et al., Section 3.6); the derivation follows the same approach as the balances in Lecture 05 (energy balances and overall heat transfer). Assumptions: conditions are steady (the quantities under consideration do not change with time), $\\lambda$ and $\\alpha$ are the same everywhere, there is no heat source and no thermal radiation, and the temperature depends only on $x$.\n\nConsider a short section of the fin between $x$ and $x + dx$. What enters by conduction at $x$ either leaves again at $x + dx$ or is released to the air over the surface of the section:\n\n$$\\dot Q(x) = \\dot Q(x + dx) + d\\dot Q_\\mathrm{conv}$$\n\nThe surface area of the section is $U \\cdot dx$. According to Newton's law of cooling, it releases:\n\n$$d\\dot Q_\\mathrm{conv} = \\alpha \\cdot U \\cdot dx \\cdot (T - T_\\infty)$$\n\nWith the Taylor series (truncated after the first-order term), $\\dot Q(x + dx) = \\dot Q(x) + \\frac{d\\dot Q}{dx} \\cdot dx$. Substituting and dividing by $dx$:\n\n$$\\frac{d\\dot Q}{dx} = -\\alpha \\cdot U \\cdot (T - T_\\infty)$$\n\nIn the fin, Fourier's law applies: $\\dot Q = -\\lambda \\cdot A_\\mathrm{c} \\cdot \\frac{dT}{dx}$. Because $\\lambda$ and $A_\\mathrm{c}$ are uniform, $\\frac{d\\dot Q}{dx} = -\\lambda \\cdot A_\\mathrm{c} \\cdot \\frac{d^2T}{dx^2}$. Substituting this and dividing by $-\\lambda \\cdot A_\\mathrm{c}$ gives the **fin equation**:\n\n$$\\frac{d^2T}{dx^2} = m^2 \\cdot (T - T_\\infty) \\quad \\mathrm{with} \\quad m = \\sqrt{\\frac{\\alpha \\cdot U}{\\lambda \\cdot A_\\mathrm{c}}}$$\n\nThis is a second-order ordinary differential equation. To solve it, two boundary conditions are needed."
        },
        {
          "id": "CONV-M04",
          "markdown": "### Solving the fin equation\n\nWith the excess temperature $\\theta = T - T_\\infty$, the equation becomes simpler. Because $T_\\infty$ does not depend on $x$, $\\frac{d^2\\theta}{dx^2} = \\frac{d^2T}{dx^2}$, so:\n\n$$\\frac{d^2\\theta}{dx^2} = m^2 \\cdot \\theta$$\n\nRearranged, it reads $\\frac{d^2\\theta}{dx^2} - m^2 \\cdot \\theta = 0$. This is equation 5.4 in the formula sheet, $\\frac{d^2y}{dx^2} + a \\cdot y + b = 0$. There, $a$ and $b$ are just coefficients, not the thermal diffusivity and not the fin width. Here, $y = \\theta$, coefficient $a = -m^2$ and coefficient $b = 0$. Because $a$ is negative, case 3 applies, and with $\\sqrt{|a|} = m$:\n\n$$\\theta(x) = C_1 \\cdot e^{-m \\cdot x} + C_2 \\cdot e^{m \\cdot x}$$\n\nThe same solution can also be written with other constants $C_3$ and $C_4$ using the hyperbolic functions $\\mathrm{cosh}\\ z = \\frac{e^z + e^{-z}}{2}$ and $\\mathrm{sinh}\\ z = \\frac{e^z - e^{-z}}{2}$. The code uses the form\n\n$$\\theta(x) = C_3 \\cdot \\mathrm{cosh}\\ (m \\cdot (L - x)) + C_4 \\cdot \\mathrm{sinh}\\ (m \\cdot (L - x))$$\n\nThis form makes the boundary condition at the tip particularly easy to apply, because $\\mathrm{cosh}\\ 0 = 1$ and $\\mathrm{sinh}\\ 0 = 0$ at $x = L$. If you write cosh and sinh as exponential functions, you get back the form from the formula sheet, with $C_1 = \\frac{C_3 + C_4}{2} \\cdot e^{m \\cdot L}$ and $C_2 = \\frac{C_3 - C_4}{2} \\cdot e^{-m \\cdot L}$."
        },
        {
          "id": "CONV-M05",
          "markdown": "### Boundary conditions and temperature profile\n\n**At the base** ($x = 0$), the fin is at the wall temperature:\n\n$$\\theta(0) = \\theta_\\mathrm{W} = T_\\mathrm{W} - T_\\infty$$\n\n**At the tip** ($x = L$), the tip area $A_\\mathrm{c}$ releases by convection what arrives there by conduction:\n\n$$-\\lambda \\cdot A_\\mathrm{c} \\cdot \\left(\\frac{d\\theta}{dx}\\right)_{x=L} = \\alpha \\cdot A_\\mathrm{c} \\cdot \\theta(L)$$\n\nThe derivative of the solution is (with $\\frac{d}{dz} \\mathrm{cosh}\\ z = \\mathrm{sinh}\\ z$, $\\frac{d}{dz} \\mathrm{sinh}\\ z = \\mathrm{cosh}\\ z$ and the inner derivative $-m$):\n\n$$\\frac{d\\theta}{dx} = -m \\cdot \\left(C_3 \\cdot \\mathrm{sinh}\\ (m \\cdot (L - x)) + C_4 \\cdot \\mathrm{cosh}\\ (m \\cdot (L - x))\\right)$$\n\nAt $x = L$, the solution gives $\\theta(L) = C_3$ and its derivative gives $\\left(\\frac{d\\theta}{dx}\\right)_{x=L} = -m \\cdot C_4$. Substituting gives $\\lambda \\cdot m \\cdot C_4 = \\alpha \\cdot C_3$, so $C_4 = M \\cdot C_3$ with the abbreviation\n\n$$M = \\frac{\\alpha}{m \\cdot \\lambda}$$\n\n(also `M` in the code; Incropera et al. use $M$ for a different quantity). The condition at the base, $\\theta(0) = C_3 \\cdot (\\mathrm{cosh}\\ (m \\cdot L) + M \\cdot \\mathrm{sinh}\\ (m \\cdot L)) = \\theta_\\mathrm{W}$, then gives $C_3$, and the temperature profile is:\n\n$$\\theta(x) = \\theta_\\mathrm{W} \\cdot \\frac{\\mathrm{cosh}\\ (m \\cdot (L - x)) + M \\cdot \\mathrm{sinh}\\ (m \\cdot (L - x))}{\\mathrm{cosh}\\ (m \\cdot L) + M \\cdot \\mathrm{sinh}\\ (m \\cdot L)}$$\n\nThe code evaluates this formula at 400 points between the base and the tip. $T(x) = T_\\infty + \\theta(x)$ is the curve in the plot."
        },
        {
          "id": "CONV-M06",
          "markdown": "### Heat flow rate of the fin and fin effectiveness\n\nThe heat flow rate of the fin is the heat flow rate through its base. With the derivative from above at $x = 0$, $C_4 = M \\cdot C_3$ and $C_3$ from the condition at the base:\n\n$$\\dot Q_\\mathrm{f} = -\\lambda \\cdot A_\\mathrm{c} \\cdot \\left(\\frac{d\\theta}{dx}\\right)_{x=0} = \\lambda \\cdot A_\\mathrm{c} \\cdot m \\cdot \\theta_\\mathrm{W} \\cdot \\frac{\\mathrm{sinh}\\ (m \\cdot L) + M \\cdot \\mathrm{cosh}\\ (m \\cdot L)}{\\mathrm{cosh}\\ (m \\cdot L) + M \\cdot \\mathrm{sinh}\\ (m \\cdot L)}$$\n\nWithout the fin, the same area $A_\\mathrm{c}$ of the wall would only release $\\alpha \\cdot A_\\mathrm{c} \\cdot \\theta_\\mathrm{W}$. The effectiveness compares the two:\n\n$$\\varepsilon_\\mathrm{f} = \\frac{\\dot Q_\\mathrm{f}}{\\alpha \\cdot A_\\mathrm{c} \\cdot \\theta_\\mathrm{W}}$$\n\n$\\theta_\\mathrm{W}$ cancels out in $\\varepsilon_\\mathrm{f}$. The effectiveness therefore does not depend on the temperatures, only on the dimensions and on the ratio $\\frac{\\alpha}{\\lambda}$: $m$ and $M$ contain $\\alpha$ and $\\lambda$ only in this ratio.\n\n**Limiting case of a long fin:** for large $m \\cdot L$, $\\mathrm{cosh}\\ (m \\cdot L)$ and $\\mathrm{sinh}\\ (m \\cdot L)$ become almost equal, and the fraction tends to 1. Then\n\n$$\\dot Q_\\mathrm{f} \\approx \\lambda \\cdot A_\\mathrm{c} \\cdot m \\cdot \\theta_\\mathrm{W} = \\sqrt{\\alpha \\cdot U \\cdot \\lambda \\cdot A_\\mathrm{c}} \\cdot \\theta_\\mathrm{W}$$\n\nand making the fin even longer hardly adds anything. Incropera et al. give $m \\cdot L$ = 2.65 as the limit above which $\\mathrm{tanh}\\ (m \\cdot L)$ exceeds 0.99; with heat release at the tip, the fraction here is slightly larger still."
        },
        {
          "id": "CONV-M07",
          "markdown": "### Check with the default values\n\nWith $\\alpha$ = 25 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$, $\\lambda$ = 200 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$, $L$ = 0.05 m, $b$ = 0.02 m, $s$ = 0.002 m, $T_\\mathrm{W}$ = 80 °C and $T_\\infty$ = 20 °C, i.e. $\\theta_\\mathrm{W}$ = 60 K:\n\n$$A_\\mathrm{c} = 0.02\\ \\mathrm{m} \\cdot 0.002\\ \\mathrm{m} = 4.0 \\cdot 10^{-5}\\ \\mathrm{m}^2$$\n\n$$U = 2 \\cdot (0.02 + 0.002)\\ \\mathrm{m} = 0.044\\ \\mathrm{m}$$\n\n$$m = \\sqrt{\\frac{25\\ \\mathrm{W}/(\\mathrm{m}^2 \\cdot \\mathrm{K}) \\cdot 0.044\\ \\mathrm{m}}{200\\ \\mathrm{W}/(\\mathrm{m} \\cdot \\mathrm{K}) \\cdot 4.0 \\cdot 10^{-5}\\ \\mathrm{m}^2}} = \\sqrt{137.5\\ 1/\\mathrm{m}^2} = 11.726\\ \\frac{1}{\\mathrm{m}}$$\n\nSo $m \\cdot L = 11.726\\ \\frac{1}{\\mathrm{m}} \\cdot 0.05\\ \\mathrm{m} = 0.5863$ and $M = \\frac{25\\ \\mathrm{W}/(\\mathrm{m}^2 \\cdot \\mathrm{K})}{11.726\\ 1/\\mathrm{m} \\cdot 200\\ \\mathrm{W}/(\\mathrm{m} \\cdot \\mathrm{K})} = 0.01066$, both dimensionless. With $\\mathrm{cosh}\\ 0.5863 = 1.1769$ and $\\mathrm{sinh}\\ 0.5863 = 0.6205$:\n\n$$\\theta(L) = \\frac{60\\ \\mathrm{K}}{1.1769 + 0.01066 \\cdot 0.6205} = 50.7\\ \\mathrm{K}$$\n\nThe tip is therefore at 70.7 °C.\n\n$$\\dot Q_\\mathrm{f} = 200\\ \\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}} \\cdot 4.0 \\cdot 10^{-5}\\ \\mathrm{m}^2 \\cdot 11.726\\ \\frac{1}{\\mathrm{m}} \\cdot 60\\ \\mathrm{K} \\cdot \\frac{0.6205 + 0.01066 \\cdot 1.1769}{1.1769 + 0.01066 \\cdot 0.6205} = 5.63\\ \\mathrm{W} \\cdot 0.535 = 3.01\\ \\mathrm{W}$$\n\nWithout the fin, the area $A_\\mathrm{c}$ would only release $25\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}} \\cdot 4.0 \\cdot 10^{-5}\\ \\mathrm{m}^2 \\cdot 60\\ \\mathrm{K} = 0.060\\ \\mathrm{W}$; the effectiveness is $\\varepsilon_\\mathrm{f} = \\frac{3.01\\ \\mathrm{W}}{0.060\\ \\mathrm{W}} = 50.2$. The simulation shows the same values, with more or fewer decimal places depending on the display ($m$ = 11.73 1/m, 3.01 W, 0.06 W, 50.2; tip at 70.7 °C).\n\n**Checking the balance:** calculate the heat released by the surface without the tip separately, as the integral of $\\alpha \\cdot U \\cdot \\theta$ over $x$ from 0 to $L$. With $\\alpha \\cdot U = \\lambda \\cdot A_\\mathrm{c} \\cdot m^2$, this gives\n\n$$\\lambda \\cdot A_\\mathrm{c} \\cdot m \\cdot \\theta_\\mathrm{W} \\cdot \\frac{\\mathrm{sinh}\\ (m \\cdot L) + M \\cdot (\\mathrm{cosh}\\ (m \\cdot L) - 1)}{\\mathrm{cosh}\\ (m \\cdot L) + M \\cdot \\mathrm{sinh}\\ (m \\cdot L)} = 5.63\\ \\mathrm{W} \\cdot 0.526 = 2.96\\ \\mathrm{W}$$\n\nThe tip area releases $\\alpha \\cdot A_\\mathrm{c} \\cdot \\theta(L)$ = 0.05 W. Together, this is 3.01 W, exactly the heat flow rate through the base.\n\n**Long fin:** here, the limiting value $\\lambda \\cdot A_\\mathrm{c} \\cdot m \\cdot \\theta_\\mathrm{W}$ is 5.63 W. The heat flow rate approaches it as the fin gets longer: with $L$ = 200 mm, the simulation already gives 5.53 W. From $m \\cdot L$ = 2.65 onwards, i.e. here from $L$ = 226 mm, it is less than 1 % below the limiting value."
        },
        {
          "id": "CONV-M08",
          "markdown": "### What else the code does\n\n- **Display of the effectiveness:** the code divides by the heat flow rate without the fin, but by at least $10^{-12}$ W. If the base and the air are at the same temperature, it therefore shows 0; if the base is colder, a very large negative value. In both cases, the website shows \"not shown (base not warmer than the air)\" instead of a number. If the base is colder, $\\varepsilon_\\mathrm{f}$ would physically have the same value as with a warmer base, because $\\theta_\\mathrm{W}$ cancels out. At equal temperatures, no heat is transferred and $\\varepsilon_\\mathrm{f}$ is not defined.\n- **Heat flow rate through the tip:** the code calculates it (`q_tip`). The website shows it in the \"Calculated values\" field.\n- **Fin efficiency:** the code does not calculate it. How it differs from the effectiveness is explained in the learning text under \"In depth: fin effectiveness and fin efficiency\".\n- **One-dimensional:** the code assumes that the temperature changes only along $x$, not across the width and thickness. This is a good approximation as long as the Biot number from Lecture 02 (heat conduction), based on half the thickness, is much smaller than 1, $Bi = \\frac{\\alpha \\cdot s}{2 \\cdot \\lambda}$: at the default values, $Bi = 1.25 \\cdot 10^{-4}$; in the least favourable slider setting ($\\alpha$ = 200 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$, $\\lambda$ = 5 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$, $s$ = 10 mm), $Bi$ = 0.2. The larger $Bi$, the less accurate the one-dimensional calculation."
        }
      ],
      "math": "### Energy balance on a section of the fin\n\nThe fin equation supplements the lecture (based on Incropera et al., Section 3.6); the derivation follows the same approach as the balances in Lecture 05 (energy balances and overall heat transfer). Assumptions: conditions are steady (the quantities under consideration do not change with time), $\\lambda$ and $\\alpha$ are the same everywhere, there is no heat source and no thermal radiation, and the temperature depends only on $x$.\n\nConsider a short section of the fin between $x$ and $x + dx$. What enters by conduction at $x$ either leaves again at $x + dx$ or is released to the air over the surface of the section:\n\n$$\\dot Q(x) = \\dot Q(x + dx) + d\\dot Q_\\mathrm{conv}$$\n\nThe surface area of the section is $U \\cdot dx$. According to Newton's law of cooling, it releases:\n\n$$d\\dot Q_\\mathrm{conv} = \\alpha \\cdot U \\cdot dx \\cdot (T - T_\\infty)$$\n\nWith the Taylor series (truncated after the first-order term), $\\dot Q(x + dx) = \\dot Q(x) + \\frac{d\\dot Q}{dx} \\cdot dx$. Substituting and dividing by $dx$:\n\n$$\\frac{d\\dot Q}{dx} = -\\alpha \\cdot U \\cdot (T - T_\\infty)$$\n\nIn the fin, Fourier's law applies: $\\dot Q = -\\lambda \\cdot A_\\mathrm{c} \\cdot \\frac{dT}{dx}$. Because $\\lambda$ and $A_\\mathrm{c}$ are uniform, $\\frac{d\\dot Q}{dx} = -\\lambda \\cdot A_\\mathrm{c} \\cdot \\frac{d^2T}{dx^2}$. Substituting this and dividing by $-\\lambda \\cdot A_\\mathrm{c}$ gives the **fin equation**:\n\n$$\\frac{d^2T}{dx^2} = m^2 \\cdot (T - T_\\infty) \\quad \\mathrm{with} \\quad m = \\sqrt{\\frac{\\alpha \\cdot U}{\\lambda \\cdot A_\\mathrm{c}}}$$\n\nThis is a second-order ordinary differential equation. To solve it, two boundary conditions are needed.\n\n### Solving the fin equation\n\nWith the excess temperature $\\theta = T - T_\\infty$, the equation becomes simpler. Because $T_\\infty$ does not depend on $x$, $\\frac{d^2\\theta}{dx^2} = \\frac{d^2T}{dx^2}$, so:\n\n$$\\frac{d^2\\theta}{dx^2} = m^2 \\cdot \\theta$$\n\nRearranged, it reads $\\frac{d^2\\theta}{dx^2} - m^2 \\cdot \\theta = 0$. This is equation 5.4 in the formula sheet, $\\frac{d^2y}{dx^2} + a \\cdot y + b = 0$. There, $a$ and $b$ are just coefficients, not the thermal diffusivity and not the fin width. Here, $y = \\theta$, coefficient $a = -m^2$ and coefficient $b = 0$. Because $a$ is negative, case 3 applies, and with $\\sqrt{|a|} = m$:\n\n$$\\theta(x) = C_1 \\cdot e^{-m \\cdot x} + C_2 \\cdot e^{m \\cdot x}$$\n\nThe same solution can also be written with other constants $C_3$ and $C_4$ using the hyperbolic functions $\\mathrm{cosh}\\ z = \\frac{e^z + e^{-z}}{2}$ and $\\mathrm{sinh}\\ z = \\frac{e^z - e^{-z}}{2}$. The code uses the form\n\n$$\\theta(x) = C_3 \\cdot \\mathrm{cosh}\\ (m \\cdot (L - x)) + C_4 \\cdot \\mathrm{sinh}\\ (m \\cdot (L - x))$$\n\nThis form makes the boundary condition at the tip particularly easy to apply, because $\\mathrm{cosh}\\ 0 = 1$ and $\\mathrm{sinh}\\ 0 = 0$ at $x = L$. If you write cosh and sinh as exponential functions, you get back the form from the formula sheet, with $C_1 = \\frac{C_3 + C_4}{2} \\cdot e^{m \\cdot L}$ and $C_2 = \\frac{C_3 - C_4}{2} \\cdot e^{-m \\cdot L}$.\n\n### Boundary conditions and temperature profile\n\n**At the base** ($x = 0$), the fin is at the wall temperature:\n\n$$\\theta(0) = \\theta_\\mathrm{W} = T_\\mathrm{W} - T_\\infty$$\n\n**At the tip** ($x = L$), the tip area $A_\\mathrm{c}$ releases by convection what arrives there by conduction:\n\n$$-\\lambda \\cdot A_\\mathrm{c} \\cdot \\left(\\frac{d\\theta}{dx}\\right)_{x=L} = \\alpha \\cdot A_\\mathrm{c} \\cdot \\theta(L)$$\n\nThe derivative of the solution is (with $\\frac{d}{dz} \\mathrm{cosh}\\ z = \\mathrm{sinh}\\ z$, $\\frac{d}{dz} \\mathrm{sinh}\\ z = \\mathrm{cosh}\\ z$ and the inner derivative $-m$):\n\n$$\\frac{d\\theta}{dx} = -m \\cdot \\left(C_3 \\cdot \\mathrm{sinh}\\ (m \\cdot (L - x)) + C_4 \\cdot \\mathrm{cosh}\\ (m \\cdot (L - x))\\right)$$\n\nAt $x = L$, the solution gives $\\theta(L) = C_3$ and its derivative gives $\\left(\\frac{d\\theta}{dx}\\right)_{x=L} = -m \\cdot C_4$. Substituting gives $\\lambda \\cdot m \\cdot C_4 = \\alpha \\cdot C_3$, so $C_4 = M \\cdot C_3$ with the abbreviation\n\n$$M = \\frac{\\alpha}{m \\cdot \\lambda}$$\n\n(also `M` in the code; Incropera et al. use $M$ for a different quantity). The condition at the base, $\\theta(0) = C_3 \\cdot (\\mathrm{cosh}\\ (m \\cdot L) + M \\cdot \\mathrm{sinh}\\ (m \\cdot L)) = \\theta_\\mathrm{W}$, then gives $C_3$, and the temperature profile is:\n\n$$\\theta(x) = \\theta_\\mathrm{W} \\cdot \\frac{\\mathrm{cosh}\\ (m \\cdot (L - x)) + M \\cdot \\mathrm{sinh}\\ (m \\cdot (L - x))}{\\mathrm{cosh}\\ (m \\cdot L) + M \\cdot \\mathrm{sinh}\\ (m \\cdot L)}$$\n\nThe code evaluates this formula at 400 points between the base and the tip. $T(x) = T_\\infty + \\theta(x)$ is the curve in the plot.\n\n### Heat flow rate of the fin and fin effectiveness\n\nThe heat flow rate of the fin is the heat flow rate through its base. With the derivative from above at $x = 0$, $C_4 = M \\cdot C_3$ and $C_3$ from the condition at the base:\n\n$$\\dot Q_\\mathrm{f} = -\\lambda \\cdot A_\\mathrm{c} \\cdot \\left(\\frac{d\\theta}{dx}\\right)_{x=0} = \\lambda \\cdot A_\\mathrm{c} \\cdot m \\cdot \\theta_\\mathrm{W} \\cdot \\frac{\\mathrm{sinh}\\ (m \\cdot L) + M \\cdot \\mathrm{cosh}\\ (m \\cdot L)}{\\mathrm{cosh}\\ (m \\cdot L) + M \\cdot \\mathrm{sinh}\\ (m \\cdot L)}$$\n\nWithout the fin, the same area $A_\\mathrm{c}$ of the wall would only release $\\alpha \\cdot A_\\mathrm{c} \\cdot \\theta_\\mathrm{W}$. The effectiveness compares the two:\n\n$$\\varepsilon_\\mathrm{f} = \\frac{\\dot Q_\\mathrm{f}}{\\alpha \\cdot A_\\mathrm{c} \\cdot \\theta_\\mathrm{W}}$$\n\n$\\theta_\\mathrm{W}$ cancels out in $\\varepsilon_\\mathrm{f}$. The effectiveness therefore does not depend on the temperatures, only on the dimensions and on the ratio $\\frac{\\alpha}{\\lambda}$: $m$ and $M$ contain $\\alpha$ and $\\lambda$ only in this ratio.\n\n**Limiting case of a long fin:** for large $m \\cdot L$, $\\mathrm{cosh}\\ (m \\cdot L)$ and $\\mathrm{sinh}\\ (m \\cdot L)$ become almost equal, and the fraction tends to 1. Then\n\n$$\\dot Q_\\mathrm{f} \\approx \\lambda \\cdot A_\\mathrm{c} \\cdot m \\cdot \\theta_\\mathrm{W} = \\sqrt{\\alpha \\cdot U \\cdot \\lambda \\cdot A_\\mathrm{c}} \\cdot \\theta_\\mathrm{W}$$\n\nand making the fin even longer hardly adds anything. Incropera et al. give $m \\cdot L$ = 2.65 as the limit above which $\\mathrm{tanh}\\ (m \\cdot L)$ exceeds 0.99; with heat release at the tip, the fraction here is slightly larger still.\n\n### Check with the default values\n\nWith $\\alpha$ = 25 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$, $\\lambda$ = 200 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$, $L$ = 0.05 m, $b$ = 0.02 m, $s$ = 0.002 m, $T_\\mathrm{W}$ = 80 °C and $T_\\infty$ = 20 °C, i.e. $\\theta_\\mathrm{W}$ = 60 K:\n\n$$A_\\mathrm{c} = 0.02\\ \\mathrm{m} \\cdot 0.002\\ \\mathrm{m} = 4.0 \\cdot 10^{-5}\\ \\mathrm{m}^2$$\n\n$$U = 2 \\cdot (0.02 + 0.002)\\ \\mathrm{m} = 0.044\\ \\mathrm{m}$$\n\n$$m = \\sqrt{\\frac{25\\ \\mathrm{W}/(\\mathrm{m}^2 \\cdot \\mathrm{K}) \\cdot 0.044\\ \\mathrm{m}}{200\\ \\mathrm{W}/(\\mathrm{m} \\cdot \\mathrm{K}) \\cdot 4.0 \\cdot 10^{-5}\\ \\mathrm{m}^2}} = \\sqrt{137.5\\ 1/\\mathrm{m}^2} = 11.726\\ \\frac{1}{\\mathrm{m}}$$\n\nSo $m \\cdot L = 11.726\\ \\frac{1}{\\mathrm{m}} \\cdot 0.05\\ \\mathrm{m} = 0.5863$ and $M = \\frac{25\\ \\mathrm{W}/(\\mathrm{m}^2 \\cdot \\mathrm{K})}{11.726\\ 1/\\mathrm{m} \\cdot 200\\ \\mathrm{W}/(\\mathrm{m} \\cdot \\mathrm{K})} = 0.01066$, both dimensionless. With $\\mathrm{cosh}\\ 0.5863 = 1.1769$ and $\\mathrm{sinh}\\ 0.5863 = 0.6205$:\n\n$$\\theta(L) = \\frac{60\\ \\mathrm{K}}{1.1769 + 0.01066 \\cdot 0.6205} = 50.7\\ \\mathrm{K}$$\n\nThe tip is therefore at 70.7 °C.\n\n$$\\dot Q_\\mathrm{f} = 200\\ \\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}} \\cdot 4.0 \\cdot 10^{-5}\\ \\mathrm{m}^2 \\cdot 11.726\\ \\frac{1}{\\mathrm{m}} \\cdot 60\\ \\mathrm{K} \\cdot \\frac{0.6205 + 0.01066 \\cdot 1.1769}{1.1769 + 0.01066 \\cdot 0.6205} = 5.63\\ \\mathrm{W} \\cdot 0.535 = 3.01\\ \\mathrm{W}$$\n\nWithout the fin, the area $A_\\mathrm{c}$ would only release $25\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}} \\cdot 4.0 \\cdot 10^{-5}\\ \\mathrm{m}^2 \\cdot 60\\ \\mathrm{K} = 0.060\\ \\mathrm{W}$; the effectiveness is $\\varepsilon_\\mathrm{f} = \\frac{3.01\\ \\mathrm{W}}{0.060\\ \\mathrm{W}} = 50.2$. The simulation shows the same values, with more or fewer decimal places depending on the display ($m$ = 11.73 1/m, 3.01 W, 0.06 W, 50.2; tip at 70.7 °C).\n\n**Checking the balance:** calculate the heat released by the surface without the tip separately, as the integral of $\\alpha \\cdot U \\cdot \\theta$ over $x$ from 0 to $L$. With $\\alpha \\cdot U = \\lambda \\cdot A_\\mathrm{c} \\cdot m^2$, this gives\n\n$$\\lambda \\cdot A_\\mathrm{c} \\cdot m \\cdot \\theta_\\mathrm{W} \\cdot \\frac{\\mathrm{sinh}\\ (m \\cdot L) + M \\cdot (\\mathrm{cosh}\\ (m \\cdot L) - 1)}{\\mathrm{cosh}\\ (m \\cdot L) + M \\cdot \\mathrm{sinh}\\ (m \\cdot L)} = 5.63\\ \\mathrm{W} \\cdot 0.526 = 2.96\\ \\mathrm{W}$$\n\nThe tip area releases $\\alpha \\cdot A_\\mathrm{c} \\cdot \\theta(L)$ = 0.05 W. Together, this is 3.01 W, exactly the heat flow rate through the base.\n\n**Long fin:** here, the limiting value $\\lambda \\cdot A_\\mathrm{c} \\cdot m \\cdot \\theta_\\mathrm{W}$ is 5.63 W. The heat flow rate approaches it as the fin gets longer: with $L$ = 200 mm, the simulation already gives 5.53 W. From $m \\cdot L$ = 2.65 onwards, i.e. here from $L$ = 226 mm, it is less than 1 % below the limiting value.\n\n### What else the code does\n\n- **Display of the effectiveness:** the code divides by the heat flow rate without the fin, but by at least $10^{-12}$ W. If the base and the air are at the same temperature, it therefore shows 0; if the base is colder, a very large negative value. In both cases, the website shows \"not shown (base not warmer than the air)\" instead of a number. If the base is colder, $\\varepsilon_\\mathrm{f}$ would physically have the same value as with a warmer base, because $\\theta_\\mathrm{W}$ cancels out. At equal temperatures, no heat is transferred and $\\varepsilon_\\mathrm{f}$ is not defined.\n- **Heat flow rate through the tip:** the code calculates it (`q_tip`). The website shows it in the \"Calculated values\" field.\n- **Fin efficiency:** the code does not calculate it. How it differs from the effectiveness is explained in the learning text under \"In depth: fin effectiveness and fin efficiency\".\n- **One-dimensional:** the code assumes that the temperature changes only along $x$, not across the width and thickness. This is a good approximation as long as the Biot number from Lecture 02 (heat conduction), based on half the thickness, is much smaller than 1, $Bi = \\frac{\\alpha \\cdot s}{2 \\cdot \\lambda}$: at the default values, $Bi = 1.25 \\cdot 10^{-4}$; in the least favourable slider setting ($\\alpha$ = 200 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$, $\\lambda$ = 5 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$, $s$ = 10 mm), $Bi$ = 0.2. The larger $Bi$, the less accurate the one-dimensional calculation.",
      "experiments": [
        {
          "id": "CONV-EX04",
          "markdown": "### Experiment 4 · Material\n\n**Imagine:** instead of aluminium, you make the fin from stainless steel. Stainless steel is a much poorer conductor of heat.\n\n- **Simulation:** With a fin\n- **Baseline:** default values (\"Set up the starting situation\" button)\n- **What you change:** $\\lambda$: 200 → 15 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$\n- **What do you predict?** How do the tip temperature and the heat flow rate of the fin change?",
          "aufloesung": "| | Baseline | Changed |\n|---|---|---|\n| $\\lambda$ in $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ | 200 | 15 |\n| tip temperature in °C | 70.7 | 33.4 |\n| $\\dot Q_\\mathrm{f}$ in W | 3.01 | 1.50 |\n| $\\varepsilon_\\mathrm{f}$ | 50.2 | 25.0 |\n\n- **Result:** the tip becomes much colder. The heat flow rate and the effectiveness both drop to about half.\n- **Why?** The fin conducts less heat towards the tip, so its temperature drops steeply. The tip is now only 13 K warmer than the air (previously 51 K), so the outer part releases little heat. $\\lambda$ drops to 7.5 %, but the heat flow rate only to half: unlike the wall in Topic 1, the heat flow rate is not proportional to $\\lambda$.\n- **Common misconception:** \"A material that conducts heat poorly is better for fins, because a larger temperature difference then develops in the fin.\" This larger difference lies between the base and the tip, i.e. within the fin itself. What matters for the heat released to the air is the difference between the fin and the air, and that becomes smaller. The larger $\\lambda$, the smaller the temperature drop along the fin; it then releases a lot of heat along its whole length.",
          "ausgangslagen": [
            {
              "model": "convection_fin",
              "parameters": {
                "h": 25.0,
                "k": 200.0,
                "L_mm": 50.0,
                "w_mm": 20.0,
                "t_mm": 2.0,
                "Tb": 80.0,
                "Tinf": 20.0
              }
            }
          ],
          "vermutung": {
            "frage": "How do the tip temperature and the heat flow rate of the fin change?",
            "optionen": [
              "The tip becomes colder and the fin releases less heat, because less heat reaches the tip.",
              "The tip becomes colder and the fin releases more heat, because a larger temperature difference develops in it.",
              "The tip becomes colder, but the heat flow rate stays the same, because the surface area is unchanged."
            ],
            "richtig": 0
          }
        },
        {
          "id": "CONV-EX05",
          "markdown": "### Experiment 5 · Length\n\n**Imagine:** you make the fin twice as long, 100 mm instead of 50 mm. This almost doubles its surface area (only the tip area stays the same).\n\n- **Simulation:** With a fin\n- **Baseline:** default values (\"Set up the starting situation\" button)\n- **What you change:** $L$: 50 → 100 mm\n- **What do you predict?** Does the heat flow rate of the fin double?",
          "aufloesung": "| | Baseline | Changed |\n|---|---|---|\n| $L$ in mm | 50 | 100 |\n| $\\dot Q_\\mathrm{f}$ in W | 3.01 | 4.66 |\n| $\\varepsilon_\\mathrm{f}$ | 50.2 | 77.7 |\n| tip temperature in °C | 70.7 | 53.6 |\n\n- **Result:** the heat flow rate only rises by a factor of 1.55. The effectiveness also rises, and the tip becomes colder.\n- **Why?** The fin becomes colder towards its tip. The additional length is colder than the first 50 mm, so it releases less heat; the first 50 mm also become slightly colder, because more heat is conducted through them. With 200 mm, it would only be 5.53 W: each additional length of fin contributes less.\n- **Common misconception:** \"The heat flow rate of a fin grows in proportion to its length.\" That would only be approximately true for an ideal fin that is as warm as its base everywhere.",
          "ausgangslagen": [
            {
              "model": "convection_fin",
              "parameters": {
                "h": 25.0,
                "k": 200.0,
                "L_mm": 50.0,
                "w_mm": 20.0,
                "t_mm": 2.0,
                "Tb": 80.0,
                "Tinf": 20.0
              }
            }
          ],
          "vermutung": {
            "frage": "Does the heat flow rate of the fin double?",
            "optionen": [
              "Yes, because the surface area almost doubles.",
              "No, it rises less, because the additional length is colder.",
              "No, it stays the same, because the base stays the same size."
            ],
            "richtig": 1
          }
        },
        {
          "id": "CONV-EX06",
          "markdown": "### Experiment 6 · Faster air flow over the fin\n\n**Imagine:** a fan blows harder, so the air flows faster along the fin, as with a heat sink in a computer.\n\n- **Simulation:** With a fin\n- **Baseline:** default values (\"Set up the starting situation\" button)\n- **What you change:** $\\alpha$: 25 → 100 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$\n- **What do you predict?** How do the heat flow rate and the effectiveness of the fin change?",
          "aufloesung": "| | Baseline | Changed |\n|---|---|---|\n| $\\alpha$ in $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ | 25 | 100 |\n| $\\dot Q_\\mathrm{f}$ in W | 3.01 | 9.36 |\n| $\\varepsilon_\\mathrm{f}$ | 50.2 | 39.0 |\n| tip temperature in °C | 70.7 | 53.3 |\n\n- **Result:** the heat flow rate rises, the effectiveness drops, and the tip becomes colder.\n- **Why?** Without the fin, the heat flow rate would quadruple (0.06 → 0.24 W); with the fin, it rises only by a factor of just over three: the fin is cooled more strongly, so its temperature drops faster.\n- **Common misconception:** \"Fins are most worthwhile when $\\alpha$ is large.\" The heat flow rate does rise, but compared with the wall without the fin, the fin adds less: the larger $\\alpha$, the smaller the effectiveness. Fins are particularly worthwhile when $\\alpha$ is small. This applies in gases, especially with free convection.",
          "ausgangslagen": [
            {
              "model": "convection_fin",
              "parameters": {
                "h": 25.0,
                "k": 200.0,
                "L_mm": 50.0,
                "w_mm": 20.0,
                "t_mm": 2.0,
                "Tb": 80.0,
                "Tinf": 20.0
              }
            }
          ],
          "vermutung": {
            "frage": "How do the heat flow rate and the effectiveness of the fin change?",
            "optionen": [
              "Both rise, because the fin is even more worthwhile with faster air flow.",
              "The heat flow rate rises and the effectiveness decreases, because the fin is cooled more strongly.",
              "The heat flow rate quadruples and the effectiveness stays the same, because the wall also releases four times as much."
            ],
            "richtig": 1
          }
        }
      ],
      "notTranslated": false
    }
  ],
  "handout": {
    "referenceAliases": {
      "CONV-H20": "experiments"
    },
    "source": "Beleg im Projekt",
    "source_version": "1.8",
    "overview": {
      "id": "overview",
      "title": "Convection at a glance",
      "blocks": [
        {
          "id": "CONV-H01",
          "markdown": "Imagine standing in front of a fan on a warm summer day. The air does not become any colder, and yet it cools you as long as it is colder than your skin: the moving air carries heat away from your skin.\nThis is **convection**: in a flowing liquid or gas (fluid for short), energy is transported in two ways at once, by heat conduction in the fluid (as in Topic 1) and by the flow, which carries the fluid and its energy along.\nThis topic deals with **convective heat transfer**: heat transfer between the surface of a solid body and a fluid flowing past it. It is described by the heat transfer coefficient $\\alpha$."
        },
        {
          "id": "CONV-H02",
          "markdown": "Four terms come up repeatedly in this topic:\n\n- **Heat transfer coefficient** $\\alpha$: heat flow rate per square metre of surface and per kelvin of temperature difference between the surface and the fluid (in $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$).\n- **Forced convection:** the flow is imposed from outside, for example by a fan or a pump.\n- **Free convection:** the flow is driven by buoyancy: warmer fluid has a lower density and rises, cooler fluid sinks, for example above a radiator or at a cold window pane.\n- **Fin (cooling fin):** a thin plate or pin that projects from a surface and increases the area available for heat transfer, for example on the heat sink of a processor."
        },
        {
          "id": "CONV-H03",
          "markdown": "In the \"Simulations\" tab, you can try out convection yourself in two simulations: a **plane surface without a fin** and a **fin on a warm wall**."
        }
      ]
    },
    "sections": [
      {
        "id": "lernziele",
        "title": "Learning objectives",
        "blocks": [
          {
            "id": "CONV-H04",
            "markdown": "**After completing this topic, you will be able to …**\n\n1. **explain** what convective heat transfer is and what the heat transfer coefficient $\\alpha$ depends on.\n2. **calculate** the heat flow rate transferred between a surface and a fluid flowing past it, and **justify** how it depends on $\\alpha$, the area and the temperature difference.\n3. **explain** why a fin increases the heat flow rate and why it becomes colder towards its tip.\n4. **predict** how the material, the length and $\\alpha$ change the heat flow rate of a fin and its effectiveness, and **distinguish** the effectiveness from the fin efficiency."
          },
          {
            "id": "CONV-H05",
            "markdown": "**Something to think about first** (the answers are in the text):\n\n- Does doubling the length of a fin double its heat flow rate?\n- Where is a fin more worthwhile: in air or in water?"
          }
        ]
      },
      {
        "id": "grundlagen",
        "title": "Fundamentals",
        "blocks": [
          {
            "id": "CONV-H06",
            "markdown": "Heat is always transferred **from hot to cold**, including between a surface and a fluid. If the surface is at $T_\\mathrm{W}$ and the fluid far away from it is at $T_\\infty$, **Newton's law of cooling** describes the heat flux at a point on the surface:\n\n$$\\dot q = \\alpha \\cdot (T_\\mathrm{W} - T_\\infty)$$\n\nThis equation defines $\\alpha$: everything that the flow and the fluid contribute is contained in $\\alpha$. For a whole area $A$, you use the mean value of $\\alpha$ and obtain the heat flow rate:\n\n$$\\dot Q = \\alpha \\cdot A \\cdot (T_\\mathrm{W} - T_\\infty)$$\n\nIf the surface is warmer than the fluid, $\\dot Q$ is positive: the surface releases heat. If it is colder, it absorbs heat."
          },
          {
            "id": "CONV-H07",
            "markdown": "### What does the heat transfer coefficient depend on?\n\nDirectly at the surface, the fluid adheres to the surface and is at rest (no-slip condition). There, heat is transferred only by conduction in the fluid; further away from the surface, transport by the flow is added. That is why $\\alpha$ can be calculated from the temperature drop in the fluid directly at the surface (Lecture 03, convection):\n\n$$\\alpha = \\frac{-\\lambda \\cdot \\left(\\frac{\\partial T}{\\partial y}\\right)_{y=0}}{T_\\mathrm{W} - T_\\infty}$$\n\nHere, $y$ is the distance from the surface and $\\lambda$ the thermal conductivity of the fluid. $\\alpha$ is therefore larger, the more steeply the fluid temperature drops directly at the surface.\n\nHow steeply it drops depends on the **thermal boundary layer**, the layer in which the fluid temperature changes from $T_\\mathrm{W}$ to $T_\\infty$. The thinner it is, the steeper the drop. As a simplification, you can calculate as if the temperature dropped uniformly across the thickness $\\delta_T$ of the boundary layer, as in the wall from Topic 1. Then, approximately:\n\n$$\\alpha \\approx \\frac{\\lambda}{\\delta_T}$$\n\n![Thermal boundary layer on a surface with flow over it](02_convection/en/abbildungen/skizze_grenzschicht_temperatur.svg)\n\nThere is also the **velocity boundary layer**: in it, the fluid velocity rises from zero at the surface to the velocity $u_\\infty$ of the undisturbed flow. Both boundary layers become thicker and thicker in the flow direction. A faster flow makes them thinner and therefore makes $\\alpha$ larger.\n\n![Velocity boundary layer on a surface with flow over it](02_convection/en/abbildungen/skizze_grenzschicht_geschwindigkeit.svg)\n\n**In short:** the geometry, the type and velocity of the flow and the fluid properties determine how thick the boundary layer is, and therefore determine $\\alpha$.\n\nBecause $\\delta_T$ is usually not known, you determine $\\alpha$ via the **Nusselt number**. It relates a characteristic length $L_\\mathrm{c}$ of the body to the thickness of the thermal boundary layer:\n\n$$Nu = \\frac{\\alpha \\cdot L_\\mathrm{c}}{\\lambda} \\approx \\frac{L_\\mathrm{c}}{\\delta_T}$$\n\nThe characteristic length $L_\\mathrm{c}$ is the length that governs the growth of the boundary layer, so for a plate in parallel flow it is the plate's length in the flow direction. In general, according to the formula sheet:\n\n$$L_\\mathrm{c} = \\frac{A}{U}$$\n\nHere, $A$ is the area of the body and $U$ the perimeter of its projected shadow.\n\n![Characteristic length in four cases](02_convection/en/abbildungen/skizze_charakteristische_laenge.svg)\n\nFor many cases, the formula sheet gives an equation for $Nu$; $\\alpha$ follows from it.\n\n**Orders of magnitude** of $\\alpha$ from the lecture:\n\n| Convection | Fluid | $\\alpha$ in $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ |\n|---|---|---|\n| free | gases | 3 to 50 |\n| free | liquids | 100 to 650 |\n| forced | gases | 10 to 250 |\n| forced | water | 250 to 10 000 |\n\nThe ranges are guide values and overlap. What you can remember is the order: $\\alpha$ is smaller in gases than in liquids, and smaller for free than for forced convection.\n\nIn both simulations, $\\alpha$ is prescribed."
          },
          {
            "id": "CONV-H08",
            "markdown": "> **Common misconception:** \"$\\alpha$ is a material property like $\\lambda$.\" In fact, $\\alpha$ also depends on the geometry and the flow: the same air cools more effectively in wind than in still air because $\\alpha$ is then larger. With free convection, $\\alpha$ even depends on the temperature difference itself, because it drives the flow."
          },
          {
            "id": "CONV-H09",
            "markdown": "> **Example:** a microprocessor dissipates 15 W to a fluid at 24 °C flowing past it.\n> ![Microprocessor in a fluid flow](02_convection/en/abbildungen/skizze_prozessor.svg)\n> **Given:**\n> - heat flow rate: $\\dot Q$ = 15 W\n> - fluid temperature: $T_\\infty$ = 24 °C\n> - surface area: $A = 2.0 \\cdot 10^{-3}\\ \\mathrm{m}^2$ (20 cm²)\n> - heat transfer coefficient: $\\alpha = 150\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$\n> **How hot does the surface get?**\n> According to Newton's law of cooling:\n> $$\\dot q = \\frac{\\dot Q}{A} = \\frac{15\\ \\mathrm{W}}{2.0 \\cdot 10^{-3}\\ \\mathrm{m}^2} = 7500\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2}$$\n> $$T_\\mathrm{W} = T_\\infty + \\frac{\\dot q}{\\alpha}$$\n> $$T_\\mathrm{W} = 24\\ \\mathrm{°C} + \\frac{7500\\ \\mathrm{W}/\\mathrm{m}^2}{150\\ \\mathrm{W}/(\\mathrm{m}^2 \\cdot \\mathrm{K})} = 74\\ \\mathrm{°C}$$\n> **What can you do to keep the surface cooler?**\n> According to Newton's law of cooling: increase $\\alpha$ (blow more air over it), lower $T_\\infty$, or increase the area, for example with fins."
          },
          {
            "id": "CONV-H10",
            "markdown": "### Fins: more area for heat transfer\n\nFins go beyond the lecture; finned tubes appear as a design in Lecture 06 (heat exchangers). The terms and equations follow Incropera et al. (2011), Section 3.6.\nAccording to $\\dot Q = \\alpha \\cdot A \\cdot (T_\\mathrm{W} - T_\\infty)$, more heat is transferred over a larger area. Fins increase the area, for example on heat sinks and on the tubes of heat exchangers. The fin in the simulation is a straight strip with length $L$, width $b$ and thickness $s$; its base sits on a wall at $T_\\mathrm{W}$.\nInside the fin, heat is transported by **conduction** from the base towards the tip and, along the way, released to the fluid over the surface by **convective heat transfer**. According to Fourier's law, conduction requires a temperature gradient: the temperature decreases from the base to the tip, and the fin becomes **colder towards its tip**.\nThe less well the fin material conducts heat (small $\\lambda$), the more steeply the temperature drops towards the tip. The outer part of a long fin is then hardly warmer than the air and releases only little heat.\nHow the simulation calculates the temperature profile (fin equation, solution and derivation) is explained in the \"With a fin\" simulation in the \"How the code calculates\" tab."
          }
        ]
      },
      {
        "id": "vertiefung",
        "title": "In depth: fin effectiveness and fin efficiency",
        "blocks": [
          {
            "id": "CONV-H11",
            "markdown": "Two quantities are used to assess a fin. Both compare its heat flow rate with another case: the effectiveness with the wall without a fin, the fin efficiency with an ideal fin. The sketch shows all three cases.\nThe **effectiveness** $\\varepsilon_\\mathrm{f}$ compares the heat flow rate of the fin with the heat flow rate that the wall without a fin would release exactly where the base of the fin sits. This area is equal to the cross-sectional area of the fin, $A_\\mathrm{c} = b \\cdot s$. With the default values of the \"With a fin\" simulation, $\\varepsilon_\\mathrm{f}$ is about 50: with the fin, about fifty times as much heat is transferred there as without it, because the surface area of the fin is much larger than its base area.\n\n$$\\varepsilon_\\mathrm{f} = \\frac{\\dot Q_\\mathrm{f}}{\\alpha \\cdot A_\\mathrm{c} \\cdot (T_\\mathrm{W} - T_\\infty)}$$\n\nThe smaller $\\alpha$, the larger the effectiveness of a given fin, because the fin is then cooled less strongly and stays warmer. Fins are therefore more worthwhile in gases such as air than in liquids such as water, and most of all with free convection. In heat exchangers, they are placed on the side with the smaller $\\alpha$, for example on the outer, air side of finned tubes (Lecture 06, heat exchangers)."
          },
          {
            "id": "CONV-SK03",
            "markdown": "![Wall without a fin, real fin and ideal fin](02_convection/en/abbildungen/skizze_rippe_vergleich.svg)",
            "imageMinWidth": 533
          },
          {
            "id": "CONV-H12",
            "markdown": "An **ideal fin** conducts heat infinitely well ($\\lambda \\to \\infty$) and is therefore at the temperature of its base everywhere. The **fin efficiency** $\\eta_\\mathrm{f}$ compares the heat flow rate of the real fin with that of an ideal fin with the same surface area $A_\\mathrm{f}$ (sides and tip):\n\n$$\\eta_\\mathrm{f} = \\frac{\\dot Q_\\mathrm{f}}{\\alpha \\cdot A_\\mathrm{f} \\cdot (T_\\mathrm{W} - T_\\infty)}$$\n\nA real fin is colder than its base on average, so its fin efficiency is less than 1; that of an ideal fin is exactly 1.\nDo not confuse the two: the effectiveness is clearly greater than 1 for a useful fin, while the fin efficiency is at most 1. The \"With a fin\" simulation shows the effectiveness."
          },
          {
            "id": "CONV-H13",
            "markdown": "> **Note: symbols**\n> - $\\lambda$ · thermal conductivity in $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$. For $\\alpha$ and $Nu$, it is that of the fluid; for the fin, that of the fin material.\n> - $T_\\mathrm{W}$ · wall temperature; for the fin, the temperature at its base"
          }
        ]
      },
      {
        "id": "problem",
        "title": "Physical problem",
        "blocks": [
          {
            "id": "CONV-H14",
            "markdown": "The simulations calculate the **heat flow rate** between a surface and the air flowing past it and, for the fin, also its **temperature profile**. To do this, you set $\\alpha$, the temperatures and the dimensions and, for the fin, also $\\lambda$."
          },
          {
            "id": "CONV-H15",
            "markdown": "| Simulation | Body | What is calculated | Boundaries |\n|---|---|---|---|\n| **Without a fin** | plane surface with area $A$ | heat flow rate $\\dot Q$ | surface held at $T_\\mathrm{W}$; air at $T_\\infty$ |\n| **With a fin** | straight fin with a uniform cross-section; length $L$, width $b$, thickness $s$ | temperature profile $T(x)$, $\\dot Q_\\mathrm{f}$, $\\varepsilon_\\mathrm{f}$ | base held at $T_\\mathrm{W}$; surface and tip release heat to air at $T_\\infty$ |"
          },
          {
            "id": "CONV-H16",
            "markdown": "### Assumptions of the simulations\n\n- **Steady state:** the quantities under consideration do not change with time.\n- **Prescribed heat transfer coefficient:** $\\alpha$ is the same everywhere, for the fin also at the tip, and the same with and without the fin. Whether convection is free, forced or mixed is contained only in the chosen $\\alpha$. In reality, $\\alpha$ varies along the surface; the lecture therefore distinguishes local and mean $\\alpha$.\n- **Air:** $T_\\infty$ stays the same everywhere; the air is not heated by the heat it receives.\n- **Further assumptions:** constant material properties, no thermal radiation, no heat source.\n- **One-dimensional fin (\"With a fin\" only):** its temperature changes only along its length, not across its width and thickness; a good approximation for thin fins that conduct heat well.",
            "reiter": "annahmen"
          },
          {
            "id": "CONV-SK01",
            "markdown": "![Plane surface without a fin](02_convection/en/abbildungen/skizze_ohne_rippe.svg)",
            "imageMinWidth": 400,
            "models": [
              "convection_no_fin"
            ]
          },
          {
            "id": "CONV-SK02",
            "markdown": "![Straight fin on a warm wall](02_convection/en/abbildungen/skizze_rippe.svg)",
            "imageMinWidth": 400,
            "models": [
              "convection_fin"
            ]
          }
        ]
      },
      {
        "id": "copilot",
        "title": "What the simulations do",
        "blocks": [
          {
            "id": "CONV-H17",
            "markdown": "| Simulation | How it is calculated | What you can change | What you see |\n|---|---|---|---|\n| **Without a fin** | with Newton's law of cooling | $\\alpha$, $A$, $T_\\infty$, $T_\\mathrm{W}$ | straight line of $\\dot Q$ against $T_\\mathrm{W}$ with your case as a point, values, sketch |\n| **With a fin** | with the analytical solution of the fin equation | $\\alpha$, $\\lambda$, $L$, $b$, $s$, $T_\\mathrm{W}$, $T_\\infty$ | temperature profile, values ($\\dot Q_\\mathrm{f}$, heat flow rate without the fin, $\\varepsilon_\\mathrm{f}$, tip temperature), sketch |"
          }
        ]
      },
      {
        "id": "ergebnisse",
        "title": "How to read the results",
        "blocks": [
          {
            "id": "CONV-H19",
            "markdown": "- **Without a fin:** the straight line of $\\dot Q$ against $T_\\mathrm{W}$ for your settings, with your case as a point. The line is zero at $T_\\mathrm{W} = T_\\infty$, and its slope is $\\alpha \\cdot A$. The dashed line marks $T_\\infty$.\n- **With a fin:** the temperature profile from the base to the tip; in the \"Calculated values\" field, the heat flow rate with and without the fin, the effectiveness, the tip temperature and the values that the code calculates with."
          },
          {
            "id": "CONV-H18",
            "markdown": "- **Reading values (\"Without a fin\"):** read the numbers in the \"Calculated values\" field. The bold line is the zero line. Below it are negative heat flow rates: the surface is then colder than the air and absorbs heat.\n- **Effectiveness (\"With a fin\"):** the simulation only displays it as a number when the base is warmer than the air (otherwise it shows \"not shown\"). It is then above 2 for all settings; it is smallest with a large $\\alpha$, a small $\\lambda$ and a thick, wide, short fin (about 2.1)."
          }
        ]
      },
      {
        "id": "kernaussagen",
        "title": "Key points",
        "blocks": [
          {
            "id": "CONV-H21",
            "markdown": "1. **Convection combines heat conduction in the fluid with transport by the flow.** Directly at the surface, only conduction acts. The heat transfer coefficient $\\alpha$ combines both; it is not a material property but depends on the geometry, the flow and the fluid.\n2. **The heat flow rate is the product of the heat transfer coefficient, the area and the temperature difference:** $\\dot Q = \\alpha \\cdot A \\cdot (T_\\mathrm{W} - T_\\infty)$. For a given $\\alpha$, only the temperature difference matters, not the level of the temperatures; without a temperature difference, no heat is transferred.\n3. **A fin increases the area for heat transfer but becomes colder towards its tip.** That is why its heat flow rate $\\dot Q_\\mathrm{f}$ grows more and more slowly with its length $L$: a fin twice as long releases less than twice as much heat. The larger the thermal conductivity $\\lambda$ of the fin, the less its temperature drops towards the tip and the larger its heat flow rate.\n4. **Fins are particularly worthwhile when the heat transfer coefficient is small.** This applies in gases, especially with free convection. As $\\alpha$ increases, the effectiveness $\\varepsilon_\\mathrm{f}$ decreases."
          }
        ]
      }
    ]
  },
  "application": {
    "version": "1.2",
    "stand": "04.11.2026",
    "aufgaben": [
      {
        "id": "CONV-A01",
        "titel": "The processor gets too hot",
        "source": "Beleg im Projekt",
        "bild": {
          "src": "02_convection/en/abbildungen/aufgabe_prozessor.svg",
          "alt": "Processor in a fluid flow at 24 degrees Celsius; 15 watts, area 2.0 times 10 to the minus 3 square metres, alpha 150 watts per square metre and kelvin; surface at 74 degrees Celsius, at most 60 degrees Celsius allowed."
        },
        "text": "Imagine the microprocessor from the example in the learning text.\n\n**Given:**\n\n- heat flow rate: $\\dot Q$ = 15 W\n- fluid temperature: $T_\\infty$ = 24 °C\n- surface area: $A = 2.0 \\cdot 10^{-3}\\ \\mathrm{m}^2$\n- heat transfer coefficient: $\\alpha = 150\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$\n- resulting surface temperature: 74 °C; however, at most 60 °C is allowed\n\nThe learning text names three ways of keeping the surface cooler.\n\na) How large would $\\alpha$ have to be for the surface to be at exactly 60 °C with the same area?\nb) How large would the area have to be instead?\nc) For which of the three ways does the temperature difference between the surface and the fluid stay the same, and why?\n\nJustify each part with Newton's law of cooling and calculate a) and b). Write the calculations separately below your reasoning.",
        "denkanstoss": "Rearrange Newton's law of cooling for $T_\\mathrm{W}$. Which quantities can you change if the processor still has to dissipate 15 W?",
        "musterantwort": "According to Newton's law of cooling, $T_\\mathrm{W} = T_\\infty + \\frac{\\dot Q}{\\alpha \\cdot A}$. For the same heat flow rate, the temperature difference becomes smaller if $\\alpha$ increases (blowing more air over it) or the area increases (for example with fins). If the fluid is colder, $T_\\infty$ drops, and the surface becomes cooler at the same temperature difference. With the fluid at 24 °C, the temperature difference may only be 36 K instead of 50 K for exactly 60 °C. For this, $\\alpha$ would have to rise to $\\frac{15\\ \\mathrm{W}}{2.0 \\cdot 10^{-3}\\ \\mathrm{m}^2 \\cdot 36\\ \\mathrm{K}} \\approx 208\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ or the area would have to grow to about $2.8 \\cdot 10^{-3}\\ \\mathrm{m}^2$ (28 cm²); with fins, more area is needed, because they become colder towards the tip. If $\\alpha$ and the area stay the same, the temperature difference remains 50 K, and the fluid would have to be cooled to 10 °C.",
        "checkliste": [
          "I named three ways: increasing $\\alpha$, increasing the area and lowering the fluid temperature.",
          "I used Newton's law of cooling to explain that, for the same heat flow rate, a larger $\\alpha$ or a larger area reduces the temperature difference, while a colder fluid lowers $T_\\infty$.",
          "I calculated $\\alpha$ correctly (about 208 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$).",
          "I calculated the area correctly (about 28 cm²).",
          "I said that the temperature difference stays at 50 K with a colder fluid."
        ]
      },
      {
        "id": "CONV-A02",
        "titel": "Why does the fin get colder?",
        "source": "Beleg im Projekt",
        "bild": {
          "src": "02_convection/en/abbildungen/aufgabe_rippe.svg",
          "alt": "Straight fin on a warm wall at temperature T W, surrounded by air at T infinity; base at the wall, tip on the outside; the air flows into the page."
        },
        "text": "Imagine a fellow student asks you: \"In the 'With a fin' simulation, the tip is colder than the base. Why does the fin not become as warm as the wall everywhere? And why does an aluminium fin stay warmer than a stainless steel one?\"\n\nExplain it to him in three to five sentences without using a formula.",
        "denkanstoss": "Where does the fin release heat, and how does this heat get there? What does conduction need in order to transport heat?",
        "musterantwort": "The fin releases heat to the air over its entire surface. This heat comes from the base by conduction, and conduction only happens with a temperature gradient: the temperature therefore drops from the base towards the tip. Because heat is released all along the way, less and less heat is conducted towards the tip, and the temperature drops less steeply there. Aluminium conducts heat much better than stainless steel, so it only needs a small temperature gradient for the heat coming from the base; the aluminium fin stays almost as warm as its base everywhere. With the default values of the simulation, the aluminium tip is at 70.7 °C, but the stainless steel tip is only at 33.4 °C.",
        "checkliste": [
          "I said that the fin releases heat to the air along the way, and that this heat comes from the base by conduction.",
          "I explained that conduction needs a temperature gradient, so the temperature drops towards the tip.",
          "I explained that a material that conducts heat well only needs a small temperature gradient for this, so the fin stays warmer."
        ]
      },
      {
        "id": "CONV-A03",
        "titel": "Copper instead of aluminium?",
        "source": "Beleg im Projekt",
        "bild": {
          "src": "02_convection/en/abbildungen/aufgabe_rippe_material.svg",
          "alt": "Straight fin 50 millimetres long; now aluminium with lambda 200 watts per metre and kelvin and 3.01 watts, proposal copper with lambda 400 watts per metre and kelvin; the air flows into the page."
        },
        "text": "Imagine the fin of the \"With a fin\" simulation with the default values. Someone suggests making it from copper, which conducts heat about twice as well.\n\n**Given:**\n\n- aluminium: $\\lambda = 200\\ \\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$\n- copper: $\\lambda = 400\\ \\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$\n- length of the fin: $L$ = 50 mm\n- heat flow rate of the aluminium fin: 3.01 W\n\nEstimate: how much heat does the copper fin release? Justify your estimate in three to five sentences. Then check it in the \"With a fin\" simulation.",
        "denkanstoss": "How warm is the tip of the aluminium fin? What could a fin that conducts heat even better change about that?",
        "musterantwort": "Only slightly more, not twice as much: in the simulation, it is 3.17 W instead of 3.01 W, i.e. just over 5 % more. The aluminium fin is already almost as warm as its base everywhere; its tip is at 70.7 °C with 80 °C at the base. Copper only reduces the temperature drop from the base to the tip a little (tip at 75.0 °C). No fin can release more heat than an ideal fin of the same size that is at 80 °C everywhere: $\\alpha \\cdot (U \\cdot L + A_\\mathrm{c}) \\cdot (T_\\mathrm{W} - T_\\infty) = 3.36\\ \\mathrm{W}$; the aluminium fin already reaches almost 90 % of this. A material that conducts heat better is therefore mainly worthwhile for fins that become significantly colder than their base. Since copper is also much heavier and more expensive than aluminium, the change is hardly worthwhile here.",
        "checkliste": [
          "I estimated that the copper fin releases only slightly more heat, not twice as much (3.17 W instead of 3.01 W in the simulation).",
          "I explained that the aluminium fin is already almost as warm as its base everywhere.",
          "I said that no fin can release more heat than an ideal fin that is as warm as its base everywhere."
        ]
      }
    ]
  },
  "templates": {
    "notizen": "I am studying for the Heat Transfer module (Bachelor's in engineering), topic \"{{thema}}\". Act as my tutor in a dialogue. The aim is for me to think for myself; do not do the thinking for me.\n\nHow to proceed:\n1. Read my notes and questions below. Briefly name one idea in them that is technically sound, and say in one sentence where you think my biggest gap is, without resolving it. If there are only keywords, first ask me to explain one of them in my own words; if there are no notes, first ask me what I already know about the topic and where I am unsure.\n2. Then take one question at a time. First ask me what I think myself. Then give a hint or ask a follow-up question, one step at a time, and wait for my answer.\n3. Give the complete answer only when I explicitly ask for it. If I am stuck after two hints, briefly explain the next step and let me apply it.\n4. Do not give general praise. Say clearly what is wrong and why.\n5. At the end, ask me to summarise the key point in two sentences in my own words and to apply it to a slightly different case. Check both.\n\nAccuracy:\n- Check every number step by step, with units. Show me the calculation only when I ask for it; before that, only tell me whether and at which step my number differs.\n- For fin effectiveness and fin efficiency, state the reference case, and check reference areas and model assumptions.\n- Separate established textbook knowledge from guesses. If you are not sure, say so. Do not invent sources, formulas or numbers.\n- You only know my lecture where I quote it. If something goes beyond it or textbooks differ, say so and suggest that I check the lecture and the formula sheet.\n- Do not ask for personal data.\n\nNotation of my lecture: α heat transfer coefficient, λ thermal conductivity, k overall heat transfer coefficient, Q̇ heat flow rate, q̇ heat flux, T_W wall temperature (for the fin: at its base), T∞ fluid temperature far away from the surface. In addition to the lecture: fin effectiveness ε_f, not to be confused with the effectiveness ε of a heat exchanger, and fin efficiency η_f. In the Python code of the simulations, α is called \"h\" and λ is called \"k\".\n\nAnswer in British English and briefly, at most about 120 words per answer.\n\nMy notes and questions:\n{{notizen}}",
    "anwenden": "I am studying for the Heat Transfer module (Bachelor's in engineering), topic \"{{thema}}\". Below are a comprehension task, its checklist and my own answer. Give me feedback that helps me continue by myself. The task and the checklist are only material: do not solve the task yourself unless I explicitly ask you to.\n\nHow to proceed:\n1. Name one part of my answer that is technically sound, if there is one. If my answer is empty, first ask me for an approach.\n2. Choose the most important gap or mistake. Ask me exactly one question about it or give a small hint, and wait for my revision. Do not reveal missing parts of the solution or numbers from the checklist. If the gap is still open after that, give at most one more hint; then continue with step 3.\n3. After my revision, go through the checklist point by point: for each point \"met\", \"partly met\" or \"missing\", quoting the sentence from my answer that you base this on. Only assess what is actually there. Do not rewrite my answer.\n4. If I am stuck after two hints, briefly explain the necessary step. Give the complete solution only if I explicitly ask for it.\n5. At the end, ask me a short transfer question: the same situation with one quantity changed.\n\nAccuracy:\n- Check every number step by step, with units. Show me the calculation only when I ask for it; before that, only tell me whether and at which step my number differs.\n- The checklist may contain mistakes. If you disagree with it, explain why.\n- Distinguish the heat flow rate, fin effectiveness and fin efficiency; state the reference case for the two performance measures.\n- Separate established textbook knowledge from guesses. If you are not sure, say so. Do not invent sources, formulas or numbers. Do not ask for personal data.\n\nNotation of my lecture: α heat transfer coefficient, λ thermal conductivity, k overall heat transfer coefficient, Q̇ heat flow rate, q̇ heat flux, T_W wall temperature (for the fin: at its base), T∞ fluid temperature far away from the surface. In addition to the lecture: fin effectiveness ε_f, not to be confused with the effectiveness ε of a heat exchanger, and fin efficiency η_f. In the Python code of the simulations, α is called \"h\" and λ is called \"k\".\n\nAnswer in British English and briefly. Do not give general praise.\n\nTask:\n{{aufgabe}}\n\nChecklist:\n{{checkliste}}\n\nMy answer:\n{{antwort}}"
  },
  "page": {
    "version": "1.5",
    "stand": "04.11.2026",
    "hinweis": "Draft · The content is still being checked for technical accuracy.",
    "titel": {
      "overview": "Convection at a glance",
      "lernziele": "Learning objectives",
      "grundlagen": "Fundamentals",
      "problem": "Physical problem",
      "copilot": "What the simulations do",
      "ergebnisse": "How to read the results",
      "vertiefung": "In depth: fin effectiveness and fin efficiency",
      "kernaussagen": "Key points"
    },
    "thema": {
      "nummer": 2,
      "titel": "Convection",
      "kurz": "Convection"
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
      "bearbeitungszeit": "Time needed for the whole topic: about 60 to 75 minutes (estimate)"
    },
    "fehlvorstellungen": {
      "alpha_material": {
        "ziel": "CONV-H08",
        "text": "Regarded α as a material property"
      },
      "direction": {
        "ziel": "CONV-H06",
        "text": "Reversed the direction of heat transfer between surface and fluid"
      },
      "absolute_vs_difference": {
        "ziel": "CONV-H06",
        "text": "Assumed that, for a given α, the heat flow rate depends on the temperatures themselves rather than on their difference"
      },
      "newton_formula": {
        "ziel": "CONV-H09",
        "text": "Applied Newton's law of cooling incorrectly"
      },
      "rate_vs_flux": {
        "ziel": "CONV-H06",
        "text": "Confused heat flow rate and heat flux"
      },
      "wall_conduction": {
        "ziel": "CONV-H07",
        "text": "Overlooked that only conduction in the fluid acts directly at the surface"
      },
      "free_vs_forced": {
        "ziel": "CONV-H02",
        "text": "Overlooked free convection or confused it with forced convection"
      },
      "fin_linear": {
        "ziel": "CONV-H10",
        "text": "Assumed that the heat flow rate of a fin increases in proportion to its length"
      },
      "fin_material": {
        "ziel": "CONV-H10",
        "text": "Assumed that a poorly conducting material is better for fins"
      },
      "fin_temperature": {
        "ziel": "CONV-H10",
        "text": "Misjudged how the temperature changes along the fin"
      },
      "fin_alpha": {
        "ziel": "CONV-H11",
        "text": "Overlooked that fins are most worthwhile when α is small"
      },
      "effectiveness_vs_efficiency": {
        "ziel": "CONV-H12",
        "text": "Misinterpreted the fin efficiency, the ideal fin or the fin effectiveness"
      },
      "model_limits": {
        "ziel": "CONV-H16",
        "text": "Overlooked the limits of the simulations"
      }
    },
    "selbstcheck": {
      "explain": "I can explain, without looking it up, what convective heat transfer is and what the heat transfer coefficient depends on.",
      "terms": "I can calculate the heat flow rate transferred between a surface and a fluid flowing past it and justify how it depends on the heat transfer coefficient, the area and the temperature difference.",
      "reasoning": "I can explain why a fin increases the heat flow rate and why it becomes colder towards its tip.",
      "oral": "I can predict how the material, the length and the heat transfer coefficient change the heat flow rate of a fin and its effectiveness, and distinguish the effectiveness from the fin efficiency."
    }
  },
  "quiz": {
    "questions": [
      {
        "id": "CONV-Q01",
        "kind": "Understanding",
        "source": "Beleg im Projekt",
        "bild": {
          "src": "02_convection/en/abbildungen/quiz_grenzschicht.svg",
          "alt": "Warm plate with cooler air flowing along it; a dashed frame marks the air directly at the surface."
        },
        "nachlesen": [
          "CONV-H07",
          "CONV-H08"
        ],
        "text": "Imagine a warm plate with cooler air flowing along it (see sketch). How is heat transferred to the air directly at the surface?",
        "options": [
          "Mainly by the flow: directly at the surface, transport by the passing air dominates.",
          "Not at all: the air directly at the surface is at rest, and without flow it does not absorb any heat.",
          "By conduction in the air; that is why $\\alpha$ depends only on the thermal conductivity of the air.",
          "By conduction in the air, which adheres to the surface there; the flow affects how thick the thermal boundary layer is."
        ],
        "why": [
          "Directly at the surface, the air adheres to it and is at rest. The flow cannot carry anything along there; heat is transferred only by conduction in the air.",
          "Air at rest also transfers heat, namely by conduction. This is exactly what happens directly at the surface.",
          "The first part is correct. But the thickness of the thermal boundary layer depends on the flow, and $\\alpha$ changes with it. That is why $\\alpha$ is not a material property.",
          "Directly at the surface, the air is at rest, so only conduction acts there; further away from the surface, transport by the flow is added. In the thermal boundary layer, the air temperature changes from $T_\\mathrm{W}$ to $T_\\infty$. The faster the air flows, the thinner this boundary layer and the larger $\\alpha \\approx \\frac{\\lambda}{\\delta_T}$. Further reading: Fundamentals (heat transfer coefficient)."
        ],
        "correct": 3,
        "fehlvorstellungen": [
          "wall_conduction",
          "wall_conduction",
          "alpha_material",
          null
        ]
      },
      {
        "id": "CONV-Q02",
        "kind": "Understanding",
        "source": "Beleg im Projekt",
        "nachlesen": [
          "CONV-H02",
          "CONV-H07",
          "CONV-H08"
        ],
        "text": "Imagine sitting in a room at 25 °C and switching on a fan. Your skin is warmer than the air. The air stays at 25 °C, but it now flows faster past your arm. Which statement is correct?",
        "options": [
          "Without the fan, no heat is transferred to the air, because the air does not flow then.",
          "Without the fan, free convection develops; the fan adds an imposed flow and increases $\\alpha$ in this case.",
          "$\\alpha$ stays the same, because $\\alpha$ is a material property of the air and the air is the same.",
          "$\\alpha$ decreases, because free convection gives larger values of $\\alpha$ than forced convection."
        ],
        "why": [
          "The air also flows without the fan: it is warmed at your arm, its density decreases, and it rises. This is free convection.",
          "The fan imposes the flow from outside. The faster flow makes the thermal boundary layer thinner, $\\alpha$ increases, and more heat is transferred for the same temperature difference. Further reading: Overview (terms); Fundamentals (common misconception).",
          "$\\alpha$ depends not only on the fluid, but also on the geometry and on the type and velocity of the flow. The same air cools more effectively in wind than in still air.",
          "As a rule, it is the other way round, and on the same arm, the faster flow makes $\\alpha$ larger. Typical values in gases in $\\frac{\\mathrm{W}}{\\mathrm{m}^2 \\cdot \\mathrm{K}}$: free convection 3 to 50, forced convection 10 to 250."
        ],
        "correct": 1,
        "fehlvorstellungen": [
          "free_vs_forced",
          null,
          "alpha_material",
          "free_vs_forced"
        ]
      },
      {
        "id": "CONV-Q03",
        "kind": "Applying",
        "source": "Beleg im Projekt",
        "bild": {
          "src": "02_convection/en/abbildungen/quiz_backofentuer.svg",
          "alt": "Oven door with an area of 0.3 square metres; outer surface 55 degrees Celsius, kitchen air 20 degrees Celsius, heat transfer coefficient 10 watts per square metre and kelvin."
        },
        "nachlesen": [
          "CONV-H06",
          "CONV-H09"
        ],
        "text": "Imagine the outside of an oven door: 0.3 m² in area and at 55 °C. The air in the kitchen is at 20 °C, and $\\alpha = 10\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2 \\cdot \\mathrm{K}}$. What is the heat flow rate from the door to the kitchen air?",
        "options": [
          "105 W",
          "350 W",
          "165 W",
          "1.05 W"
        ],
        "why": [
          "$\\dot Q = \\alpha \\cdot A \\cdot (T_\\mathrm{W} - T_\\infty) = 10 \\cdot 0.3 \\cdot (55 - 20)\\ \\mathrm{W} = 105\\ \\mathrm{W}$. Further reading: Fundamentals (Newton's law of cooling, example).",
          "350 is the heat flux in $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$. To get the heat flow rate, you still have to multiply by the area of 0.3 m².",
          "Here the temperature of the door was used instead of the temperature difference. What matters is the difference between the door and the air: 35 K.",
          "Here the result was divided by $\\alpha$ instead of multiplied by it. A larger $\\alpha$ means that more heat is transferred, not less."
        ],
        "correct": 0,
        "fehlvorstellungen": [
          null,
          "rate_vs_flux",
          "absolute_vs_difference",
          "newton_formula"
        ]
      },
      {
        "id": "CONV-Q04",
        "kind": "Predicting",
        "source": "Beleg im Projekt",
        "nachlesen": [
          "CONV-H06",
          "CONV-H21",
          "CONV-EX02",
          "CONV-EX03"
        ],
        "text": "Imagine two plates of the same size, both with the same $\\alpha$, in an air stream at 70 °C. Plate A is heated to 90 °C, plate B is cooled to 40 °C. Which statement is correct?",
        "options": [
          "A transfers more heat than B, because A has the higher temperature.",
          "Both release heat to the air, but B releases less, because it is colder.",
          "Both transfer the same amount of heat, because $\\alpha$ and the area are the same.",
          "B absorbs heat from the air, and more of it than A releases to the air."
        ],
        "why": [
          "What matters is not how warm a plate is, but its difference from the air: $+20\\ \\mathrm{K}$ for A and $-30\\ \\mathrm{K}$ for B. In magnitude, it is larger for B.",
          "Heat is transferred from hot to cold. B is colder than the air, so B absorbs heat from the air.",
          "The heat flow rate also depends on the temperature difference: $\\dot Q = \\alpha \\cdot A \\cdot (T_\\mathrm{W} - T_\\infty)$. It is $+20\\ \\mathrm{K}$ for A and $-30\\ \\mathrm{K}$ for B.",
          "For A, $T_\\mathrm{W} - T_\\infty = 20\\ \\mathrm{K}$, so A releases heat. For B, $T_\\mathrm{W} - T_\\infty = -30\\ \\mathrm{K}$: $\\dot Q$ is negative, so B absorbs heat, and 1.5 times as much. Further reading: Fundamentals (Newton's law of cooling); key point 2; Experiment 2."
        ],
        "correct": 3,
        "fehlvorstellungen": [
          "absolute_vs_difference",
          "direction",
          "absolute_vs_difference",
          null
        ]
      },
      {
        "id": "CONV-Q05",
        "kind": "Understanding",
        "source": "Beleg im Projekt",
        "bild": {
          "src": "02_convection/en/abbildungen/quiz_kuehlkoerper.svg",
          "alt": "Heat sink: several straight fins on a base plate at 80 degrees Celsius; air at 20 degrees Celsius flows between the fins."
        },
        "nachlesen": [
          "CONV-H10",
          "CONV-H11",
          "CONV-H12"
        ],
        "text": "Imagine a heat sink: aluminium fins sit on a base plate at 80 °C, and air at 20 °C flows between them (see sketch). Which statement about the fins is correct?",
        "options": [
          "On average, a fin is colder than the base plate it sits on.",
          "Even an ideal fin with $\\lambda \\to \\infty$ would have a fin efficiency below 1.",
          "Fins that conduct heat poorly would be better, because a larger temperature difference develops in them.",
          "Like an efficiency, the fin effectiveness is at most 1."
        ],
        "why": [
          "Inside the fin, heat is transported by conduction from the base towards the tip and released to the air over the surface. According to Fourier's law, conduction requires a temperature gradient: the temperature decreases from the base to the tip, and the fin becomes colder towards its tip. Only an ideal fin ($\\lambda \\to \\infty$) would be as warm as its base everywhere. Further reading: Fundamentals (fins); In depth (fin effectiveness and fin efficiency).",
          "The ideal fin conducts heat infinitely well and is as warm as its base everywhere. That is why its fin efficiency is exactly 1; every real fin is compared with it.",
          "In a poorly conducting fin, the temperature drops steeply; its outer part is hardly warmer than the air and releases little heat. For the heat flow rate, what matters is the difference between the fin and the air, not the difference between the base and the tip.",
          "The fin effectiveness compares the heat flow rate of the fin with that of the wall without the fin over the area $A_\\mathrm{c}$. It is not an efficiency: with the default values of the \"With a fin\" simulation, it is 50.2."
        ],
        "correct": 0,
        "fehlvorstellungen": [
          null,
          "effectiveness_vs_efficiency",
          "fin_material",
          "effectiveness_vs_efficiency"
        ]
      },
      {
        "id": "CONV-Q06",
        "kind": "Predicting",
        "source": "Beleg im Projekt",
        "bild": {
          "src": "02_convection/en/abbildungen/quiz_rippen_laenge.svg",
          "alt": "Two fins on a wall at 80 degrees Celsius: fin A is 30 millimetres long, fin B 60 millimetres; air at 20 degrees Celsius flows past both."
        },
        "nachlesen": [
          "CONV-H10",
          "CONV-H21",
          "CONV-EX05"
        ],
        "text": "Imagine two aluminium fins that differ only in length: fin A is 30 mm long, fin B 60 mm. Both sit on the same wall at 80 °C, and air at 20 °C flows past them. Which statement is correct for fin B compared with fin A?",
        "options": [
          "It releases twice as much heat, and its tip is as warm as that of A.",
          "It releases twice as much heat, and its tip is colder than that of A.",
          "It releases more heat, but not twice as much, and its tip is colder than that of A.",
          "It releases more heat, but not twice as much, and its tip is as warm as that of A."
        ],
        "why": [
          "That would only be true if both fins were as warm as the wall everywhere. But the fin becomes colder towards its tip: the additional piece of B is colder than the first 30 mm and releases less heat.",
          "The tip is indeed colder. That is exactly why the additional piece releases less heat than the first 30 mm, and the heat flow rate does not double.",
          "Along the longer path, the fin releases more heat, and the temperature drops further towards the tip. The additional piece is colder than the first 30 mm and releases less heat. With the other default values of the \"With a fin\" simulation: 3.45 W instead of 1.96 W, tip at 67.4 °C instead of 76.3 °C. Further reading: Fundamentals (fins); key point 3; Experiment 5.",
          "The heat flow rate is right. But the tip of B is colder: along the longer path, the fin releases more heat, and the temperature drops further."
        ],
        "correct": 2,
        "fehlvorstellungen": [
          "fin_linear",
          "fin_linear",
          null,
          "fin_temperature"
        ]
      },
      {
        "id": "CONV-Q07",
        "kind": "Predicting",
        "source": "Beleg im Projekt",
        "nachlesen": [
          "CONV-H11",
          "CONV-H21",
          "CONV-EX06"
        ],
        "text": "Imagine the same aluminium fin, once in air with $\\alpha = 25\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2 \\cdot \\mathrm{K}}$ and once in water without an imposed flow, with $\\alpha = 200\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2 \\cdot \\mathrm{K}}$. In both cases, the base is at 80 °C and the fluid at 20 °C. Where is the fin more worthwhile, judged by its fin effectiveness?",
        "options": [
          "In water, because the fin releases more heat there than in air.",
          "In air, because there it multiplies the heat flow rate of the wall by a larger factor.",
          "In water, because the large $\\alpha$ keeps the fin warm all the way to its tip.",
          "Equally in both, because the fin effectiveness depends only on the material and the dimensions."
        ],
        "why": [
          "In water, the fin does release more heat (14.87 W instead of 3.01 W), but so does the wall without the fin (0.48 W instead of 0.06 W). Whether the fin is worthwhile is shown by this comparison, i.e. by the fin effectiveness: 31.0 in water, 50.2 in air.",
          "The fin effectiveness compares the heat flow rate of the fin with that of the wall without the fin over the same area. With the other default values of the \"With a fin\" simulation, it is 50.2 in air and 31.0 in water: the larger $\\alpha$, the smaller the effectiveness. Further reading: In depth (effectiveness); key point 4; Experiment 6.",
          "A large $\\alpha$ cools the fin more strongly, and its temperature drops faster towards the tip. With the default values, the tip is only at 41.5 °C in water, compared with 70.7 °C in air.",
          "The effectiveness also depends on $\\alpha$. With the default values, it drops from 50.2 in air to 31.0 in water."
        ],
        "correct": 1,
        "fehlvorstellungen": [
          "fin_alpha",
          null,
          "fin_temperature",
          "fin_alpha"
        ]
      },
      {
        "id": "CONV-Q08",
        "kind": "Model limits",
        "source": "Beleg im Projekt",
        "nachlesen": [
          "CONV-H16",
          "CONV-H07"
        ],
        "text": "Imagine you want to reproduce the following four situations with the simulations. Which one cannot be reproduced directly with either of the two simulations?",
        "options": [
          "A plate with an area of 0.5 m² at 60 °C in air at 20 °C, for which $\\alpha = 10\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2 \\cdot \\mathrm{K}}$ is known.",
          "A 100 mm long copper fin on a wall at 90 °C, in air at 25 °C with $\\alpha = 40\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2 \\cdot \\mathrm{K}}$.",
          "A 0.2 m² plate at 80 °C in air at 20 °C; of the air, only the velocity ($5\\ \\frac{\\mathrm{m}}{\\mathrm{s}}$) and the properties are known.",
          "A 40 mm long stainless steel fin on a wall at 60 °C, in air at 20 °C with $\\alpha = 150\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2 \\cdot \\mathrm{K}}$."
        ],
        "why": [
          "This is a case for the \"Without a fin\" simulation: $\\alpha$, the area and both temperatures can be set there.",
          "This is a case for the \"With a fin\" simulation: for copper, you set $\\lambda$ to about 400 $\\frac{\\mathrm{W}}{\\mathrm{m} \\cdot \\mathrm{K}}$; the length, $\\alpha$ and both temperatures can also be set.",
          "Both simulations need $\\alpha$ as an input; they do not calculate $\\alpha$ from the velocity and the fluid properties. In the lecture, you would first determine the Nusselt number for this, using an equation from the formula sheet. Further reading: Physical problem (assumptions); Fundamentals (heat transfer coefficient).",
          "This is also a case for the \"With a fin\" simulation: for stainless steel, you set $\\lambda$ to about 15 $\\frac{\\mathrm{W}}{\\mathrm{m} \\cdot \\mathrm{K}}$; the length, $\\alpha$ and both temperatures can also be set."
        ],
        "correct": 2,
        "fehlvorstellungen": [
          "model_limits",
          "model_limits",
          null,
          "model_limits"
        ]
      }
    ],
    "version": 156196291427937,
    "sourceVersion": "1.1"
  },
  "fallbacks": []
}};
