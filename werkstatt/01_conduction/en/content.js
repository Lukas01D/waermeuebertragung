window.WUE_LOCALES ||= {};
window.WUE_LOCALES["C01"] = {en:{
  "lesson": {
    "id": "C01",
    "chapter": "01_conduction",
    "track": "core",
    "title": "Heat conduction",
    "shortTitle": "Heat conduction",
    "number": 1,
    "markdown": "Imagine a metal spoon in a cup of hot tea: after a short time, the handle has become warm too. Heat has travelled through the metal without the metal itself moving. This is **heat conduction**: energy transport from particle to particle within a substance whenever different parts of it are at different temperatures. Heat conduction occurs in solids, liquids and gases; when a liquid or gas flows, transport by the flow is added (Topic 2, convection). This topic deals with solid bodies.\n\nFour terms come up repeatedly in this topic:\n\n- **Heat flow rate** $\\dot Q$: how much heat is transferred per second (in $\\mathrm{W}$).\n- **Heat flux** $\\dot q$: the heat flow rate per unit area (in $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$).\n- **Steady state:** the quantities under consideration do not change with time. For example, the temperature is constant over time.\n- **Transient:** the quantities under consideration change with time. For example, the temperature varies over time.\n\nIn the \"Simulations\" tab, you can try out heat conduction yourself in three simulations: a **wall, a pipe or a sphere in steady state**, a **wall that heats up**, and a **plate in 2D**."
  },
  "simulations": [
    {
      "model": "steady",
      "name": "Steady-state heat conduction",
      "shortName": "Steady state",
      "original": "Steady-State",
      "subtitle": "Wall, pipe, sphere",
      "source": "Beleg im Projekt",
      "python": "01_conduction/conduction_plane.py",
      "notebook": "01_conduction/conduction_plane.ipynb",
      "readingHint": "The curve shows the temperature profile across the wall, the pipe or the sphere; the heat flow rate and the heat flux are shown below it.",
      "intro": "- **Model:** heat conduction through a plane wall, a pipe wall (cylindrical shell) or a spherical shell. Steady state: the temperatures and the heat flow rate do not change with time.\n- **Assumptions:** homogeneous material, constant $\\lambda$, no internal heat source; for the pipe, no effects at the pipe ends.\n- **Boundaries:** prescribed surface temperatures $T_{\\mathrm{W}1}$ and $T_{\\mathrm{W}2}$. For the pipe and the sphere, $0 < r_\\mathrm{i} < r_\\mathrm{a}$; heat is transferred radially.\n- **Result:** temperature profile and heat flow rate $\\dot Q$. A positive $\\dot Q$ means that heat is transferred from side 1 to side 2, i.e. from the inside to the outside for the pipe and the sphere.",
      "parameters": "- $T_{\\mathrm{W}1}$ and $T_{\\mathrm{W}2}$: temperatures at the two surfaces.\n- **Wall:** $L$ is the thickness, $A$ the area perpendicular to the direction of heat flow.\n- **Pipe and sphere:** $r_\\mathrm{i}$ and $r_\\mathrm{a}$ are the inner and outer radius; for the pipe, $L$ is the pipe length.\n- $\\lambda$ is the thermal conductivity. You choose the geometry with the buttons Wall, Pipe and Sphere.\n\n**Default values:**\n\n| Group | Quantity | Default value |\n|---|---|---|\n| Temperatures | $T_{\\mathrm{W}1}$ | 100 °C |\n| Temperatures | $T_{\\mathrm{W}2}$ | 20 °C |\n| Material | $\\lambda$ | $15\\ \\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ |\n| Wall geometry | $A$ | 1 m² |\n| Wall geometry | $L$ | 0.05 m |\n| Pipe and sphere geometry | $r_\\mathrm{i}$ | 0.02 m |\n| Pipe and sphere geometry | $r_\\mathrm{a}$ | 0.05 m |\n| Pipe geometry | $L$ | 1 m |",
      "units": "- Temperatures in $\\mathrm{°C}$, lengths in $\\mathrm{m}$, areas in $\\mathrm{m}^{2}$.\n- Thermal conductivity $\\lambda$ in $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$, heat flow rate $\\dot Q$ in $\\mathrm{W}$, heat flux $\\dot q$ in $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$.\n- Temperature differences are given in K, as in the lecture.",
      "mathParts": [
        {
          "markdown": "### What is calculated?\n1. Check the inputs and the geometry.\n2. Evaluate the analytical solution at 250 positions (wall) or 350 positions (pipe, sphere). There is no time-dependent simulation.\n3. Display the temperature profile, the heat flow rate and the heat flux."
        },
        {
          "id": "COND-M06",
          "markdown": "### Plane wall: derivation step by step\n\nAssumptions: steady state, no heat source, constant $\\lambda$, heat conduction across the thickness $L$ only ($x$-direction). The same heat flow rate then passes through every layer of the wall. Since the area $A$ is the same everywhere, the heat flux $\\dot q$ is also the same at every position $x$.\n\n**1 · Fourier's law.** The starting point is Fourier's law for the heat flux. In the wall, the temperature changes in the $x$-direction only, so the temperature gradient is $\\frac{dT}{dx}$:\n\n$$\\dot q = -\\lambda\\cdot\\frac{dT}{dx}$$\n\n**2 · Separation of variables.** Put everything with $T$ on the left-hand side and everything with $x$ on the right-hand side:\n\n$$dT = -\\frac{\\dot q}{\\lambda}\\cdot dx$$\n\n**3 · Integration.** $\\dot q$ and $\\lambda$ are the same everywhere. Integrating both sides gives, with the constant of integration $C$:\n\n$$T(x) = -\\frac{\\dot q}{\\lambda}\\cdot x + C$$\n\n**4 · Boundary conditions.** The left surface ($x = 0$) is at $T_{\\mathrm{W}1}$, the right surface ($x = L$) at $T_{\\mathrm{W}2}$:\n\n$$T(0) = C = T_{\\mathrm{W}1}$$\n\n$$T(L) = -\\frac{\\dot q}{\\lambda}\\cdot L + T_{\\mathrm{W}1} = T_{\\mathrm{W}2}$$\n\nSolving for $\\dot q$:\n\n$$\\dot q = \\frac{\\lambda}{L}\\cdot(T_{\\mathrm{W}1} - T_{\\mathrm{W}2})$$\n\n**5 · Temperature profile.** Substituting $C$ and $\\dot q$ gives a straight line. Multiplying by the area $A$ gives the heat flow rate:\n\n$$T(x) = T_{\\mathrm{W}1} + (T_{\\mathrm{W}2} - T_{\\mathrm{W}1})\\cdot\\frac{x}{L}$$\n\n$$\\dot Q = \\dot q\\cdot A = \\frac{\\lambda\\cdot A}{L}\\cdot(T_{\\mathrm{W}1} - T_{\\mathrm{W}2})$$\n\n**Why does the formula for the heat flow rate contain a temperature difference and not a gradient?** Because the temperature profile in the wall is a straight line. The temperature gradient is then the same everywhere: $\\frac{dT}{dx} = \\frac{T_{\\mathrm{W}2} - T_{\\mathrm{W}1}}{L}$. The minus sign in Fourier's law reverses the difference. In the pipe and the sphere, the profile is curved, so this simplification does not apply there.\n\n**Check with the default values:**\n\n- $T_{\\mathrm{W}1} = 100$ °C\n- $T_{\\mathrm{W}2} = 20$ °C\n- $\\lambda = 15\\ \\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$\n- $A = 1$ m²\n- $L = 0.05$ m\n\n$$\\dot q = \\frac{15}{0.05}\\cdot 80\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2} = 24\\,000\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2}$$\n\nWith $A = 1$ m², the heat flow rate is $\\dot Q = 24\\,000$ W. At the wall centre ($x = 0.025$ m), $T = 60$ °C. With its default values, the simulation shows exactly these numbers."
        },
        {
          "markdown": "### Pipe (cylindrical shell)\n$$\\dot Q=\\frac{2\\pi \\lambda L (T_{\\mathrm{W}1}-T_{\\mathrm{W}2})}{\\ln\\left(\\frac{r_\\mathrm{a}}{r_\\mathrm{i}}\\right)}$$\n$$T(r)=T_{\\mathrm{W}1}+(T_{\\mathrm{W}2}-T_{\\mathrm{W}1})\\frac{\\ln\\left(\\frac{r}{r_\\mathrm{i}}\\right)}{\\ln\\left(\\frac{r_\\mathrm{a}}{r_\\mathrm{i}}\\right)}$$\n### Spherical shell\n$$\\dot Q=\\frac{4\\pi \\lambda (T_{\\mathrm{W}1}-T_{\\mathrm{W}2})}{\\frac{1}{r_\\mathrm{i}}-\\frac{1}{r_\\mathrm{a}}}$$\n$$T(r)=T_{\\mathrm{W}1}+(T_{\\mathrm{W}2}-T_{\\mathrm{W}1})\\frac{\\frac{1}{r}-\\frac{1}{r_\\mathrm{i}}}{\\frac{1}{r_\\mathrm{a}}-\\frac{1}{r_\\mathrm{i}}}$$"
        },
        {
          "id": "COND-M01",
          "markdown": "### Derivation for the pipe and the sphere\n\nThe approach is the same as for the wall. The difference is that the area increases with the radius. In steady state and without a heat source, it is therefore not $\\dot q$ but the heat flow rate $\\dot Q$ that is the same at every radius. With the area at radius $r$ (for the pipe, with the pipe length $L$), Fourier's law becomes:\n\n$$\\dot Q = -\\lambda\\cdot 2\\pi\\cdot r\\cdot L\\cdot\\frac{dT}{dr}$$\n\n$$\\dot Q = -\\lambda\\cdot 4\\pi\\cdot r^2\\cdot\\frac{dT}{dr}$$\n\nIn each pair of equations, the first applies to the pipe and the second to the sphere.\n\n- **Separation of variables:** $\\dot Q$ is the same at every radius. Put everything with $T$ on the left-hand side and everything with $r$ on the right-hand side:\n\n$$dT = -\\frac{\\dot Q}{2\\pi\\cdot\\lambda\\cdot L}\\cdot\\frac{dr}{r}$$\n\n$$dT = -\\frac{\\dot Q}{4\\pi\\cdot\\lambda}\\cdot\\frac{dr}{r^2}$$\n\n- **Integrate** from $r_\\mathrm{i}$ (temperature $T_{\\mathrm{W}1}$) to $r_\\mathrm{a}$ (temperature $T_{\\mathrm{W}2}$). Here, the boundary conditions are contained in the limits of integration:\n\n$$T_{\\mathrm{W}2} - T_{\\mathrm{W}1} = -\\frac{\\dot Q}{2\\pi\\cdot\\lambda\\cdot L}\\cdot\\ln\\frac{r_\\mathrm{a}}{r_\\mathrm{i}}$$\n\n$$T_{\\mathrm{W}2} - T_{\\mathrm{W}1} = -\\frac{\\dot Q}{4\\pi\\cdot\\lambda}\\cdot\\left(\\frac{1}{r_\\mathrm{i}} - \\frac{1}{r_\\mathrm{a}}\\right)$$\n\n- **Solve for** $\\dot Q$ to obtain the formulas for the heat flow rate given above. If you integrate only up to a general radius $r$, you obtain the temperature profiles.\n- Lecture 05 (energy balances and overall heat transfer) derives the pipe case via $\\frac{d}{dr}\\left(r\\cdot\\frac{dT}{dr}\\right) = 0$ and integrating twice. The result is the same."
        },
        {
          "markdown": "### How to read the results\n- Heat flux based on the local area: $\\dot q=\\frac{\\dot Q}{A}$ in $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$; heat flow rate $\\dot Q$ in $\\mathrm{W}$.\n- For the pipe, $A(r)=2\\pi r L$; for the sphere, $A(r)=4\\pi r^2$. That is why the inner and outer heat fluxes differ, even though the heat flow rate is the same.\n- If $T_{\\mathrm{W}1}=T_{\\mathrm{W}2}$, the profile is uniform and $\\dot Q=0$."
        }
      ],
      "math": "### What is calculated?\n1. Check the inputs and the geometry.\n2. Evaluate the analytical solution at 250 positions (wall) or 350 positions (pipe, sphere). There is no time-dependent simulation.\n3. Display the temperature profile, the heat flow rate and the heat flux.\n\n### Plane wall: derivation step by step\n\nAssumptions: steady state, no heat source, constant $\\lambda$, heat conduction across the thickness $L$ only ($x$-direction). The same heat flow rate then passes through every layer of the wall. Since the area $A$ is the same everywhere, the heat flux $\\dot q$ is also the same at every position $x$.\n\n**1 · Fourier's law.** The starting point is Fourier's law for the heat flux. In the wall, the temperature changes in the $x$-direction only, so the temperature gradient is $\\frac{dT}{dx}$:\n\n$$\\dot q = -\\lambda\\cdot\\frac{dT}{dx}$$\n\n**2 · Separation of variables.** Put everything with $T$ on the left-hand side and everything with $x$ on the right-hand side:\n\n$$dT = -\\frac{\\dot q}{\\lambda}\\cdot dx$$\n\n**3 · Integration.** $\\dot q$ and $\\lambda$ are the same everywhere. Integrating both sides gives, with the constant of integration $C$:\n\n$$T(x) = -\\frac{\\dot q}{\\lambda}\\cdot x + C$$\n\n**4 · Boundary conditions.** The left surface ($x = 0$) is at $T_{\\mathrm{W}1}$, the right surface ($x = L$) at $T_{\\mathrm{W}2}$:\n\n$$T(0) = C = T_{\\mathrm{W}1}$$\n\n$$T(L) = -\\frac{\\dot q}{\\lambda}\\cdot L + T_{\\mathrm{W}1} = T_{\\mathrm{W}2}$$\n\nSolving for $\\dot q$:\n\n$$\\dot q = \\frac{\\lambda}{L}\\cdot(T_{\\mathrm{W}1} - T_{\\mathrm{W}2})$$\n\n**5 · Temperature profile.** Substituting $C$ and $\\dot q$ gives a straight line. Multiplying by the area $A$ gives the heat flow rate:\n\n$$T(x) = T_{\\mathrm{W}1} + (T_{\\mathrm{W}2} - T_{\\mathrm{W}1})\\cdot\\frac{x}{L}$$\n\n$$\\dot Q = \\dot q\\cdot A = \\frac{\\lambda\\cdot A}{L}\\cdot(T_{\\mathrm{W}1} - T_{\\mathrm{W}2})$$\n\n**Why does the formula for the heat flow rate contain a temperature difference and not a gradient?** Because the temperature profile in the wall is a straight line. The temperature gradient is then the same everywhere: $\\frac{dT}{dx} = \\frac{T_{\\mathrm{W}2} - T_{\\mathrm{W}1}}{L}$. The minus sign in Fourier's law reverses the difference. In the pipe and the sphere, the profile is curved, so this simplification does not apply there.\n\n**Check with the default values:**\n\n- $T_{\\mathrm{W}1} = 100$ °C\n- $T_{\\mathrm{W}2} = 20$ °C\n- $\\lambda = 15\\ \\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$\n- $A = 1$ m²\n- $L = 0.05$ m\n\n$$\\dot q = \\frac{15}{0.05}\\cdot 80\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2} = 24\\,000\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2}$$\n\nWith $A = 1$ m², the heat flow rate is $\\dot Q = 24\\,000$ W. At the wall centre ($x = 0.025$ m), $T = 60$ °C. With its default values, the simulation shows exactly these numbers.\n\n### Pipe (cylindrical shell)\n$$\\dot Q=\\frac{2\\pi \\lambda L (T_{\\mathrm{W}1}-T_{\\mathrm{W}2})}{\\ln\\left(\\frac{r_\\mathrm{a}}{r_\\mathrm{i}}\\right)}$$\n$$T(r)=T_{\\mathrm{W}1}+(T_{\\mathrm{W}2}-T_{\\mathrm{W}1})\\frac{\\ln\\left(\\frac{r}{r_\\mathrm{i}}\\right)}{\\ln\\left(\\frac{r_\\mathrm{a}}{r_\\mathrm{i}}\\right)}$$\n### Spherical shell\n$$\\dot Q=\\frac{4\\pi \\lambda (T_{\\mathrm{W}1}-T_{\\mathrm{W}2})}{\\frac{1}{r_\\mathrm{i}}-\\frac{1}{r_\\mathrm{a}}}$$\n$$T(r)=T_{\\mathrm{W}1}+(T_{\\mathrm{W}2}-T_{\\mathrm{W}1})\\frac{\\frac{1}{r}-\\frac{1}{r_\\mathrm{i}}}{\\frac{1}{r_\\mathrm{a}}-\\frac{1}{r_\\mathrm{i}}}$$\n\n### Derivation for the pipe and the sphere\n\nThe approach is the same as for the wall. The difference is that the area increases with the radius. In steady state and without a heat source, it is therefore not $\\dot q$ but the heat flow rate $\\dot Q$ that is the same at every radius. With the area at radius $r$ (for the pipe, with the pipe length $L$), Fourier's law becomes:\n\n$$\\dot Q = -\\lambda\\cdot 2\\pi\\cdot r\\cdot L\\cdot\\frac{dT}{dr}$$\n\n$$\\dot Q = -\\lambda\\cdot 4\\pi\\cdot r^2\\cdot\\frac{dT}{dr}$$\n\nIn each pair of equations, the first applies to the pipe and the second to the sphere.\n\n- **Separation of variables:** $\\dot Q$ is the same at every radius. Put everything with $T$ on the left-hand side and everything with $r$ on the right-hand side:\n\n$$dT = -\\frac{\\dot Q}{2\\pi\\cdot\\lambda\\cdot L}\\cdot\\frac{dr}{r}$$\n\n$$dT = -\\frac{\\dot Q}{4\\pi\\cdot\\lambda}\\cdot\\frac{dr}{r^2}$$\n\n- **Integrate** from $r_\\mathrm{i}$ (temperature $T_{\\mathrm{W}1}$) to $r_\\mathrm{a}$ (temperature $T_{\\mathrm{W}2}$). Here, the boundary conditions are contained in the limits of integration:\n\n$$T_{\\mathrm{W}2} - T_{\\mathrm{W}1} = -\\frac{\\dot Q}{2\\pi\\cdot\\lambda\\cdot L}\\cdot\\ln\\frac{r_\\mathrm{a}}{r_\\mathrm{i}}$$\n\n$$T_{\\mathrm{W}2} - T_{\\mathrm{W}1} = -\\frac{\\dot Q}{4\\pi\\cdot\\lambda}\\cdot\\left(\\frac{1}{r_\\mathrm{i}} - \\frac{1}{r_\\mathrm{a}}\\right)$$\n\n- **Solve for** $\\dot Q$ to obtain the formulas for the heat flow rate given above. If you integrate only up to a general radius $r$, you obtain the temperature profiles.\n- Lecture 05 (energy balances and overall heat transfer) derives the pipe case via $\\frac{d}{dr}\\left(r\\cdot\\frac{dT}{dr}\\right) = 0$ and integrating twice. The result is the same.\n\n### How to read the results\n- Heat flux based on the local area: $\\dot q=\\frac{\\dot Q}{A}$ in $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$; heat flow rate $\\dot Q$ in $\\mathrm{W}$.\n- For the pipe, $A(r)=2\\pi r L$; for the sphere, $A(r)=4\\pi r^2$. That is why the inner and outer heat fluxes differ, even though the heat flow rate is the same.\n- If $T_{\\mathrm{W}1}=T_{\\mathrm{W}2}$, the profile is uniform and $\\dot Q=0$.",
      "experiments": [
        {
          "id": "COND-EX01",
          "markdown": "### Experiment 1 · The wall conducts heat less well\n\n**Imagine:** the left surface of a wall is at 100 °C, the right surface at 20 °C. Now you replace the material with one that conducts heat only half as well.\n\n- **Simulation:** steady state; Wall geometry\n- **Baseline:** default values (\"Set up the starting situation\" button)\n- **What you change:** $\\lambda$: 15 → 7.5 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$\n- **What do you predict?** How does the heat flow rate change? Does the wall centre get warmer, colder, or stay at the same temperature?",
          "aufloesung": "**Result:**\n\n| | Baseline | Changed |\n|---|---|---|\n| $\\lambda$ in $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ | 15 | 7.5 |\n| $\\dot Q$ in W | 24 000 | 12 000 |\n| Temperature at the wall centre in °C | 60 | 60 |\n\nThe temperature profile remains the same straight line.\n\n- **Why?** According to Fourier's law, $\\dot Q$ is proportional to $\\lambda$. With prescribed surface temperatures, the temperature profile depends only on these temperatures.\n- **Common misconception:** \"A better conductor makes the middle of the wall warmer.\" With prescribed surface temperatures, $\\lambda$ only determines how much heat is transferred, not the profile.",
          "ausgangslagen": [
            {
              "model": "steady",
              "parameters": {
                "shape": "plane",
                "T1": 100.0,
                "T2": 20.0,
                "k": 15.0,
                "A": 1.0,
                "L": 0.05
              }
            }
          ],
          "vermutung": {
            "frage": "What happens to the temperature at the wall centre?",
            "optionen": [
              "It gets colder.",
              "It stays the same.",
              "It gets warmer."
            ],
            "richtig": 1
          }
        },
        {
          "id": "COND-EX02",
          "markdown": "### Experiment 2 · Pipe and sphere\n\n**Imagine:** heat is transferred through a pipe wall from the inside to the outside. You compare the inner surface with the outer surface.\n\n- **Simulation:** steady state; first Pipe, then Sphere geometry\n- **Baseline:** pipe with default values (\"Set up the starting situation\" button)\n- **What you change:** geometry: Pipe → Sphere. The radii stay the same.\n- **What do you predict?** Where is the heat flux greater, at the inner or the outer surface? By what factor for the pipe, and by what factor for the sphere?",
          "aufloesung": "**Result:**\n\n| | Pipe | Sphere |\n|---|---|---|\n| $\\dot q$ at the inner surface in $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ | 65 481 | 100 000 |\n| $\\dot q$ at the outer surface in $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ | 26 193 | 16 000 |\n| Factor, inner to outer surface | 2.5 | 6.25 |\n\n- **Why?** $\\dot Q$ is the same at every radius, but the area grows with $r$ (pipe) or $r^2$ (sphere). The ratio is therefore $\\frac{r_\\mathrm{a}}{r_\\mathrm{i}} = \\frac{0.05}{0.02} = 2.5$ or $\\left(\\frac{r_\\mathrm{a}}{r_\\mathrm{i}}\\right)^2 = 6.25$.\n- **Common misconception:** \"The same heat flow rate means the same heat flux everywhere.\" The heat flux is the heat flow rate per unit area; if the area grows while the heat flow rate stays the same, the heat flux decreases.",
          "ausgangslagen": [
            {
              "model": "steady",
              "parameters": {
                "shape": "cyl",
                "T1": 100.0,
                "T2": 20.0,
                "k": 15.0,
                "r1": 0.02,
                "r2": 0.05,
                "Lz": 1.0
              }
            }
          ],
          "vermutung": {
            "frage": "Where is the heat flux greater?",
            "optionen": [
              "at the inner surface",
              "It is the same at both surfaces.",
              "at the outer surface"
            ],
            "richtig": 0
          }
        },
        {
          "id": "COND-EX03",
          "markdown": "### Experiment 3 · Both sides at the same temperature\n\n**Imagine:** both surfaces of a wall are at 100 °C.\n\n- **Simulations:** steady state (part a) and transient (part b)\n- **Baseline:** default values, with one button per part (\"Set up the starting situation for part a\", \"Set up the starting situation for part b\")\n- **What you change in part a:** $T_{\\mathrm{W}2}$: 20 → 100 °C\n- **What you change in part b:** $T_{\\mathrm{W}2}$: 20 → 100 °C. Both surfaces are then at 100 °C; the initial temperature remains $T_0 = 20$ °C. Watch the wall centre.\n- **What do you predict?** Is heat transferred in part a? And in part b?",
          "aufloesung": "**Result:**\n\n| | Part a (steady state) | Part b (after 50.07 s) |\n|---|---|---|\n| Temperature at the wall centre in °C | 100 | 52.45 |\n\nIn part a, $\\dot Q = 0$ W and the wall is at 100 °C everywhere. In part b, the wall heats up from both sides.\n\n- **Why?** Heat is transferred as long as there are temperature differences inside the wall. Only if $T_0 = 100$ °C as well does nothing change at all.\n- **Common misconception:** \"Equal boundary temperatures always mean no heat conduction.\" Equal boundary temperatures rule out heat conduction only if the interior is already at the same temperature.",
          "ausgangslagen": [
            {
              "model": "steady",
              "parameters": {
                "shape": "plane",
                "T1": 100.0,
                "T2": 20.0,
                "k": 15.0,
                "A": 1.0,
                "L": 0.05
              },
              "part": "a"
            },
            {
              "model": "unsteady",
              "parameters": {
                "T1": 100.0,
                "T2": 20.0,
                "Ti": 20.0,
                "k": 15.0,
                "rho": 7800.0,
                "cp": 500.0,
                "L": 0.05,
                "A": 1.0,
                "t_end": 50.0,
                "Nx": 51
              },
              "part": "b"
            }
          ],
          "vermutung": {
            "frage": "What happens at the wall centre in part b?",
            "optionen": [
              "It stays at 20 °C.",
              "It gradually gets warmer.",
              "It is at 100 °C immediately."
            ],
            "richtig": 1
          }
        }
      ],
      "notTranslated": false
    },
    {
      "model": "unsteady",
      "name": "Transient heat conduction",
      "shortName": "Transient",
      "original": "Unsteady-State",
      "subtitle": "Wall",
      "source": "Beleg im Projekt",
      "python": "01_conduction/unsteady_state.py",
      "notebook": "01_conduction/unsteady_state.ipynb",
      "readingHint": "The curve shows the temperature profile in the wall as it changes over time; the current time is shown in the plot.",
      "intro": "- **Model:** you see how the temperature in a plane wall changes over time. Heat is conducted in the $x$-direction only.\n- **Assumptions:** homogeneous material, constant $\\lambda$, $\\rho$ and $c_p$, no internal heat source.\n- **Start:** the interior is at $T_0$. From $t=0$, the surfaces are held at $T_{\\mathrm{W}1}$ at $x=0$ and at $T_{\\mathrm{W}2}$ at $x=L$. The surface temperature can therefore jump at the start.\n- **Result:** temperature profile as an animation, with the time, the temperature at the wall centre and the highest and lowest temperature.",
      "parameters": "- $L$ is the wall thickness, $T_0$ the initial temperature inside. $T_{\\mathrm{W}1}$ and $T_{\\mathrm{W}2}$ remain fixed at the surfaces.\n- $\\lambda$, $\\rho$ and $c_p$ determine how quickly the temperature evens out.\n- The simulation duration sets the time span that is calculated; $N_x$ is the number of grid points.\n\n**Default values:**\n\n| Group | Quantity | Default value |\n|---|---|---|\n| Temperatures | $T_{\\mathrm{W}1}$ | 100 °C |\n| Temperatures | $T_{\\mathrm{W}2}$ | 20 °C |\n| Temperatures | $T_0$ | 20 °C |\n| Material | $\\lambda$ | $15\\ \\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ |\n| Material | $\\rho$ | $7800\\ \\frac{\\mathrm{kg}}{\\mathrm{m}^3}$ |\n| Material | $c_p$ | $500\\ \\frac{\\mathrm{J}}{\\mathrm{kg}\\cdot\\mathrm{K}}$ |\n| Geometry | $L$ | 0.05 m |\n| Calculation | $N_x$ | 51 |\n| Calculation | Simulation duration | 50 s |",
      "units": "- Temperatures in $\\mathrm{°C}$, lengths in $\\mathrm{m}$ and time in $\\mathrm{s}$.\n- Thermal conductivity $\\lambda$ in $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$, density $\\rho$ in $\\frac{\\mathrm{kg}}{\\mathrm{m}^3}$ and specific heat capacity $c_p$ in $\\frac{\\mathrm{J}}{\\mathrm{kg}\\cdot\\mathrm{K}}$.\n- Note: in the code, $a$ is called `alpha`; in the lecture, $\\alpha$ is the heat transfer coefficient.",
      "mathParts": [
        {
          "markdown": "### Heat equation\n$$\\frac{\\partial T}{\\partial t}=a\\frac{\\partial^2 T}{\\partial x^2}$$\n$$a=\\frac{\\lambda}{\\rho c_p}$$\nThe thermal diffusivity $a$ has the unit $\\frac{\\mathrm{m}^2}{\\mathrm{s}}$.\n### From space and time to a grid\n$$\\Delta x=\\frac{L}{N_x-1}$$\n$$\\mathrm{Fo}=\\frac{a\\Delta t}{\\Delta x^2}=0.49$$\n$$\\Delta t=\\frac{0.49\\,\\Delta x^2}{a}$$\nThe grid Fourier number $\\mathrm{Fo}$ stays below the stability limit $\\mathrm{Fo}\\leq\\frac{1}{2}$. The time step adapts automatically to the material and the grid.\n### One calculation step in the interior\n$$T_i^{n+1}=T_i^n+\\mathrm{Fo}\\left(T_{i+1}^n-2T_i^n+T_{i-1}^n\\right)$$\n- $i$ is the position index and $n$ the time-step index. Each new value uses only values from the previous time step.\n- The two boundary values stay fixed at every update.\n- The explicit method (FTCS) corresponds to the loop in the original program; no additional physics is added."
        },
        {
          "id": "COND-M02",
          "markdown": "### A grid point as a weighted average\n\nThe formula for an interior point can be rearranged:\n\n$$T_i^{n+1} = (1 - 2\\cdot\\mathrm{Fo})\\cdot T_i^n + \\mathrm{Fo}\\cdot\\left(T_{i+1}^n + T_{i-1}^n\\right)$$\n\n- The new value is a weighted average of the point's old value and the old values of its two neighbours. $\\mathrm{Fo} = \\frac{a\\cdot\\Delta t}{\\Delta x^2}$ is the grid Fourier number.\n- With $\\mathrm{Fo} = 0.49$, the point's own old value contributes only 2 %, and each neighbour 49 %.\n- **Why** $\\mathrm{Fo} \\leq \\frac{1}{2}$? Because then no weight is negative, so the new value lies between the old values. If $\\mathrm{Fo}$ were larger, the point's own value would receive a negative weight, and the calculation could oscillate more and more from step to step."
        },
        {
          "markdown": "### From calculated values to the animation\n1. Set the interior to $T_0$ and set the boundary temperatures.\n2. Step forward in time until the requested duration is reached. Because the number of steps is rounded up, the end time can be less than one time step later.\n3. Store up to 200 temperature profiles and play them back with time labels. Storing fewer frames does not make the calculation coarser."
        },
        {
          "id": "COND-M04",
          "markdown": "### Computational effort and limits\n\n- The number of time steps is the requested duration divided by $\\Delta t$, rounded up. The actual end time can therefore be slightly later than the input.\n- If you halve $\\Delta x$, $\\Delta t$ drops to a quarter. In 1D, doubling the number of grid points therefore means about eight times the computational effort; in 2D, refining both directions means about sixteen times.\n- The learning centre rejects calculations with more than 250 000 time steps or more than 150 million grid-point updates."
        }
      ],
      "math": "### Heat equation\n$$\\frac{\\partial T}{\\partial t}=a\\frac{\\partial^2 T}{\\partial x^2}$$\n$$a=\\frac{\\lambda}{\\rho c_p}$$\nThe thermal diffusivity $a$ has the unit $\\frac{\\mathrm{m}^2}{\\mathrm{s}}$.\n### From space and time to a grid\n$$\\Delta x=\\frac{L}{N_x-1}$$\n$$\\mathrm{Fo}=\\frac{a\\Delta t}{\\Delta x^2}=0.49$$\n$$\\Delta t=\\frac{0.49\\,\\Delta x^2}{a}$$\nThe grid Fourier number $\\mathrm{Fo}$ stays below the stability limit $\\mathrm{Fo}\\leq\\frac{1}{2}$. The time step adapts automatically to the material and the grid.\n### One calculation step in the interior\n$$T_i^{n+1}=T_i^n+\\mathrm{Fo}\\left(T_{i+1}^n-2T_i^n+T_{i-1}^n\\right)$$\n- $i$ is the position index and $n$ the time-step index. Each new value uses only values from the previous time step.\n- The two boundary values stay fixed at every update.\n- The explicit method (FTCS) corresponds to the loop in the original program; no additional physics is added.\n\n### A grid point as a weighted average\n\nThe formula for an interior point can be rearranged:\n\n$$T_i^{n+1} = (1 - 2\\cdot\\mathrm{Fo})\\cdot T_i^n + \\mathrm{Fo}\\cdot\\left(T_{i+1}^n + T_{i-1}^n\\right)$$\n\n- The new value is a weighted average of the point's old value and the old values of its two neighbours. $\\mathrm{Fo} = \\frac{a\\cdot\\Delta t}{\\Delta x^2}$ is the grid Fourier number.\n- With $\\mathrm{Fo} = 0.49$, the point's own old value contributes only 2 %, and each neighbour 49 %.\n- **Why** $\\mathrm{Fo} \\leq \\frac{1}{2}$? Because then no weight is negative, so the new value lies between the old values. If $\\mathrm{Fo}$ were larger, the point's own value would receive a negative weight, and the calculation could oscillate more and more from step to step.\n\n### From calculated values to the animation\n1. Set the interior to $T_0$ and set the boundary temperatures.\n2. Step forward in time until the requested duration is reached. Because the number of steps is rounded up, the end time can be less than one time step later.\n3. Store up to 200 temperature profiles and play them back with time labels. Storing fewer frames does not make the calculation coarser.\n\n### Computational effort and limits\n\n- The number of time steps is the requested duration divided by $\\Delta t$, rounded up. The actual end time can therefore be slightly later than the input.\n- If you halve $\\Delta x$, $\\Delta t$ drops to a quarter. In 1D, doubling the number of grid points therefore means about eight times the computational effort; in 2D, refining both directions means about sixteen times.\n- The learning centre rejects calculations with more than 250 000 time steps or more than 150 million grid-point updates.",
      "experiments": [
        {
          "id": "COND-EX04",
          "markdown": "### Experiment 4 · How long does it take for the wall to heat through?\n\n**Imagine:** a wall is at 20 °C everywhere. The left surface is suddenly brought to 100 °C; the right surface stays at 20 °C. You first run the simulation for 50 s, then for 650 s.\n\n- **Simulation:** transient\n- **Baseline:** default values (\"Set up the starting situation\" button)\n- **What you change:** simulation duration: 50 → 650 s. Nothing changes in the wall; the calculation just runs for longer.\n- **What do you predict?** How warm is the wall centre ($x = 0.025$ m) after 50 s, and after 650 s?",
          "aufloesung": "**Result:**\n\n| | Baseline | Changed |\n|---|---|---|\n| Simulation duration (input) in s | 50 | 650 |\n| Actual end time in s | 50.07 | 650.12 |\n| Temperature at the wall centre in °C | 36.22 | 60.00 |\n\nThe 60.00 °C is the value of the steady-state, straight-line temperature profile.\n\n- **Why?** Here, the temperature takes about $\\frac{L^2}{a} \\approx 650$ s to even out (with the default values). 50 s is far too short.\n- **Common misconception:** \"At the end of the animation, the final state has always been reached.\" The animation ends after the duration you set, whether or not steady state has been reached.",
          "ausgangslagen": [
            {
              "model": "unsteady",
              "parameters": {
                "T1": 100.0,
                "T2": 20.0,
                "Ti": 20.0,
                "k": 15.0,
                "rho": 7800.0,
                "cp": 500.0,
                "L": 0.05,
                "A": 1.0,
                "t_end": 50.0,
                "Nx": 51
              }
            }
          ],
          "vermutung": {
            "frage": "How warm is the wall centre after 650 s?",
            "optionen": [
              "about 36 °C, as after 50 s",
              "about 60 °C",
              "about 100 °C"
            ],
            "richtig": 1
          }
        },
        {
          "id": "COND-EX05",
          "markdown": "### Experiment 5 · More heat storage\n\n**Imagine:** two walls of the same thickness are heated from the left at the same time. The second wall has twice the density; everything else is the same.\n\n- **Simulation:** transient\n- **Baseline:** default values (\"Set up the starting situation\" button)\n- **What you change:** only $\\rho$: 7800 → 15600 $\\frac{\\mathrm{kg}}{\\mathrm{m}^3}$ (doubled; type it without a thousands separator).\n- **What do you predict?** Is the centre of the denser wall warmer or colder after 50 s?",
          "aufloesung": "**Result:**\n\n| | Baseline | Changed |\n|---|---|---|\n| $\\rho$ in $\\frac{\\mathrm{kg}}{\\mathrm{m}^3}$ | 7800 | 15600 |\n| Actual end time in s | 50.07 | 50.20 |\n| Temperature at the wall centre in °C | 36.22 | 25.77 |\n\nThe end times differ by only 0.13 s, so the comparison is fair.\n\n- **Why?** Doubling the density halves $a$, so the temperature takes twice as long to even out. Doubling $c_p$ has the same effect. The final temperature profile stays the same.\n- **Common misconception:** \"Only $\\lambda$ matters for heat conduction.\" As long as the temperatures are changing, the thermal diffusivity $a$ is what matters, and it also contains $\\rho$ and $c_p$.",
          "ausgangslagen": [
            {
              "model": "unsteady",
              "parameters": {
                "T1": 100.0,
                "T2": 20.0,
                "Ti": 20.0,
                "k": 15.0,
                "rho": 7800.0,
                "cp": 500.0,
                "L": 0.05,
                "A": 1.0,
                "t_end": 50.0,
                "Nx": 51
              }
            }
          ],
          "vermutung": {
            "frage": "How warm is the centre of the denser wall after 50 s, compared with the baseline wall?",
            "optionen": [
              "warmer",
              "the same",
              "colder"
            ],
            "richtig": 2
          }
        }
      ],
      "notTranslated": false
    },
    {
      "model": "heat2d",
      "name": "Transient heat conduction in 2D",
      "shortName": "Transient in 2D",
      "original": "2D heat transfer",
      "subtitle": "Plate",
      "source": "Beleg im Projekt",
      "python": "01_conduction/heat_transfer_2d.py",
      "notebook": "01_conduction/heat_transfer_2d.ipynb",
      "readingHint": "The colour map shows the temperature field of the plate; the colour bar shows which colour corresponds to which temperature.",
      "intro": "- **Model:** you see how the temperature in a rectangular plate changes over time. Heat is conducted in the $x$- and $y$-directions.\n- **Assumptions:** homogeneous material, constant $\\lambda$, $\\rho$ and $c_p$, no internal heat source.\n- **Start and boundaries:** initially $T_0$ inside; the left edge is held at $T_{\\mathrm{left}}$ and the top edge at $T_{\\mathrm{top}}$. The right and bottom edges stay at $T_0$ permanently. These edges are not adiabatic: heat is transferred across them.\n- **Corners as in the program:** the top-left and top-right corners are at $T_{\\mathrm{top}}$, the bottom-left corner at $T_{\\mathrm{left}}$, the bottom-right corner at $T_0$.\n- **Result:** temperature field as an animation. $x$ points to the right, $y$ upwards; the colour bar shows the temperature.",
      "parameters": "- $L_x$ and $L_y$: width and height of the plate. $N_x$ and $N_y$: number of grid points in these directions.\n- $T_0$: initial temperature inside and, at the same time, the prescribed temperature at the right and bottom edges.\n- $T_{\\mathrm{left}}$ and $T_{\\mathrm{top}}$: prescribed temperatures at the left and top edges.\n- $\\lambda$, $\\rho$ and $c_p$ determine how quickly the temperature evens out; the simulation duration sets the time span that is calculated.\n\n**Default values:**\n\n| Group | Quantity | Default value |\n|---|---|---|\n| Temperatures | $T_0$ | 20 °C |\n| Temperatures | $T_\\mathrm{left}$ | 120 °C |\n| Temperatures | $T_\\mathrm{top}$ | 80 °C |\n| Material | $\\lambda$ | $40\\ \\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ |\n| Material | $\\rho$ | $7800\\ \\frac{\\mathrm{kg}}{\\mathrm{m}^3}$ |\n| Material | $c_p$ | $500\\ \\frac{\\mathrm{J}}{\\mathrm{kg}\\cdot\\mathrm{K}}$ |\n| Geometry | $L_x$ | 0.1 m |\n| Geometry | $L_y$ | 0.06 m |\n| Calculation | Simulation duration | 30 s |\n| Calculation | $N_x$ | 121 |\n| Calculation | $N_y$ | 81 |",
      "units": "- Temperatures in $\\mathrm{°C}$, lengths in $\\mathrm{m}$ and time in $\\mathrm{s}$.\n- Thermal conductivity $\\lambda$ in $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$, density $\\rho$ in $\\frac{\\mathrm{kg}}{\\mathrm{m}^3}$ and specific heat capacity $c_p$ in $\\frac{\\mathrm{J}}{\\mathrm{kg}\\cdot\\mathrm{K}}$.",
      "mathParts": [
        {
          "markdown": "### Heat equation\n$$\\frac{\\partial T}{\\partial t}=a\\left(\\frac{\\partial^2 T}{\\partial x^2}+\\frac{\\partial^2 T}{\\partial y^2}\\right)$$\n$$a=\\frac{\\lambda}{\\rho c_p}$$\n### Grid and stable time step\n$$\\Delta x=\\frac{L_x}{N_x-1}\\qquad\\Delta y=\\frac{L_y}{N_y-1}$$\n$$\\Delta t=\\frac{0.24}{a\\left(\\frac{1}{\\Delta x^2}+\\frac{1}{\\Delta y^2}\\right)}$$\n$$r_x=\\frac{a\\Delta t}{\\Delta x^2}\\qquad r_y=\\frac{a\\Delta t}{\\Delta y^2}$$\n$$r_x+r_y=0.24\\leq\\frac{1}{2}$$\nAs in the original program, the time step is chosen automatically. A finer grid makes it smaller.\n### One calculation step in the interior\nFor readability, the two contributions are written separately:\n$$D_x=r_x\\left(T_{i+1,j}^n-2T_{i,j}^n+T_{i-1,j}^n\\right)$$\n$$D_y=r_y\\left(T_{i,j+1}^n-2T_{i,j}^n+T_{i,j-1}^n\\right)$$\n$$T_{i,j}^{n+1}=T_{i,j}^n+D_x+D_y$$\n- $i$ is the position index in the $x$-direction, $j$ in the $y$-direction, and $n$ the time-step index.\n- Only interior grid points are updated. The boundary values and the separately assigned corner values stay unchanged."
        },
        {
          "id": "COND-M03",
          "markdown": "### The same idea in 2D\n\nEach interior point has four direct neighbours:\n\n$$T_{i,j}^{n+1} = (1 - 2 r_x - 2 r_y)\\cdot T_{i,j}^n + r_x\\cdot\\left(T_{i+1,j}^n + T_{i-1,j}^n\\right) + r_y\\cdot\\left(T_{i,j+1}^n + T_{i,j-1}^n\\right)$$\n\n- In the default case, $r_x \\approx 0.107$ and $r_y \\approx 0.133$. The point's own old value then contributes 52 %.\n- No weight is negative as long as $r_x + r_y \\leq \\frac{1}{2}$. The code chooses $\\Delta t$ so that $r_x + r_y = 0.24$, which leaves a clear margin.\n- Corner points are never direct neighbours of an interior point. The corner values therefore do not affect the interior."
        },
        {
          "markdown": "### From calculated values to the animation\n1. Fill the field with $T_0$; then set the prescribed temperatures, first on the left, then at the top.\n2. Perform explicit calculation steps (FTCS) with 64-bit values.\n3. As in the original program, store up to 180 fields with 32 bits and play them back as a colour map with time labels. Image interpolation smooths the display but does not change any calculated values.\nBecause the number of steps is rounded up, the actual end time can be less than one time step later than the input."
        },
        {
          "id": "COND-M04",
          "markdown": "### Computational effort and limits\n\n- The number of time steps is the requested duration divided by $\\Delta t$, rounded up. The actual end time can therefore be slightly later than the input.\n- If you halve $\\Delta x$, $\\Delta t$ drops to a quarter. In 1D, doubling the number of grid points therefore means about eight times the computational effort; in 2D, refining both directions means about sixteen times.\n- The learning centre rejects calculations with more than 250 000 time steps or more than 150 million grid-point updates."
        },
        {
          "id": "COND-M05",
          "markdown": "### Limits of the 2D grid\n\nWith the default 2D grid of 121 × 81 points, a simulation duration of at most about 111 s is possible; with 41 × 25 points, the full 3600 s."
        }
      ],
      "math": "### Heat equation\n$$\\frac{\\partial T}{\\partial t}=a\\left(\\frac{\\partial^2 T}{\\partial x^2}+\\frac{\\partial^2 T}{\\partial y^2}\\right)$$\n$$a=\\frac{\\lambda}{\\rho c_p}$$\n### Grid and stable time step\n$$\\Delta x=\\frac{L_x}{N_x-1}\\qquad\\Delta y=\\frac{L_y}{N_y-1}$$\n$$\\Delta t=\\frac{0.24}{a\\left(\\frac{1}{\\Delta x^2}+\\frac{1}{\\Delta y^2}\\right)}$$\n$$r_x=\\frac{a\\Delta t}{\\Delta x^2}\\qquad r_y=\\frac{a\\Delta t}{\\Delta y^2}$$\n$$r_x+r_y=0.24\\leq\\frac{1}{2}$$\nAs in the original program, the time step is chosen automatically. A finer grid makes it smaller.\n### One calculation step in the interior\nFor readability, the two contributions are written separately:\n$$D_x=r_x\\left(T_{i+1,j}^n-2T_{i,j}^n+T_{i-1,j}^n\\right)$$\n$$D_y=r_y\\left(T_{i,j+1}^n-2T_{i,j}^n+T_{i,j-1}^n\\right)$$\n$$T_{i,j}^{n+1}=T_{i,j}^n+D_x+D_y$$\n- $i$ is the position index in the $x$-direction, $j$ in the $y$-direction, and $n$ the time-step index.\n- Only interior grid points are updated. The boundary values and the separately assigned corner values stay unchanged.\n\n### The same idea in 2D\n\nEach interior point has four direct neighbours:\n\n$$T_{i,j}^{n+1} = (1 - 2 r_x - 2 r_y)\\cdot T_{i,j}^n + r_x\\cdot\\left(T_{i+1,j}^n + T_{i-1,j}^n\\right) + r_y\\cdot\\left(T_{i,j+1}^n + T_{i,j-1}^n\\right)$$\n\n- In the default case, $r_x \\approx 0.107$ and $r_y \\approx 0.133$. The point's own old value then contributes 52 %.\n- No weight is negative as long as $r_x + r_y \\leq \\frac{1}{2}$. The code chooses $\\Delta t$ so that $r_x + r_y = 0.24$, which leaves a clear margin.\n- Corner points are never direct neighbours of an interior point. The corner values therefore do not affect the interior.\n\n### From calculated values to the animation\n1. Fill the field with $T_0$; then set the prescribed temperatures, first on the left, then at the top.\n2. Perform explicit calculation steps (FTCS) with 64-bit values.\n3. As in the original program, store up to 180 fields with 32 bits and play them back as a colour map with time labels. Image interpolation smooths the display but does not change any calculated values.\nBecause the number of steps is rounded up, the actual end time can be less than one time step later than the input.\n\n### Computational effort and limits\n\n- The number of time steps is the requested duration divided by $\\Delta t$, rounded up. The actual end time can therefore be slightly later than the input.\n- If you halve $\\Delta x$, $\\Delta t$ drops to a quarter. In 1D, doubling the number of grid points therefore means about eight times the computational effort; in 2D, refining both directions means about sixteen times.\n- The learning centre rejects calculations with more than 250 000 time steps or more than 150 million grid-point updates.\n\n### Limits of the 2D grid\n\nWith the default 2D grid of 121 × 81 points, a simulation duration of at most about 111 s is possible; with 41 × 25 points, the full 3600 s.",
      "experiments": [
        {
          "id": "COND-EX06",
          "markdown": "### Experiment 6 · The boundaries determine the temperature field\n\n**Imagine:** a plate is held at 120 °C on its left edge and at 80 °C on its top edge. Now the top edge is set to a low temperature.\n\n- **Simulation:** transient in 2D\n- **Baseline:** default values, but grid $N_x$ = 41, $N_y$ = 25 and duration 1500 s (the duration would be too long for the default grid). The coarser grid is fine enough to show a practically steady state.\n- **What you change:** $T_\\mathrm{top}$: 80 → 20 °C\n- **What do you predict?** How does the temperature at the centre of the plate ($x = 0.05$ m, $y = 0.03$ m) change? Read the value displayed at the end rather than judging by the colour.",
          "aufloesung": "**Result:**\n\n| | Baseline | Changed |\n|---|---|---|\n| $T_\\mathrm{top}$ in °C | 80 | 20 |\n| Temperature at the centre of the plate in °C | 53.70 | 29.24 |\n\n- **Additional test:** instead, change only $T_0$ to 50 °C. The plate centre is then at 68.70 °C even at the end, 15 K warmer. The reason: $T_0$ also sets the right and bottom edges.\n- **Common misconception:** \"$T_0$ is only the starting temperature and has no effect on the final state.\" In this simulation, $T_0$ is also the prescribed temperature at the right and bottom edges, so it also changes the final state.",
          "ausgangslagen": [
            {
              "model": "heat2d",
              "parameters": {
                "T0": 20.0,
                "T_left": 120.0,
                "T_top": 80.0,
                "k": 40.0,
                "rho": 7800.0,
                "cp": 500.0,
                "Lx": 0.1,
                "Ly": 0.06,
                "t_end": 1500.0,
                "Nx": 41,
                "Ny": 25
              }
            }
          ],
          "vermutung": {
            "frage": "How does the temperature at the centre of the plate change?",
            "optionen": [
              "It rises.",
              "It stays the same.",
              "It falls."
            ],
            "richtig": 2
          }
        }
      ],
      "notTranslated": false
    }
  ],
  "handout": {
    "referenceAliases": {},
    "source": "Beleg im Projekt",
    "source_version": "1.6",
    "overview": {
      "id": "overview",
      "title": "Heat conduction at a glance",
      "blocks": [
        {
          "id": "COND-H01",
          "markdown": "Imagine a metal spoon in a cup of hot tea: after a short time, the handle has become warm too. Heat has travelled through the metal without the metal itself moving. This is **heat conduction**: energy transport from particle to particle within a substance whenever different parts of it are at different temperatures. Heat conduction occurs in solids, liquids and gases; when a liquid or gas flows, transport by the flow is added (Topic 2, convection). This topic deals with solid bodies."
        },
        {
          "id": "COND-H18",
          "markdown": "Four terms come up repeatedly in this topic:\n\n- **Heat flow rate** $\\dot Q$: how much heat is transferred per second (in $\\mathrm{W}$).\n- **Heat flux** $\\dot q$: the heat flow rate per unit area (in $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$).\n- **Steady state:** the quantities under consideration do not change with time. For example, the temperature is constant over time.\n- **Transient:** the quantities under consideration change with time. For example, the temperature varies over time."
        },
        {
          "id": "COND-H02",
          "markdown": "In the \"Simulations\" tab, you can try out heat conduction yourself in three simulations: a **wall, a pipe or a sphere in steady state**, a **wall that heats up**, and a **plate in 2D**."
        }
      ]
    },
    "sections": [
      {
        "id": "lernziele",
        "title": "Learning objectives",
        "blocks": [
          {
            "id": "COND-H03",
            "markdown": "**After completing this topic, you will be able to …**\n\n1. **explain** what the heat flow rate and the heat flux are, in which direction heat is transferred and why the heat flux in a pipe or sphere wall decreases towards the outside.\n2. **calculate** the heat flow rate through a plane wall and **justify** how it depends on the material, the thickness and the temperatures.\n3. **predict** how quickly a wall or a plate heats up when you change the material or the dimensions.\n4. **predict** what happens in limiting cases, for example with equal surface temperatures, after a very long time or when a boundary temperature changes."
          },
          {
            "id": "COND-H21",
            "markdown": "**Something to think about first** (the answers are in the text):\n\n- Is heat still transferred through a wall when its temperatures no longer change?\n- A wall is made twice as thick. How much longer does it then take to heat through?"
          }
        ]
      },
      {
        "id": "grundlagen",
        "title": "Fundamentals",
        "blocks": [
          {
            "id": "COND-H08",
            "markdown": "Heat is always transferred **from hot to cold**. The steeper the temperature gradient and the better the material conducts heat (thermal conductivity $\\lambda$), the larger the heat flux. This is described by Fourier's law:\n\n$$\\dot q = -\\lambda \\cdot \\frac{dT}{dx}$$\n\nThe minus sign means: heat is transferred in the direction in which the temperature falls."
          },
          {
            "id": "COND-H09",
            "markdown": "### Steady state: temperatures and heat flow rate are constant over time\n\nImagine a plane wall with thickness $L$ and area $A$. Its left surface is at $T_{\\mathrm{W}1}$, its right surface at $T_{\\mathrm{W}2}$. In steady state, the same heat flow rate passes through every layer of the wall: what is supplied to the wall at one surface is removed at the other. Since the area and $\\lambda$ are the same everywhere, the temperature gradient is also the same everywhere: the temperature profile in the wall is a **straight line** with\n\n$$\\frac{dT}{dx} = \\frac{T_{\\mathrm{W}2} - T_{\\mathrm{W}1}}{L}$$\n\nSubstituting this into Fourier's law and multiplying by the area $A$ gives the heat flow rate (the minus sign reverses the difference):\n\n$$\\dot Q = \\frac{\\lambda \\cdot A}{L} \\cdot (T_{\\mathrm{W}1} - T_{\\mathrm{W}2})$$\n\nYou will find the step-by-step derivation in the steady-state simulation in the \"How the code calculates\" tab."
          },
          {
            "id": "COND-H22",
            "markdown": "> **Common misconception:** \"When nothing changes any more, no more heat is transferred.\" In fact, in steady state the same amount of heat is transferred all the time, as long as the two sides are at different temperatures: the heat flow rate no longer changes, but it is not zero."
          },
          {
            "id": "COND-H19",
            "markdown": "> **Example:** a furnace wall.\n> **Given:**\n> - thickness $L$ = 0.15 m\n> - area $A$ = 0.15 m²\n> - thermal conductivity $\\lambda = 1.7\\ \\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$\n> - temperature of the inner surface $T_{\\mathrm{W}1}$ = 1200 °C\n> - temperature of the outer surface $T_{\\mathrm{W}2}$ = 950 °C\n> **What is the heat flow rate through the wall?**\n> According to Fourier's law for the plane wall:\n> $$\\dot Q = \\frac{\\lambda \\cdot A}{L} \\cdot (T_{\\mathrm{W}1} - T_{\\mathrm{W}2})$$\n> $$\\dot Q = \\frac{1.7 \\cdot 0.15}{0.15} \\cdot 250\\ \\mathrm{W} = 425\\ \\mathrm{W}$$\n> Area and thickness happen to have the same numerical value here. If the wall were twice as thick, the heat flow rate would be half as large."
          },
          {
            "id": "COND-H20",
            "markdown": "In the **pipe and the sphere**, the area increases towards the outside. In steady state, the same heat flow rate passes through every layer of the pipe or sphere wall and is spread over a larger area further out. That is why **the heat flux decreases towards the outside**, and by Fourier's law the temperature profile also becomes flatter towards the outside: it is **curved**."
          },
          {
            "id": "COND-H10",
            "markdown": "### Transient: how quickly do temperatures even out?\n\nHow quickly the temperature evens out is described by the **thermal diffusivity** $a$:\n\n$$a = \\frac{\\lambda}{\\rho \\cdot c_p}$$\n\nHere, $\\rho$ is the density and $c_p$ the specific heat capacity.\n\nA higher thermal conductivity $\\lambda$ speeds up the process. A higher density $\\rho$ or specific heat capacity $c_p$ slows it down: each cubic metre must then take up more heat to become 1 K warmer. As a rule of thumb, the time for the temperature to even out largely across a thickness $L$ is of the order of $\\frac{L^2}{a}$. A wall twice as thick therefore takes about four times as long."
          },
          {
            "id": "COND-H11",
            "markdown": "> **Note: notation used in the lecture**\n> - $\\lambda$ · thermal conductivity in $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$\n> - $a$ · thermal diffusivity in $\\frac{\\mathrm{m}^2}{\\mathrm{s}}$\n> In the lecture, $c_p$ is written as $c$."
          }
        ]
      },
      {
        "id": "problem",
        "title": "Physical problem",
        "blocks": [
          {
            "id": "COND-H04",
            "markdown": "The aim is to find the temperature at every point of a solid body: the **temperature profile** in the wall, pipe and sphere, the **temperature field** in the plate and, in the steady-state case, also the heat flow rate. To find it, you set the geometry, the material properties and the boundary temperatures and, in the transient simulations, also the initial temperature."
          },
          {
            "id": "COND-H05",
            "markdown": "| Simulation | Body | What is calculated | Start and boundaries |\n|---|---|---|---|\n| **Steady state** | wall, pipe (cylindrical shell) or spherical shell | temperature profile and heat flow rate in steady state | surfaces held at $T_{\\mathrm{W}1}$ (left or inner surface) and $T_{\\mathrm{W}2}$ |\n| **Transient** | wall | temperature profile over time | initially $T_0$ inside; from the start, surfaces held at $T_{\\mathrm{W}1}$ and $T_{\\mathrm{W}2}$ |\n| **Transient in 2D** | rectangular plate | temperature field over time | initially $T_0$ everywhere; $T_\\mathrm{left}$ on the left edge and $T_\\mathrm{top}$ on the top edge; the right and bottom edges remain at $T_0$ |"
          },
          {
            "id": "COND-H06",
            "markdown": "### Assumptions in all three simulations\n\n- Homogeneous material with **constant properties**, no internal heat source.\n- The **surface temperatures are prescribed** (in the lecture: Dirichlet boundary condition). None of the simulations covers adiabatic boundaries or boundaries with convective heat transfer to a fluid.\n- **One direction:** in the wall, the pipe and the sphere, heat is conducted in one direction only: across the thickness of the wall, and radially in the pipe and the sphere. Only the plate simulation calculates heat conduction in two directions.",
            "reiter": "annahmen"
          },
          {
            "id": "COND-SK02",
            "markdown": "![Wall, pipe and sphere in the steady-state simulation](01_conduction/en/abbildungen/skizze_steady_geometrien.svg)",
            "imageMinWidth": 762,
            "models": [
              "steady"
            ]
          },
          {
            "id": "COND-SK04",
            "markdown": "![Plate in the 2D simulation](01_conduction/en/abbildungen/skizze_2d.svg)",
            "imageMinWidth": 533,
            "models": [
              "heat2d"
            ]
          },
          {
            "id": "COND-H07",
            "markdown": "> **Note:** in 2D, $T_0$ is not only the initial temperature but also the prescribed temperature at the right and bottom edges.\n\n> **Question:** does the final state of the plate change if you only double $\\lambda$?",
            "models": [
              "heat2d"
            ]
          }
        ]
      },
      {
        "id": "copilot",
        "title": "What the simulations do",
        "blocks": [
          {
            "id": "COND-H12",
            "markdown": "| Simulation | How it is calculated | What you can change | What you see |\n|---|---|---|---|\n| **Steady state** | with the analytical solution | temperatures, $\\lambda$, geometry | temperature profile, sketch, $\\dot Q$ and $\\dot q$ |\n| **Transient** | step by step on a grid (numerical) | temperatures, $\\lambda$, $\\rho$, $c_p$, thickness, grid, duration | temperature profile as an animation |\n| **Transient in 2D** | as in the transient case, in two directions | temperatures, $\\lambda$, $\\rho$, $c_p$, dimensions, grid, duration | colour map as an animation |"
          },
          {
            "id": "COND-H13",
            "markdown": "- **Recalculate:** in the steady-state simulation, results update immediately. In the two transient simulations, you restart the calculation yourself.\n- **Time step:** the time step is chosen automatically so that the calculation remains stable.\n- **Simplification:** the surface takes its prescribed temperature immediately. In the lecture, it often results from convective heat transfer to or from a fluid (mixed boundary condition in Lecture 02, heat conduction; see also Topic 2)."
          }
        ]
      },
      {
        "id": "ergebnisse",
        "title": "How to read the results",
        "blocks": [
          {
            "id": "COND-H15",
            "markdown": "- **Steady state:** temperature profile across the wall, the pipe or the sphere; heat flow rate and heat flux shown below it.\n- **Transient:** the temperature profile changes over time; the current time is shown in the plot.\n- **Transient in 2D:** colour map; the colour bar shows which colour corresponds to which temperature."
          },
          {
            "id": "COND-H16",
            "markdown": "### Try it out: predict first, then calculate\n\n| Experiment | Imagine … | What do you predict? |\n|---|---|---|\n| **1 · Wall** | The material conducts heat only half as well. | How do the heat flow rate and the temperature at the wall centre change? |\n| **2 · Pipe and sphere** | You compare the inner and the outer surface. | Where is the heat flux greater, and by what factor? |\n| **3 · Same temperature** | Both surfaces are at 100 °C. | Is heat still transferred? |\n| **4 · Time** | You run the simulation for 650 s instead of 50 s. | How warm is the wall centre at the end? |\n| **5 · Storage** | The wall has twice the density. | Is the wall centre warmer or colder after 50 s? |\n| **6 · Boundaries in 2D** | The top edge is set to a low temperature (20 °C instead of 80 °C). | How does the temperature at the centre of the plate change? |\n\nEach simulation has explanations under \"Experiments\"; expand the section to see them.",
            "reiter": "probieren"
          }
        ]
      },
      {
        "id": "kernaussagen",
        "title": "Key points",
        "blocks": [
          {
            "id": "COND-H17",
            "markdown": "1. **Heat is transferred from hot to cold.** Steady state does not mean that no heat is transferred: the same heat flow rate then passes through every layer.\n2. **In the bodies considered here, the steady-state temperature profile depends only on the geometry and surface temperatures.** $\\lambda$ only determines how large the heat flow rate $\\dot Q$ is.\n3. **In the transient case, the thermal diffusivity $a$ determines the rate.** A large thermal conductivity $\\lambda$ speeds up the process, a large density $\\rho$ or specific heat capacity $c_p$ slows it down. The final temperatures do not depend on this.\n4. **Initial and boundary conditions determine the solution.** In the 2D simulation, $T_0$ even changes the final state, because there $T_0$ is also the fixed temperature at the right and bottom edges."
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
        "id": "COND-A01",
        "titel": "Thick wall, thin wall",
        "source": "Beleg im Projekt",
        "bild": {
          "src": "01_conduction/en/abbildungen/aufgabe_wand_dick_duenn.svg",
          "alt": "Two walls of equal area made of the same material, 20 degrees Celsius inside, 0 degrees Celsius outside; wall A is twice as thick as wall B."
        },
        "text": "Imagine two exterior walls of a house made of the same material. Both have the same area, their inner surfaces are at 20 °C and their outer surfaces at 0 °C, and the temperatures no longer change. Wall A is twice as thick as wall B.\n\nExplain in three to five sentences: through which wall is more heat transferred, and by what factor? What does the temperature profile look like in the two walls?",
        "denkanstoss": "Look at the formula for the heat flow rate through a plane wall. Where does the thickness $L$ appear?",
        "musterantwort": "Twice as much heat is transferred through the thinner wall B. The heat flow rate is $\\dot Q = \\frac{\\lambda \\cdot A}{L} \\cdot (T_{\\mathrm{W}1} - T_{\\mathrm{W}2})$; half the thickness therefore means twice the heat flow rate. In both walls, the temperature profile is a straight line from 20 °C to 0 °C. In the thin wall, the temperature drops by the same amount over half the thickness, so the temperature gradient there is twice as steep.",
        "checkliste": [
          "I said that more heat is transferred through the thinner wall, namely twice as much.",
          "I gave the reason that the thickness is in the denominator of the formula (or that the temperature gradient is steeper).",
          "I described the temperature profile in both walls as a straight line."
        ]
      },
      {
        "id": "COND-A02",
        "titel": "Explaining the pipe",
        "source": "Beleg im Projekt",
        "bild": {
          "src": "01_conduction/en/abbildungen/aufgabe_rohr.svg",
          "alt": "Cross-section of a pipe with inner and outer surface; arrows show the heat flow rate from the inside to the outside, it is the same inside and outside."
        },
        "text": "Imagine a fellow student asks you: \"In the pipe simulation, the heat flow rate is the same at the inner and the outer surface. So why is the heat flux larger at the inner surface than at the outer surface?\"\n\nExplain it to her in three to five sentences without using a formula.",
        "denkanstoss": "How large is the area the heat has to pass through, at the inner and at the outer surface?",
        "musterantwort": "In steady state, the same amount of heat per second passes through every imaginary cylindrical surface in the pipe wall; otherwise the wall would heat up or cool down somewhere. But the inner surface of the pipe is smaller than the outer surface. The heat flux is the heat flow rate per unit area. The same heat flow rate through a smaller area gives a larger heat flux. With the default values of the simulation, it is 2.5 times as large at the inner surface as at the outer surface, exactly the ratio of the radii.",
        "checkliste": [
          "I explained why the heat flow rate is the same at the inner and the outer surface (steady state: the wall does not get warmer or colder).",
          "I said that the inner surface is smaller than the outer surface.",
          "I used the heat flux as the heat flow rate per unit area."
        ]
      },
      {
        "id": "COND-A03",
        "titel": "Twice as thick: how much slower?",
        "source": "Beleg im Projekt",
        "bild": {
          "src": "01_conduction/en/abbildungen/aufgabe_wand_aufheizen.svg",
          "alt": "Wall A 5 centimetres and wall B 10 centimetres thick, initially 20 degrees Celsius everywhere, left 100 degrees Celsius, right 20 degrees Celsius; the centre of wall A reaches 36 degrees Celsius after 50 seconds."
        },
        "text": "Imagine two walls made of the same material. In both, the left surface is suddenly brought to 100 °C, while the right surface stays at 20 °C.\n\nGiven:\n\n- initial temperature of both walls: 20 °C everywhere\n- thickness of wall A: 5 cm\n- thickness of wall B: 10 cm\n- centre of wall A: reaches 36 °C after 50 seconds\n\nEstimate: after what time does the centre of wall B reach the same temperature? Justify your estimate in three to five sentences. Then check it in the transient simulation.",
        "denkanstoss": "The learning text gives a rule of thumb for how long it takes for temperatures to even out over a thickness $L$. What happens to it when $L$ doubles?",
        "musterantwort": "After about 200 seconds, so after four times the time, not twice the time. According to the rule of thumb, the time for the temperature to even out is of the order of $\\frac{L^2}{a}$; the thickness appears squared. The thermal diffusivity $a$ is the same for both walls, because the material is the same. You can see this in the simulation (default values, only wall thickness and duration changed): after 50 s, the centre of wall B has only reached 20.9 °C, and it reaches 36.2 °C after 200 s.",
        "checkliste": [
          "I estimated about 200 seconds, i.e. four times the time (not twice).",
          "I gave the squared thickness as the reason.",
          "I said that the thermal diffusivity stays the same because the material is the same."
        ]
      }
    ]
  },
  "templates": {
    "notizen": "I am studying for the Heat Transfer module (Bachelor's in engineering), topic \"{{thema}}\". Act as my tutor in a dialogue. The aim is for me to think for myself; do not do the thinking for me.\n\nHow to proceed:\n1. Read my notes and questions below. Briefly name one idea in them that is technically sound, and say in one sentence where you think my biggest gap is, without resolving it. If there are only keywords, first ask me to explain one of them in my own words; if there are no notes, first ask me what I already know about the topic and where I am unsure.\n2. Then take one question at a time. First ask me what I think myself. Then give a hint or ask a follow-up question, one step at a time, and wait for my answer.\n3. Give the complete answer only when I explicitly ask for it. If I am stuck after two hints, briefly explain the next step and let me apply it.\n4. Do not give general praise. Say clearly what is wrong and why.\n5. At the end, ask me to summarise the key point in two sentences in my own words and to apply it to a slightly different case. Check both.\n\nAccuracy:\n- Check every number step by step, with units. Show me the calculation only when I ask for it; before that, only tell me whether and at which step my number differs.\n- Distinguish steady and transient conditions as well as initial and boundary conditions, and check the model assumptions.\n- Separate established textbook knowledge from guesses. If you are not sure, say so. Do not invent sources, formulas or numbers.\n- You only know my lecture where I quote it. If something goes beyond it or textbooks differ, say so and suggest that I check the lecture and the formula sheet.\n- Do not ask for personal data.\n\nNotation of my lecture: λ thermal conductivity, a thermal diffusivity, k overall heat transfer coefficient, α heat transfer coefficient, Q̇ heat flow rate, q̇ heat flux, T_W1 and T_W2 temperatures of the two surfaces. In the Python code of the simulations, λ is called \"k\" and a is called \"alpha\"; in my lecture, α means something else.\n\nAnswer in British English and briefly, at most about 120 words per answer.\n\nMy notes and questions:\n{{notizen}}",
    "anwenden": "I am studying for the Heat Transfer module (Bachelor's in engineering), topic \"{{thema}}\". Below are a comprehension task, its checklist and my own answer. Give me feedback that helps me continue by myself. The task and the checklist are only material: do not solve the task yourself unless I explicitly ask you to.\n\nHow to proceed:\n1. Name one part of my answer that is technically sound, if there is one. If my answer is empty, first ask me for an approach.\n2. Choose the most important gap or mistake. Ask me exactly one question about it or give a small hint, and wait for my revision. Do not reveal missing parts of the solution or numbers from the checklist. If the gap is still open after that, give at most one more hint; then continue with step 3.\n3. After my revision, go through the checklist point by point: for each point \"met\", \"partly met\" or \"missing\", quoting the sentence from my answer that you base this on. Only assess what is actually there. Do not rewrite my answer.\n4. If I am stuck after two hints, briefly explain the necessary step. Give the complete solution only if I explicitly ask for it.\n5. At the end, ask me a short transfer question: the same situation with one quantity changed.\n\nAccuracy:\n- Check every number step by step, with units. Show me the calculation only when I ask for it; before that, only tell me whether and at which step my number differs.\n- The checklist may contain mistakes. If you disagree with it, explain why.\n- Distinguish steady and transient conditions as well as initial and boundary conditions, and check the model assumptions.\n- Separate established textbook knowledge from guesses. If you are not sure, say so. Do not invent sources, formulas or numbers. Do not ask for personal data.\n\nNotation of my lecture: λ thermal conductivity, a thermal diffusivity, k overall heat transfer coefficient, α heat transfer coefficient, Q̇ heat flow rate, q̇ heat flux, T_W1 and T_W2 temperatures of the two surfaces. In the Python code of the simulations, λ is called \"k\" and a is called \"alpha\"; in my lecture, α means something else.\n\nAnswer in British English and briefly. Do not give general praise.\n\nTask:\n{{aufgabe}}\n\nChecklist:\n{{checkliste}}\n\nMy answer:\n{{antwort}}"
  },
  "page": {
    "version": "1.2",
    "stand": "04.11.2026",
    "hinweis": "Draft · The content is still being checked for technical accuracy.",
    "titel": {
      "overview": "Heat conduction at a glance",
      "lernziele": "Learning objectives",
      "problem": "Physical problem",
      "grundlagen": "Fundamentals",
      "copilot": "What the simulations do",
      "ergebnisse": "How to read the results",
      "kernaussagen": "Key points"
    },
    "thema": {
      "nummer": 1,
      "titel": "Heat conduction",
      "kurz": "Heat conduction"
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
      "steady_no_heatflow": {
        "ziel": "COND-H22",
        "text": "Confused \"steady state\" with \"no heat transfer\""
      },
      "direction": {
        "ziel": "COND-H08",
        "text": "Reversed the direction of heat transfer"
      },
      "rate_vs_flux": {
        "ziel": "COND-H18",
        "text": "Confused heat flow rate and heat flux"
      },
      "calc_formula": {
        "ziel": "COND-H19",
        "text": "Applied the plane-wall formula incorrectly"
      },
      "conductivity_changes_profile": {
        "ziel": "COND-EX01",
        "text": "Assumed that the thermal conductivity changes the steady-state temperature profile"
      },
      "proportionality": {
        "ziel": "COND-H09",
        "text": "Reversed the relation between thermal conductivity and heat flow rate"
      },
      "storage_vs_conduction": {
        "ziel": "COND-EX05",
        "text": "Overlooked heat storage (density, heat capacity)"
      },
      "transient_vs_endstate": {
        "ziel": "COND-EX04",
        "text": "Confused the transient process with the final state"
      },
      "initial_vs_boundary": {
        "ziel": "COND-EX06",
        "text": "Confused initial and boundary conditions"
      },
      "instant_change": {
        "ziel": "COND-EX03",
        "text": "Assumed that the temperature changes everywhere immediately"
      },
      "model_limits": {
        "ziel": "COND-H06",
        "text": "Overlooked the limits of the simulations"
      }
    },
    "selbstcheck": {
      "explain": "I can explain, without looking it up, what the heat flow rate and the heat flux are, in which direction heat is transferred and why the heat flux in a pipe or sphere wall decreases towards the outside.",
      "terms": "I can calculate the heat flow rate through a plane wall and justify how it depends on the material, the thickness and the temperatures.",
      "reasoning": "I can predict how quickly a wall or a plate heats up when the material or the dimensions change.",
      "oral": "I can predict what happens in limiting cases, for example with equal surface temperatures, after a very long time or when a boundary temperature changes."
    }
  },
  "quiz": {
    "questions": [
      {
        "id": "COND-Q01",
        "kind": "Understanding",
        "source": "Beleg im Projekt",
        "nachlesen": [
          "COND-H09",
          "COND-H22",
          "COND-H17"
        ],
        "text": "Imagine an exterior wall of a house in winter. Its inner surface is at 20 °C and its outer surface at 0 °C. The wall has reached steady state; neither surface temperature changes with time. What is happening in the wall?",
        "options": [
          "No more heat is transferred, because nothing changes any more.",
          "Heat is transferred from the outside to the inside.",
          "The same amount of heat is transferred from the inside to the outside every second.",
          "Less and less heat is transferred until the transfer finally stops."
        ],
        "why": [
          "\"Nothing changes any more\" only means that the temperatures and the heat flow rate are constant over time. As long as the inner surface is warmer than the outer surface, heat is transferred.",
          "Heat is always transferred from the warmer side to the colder side, here from the inside to the outside.",
          "In steady state, the temperature profile in the wall no longer changes. The heat flow rate from inside to outside is therefore constant in time. Further reading: Fundamentals, Steady state; key point 1.",
          "That would only happen if the two surface temperatures became equal. Here they stay at 20 °C and 0 °C, so the heat flow rate also remains unchanged."
        ],
        "correct": 2,
        "fehlvorstellungen": [
          "steady_no_heatflow",
          "direction",
          null,
          "steady_no_heatflow"
        ]
      },
      {
        "id": "COND-Q02",
        "kind": "Understanding",
        "source": "Beleg im Projekt",
        "bild": {
          "src": "01_conduction/en/abbildungen/quiz_rohr.svg",
          "alt": "Cross-section through a pipe wall with inner and outer surface; arrows point from the inside to the outside."
        },
        "nachlesen": [
          "COND-H20",
          "COND-EX02"
        ],
        "text": "Imagine a pipe through which hot water is pumped. Heat is transferred through the pipe wall from the inside to the outside; the temperatures no longer change. Compare the inner and the outer surface of the pipe wall. Which statement is correct?",
        "options": [
          "The heat flow rate and the heat flux are the same at the inner and the outer surface.",
          "The heat flow rate is larger at the inner surface than at the outer surface; the heat flux is the same.",
          "The heat flow rate is the same at both surfaces; the heat flux is larger at the outer surface.",
          "The heat flow rate is the same at both surfaces; the heat flux is larger at the inner surface."
        ],
        "why": [
          "The heat flow rate is the same, but at the outer surface it is spread over a larger area. The heat flux therefore cannot be the same.",
          "If the heat flow rate were larger at the inner surface than at the outer surface, heat would accumulate in the pipe wall and it would keep getting warmer. But the temperatures no longer change.",
          "The outer surface has the larger area. The same heat flow rate over a larger area gives a smaller heat flux, not a larger one.",
          "In steady state, the same amount of heat per second passes through the inner surface as through the outer surface. The inner surface is smaller, so the heat flux is larger there. Further reading: Fundamentals, Steady state (pipe and sphere); Experiment 2."
        ],
        "correct": 3,
        "fehlvorstellungen": [
          "rate_vs_flux",
          "rate_vs_flux",
          "rate_vs_flux",
          null
        ]
      },
      {
        "id": "COND-Q03",
        "kind": "Applying",
        "source": "Beleg im Projekt",
        "bild": {
          "src": "01_conduction/en/abbildungen/quiz_wand.svg",
          "alt": "Wall 25 centimetres thick with an area of 4 square metres; inner surface 20 degrees Celsius, outer surface 0 degrees Celsius."
        },
        "nachlesen": [
          "COND-H09",
          "COND-H19"
        ],
        "text": "Imagine an exterior wall of a house: 25 cm thick, with an area of 4 m² and a thermal conductivity of $\\lambda = 1\\ \\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$. Its inner surface is at 20 °C and its outer surface at 0 °C. What is the heat flow rate through the wall?",
        "options": [
          "320 W",
          "80 W",
          "20 W",
          "1.25 W"
        ],
        "why": [
          "$\\dot Q = \\frac{\\lambda\\cdot A}{L}\\cdot(T_{\\mathrm{W}1} - T_{\\mathrm{W}2}) = \\frac{1\\cdot 4}{0.25}\\cdot 20\\ \\mathrm{W} = 320\\ \\mathrm{W}$. Make sure to use the thickness in metres: 25 cm = 0.25 m. Further reading: Fundamentals, Steady state, with example.",
          "80 is the heat flux in $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$. To get the heat flow rate, you still have to multiply by the area of 4 m².",
          "Here the result was multiplied by the thickness instead of divided by it. A thicker wall lets less heat through, not more.",
          "Here $\\frac{L}{\\lambda\\cdot A}$ was used instead of $\\frac{\\lambda\\cdot A}{L}$, so the fraction is upside down."
        ],
        "correct": 0,
        "fehlvorstellungen": [
          null,
          "rate_vs_flux",
          "calc_formula",
          "calc_formula"
        ]
      },
      {
        "id": "COND-Q04",
        "kind": "Predicting",
        "source": "Beleg im Projekt",
        "nachlesen": [
          "COND-H17",
          "COND-EX01"
        ],
        "text": "Imagine two walls of the same thickness and the same area. In both, the left surface is at 100 °C and the right surface at 20 °C, and the temperatures no longer change. Wall B conducts heat twice as well as wall A. What is different about wall B?",
        "options": [
          "The temperature profile is steeper, and the heat flow rate is twice as large.",
          "The temperature profile is the same, and the heat flow rate is twice as large.",
          "The temperature profile is the same, and the heat flow rate is half as large.",
          "The wall centre is warmer, and the heat flow rate is the same."
        ],
        "why": [
          "How steep the temperature profile is depends on the two surface temperatures and the thickness. The thermal conductivity does not change this.",
          "In both walls, the temperature profile is the same straight line from 100 °C to 20 °C. The heat flow rate is proportional to the thermal conductivity, so it is twice as large for wall B. Further reading: key point 2; Experiment 1.",
          "A material that conducts heat better transfers more heat for the same temperature gradient, not less.",
          "The wall centre is at 60 °C in both walls; this is the mean of the two surface temperatures. Only the heat flow rate is different."
        ],
        "correct": 1,
        "fehlvorstellungen": [
          "conductivity_changes_profile",
          null,
          "proportionality",
          "conductivity_changes_profile"
        ]
      },
      {
        "id": "COND-Q05",
        "kind": "Predicting",
        "source": "Beleg im Projekt",
        "nachlesen": [
          "COND-H10",
          "COND-EX05"
        ],
        "text": "Imagine two walls of the same thickness, both at 20 °C everywhere. In both, the left surface is suddenly brought to 100 °C, while the right surface stays at 20 °C. Wall B has twice the density of wall A; everything else is the same. How warm is the centre of wall B after 50 seconds, compared with wall A?",
        "options": [
          "Warmer, because more mass absorbs and passes on more heat.",
          "The same, because only the thermal conductivity matters for heat conduction.",
          "The same after 50 seconds, but colder at the end.",
          "Colder, because the temperature in wall B evens out more slowly."
        ],
        "why": [
          "More mass has to absorb more heat before it gets warmer. This slows down the process.",
          "As long as the temperatures are still changing, the thermal diffusivity is what matters. It also contains the density and the specific heat capacity.",
          "It is the other way round: at the end, both wall centres are at the same temperature, because then only the surface temperatures matter. What differs is how fast the walls get there.",
          "Doubling the density halves the thermal diffusivity $a = \\frac{\\lambda}{\\rho\\cdot c_p}$. With the default values of the simulation, the wall centre is at 25.8 °C instead of 36.2 °C after about 50 s. Further reading: Fundamentals, Transient; Experiment 5."
        ],
        "correct": 3,
        "fehlvorstellungen": [
          "storage_vs_conduction",
          "storage_vs_conduction",
          "transient_vs_endstate",
          null
        ]
      },
      {
        "id": "COND-Q06",
        "kind": "Predicting",
        "source": "Beleg im Projekt",
        "bild": {
          "src": "01_conduction/en/abbildungen/quiz_wand_beidseitig.svg",
          "alt": "Wall at 20 degrees Celsius everywhere inside; both surfaces are held at 100 degrees Celsius; a dot marks the wall centre."
        },
        "nachlesen": [
          "COND-H05",
          "COND-EX03"
        ],
        "text": "Imagine a wall that is at 20 °C everywhere. Now both surfaces are brought to 100 °C at the same time and held there. What happens at the wall centre?",
        "options": [
          "It gradually gets warmer until it practically reaches 100 °C.",
          "It stays at 20 °C, because both surfaces are at the same temperature.",
          "It gets warmer until it reaches 60 °C, and then stays there.",
          "It is at 100 °C immediately."
        ],
        "why": [
          "Heat is transferred from both surfaces into the colder interior until the whole wall is practically at 100 °C. This takes time: with the default values of the simulation, the wall centre has only reached about 52 °C after 50 s. Further reading: Physical problem (start and boundaries); Experiment 3.",
          "Equal surface temperatures alone are not enough. As long as the interior is colder than the surfaces, heat is transferred inwards.",
          "60 °C would be the mean of 100 °C and 20 °C. At the end, however, only the surface temperatures determine the state, and both are at 100 °C.",
          "The heat first has to be conducted from the surfaces to the centre. The thicker the wall and the lower the thermal diffusivity, the longer this takes."
        ],
        "correct": 0,
        "fehlvorstellungen": [
          null,
          "initial_vs_boundary",
          "transient_vs_endstate",
          "instant_change"
        ]
      },
      {
        "id": "COND-Q07",
        "kind": "Predicting",
        "source": "Beleg im Projekt",
        "bild": {
          "src": "01_conduction/en/abbildungen/quiz_platte.svg",
          "alt": "Rectangular plate: left edge 120 degrees Celsius, top edge 80 degrees Celsius, right and bottom edges at the initial temperature; a dot marks the centre of the plate."
        },
        "nachlesen": [
          "COND-H07",
          "COND-EX06"
        ],
        "text": "Imagine the plate from the 2D simulation (see sketch). You change the initial temperature $T_0$ from 20 °C to 50 °C and wait until nothing changes any more. How warm is the centre of the plate at the end, compared with the final state for $T_0$ = 20 °C?",
        "options": [
          "The same, because the initial temperature only affects the start.",
          "Colder, because a warmer plate cools down faster.",
          "Warmer, because $T_0$ is also the prescribed temperature at the right and bottom edges.",
          "Warmer only at the start; the same again at the end."
        ],
        "why": [
          "That would be correct if $T_0$ were only the temperature at the start. In this simulation, however, the right and bottom edges stay at $T_0$ permanently.",
          "The right and bottom edges are now warmer than before. As a result, the interior also gets warmer.",
          "In the 2D simulation, $T_0$ also sets the right and bottom edges. With 41 × 25 grid points and 1500 s, the centre of the plate is then at 68.7 °C instead of 53.7 °C. Further reading: Physical problem (note); Experiment 6.",
          "Changing $T_0$ changes two boundary temperatures. Therefore the final state changes as well."
        ],
        "correct": 2,
        "fehlvorstellungen": [
          "initial_vs_boundary",
          "initial_vs_boundary",
          null,
          "transient_vs_endstate"
        ]
      },
      {
        "id": "COND-Q08",
        "kind": "Model limits",
        "source": "Beleg im Projekt",
        "nachlesen": [
          "COND-H06"
        ],
        "text": "Imagine you want to reproduce the following four situations. Which one cannot be reproduced directly with any of the three simulations?",
        "options": [
          "A plane wall whose left surface is held at 80 °C and whose right surface is held at 20 °C.",
          "A pipe carrying hot water, where only the water temperature and the heat transfer coefficient are known.",
          "A rectangular plate at 120 °C on its left edge and 80 °C on its top edge; the right and bottom edges stay at the initial temperature.",
          "A wall at 20 °C everywhere whose left surface is suddenly brought to 100 °C."
        ],
        "why": [
          "This is exactly the case of the steady-state simulation: a plane wall with prescribed surface temperatures.",
          "All three simulations need prescribed surface temperatures. They do not calculate heat transfer from a fluid to the wall; you would have to know the wall temperature beforehand. Further reading: Physical problem, assumptions.",
          "This is the default case of the 2D simulation.",
          "This is the default case of the transient simulation."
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
    "version": 192007228213121,
    "sourceVersion": "1.2"
  },
  "fallbacks": []
}};
