window.WUE_TOPIC_DATA ||= {};
window.WUE_TOPIC_DATA["T02"] = {
  "lesson": {
    "id": "T02",
    "chapter": "02_convection",
    "track": "core",
    "title": "Konvektion",
    "shortTitle": "Konvektion",
    "number": 2,
    "markdown": "Stell dir vor, du stehst an einem warmen Sommertag vor einem Ventilator. Die Luft wird dadurch nicht kälter, und trotzdem kühlt sie dich, solange sie kälter ist als deine Haut: Die bewegte Luft transportiert Wärme von deiner Haut weg.\nDas ist **Konvektion**: In einer strömenden Flüssigkeit oder einem strömenden Gas (kurz: Fluid) wird Energie auf zwei Wegen zugleich transportiert, durch Wärmeleitung im Fluid (wie in Thema 1) und durch die Strömung, die das Fluid samt seiner Energie mitnimmt.\nIn diesem Thema geht es um den **konvektiven Wärmeübergang**: die Wärmeübertragung zwischen der Oberfläche eines festen Körpers und einem Fluid, das an ihr vorbeiströmt. Beschrieben wird er durch den Wärmeübergangskoeffizienten $\\alpha$.\n\nVier Begriffe brauchst du in diesem Thema immer wieder:\n\n- **Wärmeübergangskoeffizient** $\\alpha$: Wärmestrom je Quadratmeter Oberfläche und je Kelvin Temperaturdifferenz zwischen Oberfläche und Fluid (in $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$).\n- **Erzwungene Konvektion:** Die Strömung wird von außen aufgeprägt, zum Beispiel durch einen Ventilator oder eine Pumpe.\n- **Freie Konvektion:** Die Strömung entsteht durch Auftrieb: Wärmeres Fluid hat eine kleinere Dichte und steigt auf, kälteres sinkt ab, zum Beispiel über einem Heizkörper oder an einer kalten Fensterscheibe.\n- **Rippe (Kühlrippe):** ein dünnes Blech oder ein Stift, der aus einer Oberfläche herausragt und die Fläche für den Wärmeübergang vergrößert, zum Beispiel am Kühlkörper eines Prozessors.\n\nIm Reiter „Simulationen“ probierst du Konvektion in zwei Simulationen selbst aus: an einer **ebenen Oberfläche ohne Rippe** und an einer **Rippe auf einer warmen Wand**."
  },
  "simulations": [
    {
      "model": "convection_no_fin",
      "name": "Wärmeübertragung ohne Rippe",
      "shortName": "Ohne Rippe",
      "original": "Non-fin(3).txt",
      "subtitle": "Ebene Oberfläche an strömender Luft",
      "source": "Beleg im Projekt",
      "python": "02_convection/non_fin.py",
      "notebook": "02_convection/non_fin.ipynb",
      "readingHint": "Die Gerade zeigt den Wärmestrom über der Oberflächentemperatur; dein Fall ist der Punkt.",
      "intro": "Eine ebene Oberfläche mit der Fläche $A$ und der Temperatur $T_\\mathrm{W}$ gibt Wärme an Luft ab, die an ihr entlangströmt. Die Luft hat weit weg von der Oberfläche die Temperatur $T_\\infty$. Die Simulation berechnet den Wärmestrom mit dem Newton'schen Abkühlungsgesetz:\n\n$$\\dot Q = \\alpha \\cdot A \\cdot (T_\\mathrm{W} - T_\\infty)$$\n\nDen Wärmeübergangskoeffizienten $\\alpha$ gibst du vor; die Strömung selbst wird nicht berechnet.\n\nDu siehst die Gerade $\\dot Q$ über $T_\\mathrm{W}$ für deine Einstellung; dein Fall ist als Punkt markiert. Die Zahlen stehen im Feld „Rechenwerte“. Die Skizze zeigt die Oberfläche (eine ebene Platte) in der strömenden Luft, nach einer Rechnung mit deinen Werten.",
      "parameters": "| Regler | Bedeutung | Bereich | Standard |\n|---|---|---|---|\n| $\\alpha$ | Wärmeübergangskoeffizient | 1 bis 50 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ | 25 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ |\n| $A$ | Fläche der Oberfläche | 0,01 bis 5 m² | 0,20 m² |\n| $T_\\infty$ | Temperatur der Luft weit weg von der Oberfläche | 0 bis 40 °C | 20 °C |\n| $T_\\mathrm{W}$ | Temperatur der Oberfläche | 20 bis 200 °C | 80 °C |\n\n- **Achse:** Die Achse für $\\dot Q$ wählt die Simulation passend zu deinem Fall in festen Stufen (1.000, 2.000, 5.000, 10.000, 20.000 oder 50.000 W), so dass dein Punkt immer ganz zu sehen ist. Größer als 50.000 W kann der Wärmestrom mit den Reglern nicht werden.\n- **Nulllinie:** Die betonte waagrechte Linie ist $\\dot Q$ = 0. Liegt dein Punkt darunter, ist die Oberfläche kälter als die Luft und nimmt Wärme auf.\n- **Gestrichelte Linie:** Sie markiert die Lufttemperatur $T_\\infty$. Dort schneidet die Gerade die Nulllinie.\n- **Bereich von $\\alpha$:** 1 bis 50 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ entspricht freier und schwacher erzwungener Konvektion in Gasen; das Prozessorbeispiel aus dem Lerntext ($\\alpha$ = 150) liegt darüber.",
      "units": "| Zeichen | Größe | Einheit | Name im Code |\n|---|---|---|---|\n| $\\alpha$ | Wärmeübergangskoeffizient | $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ | `h` |\n| $A$ | Fläche | m² | `A` |\n| $T_\\mathrm{W}$ | Temperatur der Oberfläche (Wand) | °C | `Ts_case`, `Ts_values`, `Ts` |\n| $T_\\infty$ | Temperatur der Luft | °C | `Tinf` |\n| $T_\\mathrm{W} - T_\\infty$ | Temperaturdifferenz | K | `dT` |\n| $\\dot Q$ | Wärmestrom | W | `Q_case`, `Q_values` |\n| $\\dot q$ | Wärmestromdichte | $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ | (nicht im Code) |\n\nTemperaturdifferenzen stehen in K, wie in der Vorlesung.",
      "mathParts": [
        {
          "id": "CONV-M01",
          "markdown": "### Was der Wärmeübergangskoeffizient bedeutet\n\nWie $\\alpha$ mit dem Temperaturgradienten des Fluids an der Oberfläche zusammenhängt, steht im Lerntext (Grundlagen). Um $\\alpha$ so zu berechnen, müsstest du das Temperaturfeld in der Strömung kennen. Grob gilt $\\alpha \\approx \\frac{\\lambda}{\\delta_T}$ mit der Dicke $\\delta_T$ der Temperaturgrenzschicht. Für Luft ($\\lambda \\approx 0{,}026\\ \\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ bei Raumtemperatur) entspricht der Standardwert $\\alpha = 25\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ also einer Grenzschicht in der Größenordnung von 1 mm ($\\frac{\\lambda}{\\alpha}$ = 1,04 mm). In der Vorlesung bestimmst du $\\alpha$ über die Nußelt-Zahl; in der Simulation gibst du $\\alpha$ direkt vor."
        },
        {
          "id": "CONV-M02",
          "markdown": "### Rechnung im Code\n\nDer Code löst keine Gleichung; er setzt in das Newton'sche Abkühlungsgesetz ein:\n\n$$\\dot Q = \\alpha \\cdot A \\cdot (T_\\mathrm{W} - T_\\infty)$$\n\n- **Dein Fall:** einmal mit deinen Werten. Das ist der Punkt im Diagramm und die Zahl im Feld „Rechenwerte“.\n- **Gerade:** für 300 Werte von $T_\\mathrm{W}$ zwischen 0 und 200 °C. Sie ist null bei $T_\\mathrm{W} = T_\\infty$ und hat die Steigung $\\alpha \\cdot A$.\n\n**Probe mit den Standardwerten:**\n\n$$\\dot Q = 25\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2 \\cdot \\mathrm{K}} \\cdot 0{,}20\\ \\mathrm{m}^2 \\cdot (80 - 20)\\ \\mathrm{K} = 300\\ \\mathrm{W}$$\n\nDie Steigung der Geraden ist $\\alpha \\cdot A = 5\\ \\frac{\\mathrm{W}}{\\mathrm{K}}$: Jedes Kelvin, um das die Oberfläche wärmer ist, bringt 5 W mehr. Bei $T_\\mathrm{W}$ = 200 °C wären es 900 W."
        }
      ],
      "math": "### Was der Wärmeübergangskoeffizient bedeutet\n\nWie $\\alpha$ mit dem Temperaturgradienten des Fluids an der Oberfläche zusammenhängt, steht im Lerntext (Grundlagen). Um $\\alpha$ so zu berechnen, müsstest du das Temperaturfeld in der Strömung kennen. Grob gilt $\\alpha \\approx \\frac{\\lambda}{\\delta_T}$ mit der Dicke $\\delta_T$ der Temperaturgrenzschicht. Für Luft ($\\lambda \\approx 0{,}026\\ \\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ bei Raumtemperatur) entspricht der Standardwert $\\alpha = 25\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ also einer Grenzschicht in der Größenordnung von 1 mm ($\\frac{\\lambda}{\\alpha}$ = 1,04 mm). In der Vorlesung bestimmst du $\\alpha$ über die Nußelt-Zahl; in der Simulation gibst du $\\alpha$ direkt vor.\n\n### Rechnung im Code\n\nDer Code löst keine Gleichung; er setzt in das Newton'sche Abkühlungsgesetz ein:\n\n$$\\dot Q = \\alpha \\cdot A \\cdot (T_\\mathrm{W} - T_\\infty)$$\n\n- **Dein Fall:** einmal mit deinen Werten. Das ist der Punkt im Diagramm und die Zahl im Feld „Rechenwerte“.\n- **Gerade:** für 300 Werte von $T_\\mathrm{W}$ zwischen 0 und 200 °C. Sie ist null bei $T_\\mathrm{W} = T_\\infty$ und hat die Steigung $\\alpha \\cdot A$.\n\n**Probe mit den Standardwerten:**\n\n$$\\dot Q = 25\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2 \\cdot \\mathrm{K}} \\cdot 0{,}20\\ \\mathrm{m}^2 \\cdot (80 - 20)\\ \\mathrm{K} = 300\\ \\mathrm{W}$$\n\nDie Steigung der Geraden ist $\\alpha \\cdot A = 5\\ \\frac{\\mathrm{W}}{\\mathrm{K}}$: Jedes Kelvin, um das die Oberfläche wärmer ist, bringt 5 W mehr. Bei $T_\\mathrm{W}$ = 200 °C wären es 900 W.",
      "experiments": [
        {
          "id": "CONV-EX01",
          "markdown": "### Versuch 1 · Stärker anblasen\n\n**Stell dir vor:** Ein Ventilator bläst stärker über eine warme Platte. Die Luft bleibt 20 °C warm, sie strömt nur schneller.\n\n- **Simulation:** Ohne Rippe\n- **Ausgangslage:** Standardwerte (Knopf „Ausgangslage einstellen“)\n- **Das änderst du:** $\\alpha$: 25 → 50 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$\n- **Was vermutest du?** Wie ändert sich der Wärmestrom?",
          "aufloesung": "| | Ausgangslage | Geändert |\n|---|---|---|\n| $\\alpha$ in $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ | 25 | 50 |\n| $\\dot Q$ in W | 300 | 600 |\n\n- **Ergebnis:** Der Wärmestrom verdoppelt sich. Die Gerade wird doppelt so steil.\n- **Warum?** Der Wärmestrom ist proportional zu $\\alpha$: $\\dot Q = \\alpha \\cdot A \\cdot (T_\\mathrm{W} - T_\\infty)$. Schnellere Strömung macht die Temperaturgrenzschicht dünner, deshalb wird $\\alpha$ größer. Nach Vorlesung 03 (Konvektion) wächst $\\alpha$ bei laminarer Strömung längs einer Platte etwa mit der Wurzel der Geschwindigkeit ($Nu \\sim Re^{1/2}$); für doppeltes $\\alpha$ müsste die Luft etwa viermal so schnell strömen.\n- **Häufiger Denkfehler:** „Stärker anblasen kühlt, weil die Luft dadurch kälter wird.“ Die Luft bleibt 20 °C warm; größer wird nur $\\alpha$.",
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
            "frage": "Wie ändert sich der Wärmestrom?",
            "optionen": [
              "Er verdoppelt sich, weil er proportional zum Wärmeübergangskoeffizienten ist.",
              "Er steigt auf mehr als das Doppelte, weil die Luft zusätzlich kälter wird.",
              "Er bleibt gleich, weil sich die Temperaturen nicht ändern."
            ],
            "richtig": 0
          }
        },
        {
          "id": "CONV-EX02",
          "markdown": "### Versuch 2 · Beide wärmer\n\n**Stell dir vor:** Oberfläche und Luft werden beide um 20 K wärmer: Die Oberfläche hat 100 °C, die Luft 40 °C. $\\alpha$ und $A$ bleiben gleich.\n\n- **Simulation:** Ohne Rippe\n- **Ausgangslage:** Standardwerte (Knopf „Ausgangslage einstellen“)\n- **Das änderst du:** $T_\\mathrm{W}$: 80 → 100 °C; $T_\\infty$: 20 → 40 °C\n- **Was vermutest du?** Wird mehr, weniger oder gleich viel Wärme übertragen?",
          "aufloesung": "| | Ausgangslage | Geändert |\n|---|---|---|\n| $T_\\mathrm{W}$ in °C | 80 | 100 |\n| $T_\\infty$ in °C | 20 | 40 |\n| $T_\\mathrm{W} - T_\\infty$ in K | 60 | 60 |\n| $\\dot Q$ in W | 300 | 300 |\n\n- **Ergebnis:** Der Wärmestrom bleibt gleich. Die Gerade rückt um 20 K nach rechts, ihre Steigung bleibt gleich.\n- **Warum?** In der Simulation bleibt $\\alpha$ gleich. Dann zählt nur die Temperaturdifferenz $T_\\mathrm{W} - T_\\infty$, und die bleibt 60 K.\n- **Häufiger Denkfehler:** „Eine heißere Oberfläche gibt immer mehr Wärme ab.“ Bei gegebenem $\\alpha$ kommt es auf die Differenz zur Luft an, nicht auf die Temperaturen selbst. In Wirklichkeit ändern sich die Stoffwerte der Luft und damit $\\alpha$ etwas mit der Temperatur. Außerdem gibt eine heißere Oberfläche mehr Wärme durch Strahlung ab. Beides rechnet die Simulation nicht.",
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
            "frage": "Wird mehr, weniger oder gleich viel Wärme übertragen?",
            "optionen": [
              "Mehr, weil die Oberfläche jetzt 20 K heißer ist.",
              "Weniger, weil die Luft jetzt 20 K wärmer ist.",
              "Gleich viel, weil die Differenz gleich bleibt."
            ],
            "richtig": 2
          }
        },
        {
          "id": "CONV-EX03",
          "markdown": "### Versuch 3 · Gleich warm\n\n**Stell dir vor:** Die Oberfläche kühlt ab, bis sie genauso warm ist wie die Luft: beide 20 °C. Die Luft strömt weiter an ihr entlang.\n\n- **Simulation:** Ohne Rippe\n- **Ausgangslage:** Standardwerte (Knopf „Ausgangslage einstellen“)\n- **Das änderst du:** $T_\\mathrm{W}$: 80 → 20 °C\n- **Was vermutest du?** Wird dann noch Wärme übertragen?",
          "aufloesung": "| | Ausgangslage | Geändert |\n|---|---|---|\n| $T_\\mathrm{W}$ in °C | 80 | 20 |\n| $\\dot Q$ in W | 300 | 0 |\n\n- **Ergebnis:** Es wird keine Wärme mehr übertragen. Der Punkt liegt auf der Nulllinie, genau bei der gestrichelten Linie der Lufttemperatur.\n- **Warum?** Ohne Temperaturdifferenz gibt es keinen Wärmestrom: $\\dot Q = \\alpha \\cdot A \\cdot 0\\ \\mathrm{K} = 0\\ \\mathrm{W}$, egal wie groß $\\alpha$ ist.\n- **Häufiger Denkfehler:** „Strömende Luft kühlt immer.“ Sie kühlt nur, solange sie kälter ist als die Oberfläche. Ist sie wärmer, nimmt die Oberfläche Wärme auf.",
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
            "frage": "Wird dann noch Wärme übertragen?",
            "optionen": [
              "Ja, weil die Luft weiter an der Oberfläche entlangströmt.",
              "Ja, aber nur noch wenig, weil die Oberfläche noch Wärme gespeichert hat.",
              "Nein, weil keine Temperaturdifferenz mehr besteht."
            ],
            "richtig": 2
          }
        }
      ]
    },
    {
      "model": "convection_fin",
      "name": "Wärmeübertragung mit Rippe",
      "shortName": "Mit Rippe",
      "original": "Fin(3).txt",
      "subtitle": "Gerade Rippe auf einer warmen Wand",
      "source": "Beleg im Projekt",
      "python": "02_convection/fin.py",
      "notebook": "02_convection/fin.ipynb",
      "readingHint": "Die Kurve zeigt die Temperatur der Rippe vom Fuß bis zur Spitze; die gestrichelte Linie markiert die Lufttemperatur.",
      "intro": "Eine gerade Rippe mit überall gleichem Querschnitt sitzt auf einer Wand mit der Temperatur $T_\\mathrm{W}$. In der Rippe wird Wärme vom Fuß zur Spitze geleitet; über ihre Oberfläche und die Spitze gibt sie Wärme durch Konvektion an die Luft mit $T_\\infty$ ab. Die Simulation berechnet das Temperaturprofil $T(x)$ mit der analytischen Lösung der Rippengleichung, dazu den Wärmestrom der Rippe $\\dot Q_\\mathrm{R}$ und den Verstärkungsfaktor $\\varepsilon_\\mathrm{R}$.\n\nDu siehst das Temperaturprofil vom Fuß ($x = 0$) bis zur Spitze ($x = L$) und die gestrichelte Linie bei $T_\\infty$. Im Feld „Rechenwerte“ zeigt die Simulation den Wärmestrom mit und ohne Rippe, den Verstärkungsfaktor, die Temperatur der Spitze und außerdem $A_\\mathrm{quer}$, $U$, $m$ und den Wärmestrom über die Spitze. Die Skizze zeigt die Rippe, nach einer Rechnung mit deinen Werten.",
      "parameters": "| Regler | Bedeutung | Bereich | Standard |\n|---|---|---|---|\n| $\\alpha$ | Wärmeübergangskoeffizient an Oberfläche und Spitze | 1 bis 200 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ | 25 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ |\n| $\\lambda$ | Wärmeleitfähigkeit der Rippe | 5 bis 400 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ | 200 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ |\n| $L$ | Länge der Rippe | 10 bis 200 mm | 50 mm |\n| $b$ | Breite der Rippe | 5 bis 80 mm | 20 mm |\n| $s$ | Dicke der Rippe | 0,5 bis 10 mm | 2 mm |\n| $T_\\mathrm{W}$ | Temperatur der Wand am Fuß der Rippe | 30 bis 200 °C | 80 °C |\n| $T_\\infty$ | Temperatur der Luft | 0 bis 60 °C | 20 °C |\n\n- **Material:** $\\lambda$ = 200 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ entspricht etwa Aluminium, 15 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ etwa Edelstahl, knapp 400 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ Kupfer.\n- **Verstärkungsfaktor:** Die Simulation zeigt ihn nur an, wenn der Fuß wärmer ist als die Luft. Physikalisch hat er bei kälterem Fuß denselben Wert; nur bei gleicher Temperatur ist er nicht definiert.\n- **Diagramm:** Die Temperaturachse reicht mindestens von 0 bis 100 °C; sie wird nach oben länger, wenn $T_\\mathrm{W}$ über 95 °C liegt, und nach unten, wenn $T_\\infty$ unter 5 °C liegt. Die $x$-Achse reicht immer vom Fuß bis zur Spitze und ist in m beschriftet (der Regler für $L$ in mm).",
      "units": "| Zeichen | Größe | Einheit | Name im Code |\n|---|---|---|---|\n| $\\alpha$ | Wärmeübergangskoeffizient | $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ | `h` |\n| $\\lambda$ | Wärmeleitfähigkeit der Rippe | $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ | `k` |\n| $L$ | Länge | m (Regler in mm) | `L`, `L_mm` |\n| $b$ | Breite | m (Regler in mm) | `w`, `w_mm` |\n| $s$ | Dicke | m (Regler in mm) | `t`, `t_mm` |\n| $A_\\mathrm{quer} = b \\cdot s$ | Querschnittsfläche | m² | `Ac` |\n| $U = 2 \\cdot (b + s)$ | Umfang | m | `P` |\n| $m$ | Rippenparameter | 1/m | `m` |\n| $x$ | Ort, vom Fuß aus gezählt | m | `x` |\n| $T_\\mathrm{W}$ | Temperatur am Fuß | °C | `Tb` |\n| $T_\\infty$ | Temperatur der Luft | °C | `Tinf` |\n| $\\theta = T - T_\\infty$ | Übertemperatur | K | `theta` |\n| $\\theta_\\mathrm{W} = T_\\mathrm{W} - T_\\infty$ | Übertemperatur am Fuß | K | `theta_b` |\n| $\\dot Q_\\mathrm{R}$ | Wärmestrom der Rippe | W | `q_fin` |\n| $\\alpha \\cdot A_\\mathrm{quer} \\cdot (T_\\mathrm{W} - T_\\infty)$ | Wärmestrom ohne Rippe | W | `q_no_fin` |\n| $\\varepsilon_\\mathrm{R}$ | Verstärkungsfaktor | 1 | `effectiveness` |\n\nAchtung: Im Code heißt $\\lambda$ `k`; in der Vorlesung ist $k$ der Wärmedurchgangskoeffizient.",
      "mathParts": [
        {
          "id": "CONV-M03",
          "markdown": "### Energiebilanz an einem Stück der Rippe\n\nDie Rippengleichung ergänzt die Vorlesung (nach Incropera et al., Abschnitt 3.6); die Herleitung geht vor wie die Bilanzen in Vorlesung 05 (Bilanzierung und Wärmedurchgang). Annahmen: Der Zustand ist stationär (die betrachteten Größen ändern sich nicht mit der Zeit), $\\lambda$ und $\\alpha$ sind überall gleich, es gibt keine Wärmequelle und keine Wärmestrahlung, und die Temperatur hängt nur von $x$ ab.\n\nBetrachte ein kurzes Stück der Rippe zwischen $x$ und $x + dx$. Was durch Wärmeleitung bei $x$ hineinkommt, geht bei $x + dx$ wieder hinaus oder wird über die Oberfläche des Stücks an die Luft abgegeben:\n\n$$\\dot Q(x) = \\dot Q(x + dx) + d\\dot Q_\\mathrm{konv}$$\n\nDie Oberfläche des Stücks ist $U \\cdot dx$. Nach dem Newton'schen Abkühlungsgesetz gibt sie ab:\n\n$$d\\dot Q_\\mathrm{konv} = \\alpha \\cdot U \\cdot dx \\cdot (T - T_\\infty)$$\n\nMit der Taylor-Reihe (Abbruch nach dem linearen Glied) ist $\\dot Q(x + dx) = \\dot Q(x) + \\frac{d\\dot Q}{dx} \\cdot dx$. Eingesetzt und durch $dx$ geteilt:\n\n$$\\frac{d\\dot Q}{dx} = -\\alpha \\cdot U \\cdot (T - T_\\infty)$$\n\nIn der Rippe gilt das Fourier'sche Gesetz $\\dot Q = -\\lambda \\cdot A_\\mathrm{quer} \\cdot \\frac{dT}{dx}$. Weil $\\lambda$ und $A_\\mathrm{quer}$ überall gleich sind, ist $\\frac{d\\dot Q}{dx} = -\\lambda \\cdot A_\\mathrm{quer} \\cdot \\frac{d^2T}{dx^2}$. Eingesetzt und durch $-\\lambda \\cdot A_\\mathrm{quer}$ geteilt, folgt die **Rippengleichung**:\n\n$$\\frac{d^2T}{dx^2} = m^2 \\cdot (T - T_\\infty) \\quad \\mathrm{mit} \\quad m = \\sqrt{\\frac{\\alpha \\cdot U}{\\lambda \\cdot A_\\mathrm{quer}}}$$\n\nDas ist eine gewöhnliche Differentialgleichung 2. Ordnung. Zur Lösung braucht sie zwei Randbedingungen."
        },
        {
          "id": "CONV-M04",
          "markdown": "### Lösung der Rippengleichung\n\nMit der Übertemperatur $\\theta = T - T_\\infty$ wird die Gleichung einfacher. Weil $T_\\infty$ nicht von $x$ abhängt, ist $\\frac{d^2\\theta}{dx^2} = \\frac{d^2T}{dx^2}$, also:\n\n$$\\frac{d^2\\theta}{dx^2} = m^2 \\cdot \\theta$$\n\nUmgestellt lautet sie $\\frac{d^2\\theta}{dx^2} - m^2 \\cdot \\theta = 0$. Das ist Gleichung 5.4 der Formelsammlung, $\\frac{d^2y}{dx^2} + a \\cdot y + b = 0$. Die Buchstaben $a$ und $b$ sind dort nur Koeffizienten, nicht die Temperaturleitfähigkeit und nicht die Rippenbreite. Hier gilt $y = \\theta$, Koeffizient $a = -m^2$ und Koeffizient $b = 0$. Weil $a$ negativ ist, gilt Fall 3, und mit $\\sqrt{|a|} = m$ folgt:\n\n$$\\theta(x) = C_1 \\cdot e^{-m \\cdot x} + C_2 \\cdot e^{m \\cdot x}$$\n\nDieselbe Lösung lässt sich mit anderen Konstanten $C_3$ und $C_4$ auch mit den Hyperbelfunktionen schreiben, $\\mathrm{cosh}\\ z = \\frac{e^z + e^{-z}}{2}$ und $\\mathrm{sinh}\\ z = \\frac{e^z - e^{-z}}{2}$. Der Code nutzt die Form\n\n$$\\theta(x) = C_3 \\cdot \\mathrm{cosh}\\ (m \\cdot (L - x)) + C_4 \\cdot \\mathrm{sinh}\\ (m \\cdot (L - x))$$\n\nMit ihr lässt sich die Randbedingung an der Spitze besonders einfach einsetzen, weil bei $x = L$ gilt: $\\mathrm{cosh}\\ 0 = 1$ und $\\mathrm{sinh}\\ 0 = 0$. Schreibst du cosh und sinh als Exponentialfunktionen, erhältst du wieder die Form der Formelsammlung, mit $C_1 = \\frac{C_3 + C_4}{2} \\cdot e^{m \\cdot L}$ und $C_2 = \\frac{C_3 - C_4}{2} \\cdot e^{-m \\cdot L}$."
        },
        {
          "id": "CONV-M05",
          "markdown": "### Randbedingungen und Temperaturprofil\n\n**Am Fuß** ($x = 0$) hat die Rippe die Temperatur der Wand:\n\n$$\\theta(0) = \\theta_\\mathrm{W} = T_\\mathrm{W} - T_\\infty$$\n\n**An der Spitze** ($x = L$) gibt die Spitzenfläche $A_\\mathrm{quer}$ durch Konvektion ab, was durch Wärmeleitung dort ankommt:\n\n$$-\\lambda \\cdot A_\\mathrm{quer} \\cdot \\left(\\frac{d\\theta}{dx}\\right)_{x=L} = \\alpha \\cdot A_\\mathrm{quer} \\cdot \\theta(L)$$\n\nDie Ableitung der Lösung ist (mit $\\frac{d}{dz} \\mathrm{cosh}\\ z = \\mathrm{sinh}\\ z$, $\\frac{d}{dz} \\mathrm{sinh}\\ z = \\mathrm{cosh}\\ z$ und der inneren Ableitung $-m$):\n\n$$\\frac{d\\theta}{dx} = -m \\cdot \\left(C_3 \\cdot \\mathrm{sinh}\\ (m \\cdot (L - x)) + C_4 \\cdot \\mathrm{cosh}\\ (m \\cdot (L - x))\\right)$$\n\nBei $x = L$ folgt aus der Lösung $\\theta(L) = C_3$ und aus der Ableitung $\\left(\\frac{d\\theta}{dx}\\right)_{x=L} = -m \\cdot C_4$. Eingesetzt wird daraus $\\lambda \\cdot m \\cdot C_4 = \\alpha \\cdot C_3$, also $C_4 = M \\cdot C_3$ mit der Abkürzung\n\n$$M = \\frac{\\alpha}{m \\cdot \\lambda}$$\n\n(im Code ebenfalls `M`; bei Incropera et al. steht $M$ für eine andere Größe). Die Bedingung am Fuß, $\\theta(0) = C_3 \\cdot (\\mathrm{cosh}\\ (m \\cdot L) + M \\cdot \\mathrm{sinh}\\ (m \\cdot L)) = \\theta_\\mathrm{W}$, liefert dann $C_3$, und das Temperaturprofil ist:\n\n$$\\theta(x) = \\theta_\\mathrm{W} \\cdot \\frac{\\mathrm{cosh}\\ (m \\cdot (L - x)) + M \\cdot \\mathrm{sinh}\\ (m \\cdot (L - x))}{\\mathrm{cosh}\\ (m \\cdot L) + M \\cdot \\mathrm{sinh}\\ (m \\cdot L)}$$\n\nDer Code rechnet diese Formel für 400 Punkte zwischen Fuß und Spitze. $T(x) = T_\\infty + \\theta(x)$ ist die Kurve im Diagramm."
        },
        {
          "id": "CONV-M06",
          "markdown": "### Wärmestrom der Rippe und Verstärkungsfaktor\n\nDer Wärmestrom der Rippe ist der Wärmestrom durch ihren Fuß. Mit der Ableitung von oben bei $x = 0$, $C_4 = M \\cdot C_3$ und $C_3$ aus der Bedingung am Fuß:\n\n$$\\dot Q_\\mathrm{R} = -\\lambda \\cdot A_\\mathrm{quer} \\cdot \\left(\\frac{d\\theta}{dx}\\right)_{x=0} = \\lambda \\cdot A_\\mathrm{quer} \\cdot m \\cdot \\theta_\\mathrm{W} \\cdot \\frac{\\mathrm{sinh}\\ (m \\cdot L) + M \\cdot \\mathrm{cosh}\\ (m \\cdot L)}{\\mathrm{cosh}\\ (m \\cdot L) + M \\cdot \\mathrm{sinh}\\ (m \\cdot L)}$$\n\nOhne Rippe gäbe dieselbe Fläche $A_\\mathrm{quer}$ der Wand nur $\\alpha \\cdot A_\\mathrm{quer} \\cdot \\theta_\\mathrm{W}$ ab. Der Verstärkungsfaktor vergleicht beides:\n\n$$\\varepsilon_\\mathrm{R} = \\frac{\\dot Q_\\mathrm{R}}{\\alpha \\cdot A_\\mathrm{quer} \\cdot \\theta_\\mathrm{W}}$$\n\nIn $\\varepsilon_\\mathrm{R}$ kürzt sich $\\theta_\\mathrm{W}$ heraus. Der Verstärkungsfaktor hängt deshalb nicht von den Temperaturen ab, sondern nur von den Maßen und vom Verhältnis $\\frac{\\alpha}{\\lambda}$: $m$ und $M$ enthalten $\\alpha$ und $\\lambda$ nur in diesem Verhältnis.\n\n**Grenzfall lange Rippe:** Für große $m \\cdot L$ werden $\\mathrm{cosh}\\ (m \\cdot L)$ und $\\mathrm{sinh}\\ (m \\cdot L)$ fast gleich groß, der Bruch geht gegen 1. Dann ist\n\n$$\\dot Q_\\mathrm{R} \\approx \\lambda \\cdot A_\\mathrm{quer} \\cdot m \\cdot \\theta_\\mathrm{W} = \\sqrt{\\alpha \\cdot U \\cdot \\lambda \\cdot A_\\mathrm{quer}} \\cdot \\theta_\\mathrm{W}$$\n\nund eine noch längere Rippe bringt kaum mehr. Incropera et al. nennen $m \\cdot L$ = 2,65 als Grenze, ab der $\\mathrm{tanh}\\ (m \\cdot L)$ größer als 0,99 ist; mit Wärmeabgabe an der Spitze ist der Bruch hier noch etwas größer."
        },
        {
          "id": "CONV-M07",
          "markdown": "### Probe mit den Standardwerten\n\nMit $\\alpha$ = 25 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$, $\\lambda$ = 200 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$, $L$ = 0,05 m, $b$ = 0,02 m, $s$ = 0,002 m, $T_\\mathrm{W}$ = 80 °C und $T_\\infty$ = 20 °C, also $\\theta_\\mathrm{W}$ = 60 K:\n\n$$A_\\mathrm{quer} = 0{,}02\\ \\mathrm{m} \\cdot 0{,}002\\ \\mathrm{m} = 4{,}0 \\cdot 10^{-5}\\ \\mathrm{m}^2$$\n\n$$U = 2 \\cdot (0{,}02 + 0{,}002)\\ \\mathrm{m} = 0{,}044\\ \\mathrm{m}$$\n\n$$m = \\sqrt{\\frac{25\\ \\mathrm{W}/(\\mathrm{m}^2 \\cdot \\mathrm{K}) \\cdot 0{,}044\\ \\mathrm{m}}{200\\ \\mathrm{W}/(\\mathrm{m} \\cdot \\mathrm{K}) \\cdot 4{,}0 \\cdot 10^{-5}\\ \\mathrm{m}^2}} = \\sqrt{137{,}5\\ 1/\\mathrm{m}^2} = 11{,}726\\ \\frac{1}{\\mathrm{m}}$$\n\nDamit ist $m \\cdot L = 11{,}726\\ \\frac{1}{\\mathrm{m}} \\cdot 0{,}05\\ \\mathrm{m} = 0{,}5863$ und $M = \\frac{25\\ \\mathrm{W}/(\\mathrm{m}^2 \\cdot \\mathrm{K})}{11{,}726\\ 1/\\mathrm{m} \\cdot 200\\ \\mathrm{W}/(\\mathrm{m} \\cdot \\mathrm{K})} = 0{,}01066$, beide ohne Einheit. Mit $\\mathrm{cosh}\\ 0{,}5863 = 1{,}1769$ und $\\mathrm{sinh}\\ 0{,}5863 = 0{,}6205$:\n\n$$\\theta(L) = \\frac{60\\ \\mathrm{K}}{1{,}1769 + 0{,}01066 \\cdot 0{,}6205} = 50{,}7\\ \\mathrm{K}$$\n\nDie Spitze hat also 70,7 °C.\n\n$$\\dot Q_\\mathrm{R} = 200\\ \\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}} \\cdot 4{,}0 \\cdot 10^{-5}\\ \\mathrm{m}^2 \\cdot 11{,}726\\ \\frac{1}{\\mathrm{m}} \\cdot 60\\ \\mathrm{K} \\cdot \\frac{0{,}6205 + 0{,}01066 \\cdot 1{,}1769}{1{,}1769 + 0{,}01066 \\cdot 0{,}6205} = 5{,}63\\ \\mathrm{W} \\cdot 0{,}535 = 3{,}01\\ \\mathrm{W}$$\n\nOhne Rippe gäbe die Fläche $A_\\mathrm{quer}$ nur $25\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}} \\cdot 4{,}0 \\cdot 10^{-5}\\ \\mathrm{m}^2 \\cdot 60\\ \\mathrm{K} = 0{,}060\\ \\mathrm{W}$ ab; der Verstärkungsfaktor ist $\\varepsilon_\\mathrm{R} = \\frac{3{,}01\\ \\mathrm{W}}{0{,}060\\ \\mathrm{W}} = 50{,}2$. Die Simulation zeigt dieselben Werte, je nach Anzeige mit mehr oder weniger Nachkommastellen ($m$ = 11,73 1/m, 3,01 W, 0,06 W, 50,2; Spitze 70,7 °C).\n\n**Kontrolle der Bilanz:** Rechne die Wärmeabgabe der Oberfläche ohne die Spitze einzeln aus, als Integral von $\\alpha \\cdot U \\cdot \\theta$ über $x$ von 0 bis $L$. Mit $\\alpha \\cdot U = \\lambda \\cdot A_\\mathrm{quer} \\cdot m^2$ ergibt das\n\n$$\\lambda \\cdot A_\\mathrm{quer} \\cdot m \\cdot \\theta_\\mathrm{W} \\cdot \\frac{\\mathrm{sinh}\\ (m \\cdot L) + M \\cdot (\\mathrm{cosh}\\ (m \\cdot L) - 1)}{\\mathrm{cosh}\\ (m \\cdot L) + M \\cdot \\mathrm{sinh}\\ (m \\cdot L)} = 5{,}63\\ \\mathrm{W} \\cdot 0{,}526 = 2{,}96\\ \\mathrm{W}$$\n\nDie Spitzenfläche gibt $\\alpha \\cdot A_\\mathrm{quer} \\cdot \\theta(L)$ = 0,05 W ab. Zusammen sind das 3,01 W, genau der Wärmestrom durch den Fuß.\n\n**Lange Rippe:** Der Grenzwert $\\lambda \\cdot A_\\mathrm{quer} \\cdot m \\cdot \\theta_\\mathrm{W}$ ist hier 5,63 W. Dem nähert sich der Wärmestrom, je länger die Rippe wird: Mit $L$ = 200 mm sind es in der Simulation schon 5,53 W. Ab $m \\cdot L$ = 2,65, hier also ab $L$ = 226 mm, fehlt weniger als 1 % zum Grenzwert."
        },
        {
          "id": "CONV-M08",
          "markdown": "### Was der Code sonst noch tut\n\n- **Anzeige des Verstärkungsfaktors:** Der Code teilt durch den Wärmestrom ohne Rippe, mindestens aber durch $10^{-12}$ W. Sind Fuß und Luft gleich warm, zeigt er deshalb 0; ist der Fuß kälter, einen sehr großen negativen Wert. Die Website zeigt in beiden Fällen statt der Zahl „nicht angezeigt (Fuß nicht wärmer als die Luft)“. Bei kälterem Fuß hätte $\\varepsilon_\\mathrm{R}$ physikalisch denselben Wert wie bei wärmerem, weil sich $\\theta_\\mathrm{W}$ herauskürzt. Bei gleicher Temperatur wird keine Wärme übertragen, und $\\varepsilon_\\mathrm{R}$ ist nicht definiert.\n- **Wärmestrom über die Spitze:** Der Code rechnet ihn aus (`q_tip`). Auf der Website steht er im Feld „Rechenwerte“.\n- **Rippenwirkungsgrad:** Ihn berechnet der Code nicht. Wie er sich vom Verstärkungsfaktor unterscheidet, steht im Lerntext unter „Vertiefung: Verstärkungsfaktor und Rippenwirkungsgrad“.\n- **Eindimensional:** Der Code nimmt an, dass sich die Temperatur nur entlang $x$ ändert, nicht über Breite und Dicke. Das ist eine gute Näherung, solange die Biot-Zahl aus Vorlesung 02 (Wärmeleitung) mit der halben Dicke als Länge deutlich kleiner als 1 ist, $Bi = \\frac{\\alpha \\cdot s}{2 \\cdot \\lambda}$: Bei den Standardwerten ist $Bi = 1{,}25 \\cdot 10^{-4}$, im ungünstigsten Fall der Regler ($\\alpha$ = 200 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$, $\\lambda$ = 5 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$, $s$ = 10 mm) ist $Bi$ = 0,2. Je größer $Bi$, desto ungenauer die eindimensionale Rechnung."
        }
      ],
      "math": "### Energiebilanz an einem Stück der Rippe\n\nDie Rippengleichung ergänzt die Vorlesung (nach Incropera et al., Abschnitt 3.6); die Herleitung geht vor wie die Bilanzen in Vorlesung 05 (Bilanzierung und Wärmedurchgang). Annahmen: Der Zustand ist stationär (die betrachteten Größen ändern sich nicht mit der Zeit), $\\lambda$ und $\\alpha$ sind überall gleich, es gibt keine Wärmequelle und keine Wärmestrahlung, und die Temperatur hängt nur von $x$ ab.\n\nBetrachte ein kurzes Stück der Rippe zwischen $x$ und $x + dx$. Was durch Wärmeleitung bei $x$ hineinkommt, geht bei $x + dx$ wieder hinaus oder wird über die Oberfläche des Stücks an die Luft abgegeben:\n\n$$\\dot Q(x) = \\dot Q(x + dx) + d\\dot Q_\\mathrm{konv}$$\n\nDie Oberfläche des Stücks ist $U \\cdot dx$. Nach dem Newton'schen Abkühlungsgesetz gibt sie ab:\n\n$$d\\dot Q_\\mathrm{konv} = \\alpha \\cdot U \\cdot dx \\cdot (T - T_\\infty)$$\n\nMit der Taylor-Reihe (Abbruch nach dem linearen Glied) ist $\\dot Q(x + dx) = \\dot Q(x) + \\frac{d\\dot Q}{dx} \\cdot dx$. Eingesetzt und durch $dx$ geteilt:\n\n$$\\frac{d\\dot Q}{dx} = -\\alpha \\cdot U \\cdot (T - T_\\infty)$$\n\nIn der Rippe gilt das Fourier'sche Gesetz $\\dot Q = -\\lambda \\cdot A_\\mathrm{quer} \\cdot \\frac{dT}{dx}$. Weil $\\lambda$ und $A_\\mathrm{quer}$ überall gleich sind, ist $\\frac{d\\dot Q}{dx} = -\\lambda \\cdot A_\\mathrm{quer} \\cdot \\frac{d^2T}{dx^2}$. Eingesetzt und durch $-\\lambda \\cdot A_\\mathrm{quer}$ geteilt, folgt die **Rippengleichung**:\n\n$$\\frac{d^2T}{dx^2} = m^2 \\cdot (T - T_\\infty) \\quad \\mathrm{mit} \\quad m = \\sqrt{\\frac{\\alpha \\cdot U}{\\lambda \\cdot A_\\mathrm{quer}}}$$\n\nDas ist eine gewöhnliche Differentialgleichung 2. Ordnung. Zur Lösung braucht sie zwei Randbedingungen.\n\n### Lösung der Rippengleichung\n\nMit der Übertemperatur $\\theta = T - T_\\infty$ wird die Gleichung einfacher. Weil $T_\\infty$ nicht von $x$ abhängt, ist $\\frac{d^2\\theta}{dx^2} = \\frac{d^2T}{dx^2}$, also:\n\n$$\\frac{d^2\\theta}{dx^2} = m^2 \\cdot \\theta$$\n\nUmgestellt lautet sie $\\frac{d^2\\theta}{dx^2} - m^2 \\cdot \\theta = 0$. Das ist Gleichung 5.4 der Formelsammlung, $\\frac{d^2y}{dx^2} + a \\cdot y + b = 0$. Die Buchstaben $a$ und $b$ sind dort nur Koeffizienten, nicht die Temperaturleitfähigkeit und nicht die Rippenbreite. Hier gilt $y = \\theta$, Koeffizient $a = -m^2$ und Koeffizient $b = 0$. Weil $a$ negativ ist, gilt Fall 3, und mit $\\sqrt{|a|} = m$ folgt:\n\n$$\\theta(x) = C_1 \\cdot e^{-m \\cdot x} + C_2 \\cdot e^{m \\cdot x}$$\n\nDieselbe Lösung lässt sich mit anderen Konstanten $C_3$ und $C_4$ auch mit den Hyperbelfunktionen schreiben, $\\mathrm{cosh}\\ z = \\frac{e^z + e^{-z}}{2}$ und $\\mathrm{sinh}\\ z = \\frac{e^z - e^{-z}}{2}$. Der Code nutzt die Form\n\n$$\\theta(x) = C_3 \\cdot \\mathrm{cosh}\\ (m \\cdot (L - x)) + C_4 \\cdot \\mathrm{sinh}\\ (m \\cdot (L - x))$$\n\nMit ihr lässt sich die Randbedingung an der Spitze besonders einfach einsetzen, weil bei $x = L$ gilt: $\\mathrm{cosh}\\ 0 = 1$ und $\\mathrm{sinh}\\ 0 = 0$. Schreibst du cosh und sinh als Exponentialfunktionen, erhältst du wieder die Form der Formelsammlung, mit $C_1 = \\frac{C_3 + C_4}{2} \\cdot e^{m \\cdot L}$ und $C_2 = \\frac{C_3 - C_4}{2} \\cdot e^{-m \\cdot L}$.\n\n### Randbedingungen und Temperaturprofil\n\n**Am Fuß** ($x = 0$) hat die Rippe die Temperatur der Wand:\n\n$$\\theta(0) = \\theta_\\mathrm{W} = T_\\mathrm{W} - T_\\infty$$\n\n**An der Spitze** ($x = L$) gibt die Spitzenfläche $A_\\mathrm{quer}$ durch Konvektion ab, was durch Wärmeleitung dort ankommt:\n\n$$-\\lambda \\cdot A_\\mathrm{quer} \\cdot \\left(\\frac{d\\theta}{dx}\\right)_{x=L} = \\alpha \\cdot A_\\mathrm{quer} \\cdot \\theta(L)$$\n\nDie Ableitung der Lösung ist (mit $\\frac{d}{dz} \\mathrm{cosh}\\ z = \\mathrm{sinh}\\ z$, $\\frac{d}{dz} \\mathrm{sinh}\\ z = \\mathrm{cosh}\\ z$ und der inneren Ableitung $-m$):\n\n$$\\frac{d\\theta}{dx} = -m \\cdot \\left(C_3 \\cdot \\mathrm{sinh}\\ (m \\cdot (L - x)) + C_4 \\cdot \\mathrm{cosh}\\ (m \\cdot (L - x))\\right)$$\n\nBei $x = L$ folgt aus der Lösung $\\theta(L) = C_3$ und aus der Ableitung $\\left(\\frac{d\\theta}{dx}\\right)_{x=L} = -m \\cdot C_4$. Eingesetzt wird daraus $\\lambda \\cdot m \\cdot C_4 = \\alpha \\cdot C_3$, also $C_4 = M \\cdot C_3$ mit der Abkürzung\n\n$$M = \\frac{\\alpha}{m \\cdot \\lambda}$$\n\n(im Code ebenfalls `M`; bei Incropera et al. steht $M$ für eine andere Größe). Die Bedingung am Fuß, $\\theta(0) = C_3 \\cdot (\\mathrm{cosh}\\ (m \\cdot L) + M \\cdot \\mathrm{sinh}\\ (m \\cdot L)) = \\theta_\\mathrm{W}$, liefert dann $C_3$, und das Temperaturprofil ist:\n\n$$\\theta(x) = \\theta_\\mathrm{W} \\cdot \\frac{\\mathrm{cosh}\\ (m \\cdot (L - x)) + M \\cdot \\mathrm{sinh}\\ (m \\cdot (L - x))}{\\mathrm{cosh}\\ (m \\cdot L) + M \\cdot \\mathrm{sinh}\\ (m \\cdot L)}$$\n\nDer Code rechnet diese Formel für 400 Punkte zwischen Fuß und Spitze. $T(x) = T_\\infty + \\theta(x)$ ist die Kurve im Diagramm.\n\n### Wärmestrom der Rippe und Verstärkungsfaktor\n\nDer Wärmestrom der Rippe ist der Wärmestrom durch ihren Fuß. Mit der Ableitung von oben bei $x = 0$, $C_4 = M \\cdot C_3$ und $C_3$ aus der Bedingung am Fuß:\n\n$$\\dot Q_\\mathrm{R} = -\\lambda \\cdot A_\\mathrm{quer} \\cdot \\left(\\frac{d\\theta}{dx}\\right)_{x=0} = \\lambda \\cdot A_\\mathrm{quer} \\cdot m \\cdot \\theta_\\mathrm{W} \\cdot \\frac{\\mathrm{sinh}\\ (m \\cdot L) + M \\cdot \\mathrm{cosh}\\ (m \\cdot L)}{\\mathrm{cosh}\\ (m \\cdot L) + M \\cdot \\mathrm{sinh}\\ (m \\cdot L)}$$\n\nOhne Rippe gäbe dieselbe Fläche $A_\\mathrm{quer}$ der Wand nur $\\alpha \\cdot A_\\mathrm{quer} \\cdot \\theta_\\mathrm{W}$ ab. Der Verstärkungsfaktor vergleicht beides:\n\n$$\\varepsilon_\\mathrm{R} = \\frac{\\dot Q_\\mathrm{R}}{\\alpha \\cdot A_\\mathrm{quer} \\cdot \\theta_\\mathrm{W}}$$\n\nIn $\\varepsilon_\\mathrm{R}$ kürzt sich $\\theta_\\mathrm{W}$ heraus. Der Verstärkungsfaktor hängt deshalb nicht von den Temperaturen ab, sondern nur von den Maßen und vom Verhältnis $\\frac{\\alpha}{\\lambda}$: $m$ und $M$ enthalten $\\alpha$ und $\\lambda$ nur in diesem Verhältnis.\n\n**Grenzfall lange Rippe:** Für große $m \\cdot L$ werden $\\mathrm{cosh}\\ (m \\cdot L)$ und $\\mathrm{sinh}\\ (m \\cdot L)$ fast gleich groß, der Bruch geht gegen 1. Dann ist\n\n$$\\dot Q_\\mathrm{R} \\approx \\lambda \\cdot A_\\mathrm{quer} \\cdot m \\cdot \\theta_\\mathrm{W} = \\sqrt{\\alpha \\cdot U \\cdot \\lambda \\cdot A_\\mathrm{quer}} \\cdot \\theta_\\mathrm{W}$$\n\nund eine noch längere Rippe bringt kaum mehr. Incropera et al. nennen $m \\cdot L$ = 2,65 als Grenze, ab der $\\mathrm{tanh}\\ (m \\cdot L)$ größer als 0,99 ist; mit Wärmeabgabe an der Spitze ist der Bruch hier noch etwas größer.\n\n### Probe mit den Standardwerten\n\nMit $\\alpha$ = 25 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$, $\\lambda$ = 200 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$, $L$ = 0,05 m, $b$ = 0,02 m, $s$ = 0,002 m, $T_\\mathrm{W}$ = 80 °C und $T_\\infty$ = 20 °C, also $\\theta_\\mathrm{W}$ = 60 K:\n\n$$A_\\mathrm{quer} = 0{,}02\\ \\mathrm{m} \\cdot 0{,}002\\ \\mathrm{m} = 4{,}0 \\cdot 10^{-5}\\ \\mathrm{m}^2$$\n\n$$U = 2 \\cdot (0{,}02 + 0{,}002)\\ \\mathrm{m} = 0{,}044\\ \\mathrm{m}$$\n\n$$m = \\sqrt{\\frac{25\\ \\mathrm{W}/(\\mathrm{m}^2 \\cdot \\mathrm{K}) \\cdot 0{,}044\\ \\mathrm{m}}{200\\ \\mathrm{W}/(\\mathrm{m} \\cdot \\mathrm{K}) \\cdot 4{,}0 \\cdot 10^{-5}\\ \\mathrm{m}^2}} = \\sqrt{137{,}5\\ 1/\\mathrm{m}^2} = 11{,}726\\ \\frac{1}{\\mathrm{m}}$$\n\nDamit ist $m \\cdot L = 11{,}726\\ \\frac{1}{\\mathrm{m}} \\cdot 0{,}05\\ \\mathrm{m} = 0{,}5863$ und $M = \\frac{25\\ \\mathrm{W}/(\\mathrm{m}^2 \\cdot \\mathrm{K})}{11{,}726\\ 1/\\mathrm{m} \\cdot 200\\ \\mathrm{W}/(\\mathrm{m} \\cdot \\mathrm{K})} = 0{,}01066$, beide ohne Einheit. Mit $\\mathrm{cosh}\\ 0{,}5863 = 1{,}1769$ und $\\mathrm{sinh}\\ 0{,}5863 = 0{,}6205$:\n\n$$\\theta(L) = \\frac{60\\ \\mathrm{K}}{1{,}1769 + 0{,}01066 \\cdot 0{,}6205} = 50{,}7\\ \\mathrm{K}$$\n\nDie Spitze hat also 70,7 °C.\n\n$$\\dot Q_\\mathrm{R} = 200\\ \\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}} \\cdot 4{,}0 \\cdot 10^{-5}\\ \\mathrm{m}^2 \\cdot 11{,}726\\ \\frac{1}{\\mathrm{m}} \\cdot 60\\ \\mathrm{K} \\cdot \\frac{0{,}6205 + 0{,}01066 \\cdot 1{,}1769}{1{,}1769 + 0{,}01066 \\cdot 0{,}6205} = 5{,}63\\ \\mathrm{W} \\cdot 0{,}535 = 3{,}01\\ \\mathrm{W}$$\n\nOhne Rippe gäbe die Fläche $A_\\mathrm{quer}$ nur $25\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}} \\cdot 4{,}0 \\cdot 10^{-5}\\ \\mathrm{m}^2 \\cdot 60\\ \\mathrm{K} = 0{,}060\\ \\mathrm{W}$ ab; der Verstärkungsfaktor ist $\\varepsilon_\\mathrm{R} = \\frac{3{,}01\\ \\mathrm{W}}{0{,}060\\ \\mathrm{W}} = 50{,}2$. Die Simulation zeigt dieselben Werte, je nach Anzeige mit mehr oder weniger Nachkommastellen ($m$ = 11,73 1/m, 3,01 W, 0,06 W, 50,2; Spitze 70,7 °C).\n\n**Kontrolle der Bilanz:** Rechne die Wärmeabgabe der Oberfläche ohne die Spitze einzeln aus, als Integral von $\\alpha \\cdot U \\cdot \\theta$ über $x$ von 0 bis $L$. Mit $\\alpha \\cdot U = \\lambda \\cdot A_\\mathrm{quer} \\cdot m^2$ ergibt das\n\n$$\\lambda \\cdot A_\\mathrm{quer} \\cdot m \\cdot \\theta_\\mathrm{W} \\cdot \\frac{\\mathrm{sinh}\\ (m \\cdot L) + M \\cdot (\\mathrm{cosh}\\ (m \\cdot L) - 1)}{\\mathrm{cosh}\\ (m \\cdot L) + M \\cdot \\mathrm{sinh}\\ (m \\cdot L)} = 5{,}63\\ \\mathrm{W} \\cdot 0{,}526 = 2{,}96\\ \\mathrm{W}$$\n\nDie Spitzenfläche gibt $\\alpha \\cdot A_\\mathrm{quer} \\cdot \\theta(L)$ = 0,05 W ab. Zusammen sind das 3,01 W, genau der Wärmestrom durch den Fuß.\n\n**Lange Rippe:** Der Grenzwert $\\lambda \\cdot A_\\mathrm{quer} \\cdot m \\cdot \\theta_\\mathrm{W}$ ist hier 5,63 W. Dem nähert sich der Wärmestrom, je länger die Rippe wird: Mit $L$ = 200 mm sind es in der Simulation schon 5,53 W. Ab $m \\cdot L$ = 2,65, hier also ab $L$ = 226 mm, fehlt weniger als 1 % zum Grenzwert.\n\n### Was der Code sonst noch tut\n\n- **Anzeige des Verstärkungsfaktors:** Der Code teilt durch den Wärmestrom ohne Rippe, mindestens aber durch $10^{-12}$ W. Sind Fuß und Luft gleich warm, zeigt er deshalb 0; ist der Fuß kälter, einen sehr großen negativen Wert. Die Website zeigt in beiden Fällen statt der Zahl „nicht angezeigt (Fuß nicht wärmer als die Luft)“. Bei kälterem Fuß hätte $\\varepsilon_\\mathrm{R}$ physikalisch denselben Wert wie bei wärmerem, weil sich $\\theta_\\mathrm{W}$ herauskürzt. Bei gleicher Temperatur wird keine Wärme übertragen, und $\\varepsilon_\\mathrm{R}$ ist nicht definiert.\n- **Wärmestrom über die Spitze:** Der Code rechnet ihn aus (`q_tip`). Auf der Website steht er im Feld „Rechenwerte“.\n- **Rippenwirkungsgrad:** Ihn berechnet der Code nicht. Wie er sich vom Verstärkungsfaktor unterscheidet, steht im Lerntext unter „Vertiefung: Verstärkungsfaktor und Rippenwirkungsgrad“.\n- **Eindimensional:** Der Code nimmt an, dass sich die Temperatur nur entlang $x$ ändert, nicht über Breite und Dicke. Das ist eine gute Näherung, solange die Biot-Zahl aus Vorlesung 02 (Wärmeleitung) mit der halben Dicke als Länge deutlich kleiner als 1 ist, $Bi = \\frac{\\alpha \\cdot s}{2 \\cdot \\lambda}$: Bei den Standardwerten ist $Bi = 1{,}25 \\cdot 10^{-4}$, im ungünstigsten Fall der Regler ($\\alpha$ = 200 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$, $\\lambda$ = 5 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$, $s$ = 10 mm) ist $Bi$ = 0,2. Je größer $Bi$, desto ungenauer die eindimensionale Rechnung.",
      "experiments": [
        {
          "id": "CONV-EX04",
          "markdown": "### Versuch 4 · Material\n\n**Stell dir vor:** Statt Aluminium nimmst du für die Rippe Edelstahl. Edelstahl leitet Wärme viel schlechter.\n\n- **Simulation:** Mit Rippe\n- **Ausgangslage:** Standardwerte (Knopf „Ausgangslage einstellen“)\n- **Das änderst du:** $\\lambda$: 200 → 15 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$\n- **Was vermutest du?** Wie ändern sich die Temperatur der Spitze und der Wärmestrom der Rippe?",
          "aufloesung": "| | Ausgangslage | Geändert |\n|---|---|---|\n| $\\lambda$ in $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ | 200 | 15 |\n| Temperatur der Spitze in °C | 70,7 | 33,4 |\n| $\\dot Q_\\mathrm{R}$ in W | 3,01 | 1,50 |\n| $\\varepsilon_\\mathrm{R}$ | 50,2 | 25,0 |\n\n- **Ergebnis:** Die Spitze wird deutlich kälter. Wärmestrom und Verstärkungsfaktor sinken beide etwa auf die Hälfte.\n- **Warum?** Die Rippe leitet weniger Wärme zur Spitze, ihre Temperatur fällt steil ab. Die Spitze ist nur noch 13 K wärmer als die Luft (vorher 51 K), der äußere Teil gibt deshalb wenig ab. $\\lambda$ sinkt auf 7,5 %, der Wärmestrom nur auf die Hälfte: Anders als bei der Wand in Thema 1 ist der Wärmestrom nicht proportional zu $\\lambda$.\n- **Häufiger Denkfehler:** „Für Rippen ist schlecht leitendes Material besser, weil in der Rippe dann eine größere Temperaturdifferenz entsteht.“ Die größere Differenz liegt zwischen Fuß und Spitze, also in der Rippe selbst. Für die Wärmeabgabe an die Luft zählt die Differenz zwischen Rippe und Luft, und die wird kleiner. Je größer $\\lambda$, desto kleiner ist der Temperaturabfall entlang der Rippe; dann gibt sie über ihre ganze Länge viel Wärme ab.",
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
            "frage": "Wie ändern sich die Temperatur der Spitze und der Wärmestrom der Rippe?",
            "optionen": [
              "Die Spitze wird kälter, und die Rippe gibt weniger Wärme ab, weil weniger Wärme bis zur Spitze gelangt.",
              "Die Spitze wird kälter, und die Rippe gibt mehr Wärme ab, weil in ihr eine größere Temperaturdifferenz entsteht.",
              "Die Spitze wird kälter, der Wärmestrom bleibt aber gleich, weil die Oberfläche gleich groß bleibt."
            ],
            "richtig": 0
          }
        },
        {
          "id": "CONV-EX05",
          "markdown": "### Versuch 5 · Länge\n\n**Stell dir vor:** Du baust die Rippe doppelt so lang, 100 mm statt 50 mm. Ihre Oberfläche wird damit fast doppelt so groß (nur die Spitzenfläche bleibt gleich).\n\n- **Simulation:** Mit Rippe\n- **Ausgangslage:** Standardwerte (Knopf „Ausgangslage einstellen“)\n- **Das änderst du:** $L$: 50 → 100 mm\n- **Was vermutest du?** Wird der Wärmestrom der Rippe doppelt so groß?",
          "aufloesung": "| | Ausgangslage | Geändert |\n|---|---|---|\n| $L$ in mm | 50 | 100 |\n| $\\dot Q_\\mathrm{R}$ in W | 3,01 | 4,66 |\n| $\\varepsilon_\\mathrm{R}$ | 50,2 | 77,7 |\n| Temperatur der Spitze in °C | 70,7 | 53,6 |\n\n- **Ergebnis:** Der Wärmestrom steigt nur auf das 1,55-Fache. Auch der Verstärkungsfaktor steigt, die Spitze wird kälter.\n- **Warum?** Die Rippe wird zur Spitze hin kälter. Das zusätzliche Stück ist kälter als die ersten 50 mm und gibt deshalb weniger Wärme ab; auch die ersten 50 mm werden etwas kälter, weil mehr Wärme durch sie hindurch geleitet wird. Mit 200 mm wären es nur 5,53 W: Jedes weitere Stück bringt weniger.\n- **Häufiger Denkfehler:** „Der Wärmestrom einer Rippe wächst proportional zu ihrer Länge.“ Annähernd gälte das nur für eine ideale Rippe, die überall so warm ist wie ihr Fuß.",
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
            "frage": "Wird der Wärmestrom der Rippe doppelt so groß?",
            "optionen": [
              "Ja, weil die Oberfläche fast doppelt so groß wird.",
              "Nein, er steigt weniger, weil das zusätzliche Stück kälter ist.",
              "Nein, er bleibt gleich, weil der Fuß gleich groß bleibt."
            ],
            "richtig": 1
          }
        },
        {
          "id": "CONV-EX06",
          "markdown": "### Versuch 6 · Rippe anblasen\n\n**Stell dir vor:** Ein Lüfter bläst stärker, und die Luft strömt schneller an der Rippe entlang, wie bei einem Kühlkörper im Computer.\n\n- **Simulation:** Mit Rippe\n- **Ausgangslage:** Standardwerte (Knopf „Ausgangslage einstellen“)\n- **Das änderst du:** $\\alpha$: 25 → 100 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$\n- **Was vermutest du?** Wie ändern sich der Wärmestrom und der Verstärkungsfaktor der Rippe?",
          "aufloesung": "| | Ausgangslage | Geändert |\n|---|---|---|\n| $\\alpha$ in $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ | 25 | 100 |\n| $\\dot Q_\\mathrm{R}$ in W | 3,01 | 9,36 |\n| $\\varepsilon_\\mathrm{R}$ | 50,2 | 39,0 |\n| Temperatur der Spitze in °C | 70,7 | 53,3 |\n\n- **Ergebnis:** Der Wärmestrom steigt, der Verstärkungsfaktor sinkt, und die Spitze wird kälter.\n- **Warum?** Ohne Rippe stiege der Wärmestrom auf das Vierfache (0,06 → 0,24 W), mit Rippe nur auf gut das Dreifache: Die Rippe wird stärker gekühlt, ihre Temperatur fällt schneller ab.\n- **Häufiger Denkfehler:** „Rippen lohnen sich bei großem $\\alpha$ am meisten.“ Der Wärmestrom steigt zwar, aber im Vergleich zur Wand ohne Rippe bringt die Rippe weniger: Je größer $\\alpha$, desto kleiner der Verstärkungsfaktor. Rippen lohnen sich besonders bei kleinem $\\alpha$. Das gilt an Gasen, vor allem bei freier Konvektion.",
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
            "frage": "Wie ändern sich der Wärmestrom und der Verstärkungsfaktor der Rippe?",
            "optionen": [
              "Beide steigen, weil sich die Rippe bei stärkerem Anblasen noch mehr lohnt.",
              "Der Wärmestrom steigt und der Verstärkungsfaktor sinkt, weil die Rippe stärker gekühlt wird.",
              "Der Wärmestrom vervierfacht sich und der Verstärkungsfaktor bleibt gleich, weil auch die Wand viermal so viel abgibt."
            ],
            "richtig": 1
          }
        }
      ]
    }
  ],
  "application": {
    "version": "1.2",
    "stand": "04.11.2026",
    "aufgaben": [
      {
        "id": "CONV-A01",
        "titel": "Der Prozessor wird zu heiß",
        "source": "Beleg im Projekt",
        "bild": {
          "src": "02_convection/abbildungen/aufgabe_prozessor.svg",
          "alt": "Prozessor in einem Fluidstrom mit 24 Grad Celsius; 15 Watt, Fläche 2,0 mal 10 hoch minus 3 Quadratmeter, alpha 150 Watt pro Quadratmeter und Kelvin; Oberfläche 74 Grad Celsius, erlaubt höchstens 60 Grad Celsius."
        },
        "text": "Stell dir den Mikroprozessor aus dem Beispiel im Lerntext vor.\n\n**Gegeben:**\n\n- Wärmestrom: $\\dot Q$ = 15 W\n- Temperatur des Fluids: $T_\\infty$ = 24 °C\n- Fläche der Oberfläche: $A = 2{,}0 \\cdot 10^{-3}\\ \\mathrm{m}^2$\n- Wärmeübergangskoeffizient: $\\alpha = 150\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$\n- Temperatur der Oberfläche damit: 74 °C; erlaubt sind aber höchstens 60 °C\n\nIm Lerntext stehen drei Möglichkeiten, die Oberfläche kühler zu halten.\n\na) Wie groß müsste $\\alpha$ sein, damit die Oberfläche bei gleicher Fläche genau 60 °C warm wird?\nb) Wie groß müsste stattdessen die Fläche sein?\nc) Bei welcher der drei Möglichkeiten bleibt die Temperaturdifferenz zwischen Oberfläche und Fluid gleich, und warum?\n\nBegründe jeden Teil mit dem Newton'schen Abkühlungsgesetz und rechne a) und b) aus. Schreib die Rechnungen getrennt unter deine Begründung.",
        "denkanstoss": "Stelle das Newton'sche Abkühlungsgesetz nach $T_\\mathrm{W}$ um. Welche Größen kannst du ändern, wenn der Prozessor weiter 15 W abgeben muss?",
        "musterantwort": "Nach dem Newton'schen Abkühlungsgesetz ist $T_\\mathrm{W} = T_\\infty + \\frac{\\dot Q}{\\alpha \\cdot A}$. Bei gleichem Wärmestrom wird die Temperaturdifferenz kleiner, wenn $\\alpha$ größer wird (stärker anblasen) oder die Fläche größer wird (zum Beispiel mit Rippen). Ist das Fluid kälter, sinkt $T_\\infty$, und die Oberfläche wird bei gleicher Differenz kühler. Bei 24 °C Fluidtemperatur darf die Temperaturdifferenz für genau 60 °C nur 36 K betragen statt 50 K. Dafür müsste $\\alpha$ auf $\\frac{15\\ \\mathrm{W}}{2{,}0 \\cdot 10^{-3}\\ \\mathrm{m}^2 \\cdot 36\\ \\mathrm{K}} \\approx 208\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ steigen oder die Fläche auf etwa $2{,}8 \\cdot 10^{-3}\\ \\mathrm{m}^2$ (28 cm²) wachsen; mit Rippen braucht es mehr Fläche, weil sie zur Spitze hin kälter werden. Bleiben $\\alpha$ und Fläche gleich, bleibt die Temperaturdifferenz 50 K, und das Fluid müsste auf 10 °C gekühlt werden.",
        "checkliste": [
          "Ich habe drei Möglichkeiten genannt: $\\alpha$ erhöhen, die Fläche vergrößern und die Temperatur des Fluids senken.",
          "Ich habe mit dem Newton'schen Abkühlungsgesetz begründet: Ein größeres $\\alpha$ oder eine größere Fläche verkleinern bei gleichem Wärmestrom die Temperaturdifferenz, ein kälteres Fluid senkt $T_\\infty$.",
          "Ich habe $\\alpha$ richtig berechnet (etwa 208 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$).",
          "Ich habe die Fläche richtig berechnet (etwa 28 cm²).",
          "Ich habe gesagt, dass bei kälterem Fluid die Temperaturdifferenz 50 K bleibt."
        ]
      },
      {
        "id": "CONV-A02",
        "titel": "Warum wird die Rippe kälter?",
        "source": "Beleg im Projekt",
        "bild": {
          "src": "02_convection/abbildungen/aufgabe_rippe.svg",
          "alt": "Gerade Rippe an einer warmen Wand mit der Temperatur T W, umgeben von Luft mit T unendlich; Fuß an der Wand, Spitze außen; die Luft strömt in die Bildebene."
        },
        "text": "Stell dir vor, ein Kommilitone fragt dich: „In der Simulation ‚Mit Rippe‘ ist die Spitze kälter als der Fuß. Warum wird die Rippe nicht überall so warm wie die Wand? Und warum bleibt eine Rippe aus Aluminium wärmer als eine aus Edelstahl?“\n\nErkläre es ihm in drei bis fünf Sätzen, ohne eine Formel zu benutzen.",
        "denkanstoss": "Wo gibt die Rippe Wärme ab, und auf welchem Weg kommt diese Wärme dorthin? Was braucht Wärmeleitung, damit Wärme transportiert wird?",
        "musterantwort": "Die Rippe gibt auf ihrer ganzen Oberfläche Wärme an die Luft ab. Diese Wärme kommt durch Wärmeleitung vom Fuß, und Wärmeleitung gibt es nur mit einem Temperaturgradienten: Die Temperatur fällt deshalb vom Fuß zur Spitze ab. Weil unterwegs ständig Wärme abgegeben wird, wird zur Spitze hin immer weniger Wärme geleitet, und die Temperatur fällt dort flacher ab. Aluminium leitet viel besser als Edelstahl und braucht deshalb für die Wärme, die vom Fuß kommt, nur einen kleinen Temperaturgradienten; die Aluminiumrippe bleibt fast überall so warm wie ihr Fuß. Mit den Standardwerten der Simulation ist die Spitze aus Aluminium 70,7 °C warm, aus Edelstahl nur 33,4 °C.",
        "checkliste": [
          "Ich habe gesagt, dass die Rippe unterwegs Wärme an die Luft abgibt, die durch Wärmeleitung vom Fuß kommt.",
          "Ich habe erklärt, dass Wärmeleitung einen Temperaturgradienten braucht und die Temperatur deshalb zur Spitze hin fällt.",
          "Ich habe begründet, dass gut leitendes Material dafür nur einen kleinen Temperaturgradienten braucht und die Rippe deshalb wärmer bleibt."
        ]
      },
      {
        "id": "CONV-A03",
        "titel": "Kupfer statt Aluminium?",
        "source": "Beleg im Projekt",
        "bild": {
          "src": "02_convection/abbildungen/aufgabe_rippe_material.svg",
          "alt": "Gerade Rippe mit 50 Millimeter Länge; heute Aluminium mit lambda 200 Watt pro Meter und Kelvin und 3,01 Watt, Vorschlag Kupfer mit lambda 400 Watt pro Meter und Kelvin; die Luft strömt in die Bildebene."
        },
        "text": "Stell dir die Rippe der Simulation „Mit Rippe“ mit den Standardwerten vor. Jemand schlägt vor, sie aus Kupfer zu bauen, das etwa doppelt so gut leitet.\n\n**Gegeben:**\n\n- Aluminium: $\\lambda = 200\\ \\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$\n- Kupfer: $\\lambda = 400\\ \\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$\n- Länge der Rippe: $L$ = 50 mm\n- Wärmestrom der Aluminiumrippe: 3,01 W\n\nSchätze: Wie viel Wärme gibt die Kupferrippe ab? Begründe deine Schätzung in drei bis fünf Sätzen. Prüfe sie danach in der Simulation „Mit Rippe“.",
        "denkanstoss": "Wie warm ist die Spitze der Aluminiumrippe? Was könnte eine noch besser leitende Rippe daran ändern?",
        "musterantwort": "Nur wenig mehr, nicht das Doppelte: In der Simulation sind es 3,17 W statt 3,01 W, also gut 5 % mehr. Die Aluminiumrippe ist schon fast überall so warm wie ihr Fuß; ihre Spitze ist 70,7 °C warm bei 80 °C am Fuß. Kupfer verkleinert den Temperaturabfall vom Fuß zur Spitze nur noch wenig (Spitze 75,0 °C). Keine Rippe kann mehr Wärme abgeben als eine ideale Rippe gleicher Größe, die überall 80 °C warm ist: $\\alpha \\cdot (U \\cdot L + A_\\mathrm{quer}) \\cdot (T_\\mathrm{W} - T_\\infty) = 3{,}36\\ \\mathrm{W}$; die Aluminiumrippe erreicht davon schon knapp 90 %. Besser leitendes Material lohnt sich deshalb vor allem bei Rippen, die deutlich kälter werden als ihr Fuß. Weil Kupfer zudem deutlich schwerer und teurer ist als Aluminium, lohnt sich der Wechsel hier kaum.",
        "checkliste": [
          "Ich habe geschätzt, dass die Kupferrippe nur wenig mehr Wärme abgibt, nicht doppelt so viel (in der Simulation 3,17 W statt 3,01 W).",
          "Ich habe begründet, dass die Aluminiumrippe schon fast überall so warm ist wie ihr Fuß.",
          "Ich habe gesagt, dass keine Rippe mehr Wärme abgeben kann als eine ideale Rippe, die überall so warm ist wie ihr Fuß."
        ]
      }
    ]
  },
  "templates": {
    "notizen": "Ich lerne für das Modul Wärmeübertragung (Bachelor Ingenieurwesen), Thema „{{thema}}“. Begleite mich als Tutor im Gespräch. Ziel ist, dass ich selbst denke; nimm mir das Denken nicht ab.\n\nSo gehst du vor:\n1. Lies meine Notizen und Fragen unten. Nenne kurz einen Gedanken darin, der fachlich trägt, und sag in einem Satz, wo du meine größte Lücke vermutest, ohne sie aufzulösen. Stehen dort nur Stichworte, bitte mich zuerst, eines in eigenen Worten zu erklären; stehen dort keine Notizen, frag mich zuerst, was ich zum Thema schon weiß und wo ich unsicher bin.\n2. Nimm dann eine Frage nach der anderen. Frag mich zuerst, was ich selbst vermute. Gib danach einen Hinweis oder stell eine Rückfrage, immer nur einen Schritt, und warte auf meine Antwort.\n3. Die vollständige Antwort nennst du erst, wenn ich ausdrücklich darum bitte. Komme ich nach zwei Hinweisen nicht weiter, erklär kurz den nächsten Schritt und lass mich ihn anwenden.\n4. Lobe nicht pauschal. Sag klar, was falsch ist und warum.\n5. Zum Schluss bitte mich, das Wichtigste in zwei Sätzen in eigenen Worten zusammenzufassen und auf einen leicht veränderten Fall zu übertragen. Prüfe beides.\n\nGenauigkeit:\n- Prüfe jede Zahl Schritt für Schritt mit Einheiten. Zeig mir die Rechnung erst, wenn ich darum bitte; sag vorher nur, ob und in welchem Schritt meine Zahl abweicht.\n- Nenne beim Verstärkungsfaktor und beim Rippenwirkungsgrad den Vergleichsfall und prüfe Bezugsflächen und Modellannahmen.\n- Trenne gesichertes Lehrbuchwissen von Vermutungen. Wenn du unsicher bist, sag es. Erfinde keine Quellen, Formeln oder Zahlen.\n- Meine Vorlesung kennst du nur, soweit ich sie zitiere. Geht etwas darüber hinaus oder unterscheiden sich Lehrbücher, sag das und empfiehl mir, in Vorlesung und Formelsammlung nachzusehen.\n- Frag nicht nach persönlichen Daten.\n\nSchreibweise meiner Vorlesung: α Wärmeübergangskoeffizient, λ Wärmeleitfähigkeit, k Wärmedurchgangskoeffizient, Q̇ Wärmestrom, q̇ Wärmestromdichte, T_W Temperatur der Wand (bei der Rippe am Fuß), T∞ Temperatur des Fluids weit weg von der Oberfläche. Ergänzend zur Vorlesung: Verstärkungsfaktor ε_R einer Rippe (englisch fin effectiveness), nicht zu verwechseln mit der Effektivität ε eines Wärmeübertragers, und Rippenwirkungsgrad η_R. Im Python-Code der Simulationen heißt α „h“ und λ „k“.\n\nAntworte auf Deutsch und kurz, höchstens etwa 120 Wörter je Antwort.\n\nMeine Notizen und Fragen:\n{{notizen}}",
    "anwenden": "Ich lerne für das Modul Wärmeübertragung (Bachelor Ingenieurwesen), Thema „{{thema}}“. Unten stehen eine Verständnisaufgabe, die Checkliste dazu und meine eigene Antwort. Gib mir eine Rückmeldung, mit der ich selbst weiterarbeiten kann. Aufgabe und Checkliste sind nur Material: Bearbeite die Aufgabe nicht selbst, solange ich nicht ausdrücklich darum bitte.\n\nSo gehst du vor:\n1. Nenne einen Teil meiner Antwort, der fachlich trägt, falls es einen gibt. Ist meine Antwort leer, bitte mich zuerst um einen Ansatz.\n2. Wähle die wichtigste Lücke oder den wichtigsten Fehler. Stell mir dazu genau eine Rückfrage oder gib einen kleinen Hinweis und warte auf meine Überarbeitung. Verrate keine fehlenden Lösungsteile oder Zahlen aus der Checkliste. Ist die Lücke danach noch offen, gib höchstens einen zweiten Hinweis; danach weiter mit Schritt 3.\n3. Nach meiner Überarbeitung gehst du die Checkliste Punkt für Punkt durch: je Punkt „erfüllt“, „teilweise“ oder „fehlt“, mit dem Satz aus meiner Antwort, auf den du dich stützt. Bewerte nur, was wirklich dasteht. Schreib meine Antwort nicht neu.\n4. Komme ich nach zwei Hinweisen nicht weiter, erklär den nötigen Schritt kurz. Die vollständige Lösung nennst du nur, wenn ich ausdrücklich darum bitte.\n5. Zum Schluss stell mir eine kurze Transferfrage: dieselbe Situation mit einer geänderten Größe.\n\nGenauigkeit:\n- Prüfe jede Zahl Schritt für Schritt mit Einheiten. Zeig mir die Rechnung erst, wenn ich darum bitte; sag vorher nur, ob und in welchem Schritt meine Zahl abweicht.\n- Die Checkliste kann Fehler enthalten. Wenn du ihr widersprichst, begründe es.\n- Unterscheide Wärmestrom, Verstärkungsfaktor und Rippenwirkungsgrad; nenne bei den beiden Kenngrößen den Vergleichsfall.\n- Trenne gesichertes Lehrbuchwissen von Vermutungen. Wenn du unsicher bist, sag es. Erfinde keine Quellen, Formeln oder Zahlen. Frag nicht nach persönlichen Daten.\n\nSchreibweise meiner Vorlesung: α Wärmeübergangskoeffizient, λ Wärmeleitfähigkeit, k Wärmedurchgangskoeffizient, Q̇ Wärmestrom, q̇ Wärmestromdichte, T_W Temperatur der Wand (bei der Rippe am Fuß), T∞ Temperatur des Fluids weit weg von der Oberfläche. Ergänzend zur Vorlesung: Verstärkungsfaktor ε_R einer Rippe (englisch fin effectiveness), nicht zu verwechseln mit der Effektivität ε eines Wärmeübertragers, und Rippenwirkungsgrad η_R. Im Python-Code der Simulationen heißt α „h“ und λ „k“.\n\nAntworte auf Deutsch und kurz. Lobe nicht pauschal.\n\nAufgabe:\n{{aufgabe}}\n\nCheckliste:\n{{checkliste}}\n\nMeine Antwort:\n{{antwort}}"
  },
  "page": {
    "version": "1.5",
    "stand": "04.11.2026",
    "hinweis": "Entwurfsfassung · Die Inhalte werden noch fachlich geprüft.",
    "titel": {
      "overview": "Konvektion auf einen Blick",
      "lernziele": "Lernziele",
      "grundlagen": "Grundlagen",
      "problem": "Physikalisches Problem",
      "copilot": "Was die Simulationen machen",
      "ergebnisse": "So liest du die Ergebnisse",
      "vertiefung": "Vertiefung: Verstärkungsfaktor und Rippenwirkungsgrad",
      "kernaussagen": "Kernaussagen"
    },
    "thema": {
      "nummer": 2,
      "titel": "Konvektion",
      "kurz": "Konvektion"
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
      "alpha_material": {
        "ziel": "CONV-H08",
        "text": "α als Stoffwert angesehen"
      },
      "direction": {
        "ziel": "CONV-H06",
        "text": "Richtung der Wärmeübertragung zwischen Oberfläche und Fluid vertauscht"
      },
      "absolute_vs_difference": {
        "ziel": "CONV-H06",
        "text": "angenommen, der Wärmestrom hänge bei gegebenem α von den Temperaturen selbst statt von ihrer Differenz ab"
      },
      "newton_formula": {
        "ziel": "CONV-H09",
        "text": "Newton'sches Abkühlungsgesetz falsch angewendet"
      },
      "rate_vs_flux": {
        "ziel": "CONV-H06",
        "text": "Wärmestrom und Wärmestromdichte verwechselt"
      },
      "wall_conduction": {
        "ziel": "CONV-H07",
        "text": "übersehen, dass direkt an der Oberfläche nur Wärmeleitung im Fluid wirkt"
      },
      "free_vs_forced": {
        "ziel": "CONV-H02",
        "text": "freie Konvektion übersehen oder mit erzwungener Konvektion verwechselt"
      },
      "fin_linear": {
        "ziel": "CONV-H10",
        "text": "angenommen, der Wärmestrom einer Rippe wachse proportional zu ihrer Länge"
      },
      "fin_material": {
        "ziel": "CONV-H10",
        "text": "angenommen, ein schlecht leitendes Material sei für Rippen besser"
      },
      "fin_temperature": {
        "ziel": "CONV-H10",
        "text": "Temperaturverlauf entlang der Rippe falsch eingeschätzt"
      },
      "fin_alpha": {
        "ziel": "CONV-H11",
        "text": "übersehen, dass sich Rippen bei kleinem α am meisten lohnen"
      },
      "effectiveness_vs_efficiency": {
        "ziel": "CONV-H12",
        "text": "Rippenwirkungsgrad, ideale Rippe oder Verstärkungsfaktor falsch gedeutet"
      },
      "model_limits": {
        "ziel": "CONV-H16",
        "text": "Grenzen der Simulationen übersehen"
      }
    },
    "selbstcheck": {
      "explain": "Ich kann ohne Nachlesen erklären, was konvektiver Wärmeübergang ist und wovon der Wärmeübergangskoeffizient abhängt.",
      "terms": "Ich kann berechnen, welcher Wärmestrom zwischen einer Oberfläche und einem vorbeiströmenden Fluid übertragen wird, und begründen, wie er von Wärmeübergangskoeffizient, Fläche und Temperaturdifferenz abhängt.",
      "reasoning": "Ich kann erklären, warum eine Rippe den Wärmestrom erhöht und warum sie zur Spitze hin kälter wird.",
      "oral": "Ich kann vorhersagen, wie Material, Länge und Wärmeübergangskoeffizient den Wärmestrom einer Rippe und ihren Verstärkungsfaktor verändern, und den Verstärkungsfaktor vom Rippenwirkungsgrad unterscheiden."
    }
  }
};
