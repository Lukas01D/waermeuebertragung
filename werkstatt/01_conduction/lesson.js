window.PDC_LESSONS = [
  {
    "id": "C01",
    "chapter": "01_conduction",
    "track": "core",
    "title": "Wärmeleitung",
    "shortTitle": "Wärmeleitung",
    "number": 1,
    "markdown": "Stell dir einen Metalllöffel in heißem Tee vor: Nach kurzer Zeit ist auch der Griff warm. Die Wärme wurde durch das Metall transportiert, ohne dass sich das Metall selbst bewegt hat. Das ist **Wärmeleitung**: Energietransport von Teilchen zu Teilchen innerhalb eines Stoffes, sobald er an verschiedenen Stellen unterschiedlich warm ist. Wärmeleitung gibt es in festen Körpern, Flüssigkeiten und Gasen; strömt eine Flüssigkeit oder ein Gas, kommt der Transport durch die Strömung hinzu (Thema 2, Konvektion). In diesem Thema betrachtest du feste Körper.\n\nVier Begriffe brauchst du in diesem Thema immer wieder:\n\n- **Wärmestrom** $\\dot Q$: wie viel Wärme pro Sekunde übertragen wird (in $\\mathrm{W}$).\n- **Wärmestromdichte** $\\dot q$: der Wärmestrom pro Fläche (in $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$).\n- **Stationär:** Ein Zustand ist stationär, wenn sich die betrachteten Größen nicht mit der Zeit ändern. Zum Beispiel ist die Temperatur zeitlich konstant.\n- **Instationär:** Ein Zustand ist instationär, wenn sich die betrachteten Größen mit der Zeit ändern. Zum Beispiel ist die Temperatur zeitlich veränderlich.\n\nIm Reiter „Simulationen“ probierst du Wärmeleitung in drei Simulationen selbst aus: an einer **Wand, einem Rohr oder einer Kugel im stationären Zustand**, an einer **Wand, die sich erwärmt**, und an einer **Platte in 2D**."
  }
];
window.WUE_SIMULATIONS = [
  {
    "model": "steady",
    "name": "Stationäre Wärmeleitung",
    "shortName": "Stationär",
    "original": "Steady-State",
    "subtitle": "Wand, Rohr, Kugel",
    "source": "Beleg im Projekt",
    "python": "01_conduction/conduction_plane.py",
    "notebook": "01_conduction/conduction_plane.ipynb",
    "readingHint": "Die Kurve zeigt das Temperaturprofil über der Wand, dem Rohr oder der Kugel; darunter stehen Wärmestrom und Wärmestromdichte.",
    "intro": "- **Modell:** Wärmeleitung durch eine ebene Wand, eine Rohrwand (Zylinderschale) oder eine Kugelschale. Stationärer Zustand: Temperaturen und Wärmestrom ändern sich zeitlich nicht.\n- **Annahmen:** homogenes Material, konstantes $\\lambda$, keine innere Wärmequelle; beim Rohr keine Effekte an den Rohrenden.\n- **Ränder:** feste Oberflächentemperaturen $T_{\\mathrm{W}1}$ und $T_{\\mathrm{W}2}$. Bei Rohr und Kugel gilt $0 < r_\\mathrm{i} < r_\\mathrm{a}$; die Wärme wird radial übertragen.\n- **Ergebnis:** Temperaturprofil und Wärmestrom $\\dot Q$. Ein positives $\\dot Q$ bedeutet: Die Wärme wird von Seite 1 zu Seite 2 übertragen, bei Rohr und Kugel von innen nach außen.",
    "parameters": "- $T_{\\mathrm{W}1}$ und $T_{\\mathrm{W}2}$: Temperaturen an den beiden Oberflächen.\n- **Wand:** $L$ ist die Dicke, $A$ die Fläche senkrecht zum Wärmestrom.\n- **Rohr und Kugel:** $r_\\mathrm{i}$ und $r_\\mathrm{a}$ sind Innen- und Außenradius; beim Rohr ist $L$ die Rohrlänge.\n- $\\lambda$ ist die Wärmeleitfähigkeit. Die Geometrie wählst du mit den Knöpfen Wand, Rohr und Kugel.\n\n**Standardwerte:**\n\n| Gruppe | Größe | Standardwert |\n|---|---|---|\n| Temperaturen | $T_{\\mathrm{W}1}$ | 100 °C |\n| Temperaturen | $T_{\\mathrm{W}2}$ | 20 °C |\n| Material | $\\lambda$ | $15\\ \\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ |\n| Geometrie Wand | $A$ | 1 m² |\n| Geometrie Wand | $L$ | 0,05 m |\n| Geometrie Rohr und Kugel | $r_\\mathrm{i}$ | 0,02 m |\n| Geometrie Rohr und Kugel | $r_\\mathrm{a}$ | 0,05 m |\n| Geometrie Rohr | $L$ | 1 m |",
    "units": "- Temperaturen in $\\mathrm{°C}$, Längen in $\\mathrm{m}$, Flächen in $\\mathrm{m}^{2}$.\n- Wärmeleitfähigkeit $\\lambda$ in $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$, Wärmestrom $\\dot Q$ in $\\mathrm{W}$, Wärmestromdichte $\\dot q$ in $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$.\n- Temperaturdifferenzen stehen in K, wie in der Vorlesung.",
    "mathParts": [
      {
        "markdown": "### Was wird berechnet?\n1. Eingaben und Geometrie prüfen.\n2. Die analytische Lösung an 250 Positionen (Wand) bzw. 350 Positionen (Rohr, Kugel) auswerten; keine zeitliche Simulation.\n3. Temperaturprofil, Wärmestrom und Wärmestromdichte darstellen."
      },
      {
        "id": "COND-M06",
        "markdown": "### Ebene Wand: Herleitung Schritt für Schritt\n\nAnnahmen: stationärer Zustand, keine Wärmequelle, konstantes $\\lambda$, Wärmeleitung nur über die Dicke $L$ ($x$-Richtung). Dann wird durch jede Schicht der Wand derselbe Wärmestrom übertragen. Weil die Fläche $A$ überall gleich ist, ist auch die Wärmestromdichte $\\dot q$ an jeder Stelle $x$ gleich.\n\n**1 · Fourier'sches Gesetz.** Ausgangspunkt ist das Fourier'sche Gesetz für die Wärmestromdichte. In der Wand ändert sich die Temperatur nur in $x$-Richtung; der Temperaturgradient ist deshalb $\\frac{dT}{dx}$:\n\n$$\\dot q = -\\lambda\\cdot\\frac{dT}{dx}$$\n\n**2 · Trennung der Variablen.** Alles mit $T$ kommt auf die linke Seite, alles mit $x$ auf die rechte:\n\n$$dT = -\\frac{\\dot q}{\\lambda}\\cdot dx$$\n\n**3 · Integration.** $\\dot q$ und $\\lambda$ sind überall gleich. Integrierst du beide Seiten, erhältst du mit der Integrationskonstanten $C$:\n\n$$T(x) = -\\frac{\\dot q}{\\lambda}\\cdot x + C$$\n\n**4 · Randbedingungen.** Die linke Oberfläche ($x = 0$) hat die Temperatur $T_{\\mathrm{W}1}$, die rechte ($x = L$) die Temperatur $T_{\\mathrm{W}2}$:\n\n$$T(0) = C = T_{\\mathrm{W}1}$$\n\n$$T(L) = -\\frac{\\dot q}{\\lambda}\\cdot L + T_{\\mathrm{W}1} = T_{\\mathrm{W}2}$$\n\nNach $\\dot q$ aufgelöst:\n\n$$\\dot q = \\frac{\\lambda}{L}\\cdot(T_{\\mathrm{W}1} - T_{\\mathrm{W}2})$$\n\n**5 · Temperaturprofil.** Setzt du $C$ und $\\dot q$ ein, erhältst du eine Gerade. Mit der Fläche $A$ folgt der Wärmestrom:\n\n$$T(x) = T_{\\mathrm{W}1} + (T_{\\mathrm{W}2} - T_{\\mathrm{W}1})\\cdot\\frac{x}{L}$$\n\n$$\\dot Q = \\dot q\\cdot A = \\frac{\\lambda\\cdot A}{L}\\cdot(T_{\\mathrm{W}1} - T_{\\mathrm{W}2})$$\n\n**Warum steht in der Formel für den Wärmestrom eine Temperaturdifferenz und kein Gradient?** Weil das Temperaturprofil der Wand eine Gerade ist. Dann ist der Temperaturgradient überall gleich: $\\frac{dT}{dx} = \\frac{T_{\\mathrm{W}2} - T_{\\mathrm{W}1}}{L}$. Das Minuszeichen im Fourier'schen Gesetz dreht die Differenz um. Bei Rohr und Kugel ist das Profil gekrümmt; dort gilt diese Vereinfachung nicht.\n\n**Probe mit den Standardwerten:**\n\n- $T_{\\mathrm{W}1} = 100$ °C\n- $T_{\\mathrm{W}2} = 20$ °C\n- $\\lambda = 15\\ \\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$\n- $A = 1$ m²\n- $L = 0{,}05$ m\n\n$$\\dot q = \\frac{15}{0{,}05}\\cdot 80\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2} = 24.000\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2}$$\n\nMit $A = 1$ m² ist der Wärmestrom $\\dot Q = 24.000$ W. In der Wandmitte ($x = 0{,}025$ m) ist $T = 60$ °C. Genau diese Werte zeigt die Simulation mit den Standardwerten."
      },
      {
        "markdown": "### Rohr (Zylinderschale)\n$$\\dot Q=\\frac{2\\pi \\lambda L (T_{\\mathrm{W}1}-T_{\\mathrm{W}2})}{\\ln\\left(\\frac{r_\\mathrm{a}}{r_\\mathrm{i}}\\right)}$$\n$$T(r)=T_{\\mathrm{W}1}+(T_{\\mathrm{W}2}-T_{\\mathrm{W}1})\\frac{\\ln\\left(\\frac{r}{r_\\mathrm{i}}\\right)}{\\ln\\left(\\frac{r_\\mathrm{a}}{r_\\mathrm{i}}\\right)}$$\n### Kugelschale\n$$\\dot Q=\\frac{4\\pi \\lambda (T_{\\mathrm{W}1}-T_{\\mathrm{W}2})}{\\frac{1}{r_\\mathrm{i}}-\\frac{1}{r_\\mathrm{a}}}$$\n$$T(r)=T_{\\mathrm{W}1}+(T_{\\mathrm{W}2}-T_{\\mathrm{W}1})\\frac{\\frac{1}{r}-\\frac{1}{r_\\mathrm{i}}}{\\frac{1}{r_\\mathrm{a}}-\\frac{1}{r_\\mathrm{i}}}$$"
      },
      {
        "id": "COND-M01",
        "markdown": "### Herleitung für Rohr und Kugel\n\nDer Weg ist derselbe wie bei der Wand. Der Unterschied: Die Fläche wächst mit dem Radius. Stationär und ohne Wärmequelle ist deshalb nicht $\\dot q$, sondern der Wärmestrom $\\dot Q$ an jedem Radius gleich. Das Fourier'sche Gesetz mit der Fläche am Radius $r$ (beim Rohr mit der Rohrlänge $L$) lautet:\n\n$$\\dot Q = -\\lambda\\cdot 2\\pi\\cdot r\\cdot L\\cdot\\frac{dT}{dr}$$\n\n$$\\dot Q = -\\lambda\\cdot 4\\pi\\cdot r^2\\cdot\\frac{dT}{dr}$$\n\nIn jedem Gleichungspaar gilt die erste Gleichung für das Rohr, die zweite für die Kugel.\n\n- **Trennung der Variablen:** $\\dot Q$ ist an jedem Radius gleich. Alles mit $T$ kommt auf die linke Seite, alles mit $r$ auf die rechte:\n\n$$dT = -\\frac{\\dot Q}{2\\pi\\cdot\\lambda\\cdot L}\\cdot\\frac{dr}{r}$$\n\n$$dT = -\\frac{\\dot Q}{4\\pi\\cdot\\lambda}\\cdot\\frac{dr}{r^2}$$\n\n- **Integrieren** von $r_\\mathrm{i}$ (Temperatur $T_{\\mathrm{W}1}$) bis $r_\\mathrm{a}$ (Temperatur $T_{\\mathrm{W}2}$). Die Randbedingungen stecken hier in den Grenzen des Integrals:\n\n$$T_{\\mathrm{W}2} - T_{\\mathrm{W}1} = -\\frac{\\dot Q}{2\\pi\\cdot\\lambda\\cdot L}\\cdot\\ln\\frac{r_\\mathrm{a}}{r_\\mathrm{i}}$$\n\n$$T_{\\mathrm{W}2} - T_{\\mathrm{W}1} = -\\frac{\\dot Q}{4\\pi\\cdot\\lambda}\\cdot\\left(\\frac{1}{r_\\mathrm{i}} - \\frac{1}{r_\\mathrm{a}}\\right)$$\n\n- **Nach** $\\dot Q$ **auflösen** ergibt die Formeln für den Wärmestrom von oben. Integrierst du nur bis zu einem beliebigen Radius $r$, erhältst du die Temperaturprofile.\n- Vorlesung 05 (Bilanzierung und Wärmedurchgang) geht beim Rohr über $\\frac{d}{dr}\\left(r\\cdot\\frac{dT}{dr}\\right) = 0$ und zweimaliges Integrieren. Das Ergebnis ist dasselbe."
      },
      {
        "markdown": "### So liest du die Ergebnisse\n- Wärmestromdichte bezogen auf die örtliche Fläche: $\\dot q=\\frac{\\dot Q}{A}$ in $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$; Wärmestrom $\\dot Q$ in $\\mathrm{W}$.\n- Beim Rohr gilt $A(r)=2\\pi r L$, bei der Kugel $A(r)=4\\pi r^2$. Deshalb unterscheiden sich innere und äußere Wärmestromdichte, obwohl der Wärmestrom gleich ist.\n- Bei $T_{\\mathrm{W}1}=T_{\\mathrm{W}2}$ ist das Profil überall gleich und $\\dot Q=0$."
      }
    ],
    "math": "### Was wird berechnet?\n1. Eingaben und Geometrie prüfen.\n2. Die analytische Lösung an 250 Positionen (Wand) bzw. 350 Positionen (Rohr, Kugel) auswerten; keine zeitliche Simulation.\n3. Temperaturprofil, Wärmestrom und Wärmestromdichte darstellen.\n\n### Ebene Wand: Herleitung Schritt für Schritt\n\nAnnahmen: stationärer Zustand, keine Wärmequelle, konstantes $\\lambda$, Wärmeleitung nur über die Dicke $L$ ($x$-Richtung). Dann wird durch jede Schicht der Wand derselbe Wärmestrom übertragen. Weil die Fläche $A$ überall gleich ist, ist auch die Wärmestromdichte $\\dot q$ an jeder Stelle $x$ gleich.\n\n**1 · Fourier'sches Gesetz.** Ausgangspunkt ist das Fourier'sche Gesetz für die Wärmestromdichte. In der Wand ändert sich die Temperatur nur in $x$-Richtung; der Temperaturgradient ist deshalb $\\frac{dT}{dx}$:\n\n$$\\dot q = -\\lambda\\cdot\\frac{dT}{dx}$$\n\n**2 · Trennung der Variablen.** Alles mit $T$ kommt auf die linke Seite, alles mit $x$ auf die rechte:\n\n$$dT = -\\frac{\\dot q}{\\lambda}\\cdot dx$$\n\n**3 · Integration.** $\\dot q$ und $\\lambda$ sind überall gleich. Integrierst du beide Seiten, erhältst du mit der Integrationskonstanten $C$:\n\n$$T(x) = -\\frac{\\dot q}{\\lambda}\\cdot x + C$$\n\n**4 · Randbedingungen.** Die linke Oberfläche ($x = 0$) hat die Temperatur $T_{\\mathrm{W}1}$, die rechte ($x = L$) die Temperatur $T_{\\mathrm{W}2}$:\n\n$$T(0) = C = T_{\\mathrm{W}1}$$\n\n$$T(L) = -\\frac{\\dot q}{\\lambda}\\cdot L + T_{\\mathrm{W}1} = T_{\\mathrm{W}2}$$\n\nNach $\\dot q$ aufgelöst:\n\n$$\\dot q = \\frac{\\lambda}{L}\\cdot(T_{\\mathrm{W}1} - T_{\\mathrm{W}2})$$\n\n**5 · Temperaturprofil.** Setzt du $C$ und $\\dot q$ ein, erhältst du eine Gerade. Mit der Fläche $A$ folgt der Wärmestrom:\n\n$$T(x) = T_{\\mathrm{W}1} + (T_{\\mathrm{W}2} - T_{\\mathrm{W}1})\\cdot\\frac{x}{L}$$\n\n$$\\dot Q = \\dot q\\cdot A = \\frac{\\lambda\\cdot A}{L}\\cdot(T_{\\mathrm{W}1} - T_{\\mathrm{W}2})$$\n\n**Warum steht in der Formel für den Wärmestrom eine Temperaturdifferenz und kein Gradient?** Weil das Temperaturprofil der Wand eine Gerade ist. Dann ist der Temperaturgradient überall gleich: $\\frac{dT}{dx} = \\frac{T_{\\mathrm{W}2} - T_{\\mathrm{W}1}}{L}$. Das Minuszeichen im Fourier'schen Gesetz dreht die Differenz um. Bei Rohr und Kugel ist das Profil gekrümmt; dort gilt diese Vereinfachung nicht.\n\n**Probe mit den Standardwerten:**\n\n- $T_{\\mathrm{W}1} = 100$ °C\n- $T_{\\mathrm{W}2} = 20$ °C\n- $\\lambda = 15\\ \\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$\n- $A = 1$ m²\n- $L = 0{,}05$ m\n\n$$\\dot q = \\frac{15}{0{,}05}\\cdot 80\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2} = 24.000\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2}$$\n\nMit $A = 1$ m² ist der Wärmestrom $\\dot Q = 24.000$ W. In der Wandmitte ($x = 0{,}025$ m) ist $T = 60$ °C. Genau diese Werte zeigt die Simulation mit den Standardwerten.\n\n### Rohr (Zylinderschale)\n$$\\dot Q=\\frac{2\\pi \\lambda L (T_{\\mathrm{W}1}-T_{\\mathrm{W}2})}{\\ln\\left(\\frac{r_\\mathrm{a}}{r_\\mathrm{i}}\\right)}$$\n$$T(r)=T_{\\mathrm{W}1}+(T_{\\mathrm{W}2}-T_{\\mathrm{W}1})\\frac{\\ln\\left(\\frac{r}{r_\\mathrm{i}}\\right)}{\\ln\\left(\\frac{r_\\mathrm{a}}{r_\\mathrm{i}}\\right)}$$\n### Kugelschale\n$$\\dot Q=\\frac{4\\pi \\lambda (T_{\\mathrm{W}1}-T_{\\mathrm{W}2})}{\\frac{1}{r_\\mathrm{i}}-\\frac{1}{r_\\mathrm{a}}}$$\n$$T(r)=T_{\\mathrm{W}1}+(T_{\\mathrm{W}2}-T_{\\mathrm{W}1})\\frac{\\frac{1}{r}-\\frac{1}{r_\\mathrm{i}}}{\\frac{1}{r_\\mathrm{a}}-\\frac{1}{r_\\mathrm{i}}}$$\n\n### Herleitung für Rohr und Kugel\n\nDer Weg ist derselbe wie bei der Wand. Der Unterschied: Die Fläche wächst mit dem Radius. Stationär und ohne Wärmequelle ist deshalb nicht $\\dot q$, sondern der Wärmestrom $\\dot Q$ an jedem Radius gleich. Das Fourier'sche Gesetz mit der Fläche am Radius $r$ (beim Rohr mit der Rohrlänge $L$) lautet:\n\n$$\\dot Q = -\\lambda\\cdot 2\\pi\\cdot r\\cdot L\\cdot\\frac{dT}{dr}$$\n\n$$\\dot Q = -\\lambda\\cdot 4\\pi\\cdot r^2\\cdot\\frac{dT}{dr}$$\n\nIn jedem Gleichungspaar gilt die erste Gleichung für das Rohr, die zweite für die Kugel.\n\n- **Trennung der Variablen:** $\\dot Q$ ist an jedem Radius gleich. Alles mit $T$ kommt auf die linke Seite, alles mit $r$ auf die rechte:\n\n$$dT = -\\frac{\\dot Q}{2\\pi\\cdot\\lambda\\cdot L}\\cdot\\frac{dr}{r}$$\n\n$$dT = -\\frac{\\dot Q}{4\\pi\\cdot\\lambda}\\cdot\\frac{dr}{r^2}$$\n\n- **Integrieren** von $r_\\mathrm{i}$ (Temperatur $T_{\\mathrm{W}1}$) bis $r_\\mathrm{a}$ (Temperatur $T_{\\mathrm{W}2}$). Die Randbedingungen stecken hier in den Grenzen des Integrals:\n\n$$T_{\\mathrm{W}2} - T_{\\mathrm{W}1} = -\\frac{\\dot Q}{2\\pi\\cdot\\lambda\\cdot L}\\cdot\\ln\\frac{r_\\mathrm{a}}{r_\\mathrm{i}}$$\n\n$$T_{\\mathrm{W}2} - T_{\\mathrm{W}1} = -\\frac{\\dot Q}{4\\pi\\cdot\\lambda}\\cdot\\left(\\frac{1}{r_\\mathrm{i}} - \\frac{1}{r_\\mathrm{a}}\\right)$$\n\n- **Nach** $\\dot Q$ **auflösen** ergibt die Formeln für den Wärmestrom von oben. Integrierst du nur bis zu einem beliebigen Radius $r$, erhältst du die Temperaturprofile.\n- Vorlesung 05 (Bilanzierung und Wärmedurchgang) geht beim Rohr über $\\frac{d}{dr}\\left(r\\cdot\\frac{dT}{dr}\\right) = 0$ und zweimaliges Integrieren. Das Ergebnis ist dasselbe.\n\n### So liest du die Ergebnisse\n- Wärmestromdichte bezogen auf die örtliche Fläche: $\\dot q=\\frac{\\dot Q}{A}$ in $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$; Wärmestrom $\\dot Q$ in $\\mathrm{W}$.\n- Beim Rohr gilt $A(r)=2\\pi r L$, bei der Kugel $A(r)=4\\pi r^2$. Deshalb unterscheiden sich innere und äußere Wärmestromdichte, obwohl der Wärmestrom gleich ist.\n- Bei $T_{\\mathrm{W}1}=T_{\\mathrm{W}2}$ ist das Profil überall gleich und $\\dot Q=0$.",
    "experiments": [
      {
        "id": "COND-EX01",
        "markdown": "### Versuch 1 · Die Wand leitet Wärme schlechter\n\n**Stell dir vor:** Die linke Oberfläche einer Wand ist 100 °C warm, die rechte 20 °C. Jetzt tauschst du das Material gegen eines, das nur halb so gut leitet.\n\n- **Simulation:** Stationär, Geometrie Wand\n- **Ausgangslage:** Standardwerte (Knopf „Ausgangslage einstellen“)\n- **Das änderst du:** $\\lambda$: 15 → 7,5 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$\n- **Was vermutest du?** Wie ändert sich der Wärmestrom? Wird die Wandmitte wärmer, kälter, oder bleibt sie gleich warm?",
        "aufloesung": "**Ergebnis:**\n\n| | Ausgangslage | Geändert |\n|---|---|---|\n| $\\lambda$ in $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ | 15 | 7,5 |\n| $\\dot Q$ in W | 24.000 | 12.000 |\n| Temperatur der Wandmitte in °C | 60 | 60 |\n\nDas Temperaturprofil bleibt dieselbe Gerade.\n\n- **Warum?** Nach Fourier ist $\\dot Q$ proportional zu $\\lambda$. Das Temperaturprofil hängt bei festen Oberflächentemperaturen nur von diesen ab.\n- **Häufiger Denkfehler:** „Ein besserer Leiter macht die Wand in der Mitte wärmer.“ Bei festen Oberflächentemperaturen legt $\\lambda$ nur fest, wie viel Wärme übertragen wird, nicht das Profil.",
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
          "frage": "Was passiert mit der Temperatur in der Wandmitte?",
          "optionen": [
            "Sie wird kälter.",
            "Sie bleibt gleich.",
            "Sie wird wärmer."
          ],
          "richtig": 1
        }
      },
      {
        "id": "COND-EX02",
        "markdown": "### Versuch 2 · Rohr und Kugel\n\n**Stell dir vor:** Durch eine Rohrwand wird Wärme von innen nach außen übertragen. Du vergleichst die Innenfläche mit der Außenfläche.\n\n- **Simulation:** Stationär, Geometrie Rohr, danach Kugel\n- **Ausgangslage:** Rohr mit Standardwerten (Knopf „Ausgangslage einstellen“)\n- **Das änderst du:** Geometrie: Rohr → Kugel. Die Radien bleiben.\n- **Was vermutest du?** Wo ist die Wärmestromdichte größer, an der Innenfläche oder an der Außenfläche? Um welchen Faktor beim Rohr, um welchen bei der Kugel?",
        "aufloesung": "**Ergebnis:**\n\n| | Rohr | Kugel |\n|---|---|---|\n| $\\dot q$ an der Innenfläche in $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ | 65.481 | 100.000 |\n| $\\dot q$ an der Außenfläche in $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ | 26.193 | 16.000 |\n| Faktor innen zu außen | 2,5 | 6,25 |\n\n- **Warum?** $\\dot Q$ ist an jedem Radius gleich, die Fläche wächst aber mit $r$ (Rohr) bzw. $r^2$ (Kugel). Das Verhältnis ist deshalb $\\frac{r_\\mathrm{a}}{r_\\mathrm{i}} = \\frac{0{,}05}{0{,}02} = 2{,}5$ bzw. $\\left(\\frac{r_\\mathrm{a}}{r_\\mathrm{i}}\\right)^2 = 6{,}25$.\n- **Häufiger Denkfehler:** „Gleicher Wärmestrom heißt überall gleiche Wärmestromdichte.“ Die Wärmestromdichte ist der Wärmestrom pro Fläche; wächst die Fläche, sinkt sie bei gleichem Wärmestrom.",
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
          "frage": "Wo ist die Wärmestromdichte größer?",
          "optionen": [
            "an der Innenfläche",
            "Sie ist innen und außen gleich groß.",
            "an der Außenfläche"
          ],
          "richtig": 0
        }
      },
      {
        "id": "COND-EX03",
        "markdown": "### Versuch 3 · Beide Seiten gleich warm\n\n**Stell dir vor:** Beide Oberflächen einer Wand sind 100 °C warm.\n\n- **Simulationen:** Stationär (Teil a) und Instationär (Teil b)\n- **Ausgangslage:** Standardwerte, je Teil mit eigenem Knopf („Ausgangslage Teil a einstellen“, „Ausgangslage Teil b einstellen“)\n- **Das änderst du in Teil a:** $T_{\\mathrm{W}2}$: 20 → 100 °C\n- **Das änderst du in Teil b:** $T_{\\mathrm{W}2}$: 20 → 100 °C. Damit sind beide Oberflächen 100 °C warm; die Anfangstemperatur bleibt $T_0 = 20$ °C. Beobachte die Wandmitte.\n- **Was vermutest du?** Wird in Teil a Wärme übertragen? Und in Teil b?",
        "aufloesung": "**Ergebnis:**\n\n| | Teil a (stationär) | Teil b (nach 50,07 s) |\n|---|---|---|\n| Temperatur der Wandmitte in °C | 100 | 52,45 |\n\nIn Teil a ist $\\dot Q = 0$ W, und die Wand ist überall 100 °C warm. In Teil b erwärmt sich die Wand von beiden Seiten.\n\n- **Warum?** Wärme wird übertragen, solange es im Inneren Temperaturunterschiede gibt. Nur wenn auch $T_0 = 100$ °C ist, ändert sich gar nichts.\n- **Häufiger Denkfehler:** „Gleiche Randtemperaturen bedeuten immer: keine Wärmeleitung.“ Gleiche Randtemperaturen schließen Wärmeleitung nur aus, wenn auch das Innere schon dieselbe Temperatur hat.",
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
          "frage": "Was passiert in Teil b mit der Wandmitte?",
          "optionen": [
            "Sie bleibt bei 20 °C.",
            "Sie wird nach und nach wärmer.",
            "Sie ist sofort 100 °C warm."
          ],
          "richtig": 1
        }
      }
    ]
  },
  {
    "model": "unsteady",
    "name": "Instationäre Wärmeleitung",
    "shortName": "Instationär",
    "original": "Unsteady-State",
    "subtitle": "Wand",
    "source": "Beleg im Projekt",
    "python": "01_conduction/unsteady_state.py",
    "notebook": "01_conduction/unsteady_state.ipynb",
    "readingHint": "Die Kurve zeigt das Temperaturprofil in der Wand, das sich mit der Zeit verändert; die aktuelle Zeit steht im Diagramm.",
    "intro": "- **Modell:** Du siehst, wie sich die Temperatur in einer ebenen Wand mit der Zeit ändert. Wärme wird nur in $x$-Richtung geleitet.\n- **Annahmen:** homogenes Material, konstante $\\lambda$, $\\rho$ und $c_p$, keine innere Wärmequelle.\n- **Anfang:** Im Inneren gilt $T_0$. Die Oberflächen werden ab $t=0$ bei $x=0$ auf $T_{\\mathrm{W}1}$ und bei $x=L$ auf $T_{\\mathrm{W}2}$ gehalten. Zu Beginn kann die Temperatur an der Oberfläche also springen.\n- **Ergebnis:** Temperaturprofil als Animation, mit Zeit, Temperatur in der Wandmitte und größter und kleinster Temperatur.",
    "parameters": "- $L$ ist die Wanddicke, $T_0$ die Anfangstemperatur im Inneren. $T_{\\mathrm{W}1}$ und $T_{\\mathrm{W}2}$ bleiben an den Oberflächen fest.\n- $\\lambda$, $\\rho$ und $c_p$ bestimmen, wie schnell sich die Temperatur ausgleicht.\n- Die Simulationsdauer legt fest, welche Zeitspanne berechnet wird; $N_x$ ist die Zahl der Gitterpunkte.\n\n**Standardwerte:**\n\n| Gruppe | Größe | Standardwert |\n|---|---|---|\n| Temperaturen | $T_{\\mathrm{W}1}$ | 100 °C |\n| Temperaturen | $T_{\\mathrm{W}2}$ | 20 °C |\n| Temperaturen | $T_0$ | 20 °C |\n| Material | $\\lambda$ | $15\\ \\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ |\n| Material | $\\rho$ | $7800\\ \\frac{\\mathrm{kg}}{\\mathrm{m}^3}$ |\n| Material | $c_p$ | $500\\ \\frac{\\mathrm{J}}{\\mathrm{kg}\\cdot\\mathrm{K}}$ |\n| Geometrie | $L$ | 0,05 m |\n| Rechnung | $N_x$ | 51 |\n| Rechnung | Simulationsdauer | 50 s |",
    "units": "- Temperaturen in $\\mathrm{°C}$, Längen in $\\mathrm{m}$ und Zeit in $\\mathrm{s}$.\n- Wärmeleitfähigkeit $\\lambda$ in $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$, Dichte $\\rho$ in $\\frac{\\mathrm{kg}}{\\mathrm{m}^3}$ und spezifische Wärmekapazität $c_p$ in $\\frac{\\mathrm{J}}{\\mathrm{kg}\\cdot\\mathrm{K}}$.\n- Achtung: Im Code heißt $a$ `alpha`; in der Vorlesung ist $\\alpha$ der Wärmeübergangskoeffizient.",
    "mathParts": [
      {
        "markdown": "### Wärmeleitungsgleichung\n$$\\frac{\\partial T}{\\partial t}=a\\frac{\\partial^2 T}{\\partial x^2}$$\n$$a=\\frac{\\lambda}{\\rho c_p}$$\nDie Temperaturleitfähigkeit $a$ hat die Einheit $\\frac{\\mathrm{m}^2}{\\mathrm{s}}$.\n### Vom Ort und der Zeit zum Gitter\n$$\\Delta x=\\frac{L}{N_x-1}$$\n$$\\mathrm{Fo}=\\frac{a\\Delta t}{\\Delta x^2}=0{,}49$$\n$$\\Delta t=\\frac{0{,}49\\,\\Delta x^2}{a}$$\nDie Gitter-Fourier-Zahl $\\mathrm{Fo}$ bleibt unter der Stabilitätsgrenze $\\mathrm{Fo}\\leq\\frac{1}{2}$. Der Zeitschritt passt sich automatisch an Material und Gitter an.\n### Ein Rechenschritt im Inneren\n$$T_i^{n+1}=T_i^n+\\mathrm{Fo}\\left(T_{i+1}^n-2T_i^n+T_{i-1}^n\\right)$$\n- $i$ bezeichnet den Ort, $n$ den Zeitschritt. Jeder neue Wert verwendet ausschließlich Werte des vorigen Zeitschritts.\n- Die beiden Randwerte bleiben bei jeder Aktualisierung fest.\n- Das explizite Verfahren (FTCS) entspricht der Schleife im ursprünglichen Programm; es wird keine zusätzliche Physik ergänzt."
      },
      {
        "id": "COND-M02",
        "markdown": "### Ein Gitterpunkt als gewichteter Mittelwert\n\nDie Formel für einen inneren Punkt lässt sich umstellen:\n\n$$T_i^{n+1} = (1 - 2\\cdot\\mathrm{Fo})\\cdot T_i^n + \\mathrm{Fo}\\cdot\\left(T_{i+1}^n + T_{i-1}^n\\right)$$\n\n- Der neue Wert ist ein gewichteter Mittelwert aus dem alten Wert des Punktes und den alten Werten seiner beiden Nachbarn. $\\mathrm{Fo} = \\frac{a\\cdot\\Delta t}{\\Delta x^2}$ ist die Gitter-Fourier-Zahl.\n- Mit $\\mathrm{Fo} = 0{,}49$ zählt der eigene alte Wert nur zu 2 %, jeder Nachbar zu 49 %.\n- **Warum** $\\mathrm{Fo} \\leq \\frac{1}{2}$? Weil dann kein Gewicht negativ ist und der neue Wert deshalb zwischen den alten Werten liegt. Wäre $\\mathrm{Fo}$ größer, würde der eigene Wert negativ gewichtet, und die Rechnung könnte von Schritt zu Schritt immer stärker hin und her springen."
      },
      {
        "markdown": "### Von Rechenwerten zur Animation\n1. Innenraum mit $T_0$ initialisieren und Randtemperaturen setzen.\n2. In der Zeit fortschreiten, bis die gewünschte Dauer erreicht ist. Weil die Zahl der Schritte aufgerundet wird, kann die Endzeit um weniger als einen Zeitschritt später liegen.\n3. Bis zu 200 Temperaturprofile speichern und mit Zeitbeschriftung abspielen. Weniger gespeicherte Bilder machen die Rechnung nicht gröber."
      },
      {
        "id": "COND-M04",
        "markdown": "### Rechenaufwand und Grenzen\n\n- Die Zahl der Zeitschritte ist die gewünschte Dauer geteilt durch $\\Delta t$, aufgerundet. Deshalb kann die tatsächliche Endzeit etwas über der Eingabe liegen.\n- Halbierst du $\\Delta x$, sinkt $\\Delta t$ auf ein Viertel. In 1D heißt das bei doppelt so vielen Gitterpunkten etwa achtfachen Rechenaufwand, in 2D bei Verfeinerung beider Richtungen etwa sechzehnfachen.\n- Das Lernzentrum weist Rechnungen mit mehr als 250.000 Zeitschritten oder mehr als 150 Millionen Gitterpunkt-Berechnungen ab."
      }
    ],
    "math": "### Wärmeleitungsgleichung\n$$\\frac{\\partial T}{\\partial t}=a\\frac{\\partial^2 T}{\\partial x^2}$$\n$$a=\\frac{\\lambda}{\\rho c_p}$$\nDie Temperaturleitfähigkeit $a$ hat die Einheit $\\frac{\\mathrm{m}^2}{\\mathrm{s}}$.\n### Vom Ort und der Zeit zum Gitter\n$$\\Delta x=\\frac{L}{N_x-1}$$\n$$\\mathrm{Fo}=\\frac{a\\Delta t}{\\Delta x^2}=0{,}49$$\n$$\\Delta t=\\frac{0{,}49\\,\\Delta x^2}{a}$$\nDie Gitter-Fourier-Zahl $\\mathrm{Fo}$ bleibt unter der Stabilitätsgrenze $\\mathrm{Fo}\\leq\\frac{1}{2}$. Der Zeitschritt passt sich automatisch an Material und Gitter an.\n### Ein Rechenschritt im Inneren\n$$T_i^{n+1}=T_i^n+\\mathrm{Fo}\\left(T_{i+1}^n-2T_i^n+T_{i-1}^n\\right)$$\n- $i$ bezeichnet den Ort, $n$ den Zeitschritt. Jeder neue Wert verwendet ausschließlich Werte des vorigen Zeitschritts.\n- Die beiden Randwerte bleiben bei jeder Aktualisierung fest.\n- Das explizite Verfahren (FTCS) entspricht der Schleife im ursprünglichen Programm; es wird keine zusätzliche Physik ergänzt.\n\n### Ein Gitterpunkt als gewichteter Mittelwert\n\nDie Formel für einen inneren Punkt lässt sich umstellen:\n\n$$T_i^{n+1} = (1 - 2\\cdot\\mathrm{Fo})\\cdot T_i^n + \\mathrm{Fo}\\cdot\\left(T_{i+1}^n + T_{i-1}^n\\right)$$\n\n- Der neue Wert ist ein gewichteter Mittelwert aus dem alten Wert des Punktes und den alten Werten seiner beiden Nachbarn. $\\mathrm{Fo} = \\frac{a\\cdot\\Delta t}{\\Delta x^2}$ ist die Gitter-Fourier-Zahl.\n- Mit $\\mathrm{Fo} = 0{,}49$ zählt der eigene alte Wert nur zu 2 %, jeder Nachbar zu 49 %.\n- **Warum** $\\mathrm{Fo} \\leq \\frac{1}{2}$? Weil dann kein Gewicht negativ ist und der neue Wert deshalb zwischen den alten Werten liegt. Wäre $\\mathrm{Fo}$ größer, würde der eigene Wert negativ gewichtet, und die Rechnung könnte von Schritt zu Schritt immer stärker hin und her springen.\n\n### Von Rechenwerten zur Animation\n1. Innenraum mit $T_0$ initialisieren und Randtemperaturen setzen.\n2. In der Zeit fortschreiten, bis die gewünschte Dauer erreicht ist. Weil die Zahl der Schritte aufgerundet wird, kann die Endzeit um weniger als einen Zeitschritt später liegen.\n3. Bis zu 200 Temperaturprofile speichern und mit Zeitbeschriftung abspielen. Weniger gespeicherte Bilder machen die Rechnung nicht gröber.\n\n### Rechenaufwand und Grenzen\n\n- Die Zahl der Zeitschritte ist die gewünschte Dauer geteilt durch $\\Delta t$, aufgerundet. Deshalb kann die tatsächliche Endzeit etwas über der Eingabe liegen.\n- Halbierst du $\\Delta x$, sinkt $\\Delta t$ auf ein Viertel. In 1D heißt das bei doppelt so vielen Gitterpunkten etwa achtfachen Rechenaufwand, in 2D bei Verfeinerung beider Richtungen etwa sechzehnfachen.\n- Das Lernzentrum weist Rechnungen mit mehr als 250.000 Zeitschritten oder mehr als 150 Millionen Gitterpunkt-Berechnungen ab.",
    "experiments": [
      {
        "id": "COND-EX04",
        "markdown": "### Versuch 4 · Wie lange dauert es, bis die Wand durchgewärmt ist?\n\n**Stell dir vor:** Eine Wand ist überall 20 °C warm. Die linke Oberfläche wird plötzlich auf 100 °C gebracht, die rechte bleibt bei 20 °C. Du lässt die Simulation erst 50 s laufen, dann 650 s.\n\n- **Simulation:** Instationär\n- **Ausgangslage:** Standardwerte (Knopf „Ausgangslage einstellen“)\n- **Das änderst du:** Simulationsdauer: 50 → 650 s. An der Wand ändert sich nichts, es wird nur länger gerechnet.\n- **Was vermutest du?** Wie warm ist die Wandmitte ($x = 0{,}025$ m) nach 50 s, wie warm nach 650 s?",
        "aufloesung": "**Ergebnis:**\n\n| | Ausgangslage | Geändert |\n|---|---|---|\n| Simulationsdauer (Eingabe) in s | 50 | 650 |\n| tatsächliche Endzeit in s | 50,07 | 650,12 |\n| Temperatur der Wandmitte in °C | 36,22 | 60,00 |\n\nDie 60,00 °C sind der Wert des stationären, geraden Temperaturprofils.\n\n- **Warum?** Bis sich die Temperatur ausgeglichen hat, vergehen hier etwa $\\frac{L^2}{a} \\approx 650$ s (mit den Standardwerten). 50 s sind viel zu kurz.\n- **Häufiger Denkfehler:** „Am Ende der Animation ist immer der Endzustand erreicht.“ Die Animation endet nach der eingestellten Dauer, unabhängig davon, ob der stationäre Zustand schon erreicht ist.",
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
          "frage": "Wie warm ist die Wandmitte nach 650 s?",
          "optionen": [
            "etwa 36 °C, wie nach 50 s",
            "etwa 60 °C",
            "etwa 100 °C"
          ],
          "richtig": 1
        }
      },
      {
        "id": "COND-EX05",
        "markdown": "### Versuch 5 · Mehr Wärmespeicher\n\n**Stell dir vor:** Zwei gleich dicke Wände werden gleichzeitig von links erwärmt. Die zweite Wand hat die doppelte Dichte, sonst ist alles gleich.\n\n- **Simulation:** Instationär\n- **Ausgangslage:** Standardwerte (Knopf „Ausgangslage einstellen“)\n- **Das änderst du:** nur $\\rho$: 7800 → 15600 $\\frac{\\mathrm{kg}}{\\mathrm{m}^3}$ (doppelt so groß; im Eingabefeld ohne Tausenderpunkt).\n- **Was vermutest du?** Ist die Mitte der dichteren Wand nach 50 s wärmer oder kälter?",
        "aufloesung": "**Ergebnis:**\n\n| | Ausgangslage | Geändert |\n|---|---|---|\n| $\\rho$ in $\\frac{\\mathrm{kg}}{\\mathrm{m}^3}$ | 7800 | 15600 |\n| tatsächliche Endzeit in s | 50,07 | 50,20 |\n| Temperatur der Wandmitte in °C | 36,22 | 25,77 |\n\nDie Endzeiten unterscheiden sich nur um 0,13 s, der Vergleich ist also fair.\n\n- **Warum?** Doppelte Dichte halbiert $a$, der Ausgleich dauert doppelt so lange. Doppeltes $c_p$ wirkt genauso. Das Temperaturprofil am Ende bleibt gleich.\n- **Häufiger Denkfehler:** „Für Wärmeleitung zählt nur $\\lambda$.“ Solange sich die Temperaturen ändern, zählt die Temperaturleitfähigkeit $a$, und in ihr stecken auch $\\rho$ und $c_p$.",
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
          "frage": "Wie warm ist die Mitte der dichteren Wand nach 50 s, verglichen mit der Ausgangslage?",
          "optionen": [
            "wärmer",
            "gleich warm",
            "kälter"
          ],
          "richtig": 2
        }
      }
    ]
  },
  {
    "model": "heat2d",
    "name": "Instationäre Wärmeleitung in 2D",
    "shortName": "Instationär in 2D",
    "original": "2D heat transfer",
    "subtitle": "Platte",
    "source": "Beleg im Projekt",
    "python": "01_conduction/heat_transfer_2d.py",
    "notebook": "01_conduction/heat_transfer_2d.ipynb",
    "readingHint": "Die Farbkarte zeigt das Temperaturfeld der Platte; welche Farbe welche Temperatur bedeutet, zeigt die Farbleiste.",
    "intro": "- **Modell:** Du siehst, wie sich die Temperatur in einer rechteckigen Platte mit der Zeit ändert. Wärme wird in $x$- und $y$-Richtung geleitet.\n- **Annahmen:** homogenes Material, konstante $\\lambda$, $\\rho$ und $c_p$, keine innere Wärmequelle.\n- **Anfang und Ränder:** innen anfangs $T_0$; links fest $T_{\\mathrm{links}}$, oben fest $T_{\\mathrm{oben}}$. Rechts und unten bleibt dauerhaft $T_0$. Diese Ränder sind nicht adiabat: Über sie wird Wärme übertragen.\n- **Ecken wie im Programm:** oben links und oben rechts gilt $T_{\\mathrm{oben}}$, unten links $T_{\\mathrm{links}}$, unten rechts $T_0$.\n- **Ergebnis:** Temperaturfeld als Animation. $x$ zeigt nach rechts, $y$ nach oben; die Farbleiste zeigt die Temperatur.",
    "parameters": "- $L_x$ und $L_y$: Breite und Höhe der Platte. $N_x$ und $N_y$: Zahl der Gitterpunkte in diesen Richtungen.\n- $T_0$: Anfangstemperatur im Inneren und zugleich die vorgegebene Temperatur am rechten und unteren Rand.\n- $T_{\\mathrm{links}}$ und $T_{\\mathrm{oben}}$: feste Temperaturen links und oben.\n- $\\lambda$, $\\rho$ und $c_p$ bestimmen, wie schnell sich die Temperatur ausgleicht; die Simulationsdauer legt fest, welche Zeitspanne berechnet wird.\n\n**Standardwerte:**\n\n| Gruppe | Größe | Standardwert |\n|---|---|---|\n| Temperaturen | $T_0$ | 20 °C |\n| Temperaturen | $T_\\mathrm{links}$ | 120 °C |\n| Temperaturen | $T_\\mathrm{oben}$ | 80 °C |\n| Material | $\\lambda$ | $40\\ \\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ |\n| Material | $\\rho$ | $7800\\ \\frac{\\mathrm{kg}}{\\mathrm{m}^3}$ |\n| Material | $c_p$ | $500\\ \\frac{\\mathrm{J}}{\\mathrm{kg}\\cdot\\mathrm{K}}$ |\n| Geometrie | $L_x$ | 0,1 m |\n| Geometrie | $L_y$ | 0,06 m |\n| Rechnung | Simulationsdauer | 30 s |\n| Rechnung | $N_x$ | 121 |\n| Rechnung | $N_y$ | 81 |",
    "units": "- Temperaturen in $\\mathrm{°C}$, Längen in $\\mathrm{m}$ und Zeit in $\\mathrm{s}$.\n- Wärmeleitfähigkeit $\\lambda$ in $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$, Dichte $\\rho$ in $\\frac{\\mathrm{kg}}{\\mathrm{m}^3}$ und spezifische Wärmekapazität $c_p$ in $\\frac{\\mathrm{J}}{\\mathrm{kg}\\cdot\\mathrm{K}}$.",
    "mathParts": [
      {
        "markdown": "### Wärmeleitungsgleichung\n$$\\frac{\\partial T}{\\partial t}=a\\left(\\frac{\\partial^2 T}{\\partial x^2}+\\frac{\\partial^2 T}{\\partial y^2}\\right)$$\n$$a=\\frac{\\lambda}{\\rho c_p}$$\n### Gitter und stabiler Zeitschritt\n$$\\Delta x=\\frac{L_x}{N_x-1}\\qquad\\Delta y=\\frac{L_y}{N_y-1}$$\n$$\\Delta t=\\frac{0{,}24}{a\\left(\\frac{1}{\\Delta x^2}+\\frac{1}{\\Delta y^2}\\right)}$$\n$$r_x=\\frac{a\\Delta t}{\\Delta x^2}\\qquad r_y=\\frac{a\\Delta t}{\\Delta y^2}$$\n$$r_x+r_y=0{,}24\\leq\\frac{1}{2}$$\nDer Zeitschritt wird wie im ursprünglichen Programm automatisch gewählt. Ein feineres Gitter macht ihn kleiner.\n### Ein Rechenschritt im Inneren\nFür eine lesbare Darstellung sind die beiden Beiträge getrennt geschrieben:\n$$D_x=r_x\\left(T_{i+1,j}^n-2T_{i,j}^n+T_{i-1,j}^n\\right)$$\n$$D_y=r_y\\left(T_{i,j+1}^n-2T_{i,j}^n+T_{i,j-1}^n\\right)$$\n$$T_{i,j}^{n+1}=T_{i,j}^n+D_x+D_y$$\n- $i$ zählt die Position in $x$-Richtung, $j$ die in $y$-Richtung; $n$ zählt die Zeit.\n- Nur innere Gitterpunkte werden aktualisiert. Randwerte und die gesondert festgelegten Eckwerte bleiben unverändert."
      },
      {
        "id": "COND-M03",
        "markdown": "### Derselbe Gedanke in 2D\n\nJeder innere Punkt hat vier direkte Nachbarn:\n\n$$T_{i,j}^{n+1} = (1 - 2 r_x - 2 r_y)\\cdot T_{i,j}^n + r_x\\cdot\\left(T_{i+1,j}^n + T_{i-1,j}^n\\right) + r_y\\cdot\\left(T_{i,j+1}^n + T_{i,j-1}^n\\right)$$\n\n- Im Standardfall ist $r_x \\approx 0{,}107$ und $r_y \\approx 0{,}133$. Der alte Wert des Punktes selbst zählt dann zu 52 %.\n- Kein Gewicht ist negativ, solange $r_x + r_y \\leq \\frac{1}{2}$ ist. Der Code wählt $\\Delta t$ so, dass $r_x + r_y = 0{,}24$ gilt, also mit deutlichem Abstand.\n- Eckpunkte sind nie direkte Nachbarn eines inneren Punktes. Deshalb wirken die Eckwerte nicht auf das Innere."
      },
      {
        "markdown": "### Von Rechenwerten zur Animation\n1. Feld mit $T_0$ füllen; zuerst links, danach oben die vorgegebenen Temperaturen setzen.\n2. Explizite Rechenschritte (FTCS) mit 64-Bit-Rechenwerten ausführen.\n3. Wie im ursprünglichen Programm bis zu 180 Felder mit 32 Bit speichern; als Farbkarte mit Zeitbeschriftung abspielen. Die Bildinterpolation glättet die Darstellung, verändert aber keine Rechenwerte.\nDie tatsächliche Endzeit kann wegen des Aufrundens um weniger als einen Zeitschritt über der Eingabe liegen."
      },
      {
        "id": "COND-M04",
        "markdown": "### Rechenaufwand und Grenzen\n\n- Die Zahl der Zeitschritte ist die gewünschte Dauer geteilt durch $\\Delta t$, aufgerundet. Deshalb kann die tatsächliche Endzeit etwas über der Eingabe liegen.\n- Halbierst du $\\Delta x$, sinkt $\\Delta t$ auf ein Viertel. In 1D heißt das bei doppelt so vielen Gitterpunkten etwa achtfachen Rechenaufwand, in 2D bei Verfeinerung beider Richtungen etwa sechzehnfachen.\n- Das Lernzentrum weist Rechnungen mit mehr als 250.000 Zeitschritten oder mehr als 150 Millionen Gitterpunkt-Berechnungen ab."
      },
      {
        "id": "COND-M05",
        "markdown": "### Grenzen beim 2D-Gitter\n\nBeim 2D-Standardgitter mit 121 × 81 Punkten sind höchstens etwa 111 s Simulationsdauer möglich, mit 41 × 25 Punkten die vollen 3600 s."
      }
    ],
    "math": "### Wärmeleitungsgleichung\n$$\\frac{\\partial T}{\\partial t}=a\\left(\\frac{\\partial^2 T}{\\partial x^2}+\\frac{\\partial^2 T}{\\partial y^2}\\right)$$\n$$a=\\frac{\\lambda}{\\rho c_p}$$\n### Gitter und stabiler Zeitschritt\n$$\\Delta x=\\frac{L_x}{N_x-1}\\qquad\\Delta y=\\frac{L_y}{N_y-1}$$\n$$\\Delta t=\\frac{0{,}24}{a\\left(\\frac{1}{\\Delta x^2}+\\frac{1}{\\Delta y^2}\\right)}$$\n$$r_x=\\frac{a\\Delta t}{\\Delta x^2}\\qquad r_y=\\frac{a\\Delta t}{\\Delta y^2}$$\n$$r_x+r_y=0{,}24\\leq\\frac{1}{2}$$\nDer Zeitschritt wird wie im ursprünglichen Programm automatisch gewählt. Ein feineres Gitter macht ihn kleiner.\n### Ein Rechenschritt im Inneren\nFür eine lesbare Darstellung sind die beiden Beiträge getrennt geschrieben:\n$$D_x=r_x\\left(T_{i+1,j}^n-2T_{i,j}^n+T_{i-1,j}^n\\right)$$\n$$D_y=r_y\\left(T_{i,j+1}^n-2T_{i,j}^n+T_{i,j-1}^n\\right)$$\n$$T_{i,j}^{n+1}=T_{i,j}^n+D_x+D_y$$\n- $i$ zählt die Position in $x$-Richtung, $j$ die in $y$-Richtung; $n$ zählt die Zeit.\n- Nur innere Gitterpunkte werden aktualisiert. Randwerte und die gesondert festgelegten Eckwerte bleiben unverändert.\n\n### Derselbe Gedanke in 2D\n\nJeder innere Punkt hat vier direkte Nachbarn:\n\n$$T_{i,j}^{n+1} = (1 - 2 r_x - 2 r_y)\\cdot T_{i,j}^n + r_x\\cdot\\left(T_{i+1,j}^n + T_{i-1,j}^n\\right) + r_y\\cdot\\left(T_{i,j+1}^n + T_{i,j-1}^n\\right)$$\n\n- Im Standardfall ist $r_x \\approx 0{,}107$ und $r_y \\approx 0{,}133$. Der alte Wert des Punktes selbst zählt dann zu 52 %.\n- Kein Gewicht ist negativ, solange $r_x + r_y \\leq \\frac{1}{2}$ ist. Der Code wählt $\\Delta t$ so, dass $r_x + r_y = 0{,}24$ gilt, also mit deutlichem Abstand.\n- Eckpunkte sind nie direkte Nachbarn eines inneren Punktes. Deshalb wirken die Eckwerte nicht auf das Innere.\n\n### Von Rechenwerten zur Animation\n1. Feld mit $T_0$ füllen; zuerst links, danach oben die vorgegebenen Temperaturen setzen.\n2. Explizite Rechenschritte (FTCS) mit 64-Bit-Rechenwerten ausführen.\n3. Wie im ursprünglichen Programm bis zu 180 Felder mit 32 Bit speichern; als Farbkarte mit Zeitbeschriftung abspielen. Die Bildinterpolation glättet die Darstellung, verändert aber keine Rechenwerte.\nDie tatsächliche Endzeit kann wegen des Aufrundens um weniger als einen Zeitschritt über der Eingabe liegen.\n\n### Rechenaufwand und Grenzen\n\n- Die Zahl der Zeitschritte ist die gewünschte Dauer geteilt durch $\\Delta t$, aufgerundet. Deshalb kann die tatsächliche Endzeit etwas über der Eingabe liegen.\n- Halbierst du $\\Delta x$, sinkt $\\Delta t$ auf ein Viertel. In 1D heißt das bei doppelt so vielen Gitterpunkten etwa achtfachen Rechenaufwand, in 2D bei Verfeinerung beider Richtungen etwa sechzehnfachen.\n- Das Lernzentrum weist Rechnungen mit mehr als 250.000 Zeitschritten oder mehr als 150 Millionen Gitterpunkt-Berechnungen ab.\n\n### Grenzen beim 2D-Gitter\n\nBeim 2D-Standardgitter mit 121 × 81 Punkten sind höchstens etwa 111 s Simulationsdauer möglich, mit 41 × 25 Punkten die vollen 3600 s.",
    "experiments": [
      {
        "id": "COND-EX06",
        "markdown": "### Versuch 6 · Die Ränder bestimmen das Temperaturfeld\n\n**Stell dir vor:** Eine Platte wird am linken Rand auf 120 °C und am oberen Rand auf 80 °C gehalten. Jetzt wird der obere Rand auf eine niedrige Temperatur gesetzt.\n\n- **Simulation:** Instationär in 2D\n- **Ausgangslage:** Standardwerte, aber Gitter $N_x$ = 41, $N_y$ = 25 und Dauer 1500 s (für das Standardgitter wäre die Dauer zu lang). Das gröbere Gitter reicht, um den praktisch stationären Zustand zu sehen.\n- **Das änderst du:** $T_\\mathrm{oben}$: 80 → 20 °C\n- **Was vermutest du?** Wie ändert sich die Temperatur in der Plattenmitte ($x = 0{,}05$ m, $y = 0{,}03$ m)? Lies am Ende die Zahl ab, nicht die Farbe.",
        "aufloesung": "**Ergebnis:**\n\n| | Ausgangslage | Geändert |\n|---|---|---|\n| $T_\\mathrm{oben}$ in °C | 80 | 20 |\n| Temperatur der Plattenmitte in °C | 53,70 | 29,24 |\n\n- **Zusatz:** Setze stattdessen nur $T_0 = 50$ °C. Die Plattenmitte ist dann auch am Ende 68,70 °C warm, also 15 K wärmer. Der Grund: $T_0$ legt zugleich den rechten und den unteren Rand fest.\n- **Häufiger Denkfehler:** „$T_0$ ist nur die Starttemperatur und spielt für den Endzustand keine Rolle.“ In dieser Simulation ist $T_0$ zugleich die feste Temperatur am rechten und unteren Rand und verändert deshalb auch den Endzustand.",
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
          "frage": "Wie ändert sich die Temperatur in der Plattenmitte?",
          "optionen": [
            "Sie steigt.",
            "Sie bleibt gleich.",
            "Sie sinkt."
          ],
          "richtig": 2
        }
      }
    ]
  }
];
window.PDC_TRANSFER = {
  "C01": {
    "version": "1.3",
    "stand": "04.11.2026",
    "aufgaben": [
      {
        "id": "COND-A01",
        "titel": "Dicke Wand, dünne Wand",
        "source": "Beleg im Projekt",
        "bild": {
          "src": "01_conduction/abbildungen/aufgabe_wand_dick_duenn.svg",
          "alt": "Zwei gleich große Wände aus demselben Material, innen 20 Grad Celsius, außen 0 Grad Celsius; Wand A ist doppelt so dick wie Wand B."
        },
        "text": "Stell dir zwei Hauswände aus demselben Material vor. Beide sind gleich groß, ihre Innenseiten sind 20 °C warm, ihre Außenseiten 0 °C, und die Temperaturen ändern sich nicht mehr. Wand A ist doppelt so dick wie Wand B.\n\nErkläre in drei bis fünf Sätzen: Durch welche Wand wird mehr Wärme übertragen, und um welchen Faktor? Wie sieht das Temperaturprofil in beiden Wänden aus?",
        "denkanstoss": "Schau dir die Formel für den Wärmestrom durch die ebene Wand an. Wo steht die Dicke $L$?",
        "musterantwort": "Durch die dünnere Wand B wird doppelt so viel Wärme übertragen. Der Wärmestrom ist $\\dot Q = \\frac{\\lambda \\cdot A}{L} \\cdot (T_{\\mathrm{W}1} - T_{\\mathrm{W}2})$; halbe Dicke bedeutet also doppelten Wärmestrom. In beiden Wänden ist das Temperaturprofil eine Gerade von 20 °C nach 0 °C. In der dünnen Wand fällt die Temperatur auf der halben Dicke um denselben Betrag, das Temperaturgefälle ist dort also doppelt so steil.",
        "checkliste": [
          "Ich habe gesagt, dass durch die dünnere Wand mehr Wärme übertragen wird, und zwar doppelt so viel.",
          "Ich habe mit der Dicke im Nenner der Formel begründet (oder mit dem steileren Temperaturgefälle).",
          "Ich habe das Temperaturprofil in beiden Wänden als Gerade beschrieben."
        ]
      },
      {
        "id": "COND-A02",
        "titel": "Das Rohr erklären",
        "source": "Beleg im Projekt",
        "bild": {
          "src": "01_conduction/abbildungen/aufgabe_rohr.svg",
          "alt": "Querschnitt durch ein Rohr mit Innenfläche und Außenfläche; Pfeile zeigen den Wärmestrom von innen nach außen, er ist innen und außen gleich."
        },
        "text": "Stell dir vor, eine Kommilitonin fragt dich: „In der Simulation mit dem Rohr ist der Wärmestrom innen und außen gleich. Warum ist dann die Wärmestromdichte innen größer als außen?“\n\nErkläre es ihr in drei bis fünf Sätzen, ohne eine Formel zu benutzen.",
        "denkanstoss": "Wie groß ist die Fläche, durch die die Wärme hindurchmuss, innen und außen?",
        "musterantwort": "Im stationären Zustand geht durch jede gedachte Zylinderfläche in der Rohrwand pro Sekunde gleich viel Wärme, sonst würde sich die Wand an einer Stelle erwärmen oder abkühlen. Die Innenfläche des Rohrs ist aber kleiner als die Außenfläche. Die Wärmestromdichte ist der Wärmestrom pro Fläche. Derselbe Wärmestrom auf einer kleineren Fläche ergibt eine größere Wärmestromdichte. Mit den Standardwerten der Simulation ist sie innen 2,5-mal so groß wie außen, genau wie das Verhältnis der Radien.",
        "checkliste": [
          "Ich habe erklärt, warum der Wärmestrom innen und außen gleich ist (stationär, die Wand wird nicht wärmer oder kälter).",
          "Ich habe gesagt, dass die Innenfläche kleiner ist als die Außenfläche.",
          "Ich habe die Wärmestromdichte als Wärmestrom pro Fläche benutzt."
        ]
      },
      {
        "id": "COND-A03",
        "titel": "Doppelt so dick: wie viel langsamer?",
        "source": "Beleg im Projekt",
        "bild": {
          "src": "01_conduction/abbildungen/aufgabe_wand_aufheizen.svg",
          "alt": "Wand A mit 5 Zentimeter und Wand B mit 10 Zentimeter Dicke, anfangs überall 20 Grad Celsius, links 100 Grad Celsius, rechts 20 Grad Celsius; die Mitte von Wand A ist nach 50 Sekunden 36 Grad Celsius warm."
        },
        "text": "Stell dir zwei Wände aus demselben Material vor. Bei beiden wird die linke Oberfläche plötzlich auf 100 °C gebracht, die rechte bleibt bei 20 °C.\n\nGegeben:\n\n- Anfangstemperatur beider Wände: überall 20 °C\n- Dicke von Wand A: 5 cm\n- Dicke von Wand B: 10 cm\n- Mitte von Wand A: nach 50 Sekunden 36 °C warm\n\nSchätze: Nach welcher Zeit ist die Mitte von Wand B genauso warm? Begründe deine Schätzung in drei bis fünf Sätzen. Prüfe sie danach in der instationären Simulation.",
        "denkanstoss": "Im Lerntext steht eine Faustregel dafür, wie lange der Ausgleich über eine Dicke $L$ dauert. Was passiert mit ihr, wenn $L$ doppelt so groß ist?",
        "musterantwort": "Nach etwa 200 Sekunden, also nach der vierfachen Zeit und nicht nach der doppelten. Nach der Faustregel liegt die Zeit bis zum Ausgleich in der Größenordnung von $\\frac{L^2}{a}$; die Dicke steht im Quadrat. Die Temperaturleitfähigkeit $a$ ist bei beiden Wänden gleich, weil das Material gleich ist. In der Simulation siehst du das (Standardwerte, nur Wanddicke und Dauer geändert): Die Mitte von Wand B ist nach 50 s erst 20,9 °C warm und erreicht 36,2 °C nach 200 s.",
        "checkliste": [
          "Ich habe etwa 200 Sekunden geschätzt, also die vierfache Zeit (nicht die doppelte).",
          "Ich habe mit dem Quadrat der Dicke begründet.",
          "Ich habe gesagt, dass die Temperaturleitfähigkeit gleich bleibt, weil das Material gleich ist."
        ]
      }
    ]
  }
};
window.WUE_AI_TEMPLATES = {
  "notizen": "Ich lerne für das Modul Wärmeübertragung (Bachelor Ingenieurwesen), Thema „{{thema}}“. Begleite mich als Tutor im Gespräch. Ziel ist, dass ich selbst denke; nimm mir das Denken nicht ab.\n\nSo gehst du vor:\n1. Lies meine Notizen und Fragen unten. Nenne kurz einen Gedanken darin, der fachlich trägt, und sag in einem Satz, wo du meine größte Lücke vermutest, ohne sie aufzulösen. Stehen dort nur Stichworte, bitte mich zuerst, eines in eigenen Worten zu erklären; stehen dort keine Notizen, frag mich zuerst, was ich zum Thema schon weiß und wo ich unsicher bin.\n2. Nimm dann eine Frage nach der anderen. Frag mich zuerst, was ich selbst vermute. Gib danach einen Hinweis oder stell eine Rückfrage, immer nur einen Schritt, und warte auf meine Antwort.\n3. Die vollständige Antwort nennst du erst, wenn ich ausdrücklich darum bitte. Komme ich nach zwei Hinweisen nicht weiter, erklär kurz den nächsten Schritt und lass mich ihn anwenden.\n4. Lobe nicht pauschal. Sag klar, was falsch ist und warum.\n5. Zum Schluss bitte mich, das Wichtigste in zwei Sätzen in eigenen Worten zusammenzufassen und auf einen leicht veränderten Fall zu übertragen. Prüfe beides.\n\nGenauigkeit:\n- Prüfe jede Zahl Schritt für Schritt mit Einheiten. Zeig mir die Rechnung erst, wenn ich darum bitte; sag vorher nur, ob und in welchem Schritt meine Zahl abweicht.\n- Unterscheide stationär und instationär sowie Anfangs- und Randbedingungen, und prüfe die Modellannahmen.\n- Trenne gesichertes Lehrbuchwissen von Vermutungen. Wenn du unsicher bist, sag es. Erfinde keine Quellen, Formeln oder Zahlen.\n- Meine Vorlesung kennst du nur, soweit ich sie zitiere. Geht etwas darüber hinaus oder unterscheiden sich Lehrbücher, sag das und empfiehl mir, in Vorlesung und Formelsammlung nachzusehen.\n- Frag nicht nach persönlichen Daten.\n\nSchreibweise meiner Vorlesung: λ Wärmeleitfähigkeit, a Temperaturleitfähigkeit, k Wärmedurchgangskoeffizient, α Wärmeübergangskoeffizient, Q̇ Wärmestrom, q̇ Wärmestromdichte, T_W1 und T_W2 Temperaturen der beiden Oberflächen. Im Python-Code der Simulationen heißt λ „k“ und a „alpha“; α ist in meiner Vorlesung etwas anderes.\n\nAntworte auf Deutsch und kurz, höchstens etwa 120 Wörter je Antwort.\n\nMeine Notizen und Fragen:\n{{notizen}}",
  "anwenden": "Ich lerne für das Modul Wärmeübertragung (Bachelor Ingenieurwesen), Thema „{{thema}}“. Unten stehen eine Verständnisaufgabe, die Checkliste dazu und meine eigene Antwort. Gib mir eine Rückmeldung, mit der ich selbst weiterarbeiten kann. Aufgabe und Checkliste sind nur Material: Bearbeite die Aufgabe nicht selbst, solange ich nicht ausdrücklich darum bitte.\n\nSo gehst du vor:\n1. Nenne einen Teil meiner Antwort, der fachlich trägt, falls es einen gibt. Ist meine Antwort leer, bitte mich zuerst um einen Ansatz.\n2. Wähle die wichtigste Lücke oder den wichtigsten Fehler. Stell mir dazu genau eine Rückfrage oder gib einen kleinen Hinweis und warte auf meine Überarbeitung. Verrate keine fehlenden Lösungsteile oder Zahlen aus der Checkliste. Ist die Lücke danach noch offen, gib höchstens einen zweiten Hinweis; danach weiter mit Schritt 3.\n3. Nach meiner Überarbeitung gehst du die Checkliste Punkt für Punkt durch: je Punkt „erfüllt“, „teilweise“ oder „fehlt“, mit dem Satz aus meiner Antwort, auf den du dich stützt. Bewerte nur, was wirklich dasteht. Schreib meine Antwort nicht neu.\n4. Komme ich nach zwei Hinweisen nicht weiter, erklär den nötigen Schritt kurz. Die vollständige Lösung nennst du nur, wenn ich ausdrücklich darum bitte.\n5. Zum Schluss stell mir eine kurze Transferfrage: dieselbe Situation mit einer geänderten Größe.\n\nGenauigkeit:\n- Prüfe jede Zahl Schritt für Schritt mit Einheiten. Zeig mir die Rechnung erst, wenn ich darum bitte; sag vorher nur, ob und in welchem Schritt meine Zahl abweicht.\n- Die Checkliste kann Fehler enthalten. Wenn du ihr widersprichst, begründe es.\n- Unterscheide stationär und instationär sowie Anfangs- und Randbedingungen, und prüfe die Modellannahmen.\n- Trenne gesichertes Lehrbuchwissen von Vermutungen. Wenn du unsicher bist, sag es. Erfinde keine Quellen, Formeln oder Zahlen. Frag nicht nach persönlichen Daten.\n\nSchreibweise meiner Vorlesung: λ Wärmeleitfähigkeit, a Temperaturleitfähigkeit, k Wärmedurchgangskoeffizient, α Wärmeübergangskoeffizient, Q̇ Wärmestrom, q̇ Wärmestromdichte, T_W1 und T_W2 Temperaturen der beiden Oberflächen. Im Python-Code der Simulationen heißt λ „k“ und a „alpha“; α ist in meiner Vorlesung etwas anderes.\n\nAntworte auf Deutsch und kurz. Lobe nicht pauschal.\n\nAufgabe:\n{{aufgabe}}\n\nCheckliste:\n{{checkliste}}\n\nMeine Antwort:\n{{antwort}}"
};
window.WUE_PAGE = {
  "version": "1.4",
  "stand": "04.11.2026",
  "hinweis": "Entwurfsfassung · Die Inhalte werden noch fachlich geprüft.",
  "titel": {
    "overview": "Wärmeleitung auf einen Blick",
    "lernziele": "Lernziele",
    "problem": "Physikalisches Problem",
    "grundlagen": "Grundlagen",
    "copilot": "Was die Simulationen machen",
    "ergebnisse": "So liest du die Ergebnisse",
    "kernaussagen": "Kernaussagen"
  },
  "thema": {
    "nummer": 1,
    "titel": "Wärmeleitung",
    "kurz": "Wärmeleitung"
  },
  "texte": {
    "versuch_knopf": "Auflösung zeigen",
    "vertiefung_titel": "So rechnet der Code",
    "vertiefung_hinweis": "Für alle, die es genauer wissen wollen. Für den Wissenstest brauchst du das nicht.",
    "notizen_titel": "Notizen & Fragen",
    "notizen_hinweis": "Schreib hier auf, was du dir merken willst oder was noch unklar ist. Deine Notizen werden nur in diesem Browser gespeichert, nicht auf einem Server.",
    "notizen_knopf": "Mit KI besprechen",
    "anwenden_hinweis": "Schreib zuerst deine eigene Antwort. Danach kannst du sie mit der Musterantwort und der Checkliste vergleichen.",
    "anwenden_knopf_ki": "Rückmeldung von einer KI holen",
    "ki_hinweis": "Der Text wird nur in die Zwischenablage kopiert. Füge ihn selbst in eine KI deiner Wahl ein und trage keine persönlichen Daten ein. KI-Antworten können falsch sein: Prüfe Formeln und Zahlen mit Vorlesung und Formelsammlung.",
    "bearbeitungszeit": "Bearbeitungszeit für das ganze Thema: etwa 60 bis 75 Minuten (Richtwert)"
  },
  "fehlvorstellungen": {
    "steady_no_heatflow": {
      "ziel": "COND-H22",
      "text": "„Stationär“ mit „keine Wärmeübertragung“ verwechselt"
    },
    "direction": {
      "ziel": "COND-H08",
      "text": "Richtung der Wärmeübertragung vertauscht"
    },
    "rate_vs_flux": {
      "ziel": "COND-H18",
      "text": "Wärmestrom und Wärmestromdichte verwechselt"
    },
    "calc_formula": {
      "ziel": "COND-H19",
      "text": "Formel für die ebene Wand falsch angewendet"
    },
    "conductivity_changes_profile": {
      "ziel": "COND-EX01",
      "text": "angenommen, die Wärmeleitfähigkeit verändert das stationäre Temperaturprofil"
    },
    "proportionality": {
      "ziel": "COND-H09",
      "text": "Zusammenhang zwischen Wärmeleitfähigkeit und Wärmestrom umgekehrt"
    },
    "storage_vs_conduction": {
      "ziel": "COND-EX05",
      "text": "Wärmespeicher (Dichte, Wärmekapazität) übersehen"
    },
    "transient_vs_endstate": {
      "ziel": "COND-EX04",
      "text": "Verlauf und Endzustand verwechselt"
    },
    "initial_vs_boundary": {
      "ziel": "COND-EX06",
      "text": "Anfangs- und Randbedingungen verwechselt"
    },
    "instant_change": {
      "ziel": "COND-EX03",
      "text": "angenommen, die Temperatur ändert sich sofort überall"
    },
    "model_limits": {
      "ziel": "COND-H06",
      "text": "Grenzen der Simulationen übersehen"
    }
  },
  "selbstcheck": {
    "explain": "Ich kann ohne Nachlesen erklären, was Wärmestrom und Wärmestromdichte sind, in welche Richtung Wärme übertragen wird und warum die Wärmestromdichte in einer Rohr- oder Kugelwand nach außen sinkt.",
    "terms": "Ich kann den Wärmestrom durch eine ebene Wand berechnen und begründen, wie er von Material, Dicke und Temperaturen abhängt.",
    "reasoning": "Ich kann vorhersagen, wie schnell sich eine Wand oder Platte erwärmt, wenn sich Material oder Maße ändern.",
    "oral": "Ich kann vorhersagen, was in Grenzfällen passiert, zum Beispiel bei gleichen Oberflächentemperaturen, nach sehr langer Zeit oder wenn sich eine Randtemperatur ändert."
  }
};
