window.WUE_HANDOUT = {
  "referenceAliases": {},
  "source": "Beleg im Projekt",
  "source_version": "1.9",
  "overview": {
    "id": "overview",
    "title": "Wärmeleitung auf einen Blick",
    "blocks": [
      {
        "id": "COND-H01",
        "markdown": "Stell dir einen Metalllöffel in heißem Tee vor: Nach kurzer Zeit ist auch der Griff warm. Die Wärme wurde durch das Metall transportiert, ohne dass sich das Metall selbst bewegt hat. Das ist **Wärmeleitung**: Energietransport von Teilchen zu Teilchen innerhalb eines Stoffes, sobald er an verschiedenen Stellen unterschiedlich warm ist. Wärmeleitung gibt es in festen Körpern, Flüssigkeiten und Gasen; strömt eine Flüssigkeit oder ein Gas, kommt der Transport durch die Strömung hinzu (Thema 2, Konvektion). In diesem Thema betrachtest du feste Körper."
      },
      {
        "id": "COND-H18",
        "markdown": "Vier Begriffe brauchst du in diesem Thema immer wieder:\n\n- **Wärmestrom** $\\dot Q$: wie viel Wärme pro Sekunde übertragen wird (in $\\mathrm{W}$).\n- **Wärmestromdichte** $\\dot q$: der Wärmestrom pro Fläche (in $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$).\n- **Stationär:** Ein Zustand ist stationär, wenn sich die betrachteten Größen nicht mit der Zeit ändern. Zum Beispiel ist die Temperatur zeitlich konstant.\n- **Instationär:** Ein Zustand ist instationär, wenn sich die betrachteten Größen mit der Zeit ändern. Zum Beispiel ist die Temperatur zeitlich veränderlich."
      },
      {
        "id": "COND-H02",
        "markdown": "Im Reiter „Simulationen“ probierst du Wärmeleitung in drei Simulationen selbst aus: an einer **Wand, einem Rohr oder einer Kugel im stationären Zustand**, an einer **Wand, die sich erwärmt**, und an einer **Platte in 2D**."
      }
    ]
  },
  "sections": [
    {
      "id": "lernziele",
      "title": "Lernziele",
      "blocks": [
        {
          "id": "COND-H03",
          "markdown": "**Nach Bearbeitung dieses Themas kannst du …**\n\n1. **erklären**, was Wärmestrom und Wärmestromdichte sind, in welche Richtung Wärme übertragen wird und warum die Wärmestromdichte in einer Rohr- oder Kugelwand nach außen sinkt.\n2. **berechnen**, wie groß der Wärmestrom durch eine ebene Wand ist, und **begründen**, wie er von Material, Dicke und Temperaturen abhängt.\n3. **vorhersagen**, wie schnell sich eine Wand oder Platte erwärmt, wenn du Material oder Maße änderst.\n4. **vorhersagen**, was in Grenzfällen passiert, zum Beispiel bei gleichen Oberflächentemperaturen, nach sehr langer Zeit oder wenn sich eine Randtemperatur ändert."
        },
        {
          "id": "COND-H21",
          "markdown": "**Vorab zum Nachdenken** (die Antworten stehen im Text):\n\n- Wird durch eine Wand noch Wärme übertragen, wenn sich ihre Temperaturen nicht mehr ändern?\n- Eine Wand wird doppelt so dick. Wie viel länger dauert es dann, bis sie durchgewärmt ist?"
        }
      ]
    },
    {
      "id": "grundlagen",
      "title": "Grundlagen",
      "blocks": [
        {
          "id": "COND-H08",
          "markdown": "Wärme wird immer **vom Warmen zum Kalten** übertragen. Die Wärmestromdichte ist umso größer, je steiler das Temperaturgefälle ist und je besser das Material leitet (Wärmeleitfähigkeit $\\lambda$). Das beschreibt das Fourier'sche Gesetz:\n\n$$\\dot q = -\\lambda \\cdot \\frac{dT}{dx}$$\n\nDas Minuszeichen bedeutet: Die Wärme wird in die Richtung übertragen, in der die Temperatur fällt."
        },
        {
          "id": "COND-H09",
          "markdown": "### Stationär: Temperaturen und Wärmestrom sind zeitlich konstant\n\nStell dir eine ebene Wand mit der Dicke $L$ und der Fläche $A$ vor. Ihre linke Oberfläche hat die Temperatur $T_{\\mathrm{W}1}$, die rechte $T_{\\mathrm{W}2}$. Im stationären Zustand wird durch jede Schicht der Wand derselbe Wärmestrom übertragen: Was der Wand an der einen Oberfläche zugeführt wird, wird an der anderen abgeführt. Weil Fläche und $\\lambda$ überall gleich sind, ist auch der Temperaturgradient überall gleich: Das Temperaturprofil in der Wand ist eine **Gerade** mit\n\n$$\\frac{dT}{dx} = \\frac{T_{\\mathrm{W}2} - T_{\\mathrm{W}1}}{L}$$\n\nEingesetzt in das Fourier'sche Gesetz und mit der Fläche $A$ multipliziert, ergibt sich der Wärmestrom (das Minuszeichen dreht die Differenz um):\n\n$$\\dot Q = \\frac{\\lambda \\cdot A}{L} \\cdot (T_{\\mathrm{W}1} - T_{\\mathrm{W}2})$$\n\nDie Herleitung Schritt für Schritt findest du in der stationären Simulation im Reiter „So rechnet der Code“."
        },
        {
          "id": "COND-H22",
          "markdown": "> **Häufiger Denkfehler:** „Wenn sich nichts mehr ändert, wird keine Wärme mehr übertragen.“ Tatsächlich wird im stationären Zustand ständig gleich viel Wärme übertragen, solange die beiden Seiten unterschiedlich warm sind: Der Wärmestrom ändert sich nicht mehr, ist aber nicht null."
        },
        {
          "id": "COND-H19",
          "markdown": "> **Beispiel:** Eine Ofenwand.\n> **Gegeben:**\n> - Dicke $L$ = 0,15 m\n> - Fläche $A$ = 0,15 m²\n> - Wärmeleitfähigkeit $\\lambda = 1{,}7\\ \\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$\n> - Temperatur der Innenseite $T_{\\mathrm{W}1}$ = 1200 °C\n> - Temperatur der Außenseite $T_{\\mathrm{W}2}$ = 950 °C\n> **Wie groß ist der Wärmestrom durch die Wand?**\n> Nach dem Fourier'schen Gesetz für die ebene Wand:\n> $$\\dot Q = \\frac{\\lambda \\cdot A}{L} \\cdot (T_{\\mathrm{W}1} - T_{\\mathrm{W}2})$$\n> $$\\dot Q = \\frac{1{,}7 \\cdot 0{,}15}{0{,}15} \\cdot 250\\ \\mathrm{W} = 425\\ \\mathrm{W}$$\n> Fläche und Dicke haben hier zufällig denselben Zahlenwert. Wäre die Wand doppelt so dick, wäre der Wärmestrom halb so groß."
        },
        {
          "id": "COND-H20",
          "markdown": "Bei **Rohr und Kugel** wächst die Fläche nach außen. Im stationären Zustand geht durch jede Schicht der Rohr- oder Kugelwand derselbe Wärmestrom; er verteilt sich nach außen auf mehr Fläche. Deshalb **sinkt die Wärmestromdichte nach außen**, und nach dem Fourier'schen Gesetz wird auch das Temperaturprofil nach außen flacher: Es ist **gekrümmt**."
        },
        {
          "id": "COND-H10",
          "markdown": "### Instationär: Wie schnell gleicht sich die Temperatur aus?\n\nWie schnell sich die Temperatur ausgleicht, beschreibt die **Temperaturleitfähigkeit** $a$:\n\n$$a = \\frac{\\lambda}{\\rho \\cdot c_p}$$\n\nDarin sind $\\rho$ die Dichte und $c_p$ die spezifische Wärmekapazität.\n\nEine größere Wärmeleitfähigkeit $\\lambda$ beschleunigt den Ausgleich. Eine größere Dichte $\\rho$ oder Wärmekapazität $c_p$ bremst ihn: Jeder Kubikmeter muss dann mehr Wärme aufnehmen, um 1 K wärmer zu werden. Als Faustregel liegt die Zeit, bis sich die Temperatur über eine Dicke $L$ weitgehend ausgeglichen hat, in der Größenordnung von $\\frac{L^2}{a}$. Eine doppelt so dicke Wand braucht also etwa viermal so lange."
        },
        {
          "id": "COND-H11",
          "markdown": "> **Merke: Schreibweise der Vorlesung**\n> - $\\lambda$ · Wärmeleitfähigkeit in $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$\n> - $a$ · Temperaturleitfähigkeit in $\\frac{\\mathrm{m}^2}{\\mathrm{s}}$\n> $c_p$ heißt in der Vorlesung $c$."
        }
      ]
    },
    {
      "id": "problem",
      "title": "Physikalisches Problem",
      "blocks": [
        {
          "id": "COND-H04",
          "markdown": "Gesucht ist die Temperatur an jeder Stelle eines festen Körpers: in Wand, Rohr und Kugel das **Temperaturprofil**, in der Platte das **Temperaturfeld**, im stationären Fall außerdem der Wärmestrom. Du legst dafür Geometrie, Stoffwerte und Randtemperaturen fest, in den instationären Simulationen auch die Anfangstemperatur."
        },
        {
          "id": "COND-H05",
          "markdown": "| Simulation | Körper | Gesucht | Start und Ränder |\n|---|---|---|---|\n| **Stationär** | Wand, Rohr (Zylinderschale) oder Kugelschale | Temperaturprofil und Wärmestrom im stationären Zustand | Oberflächen fest auf $T_{\\mathrm{W}1}$ (links bzw. innen) und $T_{\\mathrm{W}2}$ |\n| **Instationär** | Wand | Temperaturprofil im Lauf der Zeit | innen anfangs $T_0$; Oberflächen ab dem Start fest $T_{\\mathrm{W}1}$ und $T_{\\mathrm{W}2}$ |\n| **Instationär in 2D** | rechteckige Platte | Temperaturfeld im Lauf der Zeit | anfangs überall $T_0$; am linken Rand $T_\\mathrm{links}$, am oberen Rand $T_\\mathrm{oben}$; rechter und unterer Rand bleiben auf $T_0$ |"
        },
        {
          "id": "COND-H06",
          "markdown": "### Annahmen in allen drei Simulationen\n\n- Homogenes Material mit **konstanten Stoffwerten**, keine Wärmequelle im Inneren.\n- Die **Oberflächentemperaturen sind fest vorgegeben** (in der Vorlesung: Dirichlet-Randbedingung). Keine der Simulationen bildet adiabate Ränder oder Ränder mit konvektivem Wärmeübergang an ein Fluid ab.\n- **Eine Richtung:** In Wand, Rohr und Kugel wird die Wärme nur in eine Richtung geleitet: bei der Wand über die Dicke, bei Rohr und Kugel radial. Nur die 2D-Simulation der Platte berechnet die Wärmeleitung in zwei Richtungen.",
          "reiter": "annahmen"
        },
        {
          "id": "COND-SK02",
          "markdown": "![Wand, Rohr und Kugel in der stationären Simulation](01_conduction/abbildungen/skizze_steady_geometrien.svg)",
          "imageMinWidth": 762,
          "models": [
            "steady"
          ]
        },
        {
          "id": "COND-SK04",
          "markdown": "![Platte in der 2D-Simulation](01_conduction/abbildungen/skizze_2d.svg)",
          "imageMinWidth": 533,
          "models": [
            "heat2d"
          ]
        },
        {
          "id": "COND-H07",
          "markdown": "> **Merke:** In 2D ist $T_0$ nicht nur die Anfangstemperatur, sondern auch die feste Temperatur am rechten und unteren Rand.\n\n> **Frage:** Ändert sich der Endzustand der Platte, wenn du nur $\\lambda$ verdoppelst?",
          "models": [
            "heat2d"
          ]
        }
      ]
    },
    {
      "id": "copilot",
      "title": "Was die Simulationen machen",
      "blocks": [
        {
          "id": "COND-H12",
          "markdown": "| Simulation | So wird gerechnet | Das kannst du verändern | Das siehst du |\n|---|---|---|---|\n| **Stationär** | mit der analytischen Lösung | Temperaturen, $\\lambda$, Geometrie | Temperaturprofil, Skizze, $\\dot Q$ und $\\dot q$ |\n| **Instationär** | Schritt für Schritt auf einem Gitter (numerisch) | Temperaturen, $\\lambda$, $\\rho$, $c_p$, Dicke, Gitter, Dauer | Temperaturprofil als Animation |\n| **Instationär in 2D** | wie instationär, in zwei Richtungen | Temperaturen, $\\lambda$, $\\rho$, $c_p$, Maße, Gitter, Dauer | Farbkarte als Animation |"
        },
        {
          "id": "COND-H13",
          "markdown": "- **Neu rechnen:** In der stationären Simulation wird sofort neu gerechnet. In den beiden instationären Simulationen startest du die Rechnung selbst neu.\n- **Zeitschritt:** Der Zeitschritt wird automatisch so klein gewählt, dass die Rechnung stabil bleibt.\n- **Vereinfachung:** Die Oberfläche hat sofort ihre feste Temperatur. In der Vorlesung stellt sie sich oft erst über den konvektiven Wärmeübergang an ein Fluid ein (gemischte Randbedingung in Vorlesung 02, Wärmeleitung; siehe auch Thema 2)."
        }
      ]
    },
    {
      "id": "ergebnisse",
      "title": "So liest du die Ergebnisse",
      "blocks": [
        {
          "id": "COND-H15",
          "markdown": "- **Stationär:** Temperaturprofil über der Wand, dem Rohr oder der Kugel; darunter Wärmestrom und Wärmestromdichte.\n- **Instationär:** Das Temperaturprofil verändert sich mit der Zeit; die aktuelle Zeit steht im Diagramm.\n- **Instationär in 2D:** Farbkarte; welche Farbe welche Temperatur bedeutet, zeigt die Farbleiste."
        },
        {
          "id": "COND-H16",
          "markdown": "### Probier es aus: erst vermuten, dann rechnen\n\n| Versuch | Stell dir vor … | Was vermutest du? |\n|---|---|---|\n| **1 · Wand** | Das Material leitet nur noch halb so gut. | Wie ändern sich der Wärmestrom und die Temperatur in der Wandmitte? |\n| **2 · Rohr und Kugel** | Du vergleichst Innen- und Außenfläche. | Wo ist die Wärmestromdichte größer, und um welchen Faktor? |\n| **3 · gleich warm** | Beide Oberflächen sind 100 °C warm. | Wird dann noch Wärme übertragen? |\n| **4 · Zeit** | Du lässt die Simulation 650 s statt 50 s laufen. | Wie warm ist die Wandmitte am Ende? |\n| **5 · Speicher** | Die Wand hat die doppelte Dichte. | Ist die Wandmitte nach 50 s wärmer oder kälter? |\n| **6 · Ränder in 2D** | Der obere Rand wird auf eine niedrige Temperatur gesetzt (20 °C statt 80 °C). | Wie ändert sich die Temperatur in der Plattenmitte? |\n\nDie Auflösung findest du bei jeder Simulation unter „Versuche“. Sie erscheint erst, wenn du sie aufklappst.",
          "reiter": "probieren"
        }
      ]
    },
    {
      "id": "kernaussagen",
      "title": "Kernaussagen",
      "blocks": [
        {
          "id": "COND-H17",
          "markdown": "1. **Wärme wird vom Warmen zum Kalten übertragen.** Stationär heißt nicht, dass keine Wärme mehr übertragen wird: Durch jede Schicht geht dann derselbe Wärmestrom.\n2. **In den hier betrachteten Körpern hängt das stationäre Temperaturprofil nur von Geometrie und Oberflächentemperaturen ab.** $\\lambda$ bestimmt nur, wie groß der Wärmestrom $\\dot Q$ ist.\n3. **Im instationären Fall bestimmt die Temperaturleitfähigkeit $a$ das Tempo.** Eine große Wärmeleitfähigkeit $\\lambda$ beschleunigt den Ausgleich, eine große Dichte $\\rho$ oder Wärmekapazität $c_p$ bremst ihn. Die Temperaturen am Ende hängen davon nicht ab.\n4. **Anfangs- und Randbedingungen legen die Lösung fest.** In der 2D-Simulation verändert $T_0$ sogar den Endzustand, weil $T_0$ dort auch die feste Temperatur am rechten und unteren Rand ist."
        }
      ]
    }
  ]
};
