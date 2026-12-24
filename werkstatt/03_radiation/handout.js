window.WUE_TOPIC_DATA["T03"].handout = {
  "referenceAliases": {},
  "source": "Beleg im Projekt",
  "source_version": "1.2",
  "overview": {
    "id": "overview",
    "title": "Strahlung auf einen Blick",
    "blocks": [
      {
        "id": "RAD-H01",
        "markdown": "Stell dir ein Solarpanel auf einem Hausdach vor, an einem klaren Sommertag. Die Luft ist 25 °C warm, das Panel wird deutlich wärmer. Seine Energie kommt von der Sonne, als **Wärmestrahlung**: Elektromagnetische Wellen transportieren sie, ganz ohne materiellen Träger. Auch das sichtbare Licht gehört dazu.\nJeder Körper sendet Wärmestrahlung aus, auch das Panel selbst und der Himmel über ihm. Je wärmer das Panel wird, desto mehr strahlt es ab. Seine Temperatur stellt sich so ein, dass es genau so viel Wärme abgibt, wie es aufnimmt."
      },
      {
        "id": "RAD-H02",
        "markdown": "Drei Begriffe brauchst du immer wieder:\n\n- **Absorptionsgrad** $\\alpha$: der Anteil der auftreffenden Strahlung, den ein Körper absorbiert, also aufnimmt.\n- **Emissionsgrad** $\\varepsilon$ (auch Emissionsverhältnis): wie viel ein Körper abstrahlt, verglichen mit dem größtmöglichen Wert bei seiner Temperatur.\n- **Bestrahlungsstärke** $G$: die Leistung der Sonnenstrahlung, die je Quadratmeter auf eine Fläche trifft, an klaren Tagen bis etwa 1000 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$.\n\nDer Wärmeübergangskoeffizient, in Thema 2 $\\alpha$, heißt hier $\\alpha_\\mathrm{Luft}$."
      },
      {
        "id": "RAD-H03",
        "markdown": "Im Reiter „Simulationen“ berechnest du, wie warm das Panel wird, ohne und mit **Konvektion**."
      }
    ]
  },
  "sections": [
    {
      "id": "lernziele",
      "title": "Lernziele",
      "blocks": [
        {
          "id": "RAD-H04",
          "markdown": "**Nach Bearbeitung dieses Themas kannst du …**\n\n1. **erklären**, was mit Strahlung geschieht, die auf einen Körper trifft, und was einen schwarzen von einem grauen Strahler unterscheidet.\n2. **berechnen**, welche Wärmestromdichte eine Oberfläche nach dem Stefan-Boltzmann-Gesetz abstrahlt und welchen Nettowärmestrom sie mit ihrer Umgebung austauscht.\n3. für eine Oberfläche unter freiem Himmel eine Energiebilanz **aufstellen** und **vorhersagen**, wie Sonne, Himmel, Absorptionsgrad und Emissionsgrad ihre Temperatur verändern.\n4. **beurteilen**, ob die Strahlung neben dem konvektiven Wärmeübergang berücksichtigt werden muss."
        },
        {
          "id": "RAD-H05",
          "markdown": "**Vorab zum Nachdenken** (die Antworten stehen im Text):\n\n- Warum kann eine Autoscheibe in einer klaren Nacht vereisen, obwohl die Luft wärmer als 0 °C ist?\n- Darfst du die Wärmestrahlung vernachlässigen, wenn Wind das Panel kühlt?"
        }
      ]
    },
    {
      "id": "grundlagen",
      "title": "Grundlagen",
      "blocks": [
        {
          "id": "RAD-H06",
          "markdown": "### Absorbiert, reflektiert, durchgelassen\n\nTrifft Strahlung auf einen Körper, wird ein Teil **absorbiert**, ein Teil **reflektiert** und ein Teil **durchgelassen** (Transmission). Die Anteile heißen Absorptionsgrad $\\alpha$, Reflexionsgrad $\\rho$ und Transmissionsgrad $\\tau$. Weil keine Energie verloren geht, gilt:\n\n$$\\alpha + \\rho + \\tau = 1$$\n\nFeste Körper und Flüssigkeiten lassen praktisch nichts durch ($\\tau = 0$): Was sie nicht reflektieren, absorbieren sie in den obersten Schichten. Ausnahmen sind etwa Fensterglas und dünne Wasserschichten: Sie lassen sichtbares Licht größtenteils durch. Gase reflektieren praktisch nichts ($\\rho = 0$)."
        },
        {
          "id": "RAD-H09",
          "markdown": "> **Häufiger Denkfehler:** „Wärmestrahlung ist an Materie gebunden.“ Sie braucht keinen materiellen Träger: Von der Sonne kommt sie durch den fast leeren Weltraum. Über kurze Strecken, etwa in einem Raum, beeinflusst die Luft den Strahlungsaustausch praktisch nicht, Verbrennungsgase oder Staub dagegen schon."
        },
        {
          "id": "RAD-H07",
          "markdown": "### Schwarzer und grauer Strahler\n\nEin **schwarzer Strahler** absorbiert alle auftreffende Strahlung: $\\alpha = 1$, $\\rho = 0$ und $\\tau = 0$. Er ist eine Idealisierung; „schwarz“ meint nicht die sichtbare Farbe. Bei gegebener Temperatur strahlt er am meisten ab, nach dem **Stefan-Boltzmann-Gesetz**:\n\n$$\\dot q_\\mathrm{s} = \\sigma \\cdot T^4$$\n\nDabei ist $\\dot q_\\mathrm{s}$ die abgestrahlte Wärmestromdichte, $T$ die Temperatur der Oberfläche in Kelvin und $\\sigma = 5{,}6705 \\cdot 10^{-8}\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2 \\cdot \\mathrm{K}^4}$ die Stefan-Boltzmann-Konstante. Verdoppelt sich die Temperatur in Kelvin, wird die Abstrahlung 16-mal so groß.\n\nEin **realer Strahler** strahlt weniger ab, und sein Emissionsgrad hängt von Temperatur und Wellenlänge ab. Einfacher rechnest du mit einem **grauen Strahler**. Er strahlt bei jeder Temperatur und jeder Wellenlänge denselben Anteil $\\varepsilon$ der Strahlung eines schwarzen Strahlers ab:\n\n$$\\dot q = \\varepsilon \\cdot \\sigma \\cdot T^4$$\n\nSo werden in der Technik alle Körper berechnet. In Übung und Klausur heißt die Gleichung **Kirchhoff'sches Gesetz für graue Strahler**. Nach Kirchhoff sind nämlich Absorptionsgrad und Emissionsgrad eines grauen Strahlers gleich groß:\n\n$$\\alpha = \\varepsilon$$\n\nEin guter Absorber ist also auch ein guter Strahler. Viele Oberflächen sind aber nicht bei allen Wellenlängen grau: Sonnenlicht (**kurzwellig**, fast nur unter 3 µm) absorbieren sie anders, als sie selbst im Infraroten abstrahlen (**langwellig**, über 3 µm). Deshalb stellst du in den Simulationen zwei Werte ein: $\\alpha$ für das Sonnenlicht, $\\varepsilon$ für die eigene Abstrahlung und die Strahlung vom Himmel."
        },
        {
          "id": "RAD-H08",
          "markdown": "### Nettowärmestrom mit der Umgebung\n\nJeder Körper strahlt ab, auch ein kalter, und absorbiert zugleich Strahlung aus seiner Umgebung. Für die Wärmeübertragung zählt die Differenz, der **Nettowärmestrom**: abgestrahlt minus absorbiert.\n\nEin grauer Körper mit der Fläche $A$ und der Temperatur $T$ strahlt den Wärmestrom $\\varepsilon \\cdot \\sigma \\cdot A \\cdot T^4$ ab. Eine große Umgebung mit der Temperatur $T_\\mathrm{U}$ wirkt wie ein schwarzer Strahler. Von ihrer Strahlung absorbiert der Körper den Anteil $\\alpha = \\varepsilon$. Netto gibt er ab:\n\n$$\\dot Q_\\mathrm{Netto} = \\varepsilon \\cdot \\sigma \\cdot A \\cdot (T^4 - T_\\mathrm{U}^4)$$\n\nIst der Körper wärmer als seine Umgebung, ist $\\dot Q_\\mathrm{Netto}$ positiv. Anders als bei der Konvektion zählt nicht die Temperaturdifferenz, sondern die Differenz der vierten Potenzen."
        },
        {
          "id": "RAD-H25",
          "markdown": "### Der Himmel strahlt auch\n\nFür ein Panel im Freien ist die Umgebung der Himmel. Er wirkt wie ein schwarzer Strahler mit der **Himmelstemperatur** $T_\\mathrm{Himmel}$. Mit der Oberflächentemperatur $T_\\mathrm{O}$ gibt das Panel je Quadratmeter netto durch Strahlung ab:\n\n$$\\dot q_\\mathrm{Str} = \\varepsilon \\cdot \\sigma \\cdot (T_\\mathrm{O}^4 - T_\\mathrm{Himmel}^4)$$\n\n![Abgestrahlt, absorbiert und netto](03_radiation/abbildungen/skizze_abgestrahlt_netto.svg)\n\nDie Strahlung vom Himmel kommt vor allem von der Luft selbst. Klare Luft lässt aber einen Teil der langwelligen Strahlung bis in den kalten Weltraum durch. Deshalb liegt $T_\\mathrm{Himmel}$ bei klarem Himmel deutlich unter der Lufttemperatur: etwa 11 °C bei 25 °C Luft, etwa −17 °C bei 5 °C Luft. Tiefe Wolken strahlen fast wie ein Körper mit Lufttemperatur; dann liegt $T_\\mathrm{Himmel}$ nur wenige Kelvin darunter.\n\nSo vereist eine Autoscheibe in einer klaren Nacht: Sie strahlt netto Wärme an den kalten Himmel ab und wird kälter als die Luft, bis ihr die Luft durch Konvektion genauso viel Wärme zuführt. Unter 0 °C bildet sich dann aus feuchter Luft Reif."
        },
        {
          "id": "RAD-H10",
          "markdown": "### Energiebilanz eines Panels in der Sonne\n\nAm Morgen nimmt das kühle Panel mehr Wärme auf, als es abgibt. Es wird wärmer und gibt dadurch mehr ab, bis beides gleich groß ist (Gleichgewicht). Dann ist der Zustand **stationär**: Die betrachteten Größen ändern sich nicht mit der Zeit.\n\n**Zufuhr:** Von der Bestrahlungsstärke $G$ absorbiert das Panel den Anteil $\\alpha$: $\\dot q_\\mathrm{zu} = \\alpha \\cdot G$.\n\n**Abgabe:** Das Panel gibt Wärme ab, netto durch Strahlung an den Himmel ($\\dot q_\\mathrm{Str}$) und durch Konvektion an die Luft ($\\dot q_\\mathrm{konv}$), auch bei Windstille. Für die Konvektion gilt das Newton'sche Abkühlungsgesetz mit dem Wärmeübergangskoeffizienten $\\alpha_\\mathrm{Luft}$ und der Lufttemperatur $T_\\mathrm{Luft}$:\n\n$$\\dot q_\\mathrm{konv} = \\alpha_\\mathrm{Luft} \\cdot (T_\\mathrm{O} - T_\\mathrm{Luft})$$\n\nIm stationären Zustand sind Zufuhr und Abgabe gleich groß:\n\n$$\\alpha \\cdot G = \\dot q_\\mathrm{Str} + \\dot q_\\mathrm{konv}$$\n\n![Zufuhr und Abgabe eines Panels](03_radiation/abbildungen/skizze_bilanz.svg)\n\nDen Abstand $\\Delta\\dot q = \\dot q_\\mathrm{zu} - \\dot q_\\mathrm{ab}$ (Zufuhr minus Abgabe) zeigen die Simulationen als Kurve. Ist die Luft wärmer als das Panel, wird $\\dot q_\\mathrm{konv}$ negativ: Dann führt die Luft dem Panel Wärme zu.\n\nSo sagst du die Wirkung einer Änderung vorher: Stell dir vor, $T_\\mathrm{O}$ bleibt zuerst gleich. Nimmt das Panel dann mehr auf, als es abgibt, wird es wärmer; gibt es mehr ab, wird es kühler.\n\n**Darfst du die Strahlung bei Wind vernachlässigen?** Nur, wenn $\\dot q_\\mathrm{Str}$ viel kleiner ist als $\\dot q_\\mathrm{konv}$. Als Maßstab: Eine bis zu 60 °C warme Fläche mit $\\varepsilon \\approx 0{,}9$ gibt in einem 20 °C warmen Raum durch Strahlung etwa so viel Wärme ab wie durch Konvektion mit $\\alpha_\\mathrm{Luft}$ = 6 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$, unter klarem Himmel noch mehr. Bei leichtem Wind ist $\\alpha_\\mathrm{Luft}$ nur zwei- bis dreimal so groß: Du rechnest die Strahlung mit. Weglassen darfst du sie bei viel größerem Wärmeübergangskoeffizienten, etwa in strömendem Wasser, oder bei sehr kleinem $\\varepsilon$, etwa bei blankem Metall."
        },
        {
          "id": "RAD-H11",
          "markdown": "> **Beispiel** (aus Übung 3 des Lehrstuhls): Ein Solarkollektor ist 70 °C warm. Ein Fluid strömt hindurch und nimmt Wärme auf. Der Wärmeübergang an die Luft wird vernachlässigt.\n> ![Solarkollektor unter klarem Himmel](03_radiation/abbildungen/skizze_kollektor.svg)\n> **Gegeben:**\n> - von der Sonne absorbiert: $\\alpha \\cdot G$ = 700 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$\n> - Oberflächentemperatur: $T_\\mathrm{O}$ = 70 °C = 343,15 K\n> - Himmelstemperatur: $T_\\mathrm{Himmel}$ = −10 °C = 263,15 K\n> - grauer Strahler mit $\\varepsilon$ = 0,8\n> **Welche Wärmestromdichte $\\dot q_\\mathrm{F}$ nimmt das Fluid auf?**\n> Die absorbierte Strahlung teilt sich auf:\n> $$\\alpha \\cdot G = \\dot q_\\mathrm{Str} + \\dot q_\\mathrm{F}$$\n> Netto strahlt der Kollektor an den Himmel ab:\n> $$\\dot q_\\mathrm{Str} = \\varepsilon \\cdot \\sigma \\cdot (T_\\mathrm{O}^4 - T_\\mathrm{Himmel}^4)$$\n> Die Klammer ist $9{,}07 \\cdot 10^{9}\\ \\mathrm{K}^4$:\n> $$\\dot q_\\mathrm{Str} = 0{,}8 \\cdot \\sigma \\cdot 9{,}07 \\cdot 10^{9}\\ \\mathrm{K}^4$$\n> $$\\dot q_\\mathrm{Str} = 411\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2}$$\n> Den Rest nimmt das Fluid auf:\n> $$\\dot q_\\mathrm{F} = 700\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2} - 411\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2} = 289\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2}$$\n> **Was passiert, wenn kein Fluid strömt?**\n> Dann wird der Kollektor wärmer, bis er 700 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ netto abstrahlt. Die Bilanz, nach $T_\\mathrm{O}^4$ aufgelöst:\n> $$T_\\mathrm{O}^4 = T_\\mathrm{Himmel}^4 + \\frac{\\alpha \\cdot G}{\\varepsilon \\cdot \\sigma}$$\n> Die vierte Wurzel ergibt $T_\\mathrm{O}$ = 377 K = 104 °C."
        },
        {
          "id": "RAD-H26",
          "markdown": "> **Merke:** In den Strahlungsgesetzen steht jede Temperatur in Kelvin. $\\alpha$ ist hier der Absorptionsgrad; der Wärmeübergangskoeffizient heißt $\\alpha_\\mathrm{Luft}$. Die Gleichungen stehen in Vorlesung 04, nicht in der Formelsammlung (Sommersemester 2026)."
        }
      ]
    },
    {
      "id": "vertiefung",
      "title": "Vertiefung: Warum Absorptionsgrad und Emissionsgrad hier verschieden sein dürfen",
      "blocks": [
        {
          "id": "RAD-H12",
          "markdown": "Für graue Strahler gilt $\\alpha = \\varepsilon$, trotzdem stellst du in den Simulationen zwei Werte ein. Das passt zusammen, weil sie zu verschiedenen Wellenlängen gehören.\n\nJe heißer ein Körper ist, desto kürzer sind die Wellen, die er abstrahlt. Die Sonne strahlt wie ein schwarzer Strahler mit etwa 5800 K: Rund 98 % ihrer Strahlung haben Wellenlängen unter 3 µm. Ein 60 °C warmes Panel strahlt fast nur über 3 µm ab, im Infraroten. Sonnenlicht ist also kurzwellig, die Abstrahlung des Panels langwellig; beides ist Wärmestrahlung (0,1 bis 100 µm)."
        },
        {
          "id": "RAD-SK03",
          "markdown": "![Kurzwelliges Sonnenlicht und langwellige Abstrahlung](03_radiation/abbildungen/skizze_kurz_langwellig.svg)",
          "imageMinWidth": 264
        },
        {
          "id": "RAD-H13",
          "markdown": "Nach Kirchhoff gilt $\\alpha = \\varepsilon$ für jede Wellenlänge einzeln. Bei einem Körper kann $\\alpha$ für das Sonnenlicht deshalb anders sein als $\\varepsilon$ im Infraroten. Streng genommen ist er dann kein grauer Strahler. Du rechnest ihn aber in jedem der beiden Bereiche wie einen grauen Strahler: im Sonnenlicht mit $\\alpha$, im Infraroten mit $\\varepsilon$. Dieses $\\varepsilon$ gilt für die eigene Abstrahlung und, nach Kirchhoff, auch für die Strahlung, die der Körper vom Himmel absorbiert.\n\n- **Glas** auf Solarpanels lässt etwa 90 % des Sonnenlichts durch, strahlt im Infraroten aber mit $\\varepsilon$ = 0,95 ab. Absorbiert das Panel hinter dem Glas dieses Licht ganz, steht in seiner Bilanz $\\tau \\cdot G$ statt $\\alpha \\cdot G$.\n- **Weiße Farbe** absorbiert nur 12 bis 26 % des Sonnenlichts, hat aber einen Emissionsgrad von etwa 0,9.\n- **Selektive Schichten** auf Absorbern von Solarkollektoren machen es umgekehrt: Sie absorbieren viel Sonnenlicht und strahlen wenig ab."
        }
      ]
    },
    {
      "id": "problem",
      "title": "Physikalisches Problem",
      "blocks": [
        {
          "id": "RAD-H15",
          "markdown": "Gesucht ist die **Temperatur der Oberfläche** $T_\\mathrm{O}$ eines Solarpanels im stationären Zustand. Das Panel gibt dann so viel Wärme ab, wie es aufnimmt. Du legst dafür $G$, $\\alpha$, $\\varepsilon$ und die Temperaturen fest, bei „Strahlung und Konvektion“ auch $\\alpha_\\mathrm{Luft}$."
        },
        {
          "id": "RAD-H16",
          "markdown": "| Simulation | Wärme kommt von | Wärme geht an | Gesucht |\n|---|---|---|---|\n| **Nur Strahlung** | der Sonne ($\\alpha \\cdot G$) | den Himmel, durch Strahlung | $T_\\mathrm{O}$ |\n| **Strahlung und Konvektion** | der Sonne ($\\alpha \\cdot G$); sind Luft oder Himmel wärmer als das Panel, auch von ihnen | den Himmel, durch Strahlung, und die Luft, durch Konvektion | $T_\\mathrm{O}$ |"
        },
        {
          "id": "RAD-H17",
          "markdown": "### Annahmen der Simulationen\n\n- **Stationär:** Die betrachteten Größen ändern sich nicht mit der Zeit.\n- **Je Quadratmeter:** Gerechnet wird mit Wärmestromdichten in $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$.\n- **Panel überall gleich warm:** Wärmeleitung im Panel und die Rückseite werden nicht betrachtet; elektrische Leistung wird nicht abgezogen.\n- **Keine Glasabdeckung:** Das Sonnenlicht trifft direkt auf die Oberfläche.\n- **Zwei Strahlungswerte:** $\\alpha$ gilt für das Sonnenlicht, $\\varepsilon$ für die eigene Abstrahlung und die Strahlung vom Himmel; beide hängen nicht von der Temperatur ab.\n- **Himmel:** Er wirkt wie eine große Umgebung mit der Himmelstemperatur $T_\\mathrm{Himmel}$. Das Panel sieht nur den Himmel. $T_\\mathrm{Himmel}$ und $T_\\mathrm{Luft}$ stellst du unabhängig ein; bei klarem Himmel liegt $T_\\mathrm{Himmel}$ etwa 10 bis 30 K unter $T_\\mathrm{Luft}$, bei bedecktem Himmel nur wenige Kelvin.\n- **Luft (nur „Strahlung und Konvektion“):** Sie ist überall gleich warm; $\\alpha_\\mathrm{Luft}$ ist vorgegeben und überall gleich.",
          "reiter": "annahmen"
        },
        {
          "id": "RAD-SK01",
          "markdown": "![Panel in der Sonne, Abgabe nur durch Strahlung](03_radiation/abbildungen/skizze_nur_strahlung.svg)",
          "imageMinWidth": 320,
          "models": [
            "radiation_only"
          ]
        },
        {
          "id": "RAD-SK02",
          "markdown": "![Panel in der Sonne an strömender Luft](03_radiation/abbildungen/skizze_strahlung_konvektion.svg)",
          "imageMinWidth": 320,
          "models": [
            "radiation_convection"
          ]
        }
      ]
    },
    {
      "id": "copilot",
      "title": "Was die Simulationen machen",
      "blocks": [
        {
          "id": "RAD-H18",
          "markdown": "| Simulation | So wird gerechnet | Das kannst du verändern | Das siehst du |\n|---|---|---|---|\n| **Nur Strahlung** | Energiebilanz nach $T_\\mathrm{O}$ aufgelöst (analytische Lösung) | $G$, $\\alpha$, $\\varepsilon$, $T_\\mathrm{Luft}$, $T_\\mathrm{Himmel}$ | Kurve „Zufuhr minus Abgabe“ über $T_\\mathrm{O}$, Gleichgewicht als senkrechte Linie, Rechenwerte, Skizze |\n| **Strahlung und Konvektion** | Energiebilanz numerisch gelöst (Bisektionsverfahren) | $G$, $\\alpha$, $\\varepsilon$, $\\alpha_\\mathrm{Luft}$, $T_\\mathrm{Luft}$, $T_\\mathrm{Himmel}$ | Kurve „Zufuhr minus Abgabe“ über $T_\\mathrm{O}$, Gleichgewicht als Punkt, Rechenwerte, Skizze |"
        }
      ]
    },
    {
      "id": "ergebnisse",
      "title": "So liest du die Ergebnisse",
      "blocks": [
        {
          "id": "RAD-H19",
          "markdown": "- **Die Kurve** zeigt für jede angenommene Oberflächentemperatur $T_\\mathrm{O}$, wie viel mehr Wärme das Panel aufnimmt, als es abgibt: $\\Delta\\dot q = \\dot q_\\mathrm{zu} - \\dot q_\\mathrm{ab}$.\n- **Das Gleichgewicht** liegt dort, wo die Kurve die Nulllinie ($\\Delta\\dot q$ = 0) schneidet. Diese Temperatur stellt sich im stationären Zustand ein. Links davon ist $\\Delta\\dot q$ positiv: Das Panel wird wärmer. Rechts davon ist $\\Delta\\dot q$ negativ: Es wird kühler.\n- **Vorzeichen:** Im Diagramm zählt die Aufnahme positiv, beim Nettowärmestrom die Abgabe.\n- **Vorher:** Die gestrichelte Kurve zeigt den vorigen Lauf, nach „Ausgangslage einstellen“ immer die Ausgangslage. Sie erscheint nur, wenn ihr Gleichgewicht im Diagramm liegt."
        },
        {
          "id": "RAD-H20",
          "markdown": "- **Ablesen:** Im Feld „Rechenwerte“ steht die Temperatur in K und °C, darunter die Bilanz: was das Panel von der Sonne absorbiert und was es netto durch Strahlung und durch Konvektion abgibt oder aufnimmt.\n- **Kelvin und Grad Celsius:** Das Diagramm zeigt $T_\\mathrm{O}$ in K, Regler und Skizze zeigen Temperaturen in °C. Es gilt: $T$ in K = $T$ in °C + 273,15."
        }
      ]
    },
    {
      "id": "kernaussagen",
      "title": "Kernaussagen",
      "blocks": [
        {
          "id": "RAD-H22",
          "markdown": "1. **Wärmestrahlung braucht keinen materiellen Träger.** Trifft sie auf einen Körper, wird sie absorbiert, reflektiert oder durchgelassen: $\\alpha + \\rho + \\tau = 1$.\n2. **Was ein Körper abstrahlt, hängt nur von ihm selbst ab.** Ein schwarzer Strahler gibt $\\dot q_\\mathrm{s} = \\sigma \\cdot T^4$ ab (Stefan-Boltzmann-Gesetz), ein grauer Strahler $\\dot q = \\varepsilon \\cdot \\sigma \\cdot T^4$ (Kirchhoff'sches Gesetz für graue Strahler). $T$ steht immer in Kelvin. Für graue Strahler gilt $\\alpha = \\varepsilon$. Gilt $\\alpha$ für kurzwelliges Sonnenlicht und $\\varepsilon$ für die langwellige Abstrahlung, dürfen beide verschieden sein.\n3. **Was er netto abgibt, hängt auch von der Umgebung ab.** Es zählt abgestrahlt minus absorbiert, in einer großen Umgebung mit $T_\\mathrm{U}$: $\\dot Q_\\mathrm{Netto} = \\varepsilon \\cdot \\sigma \\cdot A \\cdot (T^4 - T_\\mathrm{U}^4)$. Unter klarem Himmel kann eine Oberfläche nachts kälter werden als die Luft.\n4. **Im stationären Zustand gibt eine Oberfläche so viel Wärme ab, wie sie aufnimmt.** Für ein Panel in der Sonne gilt $\\alpha \\cdot G = \\dot q_\\mathrm{Str} + \\dot q_\\mathrm{konv}$. Mehr Sonne, ein größeres $\\alpha$ und ein wärmerer Himmel machen es wärmer, ein größeres $\\varepsilon$ macht es kühler. Die Strahlung darfst du nur weglassen, wenn $\\dot q_\\mathrm{Str}$ viel kleiner ist als $\\dot q_\\mathrm{konv}$."
        }
      ]
    }
  ]
};
