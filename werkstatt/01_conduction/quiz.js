window.WUE_QUIZ_DATA = {
  "bank": {
    "C01": [
      {
        "id": "COND-Q01",
        "kind": "Verstehen",
        "source": "Beleg im Projekt",
        "nachlesen": [
          "COND-H09",
          "COND-H22",
          "COND-H17"
        ],
        "text": "Stell dir eine Hauswand im Winter vor. Ihre Innenseite ist 20 °C warm, ihre Außenseite 0 °C. In der Wand ist der stationäre Zustand erreicht; beide Oberflächentemperaturen ändern sich nicht mehr. Was passiert in der Wand?",
        "options": [
          "Es wird keine Wärme mehr übertragen, weil sich nichts mehr ändert.",
          "Wärme wird von außen nach innen übertragen.",
          "In jeder Sekunde wird gleich viel Wärme von innen nach außen übertragen.",
          "Es wird immer weniger Wärme übertragen, bis es schließlich aufhört."
        ],
        "why": [
          "„Es ändert sich nichts mehr“ heißt nur: Temperaturen und Wärmestrom sind zeitlich konstant. Solange die Innenseite wärmer ist als die Außenseite, wird Wärme übertragen.",
          "Wärme wird immer von der wärmeren zur kälteren Seite übertragen, hier also von innen nach außen.",
          "Im stationären Zustand ändert sich das Temperaturprofil in der Wand nicht mehr. Deshalb ist der Wärmestrom von innen nach außen zeitlich konstant. Nachlesen: Grundlagen, Stationär; Kernaussage 1.",
          "Das würde nur passieren, wenn sich die beiden Oberflächentemperaturen angleichen. Hier bleiben sie bei 20 °C und 0 °C, also bleibt auch der Wärmestrom unverändert."
        ],
        "correct": 2,
        "fehlvorstellungen": [
          "steady_no_heatflow",
          "direction",
          null,
          "steady_no_heatflow"
        ]
      },
      {
        "id": "COND-Q02",
        "kind": "Verstehen",
        "source": "Beleg im Projekt",
        "bild": {
          "src": "01_conduction/abbildungen/quiz_rohr.svg",
          "alt": "Querschnitt durch eine Rohrwand mit Innenfläche und Außenfläche; Pfeile zeigen von innen nach außen."
        },
        "nachlesen": [
          "COND-H20",
          "COND-EX02"
        ],
        "text": "Stell dir ein Rohr vor, durch das heißes Wasser gepumpt wird. Die Wärme wird durch die Rohrwand von innen nach außen übertragen; die Temperaturen ändern sich nicht mehr. Vergleiche die Innenfläche und die Außenfläche der Rohrwand. Was gilt?",
        "options": [
          "Wärmestrom und Wärmestromdichte sind innen und außen gleich groß.",
          "Der Wärmestrom ist innen größer als außen; die Wärmestromdichte ist gleich.",
          "Der Wärmestrom ist innen und außen gleich; die Wärmestromdichte ist außen größer.",
          "Der Wärmestrom ist innen und außen gleich; die Wärmestromdichte ist innen größer."
        ],
        "why": [
          "Der Wärmestrom ist gleich, aber außen verteilt er sich auf eine größere Fläche. Die Wärmestromdichte kann deshalb nicht gleich sein.",
          "Wäre der Wärmestrom innen größer als außen, bliebe Wärme in der Rohrwand, und sie würde immer wärmer. Die Temperaturen ändern sich aber nicht mehr.",
          "Außen ist die Fläche größer. Derselbe Wärmestrom auf mehr Fläche ergibt eine kleinere Wärmestromdichte, keine größere.",
          "Im stationären Zustand geht durch die Innenfläche genauso viel Wärme pro Sekunde wie durch die Außenfläche. Die Innenfläche ist kleiner, also ist dort die Wärmestromdichte größer. Nachlesen: Grundlagen, Stationär (Rohr und Kugel); Versuch 2."
        ],
        "correct": 3,
        "fehlvorstellungen": [
          "rate_vs_flux",
          "rate_vs_flux",
          "rate_vs_flux",
          null
        ]
      },
      {
        "id": "COND-Q03",
        "kind": "Anwenden",
        "source": "Beleg im Projekt",
        "bild": {
          "src": "01_conduction/abbildungen/quiz_wand.svg",
          "alt": "Wand mit 25 cm Dicke und 4 Quadratmeter Fläche; Innenseite 20 Grad Celsius, Außenseite 0 Grad Celsius."
        },
        "nachlesen": [
          "COND-H09",
          "COND-H19"
        ],
        "text": "Stell dir eine Hauswand vor: 25 cm dick, 4 m² groß, mit der Wärmeleitfähigkeit $\\lambda = 1\\ \\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$. Ihre Innenseite ist 20 °C warm, ihre Außenseite 0 °C. Wie groß ist der Wärmestrom durch die Wand?",
        "options": [
          "320 W",
          "80 W",
          "20 W",
          "1,25 W"
        ],
        "why": [
          "$\\dot Q = \\frac{\\lambda\\cdot A}{L}\\cdot(T_{\\mathrm{W}1} - T_{\\mathrm{W}2}) = \\frac{1\\cdot 4}{0{,}25}\\cdot 20\\ \\mathrm{W} = 320\\ \\mathrm{W}$. Achte auf die Dicke in Metern: 25 cm = 0,25 m. Nachlesen: Grundlagen, Stationär, mit Beispiel.",
          "80 ist die Wärmestromdichte in $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$. Für den Wärmestrom musst du noch mit der Fläche von 4 m² multiplizieren.",
          "Hier wurde mit der Dicke multipliziert, statt durch sie zu teilen. Eine dickere Wand lässt weniger Wärme durch, nicht mehr.",
          "Hier wurde $\\frac{L}{\\lambda\\cdot A}$ statt $\\frac{\\lambda\\cdot A}{L}$ verwendet, der Bruch steht also auf dem Kopf."
        ],
        "correct": 0,
        "fehlvorstellungen": [
          null,
          "rate_vs_flux",
          "calc_formula",
          "calc_formula"
        ]
      },
      {
        "id": "COND-Q04",
        "kind": "Vorhersagen",
        "source": "Beleg im Projekt",
        "nachlesen": [
          "COND-H17",
          "COND-EX01"
        ],
        "text": "Stell dir zwei gleich dicke und gleich große Wände vor. Bei beiden ist die linke Oberfläche 100 °C und die rechte 20 °C warm, und die Temperaturen ändern sich nicht mehr. Wand B leitet doppelt so gut wie Wand A. Was ist bei Wand B anders?",
        "options": [
          "Das Temperaturprofil ist steiler, und der Wärmestrom ist doppelt so groß.",
          "Das Temperaturprofil ist gleich, und der Wärmestrom ist doppelt so groß.",
          "Das Temperaturprofil ist gleich, und der Wärmestrom ist halb so groß.",
          "Die Wandmitte ist wärmer, und der Wärmestrom ist gleich."
        ],
        "why": [
          "Wie steil das Temperaturprofil ist, legen die beiden Oberflächentemperaturen und die Dicke fest. Die Wärmeleitfähigkeit ändert daran nichts.",
          "In beiden Wänden ist das Temperaturprofil dieselbe Gerade von 100 °C nach 20 °C. Der Wärmestrom ist proportional zur Wärmeleitfähigkeit, also bei Wand B doppelt so groß. Nachlesen: Kernaussage 2; Versuch 1.",
          "Ein Material, das besser leitet, überträgt bei gleichem Temperaturgefälle mehr Wärme, nicht weniger.",
          "Die Wandmitte ist in beiden Wänden 60 °C warm, das ist der Mittelwert der beiden Oberflächentemperaturen. Anders ist nur der Wärmestrom."
        ],
        "correct": 1,
        "fehlvorstellungen": [
          "conductivity_changes_profile",
          null,
          "proportionality",
          "conductivity_changes_profile"
        ]
      },
      {
        "id": "COND-Q05",
        "kind": "Vorhersagen",
        "source": "Beleg im Projekt",
        "nachlesen": [
          "COND-H10",
          "COND-EX05"
        ],
        "text": "Stell dir zwei gleich dicke Wände vor, beide überall 20 °C warm. Bei beiden wird die linke Oberfläche plötzlich auf 100 °C gebracht, die rechte bleibt bei 20 °C. Wand B hat die doppelte Dichte von Wand A, sonst ist alles gleich. Wie warm ist die Mitte von Wand B nach 50 Sekunden, verglichen mit Wand A?",
        "options": [
          "Wärmer, weil mehr Masse mehr Wärme aufnimmt und weitergibt.",
          "Gleich warm, weil für die Wärmeleitung nur die Wärmeleitfähigkeit zählt.",
          "Nach 50 Sekunden gleich warm, aber am Ende ist Wand B kälter.",
          "Kälter, weil sich die Temperatur in Wand B langsamer ausgleicht."
        ],
        "why": [
          "Mehr Masse muss mehr Wärme aufnehmen, bevor sie wärmer wird. Das bremst den Ausgleich.",
          "Solange sich die Temperaturen noch ändern, zählt die Temperaturleitfähigkeit. In ihr stecken auch die Dichte und die spezifische Wärmekapazität.",
          "Es ist genau umgekehrt: Am Ende sind beide Wände in der Mitte gleich warm, weil dann nur die Oberflächentemperaturen zählen. Unterschiedlich ist das Tempo auf dem Weg dorthin.",
          "Doppelte Dichte halbiert die Temperaturleitfähigkeit $a = \\frac{\\lambda}{\\rho\\cdot c_p}$. Mit den Standardwerten der Simulation ist die Wandmitte nach etwa 50 s 25,8 °C statt 36,2 °C warm. Nachlesen: Grundlagen, Instationär; Versuch 5."
        ],
        "correct": 3,
        "fehlvorstellungen": [
          "storage_vs_conduction",
          "storage_vs_conduction",
          "transient_vs_endstate",
          null
        ]
      },
      {
        "id": "COND-Q06",
        "kind": "Vorhersagen",
        "source": "Beleg im Projekt",
        "bild": {
          "src": "01_conduction/abbildungen/quiz_wand_beidseitig.svg",
          "alt": "Wand, die innen überall 20 Grad Celsius warm ist; beide Oberflächen werden auf 100 Grad Celsius gehalten; ein Punkt markiert die Wandmitte."
        },
        "nachlesen": [
          "COND-H05",
          "COND-EX03"
        ],
        "text": "Stell dir eine Wand vor, die überall 20 °C warm ist. Jetzt werden beide Oberflächen gleichzeitig auf 100 °C gebracht und dort gehalten. Was passiert in der Wandmitte?",
        "options": [
          "Sie wird nach und nach wärmer, bis sie praktisch 100 °C erreicht.",
          "Sie bleibt bei 20 °C, weil beide Oberflächen gleich warm sind.",
          "Sie wird wärmer, bis sie 60 °C erreicht, und bleibt dann so.",
          "Sie ist sofort 100 °C warm."
        ],
        "why": [
          "Von beiden Oberflächen wird Wärme ins kältere Innere übertragen, bis die Wand überall praktisch 100 °C warm ist. Das braucht Zeit: Mit den Standardwerten der Simulation ist die Wandmitte nach 50 s erst etwa 52 °C warm. Nachlesen: Physikalisches Problem (Start und Ränder); Versuch 3.",
          "Gleiche Oberflächentemperaturen allein reichen nicht. Solange das Innere kälter ist als die Oberflächen, wird Wärme nach innen übertragen.",
          "60 °C wäre der Mittelwert aus 100 °C und 20 °C. Am Ende bestimmen aber nur die Oberflächentemperaturen den Zustand, und die sind beide 100 °C.",
          "Die Wärme muss erst von den Oberflächen bis in die Mitte geleitet werden. Das dauert umso länger, je dicker die Wand und je kleiner die Temperaturleitfähigkeit ist."
        ],
        "correct": 0,
        "fehlvorstellungen": [
          null,
          "initial_vs_boundary",
          "transient_vs_endstate",
          "instant_change"
        ]
      },
      {
        "id": "COND-Q07",
        "kind": "Vorhersagen",
        "source": "Beleg im Projekt",
        "bild": {
          "src": "01_conduction/abbildungen/quiz_platte.svg",
          "alt": "Rechteckige Platte: linker Rand 120 Grad Celsius, oberer Rand 80 Grad Celsius, rechter und unterer Rand auf der Anfangstemperatur; ein Punkt markiert die Plattenmitte."
        },
        "nachlesen": [
          "COND-H07",
          "COND-EX06"
        ],
        "text": "Stell dir die Platte aus der 2D-Simulation vor (siehe Skizze). Du stellst die Anfangstemperatur $T_0$ von 20 °C auf 50 °C und wartest, bis sich nichts mehr ändert. Wie warm ist die Plattenmitte am Ende, verglichen mit dem Endzustand bei $T_0$ = 20 °C?",
        "options": [
          "Gleich warm, weil die Anfangstemperatur nur den Start betrifft.",
          "Kälter, weil eine wärmere Platte schneller abkühlt.",
          "Wärmer, weil $T_0$ auch die feste Temperatur am rechten und unteren Rand ist.",
          "Nur am Anfang wärmer; am Ende wieder gleich warm."
        ],
        "why": [
          "Das wäre richtig, wenn $T_0$ nur die Temperatur zu Beginn wäre. In dieser Simulation bleiben aber der rechte und der untere Rand dauerhaft auf $T_0$.",
          "Der rechte und der untere Rand sind jetzt wärmer als vorher. Dadurch wird auch das Innere wärmer.",
          "In der 2D-Simulation legt $T_0$ zugleich den rechten und den unteren Rand fest. Mit 41 × 25 Gitterpunkten und 1500 s ist die Plattenmitte dann 68,7 °C statt 53,7 °C warm. Nachlesen: Physikalisches Problem (Merke); Versuch 6.",
          "Mit $T_0$ ändern sich zwei Randtemperaturen. Deshalb ändert sich auch der Endzustand."
        ],
        "correct": 2,
        "fehlvorstellungen": [
          "initial_vs_boundary",
          "initial_vs_boundary",
          null,
          "transient_vs_endstate"
        ]
      },
      {
        "id": "COND-Q08",
        "kind": "Modellgrenzen",
        "source": "Beleg im Projekt",
        "nachlesen": [
          "COND-H06"
        ],
        "text": "Stell dir vor, du möchtest die folgenden vier Situationen nachstellen. Welche lässt sich mit keiner der drei Simulationen direkt nachstellen?",
        "options": [
          "Eine ebene Wand, deren linke Oberfläche fest 80 °C und deren rechte Oberfläche fest 20 °C warm ist.",
          "Ein Rohr mit heißem Wasser, bei dem nur die Wassertemperatur und der Wärmeübergangskoeffizient bekannt sind.",
          "Eine rechteckige Platte mit 120 °C am linken und 80 °C am oberen Rand; am rechten und unteren Rand bleibt die Anfangstemperatur.",
          "Eine Wand, die überall 20 °C warm ist und deren linke Oberfläche plötzlich auf 100 °C gebracht wird."
        ],
        "why": [
          "Das ist genau der Fall der stationären Simulation: eine ebene Wand mit festen Oberflächentemperaturen.",
          "Alle drei Simulationen brauchen feste Oberflächentemperaturen. Den Wärmeübergang von einem Fluid an die Wand rechnen sie nicht; du müsstest die Wandtemperatur vorher kennen. Nachlesen: Physikalisches Problem, Annahmen.",
          "Das ist der Standardfall der 2D-Simulation.",
          "Das ist der Standardfall der instationären Simulation."
        ],
        "correct": 1,
        "fehlvorstellungen": [
          "model_limits",
          null,
          "model_limits",
          "model_limits"
        ]
      }
    ]
  },
  "version": 192007228213121,
  "sourceVersions": {
    "C01": "1.6"
  }
};
