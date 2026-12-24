window.WUE_TOPIC_DATA ||= {};
window.WUE_TOPIC_DATA["T03"] = {
  "lesson": {
    "id": "T03",
    "chapter": "03_radiation",
    "track": "core",
    "title": "Strahlung",
    "shortTitle": "Strahlung",
    "number": 3,
    "markdown": "Stell dir ein Solarpanel auf einem Hausdach vor, an einem klaren Sommertag. Die Luft ist 25 °C warm, das Panel wird deutlich wärmer. Seine Energie kommt von der Sonne, als **Wärmestrahlung**: Elektromagnetische Wellen transportieren sie, ganz ohne materiellen Träger. Auch das sichtbare Licht gehört dazu.\nJeder Körper sendet Wärmestrahlung aus, auch das Panel selbst und der Himmel über ihm. Je wärmer das Panel wird, desto mehr strahlt es ab. Seine Temperatur stellt sich so ein, dass es genau so viel Wärme abgibt, wie es aufnimmt.\n\nDrei Begriffe brauchst du immer wieder:\n\n- **Absorptionsgrad** $\\alpha$: der Anteil der auftreffenden Strahlung, den ein Körper absorbiert, also aufnimmt.\n- **Emissionsgrad** $\\varepsilon$ (auch Emissionsverhältnis): wie viel ein Körper abstrahlt, verglichen mit dem größtmöglichen Wert bei seiner Temperatur.\n- **Bestrahlungsstärke** $G$: die Leistung der Sonnenstrahlung, die je Quadratmeter auf eine Fläche trifft, an klaren Tagen bis etwa 1000 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$.\n\nDer Wärmeübergangskoeffizient, in Thema 2 $\\alpha$, heißt hier $\\alpha_\\mathrm{Luft}$.\n\nIm Reiter „Simulationen“ berechnest du, wie warm das Panel wird, ohne und mit **Konvektion**."
  },
  "simulations": [
    {
      "model": "radiation_only",
      "name": "Solarpanel: nur Strahlung",
      "shortName": "Nur Strahlung",
      "original": "Radiation.txt",
      "subtitle": "Panel in der Sonne, Abgabe nur durch Strahlung",
      "source": "Beleg im Projekt",
      "python": "03_radiation/radiation_only.py",
      "notebook": "03_radiation/radiation_only.ipynb",
      "readingHint": "Über der Nulllinie nimmt das Panel mehr Wärme auf, als es abgibt, darunter weniger; die senkrechte Linie zeigt das Gleichgewicht.",
      "intro": "Ein Solarpanel absorbiert von der Sonnenstrahlung je Quadratmeter $\\alpha \\cdot G$. Das Panel gibt Wärme nur durch Strahlung an den Himmel ab, netto $\\varepsilon \\cdot \\sigma \\cdot (T_\\mathrm{O}^4 - T_\\mathrm{Himmel}^4)$. Die Simulation sucht die Oberflächentemperatur $T_\\mathrm{O}$, bei der beides gleich groß ist:\n\n$$\\alpha \\cdot G = \\varepsilon \\cdot \\sigma \\cdot (T_\\mathrm{O}^4 - T_\\mathrm{Himmel}^4)$$\n\nDu siehst die Kurve $\\Delta\\dot q = \\dot q_\\mathrm{zu} - \\dot q_\\mathrm{ab}$ über $T_\\mathrm{O}$ für deine Einstellung. Wo sie die Nulllinie schneidet, liegt das Gleichgewicht; die Simulation markiert es mit einer senkrechten Linie. Die Temperatur und die Wärmestromdichten stehen im Feld „Rechenwerte“. Die Skizze unter „Physikalisches Problem“ zeigt Sonne, Panel und Himmel mit deinen Werten.",
      "parameters": "| Regler | Bedeutung | Bereich | Standard |\n|---|---|---|---|\n| $G$ | Bestrahlungsstärke der Sonne auf dem Panel | 0 bis 1200 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ | 800 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ |\n| $\\alpha$ | Absorptionsgrad für das Sonnenlicht | 0,05 bis 0,98 | 0,90 |\n| $\\varepsilon$ | Emissionsgrad für die langwellige Strahlung | 0,05 bis 0,98 | 0,85 |\n| $T_\\mathrm{Luft}$ | Lufttemperatur | −10 bis 50 °C | 25 °C |\n| $T_\\mathrm{Himmel}$ | Himmelstemperatur | −30 bis 35 °C | 10 °C |\n\n- **Achsen:** Die Simulation wählt die Achsen in festen Stufen so, dass das Gleichgewicht und die Kurve um das Gleichgewicht immer zu sehen sind.",
      "units": "| Zeichen | Größe | Einheit | Name im Code |\n|---|---|---|---|\n| $G$ | Bestrahlungsstärke | $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ | `G` |\n| $\\alpha$ | Absorptionsgrad (Sonnenlicht) | ohne Einheit | `alpha` |\n| $\\varepsilon$ | Emissionsgrad (langwellige Strahlung) | ohne Einheit | `eps`, `epsilon` |\n| $\\sigma$ | Stefan-Boltzmann-Konstante | $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}^4}$ | `sigma` |\n| $T_\\mathrm{O}$ | Temperatur der Oberfläche | K (Diagramm), °C (Skizze) | `Ts`, `Teq`, `Ts_K` |\n| $T_\\mathrm{Himmel}$ | Himmelstemperatur | °C, in der Rechnung K | `Tsky_C`, `Tsky` |\n| $T_\\mathrm{Luft}$ | Lufttemperatur | °C | `Tair_C` |\n| $\\Delta\\dot q$ | aufgenommene minus abgegebene Wärmestromdichte | $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ | `qnet` |",
      "mathParts": [
        {
          "id": "RAD-M01",
          "markdown": "### Energiebilanz und Lösung\n\nIm stationären Zustand nimmt das Panel je Quadratmeter so viel auf, wie es abgibt. Aufgenommen wird der absorbierte Teil der Sonnenstrahlung, abgegeben wird netto die Strahlung an den Himmel (Lerntext, Grundlagen):\n\n$$\\alpha \\cdot G = \\varepsilon \\cdot \\sigma \\cdot (T_\\mathrm{O}^4 - T_\\mathrm{Himmel}^4)$$\n\nDie Gleichung enthält nur $T_\\mathrm{O}^4$, deshalb lässt sie sich direkt nach $T_\\mathrm{O}$ auflösen. Durch $\\varepsilon \\cdot \\sigma$ teilen:\n\n$$\\frac{\\alpha \\cdot G}{\\varepsilon \\cdot \\sigma} = T_\\mathrm{O}^4 - T_\\mathrm{Himmel}^4$$\n\n$T_\\mathrm{Himmel}^4$ auf die andere Seite bringen:\n\n$$T_\\mathrm{O}^4 = T_\\mathrm{Himmel}^4 + \\frac{\\alpha \\cdot G}{\\varepsilon \\cdot \\sigma}$$\n\nDie vierte Wurzel ziehen:\n\n$$T_\\mathrm{O} = \\left(T_\\mathrm{Himmel}^4 + \\frac{\\alpha \\cdot G}{\\varepsilon \\cdot \\sigma}\\right)^{1/4}$$\n\nSo rechnet der Code die Gleichgewichtstemperatur (`Teq`). Ohne Sonne ($G$ = 0) ist $T_\\mathrm{O} = T_\\mathrm{Himmel}$: Das Panel kühlt durch Strahlung bis auf die Himmelstemperatur ab."
        },
        {
          "id": "RAD-M02",
          "markdown": "### Probe mit den Standardwerten\n\nMit $T_\\mathrm{Himmel}$ = 10 °C = 283,15 K, $\\alpha \\cdot G = 0{,}90 \\cdot 800\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2} = 720\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2}$, $\\varepsilon$ = 0,85 und $\\sigma = 5{,}6705 \\cdot 10^{-8}\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}^4}$:\n\n$$T_\\mathrm{Himmel}^4 = 6{,}428 \\cdot 10^{9}\\ \\mathrm{K}^4$$\n\n$$\\frac{\\alpha \\cdot G}{\\varepsilon \\cdot \\sigma} = \\frac{720\\ \\mathrm{W}/\\mathrm{m}^2}{0{,}85 \\cdot \\sigma}$$\n\n$$\\frac{\\alpha \\cdot G}{\\varepsilon \\cdot \\sigma} = 14{,}938 \\cdot 10^{9}\\ \\mathrm{K}^4$$\n\n$$T_\\mathrm{O} = (21{,}366 \\cdot 10^{9}\\ \\mathrm{K}^4)^{1/4}$$\n\nDas sind 382,32 K = 109,17 °C, wie im Feld „Rechenwerte“."
        },
        {
          "id": "RAD-M03",
          "markdown": "### Was der Code sonst tut\n\n- **Kurve:** Der Code rechnet $\\Delta\\dot q$ für 400 Werte von $T_\\mathrm{O}$ und zeichnet sie. Die Kurve fällt immer: Je wärmer das Panel, desto mehr strahlt es ab.\n- **Stefan-Boltzmann-Konstante:** Der Code rechnet mit $\\sigma = 5{,}670374419 \\cdot 10^{-8}\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}^4}$, die Vorlesung nennt $5{,}6705 \\cdot 10^{-8}\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}^4}$. Das ändert die Gleichgewichtstemperatur um 0,0015 K."
        }
      ],
      "math": "### Energiebilanz und Lösung\n\nIm stationären Zustand nimmt das Panel je Quadratmeter so viel auf, wie es abgibt. Aufgenommen wird der absorbierte Teil der Sonnenstrahlung, abgegeben wird netto die Strahlung an den Himmel (Lerntext, Grundlagen):\n\n$$\\alpha \\cdot G = \\varepsilon \\cdot \\sigma \\cdot (T_\\mathrm{O}^4 - T_\\mathrm{Himmel}^4)$$\n\nDie Gleichung enthält nur $T_\\mathrm{O}^4$, deshalb lässt sie sich direkt nach $T_\\mathrm{O}$ auflösen. Durch $\\varepsilon \\cdot \\sigma$ teilen:\n\n$$\\frac{\\alpha \\cdot G}{\\varepsilon \\cdot \\sigma} = T_\\mathrm{O}^4 - T_\\mathrm{Himmel}^4$$\n\n$T_\\mathrm{Himmel}^4$ auf die andere Seite bringen:\n\n$$T_\\mathrm{O}^4 = T_\\mathrm{Himmel}^4 + \\frac{\\alpha \\cdot G}{\\varepsilon \\cdot \\sigma}$$\n\nDie vierte Wurzel ziehen:\n\n$$T_\\mathrm{O} = \\left(T_\\mathrm{Himmel}^4 + \\frac{\\alpha \\cdot G}{\\varepsilon \\cdot \\sigma}\\right)^{1/4}$$\n\nSo rechnet der Code die Gleichgewichtstemperatur (`Teq`). Ohne Sonne ($G$ = 0) ist $T_\\mathrm{O} = T_\\mathrm{Himmel}$: Das Panel kühlt durch Strahlung bis auf die Himmelstemperatur ab.\n\n### Probe mit den Standardwerten\n\nMit $T_\\mathrm{Himmel}$ = 10 °C = 283,15 K, $\\alpha \\cdot G = 0{,}90 \\cdot 800\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2} = 720\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2}$, $\\varepsilon$ = 0,85 und $\\sigma = 5{,}6705 \\cdot 10^{-8}\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}^4}$:\n\n$$T_\\mathrm{Himmel}^4 = 6{,}428 \\cdot 10^{9}\\ \\mathrm{K}^4$$\n\n$$\\frac{\\alpha \\cdot G}{\\varepsilon \\cdot \\sigma} = \\frac{720\\ \\mathrm{W}/\\mathrm{m}^2}{0{,}85 \\cdot \\sigma}$$\n\n$$\\frac{\\alpha \\cdot G}{\\varepsilon \\cdot \\sigma} = 14{,}938 \\cdot 10^{9}\\ \\mathrm{K}^4$$\n\n$$T_\\mathrm{O} = (21{,}366 \\cdot 10^{9}\\ \\mathrm{K}^4)^{1/4}$$\n\nDas sind 382,32 K = 109,17 °C, wie im Feld „Rechenwerte“.\n\n### Was der Code sonst tut\n\n- **Kurve:** Der Code rechnet $\\Delta\\dot q$ für 400 Werte von $T_\\mathrm{O}$ und zeichnet sie. Die Kurve fällt immer: Je wärmer das Panel, desto mehr strahlt es ab.\n- **Stefan-Boltzmann-Konstante:** Der Code rechnet mit $\\sigma = 5{,}670374419 \\cdot 10^{-8}\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}^4}$, die Vorlesung nennt $5{,}6705 \\cdot 10^{-8}\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}^4}$. Das ändert die Gleichgewichtstemperatur um 0,0015 K.",
      "experiments": [
        {
          "id": "RAD-EX01",
          "markdown": "### Versuch 1 · Heißer Tag\n\n**Stell dir vor:** An einem heißen Tag ist die Luft 50 °C warm statt 25 °C. Sonne und Himmel bleiben gleich.\n\n- **Simulation:** Nur Strahlung\n- **Ausgangslage:** Standardwerte (Knopf „Ausgangslage einstellen“)\n- **Das änderst du:** $T_\\mathrm{Luft}$: 25 → 50 °C\n- **Was vermutest du?** Wie ändert sich die Temperatur des Panels?",
          "aufloesung": "| | Ausgangslage | Geändert |\n|---|---|---|\n| $T_\\mathrm{Luft}$ in °C | 25 | 50 |\n| $T_\\mathrm{O}$ in °C | 109,17 | 109,17 |\n\n- **Ergebnis:** Die Temperatur bleibt gleich; die neue Kurve liegt genau auf der vorigen.\n- **Warum?** In der Simulation „Nur Strahlung“ tauscht das Panel Wärme nur durch Strahlung mit Sonne und Himmel aus. Die Lufttemperatur kommt in der Bilanz nicht vor. Mit Konvektion ist das anders: In „Strahlung und Konvektion“ steigt $T_\\mathrm{O}$ bei 50 °C Luft von 56,0 auf 72,7 °C, also um 17 K statt 25 K, weil das wärmere Panel auch mehr an den Himmel abstrahlt.\n- **Häufiger Denkfehler:** „Ein Körper in der Sonne wird so warm wie die Luft.“ Ohne Konvektion zählt nur die Strahlung, und das Panel wird hier über 100 °C warm.",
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
            "frage": "Wie ändert sich die Temperatur des Panels?",
            "optionen": [
              "Sie steigt um 25 K, weil die Luft 25 K wärmer ist.",
              "Sie steigt nur etwas, weil die warme Luft das Panel weniger kühlt.",
              "Sie bleibt gleich, weil hier nur Strahlung Wärme überträgt."
            ],
            "richtig": 2
          }
        },
        {
          "id": "RAD-EX02",
          "markdown": "### Versuch 2 · Weniger Abstrahlung\n\n**Stell dir vor:** Das Panel bekommt eine Beschichtung, die im Infraroten schlechter abstrahlt; alle anderen Werte bleiben gleich.\n\n- **Simulation:** Nur Strahlung\n- **Ausgangslage:** Standardwerte (Knopf „Ausgangslage einstellen“)\n- **Das änderst du:** $\\varepsilon$: 0,85 → 0,60\n- **Was vermutest du?** Wird das Panel wärmer oder kühler?",
          "aufloesung": "| | Ausgangslage | Geändert |\n|---|---|---|\n| $\\varepsilon$ | 0,85 | 0,60 |\n| $T_\\mathrm{O}$ in °C | 109,17 | 134,41 |\n\n- **Ergebnis:** Das Panel wird 25 K wärmer. Die Kurve fällt flacher und schneidet die Nulllinie weiter rechts.\n- **Warum?** Mit kleinerem $\\varepsilon$ strahlt es bei gleicher Temperatur weniger ab. Es wird so lange wärmer, bis es netto wieder die absorbierten 720 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ abstrahlt.\n- **Häufiger Denkfehler:** „Nach Kirchhoff absorbiert es dann auch weniger Sonnenlicht.“ $\\alpha$ gilt für das kurzwellige Sonnenlicht, $\\varepsilon$ für die langwellige Strahlung; beide dürfen hier verschieden sein (Lerntext, Vertiefung).",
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
            "frage": "Wird das Panel wärmer oder kühler?",
            "optionen": [
              "Wärmer, weil es bei gleicher Temperatur weniger Wärme abstrahlt.",
              "Kühler, weil nach Kirchhoff ein schlechter Strahler auch ein schlechter Absorber ist.",
              "Gleich warm, weil sich an der Sonnenstrahlung nichts ändert."
            ],
            "richtig": 0
          }
        },
        {
          "id": "RAD-EX03",
          "markdown": "### Versuch 3 · Heller Anstrich\n\n**Stell dir vor:** Statt des dunklen Panels liegt eine hell gestrichene Platte in der Sonne. Sie absorbiert nur ein Drittel so viel Sonnenlicht und strahlt genauso gut ab.\n\n- **Simulation:** Nur Strahlung\n- **Ausgangslage:** Standardwerte (Knopf „Ausgangslage einstellen“)\n- **Das änderst du:** $\\alpha$: 0,90 → 0,30\n- **Was vermutest du?** Wie stark ändert sich die Temperatur?",
          "aufloesung": "| | Ausgangslage | Geändert |\n|---|---|---|\n| $\\alpha$ | 0,90 | 0,30 |\n| $\\alpha \\cdot G$ in $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ | 720 | 240 |\n| $T_\\mathrm{O}$ in °C | 109,17 | 53,66 |\n\n- **Ergebnis:** Die Platte wird 55,5 K kühler, bleibt aber über 50 °C.\n- **Warum?** Auf ein Drittel sinkt nicht die Temperatur, sondern $T_\\mathrm{O}^4 - T_\\mathrm{Himmel}^4$, also die netto abgestrahlte Wärme. Wegen der vierten Potenz und der Strahlung vom Himmel sinkt $T_\\mathrm{O}$ viel weniger: von 382 auf 327 K, also um knapp 15 %. Dasselbe bewirkt ein Drittel der Bestrahlungsstärke: Es zählt nur das Produkt $\\alpha \\cdot G$.\n- **Häufiger Denkfehler:** „Ein Drittel der Wärme heißt ein Drittel der Temperatur.“ Temperaturen in °C lassen sich nicht so teilen; die Strahlungsgesetze rechnen mit $T^4$ in Kelvin.",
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
            "frage": "Wie stark ändert sich die Temperatur?",
            "optionen": [
              "Sie sinkt auf ein Drittel in °C, also auf etwa 36 °C, weil die Platte nur ein Drittel absorbiert.",
              "Sie sinkt deutlich, aber nicht auf ein Drittel, weil die Abstrahlung mit $T^4$ wächst.",
              "Sie ändert sich kaum, weil die Platte genauso gut abstrahlt wie vorher."
            ],
            "richtig": 1
          }
        }
      ]
    },
    {
      "model": "radiation_convection",
      "name": "Solarpanel: Strahlung und Konvektion",
      "shortName": "Strahlung und Konvektion",
      "original": "Radiation + Convection.txt",
      "subtitle": "Panel in der Sonne an der Luft",
      "source": "Beleg im Projekt",
      "python": "03_radiation/radiation_convection.py",
      "notebook": "03_radiation/radiation_convection.ipynb",
      "readingHint": "Über der Nulllinie nimmt das Panel mehr Wärme auf, als es abgibt, darunter weniger; der Punkt auf der Nulllinie ist das Gleichgewicht.",
      "intro": "Ein Solarpanel absorbiert von der Sonnenstrahlung je Quadratmeter $\\alpha \\cdot G$. Das Panel gibt Wärme auf zwei Wegen ab: durch Strahlung an den Himmel und durch konvektiven Wärmeübergang an die Luft, die am Panel entlangströmt. Die Simulation sucht die Oberflächentemperatur $T_\\mathrm{O}$, bei der Aufnahme und Abgabe gleich groß sind:\n\n$$\\alpha \\cdot G = \\dot q_\\mathrm{Str} + \\dot q_\\mathrm{konv}$$\n\n$$\\dot q_\\mathrm{Str} = \\varepsilon \\cdot \\sigma \\cdot (T_\\mathrm{O}^4 - T_\\mathrm{Himmel}^4)$$\n\n$$\\dot q_\\mathrm{konv} = \\alpha_\\mathrm{Luft} \\cdot (T_\\mathrm{O} - T_\\mathrm{Luft})$$\n\nDen Wärmeübergangskoeffizienten $\\alpha_\\mathrm{Luft}$ gibst du vor; die Strömung selbst wird nicht berechnet.\n\nDu siehst die Kurve $\\Delta\\dot q = \\dot q_\\mathrm{zu} - \\dot q_\\mathrm{ab}$ über $T_\\mathrm{O}$ für deine Einstellung. Wo sie die Nulllinie schneidet, liegt das Gleichgewicht; die Simulation markiert es als Punkt. Die Temperatur und die Wärmestromdichten stehen im Feld „Rechenwerte“. Die Skizze unter „Physikalisches Problem“ zeigt Sonne, Panel, Luft und Himmel mit deinen Werten. Je größer die Wärmestromdichte ist, desto länger sind die Pfeile für Strahlung und Konvektion.",
      "parameters": "| Regler | Bedeutung | Bereich | Standard |\n|---|---|---|---|\n| $G$ | Bestrahlungsstärke der Sonne auf dem Panel | 0 bis 1200 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ | 800 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ |\n| $\\alpha$ | Absorptionsgrad für das Sonnenlicht | 0,05 bis 0,98 | 0,90 |\n| $\\varepsilon$ | Emissionsgrad für die langwellige Strahlung | 0,05 bis 0,98 | 0,85 |\n| $\\alpha_\\mathrm{Luft}$ | Wärmeübergangskoeffizient zur Luft | 1 bis 80 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ | 15 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ |\n| $T_\\mathrm{Luft}$ | Lufttemperatur | −10 bis 50 °C | 25 °C |\n| $T_\\mathrm{Himmel}$ | Himmelstemperatur | −30 bis 35 °C | 10 °C |\n\n- **Achsen:** Die Simulation wählt die Achsen in festen Stufen so, dass das Gleichgewicht und die Kurve um das Gleichgewicht immer zu sehen sind.\n- **Bereich von $\\alpha_\\mathrm{Luft}$:** 1 bis 80 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ reicht von freier Konvektion bei Windstille bis zu erzwungener Konvektion bei Sturm. Der Standardwert 15 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ entspricht leichtem Wind.",
      "units": "| Zeichen | Größe | Einheit | Name im Code |\n|---|---|---|---|\n| $G$ | Bestrahlungsstärke | $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ | `G` |\n| $\\alpha$ | Absorptionsgrad (Sonnenlicht) | ohne Einheit | `alpha` |\n| $\\varepsilon$ | Emissionsgrad (langwellige Strahlung) | ohne Einheit | `eps`, `epsilon` |\n| $\\alpha_\\mathrm{Luft}$ | Wärmeübergangskoeffizient | $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ | `h` |\n| $\\sigma$ | Stefan-Boltzmann-Konstante | $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}^4}$ | `sigma` |\n| $T_\\mathrm{O}$ | Temperatur der Oberfläche | K (Diagramm), °C (Skizze) | `Ts`, `Ts_eq`, `Ts_K` |\n| $T_\\mathrm{Luft}$ | Lufttemperatur | °C, in der Rechnung K | `Tair_C`, `Tair` |\n| $T_\\mathrm{Himmel}$ | Himmelstemperatur | °C, in der Rechnung K | `Tsky_C`, `Tsky` |\n| $\\Delta\\dot q$ | aufgenommene minus abgegebene Wärmestromdichte | $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ | `q_net`, `f` |",
      "mathParts": [
        {
          "id": "RAD-M04",
          "markdown": "### Energiebilanz\n\nIm stationären Zustand gibt das Panel je Quadratmeter so viel ab, wie es aufnimmt (Lerntext, Grundlagen):\n\n$$\\alpha \\cdot G = \\dot q_\\mathrm{Str} + \\dot q_\\mathrm{konv}$$\n\nAnders als bei „Nur Strahlung“ kommt $T_\\mathrm{O}$ hier zweimal vor: in $\\dot q_\\mathrm{Str}$ in der vierten Potenz, in $\\dot q_\\mathrm{konv}$ linear. Eine solche Gleichung lässt sich nicht einfach nach $T_\\mathrm{O}$ auflösen. Der Code sucht die Lösung deshalb numerisch. Er schreibt die Bilanz als Funktion\n\n$$f(T_\\mathrm{O}) = \\alpha \\cdot G - \\dot q_\\mathrm{Str} - \\dot q_\\mathrm{konv}$$\n\nund sucht ihre Nullstelle. $f$ ist genau die Kurve $\\Delta\\dot q$ im Diagramm."
        },
        {
          "id": "RAD-M05",
          "markdown": "### Bisektionsverfahren\n\nDas Bisektionsverfahren halbiert ein Intervall, in dem die Nullstelle liegt, immer wieder, bis es sehr klein ist:\n\n1. **Startintervall:** von $T_\\mathrm{Luft} - 80\\ \\mathrm{K}$ (mindestens 150 K) bis 650 K. An der unteren Grenze ist $f$ positiv, an der oberen meist negativ; dazwischen liegt dann eine Nullstelle. Ohne Vorzeichenwechsel nimmt der Code 1200 K als obere Grenze.\n2. **Halbieren:** Der Code berechnet $f$ in der Mitte des Intervalls und behält die Hälfte, an deren Enden $f$ verschiedene Vorzeichen hat.\n3. **Ende:** Nach 90 Halbierungen nimmt er die Mitte des letzten Intervalls als $T_\\mathrm{O}$. Genauer kann der Rechner die Zahl nicht darstellen.\n\nWeil $f$ mit wachsendem $T_\\mathrm{O}$ immer fällt, gibt es genau eine Nullstelle."
        },
        {
          "id": "RAD-M06",
          "markdown": "### Probe mit den Standardwerten\n\nDie Simulation findet $T_\\mathrm{O}$ = 329,11 K = 55,96 °C. Eingesetzt in die Bilanz, mit $T_\\mathrm{Luft}$ = 298,15 K und $T_\\mathrm{Himmel}$ = 283,15 K:\n\n$$\\dot q_\\mathrm{konv} = 15\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2 \\cdot \\mathrm{K}} \\cdot 30{,}96\\ \\mathrm{K}$$\n\n$$\\dot q_\\mathrm{konv} = 464{,}4\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2}$$\n\nFür die Strahlung nimmst du jede Temperatur einzeln hoch vier: $T_\\mathrm{O}^4 - T_\\mathrm{Himmel}^4$ = $5{,}304 \\cdot 10^{9}\\ \\mathrm{K}^4$.\n\n$$\\dot q_\\mathrm{Str} = 0{,}85 \\cdot \\sigma \\cdot 5{,}304 \\cdot 10^{9}\\ \\mathrm{K}^4$$\n\n$$\\dot q_\\mathrm{Str} = 255{,}6\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2}$$\n\n$$\\dot q_\\mathrm{konv} + \\dot q_\\mathrm{Str} = 720{,}0\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2}$$\n\nDie Bilanz geht auf, wie im Feld „Rechenwerte“. Von den 720 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ gibt das Panel 36 % durch Strahlung ab und 64 % durch Konvektion."
        }
      ],
      "math": "### Energiebilanz\n\nIm stationären Zustand gibt das Panel je Quadratmeter so viel ab, wie es aufnimmt (Lerntext, Grundlagen):\n\n$$\\alpha \\cdot G = \\dot q_\\mathrm{Str} + \\dot q_\\mathrm{konv}$$\n\nAnders als bei „Nur Strahlung“ kommt $T_\\mathrm{O}$ hier zweimal vor: in $\\dot q_\\mathrm{Str}$ in der vierten Potenz, in $\\dot q_\\mathrm{konv}$ linear. Eine solche Gleichung lässt sich nicht einfach nach $T_\\mathrm{O}$ auflösen. Der Code sucht die Lösung deshalb numerisch. Er schreibt die Bilanz als Funktion\n\n$$f(T_\\mathrm{O}) = \\alpha \\cdot G - \\dot q_\\mathrm{Str} - \\dot q_\\mathrm{konv}$$\n\nund sucht ihre Nullstelle. $f$ ist genau die Kurve $\\Delta\\dot q$ im Diagramm.\n\n### Bisektionsverfahren\n\nDas Bisektionsverfahren halbiert ein Intervall, in dem die Nullstelle liegt, immer wieder, bis es sehr klein ist:\n\n1. **Startintervall:** von $T_\\mathrm{Luft} - 80\\ \\mathrm{K}$ (mindestens 150 K) bis 650 K. An der unteren Grenze ist $f$ positiv, an der oberen meist negativ; dazwischen liegt dann eine Nullstelle. Ohne Vorzeichenwechsel nimmt der Code 1200 K als obere Grenze.\n2. **Halbieren:** Der Code berechnet $f$ in der Mitte des Intervalls und behält die Hälfte, an deren Enden $f$ verschiedene Vorzeichen hat.\n3. **Ende:** Nach 90 Halbierungen nimmt er die Mitte des letzten Intervalls als $T_\\mathrm{O}$. Genauer kann der Rechner die Zahl nicht darstellen.\n\nWeil $f$ mit wachsendem $T_\\mathrm{O}$ immer fällt, gibt es genau eine Nullstelle.\n\n### Probe mit den Standardwerten\n\nDie Simulation findet $T_\\mathrm{O}$ = 329,11 K = 55,96 °C. Eingesetzt in die Bilanz, mit $T_\\mathrm{Luft}$ = 298,15 K und $T_\\mathrm{Himmel}$ = 283,15 K:\n\n$$\\dot q_\\mathrm{konv} = 15\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2 \\cdot \\mathrm{K}} \\cdot 30{,}96\\ \\mathrm{K}$$\n\n$$\\dot q_\\mathrm{konv} = 464{,}4\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2}$$\n\nFür die Strahlung nimmst du jede Temperatur einzeln hoch vier: $T_\\mathrm{O}^4 - T_\\mathrm{Himmel}^4$ = $5{,}304 \\cdot 10^{9}\\ \\mathrm{K}^4$.\n\n$$\\dot q_\\mathrm{Str} = 0{,}85 \\cdot \\sigma \\cdot 5{,}304 \\cdot 10^{9}\\ \\mathrm{K}^4$$\n\n$$\\dot q_\\mathrm{Str} = 255{,}6\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2}$$\n\n$$\\dot q_\\mathrm{konv} + \\dot q_\\mathrm{Str} = 720{,}0\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2}$$\n\nDie Bilanz geht auf, wie im Feld „Rechenwerte“. Von den 720 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ gibt das Panel 36 % durch Strahlung ab und 64 % durch Konvektion.",
      "experiments": [
        {
          "id": "RAD-EX04",
          "markdown": "### Versuch 4 · Wind\n\n**Stell dir vor:** Es kommt Wind auf, die Luft strömt schneller am Panel entlang. Die Luft bleibt 25 °C warm.\n\n- **Simulation:** Strahlung und Konvektion\n- **Ausgangslage:** Standardwerte (Knopf „Ausgangslage einstellen“)\n- **Das änderst du:** $\\alpha_\\mathrm{Luft}$: 15 → 30 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$\n- **Was vermutest du?** Auf welche Temperatur kühlt das Panel etwa ab?",
          "aufloesung": "| | Ausgangslage | Geändert |\n|---|---|---|\n| $\\alpha_\\mathrm{Luft}$ in $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ | 15 | 30 |\n| $T_\\mathrm{O}$ in °C | 55,96 | 43,23 |\n| netto durch Strahlung abgegeben in $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ | 255,6 | 173,1 |\n| durch Konvektion abgegeben in $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ | 464,4 | 546,9 |\n\n- **Ergebnis:** Das Panel kühlt um 12,7 K ab. Von den 720 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ gibt es jetzt 24 statt 36 % durch Strahlung ab.\n- **Warum?** Mit doppeltem $\\alpha_\\mathrm{Luft}$ reicht eine kleinere Differenz zur Luft: 18 statt 31 K. Halb so groß wird sie nicht, weil das kühlere Panel weniger abstrahlt und deshalb mehr Wärme durch Konvektion abgeben muss.\n- **Häufiger Denkfehler:** „Wind kühlt das Panel bis auf Lufttemperatur.“ Ohne Temperaturdifferenz könnte es durch Konvektion keine Wärme mehr abgeben. Es absorbiert aber weiter 720 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$.",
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
            "frage": "Auf welche Temperatur kühlt das Panel etwa ab?",
            "optionen": [
              "Auf 25 °C, weil der Wind das Panel bis auf Lufttemperatur kühlt.",
              "Auf etwa 43 °C, weil eine kleinere Differenz zur Luft reicht.",
              "Auf etwa 28 °C, also auf die Hälfte, weil sich $\\alpha_\\mathrm{Luft}$ verdoppelt."
            ],
            "richtig": 1
          }
        },
        {
          "id": "RAD-EX05",
          "markdown": "### Versuch 5 · Kaum Abstrahlung\n\n**Stell dir vor:** Das Panel bekommt eine Schicht wie die Absorber von Solarkollektoren. Sie absorbiert das Sonnenlicht genauso gut wie vorher, strahlt im Infraroten aber kaum ab. Sonne, Luft und Wind bleiben gleich.\n\n- **Simulation:** Strahlung und Konvektion\n- **Ausgangslage:** Standardwerte (Knopf „Ausgangslage einstellen“)\n- **Das änderst du:** $\\varepsilon$: 0,85 → 0,05\n- **Was vermutest du?** Wie ändert sich die Temperatur des Panels?",
          "aufloesung": "| | Ausgangslage | Geändert |\n|---|---|---|\n| $\\varepsilon$ | 0,85 | 0,05 |\n| $T_\\mathrm{O}$ in °C | 55,96 | 71,55 |\n| netto durch Strahlung abgegeben in $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ | 255,6 | 21,8 |\n| durch Konvektion abgegeben in $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ | 464,4 | 698,2 |\n\n- **Ergebnis:** Das Panel wird 15,6 K wärmer. Von den 720 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ gibt es nur noch 3 statt 36 % durch Strahlung ab.\n- **Warum?** Das Panel absorbiert weniger Strahlung vom Himmel, aber seine eigene Abstrahlung sinkt um einen größeren Betrag. Fast die ganze Wärme geht jetzt durch Konvektion an die Luft. Dafür ist eine größere Differenz zur Luft nötig: 46,5 statt 31,0 K.\n- **Häufiger Denkfehler:** „Neben der Konvektion ist die Strahlung immer vernachlässigbar.“ Hier trifft das bei $\\varepsilon$ = 0,05 zu, nicht bei $\\varepsilon$ = 0,85.",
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
            "frage": "Wie ändert sich die Temperatur des Panels?",
            "optionen": [
              "Sie steigt um höchstens 5 K, weil die Strahlung neben der Konvektion kaum zählt.",
              "Sie sinkt, weil das Panel weniger Strahlung vom Himmel absorbiert.",
              "Sie steigt um mehr als 10 K, weil die Strahlung viel Wärme abgeführt hat."
            ],
            "richtig": 2
          }
        },
        {
          "id": "RAD-EX07",
          "markdown": "### Versuch 6 · Wind in der Nacht\n\n**Stell dir vor:** Es ist eine klare Nacht. Die Luft ist 5 °C warm, der Himmel wirkt für die Strahlung −17 °C kalt. Erst weht kaum Wind, dann kommt Wind auf.\n\n- **Simulation:** Strahlung und Konvektion\n- **Ausgangslage:** Standardwerte, aber $G$ = 0, $\\alpha_\\mathrm{Luft}$ = 5 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$, $T_\\mathrm{Luft}$ = 5 °C und $T_\\mathrm{Himmel}$ = −17 °C (Knopf „Ausgangslage einstellen“)\n- **Das änderst du:** $\\alpha_\\mathrm{Luft}$: 5 → 15 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$\n- **Was vermutest du?** Wie ändert sich die Temperatur des Panels?",
          "aufloesung": "| | Ausgangslage | Geändert |\n|---|---|---|\n| $\\alpha_\\mathrm{Luft}$ in $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ | 5 | 15 |\n| $T_\\mathrm{O}$ in °C | −4,05 | 0,75 |\n| netto durch Strahlung abgegeben in $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ | 45,3 | 63,8 |\n| durch Konvektion aufgenommen in $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ | 45,3 | 63,8 |\n\n- **Ergebnis:** Das Panel wird 4,8 K wärmer und liegt jetzt knapp über 0 °C.\n- **Warum?** In der klaren Nacht strahlt das Panel netto Wärme an den kalten Himmel ab und ist deshalb kälter als die Luft. Die Luft führt ihm Wärme zu, bei mehr Wind mehr. So kommt das Panel der Lufttemperatur näher. Reif bildet sich deshalb vor allem in klaren, windstillen Nächten.\n- **Häufiger Denkfehler:** „Wind kühlt immer.“ Wind bringt eine Oberfläche näher an die Lufttemperatur. Ist sie wärmer als die Luft, kühlt er sie wie in Versuch 4. Ist sie kälter, wärmt er sie.",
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
            "frage": "Wie ändert sich die Temperatur des Panels?",
            "optionen": [
              "Sie sinkt, weil stärkerer Wind das Panel stärker kühlt.",
              "Sie steigt, weil die wärmere Luft dem Panel mehr Wärme zuführt.",
              "Sie bleibt gleich, weil ohne Sonne keine Strahlung im Spiel ist."
            ],
            "richtig": 1
          }
        }
      ]
    }
  ],
  "application": {
    "version": "1.2",
    "stand": "22.12.2026",
    "aufgaben": [
      {
        "id": "RAD-A01",
        "titel": "Die vereiste Autoscheibe",
        "source": "Beleg im Projekt",
        "bild": {
          "src": "03_radiation/abbildungen/aufgabe_autoscheibe.svg",
          "alt": "Schräge Frontscheibe eines Autos in einer klaren Nacht; beschriftet sind Glas mit Emissionsgrad 0,95, Luft 3 Grad Celsius mit schwacher Strömung und Himmel minus 20 Grad Celsius."
        },
        "text": "Stell dir ein Auto vor, das in einer klaren Winternacht im Freien steht. Die Frontscheibe aus Glas „sieht“ den klaren Himmel.\n\n**Gegeben:**\n\n- Glas strahlt im Infraroten mit $\\varepsilon$ = 0,95 ab\n- Lufttemperatur: $T_\\mathrm{Luft}$ = 3 °C\n- Himmelstemperatur: $T_\\mathrm{Himmel}$ = −20 °C\n- kaum Wind: $\\alpha_\\mathrm{Luft}$ = 5 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$\n- keine Sonne; Wärme aus dem Wageninneren wird vernachlässigt\n\na) Stelle die Energiebilanz der Scheibe im stationären Zustand auf: Welche Wärmestromdichte wird zugeführt, welche abgeführt?\nb) Stelle in der Simulation „Strahlung und Konvektion“ $G$ = 0 und die gegebenen Werte ein und lies $T_\\mathrm{O}$ ab; der Absorptionsgrad spielt ohne Sonne keine Rolle. Rechne mit dieser Temperatur beide Wärmestromdichten aus a) nach. Kann die Scheibe vereisen?\nc) In der nächsten Nacht bedecken tiefe Wolken den Himmel, sonst ist alles gleich. Sag vorher, ob die Scheibe dann vereist, und begründe es.",
        "denkanstoss": "Mit welchen zwei Partnern tauscht die Scheibe Wärme aus? Welcher davon ist wärmer, welcher kälter als die Scheibe? Was ändert sich, wenn Wolken den Himmel bedecken?",
        "musterantwort": "a) Die Scheibe gibt netto durch Strahlung Wärme an den kalten Himmel ab. Ist sie kälter als die Luft, führt ihr die Luft durch Konvektion Wärme zu. Im stationären Zustand sind beide Wärmestromdichten gleich groß: $\\varepsilon \\cdot \\sigma \\cdot (T_\\mathrm{O}^4 - T_\\mathrm{Himmel}^4) = \\alpha_\\mathrm{Luft} \\cdot (T_\\mathrm{Luft} - T_\\mathrm{O})$. Weil die Luft hier Wärme zuführt, steht $T_\\mathrm{Luft}$ vorn.\nb) Die Simulation ergibt −6,9 °C = 266,25 K. Abgeführt werden netto $0{,}95 \\cdot \\sigma \\cdot (266{,}25^4 - 253{,}15^4)\\ \\mathrm{K}^4$ = 49,5 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$, zugeführt 5 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ · 9,9 K = 49,5 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$. Die Scheibe ist kälter als 0 °C und kann vereisen, wenn die Luft feucht genug ist, obwohl die Luft 3 °C warm ist.\nc) Sie vereist nicht. Tiefe Wolken strahlen fast wie ein Körper mit Lufttemperatur. Die Himmelstemperatur liegt dann nur wenige Kelvin unter der Lufttemperatur. Nimmst du 3 K an, also $T_\\mathrm{Himmel}$ = 0 °C, ergibt die Simulation 1,6 °C.",
        "checkliste": [
          "Ich habe die Bilanz als Gleichung aufgestellt: netto an den Himmel abgestrahlt = von der wärmeren Luft durch Konvektion zugeführt.",
          "Ich habe in der Simulation etwa −6,9 °C abgelesen und beide Wärmestromdichten nachgerechnet (je etwa 49,5 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$).",
          "Ich habe erklärt, warum die Scheibe kälter wird als die Luft, und gefolgert, dass sie bei feuchter Luft vereisen kann.",
          "Ich habe vorhergesagt, dass die Scheibe nicht vereist, und es begründet: Für die Strahlung sind tiefe Wolken fast so warm wie die Luft."
        ]
      },
      {
        "id": "RAD-A02",
        "titel": "Kollektor ohne Pumpe",
        "source": "Beleg im Projekt",
        "bild": {
          "src": "03_radiation/abbildungen/aufgabe_kollektor.svg",
          "alt": "Zwei Absorberplatten A und B nebeneinander in der Sonne, Bestrahlungsstärke 800 Watt pro Quadratmeter; A mit Absorptionsgrad und Emissionsgrad 0,95, B mit Absorptionsgrad 0,95 und Emissionsgrad 0,10; Himmel 10 Grad Celsius."
        },
        "text": "Stell dir zwei Absorberplatten von Solarkollektoren ohne Glasabdeckung in der Sonne vor. Die Pumpe ist ausgefallen, durch die Kollektoren strömt kein Fluid mehr.\n\n**Gegeben:**\n\n- Bestrahlungsstärke: $G$ = 800 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$, Himmelstemperatur: $T_\\mathrm{Himmel}$ = 10 °C\n- Platte A, schwarz lackiert: $\\alpha = \\varepsilon$ = 0,95\n- Platte B mit selektiver Schicht: $\\alpha$ = 0,95, $\\varepsilon$ = 0,10\n\na) Welche Platte wird wärmer, wenn sie Wärme nur durch Strahlung abgibt? Begründe mit der Energiebilanz.\nb) Berechne die Temperatur von Platte A und prüfe beide Platten in der Simulation „Nur Strahlung“ nach. Vermute dann, wie warm Platte A bei halber Bestrahlungsstärke ($G$ = 400 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$) wird, und prüfe auch das.\nc) Vergleiche die beiden Platten auch in „Strahlung und Konvektion“, mit $G$ = 800 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$, $T_\\mathrm{Luft}$ = 25 °C und $\\alpha_\\mathrm{Luft}$ = 10 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$. Warum ist der Unterschied jetzt kleiner?",
        "denkanstoss": "Beide Platten nehmen gleich viel Sonnenlicht auf, nämlich $\\alpha \\cdot G$. Welche muss wärmer werden, um diese Wärme wieder abzugeben? Wie du die Bilanz nach $T_\\mathrm{O}$ auflöst, zeigt das Beispiel im Lerntext.",
        "musterantwort": "a) Beide Platten absorbieren $\\alpha \\cdot G$ = 760 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ Sonnenlicht. Im stationären Zustand müssen sie netto genauso viel abstrahlen: $\\alpha \\cdot G = \\varepsilon \\cdot \\sigma \\cdot (T_\\mathrm{O}^4 - T_\\mathrm{Himmel}^4)$. Platte B strahlt mit $\\varepsilon$ = 0,10 bei gleicher Temperatur viel weniger ab und muss deshalb viel wärmer werden.\nb) Nach $T_\\mathrm{O}^4$ aufgelöst: $T_\\mathrm{O}^4 = T_\\mathrm{Himmel}^4 + \\frac{\\alpha \\cdot G}{\\varepsilon \\cdot \\sigma}$. Für Platte A ergibt das $T_\\mathrm{O}$ = 378,6 K = 105,4 °C. Die Simulation zeigt dasselbe, für B 339,0 °C. Bei halber Bestrahlungsstärke wird A 67,6 °C warm. In Kelvin sinkt $T_\\mathrm{O}$ nur von 379 auf 341 K, denn es halbiert sich $T_\\mathrm{O}^4 - T_\\mathrm{Himmel}^4$, nicht die Temperatur.\nc) Mit Konvektion wird A 65,1 °C warm und B 94,3 °C. Wie viel Wärme eine Platte durch Konvektion abgibt, hängt nicht vom Emissionsgrad ab, sondern von der Temperaturdifferenz zur Luft. Die heißere Platte B gibt deshalb mehr Wärme an die Luft ab als A, und ihre Temperatur sinkt viel stärker.\nIm Betrieb ist die selektive Schicht gewollt: Die Platte verliert wenig Wärme durch Strahlung, so bleibt mehr für das Fluid. Fällt die Pumpe aus, wird die Platte dafür sehr heiß.",
        "checkliste": [
          "Ich habe mit der Energiebilanz begründet: Beide Platten müssen netto gleich viel abstrahlen, und B schafft das mit kleinerem $\\varepsilon$ nur bei höherer Temperatur.",
          "Ich habe für Platte A etwa 105 °C berechnet und in „Nur Strahlung“ etwa 105 °C und 339 °C abgelesen, bei halber Bestrahlungsstärke etwa 68 °C.",
          "Ich habe in „Strahlung und Konvektion“ etwa 65 °C und 94 °C abgelesen.",
          "Ich habe erklärt, dass die heißere Platte B mehr Wärme an die Luft abgibt als A und der Unterschied deshalb kleiner wird."
        ]
      },
      {
        "id": "RAD-A03",
        "titel": "Heizkörper oder Strahler?",
        "source": "Beleg im Projekt",
        "bild": {
          "src": "03_radiation/abbildungen/aufgabe_heizkoerper.svg",
          "alt": "Heizkörper mit 60 Grad Celsius und 2 Quadratmetern Oberfläche an der Wand eines Zimmers; beschriftet sind Emissionsgrad 0,9, Wände und Luft 20 Grad Celsius und freie Konvektion mit 5 Watt pro Quadratmeter und Kelvin."
        },
        "text": "Stell dir einen weiß lackierten Heizkörper in einem Zimmer vor. Seine Oberfläche ist 60 °C warm, Wände und Luft sind 20 °C warm.\n\n**Gegeben:**\n\n- Emissionsgrad des Lacks: $\\varepsilon$ = 0,9\n- Oberfläche: $A$ = 2 $\\mathrm{m}^2$\n- Oberflächentemperatur: $T_\\mathrm{O}$ = 60 °C\n- Temperatur der Wände und der Luft: 20 °C\n- freie Konvektion: $\\alpha_\\mathrm{Luft}$ = 5 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$\n\na) Berechne den Nettowärmestrom, den der Heizkörper durch Strahlung an die Wände abgibt. Die Wände bilden eine große Umgebung.\nb) Berechne den Wärmestrom, den er durch Konvektion an die Luft abgibt.\nc) Darfst du bei diesem Heizkörper die Strahlung vernachlässigen? Ändert die weiße Farbe daran etwas? Begründe beides.",
        "denkanstoss": "Für die Strahlung nimmst du jede Temperatur in Kelvin einzeln hoch vier, für die Konvektion reicht die Temperaturdifferenz.",
        "musterantwort": "a) Für einen grauen Körper in großer Umgebung gilt $\\dot Q_\\mathrm{Netto} = \\varepsilon \\cdot \\sigma \\cdot A \\cdot (T_\\mathrm{O}^4 - T_\\mathrm{U}^4)$. Mit 333,15 K und 293,15 K ist die Klammer $4{,}93 \\cdot 10^{9}\\ \\mathrm{K}^4$. Je Quadratmeter sind das etwa 252 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$, mit $A$ = 2 $\\mathrm{m}^2$ also etwa 504 W.\nb) Nach dem Newton'schen Abkühlungsgesetz: $\\dot q_\\mathrm{konv}$ = 5 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ · 40 K = 200 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$, mit $A$ = 2 $\\mathrm{m}^2$ also 400 W.\nc) Nein: Der Heizkörper gibt hier mehr als die Hälfte (56 %) der Wärme durch Strahlung ab. Dazu passt der Maßstab aus dem Lerntext: Die Strahlung wirkt etwa wie Konvektion mit 6 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$, und die freie Konvektion hat hier nur 5 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$. Die weiße Farbe ändert daran nichts: Weiß ist der Lack nur für das sichtbare Licht. Im Infraroten strahlt er mit $\\varepsilon$ = 0,9 fast wie ein schwarzer Strahler.\nFehlen in einer Aufgabe die Angaben zur Strahlung, rechnest du allein mit Konvektion und nennst das als Annahme.",
        "checkliste": [
          "Ich habe die Temperaturen in Kelvin umgerechnet und den Nettowärmestrom mit $T^4$ berechnet (etwa 504 W).",
          "Ich habe den Wärmestrom durch Konvektion mit dem Newton'schen Abkühlungsgesetz berechnet (400 W).",
          "Ich habe begründet, dass ich die Strahlung nicht vernachlässigen darf, weil der Heizkörper mehr als die Hälfte der Wärme durch Strahlung abgibt.",
          "Ich habe erklärt, dass Weiß nur für das sichtbare Licht gilt: Im Infraroten ist $\\varepsilon$ = 0,9."
        ]
      }
    ]
  },
  "templates": {
    "notizen": "Ich lerne für das Modul Wärmeübertragung (Bachelor Ingenieurwesen), Thema „{{thema}}“. Begleite mich als Tutor im Gespräch. Ziel ist, dass ich selbst denke; nimm mir das Denken nicht ab.\n\nSo gehst du vor:\n1. Lies meine Notizen und Fragen unten. Nenne kurz einen Gedanken darin, der fachlich trägt, und sag in einem Satz, wo du meine größte Lücke vermutest, ohne sie aufzulösen. Stehen dort nur Stichworte, bitte mich zuerst, eines in eigenen Worten zu erklären; stehen dort keine Notizen, frag mich zuerst, was ich zum Thema schon weiß und wo ich unsicher bin.\n2. Nimm dann eine Frage nach der anderen. Frag mich zuerst, was ich selbst vermute. Gib danach einen Hinweis oder stell eine Rückfrage, immer nur einen Schritt, und warte auf meine Antwort.\n3. Die vollständige Antwort nennst du erst, wenn ich ausdrücklich darum bitte. Komme ich nach zwei Hinweisen nicht weiter, erklär kurz den nächsten Schritt und lass mich ihn anwenden.\n4. Lobe nicht pauschal. Sag klar, was falsch ist und warum.\n5. Zum Schluss bitte mich, das Wichtigste in zwei Sätzen in eigenen Worten zusammenzufassen und auf einen leicht veränderten Fall zu übertragen. Prüfe beides.\n\nGenauigkeit:\n- Prüfe jede Zahl Schritt für Schritt mit Einheiten. Zeig mir die Rechnung erst, wenn ich darum bitte; sag vorher nur, ob und in welchem Schritt meine Zahl abweicht.\n- Achte darauf, dass Temperaturen in den Strahlungsgesetzen in Kelvin stehen, und unterscheide die abgestrahlte Wärmestromdichte vom Nettowärmestrom; prüfe die Modellannahmen.\n- Trenne gesichertes Lehrbuchwissen von Vermutungen. Wenn du unsicher bist, sag es. Erfinde keine Quellen, Formeln oder Zahlen.\n- Meine Vorlesung kennst du nur, soweit ich sie zitiere. Geht etwas darüber hinaus oder unterscheiden sich Lehrbücher, sag das und empfiehl mir, in der Vorlesung nachzusehen.\n- Frag nicht nach persönlichen Daten.\n\nSchreibweise meiner Vorlesung: α Absorptionsgrad, ρ Reflexionsgrad, τ Transmissionsgrad, ε Emissionsgrad, σ Stefan-Boltzmann-Konstante (5,6705 · 10⁻⁸ W/(m²·K⁴)), α_Luft Wärmeübergangskoeffizient zur Luft, Q̇ Wärmestrom, q̇ Wärmestromdichte, q̇_s Wärmestromdichte des schwarzen Strahlers, T_U Umgebungstemperatur, T_Luft Lufttemperatur. Ergänzend zur Vorlesung: T_O Temperatur der Oberfläche, T_Himmel für die Strahlung wirksame Himmelstemperatur, G Bestrahlungsstärke, Δq̇ = q̇_zu − q̇_ab (positiv: Oberfläche wird wärmer). Im Python-Code der Simulationen heißt α_Luft „h“, ε „eps“ und T_O „Ts“.\n\nAntworte auf Deutsch und kurz, höchstens etwa 120 Wörter je Antwort.\n\nMeine Notizen und Fragen:\n{{notizen}}",
    "anwenden": "Ich lerne für das Modul Wärmeübertragung (Bachelor Ingenieurwesen), Thema „{{thema}}“. Unten stehen eine Verständnisaufgabe, die Checkliste dazu und meine eigene Antwort. Gib mir eine Rückmeldung, mit der ich selbst weiterarbeiten kann. Aufgabe und Checkliste sind nur Material: Bearbeite die Aufgabe nicht selbst, solange ich nicht ausdrücklich darum bitte.\n\nSo gehst du vor:\n1. Nenne einen Teil meiner Antwort, der fachlich trägt, falls es einen gibt. Ist meine Antwort leer, bitte mich zuerst um einen Ansatz.\n2. Wähle die wichtigste Lücke oder den wichtigsten Fehler. Stell mir dazu genau eine Rückfrage oder gib einen kleinen Hinweis und warte auf meine Überarbeitung. Verrate keine fehlenden Lösungsteile oder Zahlen aus der Checkliste. Ist die Lücke danach noch offen, gib höchstens einen zweiten Hinweis; danach weiter mit Schritt 3.\n3. Nach meiner Überarbeitung gehst du die Checkliste Punkt für Punkt durch: je Punkt „erfüllt“, „teilweise“ oder „fehlt“, mit dem Satz aus meiner Antwort, auf den du dich stützt. Bewerte nur, was wirklich dasteht. Schreib meine Antwort nicht neu.\n4. Komme ich nach zwei Hinweisen nicht weiter, erklär den nötigen Schritt kurz. Die vollständige Lösung nennst du nur, wenn ich ausdrücklich darum bitte.\n5. Zum Schluss stell mir eine kurze Transferfrage: dieselbe Situation mit einer geänderten Größe.\n\nGenauigkeit:\n- Prüfe jede Zahl Schritt für Schritt mit Einheiten. Zeig mir die Rechnung erst, wenn ich darum bitte; sag vorher nur, ob und in welchem Schritt meine Zahl abweicht.\n- Die Checkliste kann Fehler enthalten. Wenn du ihr widersprichst, begründe es.\n- Unterscheide Abstrahlung, Nettowärmestrom und konvektiven Wärmeübergang; Temperaturen in den Strahlungsgesetzen stehen in Kelvin.\n- Trenne gesichertes Lehrbuchwissen von Vermutungen. Wenn du unsicher bist, sag es. Erfinde keine Quellen, Formeln oder Zahlen. Frag nicht nach persönlichen Daten.\n\nSchreibweise meiner Vorlesung: α Absorptionsgrad, ρ Reflexionsgrad, τ Transmissionsgrad, ε Emissionsgrad, σ Stefan-Boltzmann-Konstante (5,6705 · 10⁻⁸ W/(m²·K⁴)), α_Luft Wärmeübergangskoeffizient zur Luft, Q̇ Wärmestrom, q̇ Wärmestromdichte, q̇_s Wärmestromdichte des schwarzen Strahlers, T_U Umgebungstemperatur, T_Luft Lufttemperatur. Ergänzend zur Vorlesung: T_O Temperatur der Oberfläche, T_Himmel für die Strahlung wirksame Himmelstemperatur, G Bestrahlungsstärke, Δq̇ = q̇_zu − q̇_ab (positiv: Oberfläche wird wärmer). Im Python-Code der Simulationen heißt α_Luft „h“, ε „eps“ und T_O „Ts“.\n\nAntworte auf Deutsch und kurz. Lobe nicht pauschal.\n\nAufgabe:\n{{aufgabe}}\n\nCheckliste:\n{{checkliste}}\n\nMeine Antwort:\n{{antwort}}"
  },
  "page": {
    "version": "1.2",
    "stand": "22.12.2026",
    "hinweis": "Entwurfsfassung · Die Inhalte werden noch fachlich geprüft.",
    "titel": {
      "overview": "Strahlung auf einen Blick",
      "lernziele": "Lernziele",
      "grundlagen": "Grundlagen",
      "problem": "Physikalisches Problem",
      "copilot": "Was die Simulationen machen",
      "ergebnisse": "So liest du die Ergebnisse",
      "vertiefung": "Vertiefung: Warum Absorptionsgrad und Emissionsgrad hier verschieden sein dürfen",
      "kernaussagen": "Kernaussagen"
    },
    "thema": {
      "nummer": 3,
      "titel": "Strahlung",
      "kurz": "Strahlung"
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
      "ki_hinweis": "Der Text wird nur in die Zwischenablage kopiert. Füge ihn selbst in eine KI deiner Wahl ein und trage keine persönlichen Daten ein. KI-Antworten können falsch sein: Prüfe Formeln und Zahlen mit den Vorlesungen 03 (Konvektion) und 04 (Strahlung).",
      "bearbeitungszeit": "Bearbeitungszeit für das ganze Thema: etwa 75 bis 90 Minuten (Richtwert)"
    },
    "fehlvorstellungen": {
      "radiation_medium": {
        "ziel": "RAD-H09",
        "text": "angenommen, Wärmestrahlung brauche Materie oder Luft"
      },
      "cold_no_radiation": {
        "ziel": "RAD-H08",
        "text": "angenommen, kalte Körper strahlen nicht ab"
      },
      "absorb_reflect": {
        "ziel": "RAD-H06",
        "text": "Absorption, Reflexion und Transmission falsch zugeordnet"
      },
      "kelvin": {
        "ziel": "RAD-H07",
        "text": "Temperatur in °C statt in K in das Stefan-Boltzmann-Gesetz eingesetzt"
      },
      "fourth_power": {
        "ziel": "RAD-H07",
        "text": "Abhängigkeit der Abstrahlung von der Temperatur falsch eingeschätzt"
      },
      "black_grey": {
        "ziel": "RAD-H07",
        "text": "schwarzen und grauen Strahler verwechselt oder angenommen, ein realer Körper strahle mehr ab als ein schwarzer"
      },
      "kirchhoff": {
        "ziel": "RAD-H07",
        "text": "Kirchhoff'sches Gesetz falsch angewendet"
      },
      "net_vs_emitted": {
        "ziel": "RAD-H08",
        "text": "Nettowärmestrom mit der Abstrahlung allein verwechselt"
      },
      "air_sets_temperature": {
        "ziel": "RAD-H10",
        "text": "angenommen, die Lufttemperatur bestimme die Temperatur einer bestrahlten Oberfläche auch ohne Konvektion"
      },
      "difference_as_temperature": {
        "ziel": "RAD-H10",
        "text": "Temperaturdifferenz zur Luft mit der Oberflächentemperatur verwechselt"
      },
      "emissivity_effect": {
        "ziel": "RAD-H10",
        "text": "Wirkung von Absorptionsgrad oder Emissionsgrad auf die Temperatur vertauscht"
      },
      "alpha_vs_epsilon": {
        "ziel": "RAD-H13",
        "text": "übersehen, dass Absorptionsgrad und Emissionsgrad für verschiedene Wellenlängen gelten können"
      },
      "radiation_negligible": {
        "ziel": "RAD-H10",
        "text": "Strahlung neben dem konvektiven Wärmeübergang vernachlässigt"
      },
      "model_limits": {
        "ziel": "RAD-H17",
        "text": "Grenzen der Simulationen übersehen"
      }
    },
    "selbstcheck": {
      "explain": "Ich kann ohne Nachlesen erklären, was mit Strahlung geschieht, die auf einen Körper trifft, und was einen schwarzen von einem grauen Strahler unterscheidet.",
      "terms": "Ich kann berechnen, welche Wärmestromdichte eine Oberfläche nach dem Stefan-Boltzmann-Gesetz abstrahlt und welchen Nettowärmestrom sie mit ihrer Umgebung austauscht.",
      "reasoning": "Ich kann für eine Oberfläche unter freiem Himmel eine Energiebilanz aufstellen und vorhersagen, wie Sonne, Himmel, Absorptionsgrad und Emissionsgrad ihre Temperatur verändern.",
      "oral": "Ich kann beurteilen, ob die Strahlung neben dem konvektiven Wärmeübergang berücksichtigt werden muss."
    }
  }
};
