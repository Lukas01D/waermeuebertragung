window.WUE_TOPIC_DATA["T04"].quiz = {
  "questions": [
    {
      "id": "BIOT-Q01",
      "kind": "Verstehen",
      "source": "Beleg im Projekt",
      "nachlesen": [
        "BIOT-H03",
        "BIOT-H07"
      ],
      "text": "Stell dir einen kalten Löffel vor, der ganz in heißer Suppe liegt und warm wird. Was vergleicht die Biot-Zahl des Löffels miteinander?",
      "options": [
        "Die Wärmeleitung in der Suppe mit dem Übergang von der Suppe an den Löffel",
        "Die Wärmeleitung im Löffel mit der Wärmeleitung in der Suppe",
        "Die Wärmeleitung im Löffel mit dem Übergang von der Suppe an den Löffel",
        "Die Wärmespeicherung im Löffel mit dem Übergang von der Suppe an den Löffel"
      ],
      "why": [
        "Dieser Vergleich gehört zur Nußelt-Zahl, denn dort steht die Wärmeleitfähigkeit des Fluids. In der Biot-Zahl steht die Wärmeleitfähigkeit des Körpers, hier also des Löffels.",
        "Die Suppe kommt in der Biot-Zahl nur über den Wärmeübergangskoeffizienten $\\alpha$ vor, also über den Übergang an der Oberfläche. Ihre Wärmeleitfähigkeit steht nicht in der Formel.",
        "Auf dem Weg in die Mitte wird die Wärme zweimal gebremst: beim Übergang von der Suppe an die Oberfläche und bei der Leitung im Löffel. Die Biot-Zahl $\\frac{\\alpha \\cdot L_\\mathrm{c}}{\\lambda}$ ist der Widerstand der Leitung geteilt durch den Widerstand des Übergangs. Nachlesen: Grundlagen (Was die Biot-Zahl vergleicht).",
        "Wie viel Wärme der Löffel speichert, hängt von $\\rho \\cdot c_p$ ab. Beide Größen stehen nicht in der Biot-Zahl. Deshalb sagt die Biot-Zahl nichts darüber, wie lange das Erwärmen dauert."
      ],
      "correct": 2,
      "fehlvorstellungen": [
        "biot_vs_nusselt",
        "biot_terms",
        null,
        "biot_terms"
      ]
    },
    {
      "id": "BIOT-Q02",
      "kind": "Vorhersagen",
      "source": "Beleg im Projekt",
      "bild": {
        "src": "04_biot/abbildungen/quiz_profile.svg",
        "alt": "Vier Skizzen A bis D: eine Platte, links und rechts Luft; Temperatur T über dem Ort x zu Beginn und zu den Zeiten t1 und t2. A: in der Platte waagerecht, zu beiden Zeiten wie zu Beginn. B: in der Platte waagerecht, mit der Zeit tiefer. C: Ränder fast bei der Lufttemperatur, Mitte viel wärmer. D: schräge Gerade vom linken zum rechten Rand, mit der Zeit tiefer."
      },
      "nachlesen": [
        "BIOT-H04"
      ],
      "text": "Stell dir eine heiße Edelstahlplatte vor, die auf beiden Seiten an kühler Luft abkühlt. Ihre Biot-Zahl ist 0,01. Welche Skizze zeigt die Temperatur in der Platte und in der Luft zu den späteren Zeiten $t_1$ und $t_2$?",
      "options": [
        "Skizze A",
        "Skizze B",
        "Skizze C",
        "Skizze D"
      ],
      "why": [
        "Überall gleich warm heißt nicht zeitlich konstant. Die Platte gibt die ganze Zeit Wärme an die Luft ab, also sinkt ihre Temperatur.",
        "Bei einer Biot-Zahl von 0,01 bremst der Übergang an die Luft viel stärker als die Wärmeleitung in der Platte. Die Platte ist deshalb überall fast gleich warm und wird als Ganzes kälter. Der Temperaturabfall liegt fast nur in der Luft. Nachlesen: Grundlagen (Klein, etwa eins, groß).",
        "So sieht es bei einer sehr großen Biot-Zahl aus: Die Oberfläche ist fast so kalt wie die Luft, die Mitte noch heiß. Dann bremst die Wärmeleitung in der Platte am stärksten.",
        "Beide Seiten kühlen gleich, also muss das Profil links und rechts gleich aussehen. Eine Gerade von Rand zu Rand passt zu einer Wand mit zwei verschieden warmen Oberflächen im stationären Zustand."
      ],
      "correct": 1,
      "fehlvorstellungen": [
        "uniform_vs_steady",
        null,
        "biot_direction",
        "symmetric_cooling"
      ]
    },
    {
      "id": "BIOT-Q03",
      "kind": "Vorhersagen",
      "source": "Beleg im Projekt",
      "nachlesen": [
        "BIOT-H04",
        "BIOT-EX02"
      ],
      "bild": {
        "src": "04_biot/abbildungen/quiz_heizstrahler.svg",
        "alt": "Zwei gleich große und gleich dicke Platten nebeneinander, eine aus Edelstahl, eine aus Dämmstoff. Vor jeder steht der gleiche Heizstrahler, gleich lange Pfeile zeigen auf die Platte."
      },
      "text": "Stell dir zwei gleich große und gleich dicke Platten bei Raumtemperatur vor, eine aus Edelstahl, eine aus Dämmstoff. Vor jeder steht der gleiche Heizstrahler, und beide nehmen je Sekunde gleich viel Wärme auf. Welche bestrahlte Oberfläche wird schneller warm?",
      "options": [
        "Die der Edelstahlplatte, denn Metall leitet die Wärme viel besser.",
        "Die der Edelstahlplatte, denn Dämmstoff hält die Wärme ab.",
        "Beide gleich schnell, denn sie nehmen gleich viel Wärme auf.",
        "Die der Dämmplatte, denn die Wärme bleibt dicht an der Oberfläche."
      ],
      "why": [
        "Gerade weil Edelstahl besser leitet, wird die Wärme rasch ins Innere weitergeleitet. An der Oberfläche bleibt weniger davon, sie wird langsamer warm.",
        "Beide Platten nehmen gleich viel Wärme auf. Dämmstoff hält sie nicht draußen, er leitet sie nur schlecht nach innen weiter. Deshalb bleibt sie dicht unter seiner Oberfläche.",
        "Gleich viel Wärme führt nicht zur gleichen Temperatur. Es kommt darauf an, wie gut die Wärme ins Innere weitergeleitet wird und wie viel das Material speichert.",
        "Dämmstoff hat eine kleine Wärmeleitfähigkeit. Die Wärme dringt nur langsam ein und erwärmt zuerst eine dünne Schicht. Die Oberfläche wird schnell warm, das Innere bleibt lange kalt, wie bei jeder großen Biot-Zahl. Nachlesen: Grundlagen (Klein, etwa eins, groß); Versuch 2."
      ],
      "correct": 3,
      "fehlvorstellungen": [
        "conductivity_vs_surface",
        "insulation_blocks_heat",
        "conductivity_vs_surface",
        null
      ]
    },
    {
      "id": "BIOT-Q04",
      "kind": "Anwenden",
      "source": "Beleg im Projekt",
      "nachlesen": [
        "BIOT-H05"
      ],
      "bild": {
        "src": "04_biot/abbildungen/quiz_holzbrett.svg",
        "alt": "Schnitt durch ein Holzbrett, 60 cm breit und 4 cm dick, an dem oben und unten Luft entlangströmt. Gestrichelt eingezeichnet ist auf beiden Seiten die Temperaturgrenzschicht, etwa 0,5 cm dick. Nicht maßstäblich."
      },
      "text": "Stell dir ein warmes Holzbrett vor, 60 cm breit und 4 cm dick, das auf beiden Seiten gleich an der Luft abkühlt. Die Temperaturgrenzschicht in der Luft ist etwa 0,5 cm dick. Welche Länge $L_\\mathrm{c}$ setzt du in die Biot-Zahl ein?",
      "options": [
        "0,5 cm",
        "2 cm",
        "4 cm",
        "60 cm"
      ],
      "why": [
        "Die Grenzschicht gehört zum Übergang an die Luft, und der steckt schon in $\\alpha$. In der Biot-Zahl zählt der Weg der Wärme im Brett.",
        "Beide Seiten kühlen gleich, also ist die Mitte am wärmsten. Von dort bis zur Oberfläche sind es 2 cm. $L_\\mathrm{c}$ ist hier die halbe Dicke. Nachlesen: Grundlagen (Welche Länge?).",
        "Die ganze Dicke gilt, wenn nur eine Seite kühlt. Hier kühlen beide Seiten gleich, und der längste Weg bis zur Oberfläche ist die halbe Dicke.",
        "Das ist die Breite. Die meiste Wärme wird aber auf dem kurzen Weg durch die Dicke übertragen, kaum über die schmalen Kanten."
      ],
      "correct": 1,
      "fehlvorstellungen": [
        "biot_vs_nusselt",
        null,
        "characteristic_length",
        "characteristic_length"
      ]
    },
    {
      "id": "BIOT-Q05",
      "kind": "Anwenden",
      "source": "Beleg im Projekt",
      "nachlesen": [
        "BIOT-H04",
        "BIOT-H06"
      ],
      "text": "Stell dir ein heißes Bauteil aus Edelstahl vor, das in kaltem Wasser abkühlt. Seine Biot-Zahl ist 3. Darfst du beim Rechnen annehmen, dass das Bauteil überall gleich warm ist?",
      "options": [
        "Ja, denn Metall leitet die Wärme dafür immer gut genug.",
        "Ja, sobald die Oberfläche so kalt ist wie das Wasser.",
        "Nein, denn innen ist es deutlich wärmer als an der Oberfläche.",
        "Nein, denn dafür müsste die Biot-Zahl noch deutlich größer sein."
      ],
      "why": [
        "Die Wärmeleitfähigkeit allein entscheidet das nicht, auch $\\alpha$ und die Länge zählen. In Wasser ist $\\alpha$ groß. Dann können auch in einem Metallteil große Temperaturunterschiede entstehen.",
        "Von der Oberfläche darfst du nicht auf das Innere schließen. Bei dieser Biot-Zahl kühlt die Oberfläche schneller ab, und die Mitte bleibt noch lange wärmer.",
        "Die Annahme passt nur bei einer kleinen Biot-Zahl, nach der Faustregel aus dem Lehrbuch unter 0,1. Bei 3 bremst die Wärmeleitung im Bauteil stärker als der Übergang an das Wasser. Der größere Teil des Temperaturabfalls liegt dann im Bauteil. Nachlesen: Grundlagen (Überall gleich warm: einfach rechnen).",
        "Es ist umgekehrt: Je kleiner die Biot-Zahl ist, desto gleichmäßiger ist die Temperatur im Körper. Die Faustregel verlangt einen Wert unter 0,1."
      ],
      "correct": 2,
      "fehlvorstellungen": [
        "metal_always_uniform",
        "surface_as_body",
        null,
        "biot_direction"
      ]
    },
    {
      "id": "BIOT-Q06",
      "kind": "Vorhersagen",
      "source": "Beleg im Projekt",
      "nachlesen": [
        "BIOT-H06"
      ],
      "bild": {
        "src": "04_biot/abbildungen/quiz_staebe.svg",
        "alt": "Zwei Aluminiumstäbe mit gleichem Durchmesser d, der eine 10 cm lang, der andere 20 cm. An den Stirnflächen sitzt Dämmung, am Mantel strömt Luft vorbei, bei beiden mit gleichem Wärmeübergangskoeffizienten."
      },
      "text": "Stell dir zwei gleich heiße Aluminiumstäbe mit gleichem Durchmesser vor, der eine 10 cm lang, der andere 20 cm. Die Stirnflächen sind gedämmt, nur der Mantel kühlt an der Luft ab, bei beiden mit gleichem $\\alpha$. Welcher Stab ist zuerst kalt?",
      "options": [
        "Beide zugleich, denn ihr Durchmesser ist gleich.",
        "Der kurze Stab, denn er hat nur die halbe Masse.",
        "Der lange Stab, denn er hat die doppelte Oberfläche.",
        "Das hängt davon ab, wie gut Aluminium die Wärme leitet."
      ],
      "why": [
        "Der lange Stab hat die doppelte Masse, aber auch die doppelte gekühlte Oberfläche. Für die Dauer zählt Volumen durch Oberfläche, hier $\\frac{V}{A} = \\frac{d}{4}$. Darin kommt die Länge nicht vor. Nachlesen: Grundlagen (Überall gleich warm: einfach rechnen).",
        "Er muss nur halb so viel Wärme abgeben, hat dafür aber auch nur die halbe gekühlte Oberfläche. Beides gleicht sich aus.",
        "Er gibt bei gleicher Temperatur doppelt so viel Wärme je Sekunde ab, hat aber auch doppelt so viel gespeichert. Beides gleicht sich aus.",
        "Beide Stäbe sind aus demselben Material, also kann $\\lambda$ keinen Unterschied machen. Bei kleiner Biot-Zahl kommt $\\lambda$ in der Abkühlzeit gar nicht vor."
      ],
      "correct": 0,
      "fehlvorstellungen": [
        null,
        "mass_or_area_only",
        "mass_or_area_only",
        "conductivity_sets_duration"
      ]
    },
    {
      "id": "BIOT-Q07",
      "kind": "Verstehen",
      "source": "Beleg im Projekt",
      "nachlesen": [
        "BIOT-H06"
      ],
      "text": "Stell dir einen Kupferwürfel und einen gleich großen Holzwürfel vor. Beide liegen viele Stunden in einem Ofen, in dem es überall 80 °C warm ist. Welcher Würfel ist am Ende wärmer?",
      "options": [
        "Der aus Kupfer, denn Kupfer leitet die Wärme besser.",
        "Der aus Kupfer, denn Kupfer speichert mehr Wärme.",
        "Der aus Holz, denn Holz hält die Wärme besser.",
        "Keiner, denn beide werden so warm wie der Ofen."
      ],
      "why": [
        "Weil Kupfer gut leitet, ist die Temperatur im Würfel sehr gleichmäßig. Wärmer als der Ofen kann er dadurch nicht werden.",
        "Gespeicherte Wärme und Temperatur sind nicht dasselbe. Der Kupferwürfel nimmt bis 80 °C mehr Wärme auf als der Holzwürfel, wird aber nicht wärmer als er.",
        "Holz leitet schlecht, deshalb ändert sich die Temperatur in seiner Mitte langsam. Das betrifft nur die Dauer. Nach vielen Stunden ist auch der Holzwürfel überall 80 °C warm.",
        "Ein Würfel wird nur wärmer, solange er kälter ist als seine Umgebung. Am Ende haben beide 80 °C. Material, Größe und $\\alpha$ legen nur fest, wie lange das dauert. Nachlesen: Grundlagen (Überall gleich warm: einfach rechnen)."
      ],
      "correct": 3,
      "fehlvorstellungen": [
        "end_temperature",
        "end_temperature",
        "end_temperature",
        null
      ]
    },
    {
      "id": "BIOT-Q08",
      "kind": "Modellgrenzen",
      "source": "Beleg im Projekt",
      "nachlesen": [
        "BIOT-H11",
        "BIOT-H14"
      ],
      "text": "Stell dir vor, du rechnest mit der Simulation „Platte, beide Seiten an Luft“. Eingestellt sind $\\alpha$ = 20 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ und $\\lambda$ = 0,5 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$, wenn nichts anderes dabeisteht. Für welche Frage reicht sie **nicht** aus?",
      "options": [
        "Nach welcher Zeit ist auch die Mitte der Platte auf 25 °C abgekühlt?",
        "Wie warm ist die Oberfläche der Platte nach etwa zwei Minuten?",
        "Um wie viel ist die Mitte nach knapp fünf Minuten wärmer als die Oberfläche?",
        "Ist die Oberfläche nach knapp fünf Minuten kälter, wenn $\\lambda$ nur halb so groß ist?"
      ],
      "why": [
        "Die Rechnung endet nach höchstens 4000 Zeitschritten, hier sind das 295 s. Die Mitte ist dann noch 59,0 °C warm. Auf 25 °C kommt sie erst nach etwa zwei Stunden. Den Endzustand zeigt die Simulation bei keiner Einstellung. Nachlesen: So liest du die Ergebnisse.",
        "Das lässt sich einstellen: Mit 1600 Zeitschritten sind 118 s vergangen, und die Oberfläche ist 53,6 °C warm.",
        "Beide Temperaturen stehen bei den Rechenwerten. Mit 4000 Zeitschritten (295 s) sind es 59,0 °C und 50,6 °C, der Unterschied ist also etwa 8 K.",
        "Dafür stellst du $\\lambda$ = 0,25 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ und 2000 Zeitschritte ein, das sind wieder 295 s. Die Oberfläche ist dann 47,8 °C warm statt 50,6 °C, also kälter."
      ],
      "correct": 0,
      "fehlvorstellungen": [
        null,
        "model_limits",
        "model_limits",
        "model_limits"
      ]
    }
  ],
  "version": 20293370100879,
  "sourceVersion": "0.1"
};
