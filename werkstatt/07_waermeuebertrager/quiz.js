window.WUE_TOPIC_DATA["T07"].quiz = {
  "questions": [
    {
      "id": "HEX-Q01",
      "kind": "Verstehen",
      "source": "Beleg im Projekt",
      "bild": {
        "src": "07_waermeuebertrager/abbildungen/quiz_profile.svg",
        "alt": "Vier Diagramme A bis D, Temperatur über der Fläche, je eine Kurve für Öl und eine für Wasser. A: Öl fällt, Wasser steigt, die Kurven nähern sich an. B: Öl fällt, Wasser steigt, die Kurven kreuzen sich. C: Beide Kurven fallen, Öl liegt überall über Wasser. D: Öl verläuft waagerecht, Wasser steigt."
      },
      "nachlesen": [
        "HEX-H03",
        "HEX-EX06"
      ],
      "text": "Stell dir ein Doppelrohr vor: Heißes Öl erwärmt Wasser, keines der beiden siedet oder kondensiert. Die Skizzen zeigen die Temperatur beider Ströme entlang der Fläche. Welche passt zum Gegenstrom?",
      "options": [
        "Skizze A",
        "Skizze B",
        "Skizze C",
        "Skizze D"
      ],
      "why": [
        "Hier treten beide Ströme links ein: Das Öl wird nach rechts kälter, das Wasser nach rechts wärmer, und die Kurven nähern sich an. Das ist Gleichstrom.",
        "Rechts vom Schnittpunkt wäre das Wasser wärmer als das Öl und würde sich trotzdem weiter erwärmen. Das ist bei keiner Stromführung möglich: Wärme wird nur vom wärmeren auf den kälteren Strom übertragen.",
        "Das Öl tritt links ein und wird nach rechts kälter. Das Wasser tritt rechts ein und wird nach links wärmer. Deshalb fallen beide Kurven nach rechts, und das Öl ist an jeder Stelle wärmer als das Wasser. In Versuch 6 tritt das Öl rechts ein, dort steigen beide Kurven. Nachlesen: Grundlagen (Gleichstrom, Gegenstrom, Kreuzstrom); Versuch 6.",
        "Das Öl gibt hier Wärme ab und bleibt trotzdem überall gleich warm. Das geht nur, wenn es kondensiert, und das ist hier ausgeschlossen."
      ],
      "correct": 2,
      "fehlvorstellungen": [
        "flow_arrangement",
        "curves_cross",
        null,
        "phase_change_profile"
      ]
    },
    {
      "id": "HEX-Q02",
      "kind": "Anwenden",
      "source": "Beleg im Projekt",
      "nachlesen": [
        "HEX-H04",
        "HEX-EX01"
      ],
      "bild": {
        "src": "07_waermeuebertrager/abbildungen/quiz_kuehlwasser.svg",
        "alt": "Zwei gleiche Ölkühler nebeneinander, oben strömt Öl, unten Wasser. Links einfacher Massenstrom des Wassers: Eintritt 15 Grad Celsius, Austritt 30 Grad Celsius. Rechts doppelter Massenstrom: Eintritt 15 Grad Celsius, Austritt 23 Grad Celsius."
      },
      "text": "Stell dir einen Ölkühler vor: Das Kühlwasser tritt mit 15 °C ein und mit 30 °C aus. Du verdoppelst seinen Massenstrom, jetzt tritt es nur noch mit 23 °C aus. Wie ändert sich der Wärmestrom vom Öl an das Wasser?",
      "options": [
        "Er sinkt um etwa 47 %.",
        "Er bleibt gleich.",
        "Er steigt um etwa 7 %.",
        "Er verdoppelt sich."
      ],
      "why": [
        "Das ist nur die Änderung der Erwärmung: 8 K statt 15 K. Der doppelte Massenstrom fehlt. Die Austrittstemperatur allein sagt nichts über den Wärmestrom.",
        "Dann müsste sich das Wasser bei doppeltem Massenstrom genau halb so stark erwärmen, also um 7,5 K. Es sind aber 8 K. Das Wasser ist im Mittel kälter als vorher, die Temperaturdifferenz zum Öl größer.",
        "Der Wärmestrom ist Massenstrom mal $c_p$ mal Erwärmung des Wassers. Der Massenstrom ist doppelt so groß, die Erwärmung sinkt von 15 K auf 8 K: $2 \\cdot 8/15 \\approx 1{,}07$. Nachlesen: Grundlagen (Energiebilanz der beiden Ströme); Versuch 1.",
        "Das wäre so, wenn sich das Wasser weiter um 15 K erwärmen würde. Es erwärmt sich aber nur noch um 8 K. In der Bilanz zählen Massenstrom und Temperaturänderung zusammen."
      ],
      "correct": 2,
      "fehlvorstellungen": [
        "outlet_temperature_as_heat",
        "balance_incomplete",
        null,
        "balance_incomplete"
      ]
    },
    {
      "id": "HEX-Q03",
      "kind": "Verstehen",
      "source": "Beleg im Projekt",
      "nachlesen": [
        "HEX-H05"
      ],
      "text": "Stell dir einen Ölkühler im Gegenstrom vor. Für $\\Delta T_{\\ln}$ brauchst du die Temperaturdifferenz an beiden Enden. Welche Differenz wirkt an dem Ende, an dem das Öl eintritt?",
      "options": [
        "Öl am Eintritt minus Wasser am Eintritt",
        "Öl am Eintritt minus Wasser am Austritt",
        "Öl am Eintritt minus Öl am Austritt",
        "Öl im Mittel minus Wasser im Mittel"
      ],
      "why": [
        "Das gilt im Gleichstrom, dort treten beide Ströme am selben Ende ein. Im Gegenstrom liegen die beiden Eintritte an entgegengesetzten Enden.",
        "Im Gegenstrom tritt das Wasser dort aus, wo das Öl eintritt. Am anderen Ende gilt Öl am Austritt minus Wasser am Eintritt. Welche der beiden Differenzen du $\\Delta T_1$ nennst, ist egal: $\\Delta T_{\\ln}$ bleibt gleich. Nachlesen: Grundlagen (Die mittlere logarithmische Temperaturdifferenz).",
        "Das ist die Abkühlung des Öls, sie gehört in die Energiebilanz. Angetrieben wird die Wärmeübertragung vom Unterschied zwischen Öl und Wasser an derselben Stelle.",
        "Mittelwerte gehören zu keinem der beiden Enden. Für $\\Delta T_{\\ln}$ brauchst du die Differenz an jedem Ende einzeln."
      ],
      "correct": 1,
      "fehlvorstellungen": [
        "ends_mispaired",
        null,
        "wrong_delta_t",
        "arithmetic_mean"
      ]
    },
    {
      "id": "HEX-Q04",
      "kind": "Vorhersagen",
      "source": "Beleg im Projekt",
      "nachlesen": [
        "HEX-H05"
      ],
      "bild": {
        "src": "07_waermeuebertrager/abbildungen/quiz_enden.svg",
        "alt": "Wärmeübertrager im Gleichstrom von der Seite, heißer und kalter Strom laufen nach rechts. Am linken Ende ist eine Temperaturdifferenz von 60 Kelvin eingezeichnet, am rechten Ende eine von 15 Kelvin, dazwischen nichts."
      },
      "text": "Stell dir vor, du berechnest die Fläche eines Wärmeübertragers im Gleichstrom. An den Enden betragen die Temperaturdifferenzen 60 K und 15 K. Statt $\\Delta T_{\\ln}$ nimmst du den Mittelwert 37,5 K. Was passiert mit der berechneten Fläche?",
      "options": [
        "Sie wird zu klein, weil der Mittelwert hier größer ist als $\\Delta T_{\\ln}$.",
        "Sie stimmt, weil der Mittelwert beide Enden gleich berücksichtigt.",
        "Sie wird zu groß, weil mehr Temperaturdifferenz mehr Fläche braucht.",
        "Das hängt von $k$ ab, weil ein großes $k$ den Unterschied ausgleicht."
      ],
      "why": [
        "$\\Delta T_{\\ln}$ ist hier $\\frac{60\\ \\mathrm{K} - 15\\ \\mathrm{K}}{\\ln(60/15)}$ = 32,5 K. Die Fläche ist $A = \\frac{\\dot Q}{k \\cdot \\Delta T_{\\ln}}$. Mit 37,5 K kommt sie etwa 13 % zu klein heraus. Nachlesen: Grundlagen (Die mittlere logarithmische Temperaturdifferenz).",
        "Die Temperaturdifferenz sinkt entlang der Fläche nicht gleichmäßig, sondern am Eintritt schneller als am Austritt. Auf dem größeren Teil der Fläche liegt sie deshalb unter 37,5 K.",
        "Es ist umgekehrt: Bei gleichem Wärmestrom und gleichem $k$ reicht für eine größere mittlere Temperaturdifferenz eine kleinere Fläche.",
        "$k$ steht in beiden Rechnungen und kürzt sich im Vergleich heraus. Das Verhältnis der Flächen ist 32,5 K zu 37,5 K, für jedes $k$."
      ],
      "correct": 0,
      "fehlvorstellungen": [
        null,
        "arithmetic_mean",
        "area_relation",
        "area_relation"
      ]
    },
    {
      "id": "HEX-Q05",
      "kind": "Vorhersagen",
      "source": "Beleg im Projekt",
      "nachlesen": [
        "HEX-H06",
        "HEX-H05"
      ],
      "bild": {
        "src": "07_waermeuebertrager/abbildungen/quiz_zwei_rohre.svg",
        "alt": "Zwei Doppelrohre, Öl außen, Wasser innen. In beiden strömt das Öl nach rechts, von 90 auf 50 Grad Celsius. Oben, im Gleichstrom, strömt auch das Wasser nach rechts, von 15 auf 40 Grad Celsius. Unten, im Gegenstrom, strömt das Wasser nach links, von 15 auf 40 Grad Celsius. Die Längen sind nicht maßstäblich."
      },
      "text": "Stell dir vor, du planst einen Ölkühler. Das Öl soll von 90 °C auf 50 °C abkühlen, das Wasser erwärmt sich dabei von 15 °C auf 40 °C. Wärmestrom und $k$ sind für beide Stromführungen gleich: Welche braucht weniger Fläche?",
      "options": [
        "Gleichstrom, weil dort die Temperaturdifferenz am Eintritt am größten ist.",
        "Beide gleich viel, weil im Mittel dieselbe Temperaturdifferenz wirkt.",
        "Das lässt sich nicht sagen, weil die beiden Massenströme nicht bekannt sind.",
        "Gegenstrom, weil dort die mittlere Temperaturdifferenz größer ist."
      ],
      "why": [
        "Am Eintritt stimmt das: 75 K. Bis zum Austritt sinkt die Differenz aber auf 10 K. Für die Fläche zählt der passende Mittelwert $\\Delta T_{\\ln}$, und der ist im Gleichstrom kleiner.",
        "Gleich ist nur der einfache Mittelwert der beiden Enden, 42,5 K. $\\Delta T_{\\ln}$ beträgt im Gleichstrom etwa 32 K, im Gegenstrom etwa 42 K.",
        "Die Fläche folgt aus $A = \\frac{\\dot Q}{k \\cdot \\Delta T_{\\ln}}$. $\\dot Q$ und $k$ sind gleich, und für $\\Delta T_{\\ln}$ reichen die vier Temperaturen. Die Massenströme brauchst du für den Vergleich nicht.",
        "An den Enden wirken im Gegenstrom 50 K und 35 K, also $\\Delta T_{\\ln} \\approx$ 42 K. Im Gleichstrom sind es 75 K und 10 K, also nur etwa 32 K. Der Gegenstrom braucht hier etwa 23 % weniger Fläche. Nachlesen: Grundlagen (Warum Gegenstrom mehr schafft); Grundlagen (Die mittlere logarithmische Temperaturdifferenz)."
      ],
      "correct": 3,
      "fehlvorstellungen": [
        "inlet_difference",
        "arithmetic_mean",
        "given_quantities",
        null
      ]
    },
    {
      "id": "HEX-Q06",
      "kind": "Anwenden",
      "source": "Beleg im Projekt",
      "nachlesen": [
        "HEX-H07"
      ],
      "text": "Stell dir vor, in der Halle steht schon ein Wärmeübertrager. Du kennst Fläche, $k$, Stromführung, beide Massenströme mit $c_p$ und beide Eintrittstemperaturen. Welcher Weg führt ohne Probieren zu den Austrittstemperaturen?",
      "options": [
        "Aus NTU und $C^*$ die Effektivität bestimmen, dann Wärmestrom und Bilanz.",
        "Aus beiden Eintrittstemperaturen $\\Delta T_{\\ln}$ bilden, dann Wärmestrom und Bilanz.",
        "Die Bilanzen beider Ströme gleichsetzen und nach den Austritten auflösen.",
        "Die Differenz der Eintritte mit $k \\cdot A$ multiplizieren, dann die Bilanz."
      ],
      "why": [
        "NTU und $C^*$ enthalten nur Größen, die du kennst. Mit der Stromführung folgt daraus die Effektivität $\\varepsilon$, dann $\\dot Q = \\varepsilon \\cdot \\dot Q_\\mathrm{max}$. Die Bilanz jedes Stroms liefert zuletzt seine Austrittstemperatur. Nachlesen: Grundlagen (Effektivität und NTU).",
        "Für $\\Delta T_{\\ln}$ brauchst du die Temperaturdifferenz an beiden Enden, also auch die Austrittstemperaturen. Die suchst du gerade. Mit $\\Delta T_{\\ln}$ müsstest du sie schätzen und so lange probieren, bis alles zusammenpasst.",
        "Die Bilanz verknüpft nur beide Austrittstemperaturen miteinander: eine Gleichung für zwei Unbekannte. Wie viel Wärme übertragen wird, hängt auch von $k$ und der Fläche ab, und beide fehlen in der Bilanz.",
        "So groß ist die Temperaturdifferenz höchstens an einer Stelle, sonst ist sie kleiner. Der berechnete Wärmestrom wäre deshalb zu groß."
      ],
      "correct": 0,
      "fehlvorstellungen": [
        null,
        "given_quantities",
        "given_quantities",
        "inlet_difference"
      ]
    },
    {
      "id": "HEX-Q07",
      "kind": "Verstehen",
      "source": "Beleg im Projekt",
      "nachlesen": [
        "HEX-H07",
        "HEX-EX04"
      ],
      "text": "Stell dir einen Ölkühler vor. Am Montag arbeitet er mit der Effektivität $\\varepsilon$ = 0,30, am Dienstag mit $\\varepsilon$ = 0,50; Massenströme und Eintrittstemperaturen sind an beiden Tagen verschieden. An welchem Tag überträgt er den größeren Wärmestrom?",
      "options": [
        "Am Montag, weil ein kleineres $\\varepsilon$ zu einem größeren Massenstrom gehört.",
        "Am Dienstag, weil ein größeres $\\varepsilon$ mehr übertragene Wärme bedeutet.",
        "An beiden Tagen gleich viel, weil es derselbe Wärmeübertrager ist.",
        "Das lässt sich nicht sagen, weil $\\varepsilon$ nur ein Anteil am Höchstwert ist."
      ],
      "why": [
        "Das kann so sein, muss aber nicht. $\\varepsilon$ hängt von NTU, $C^*$ und der Stromführung ab. Aus $\\varepsilon$ allein kannst du weder den Massenstrom noch den Wärmestrom ablesen.",
        "Ein größeres $\\varepsilon$ heißt nur: ein größerer Anteil am größtmöglichen Wärmestrom dieses Tages. Ist dieser kleiner, kann trotzdem weniger Wärme übertragen werden.",
        "Fläche und Bauart sind gleich. Der Wärmestrom hängt aber auch von den Massenströmen und den Eintrittstemperaturen ab, und die sind verschieden.",
        "Es gilt $\\dot Q = \\varepsilon \\cdot \\dot Q_\\mathrm{max}$. Der größtmögliche Wärmestrom $\\dot Q_\\mathrm{max}$ hängt von den Massenströmen und Eintrittstemperaturen ab. Zum Beispiel sind 0,30 · 10 kW = 3 kW mehr als 0,50 · 5 kW = 2,5 kW. Nachlesen: Grundlagen (Effektivität und NTU); Versuch 4."
      ],
      "correct": 3,
      "fehlvorstellungen": [
        "effectiveness_as_heat",
        "effectiveness_as_heat",
        "effectiveness_as_heat",
        null
      ]
    },
    {
      "id": "HEX-Q08",
      "kind": "Modellgrenzen",
      "source": "Beleg im Projekt",
      "nachlesen": [
        "HEX-H11",
        "HEX-H13"
      ],
      "text": "Stell dir vor, du halbierst in der Simulation „Gleichstrom“ den Massenstrom des Öls. Welche Größe kann sich dabei am echten Ölkühler ändern, bleibt in der Simulation aber gleich?",
      "options": [
        "Die Austrittstemperatur des Wassers",
        "Der Wärmedurchgangskoeffizient $k$",
        "Der Wärmestrom $\\dot Q$ an das Wasser",
        "Der Abstand der Kurven am Austritt"
      ],
      "why": [
        "Sie ändert sich auch in der Simulation: mit den Standardwerten von 24,2 °C auf 23,8 °C, weil weniger Wärme übertragen wird.",
        "$k$ hängt von den Wärmeübergangskoeffizienten $\\alpha$ auf beiden Seiten der Wand ab, und $\\alpha$ ändert sich meist mit der Strömungsgeschwindigkeit. In der Simulation ist $k$ ein Regler und bleibt auf dem eingestellten Wert. Nachlesen: Annahmen der Simulationen.",
        "Er ändert sich auch in der Simulation: mit den Standardwerten sinkt er von 1736 W auf 1576 W.",
        "Er ändert sich auch in der Simulation: Mit weniger Massenstrom kühlt das Öl stärker ab, der Abstand sinkt mit den Standardwerten von 57,3 K auf 46,6 K."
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
  "version": 214632724283038,
  "sourceVersion": "0.1"
};
