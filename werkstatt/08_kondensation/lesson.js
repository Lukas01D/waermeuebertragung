window.WUE_TOPIC_DATA ||= {};
window.WUE_TOPIC_DATA["T08"] = {
  "lesson": {
    "id": "T08",
    "chapter": "08_kondensation",
    "track": "core",
    "title": "Kondensation und Verdampfung",
    "shortTitle": "Kondensation und Verdampfung",
    "number": 8,
    "markdown": "> **Text folgt.** Der Text zu „Überblick“ ist noch in Arbeit.\n\n> **Text folgt.** Die Begriffsliste ist noch in Arbeit."
  },
  "simulations": [
    {
      "model": "phasenwechsel",
      "name": "Erwärmen und Verdampfen",
      "shortName": "Phasenwechsel",
      "original": "Phase change and latent heat.txt",
      "subtitle": "Temperatur über der zugeführten Wärme",
      "source": "Beleg im Projekt",
      "python": "08_kondensation/phasenwechsel.py",
      "notebook": "08_kondensation/phasenwechsel.ipynb",
      "readingHint": "Im waagerechten Teil verdampft die Flüssigkeit bei gleicher Temperatur.",
      "intro": "So wird gerechnet: drei Wärmemengen nacheinander, Dampf um 40 K überhitzt.\n\n$$Q_1 = m \\cdot c_{p,\\mathrm{l}} \\cdot (T_\\mathrm{sat} - T_0)$$\n\n$$Q_2 = m \\cdot \\Delta H_\\mathrm{v}$$\n\n$$Q_3 = m \\cdot c_{p,\\mathrm{v}} \\cdot 40\\ \\mathrm{K}$$",
      "parameters": "| Regler | Bedeutung | Bereich | Standard |\n|---|---|---|---|\n| $m$ | Masse | 0,5 bis 5 kg | 1 kg |\n| $c_{p,\\mathrm{l}}$ | Wärmekapazität Flüssigkeit | 2 bis 6 $\\frac{\\mathrm{kJ}}{\\mathrm{kg}\\cdot\\mathrm{K}}$ | 4,2 $\\frac{\\mathrm{kJ}}{\\mathrm{kg}\\cdot\\mathrm{K}}$ |\n| $c_{p,\\mathrm{v}}$ | Wärmekapazität Dampf | 1 bis 3,5 $\\frac{\\mathrm{kJ}}{\\mathrm{kg}\\cdot\\mathrm{K}}$ | 2 $\\frac{\\mathrm{kJ}}{\\mathrm{kg}\\cdot\\mathrm{K}}$ |\n| $\\Delta H_\\mathrm{v}$ | Verdampfungsenthalpie | 1000 bis 3000 $\\frac{\\mathrm{kJ}}{\\mathrm{kg}}$ | 2257 $\\frac{\\mathrm{kJ}}{\\mathrm{kg}}$ |\n| $T_0$ | Starttemperatur | 0 bis 95 °C | 20 °C |\n| $T_\\mathrm{sat}$ | Siedetemperatur | 60 bis 120 °C | 100 °C |",
      "units": "| Zeichen | Größe | Einheit | Name im Code |\n|---|---|---|---|\n| $m$ | Masse | kg | `m` |\n| $c_{p,\\mathrm{l}}$ | Wärmekapazität Flüssigkeit | $\\frac{\\mathrm{kJ}}{\\mathrm{kg}\\cdot\\mathrm{K}}$ | `cp_liquid` |\n| $c_{p,\\mathrm{v}}$ | Wärmekapazität Dampf | $\\frac{\\mathrm{kJ}}{\\mathrm{kg}\\cdot\\mathrm{K}}$ | `cp_vapor` |\n| $\\Delta H_\\mathrm{v}$ | Verdampfungsenthalpie | $\\frac{\\mathrm{kJ}}{\\mathrm{kg}}$ | `L` |\n| $T_0$ | Starttemperatur | °C | `T0` |\n| $T_\\mathrm{sat}$ | Siedetemperatur | °C | `Tsat` |",
      "mathParts": [
        {
          "id": "PHA-M01",
          "markdown": "> **Text folgt.** Die Erklärung zum Rechenweg ist noch in Arbeit."
        }
      ],
      "math": "> **Text folgt.** Die Erklärung zum Rechenweg ist noch in Arbeit.",
      "experiments": [
        {
          "id": "PHA-EX01",
          "markdown": "### Versuch 1 · Warmes Wasser im Topf\n\n**Stell dir vor:** Nudelwasser, einmal kalt, einmal aus dem Wasserkocher; alles soll verdampfen.\n\n- **Simulation:** Phasenwechsel\n- **Das änderst du:** $T_0$: 20 → 80 °C\n- **Was vermutest du?** Wie viel der ganzen Wärme spart das Vorwärmen: ein Zehntel, die Hälfte oder drei Viertel?",
          "aufloesung": "| | Ausgangslage | Geändert |\n|---|---|---|\n| $T_0$ in °C | 20 | 80 |\n| Erwärmen in kJ | 336,0 | 84,0 |\n| Verdampfen in kJ | 2257 | 2257 |\n| Überhitzen in kJ | 80,0 | 80,0 |\n| zusammen in kJ | 2673 | 2421 |\n| Anteil Verdampfen in % | 84,4 | 93,2 |\n\n> **Text folgt.** Die Erklärung zu Versuch 1 ist noch in Arbeit.",
          "ausgangslagen": [
            {
              "model": "phasenwechsel",
              "parameters": {
                "m": 1.0,
                "cpl": 4.2,
                "cpv": 2.0,
                "dHv": 2257.0,
                "T0": 20.0,
                "Ts": 100.0
              }
            }
          ]
        },
        {
          "id": "PHA-EX02",
          "markdown": "### Versuch 2 · Eindampfen im Vakuum\n\n**Stell dir vor:** Lösung eindampfen, bei 1 bar und bei 0,2 bar.\n\n- **Simulation:** Phasenwechsel\n- **Das änderst du:** $\\Delta H_\\mathrm{v}$: 2257 → 2350 $\\frac{\\mathrm{kJ}}{\\mathrm{kg}}$; $T_\\mathrm{sat}$: 100 → 60 °C\n- **Was vermutest du?** Spart das Vakuum viel, wenig oder gar keine Wärme?",
          "aufloesung": "| | Ausgangslage | Geändert |\n|---|---|---|\n| $\\Delta H_\\mathrm{v}$ in $\\frac{\\mathrm{kJ}}{\\mathrm{kg}}$ | 2257 | 2350 |\n| $T_\\mathrm{sat}$ in °C | 100 | 60 |\n| Erwärmen in kJ | 336,0 | 168,0 |\n| Verdampfen in kJ | 2257 | 2350 |\n| Überhitzen in kJ | 80,0 | 80,0 |\n| zusammen in kJ | 2673 | 2598 |\n| Anteil Verdampfen in % | 84,4 | 90,5 |\n\n> **Text folgt.** Die Erklärung zu Versuch 2 ist noch in Arbeit.",
          "ausgangslagen": [
            {
              "model": "phasenwechsel",
              "parameters": {
                "m": 1.0,
                "cpl": 4.2,
                "cpv": 2.0,
                "dHv": 2257.0,
                "T0": 20.0,
                "Ts": 100.0
              }
            }
          ]
        }
      ]
    },
    {
      "model": "film",
      "name": "Kondensatfilm an der senkrechten Wand",
      "shortName": "Kondensatfilm",
      "original": "Laminar film condensation.txt",
      "subtitle": "1 m hohe Wand",
      "source": "Beleg im Projekt",
      "python": "08_kondensation/film.py",
      "notebook": "08_kondensation/film.ipynb",
      "readingHint": "Links siehst du die Dicke des Films, rechts den Wärmeübergangskoeffizienten an derselben Stelle.",
      "intro": "So wird gerechnet: Filmdicke als Potenz von x, daraus der Wärmeübergangskoeffizient.\n\n$$\\delta(x) = a \\cdot x^n$$\n\n$$\\alpha(x) = \\frac{\\lambda_\\mathrm{l}}{\\delta(x)}$$",
      "parameters": "| Regler | Bedeutung | Bereich | Standard |\n|---|---|---|---|\n| $a$ | Filmdicke am unteren Ende | 0,05 bis 0,3 mm | 0,2 mm |\n| $n$ | Exponent | 0,1 bis 0,5 | 0,25 |\n| $\\lambda_\\mathrm{l}$ | Wärmeleitfähigkeit des Kondensats | 0,2 bis 1 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ | 0,6 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ |",
      "units": "| Zeichen | Größe | Einheit | Name im Code |\n|---|---|---|---|\n| $a$ | Filmdicke am unteren Ende | mm | `A` |\n| $n$ | Exponent | ohne Einheit | `n` |\n| $\\lambda_\\mathrm{l}$ | Wärmeleitfähigkeit des Kondensats | $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ | `lam` |",
      "mathParts": [
        {
          "id": "PHA-M02",
          "markdown": "> **Text folgt.** Die Erklärung zum Rechenweg ist noch in Arbeit."
        }
      ],
      "math": "> **Text folgt.** Die Erklärung zum Rechenweg ist noch in Arbeit.",
      "experiments": [
        {
          "id": "PHA-EX03",
          "markdown": "### Versuch 3 · Oben oder unten?\n\n**Stell dir vor:** Dampf an einer senkrechten kalten Wand.\n\n- **Simulation:** Kondensatfilm\n- **Das änderst du:** nichts, nur ablesen\n- **Was vermutest du?** Wo ist α am größten? Ist der Film viermal so weit unten auch viermal so dick?",
          "aufloesung": "| | Ausgangslage |\n|---|---|\n| Filmdicke bei 5 cm in mm | 0,095 |\n| Filmdicke bei 1 m in mm | 0,200 |\n| α bei 5 cm in $\\frac{\\mathrm{kW}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ | 6,34 |\n| α bei 1 m in $\\frac{\\mathrm{kW}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ | 3,00 |\n\n> **Text folgt.** Die Erklärung zu Versuch 3 ist noch in Arbeit.",
          "ausgangslagen": [
            {
              "model": "film",
              "parameters": {
                "A": 0.2,
                "n": 0.25,
                "lam": 0.6
              }
            }
          ]
        },
        {
          "id": "PHA-EX04",
          "markdown": "### Versuch 4 · Kältere Wand\n\n**Stell dir vor:** Wand stärker gekühlt, Temperaturdifferenz doppelt.\n\n- **Simulation:** Kondensatfilm\n- **Das änderst du:** $a$: 0,2 → 0,24 mm\n- **Was vermutest du?** Verdoppelt sich der Wärmestrom?",
          "aufloesung": "| | Ausgangslage | Geändert |\n|---|---|---|\n| $a$ in mm | 0,2 | 0,24 |\n| Filmdicke bei 5 cm in mm | 0,095 | 0,113 |\n| Filmdicke bei 1 m in mm | 0,200 | 0,240 |\n| α bei 5 cm in $\\frac{\\mathrm{kW}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ | 6,34 | 5,29 |\n| α bei 1 m in $\\frac{\\mathrm{kW}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ | 3,00 | 2,50 |\n\n> **Text folgt.** Die Erklärung zu Versuch 4 ist noch in Arbeit.",
          "ausgangslagen": [
            {
              "model": "film",
              "parameters": {
                "A": 0.2,
                "n": 0.25,
                "lam": 0.6
              }
            }
          ]
        }
      ]
    },
    {
      "model": "siedekurve",
      "name": "Siedekurve",
      "shortName": "Siedekurve",
      "original": "Boiling curve.txt",
      "subtitle": "Schema",
      "source": "Beleg im Projekt",
      "python": "08_kondensation/siedekurve.py",
      "notebook": "08_kondensation/siedekurve.ipynb",
      "readingHint": "Die Kurve ist ein Schema, nur ihre Form zählt, nicht die Zahlenwerte.",
      "intro": "So wird gerechnet: vier einfache Kurvenstücke, kein Stoffmodell.\n\n$$\\dot q = \\alpha \\cdot (T_\\mathrm{W} - T_\\mathrm{sat})$$\n\n$$\\Delta T = T_\\mathrm{W} - T_\\mathrm{sat}$$",
      "parameters": "| Regler | Bedeutung | Bereich | Standard |\n|---|---|---|---|\n| $\\Delta T$ | Überhitzung der Wand | 0 bis 220 K | 50 K |",
      "units": "| Zeichen | Größe | Einheit | Name im Code |\n|---|---|---|---|\n| $\\Delta T$ | Überhitzung der Wand | K | `selected_dT` |",
      "mathParts": [
        {
          "id": "PHA-M03",
          "markdown": "> **Text folgt.** Die Erklärung zum Rechenweg ist noch in Arbeit."
        }
      ],
      "math": "> **Text folgt.** Die Erklärung zum Rechenweg ist noch in Arbeit.",
      "experiments": [
        {
          "id": "PHA-EX05",
          "markdown": "### Versuch 5 · Heißere Wand\n\n**Stell dir vor:** Heizfläche im Wasserbad wird heißer.\n\n- **Simulation:** Siedekurve\n- **Das änderst du:** (1) $\\Delta T$ = 110 K; (2) $\\Delta T$ = 220 K\n- **Was vermutest du?** Wird bei 110 K mehr, weniger oder gleich viel Wärme übertragen wie bei 60 K? Und bei 220 K?",
          "aufloesung": "| | Ausgangslage | Geändert 1 | Geändert 2 |\n|---|---|---|---|\n| $\\Delta T$ in K | 60 | 110 | 220 |\n| Wert an deinem Punkt (Schema) | 96,0 | 96,0 | 82,0 |\n| höchster Wert (Schema) | 152,0 | 152,0 | 152,0 |\n\n> **Text folgt.** Die Erklärung zu Versuch 5 ist noch in Arbeit.",
          "ausgangslagen": [
            {
              "model": "siedekurve",
              "parameters": {
                "dT": 60.0
              }
            }
          ]
        },
        {
          "id": "PHA-EX06",
          "markdown": "### Versuch 6 · Über den höchsten Punkt\n\n**Stell dir vor:** Die Heizfläche wird heißer als am höchsten Punkt der Kurve.\n\n- **Simulation:** Siedekurve\n- **Das änderst du:** $\\Delta T$: 70 → 140 K\n- **Was vermutest du?** Doppelte Überhitzung: doppelte, gleiche oder kleinere Wärmestromdichte?",
          "aufloesung": "| | Ausgangslage | Geändert |\n|---|---|---|\n| $\\Delta T$ in K | 70 | 140 |\n| Wert an deinem Punkt (Schema) | 152,0 | 54,0 |\n| höchster Wert (Schema) | 152,0 | 152,0 |\n\n> **Text folgt.** Die Erklärung zu Versuch 6 ist noch in Arbeit.",
          "ausgangslagen": [
            {
              "model": "siedekurve",
              "parameters": {
                "dT": 70.0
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
        "id": "PHA-A01",
        "titel": "Wasserkocher ohne Abschaltung",
        "source": "Beleg im Projekt",
        "bild": {
          "src": "08_kondensation/abbildungen/aufgabe_wasserkocher.svg",
          "alt": "Links ein Wasserkocher mit 1,5 Kilogramm Wasser, der mit 2 Kilowatt heizt; rechts ein leeres Diagramm für die Temperatur über der Zeit, an der Achse markiert sind 20 Grad Celsius und 100 Grad Celsius."
        },
        "text": "Stell dir einen Wasserkocher vor, dessen Abschaltung defekt ist. Er heizt weiter, bis kein Wasser mehr da ist. Das rechnest du nur, bitte nicht ausprobieren.\n\n**Gegeben:**\n\n- Wasser: $m$ = 1,5 kg, zu Beginn $T_0$ = 20 °C, $c_p$ = 4,2 $\\frac{\\mathrm{kJ}}{\\mathrm{kg}\\cdot\\mathrm{K}}$\n- Siedetemperatur: $T_\\mathrm{sat}$ = 100 °C, Verdampfungsenthalpie: $\\Delta H_\\mathrm{v}$ = 2257 $\\frac{\\mathrm{kJ}}{\\mathrm{kg}}$\n- Heizleistung: 2 kW, zeitlich konstant; sie geht ganz in das Wasser\n\na) Wie lange dauert es, bis das Wasser siedet?\nb) Wie lange dauert es danach noch, bis alles Wasser verdampft ist? Prüfe deine beiden Wärmemengen in der Simulation „Phasenwechsel“ mit $m$ = 1,5 kg und sonst Standardwerten nach.\nc) Zeichne die Temperatur des Wassers über der Zeit, vom Einschalten bis zum letzten Tropfen, und beschreibe den Verlauf. Jemand sagt dazu: „Beim Sieden bleibt die Temperatur gleich, also nimmt das Wasser keine Energie mehr auf.“ Was antwortest du?",
        "denkanstoss": "Rechne erst die beiden Wärmemengen getrennt aus. In welcher davon kommt eine Temperaturdifferenz vor, in welcher nicht? 1 kW ist 1 $\\frac{\\mathrm{kJ}}{\\mathrm{s}}$. Die Simulation zeigt noch eine dritte Wärmemenge für das Überhitzen des Dampfs, die brauchst du hier nicht.",
        "musterantwort": "a) Zum Erwärmen braucht das Wasser $Q = m \\cdot c_p \\cdot (T_\\mathrm{sat} - T_0) = 1{,}5 \\cdot 4{,}2 \\cdot 80\\ \\mathrm{kJ}$ = 504 kJ. Mit 2 kW dauert das 252 s, also 4,2 Minuten.\nb) Zum Verdampfen braucht es $Q = m \\cdot \\Delta H_\\mathrm{v} = 1{,}5 \\cdot 2257\\ \\mathrm{kJ}$ = 3386 kJ. Das dauert 1693 s, also noch einmal 28,2 Minuten. Die Simulation zeigt dieselben Wärmemengen: 504 kJ und 3386 kJ.\nc) Die Temperatur steigt in gut 4 Minuten gleichmäßig von 20 °C auf 100 °C. Danach bleibt sie 28 Minuten lang bei 100 °C, bis das Wasser verdampft ist. Die Aussage stimmt nicht: Auch beim Sieden nimmt das Wasser in jeder Sekunde 2 kJ auf. Diese Wärme macht es nicht wärmer, sie macht aus Flüssigkeit Dampf. Für das Verdampfen braucht das Wasser hier 6,7-mal so viel Wärme wie für das Erwärmen.\nIn Wirklichkeit dauert beides etwas länger, weil der Wasserkocher auch Wärme an die Luft abgibt.",
        "checkliste": [
          "Ich habe für das Erwärmen 504 kJ und etwa 4,2 Minuten berechnet.",
          "Ich habe das Verdampfen mit $m \\cdot \\Delta H_\\mathrm{v}$ berechnet, ohne Temperaturdifferenz, und 3386 kJ und etwa 28 Minuten erhalten.",
          "Ich habe kJ und kW richtig verrechnet: Wärmemenge geteilt durch Leistung ergibt die Zeit in Sekunden.",
          "Ich habe beide Wärmemengen in der Simulation „Phasenwechsel“ nachgeprüft.",
          "Ich habe die Temperatur erst ansteigend und dann waagerecht bei 100 °C gezeichnet. Das waagerechte Stück ist viel länger.",
          "Ich habe erklärt, dass das Wasser beim Sieden weiter Wärme aufnimmt und sie für den Phasenwechsel gebraucht wird."
        ]
      },
      {
        "id": "PHA-A02",
        "titel": "Hilft eine höhere Herdstufe?",
        "source": "Beleg im Projekt",
        "bild": {
          "src": "08_kondensation/abbildungen/aufgabe_nudeltopf.svg",
          "alt": "Topf mit siedendem Wasser und Nudeln im Schnitt, Boden 30 Zentimeter breit; ein Pfeil zeigt den Wärmestrom vom Topfboden an das Wasser, erst 1 Kilowatt, dann 2 Kilowatt; Dampf, Wasser und Topfboden sind mit einer Temperatur mit Fragezeichen beschriftet."
        },
        "text": "Stell dir einen Topf vor, in dem schon das Nudelwasser siedet. Jemand stellt den Herd eine Stufe höher, damit die Nudeln schneller gar werden.\n\n**Gegeben:**\n\n- Wasser: $T_\\mathrm{sat}$ = 100 °C, $\\Delta H_\\mathrm{v}$ = 2257 $\\frac{\\mathrm{kJ}}{\\mathrm{kg}}$\n- Wärmestrom vom Topfboden an das Wasser: vorher 1 kW, danach 2 kW\n- Topfboden: Durchmesser 30 cm\n- der ganze Wärmestrom geht in das Verdampfen\n- kritische Wärmestromdichte von Wasser bei Umgebungsdruck: etwa 1260 $\\frac{\\mathrm{kW}}{\\mathrm{m}^2}$\n\na) Wie viel Wasser verdampft je Stunde, vorher und danach?\nb) Werden die Nudeln schneller gar? Überlege, was durch die höhere Stufe wärmer wird: das Wasser, der Dampf oder der Topfboden.\nc) Berechne die Wärmestromdichte am Topfboden für beide Stufen und vergleiche sie mit der kritischen. Wo auf der Siedekurve liegt der Topf, und was heißt das für ihn?",
        "denkanstoss": "Die Nudeln liegen im Wasser. Wovon hängt die Temperatur von siedendem Wasser ab, und wovon nicht? Für c) hilft das Diagramm der Simulation „Siedekurve“: Suche den höchsten Punkt und überlege, wie weit der Topf davon entfernt ist.",
        "musterantwort": "a) Der Massenstrom des Dampfs ist $\\dot m = \\frac{\\dot Q}{\\Delta H_\\mathrm{v}}$. Mit 1 kW sind das 0,00044 $\\frac{\\mathrm{kg}}{\\mathrm{s}}$, also 1,6 $\\frac{\\mathrm{kg}}{\\mathrm{h}}$. Mit 2 kW ist es das Doppelte, 3,2 $\\frac{\\mathrm{kg}}{\\mathrm{h}}$.\nb) Nein. Die Siedetemperatur hängt vom Druck ab, nicht von der Herdstufe. Das Wasser bleibt also bei 100 °C, der Dampf auch. Die Nudeln liegen in gleich warmem Wasser, es verdampft nur mehr davon. Wärmer wird der Topfboden: Damit mehr Wärme übertragen wird, muss die Überhitzung $T_\\mathrm{W} - T_\\mathrm{sat}$ größer werden. Sie verdoppelt sich aber nicht, weil mehr Blasen entstehen und $\\alpha$ größer wird.\nc) Der Topfboden hat $A = \\frac{\\pi}{4} \\cdot (0{,}30\\ \\mathrm{m})^2$ = 0,0707 $\\mathrm{m}^2$. Die Wärmestromdichte ist vorher 14 $\\frac{\\mathrm{kW}}{\\mathrm{m}^2}$ und danach 28 $\\frac{\\mathrm{kW}}{\\mathrm{m}^2}$. Das sind nur etwa 1 % und 2 % der kritischen. Der Topf liegt weit links vom höchsten Punkt der Siedekurve. Dort wird mit heißerem Boden mehr Wärme übertragen, und ein geschlossener Dampffilm entsteht nicht.",
        "checkliste": [
          "Ich habe die Dampfmenge aus Wärmestrom und Verdampfungsenthalpie berechnet, nicht geschätzt: etwa 1,6 $\\frac{\\mathrm{kg}}{\\mathrm{h}}$ und 3,2 $\\frac{\\mathrm{kg}}{\\mathrm{h}}$.",
          "Ich habe kW in $\\frac{\\mathrm{kJ}}{\\mathrm{s}}$ und Sekunden in Stunden umgerechnet.",
          "Ich habe begründet, dass Wasser und Dampf bei 100 °C bleiben und die Nudeln deshalb nicht schneller gar werden.",
          "Ich habe erklärt, dass nur der Topfboden etwas wärmer wird.",
          "Ich habe die Wärmestromdichten (etwa 14 $\\frac{\\mathrm{kW}}{\\mathrm{m}^2}$ und 28 $\\frac{\\mathrm{kW}}{\\mathrm{m}^2}$) mit der kritischen verglichen und den Topf weit links vom höchsten Punkt eingeordnet."
        ]
      },
      {
        "id": "PHA-A03",
        "titel": "Eine hohe Wand oder vier niedrige?",
        "source": "Beleg im Projekt",
        "bild": {
          "src": "08_kondensation/abbildungen/aufgabe_hohe_niedrige_wand.svg",
          "alt": "Zwei Entwürfe von vorn gesehen, im selben Maßstab: eine Wand mit 2 Meter Höhe und vier Wände mit je 0,5 Meter Höhe, alle 1,5 Meter breit; das Kondensat läuft an jeder Wand für sich ab, Dampf 100 Grad Celsius, Wände 70 Grad Celsius."
        },
        "text": "Stell dir einen Kondensator vor, für den es zwei Entwürfe gibt: eine hohe senkrechte Wand oder vier niedrige nebeneinander. Die Fläche ist in beiden Fällen gleich.\n\n**Gegeben:**\n\n- Entwurf 1: eine Wand, Höhe 2 m, Breite 1,5 m\n- Entwurf 2: vier Wände, jede mit Höhe 0,5 m und Breite 1,5 m; das Kondensat läuft an jeder Wand für sich ab\n- reiner Wasserdampf mit $T_\\mathrm{sat}$ = 100 °C, Wand mit $T_\\mathrm{W}$ = 70 °C, $\\Delta H_\\mathrm{v}$ = 2257 $\\frac{\\mathrm{kJ}}{\\mathrm{kg}}$\n- Kondensat: $\\lambda_\\mathrm{l}$ = 0,673 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$, $\\rho_\\mathrm{l}$ = 969 $\\frac{\\mathrm{kg}}{\\mathrm{m}^3}$, $\\eta_\\mathrm{l}$ = $3{,}31 \\cdot 10^{-4}$ $\\mathrm{Pa}\\cdot\\mathrm{s}$; Dampf: $\\rho_\\mathrm{v}$ = 0,596 $\\frac{\\mathrm{kg}}{\\mathrm{m}^3}$\n- Erdbeschleunigung: $g$ = 9,81 $\\frac{\\mathrm{m}}{\\mathrm{s}^2}$\n\nMit $\\mathrm{Nu} = \\frac{\\alpha \\cdot L}{\\lambda_\\mathrm{l}}$ bekommst du das mittlere $\\alpha$ an einer Wand der Höhe $L$. Für einen glatten Film gilt:\n\n$$\\mathrm{Nu} = 0{,}943 \\cdot \\left[\\frac{\\rho_\\mathrm{l} \\cdot g \\cdot (\\rho_\\mathrm{l} - \\rho_\\mathrm{v}) \\cdot \\Delta H_\\mathrm{v} \\cdot L^3}{\\eta_\\mathrm{l} \\cdot \\lambda_\\mathrm{l} \\cdot (T_\\mathrm{sat} - T_\\mathrm{W})}\\right]^{1/4}$$\n\na) Berechne für beide Entwürfe das mittlere $\\alpha$ und den gesamten Wärmestrom.\nb) Erkläre mit dem Kondensatfilm, warum das Ergebnis verschieden ist, obwohl die Fläche gleich ist.\nc) Welche Annahme der Wasserhauttheorie ist bei der hohen Wand am ehesten verletzt? Ist das wirkliche $\\alpha$ dann eher größer oder kleiner als dein berechnetes?",
        "denkanstoss": "Setze $\\Delta H_\\mathrm{v}$ in $\\frac{\\mathrm{J}}{\\mathrm{kg}}$ ein. Für das zweite $\\alpha$ musst du nicht alles neu rechnen: Was in der Gleichung ist anders als bei der hohen Wand? Für c) hilft ein Bild: Regenwasser läuft an einer hohen Fensterscheibe herunter. Bleibt die Oberfläche bis unten glatt?",
        "musterantwort": "a) Für die hohe Wand mit $L$ = 2 m ergibt die Gleichung $\\mathrm{Nu}$ = 11.842. Daraus folgt $\\alpha = \\frac{\\mathrm{Nu} \\cdot \\lambda_\\mathrm{l}}{L}$, also etwa 3985 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$. $\\mathrm{Nu}$ wächst mit $L^{3/4}$, und für $\\alpha$ teilst du durch $L$. Deshalb gilt $\\alpha \\sim L^{-1/4}$: Bei einem Viertel der Höhe ist $\\alpha$ um den Faktor $4^{1/4}$ = 1,414 größer, also etwa 5636 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$. Die Fläche ist jeweils 3 $\\mathrm{m}^2$. Mit $\\dot Q = \\alpha \\cdot A \\cdot (T_\\mathrm{sat} - T_\\mathrm{W})$ überträgt die hohe Wand etwa 359 kW, die vier niedrigen zusammen etwa 507 kW.\nb) Der Film ist oben dünn und wird nach unten dicker, weil überall neuer Dampf kondensiert. Durch einen dicken Film wird Wärme schlechter geleitet, deshalb ist $\\alpha$ unten kleiner. An jeder niedrigen Wand beginnt der Film wieder neu und dünn. Im Mittel ist er dort dünner und $\\alpha$ größer.\nc) Am ehesten verletzt ist die Annahme, dass der Film glatt und laminar strömt. An der hohen Wand wird er nach unten dicker und schneller und bekommt Wellen. Die Wellen mischen den Film und verbessern den Wärmeübergang. An noch höheren Wänden wird der Film sogar turbulent und mischt sich noch stärker. Das wirkliche $\\alpha$ ist deshalb eher größer als berechnet. Das gilt auch an den niedrigen Wänden, an der hohen aber stärker. Der Vorteil der niedrigen Wände wird dadurch kleiner, bleibt aber.",
        "checkliste": [
          "Ich habe für $L$ die Höhe eingesetzt, 2 m und 0,5 m, nicht die Breite.",
          "Ich habe $\\Delta H_\\mathrm{v}$ in $\\frac{\\mathrm{J}}{\\mathrm{kg}}$ eingesetzt.",
          "Ich habe für $\\alpha$ etwa 3985 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ und 5636 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ berechnet und daraus etwa 359 kW und 507 kW. Kleine Abweichungen kommen vom Runden.",
          "Ich habe den Unterschied mit der Filmdicke begründet: An jeder niedrigen Wand beginnt der Film wieder dünn.",
          "Ich habe die Annahme „glatter, laminarer Film“ in Frage gestellt und gesagt, dass Wellen oder Turbulenz das wirkliche $\\alpha$ größer machen."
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
      "overview": "Kondensation und Verdampfung auf einen Blick",
      "lernziele": "Lernziele",
      "grundlagen": "Grundlagen",
      "problem": "Physikalisches Problem",
      "copilot": "Was die Simulationen machen",
      "ergebnisse": "So liest du die Ergebnisse",
      "vertiefung": "Vertiefung: Wärme speichern mit Phasenwechsel",
      "kernaussagen": "Kernaussagen"
    },
    "thema": {
      "nummer": 8,
      "titel": "Kondensation und Verdampfung",
      "kurz": "Kondensation und Verdampfung"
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
      "temperature_as_energy": {
        "ziel": "PHA-H03",
        "text": "aus gleichbleibender Temperatur geschlossen, dass keine Energie übertragen wird"
      },
      "boiling_heat_lost": {
        "ziel": "PHA-H03",
        "text": "angenommen, beim Sieden gehe die zugeführte Wärme verloren"
      },
      "sensible_for_latent": {
        "ziel": "PHA-H03",
        "text": "Phasenwechsel mit c_p und Temperaturdifferenz statt mit der Verdampfungsenthalpie gerechnet"
      },
      "latent_times_delta_t": {
        "ziel": "PHA-H03",
        "text": "Verdampfungsenthalpie zusätzlich mit einer Temperaturdifferenz multipliziert"
      },
      "latent_sets_rate": {
        "ziel": "PHA-H04",
        "text": "aus gleicher Verdampfungsenthalpie auf gleichen Wärmestrom geschlossen"
      },
      "delta_t_only": {
        "ziel": "PHA-H05",
        "text": "nur auf die Temperaturdifferenz geachtet und den Wärmeübergangskoeffizienten übersehen"
      },
      "thicker_film": {
        "ziel": "PHA-H05",
        "text": "angenommen, mehr Kondensat an der Wand verbessere den Wärmeübergang"
      },
      "film_speed": {
        "ziel": "PHA-H05",
        "text": "angenommen, ein schnellerer Film verbessere den Wärmeübergang, auch wenn er dicker ist"
      },
      "nusselt_assumptions": {
        "ziel": "PHA-H05",
        "text": "Annahmen der Nußelt'schen Wasserhauttheorie nicht erkannt"
      },
      "wall_vs_saturation": {
        "ziel": "PHA-H06",
        "text": "Temperatur der Heizfläche mit der Siedetemperatur verwechselt"
      },
      "hotter_wall_more_heat": {
        "ziel": "PHA-H07",
        "text": "angenommen, Wandtemperatur und Wärmestromdichte stiegen beim Sieden immer gemeinsam"
      },
      "critical_heat_flux": {
        "ziel": "PHA-H07",
        "text": "den höchsten Punkt der Siedekurve für einen Wert gehalten, der sich hält"
      },
      "vapour_blocks_heat": {
        "ziel": "PHA-H07",
        "text": "angenommen, durch Dampf werde gar keine Wärme übertragen"
      },
      "given_power": {
        "ziel": "PHA-H07",
        "text": "übersehen, dass die vorgegebene Heizleistung weiter zugeführt wird"
      },
      "model_limits": {
        "ziel": "PHA-H13",
        "text": "Grenzen der Simulationen übersehen"
      }
    },
    "selbstcheck": {
      "explain": "Ich kann erklären, warum die Temperatur beim Verdampfen und Kondensieren gleich bleibt, und die nötige Wärme berechnen.",
      "terms": "Ich kann die Annahmen der Nußelt'schen Wasserhauttheorie nennen und begründen, wie die Filmdicke den Wärmeübergang bestimmt.",
      "reasoning": "Ich kann die Siedekurve lesen: Bereiche, kritische Wärmestromdichte, Leidenfrost-Punkt.",
      "oral": "Ich kann vorhersagen, was passiert, wenn die kritische Wärmestromdichte überschritten wird."
    }
  }
};
