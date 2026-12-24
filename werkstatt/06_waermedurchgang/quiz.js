window.WUE_TOPIC_DATA["T06"].quiz = {
  "questions": [
    {
      "id": "OHT-Q01",
      "kind": "Verstehen",
      "source": "Beleg im Projekt",
      "nachlesen": [
        "OHT-H04"
      ],
      "text": "Stell dir eine Hauswand im Winter vor: innen Putz, in der Mitte Ziegel, außen Dämmung. Der stationäre Zustand ist erreicht. Was ist in allen drei Schichten gleich groß?",
      "options": [
        "Die Temperaturdifferenz zwischen der warmen und der kalten Seite der Schicht",
        "Der Temperaturgradient, also wie steil die Temperatur in der Schicht fällt",
        "Der Wärmestrom, der durch die Schicht von innen nach außen übertragen wird",
        "Der thermische Widerstand, den die Schicht dem Wärmestrom entgegensetzt"
      ],
      "why": [
        "Die gleiche Temperaturdifferenz haben Wege, die nebeneinander liegen, also parallel. In Reihe gilt für jede Schicht $\\Delta T = \\dot Q \\cdot R_\\mathrm{th}$: Am größten Widerstand fällt die Temperatur am stärksten.",
        "Die Wärmestromdichte ist in allen Schichten gleich, die Wärmeleitfähigkeit nicht. In der Dämmung mit kleinem $\\lambda$ fällt die Temperatur deshalb viel steiler als im Ziegel.",
        "Im stationären Zustand speichert keine Schicht Wärme. Die Wärme, die in eine Schicht hineinkommt, wird an die nächste weitergegeben. Deshalb ist $\\dot Q$ in allen Schichten gleich. Nachlesen: Grundlagen (Widerstände in Reihe).",
        "Der Widerstand einer Schicht ist $R_\\mathrm{th} = \\frac{L}{\\lambda \\cdot A}$. Er hängt von ihrer Dicke und ihrer Wärmeleitfähigkeit ab und ist deshalb von Schicht zu Schicht verschieden."
      ],
      "correct": 2,
      "fehlvorstellungen": [
        "series_vs_parallel",
        "series_heat_flow",
        null,
        "series_heat_flow"
      ]
    },
    {
      "id": "OHT-Q02",
      "kind": "Verstehen",
      "source": "Beleg im Projekt",
      "bild": {
        "src": "06_waermedurchgang/abbildungen/quiz_vier_schichten.svg",
        "alt": "Temperaturprofil in einer Wand aus vier Schichten, von links nach rechts mit 1 bis 4 nummeriert. Links ist die warme, rechts die kalte Seite. Schicht 1 ist am dünnsten, Schicht 3 am dicksten. In jeder Schicht fällt die Temperatur geradlinig, aber verschieden steil."
      },
      "nachlesen": [
        "OHT-H05"
      ],
      "text": "Stell dir eine Wand aus vier Schichten vor. Das Bild zeigt ihr stationäres Temperaturprofil, die Dicken sind maßstäblich gezeichnet. Welche Schicht hat den größten thermischen Widerstand?",
      "options": [
        "Schicht 1",
        "Schicht 2",
        "Schicht 3",
        "Schicht 4"
      ],
      "why": [
        "In Schicht 1 fällt die Temperatur am steilsten, ihre Wärmeleitfähigkeit ist also am kleinsten. Weil sie dünn ist, fällt die Temperatur in ihr insgesamt aber weniger als in Schicht 2.",
        "Durch alle Schichten wird derselbe Wärmestrom übertragen. Mit $\\Delta T = \\dot Q \\cdot R_\\mathrm{th}$ hat die Schicht mit dem größten Temperaturabfall den größten Widerstand, und das ist Schicht 2. Nachlesen: Grundlagen (k und das Temperaturprofil).",
        "Schicht 3 ist am dicksten, die Temperatur fällt in ihr aber nur wenig: Ihr Material leitet gut. Für den Widerstand zählt $\\frac{L}{\\lambda \\cdot A}$, nicht die Dicke allein.",
        "Schicht 4 liegt an der kalten Seite, aber in ihr fällt die Temperatur am wenigsten. An welcher Stelle eine Schicht liegt, ändert ihren Widerstand in der ebenen Wand nicht."
      ],
      "correct": 1,
      "fehlvorstellungen": [
        "gradient_vs_drop",
        null,
        "thickness_vs_resistance",
        "outer_layer"
      ]
    },
    {
      "id": "OHT-Q03",
      "kind": "Vorhersagen",
      "source": "Beleg im Projekt",
      "nachlesen": [
        "OHT-H05"
      ],
      "text": "Stell dir ein Zimmer im Winter vor. Die Heizung hält die Raumluft auf 21 °C, draußen sind es 0 °C. Jetzt bläst ein Ventilator Raumluft an die Außenwand, dadurch wird $\\alpha$ an ihrer Innenseite größer. Wie ändert sich die Temperatur dieser Innenseite?",
      "options": [
        "Sie bleibt gleich, weil sich beide Lufttemperaturen nicht ändern.",
        "Sie sinkt, weil mehr Wärme durch die Wand übertragen wird.",
        "Sie steigt auf 21 °C, weil bewegte Luft die Wand ganz erwärmt.",
        "Sie steigt, weil der Widerstand zwischen Raumluft und Wand sinkt."
      ],
      "why": [
        "Die Lufttemperaturen legen nur die gesamte Temperaturdifferenz fest. Wie sie sich auf Übergang innen, Wand und Übergang außen verteilt, bestimmen die Widerstände, und einer davon ist jetzt kleiner.",
        "Der Wärmestrom wird tatsächlich etwas größer. Von der Innenseite bis zur Außenluft hat sich aber kein Widerstand geändert. Für einen größeren Wärmestrom muss die Innenseite dann wärmer sein, nicht kälter.",
        "Der Widerstand zwischen Raumluft und Wand wird kleiner, aber nicht null. Damit durch ihn Wärme übertragen wird, muss die Innenseite kälter bleiben als die Raumluft.",
        "Ein größeres $\\alpha$ macht $\\frac{1}{\\alpha \\cdot A}$ kleiner. An diesem Widerstand fällt die Temperatur dann weniger, die Wand wird innen wärmer. Beispiel: Steigt $\\alpha$ von 8 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ auf 20 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$, ist eine 30 cm dicke Ziegelwand innen etwa 19 °C statt 17 °C warm. Nachlesen: Grundlagen (k und das Temperaturprofil)."
      ],
      "correct": 3,
      "fehlvorstellungen": [
        "surface_temperature",
        "surface_temperature",
        "surface_temperature",
        null
      ]
    },
    {
      "id": "OHT-Q04",
      "kind": "Anwenden",
      "source": "Beleg im Projekt",
      "nachlesen": [
        "OHT-H03",
        "OHT-H05",
        "OHT-EX01"
      ],
      "bild": {
        "src": "06_waermedurchgang/abbildungen/quiz_wand_daemmung.svg",
        "alt": "Schnitt durch eine Hauswand mit drei Schichten, von innen nach außen Putz, Beton und Dämmung, jede mit ihrer Wärmeleitfähigkeit beschriftet; außen weht Wind an der Wand entlang. Die Dicken sind nicht maßstäblich."
      },
      "text": "Stell dir eine Hauswand im Winter vor: außen Dämmung mit $\\lambda$ = 0,04 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$, dahinter Beton mit $\\lambda$ = 1,4 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$, innen Putz mit $\\lambda$ = 0,8 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$. Welche Änderung senkt den Wärmestrom am stärksten?",
      "options": [
        "Die Dämmung wird 1 cm dicker.",
        "Der Innenputz wird 2 cm dicker.",
        "Die Betonschicht wird 15 cm dicker.",
        "Der Wind lässt nach, $\\alpha$ außen sinkt von 25 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ auf 10 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$."
      ],
      "why": [
        "Es zählt, wie viel Widerstand dazukommt. Bei 1 m² Wand bringt 1 cm Dämmung $\\frac{L}{\\lambda \\cdot A}$ = 0,25 $\\frac{\\mathrm{K}}{\\mathrm{W}}$, mehr als jede andere Änderung. Für denselben Widerstand bräuchtest du 35 cm Beton. Nachlesen: Grundlagen (thermischer Widerstand); Versuch 1.",
        "Bei 1 m² Wand bringen 2 cm Putz nur 0,025 $\\frac{\\mathrm{K}}{\\mathrm{W}}$ dazu. 1 cm Dämmung bringt zehnmal so viel, weil ihre Wärmeleitfähigkeit viel kleiner ist.",
        "Beton leitet 35-mal so gut wie die Dämmung. Bei 1 m² Wand bringen 15 cm Beton deshalb nur 0,11 $\\frac{\\mathrm{K}}{\\mathrm{W}}$ dazu, weniger als die Hälfte von 1 cm Dämmung.",
        "Bei 1 m² Wand steigt der Widerstand außen von 0,04 $\\frac{\\mathrm{K}}{\\mathrm{W}}$ auf 0,10 $\\frac{\\mathrm{K}}{\\mathrm{W}}$. Es kommen also nur 0,06 $\\frac{\\mathrm{K}}{\\mathrm{W}}$ dazu, etwa ein Viertel von 1 cm Dämmung."
      ],
      "correct": 0,
      "fehlvorstellungen": [
        null,
        "thickness_vs_resistance",
        "thickness_vs_resistance",
        "small_resistance"
      ]
    },
    {
      "id": "OHT-Q05",
      "kind": "Anwenden",
      "source": "Beleg im Projekt",
      "nachlesen": [
        "OHT-H06",
        "OHT-EX03"
      ],
      "bild": {
        "src": "06_waermedurchgang/abbildungen/quiz_fenster_wand.svg",
        "alt": "Außenwand eines Zimmers mit einem Fenster, von innen gesehen; beschriftet sind das Fenster mit einem thermischen Widerstand von 0,30 Kelvin pro Watt und die Wand mit 0,60 Kelvin pro Watt."
      },
      "text": "Stell dir die Außenwand eines Zimmers mit einem Fenster vor. Zwischen Raumluft und Außenluft hat das Fenster einen thermischen Widerstand von 0,30 $\\frac{\\mathrm{K}}{\\mathrm{W}}$, die Wand daneben 0,60 $\\frac{\\mathrm{K}}{\\mathrm{W}}$. Wie groß ist der Gesamtwiderstand von Fenster und Wand zusammen?",
      "options": [
        "0,20 $\\frac{\\mathrm{K}}{\\mathrm{W}}$",
        "0,30 $\\frac{\\mathrm{K}}{\\mathrm{W}}$",
        "0,45 $\\frac{\\mathrm{K}}{\\mathrm{W}}$",
        "0,90 $\\frac{\\mathrm{K}}{\\mathrm{W}}$"
      ],
      "why": [
        "Fenster und Wand liegen nebeneinander, deshalb addieren sich die Wärmeströme. Bei 20 K Unterschied sind es 67 W und 33 W, zusammen 100 W. Der Gesamtwiderstand ist also 20 K geteilt durch 100 W, das sind 0,20 $\\frac{\\mathrm{K}}{\\mathrm{W}}$. Nachlesen: Grundlagen (Widerstände parallel); Versuch 3.",
        "So groß wäre er, wenn nur durch das Fenster Wärme übertragen würde. Durch die Wand kommt ein zweiter Weg dazu, deshalb ist der Gesamtwiderstand noch kleiner als der des Fensters.",
        "Das ist der Mittelwert der beiden Widerstände. Ein zusätzlicher Weg nach draußen macht den Gesamtwiderstand aber immer kleiner als den kleinsten einzelnen Widerstand.",
        "Die Summe gilt für Widerstände in Reihe, also für Schichten hintereinander. Fenster und Wand liegen nebeneinander: Hier addieren sich die Kehrwerte $\\frac{1}{R_\\mathrm{th}}$."
      ],
      "correct": 0,
      "fehlvorstellungen": [
        null,
        "parallel_total",
        "parallel_total",
        "series_vs_parallel"
      ]
    },
    {
      "id": "OHT-Q06",
      "kind": "Verstehen",
      "source": "Beleg im Projekt",
      "nachlesen": [
        "OHT-H07"
      ],
      "text": "Stell dir ein Rohr mit dicker Wand vor: Innen strömt heißes Wasser, außen ist Luft. Du rechnest denselben Wärmedurchgang einmal mit $k_\\mathrm{i}$, bezogen auf die Innenfläche, und einmal mit $k_\\mathrm{a}$, bezogen auf die Außenfläche. Was gilt für die beiden Werte?",
      "options": [
        "Beide sind gleich, weil sie zum selben Rohr gehören.",
        "$k_\\mathrm{a}$ ist größer, weil die Außenfläche größer ist.",
        "$k_\\mathrm{i}$ ist größer, weil die Innenfläche kleiner ist.",
        "$k_\\mathrm{i}$ ist größer, weil an der Innenfläche mehr Wärme übertragen wird."
      ],
      "why": [
        "Gleich ist nur das Produkt $k \\cdot A$. Innenfläche und Außenfläche sind beim Rohr verschieden groß, also sind es auch $k_\\mathrm{i}$ und $k_\\mathrm{a}$. Bei der ebenen Wand gibt es diesen Unterschied nicht.",
        "Es ist umgekehrt: $k_\\mathrm{i} \\cdot A_\\mathrm{i} = k_\\mathrm{a} \\cdot A_\\mathrm{a}$. Zur größeren Fläche gehört der kleinere Wert, sonst käme außen ein größerer Wärmestrom heraus als innen.",
        "Beide Werte beschreiben denselben Wärmestrom, also gilt $k_\\mathrm{i} \\cdot A_\\mathrm{i} = k_\\mathrm{a} \\cdot A_\\mathrm{a}$. Zur kleineren Fläche gehört der größere Wert. Beispiel: Bei den Radien 20 mm und 30 mm ist $k_\\mathrm{i}$ 1,5-mal so groß wie $k_\\mathrm{a}$. Nachlesen: Grundlagen (das Rohr und seine Bezugsfläche).",
        "Im stationären Zustand ist der Wärmestrom innen und außen derselbe. $k_\\mathrm{i}$ ist nur deshalb größer, weil die Innenfläche kleiner ist."
      ],
      "correct": 2,
      "fehlvorstellungen": [
        "reference_area",
        "reference_area",
        null,
        "series_heat_flow"
      ]
    },
    {
      "id": "OHT-Q07",
      "kind": "Vorhersagen",
      "source": "Beleg im Projekt",
      "nachlesen": [
        "OHT-H10"
      ],
      "bild": {
        "src": "06_waermedurchgang/abbildungen/quiz_rohr_daemmung.svg",
        "alt": "Querschnitt eines dünnen Kupferrohrs mit kaltem Kühlmittel und 4 Millimeter Außenradius, darum mehrere Schichten Dämmung mit der Wärmeleitfähigkeit 0,05 Watt pro Meter und Kelvin; außen ruhende Raumluft mit alpha gleich 5 Watt pro Quadratmeter und Kelvin."
      },
      "text": "Stell dir ein dünnes Kupferrohr mit kaltem Kühlmittel vor, Außenradius 4 mm. Du legst Schicht um Schicht Dämmung mit $\\lambda$ = 0,05 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ darum; an der ruhenden Raumluft gilt immer $\\alpha$ = 5 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$. Gibt es eine beste Dämmdicke, bei der das Rohr am wenigsten Wärme aufnimmt?",
      "options": [
        "Nein, der Wärmestrom sinkt mit jeder Schicht, schon mit der ersten.",
        "Nein, der Wärmestrom steigt zuerst und sinkt danach immer weiter.",
        "Ja, wenn die Dämmung bis zum Radius $\\frac{\\lambda}{\\alpha}$ = 10 mm reicht.",
        "Ja, dort, wo Dämmung und Übergang außen den gleichen Widerstand haben."
      ],
      "why": [
        "So ist es bei der ebenen Wand und bei dicken Rohren. Hier ist der Rohrradius von 4 mm kleiner als $\\frac{\\lambda}{\\alpha}$ = 10 mm: Die ersten Schichten vergrößern vor allem die Oberfläche, und das Rohr nimmt mehr Wärme auf.",
        "Mit jeder Schicht wächst der Widerstand der Dämmung. Der Widerstand des Übergangs außen sinkt dagegen, weil die Oberfläche größer wird. Die Summe ist beim Radius $\\frac{\\lambda}{\\alpha}$ = 10 mm am kleinsten: Dort nimmt das Rohr rund 30 % mehr Wärme auf als ohne Dämmung, erst ab etwa 33 mm Dämmdicke weniger. Nachlesen: Vertiefung.",
        "Beim kritischen Radius $\\frac{\\lambda}{\\alpha}$ ist der Gesamtwiderstand am kleinsten, nicht am größten. Dort nimmt das Rohr also am meisten Wärme auf. Es ist der ungünstigste Radius, nicht der beste.",
        "Für den Wärmestrom zählt die Summe der beiden Widerstände. Diese Summe hat ein Minimum, aber kein Maximum: Wird die Dämmung immer dicker, wächst die Summe immer weiter. Gleich große Widerstände haben dabei keine besondere Bedeutung."
      ],
      "correct": 1,
      "fehlvorstellungen": [
        "insulation_always",
        null,
        "optimal_thickness",
        "optimal_thickness"
      ]
    },
    {
      "id": "OHT-Q08",
      "kind": "Modellgrenzen",
      "source": "Beleg im Projekt",
      "nachlesen": [
        "OHT-H11",
        "OHT-H13"
      ],
      "text": "Stell dir vor, du willst eine Frage mit der Simulation „Widerstände“ beantworten. Für welche Frage reicht sie **nicht** aus?",
      "options": [
        "Um wie viel Prozent sinkt der Wärmestrom, wenn eine Fensterscheibe 10 mm statt 4 mm dick ist?",
        "Welchen Anteil am Gesamtwiderstand hat eine 24 cm dicke Ziegelwand mit Luft auf beiden Seiten?",
        "Wie groß ist der Gesamtwiderstand, wenn Fenster, Wand und Dach nebeneinander nach draußen führen?",
        "Wie warm wird die Außenseite einer Hauswand, wenn an einem Wintertag die Sonne darauf scheint?"
      ],
      "why": [
        "Das ist der Fall „Wand zwischen zwei Fluiden“. Mit $\\lambda$ = 1,4 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ sowie $\\alpha_1$ = 8 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ und $\\alpha_2$ = 25 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ liest du 119 W und 116 W ab, also nur etwa 2,5 % weniger. Der Prozentwert gilt für jede Temperaturdifferenz.",
        "Die Simulation zeigt alle drei Widerstände und die Summe. Mit $\\lambda$ = 0,6 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ sowie $\\alpha_1$ = 8 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ und $\\alpha_2$ = 25 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ sind es 0,40 von 0,565 $\\frac{\\mathrm{K}}{\\mathrm{W}}$, also 71 %.",
        "Dafür gibt es den Fall „Werte von Hand, parallel“. Du stellst die drei Widerstände ein und liest den Gesamtwiderstand ab.",
        "„Widerstände“ zeigt nur Widerstände und den Wärmestrom bei 20 K, keine Temperaturen in der Wand. Auch die Sonne kommt nicht vor. Dafür brauchst du die Simulation „Hauswand“: Mit den Standardwerten wird die Außenseite etwa 14 °C warm, obwohl die Luft nur 5 °C hat. Nachlesen: Problem und Annahmen der Simulationen."
      ],
      "correct": 3,
      "fehlvorstellungen": [
        "model_limits",
        "model_limits",
        "model_limits",
        null
      ]
    }
  ],
  "version": 280217989891956,
  "sourceVersion": "0.1"
};
