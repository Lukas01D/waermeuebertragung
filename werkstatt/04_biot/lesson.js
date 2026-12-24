window.WUE_TOPIC_DATA ||= {};
window.WUE_TOPIC_DATA["T04"] = {
  "lesson": {
    "id": "T04",
    "chapter": "04_biot",
    "track": "core",
    "title": "Biot-Zahl",
    "shortTitle": "Biot-Zahl",
    "number": 4,
    "markdown": "> **Text folgt.** Der Text zu „Überblick“ ist noch in Arbeit.\n\n> **Text folgt.** Die Begriffsliste ist noch in Arbeit."
  },
  "simulations": [
    {
      "model": "platte_beidseitig",
      "name": "Platte, beide Seiten an Luft",
      "shortName": "Beide Seiten",
      "original": "Flat Plane.txt",
      "subtitle": "Abkühlung von beiden Seiten",
      "source": "Beleg im Projekt",
      "python": "04_biot/platte_beidseitig.py",
      "notebook": "04_biot/platte_beidseitig.ipynb",
      "readingHint": "Die gestrichelte Linie zeigt den Beginn, die gepunktete die Luft, die rote Kurve die Platte zum gewählten Zeitpunkt.",
      "intro": "So wird gerechnet: Wärmeleitungsgleichung in kleinen Zeitschritten (Differenzenverfahren). Der Code ist gegenüber dem Original angepasst.\n\n$$\\rho \\cdot c_p \\cdot \\frac{\\partial T}{\\partial t} = \\lambda \\cdot \\frac{\\partial^2 T}{\\partial x^2}$$\n\n$$-\\lambda \\cdot \\frac{\\partial T}{\\partial x} = \\alpha \\cdot (T_\\mathrm{W} - T_\\infty)$$",
      "parameters": "| Regler | Bedeutung | Bereich | Standard |\n|---|---|---|---|\n| $\\alpha$ | Wärmeübergangskoeffizient | 0,5 bis 50 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ | 10 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ |\n| $\\lambda$ | Wärmeleitfähigkeit | 0,02 bis 0,5 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ | 0,5 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ |\n| $n$ | Zeitschritte | 200 bis 4000 | 400 |",
      "units": "| Zeichen | Größe | Einheit | Name im Code |\n|---|---|---|---|\n| $\\alpha$ | Wärmeübergangskoeffizient | $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ | `h` |\n| $\\lambda$ | Wärmeleitfähigkeit | $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ | `k` |\n| $n$ | Zeitschritte | ohne Einheit | `t_max` |",
      "mathParts": [
        {
          "id": "BIOT-M01",
          "markdown": "> **Text folgt.** Die Erklärung zum Rechenweg ist noch in Arbeit."
        }
      ],
      "math": "> **Text folgt.** Die Erklärung zum Rechenweg ist noch in Arbeit.",
      "experiments": [
        {
          "id": "BIOT-EX01",
          "markdown": "### Versuch 1 · Stärkerer Wind\n\n**Stell dir vor:** Warme Kartoffelscheibe an der Luft, Ventilator an.\n\n- **Simulation:** Beide Seiten\n- **Das änderst du:** $\\alpha$: 5 → 50 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$\n- **Was vermutest du?** Was kühlt stärker ab, der Rand oder die Mitte?",
          "aufloesung": "| | Ausgangslage | Geändert |\n|---|---|---|\n| $\\alpha$ in $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ | 5 | 50 |\n| Zeit seit Beginn in s | 295,4 | 295,4 |\n| Oberfläche in °C | 57,3 | 42,0 |\n| Mitte der Platte in °C | 59,7 | 57,8 |\n| Biot-Zahl | 0,150 | 1,50 |\n\n> **Text folgt.** Die Erklärung zu Versuch 1 ist noch in Arbeit.",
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
          "markdown": "### Versuch 2 · Schlechterer Leiter\n\n**Stell dir vor:** Dieselbe Scheibe, gedacht aus schlechter leitendem Material.\n\n- **Simulation:** Beide Seiten\n- **Das änderst du:** $\\lambda$: 0,5 → 0,07 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$; $n$: 4000 → 550\n- **Was vermutest du?** Welche Oberfläche ist nach fünf Minuten kälter?",
          "aufloesung": "| | Ausgangslage | Geändert |\n|---|---|---|\n| $\\lambda$ in $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ | 0,5 | 0,07 |\n| $n$ | 4000 | 550 |\n| Zeit seit Beginn in s | 295,4 | 290,2 |\n| Oberfläche in °C | 54,8 | 48,4 |\n| Mitte der Platte in °C | 59,5 | 60,0 |\n| Biot-Zahl | 0,300 | 2,14 |\n\n> **Text folgt.** Die Erklärung zu Versuch 2 ist noch in Arbeit.",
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
          "markdown": "### Versuch 3 · Gleiche Schrittzahl\n\n**Stell dir vor:** Nur λ verstellt, sonst nichts.\n\n- **Simulation:** Beide Seiten\n- **Das änderst du:** $\\lambda$: 0,5 → 0,07 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$\n- **Was vermutest du?** Ist in beiden Bildern gleich viel Zeit vergangen?",
          "aufloesung": "| | Ausgangslage | Geändert |\n|---|---|---|\n| $\\lambda$ in $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ | 0,5 | 0,07 |\n| Zeit seit Beginn in s | 295,4 | 2110 |\n| Oberfläche in °C | 54,8 | 38,1 |\n| Mitte der Platte in °C | 59,5 | 57,2 |\n| Biot-Zahl | 0,300 | 2,14 |\n\n> **Text folgt.** Die Erklärung zu Versuch 3 ist noch in Arbeit.",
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
      ]
    },
    {
      "model": "platte_einseitig",
      "name": "Platte, links warm gehalten",
      "shortName": "Eine Seite",
      "original": "Flat plane, left side constant T.txt",
      "subtitle": "links 60 °C, rechts Luft",
      "source": "Beleg im Projekt",
      "python": "04_biot/platte_einseitig.py",
      "notebook": "04_biot/platte_einseitig.ipynb",
      "readingHint": "Links bleibt die Platte 60 °C warm, rechts nähert sie sich der gepunkteten Linie der Luft.",
      "intro": "So wird gerechnet: wie bei „Beide Seiten“, aber die linke Oberfläche bleibt fest bei 60 °C. Der Code ist gegenüber dem Original angepasst.\n\n$$\\rho \\cdot c_p \\cdot \\frac{\\partial T}{\\partial t} = \\lambda \\cdot \\frac{\\partial^2 T}{\\partial x^2}$$\n\n$$-\\lambda \\cdot \\frac{\\partial T}{\\partial x} = \\alpha \\cdot (T_\\mathrm{W} - T_\\infty)$$",
      "parameters": "| Regler | Bedeutung | Bereich | Standard |\n|---|---|---|---|\n| $\\alpha$ | Wärmeübergangskoeffizient | 0,5 bis 50 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ | 10 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ |\n| $\\lambda$ | Wärmeleitfähigkeit | 0,02 bis 0,5 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ | 0,5 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ |\n| $n$ | Zeitschritte | 200 bis 8000 | 2000 |",
      "units": "| Zeichen | Größe | Einheit | Name im Code |\n|---|---|---|---|\n| $\\alpha$ | Wärmeübergangskoeffizient | $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ | `h` |\n| $\\lambda$ | Wärmeleitfähigkeit | $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ | `k` |\n| $n$ | Zeitschritte | ohne Einheit | `t_max` |",
      "mathParts": [
        {
          "id": "BIOT-M02",
          "markdown": "> **Text folgt.** Die Erklärung zum Rechenweg ist noch in Arbeit."
        }
      ],
      "math": "> **Text folgt.** Die Erklärung zum Rechenweg ist noch in Arbeit.",
      "experiments": [
        {
          "id": "BIOT-EX04",
          "markdown": "### Versuch 4 · Links warm gehalten\n\n**Stell dir vor:** Ofenwand, innen warm gehalten, außen Luft.\n\n- **Simulation:** Eine Seite\n- **Das änderst du:** $\\alpha$: 10 → 50 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$\n- **Was vermutest du?** Wie nah kommt die rechte Seite an die Lufttemperatur?",
          "aufloesung": "| | Ausgangslage | Geändert |\n|---|---|---|\n| $\\alpha$ in $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ | 10 | 50 |\n| Zeit seit Beginn in s | 590,9 | 590,9 |\n| Rechte Oberfläche in °C | 53,0 | 38,2 |\n| Mitte der Platte in °C | 58,9 | 56,1 |\n| Biot-Zahl | 0,600 | 3,00 |\n\n> **Text folgt.** Die Erklärung zu Versuch 4 ist noch in Arbeit.",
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
      ]
    }
  ],
  "application": {
    "version": "0.1",
    "stand": "24.12.2026",
    "aufgaben": [
      {
        "id": "BIOT-A01",
        "titel": "Welcher Löffel ist zuerst kalt?",
        "source": "Beleg im Projekt",
        "bild": {
          "src": "04_biot/abbildungen/aufgabe_loeffel.svg",
          "alt": "Ein Löffel aus Edelstahl und ein Löffel aus Holz, gleiche Form, von oben und im Schnitt. Beide sind 5 mm dick und zu Beginn 80 Grad Celsius warm; an beiden Seiten ist Luft mit 20 Grad Celsius, der Wärmeübergangskoeffizient ist 10 Watt pro Quadratmeter und Kelvin."
        },
        "text": "Stell dir einen Löffel aus Edelstahl und einen aus Holz vor. Beide haben dieselbe Form und lagen lange in heißem Wasser. Du nimmst sie heraus, trocknest sie ab und lässt sie an der Luft abkühlen.\n\n**Gegeben:**\n\n- Dicke beider Löffel: 5 mm; sie sind flach und kühlen auf beiden Seiten gleich\n- Temperatur zu Beginn: $T_0$ = 80 °C, Luft: $T_\\mathrm{Luft}$ = 20 °C\n- Wärmeübergangskoeffizient: $\\alpha$ = 10 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$\n- Edelstahl: $\\lambda$ = 14,9 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$, $\\rho$ = 7900 $\\frac{\\mathrm{kg}}{\\mathrm{m}^3}$, $c_p$ = 477 $\\frac{\\mathrm{J}}{\\mathrm{kg}\\cdot\\mathrm{K}}$\n- Holz: $\\lambda$ = 0,16 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$, $\\rho$ = 720 $\\frac{\\mathrm{kg}}{\\mathrm{m}^3}$, $c_p$ = 1255 $\\frac{\\mathrm{J}}{\\mathrm{kg}\\cdot\\mathrm{K}}$\n- Faustregel aus dem Lehrbuch: Unter einer Biot-Zahl von 0,1 darfst du annehmen, dass der Körper überall gleich warm ist\n\na) Berechne für beide Löffel die Biot-Zahl. Für welchen darfst du annehmen, dass er überall gleich warm ist?\nb) Berechne, nach welcher Zeit jeder Löffel auf 40 °C abgekühlt ist. Nimm auch beim Holzlöffel an, dass er überall gleich warm ist.\nc) Jemand sagt: „Stahl leitet die Wärme viel besser, also ist der Stahllöffel zuerst kalt.“ Was antwortest du? Begründe es mit deiner Formel aus b).",
        "denkanstoss": "Wie weit ist es in einem flachen Löffel von der Mitte bis zur Oberfläche? Die Gleichung für $T(t)$ steht im Lerntext unter „Überall gleich warm: einfach rechnen“. Volumen durch gekühlte Oberfläche ist hier die halbe Dicke.",
        "musterantwort": "a) Beide Löffel kühlen auf beiden Seiten. $L_\\mathrm{c}$ ist deshalb die halbe Dicke, also 2,5 mm = 0,0025 m. Mit $\\mathrm{Bi} = \\frac{\\alpha \\cdot L_\\mathrm{c}}{\\lambda}$ ergibt sich für Edelstahl 0,0017 und für Holz 0,16. Edelstahl liegt weit unter 0,1, dort darfst du die Annahme treffen. Holz liegt etwas über 0,1. Nach der Faustregel darfst du sie dort nicht mehr treffen, die einfache Rechnung ist nur eine Näherung.\nb) Es gilt $T(t) = T_\\mathrm{Luft} + (T_0 - T_\\mathrm{Luft}) \\cdot \\exp\\left(-\\frac{\\alpha \\cdot A}{\\rho \\cdot c_p \\cdot V} \\cdot t\\right)$ mit $\\frac{V}{A} = L_\\mathrm{c}$. Nach der Zeit aufgelöst: $t = \\frac{\\rho \\cdot c_p \\cdot L_\\mathrm{c}}{\\alpha} \\cdot \\ln\\left(\\frac{T_0 - T_\\mathrm{Luft}}{T - T_\\mathrm{Luft}}\\right)$. Der Bruch im Logarithmus ist 60 K durch 20 K, also 3. Für Edelstahl sind es 942 s · 1,099 = 1035 s, etwa 17 Minuten. Für Holz sind es 226 s · 1,099 = 248 s, etwa 4 Minuten. Genau gerechnet ist der Holzlöffel erst nach 261 s im Mittel 40 °C warm, das sind 5 % mehr.\nc) Der Holzlöffel ist zuerst kalt, er braucht nur etwa ein Viertel der Zeit. Die Wärmeleitfähigkeit kommt in der Formel für die Zeit nicht vor. Die Biot-Zahl sagt nur, wie gleichmäßig die Temperatur im Löffel ist, nicht wie lange das Abkühlen dauert. Dicke und $\\alpha$ sind bei beiden gleich, der Unterschied kommt also von $\\rho \\cdot c_p$. Edelstahl speichert je Kubikmeter und Kelvin etwa 3,8 MJ, Holz nur 0,9 MJ. Der Stahllöffel muss viel mehr Wärme abgeben und braucht deshalb länger.",
        "checkliste": [
          "Ich habe mit der halben Dicke gerechnet und die Biot-Zahlen 0,0017 (Edelstahl) und 0,16 (Holz) erhalten.",
          "Ich habe entschieden: Edelstahl darf ich als überall gleich warm annehmen, bei Holz ist das nur eine Näherung.",
          "Ich habe etwa 1035 s (17 Minuten) für Edelstahl und etwa 248 s (4 Minuten) für Holz berechnet.",
          "Ich habe den Unterschied mit $\\rho \\cdot c_p$ erklärt und nicht mit der Wärmeleitfähigkeit oder der Biot-Zahl."
        ]
      },
      {
        "id": "BIOT-A02",
        "titel": "Kleine und große Kartoffel",
        "source": "Beleg im Projekt",
        "bild": {
          "src": "04_biot/abbildungen/aufgabe_kartoffeln.svg",
          "alt": "Topf mit kochendem Wasser, darin zwei runde Kartoffeln mit 15 mm und 30 mm Radius. Das Wasser ist 100 Grad Celsius heiß, der Wärmeübergangskoeffizient ist 1000 Watt pro Quadratmeter und Kelvin."
        },
        "text": "Stell dir eine kleine und eine große Kartoffel vor, die im selben Topf kochen. Die kleine ist gar. Die große ist außen weich und in der Mitte noch hart.\n\n**Gegeben:**\n\n- beide Kartoffeln sind etwa kugelförmig, Radius 15 mm und 30 mm\n- Wasser: 100 °C, $\\alpha$ = 1000 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$\n- Kartoffel: $\\lambda$ = 0,5 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$; beide sind zu Beginn gleich kalt\n\na) Berechne für beide Kartoffeln die Biot-Zahl mit dem Radius als $L_\\mathrm{c}$. Was bremst das Erwärmen stärker: der Übergang vom Wasser an die Kartoffel oder die Wärmeleitung in der Kartoffel?\nb) Die kleine Kartoffel ist gar, sobald ihre Mitte warm genug ist. Schätze: Wie viel Mal so lange dauert es, bis die Mitte der großen genauso warm ist?\nc) Jemand will die Herdplatte höher stellen, damit das Wasser stärker sprudelt und die große Kartoffel schneller gar wird. Hilft das? Gib einen besseren Rat und begründe ihn.",
        "denkanstoss": "In Thema 1 steht eine Faustregel für die Zeit, bis sich die Temperatur über eine Länge ausgeglichen hat. Sie passt, wenn die Oberfläche sehr schnell so warm wird wie das Fluid. Und überlege: Was ändert sich im Topf, wenn das Wasser stärker sprudelt, und was bleibt gleich?",
        "musterantwort": "a) Mit $\\mathrm{Bi} = \\frac{\\alpha \\cdot r}{\\lambda}$ ergibt sich 30 für die kleine und 60 für die große Kartoffel. Beide Werte sind viel größer als 1, also bremst die Wärmeleitung in der Kartoffel. Die Oberfläche ist schnell fast so heiß wie das Wasser, die Mitte wird nur langsam warm.\nb) Weil die Wärmeleitung bremst, passt die Faustregel aus Thema 1: Die Zeit wächst mit $\\frac{r^2}{a}$. Beide Kartoffeln haben dieselbe Temperaturleitfähigkeit $a$. Der Radius ist doppelt so groß, die große braucht also etwa $2^2 = 4$-mal so lange. Eine genaue Rechnung ergibt das 3,9-Fache.\nc) Stärkeres Sprudeln hilft kaum. Das Wasser bleibt 100 °C warm, nur $\\alpha$ wird größer, und der Übergang bremst schon jetzt kaum. Selbst bei doppeltem $\\alpha$ wäre die große Kartoffel nur etwa 2 % früher gar. Besser ist es, die Kartoffel in kleine Stücke zu schneiden. Dann ist der Weg bis in die Mitte kürzer, und er zählt im Quadrat: Bei halbem Weg dauert es nur etwa ein Viertel der Zeit. Auch ein Schnellkochtopf hilft, denn darin wird das Wasser heißer als 100 °C.",
        "checkliste": [
          "Ich habe die Biot-Zahlen 30 und 60 berechnet und daraus geschlossen, dass die Wärmeleitung in der Kartoffel bremst.",
          "Ich habe mit dem Quadrat des Radius geschätzt: Die große Kartoffel braucht etwa 4-mal so lange.",
          "Ich habe erklärt, dass stärkeres Sprudeln nur $\\alpha$ vergrößert und deshalb kaum hilft.",
          "Ich habe einen Rat gegeben, der zur Wärmeleitung in der Kartoffel passt, zum Beispiel kleinere Stücke, und ihn begründet."
        ]
      },
      {
        "id": "BIOT-A03",
        "titel": "Kartoffelscheibe auf dem Dämmbrett",
        "source": "Beleg im Projekt",
        "bild": {
          "src": "04_biot/abbildungen/aufgabe_scheibe_brett.svg",
          "alt": "Schnitt durch eine 1,5 cm dicke Kartoffelscheibe auf einem Dämmbrett, zu Beginn überall 60 Grad Celsius warm. Über der Oberseite ist Luft mit 20 Grad Celsius, Pfeile zeigen die Wärmeabgabe nach oben. Fall 1, ruhige Luft: 10 Watt pro Quadratmeter und Kelvin; Fall 2, Ventilator: 50 Watt pro Quadratmeter und Kelvin."
        },
        "text": "Stell dir eine heiße Kartoffelscheibe vor, die auf einem Dämmbrett liegt. Nur ihre Oberseite gibt Wärme an die Luft ab. Nach unten und zur Seite wird keine Wärme übertragen.\n\n**Gegeben:**\n\n- Scheibe: 1,5 cm dick, $\\lambda$ = 0,5 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$, $\\rho$ und $c_p$ wie in der Simulation\n- zu Beginn überall 60 °C, Luft 20 °C\n- Fall 1, ruhige Luft: $\\alpha$ = 10 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$\n- Fall 2, Ventilator: $\\alpha$ = 50 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$\n\na) Welche Länge $L_\\mathrm{c}$ gehört hier in die Biot-Zahl, und warum? Berechne die Biot-Zahl für beide Fälle.\nb) Zeichne für beide Fälle das Temperaturprofil nach einigen Minuten, von der Unterseite durch die Scheibe bis in die Luft. Beschreibe es in Worten: Wo ist es in der Scheibe waagerecht, wo am steilsten? In welchem Fall ist der Unterschied zwischen Unterseite und Oberseite größer?\nc) In der Simulation „Platte, beide Seiten an Luft“ ist die Platte 3 cm dick. Erkläre, warum ihre rechte Hälfte genauso abkühlt wie deine Scheibe. Prüfe damit deine Zeichnungen, mit $\\lambda$ = 0,5 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ und 4000 Zeitschritten.",
        "denkanstoss": "Das Dämmbrett nimmt keine Wärme auf. Wie steil kann das Temperaturprofil an der Unterseite dann sein? Und in welche Richtung wird in einer Platte, die auf beiden Seiten gleich kühlt, die Wärme genau in der Mitte übertragen?",
        "musterantwort": "a) Die Scheibe kühlt nur oben. Die Wärme von der Unterseite muss durch die ganze Dicke, also ist $L_\\mathrm{c}$ = 1,5 cm = 0,015 m. Mit $\\mathrm{Bi} = \\frac{\\alpha \\cdot L_\\mathrm{c}}{\\lambda}$ ergibt sich 0,3 im Fall 1 und 1,5 im Fall 2.\nb) An der Unterseite ist das Profil waagerecht, weil dort keine Wärme übertragen wird. Nach oben wird es immer steiler, am steilsten ist es direkt unter der Oberseite. In der Luft fällt die Temperatur in einer dünnen Schicht auf 20 °C. Im Fall 1 liegt der größte Teil des Temperaturabfalls in der Luft, in der Scheibe ist der Unterschied klein. Im Fall 2 ist der Unterschied zwischen Unterseite und Oberseite viel größer, weil der Übergang an die Luft weniger bremst.\nc) Die Platte kühlt auf beiden Seiten gleich, ihr Profil ist links und rechts gleich. Durch ihre Mitte wird deshalb keine Wärme übertragen, genau wie an deinem Dämmbrett. Die Mitte der Platte entspricht der Unterseite der Scheibe, die Oberfläche der Platte der Oberseite. Von der Mitte bis zur Oberfläche sind es auch 1,5 cm, und die Simulation zeigt dieselben Biot-Zahlen 0,3 und 1,5. Nach 295 s ergibt sie im Fall 1 in der Mitte 59,5 °C und an der Oberfläche 54,8 °C, im Fall 2 sind es 57,8 °C und 42,0 °C. Der Unterschied wächst also von knapp 5 K auf fast 16 K.",
        "checkliste": [
          "Ich habe die ganze Dicke 1,5 cm eingesetzt, weil nur die Oberseite kühlt, und die Biot-Zahlen 0,3 und 1,5 berechnet.",
          "Ich habe das Profil an der Unterseite waagerecht und direkt unter der Oberseite am steilsten gezeichnet.",
          "Ich habe den Unterschied zwischen Unterseite und Oberseite im Fall 2 größer gezeichnet und begründet.",
          "Ich habe erklärt, dass durch die Mitte der Platte keine Wärme übertragen wird, und die Temperaturen in der Simulation abgelesen (etwa 59,5 °C und 54,8 °C, dann 57,8 °C und 42,0 °C)."
        ]
      }
    ]
  },
  "templates": {},
  "page": {
    "version": "0.1",
    "stand": "24.12.2026",
    "hinweis": "Entwurf · Die Lerntexte dieses Themas folgen noch. Wissenstest und Aufgaben sind Entwürfe: Sie können noch Fehler enthalten und sich ändern.",
    "titel": {
      "overview": "Biot-Zahl auf einen Blick",
      "lernziele": "Lernziele",
      "grundlagen": "Grundlagen",
      "problem": "Physikalisches Problem",
      "copilot": "Was die Simulationen machen",
      "ergebnisse": "So liest du die Ergebnisse",
      "vertiefung": "Vertiefung: Wie lange dauert es?",
      "kernaussagen": "Kernaussagen"
    },
    "thema": {
      "nummer": 4,
      "titel": "Biot-Zahl",
      "kurz": "Biot-Zahl"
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
      "bearbeitungszeit": "Bearbeitungszeit: folgt mit dem Lerntext"
    },
    "fehlvorstellungen": {
      "biot_vs_nusselt": {
        "ziel": "BIOT-H07",
        "text": "Biot-Zahl mit der Nußelt-Zahl verwechselt oder Größen des Fluids eingesetzt"
      },
      "biot_terms": {
        "ziel": "BIOT-H03",
        "text": "falsch zugeordnet, was die Biot-Zahl vergleicht"
      },
      "uniform_vs_steady": {
        "ziel": "BIOT-H04",
        "text": "„überall gleich warm“ mit „zeitlich konstant“ verwechselt"
      },
      "biot_direction": {
        "ziel": "BIOT-H04",
        "text": "kleine und große Biot-Zahl vertauscht"
      },
      "symmetric_cooling": {
        "ziel": "BIOT-H04",
        "text": "übersehen, dass das Temperaturprofil bei gleicher Kühlung auf beiden Seiten symmetrisch ist"
      },
      "conductivity_vs_surface": {
        "ziel": "BIOT-H04",
        "text": "angenommen, die Oberfläche eines guten Wärmeleiters werde schneller oder gleich schnell warm"
      },
      "insulation_blocks_heat": {
        "ziel": "BIOT-H04",
        "text": "angenommen, Dämmstoff nehme keine Wärme auf"
      },
      "characteristic_length": {
        "ziel": "BIOT-H05",
        "text": "falsche Länge in die Biot-Zahl eingesetzt"
      },
      "metal_always_uniform": {
        "ziel": "BIOT-H06",
        "text": "angenommen, Metall sei immer überall gleich warm"
      },
      "surface_as_body": {
        "ziel": "BIOT-H06",
        "text": "von der Oberfläche auf die Temperatur im ganzen Körper geschlossen"
      },
      "mass_or_area_only": {
        "ziel": "BIOT-H06",
        "text": "beim Abkühlen nur auf die Masse oder nur auf die Oberfläche geachtet"
      },
      "conductivity_sets_duration": {
        "ziel": "BIOT-H06",
        "text": "angenommen, die Wärmeleitfähigkeit bestimme auch bei kleiner Biot-Zahl die Dauer"
      },
      "end_temperature": {
        "ziel": "BIOT-H06",
        "text": "angenommen, die Endtemperatur hänge vom Material ab"
      },
      "model_limits": {
        "ziel": "BIOT-H14",
        "text": "Grenzen der Simulationen übersehen"
      }
    },
    "selbstcheck": {
      "explain": "Ich kann erklären, welche zwei Widerstände die Biot-Zahl vergleicht.",
      "terms": "Ich kann aus der Biot-Zahl vorhersagen, wie das Temperaturprofil im Körper aussieht.",
      "reasoning": "Ich kann entscheiden, ob mit überall gleicher Temperatur im Körper gerechnet werden darf.",
      "oral": "Ich kann die Abkühlzeit eines Körpers mit kleiner Biot-Zahl berechnen."
    }
  }
};
