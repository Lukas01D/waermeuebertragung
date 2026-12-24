window.WUE_TOPIC_DATA["T02"].handout = {
  "referenceAliases": {
    "CONV-H20": "experiments"
  },
  "source": "Beleg im Projekt",
  "source_version": "1.8",
  "overview": {
    "id": "overview",
    "title": "Konvektion auf einen Blick",
    "blocks": [
      {
        "id": "CONV-H01",
        "markdown": "Stell dir vor, du stehst an einem warmen Sommertag vor einem Ventilator. Die Luft wird dadurch nicht kälter, und trotzdem kühlt sie dich, solange sie kälter ist als deine Haut: Die bewegte Luft transportiert Wärme von deiner Haut weg.\nDas ist **Konvektion**: In einer strömenden Flüssigkeit oder einem strömenden Gas (kurz: Fluid) wird Energie auf zwei Wegen zugleich transportiert, durch Wärmeleitung im Fluid (wie in Thema 1) und durch die Strömung, die das Fluid samt seiner Energie mitnimmt.\nIn diesem Thema geht es um den **konvektiven Wärmeübergang**: die Wärmeübertragung zwischen der Oberfläche eines festen Körpers und einem Fluid, das an ihr vorbeiströmt. Beschrieben wird er durch den Wärmeübergangskoeffizienten $\\alpha$."
      },
      {
        "id": "CONV-H02",
        "markdown": "Vier Begriffe brauchst du in diesem Thema immer wieder:\n\n- **Wärmeübergangskoeffizient** $\\alpha$: Wärmestrom je Quadratmeter Oberfläche und je Kelvin Temperaturdifferenz zwischen Oberfläche und Fluid (in $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$).\n- **Erzwungene Konvektion:** Die Strömung wird von außen aufgeprägt, zum Beispiel durch einen Ventilator oder eine Pumpe.\n- **Freie Konvektion:** Die Strömung entsteht durch Auftrieb: Wärmeres Fluid hat eine kleinere Dichte und steigt auf, kälteres sinkt ab, zum Beispiel über einem Heizkörper oder an einer kalten Fensterscheibe.\n- **Rippe (Kühlrippe):** ein dünnes Blech oder ein Stift, der aus einer Oberfläche herausragt und die Fläche für den Wärmeübergang vergrößert, zum Beispiel am Kühlkörper eines Prozessors."
      },
      {
        "id": "CONV-H03",
        "markdown": "Im Reiter „Simulationen“ probierst du Konvektion in zwei Simulationen selbst aus: an einer **ebenen Oberfläche ohne Rippe** und an einer **Rippe auf einer warmen Wand**."
      }
    ]
  },
  "sections": [
    {
      "id": "lernziele",
      "title": "Lernziele",
      "blocks": [
        {
          "id": "CONV-H04",
          "markdown": "**Nach Bearbeitung dieses Themas kannst du …**\n\n1. **erklären**, was konvektiver Wärmeübergang ist und wovon der Wärmeübergangskoeffizient $\\alpha$ abhängt.\n2. **berechnen**, welcher Wärmestrom zwischen einer Oberfläche und einem vorbeiströmenden Fluid übertragen wird, und **begründen**, wie er von $\\alpha$, Fläche und Temperaturdifferenz abhängt.\n3. **erklären**, warum eine Rippe den Wärmestrom erhöht und warum sie zur Spitze hin kälter wird.\n4. **vorhersagen**, wie Material, Länge und $\\alpha$ den Wärmestrom einer Rippe und ihren Verstärkungsfaktor verändern, und den Verstärkungsfaktor vom Rippenwirkungsgrad **unterscheiden**."
        },
        {
          "id": "CONV-H05",
          "markdown": "**Vorab zum Nachdenken** (die Antworten stehen im Text):\n\n- Ist der Wärmestrom einer doppelt so langen Rippe doppelt so groß?\n- Wo lohnt sich eine Rippe mehr: an Luft oder an Wasser?"
        }
      ]
    },
    {
      "id": "grundlagen",
      "title": "Grundlagen",
      "blocks": [
        {
          "id": "CONV-H06",
          "markdown": "Wärme wird immer **vom Warmen zum Kalten** übertragen, auch zwischen einer Oberfläche und einem Fluid. Hat die Oberfläche die Temperatur $T_\\mathrm{W}$ und das Fluid weit weg von ihr die Temperatur $T_\\infty$, beschreibt das **Newton'sche Abkühlungsgesetz** die Wärmestromdichte an einer Stelle der Oberfläche:\n\n$$\\dot q = \\alpha \\cdot (T_\\mathrm{W} - T_\\infty)$$\n\nDiese Gleichung legt fest, was $\\alpha$ ist: Alles, was Strömung und Fluid ausmachen, steckt in $\\alpha$. Für eine ganze Fläche $A$ nimmst du den Mittelwert von $\\alpha$ und erhältst den Wärmestrom:\n\n$$\\dot Q = \\alpha \\cdot A \\cdot (T_\\mathrm{W} - T_\\infty)$$\n\nIst die Oberfläche wärmer als das Fluid, ist $\\dot Q$ positiv: Sie gibt Wärme ab. Ist sie kälter, nimmt sie Wärme auf."
        },
        {
          "id": "CONV-H07",
          "markdown": "### Wovon hängt der Wärmeübergangskoeffizient ab?\n\nDirekt an der Oberfläche haftet das Fluid und ruht (Haftbedingung). Dort wird Wärme nur durch Wärmeleitung im Fluid übertragen; weiter weg von der Oberfläche kommt der Transport durch die Strömung hinzu. Deshalb lässt sich $\\alpha$ aus dem Temperaturabfall im Fluid direkt an der Oberfläche berechnen (Vorlesung 03, Konvektion):\n\n$$\\alpha = \\frac{-\\lambda \\cdot \\left(\\frac{\\partial T}{\\partial y}\\right)_{y=0}}{T_\\mathrm{W} - T_\\infty}$$\n\nDarin ist $y$ der Abstand von der Oberfläche und $\\lambda$ die Wärmeleitfähigkeit des Fluids. $\\alpha$ ist also umso größer, je steiler die Temperatur des Fluids direkt an der Oberfläche abfällt.\n\nWie steil sie abfällt, hängt von der **Temperaturgrenzschicht** ab, der Schicht, in der sich die Temperatur des Fluids von $T_\\mathrm{W}$ auf $T_\\infty$ ändert. Je dünner sie ist, desto steiler der Abfall. Vereinfacht kannst du so rechnen, als würde die Temperatur über die Dicke $\\delta_T$ der Grenzschicht gleichmäßig abfallen, wie in der Wand aus Thema 1. Dann gilt näherungsweise:\n\n$$\\alpha \\approx \\frac{\\lambda}{\\delta_T}$$\n\n![Temperaturgrenzschicht an einer überströmten Oberfläche](02_convection/abbildungen/skizze_grenzschicht_temperatur.svg)\n\nDaneben gibt es die **Geschwindigkeitsgrenzschicht**: Darin steigt die Geschwindigkeit des Fluids von null an der Oberfläche auf die Geschwindigkeit $u_\\infty$ der ungestörten Strömung. Beide Grenzschichten werden in Strömungsrichtung immer dicker. Eine schnellere Strömung macht sie dünner und $\\alpha$ damit größer.\n\n![Geschwindigkeitsgrenzschicht an einer überströmten Oberfläche](02_convection/abbildungen/skizze_grenzschicht_geschwindigkeit.svg)\n\n**Kurz:** Geometrie, Art und Geschwindigkeit der Strömung und die Stoffwerte des Fluids bestimmen, wie dick die Grenzschicht ist, und damit $\\alpha$.\n\nWeil $\\delta_T$ meist nicht bekannt ist, bestimmst du $\\alpha$ über die **Nußelt-Zahl**. Sie setzt eine charakteristische Länge $L_\\mathrm{c}$ des Körpers ins Verhältnis zur Dicke der Temperaturgrenzschicht:\n\n$$Nu = \\frac{\\alpha \\cdot L_\\mathrm{c}}{\\lambda} \\approx \\frac{L_\\mathrm{c}}{\\delta_T}$$\n\nDie charakteristische Länge $L_\\mathrm{c}$ ist die Länge, die für das Wachstum der Grenzschicht maßgeblich ist, bei einer längs angeströmten Platte also ihre Länge in Strömungsrichtung. Allgemein gilt nach der Formelsammlung:\n\n$$L_\\mathrm{c} = \\frac{A}{U}$$\n\nDarin ist $A$ die Fläche des Körpers und $U$ der Umfang seines projizierten Schattens.\n\n![Charakteristische Länge in vier Fällen](02_convection/abbildungen/skizze_charakteristische_laenge.svg)\n\nFür viele Fälle liefert die Formelsammlung eine Gleichung für $Nu$; daraus folgt $\\alpha$.\n\n**Größenordnungen** von $\\alpha$ aus der Vorlesung:\n\n| Konvektion | Fluid | $\\alpha$ in $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ |\n|---|---|---|\n| frei | Gase | 3 bis 50 |\n| frei | Flüssigkeiten | 100 bis 650 |\n| erzwungen | Gase | 10 bis 250 |\n| erzwungen | Wasser | 250 bis 10.000 |\n\nDie Bereiche sind Richtwerte und überschneiden sich. Merken kannst du dir die Reihenfolge: In Gasen ist $\\alpha$ kleiner als in Flüssigkeiten, bei freier Konvektion kleiner als bei erzwungener.\n\nIn beiden Simulationen ist $\\alpha$ vorgegeben."
        },
        {
          "id": "CONV-H08",
          "markdown": "> **Häufiger Denkfehler:** „$\\alpha$ ist ein Stoffwert wie $\\lambda$.“ Tatsächlich hängt $\\alpha$ auch von der Geometrie und der Strömung ab: Dieselbe Luft kühlt bei Wind stärker als bei Windstille, weil $\\alpha$ dann größer ist. Bei freier Konvektion hängt $\\alpha$ sogar von der Temperaturdifferenz selbst ab, weil sie die Strömung antreibt."
        },
        {
          "id": "CONV-H09",
          "markdown": "> **Beispiel:** Ein Mikroprozessor gibt 15 W an ein vorbeiströmendes Fluid mit 24 °C ab.\n> ![Mikroprozessor im Fluidstrom](02_convection/abbildungen/skizze_prozessor.svg)\n> **Gegeben:**\n> - Wärmestrom: $\\dot Q$ = 15 W\n> - Temperatur des Fluids: $T_\\infty$ = 24 °C\n> - Oberfläche: $A = 2{,}0 \\cdot 10^{-3}\\ \\mathrm{m}^2$ (20 cm²)\n> - Wärmeübergangskoeffizient: $\\alpha = 150\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$\n> **Wie warm wird die Oberfläche?**\n> Nach dem Newton'schen Abkühlungsgesetz:\n> $$\\dot q = \\frac{\\dot Q}{A} = \\frac{15\\ \\mathrm{W}}{2{,}0 \\cdot 10^{-3}\\ \\mathrm{m}^2} = 7500\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2}$$\n> $$T_\\mathrm{W} = T_\\infty + \\frac{\\dot q}{\\alpha}$$\n> $$T_\\mathrm{W} = 24\\ \\mathrm{°C} + \\frac{7500\\ \\mathrm{W}/\\mathrm{m}^2}{150\\ \\mathrm{W}/(\\mathrm{m}^2 \\cdot \\mathrm{K})} = 74\\ \\mathrm{°C}$$\n> **Was kannst du tun, damit die Oberfläche kühler bleibt?**\n> Nach dem Newton'schen Abkühlungsgesetz: $\\alpha$ erhöhen (stärker anblasen), $T_\\infty$ senken oder die Fläche vergrößern, etwa mit Rippen."
        },
        {
          "id": "CONV-H10",
          "markdown": "### Rippen: mehr Fläche für den Wärmeübergang\n\nRippen gehen über die Vorlesung hinaus; in Vorlesung 06 (Wärmeübertrager) kommen berippte Rohre als Bauform vor. Begriffe und Gleichungen folgen Incropera et al. (2011), Abschnitt 3.6.\nNach $\\dot Q = \\alpha \\cdot A \\cdot (T_\\mathrm{W} - T_\\infty)$ wird über eine größere Fläche mehr Wärme übertragen. Rippen vergrößern die Fläche, etwa an Kühlkörpern und an Rohren von Wärmeübertragern. Die Rippe in der Simulation ist ein gerader Streifen mit der Länge $L$, der Breite $b$ und der Dicke $s$; ihr Fuß sitzt auf einer Wand mit der Temperatur $T_\\mathrm{W}$.\nIn der Rippe wird Wärme durch **Wärmeleitung** vom Fuß zur Spitze transportiert und unterwegs über die Oberfläche durch **konvektiven Wärmeübergang** an das Fluid abgegeben. Wärmeleitung setzt nach dem Fourier'schen Gesetz einen Temperaturgradienten voraus: Die Temperatur sinkt vom Fuß zur Spitze, die Rippe wird **zur Spitze hin kälter**.\nJe schlechter das Material der Rippe leitet (kleines $\\lambda$), desto stärker fällt die Temperatur zur Spitze hin ab. Der äußere Teil einer langen Rippe ist dann kaum noch wärmer als die Luft und gibt nur noch wenig Wärme ab.\nWie die Simulation das Temperaturprofil berechnet (Rippengleichung, Lösung und Herleitung), steht bei der Simulation „Mit Rippe“ im Reiter „So rechnet der Code“."
        }
      ]
    },
    {
      "id": "vertiefung",
      "title": "Vertiefung: Verstärkungsfaktor und Rippenwirkungsgrad",
      "blocks": [
        {
          "id": "CONV-H11",
          "markdown": "Zwei Kenngrößen bewerten eine Rippe. Beide vergleichen ihren Wärmestrom mit einem anderen Fall: der Verstärkungsfaktor mit der Wand ohne Rippe, der Rippenwirkungsgrad mit einer idealen Rippe. Die Skizze zeigt alle drei Fälle.\nDer **Verstärkungsfaktor** $\\varepsilon_\\mathrm{R}$ vergleicht den Wärmestrom der Rippe mit dem Wärmestrom, den die Wand ohne Rippe genau dort abgeben würde, wo der Fuß der Rippe sitzt. Diese Fläche ist so groß wie der Querschnitt der Rippe, $A_\\mathrm{quer} = b \\cdot s$. Mit den Standardwerten der Simulation „Mit Rippe“ ist $\\varepsilon_\\mathrm{R}$ etwa 50: Mit Rippe wird dort rund fünfzigmal so viel Wärme übertragen wie ohne, denn die Oberfläche der Rippe ist viel größer als ihre Fußfläche.\n\n$$\\varepsilon_\\mathrm{R} = \\frac{\\dot Q_\\mathrm{R}}{\\alpha \\cdot A_\\mathrm{quer} \\cdot (T_\\mathrm{W} - T_\\infty)}$$\n\nJe kleiner $\\alpha$, desto größer ist bei gleicher Rippe der Verstärkungsfaktor, denn die Rippe wird dann schwächer gekühlt und bleibt wärmer. Rippen lohnen sich deshalb an Gasen wie Luft mehr als an Flüssigkeiten wie Wasser, am meisten bei freier Konvektion. In Wärmeübertragern sitzen sie auf der Seite mit dem kleineren $\\alpha$, etwa außen auf der Luftseite berippter Rohre (Vorlesung 06, Wärmeübertrager)."
        },
        {
          "id": "CONV-SK03",
          "markdown": "![Wand ohne Rippe, reale Rippe und ideale Rippe](02_convection/abbildungen/skizze_rippe_vergleich.svg)",
          "imageMinWidth": 533
        },
        {
          "id": "CONV-H12",
          "markdown": "Eine **ideale Rippe** leitet unendlich gut ($\\lambda \\to \\infty$) und ist deshalb überall so warm wie ihr Fuß. Der **Rippenwirkungsgrad** $\\eta_\\mathrm{R}$ vergleicht den Wärmestrom der realen Rippe mit dem einer idealen Rippe mit derselben Oberfläche $A_\\mathrm{R}$ (Mantel und Spitze):\n\n$$\\eta_\\mathrm{R} = \\frac{\\dot Q_\\mathrm{R}}{\\alpha \\cdot A_\\mathrm{R} \\cdot (T_\\mathrm{W} - T_\\infty)}$$\n\nEine reale Rippe ist im Mittel kälter als ihr Fuß; ihr Rippenwirkungsgrad ist deshalb kleiner als 1, der einer idealen Rippe genau 1.\nNicht verwechseln: Der Verstärkungsfaktor ist bei einer sinnvollen Rippe deutlich größer als 1, der Rippenwirkungsgrad höchstens 1. Die Simulation „Mit Rippe“ zeigt den Verstärkungsfaktor."
        },
        {
          "id": "CONV-H13",
          "markdown": "> **Merke: Formelzeichen**\n> - $\\lambda$ · Wärmeleitfähigkeit in $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$. Bei $\\alpha$ und $Nu$ ist es die des Fluids, bei der Rippe die des Rippenmaterials.\n> - $T_\\mathrm{W}$ · Temperatur der Wand, bei der Rippe die Temperatur an ihrem Fuß"
        }
      ]
    },
    {
      "id": "problem",
      "title": "Physikalisches Problem",
      "blocks": [
        {
          "id": "CONV-H14",
          "markdown": "Gesucht ist der **Wärmestrom** zwischen einer Oberfläche und der vorbeiströmenden Luft, bei der Rippe außerdem ihr **Temperaturprofil**. Du legst dafür $\\alpha$, die Temperaturen und die Maße fest, bei der Rippe auch $\\lambda$."
        },
        {
          "id": "CONV-H15",
          "markdown": "| Simulation | Körper | Gesucht | Ränder |\n|---|---|---|---|\n| **Ohne Rippe** | ebene Oberfläche mit der Fläche $A$ | Wärmestrom $\\dot Q$ | Oberfläche auf $T_\\mathrm{W}$; Luft mit $T_\\infty$ |\n| **Mit Rippe** | gerade Rippe mit überall gleichem Querschnitt; Länge $L$, Breite $b$, Dicke $s$ | Temperaturprofil $T(x)$, $\\dot Q_\\mathrm{R}$, $\\varepsilon_\\mathrm{R}$ | Fuß auf $T_\\mathrm{W}$; Oberfläche und Spitze geben Wärme an Luft mit $T_\\infty$ ab |"
        },
        {
          "id": "CONV-H16",
          "markdown": "### Annahmen der Simulationen\n\n- **Stationär:** Die betrachteten Größen ändern sich nicht mit der Zeit.\n- **Wärmeübergangskoeffizient vorgegeben:** $\\alpha$ ist überall gleich groß, bei der Rippe auch an der Spitze, und mit und ohne Rippe gleich. Ob freie, erzwungene oder gemischte Konvektion vorliegt, steckt nur im gewählten $\\alpha$. In Wirklichkeit ändert sich $\\alpha$ entlang der Oberfläche; die Vorlesung unterscheidet deshalb lokales und mittleres $\\alpha$.\n- **Luft:** $T_\\infty$ bleibt überall gleich; die Luft erwärmt sich durch die abgegebene Wärme nicht.\n- **Weitere Annahmen:** konstante Stoffwerte, keine Wärmestrahlung, keine Wärmequelle.\n- **Rippe eindimensional (nur „Mit Rippe“):** Ihre Temperatur ändert sich nur entlang der Länge, nicht über Breite und Dicke; für dünne, gut leitende Rippen eine gute Näherung.",
          "reiter": "annahmen"
        },
        {
          "id": "CONV-SK01",
          "markdown": "![Ebene Oberfläche ohne Rippe](02_convection/abbildungen/skizze_ohne_rippe.svg)",
          "imageMinWidth": 400,
          "models": [
            "convection_no_fin"
          ]
        },
        {
          "id": "CONV-SK02",
          "markdown": "![Gerade Rippe auf einer warmen Wand](02_convection/abbildungen/skizze_rippe.svg)",
          "imageMinWidth": 400,
          "models": [
            "convection_fin"
          ]
        }
      ]
    },
    {
      "id": "copilot",
      "title": "Was die Simulationen machen",
      "blocks": [
        {
          "id": "CONV-H17",
          "markdown": "| Simulation | So wird gerechnet | Das kannst du verändern | Das siehst du |\n|---|---|---|---|\n| **Ohne Rippe** | mit dem Newton'schen Abkühlungsgesetz | $\\alpha$, $A$, $T_\\infty$, $T_\\mathrm{W}$ | Gerade $\\dot Q$ über $T_\\mathrm{W}$ mit deinem Fall als Punkt, Zahlenwerte, Skizze |\n| **Mit Rippe** | mit der analytischen Lösung der Rippengleichung | $\\alpha$, $\\lambda$, $L$, $b$, $s$, $T_\\mathrm{W}$, $T_\\infty$ | Temperaturprofil, Zahlenwerte ($\\dot Q_\\mathrm{R}$, Wärmestrom ohne Rippe, $\\varepsilon_\\mathrm{R}$, Temperatur der Spitze), Skizze |"
        }
      ]
    },
    {
      "id": "ergebnisse",
      "title": "So liest du die Ergebnisse",
      "blocks": [
        {
          "id": "CONV-H19",
          "markdown": "- **Ohne Rippe:** die Gerade $\\dot Q$ über $T_\\mathrm{W}$ für deine Einstellung, dein Fall als Punkt. Die Gerade ist bei $T_\\mathrm{W} = T_\\infty$ null, ihre Steigung ist $\\alpha \\cdot A$. Die gestrichelte Linie markiert $T_\\infty$.\n- **Mit Rippe:** das Temperaturprofil vom Fuß bis zur Spitze; dazu im Feld „Rechenwerte“ der Wärmestrom mit und ohne Rippe, der Verstärkungsfaktor, die Temperatur der Spitze und die Werte, mit denen der Code rechnet."
        },
        {
          "id": "CONV-H18",
          "markdown": "- **Ablesen („Ohne Rippe“):** Lies die Zahlen im Feld „Rechenwerte“ ab. Die betonte Linie ist die Nulllinie. Darunter liegen negative Wärmeströme: Die Oberfläche ist dann kälter als die Luft und nimmt Wärme auf.\n- **Verstärkungsfaktor („Mit Rippe“):** Die Simulation zeigt ihn nur als Zahl an, wenn der Fuß wärmer ist als die Luft (sonst steht dort „nicht angezeigt“). Dann liegt er bei allen Reglerstellungen über 2; am kleinsten wird er mit großem $\\alpha$, kleinem $\\lambda$ und einer dicken, breiten, kurzen Rippe (etwa 2,1)."
        }
      ]
    },
    {
      "id": "kernaussagen",
      "title": "Kernaussagen",
      "blocks": [
        {
          "id": "CONV-H21",
          "markdown": "1. **Konvektion verbindet die Wärmeleitung im Fluid mit dem Transport durch die Strömung.** Direkt an der Oberfläche wirkt nur Wärmeleitung. Der Wärmeübergangskoeffizient $\\alpha$ fasst beides zusammen; er ist kein Stoffwert, sondern hängt von Geometrie, Strömung und Fluid ab.\n2. **Der Wärmestrom ist das Produkt aus Wärmeübergangskoeffizient, Fläche und Temperaturdifferenz:** $\\dot Q = \\alpha \\cdot A \\cdot (T_\\mathrm{W} - T_\\infty)$. Bei gegebenem $\\alpha$ zählt nur die Temperaturdifferenz, nicht die Höhe der Temperaturen; ohne Temperaturdifferenz wird keine Wärme übertragen.\n3. **Eine Rippe vergrößert die Fläche für den Wärmeübergang, wird aber zur Spitze hin kälter.** Deshalb wächst ihr Wärmestrom $\\dot Q_\\mathrm{R}$ mit der Länge $L$ immer langsamer: Eine doppelt so lange Rippe gibt weniger als doppelt so viel Wärme ab. Je größer die Wärmeleitfähigkeit $\\lambda$ der Rippe, desto weniger fällt ihre Temperatur zur Spitze hin ab und desto größer ist ihr Wärmestrom.\n4. **Rippen lohnen sich besonders, wenn der Wärmeübergangskoeffizient klein ist.** Das gilt an Gasen, vor allem bei freier Konvektion. Mit steigendem $\\alpha$ sinkt der Verstärkungsfaktor $\\varepsilon_\\mathrm{R}$."
        }
      ]
    }
  ]
};
