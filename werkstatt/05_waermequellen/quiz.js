window.WUE_TOPIC_DATA["T05"].quiz = {
  "questions": [
    {
      "id": "GEN-Q01",
      "kind": "Verstehen",
      "source": "Beleg im Projekt",
      "nachlesen": [
        "GEN-H03"
      ],
      "text": "Stell dir einen Metallstab vor, durch den seit vielen Stunden derselbe elektrische Strom geht. Dabei wird im ganzen Stab Wärme freigesetzt, und außen strömt immer gleich warme Luft vorbei. Wie groß ist der Wärmestrom, den der Stab jetzt an seine Umgebung abgibt?",
      "options": [
        "Null, denn im stationären Zustand wird keine Wärme mehr übertragen.",
        "Kleiner als die freigesetzte Leistung, denn der Stab wird immer wärmer.",
        "Gleich der freigesetzten Leistung, denn der Stab wird nicht mehr wärmer.",
        "Größer als die freigesetzte Leistung, denn gespeicherte Wärme kommt dazu."
      ],
      "why": [
        "Stationär heißt nur, dass sich die Temperaturen nicht mehr ändern. Der Strom setzt im Stab weiter Wärme frei. Gäbe der Stab sie nicht ab, würde er wieder wärmer.",
        "So ist es nur am Anfang. Je wärmer der Stab wird, desto mehr Wärme gibt er ab. Nach vielen Stunden gibt er genauso viel ab, wie in ihm freigesetzt wird, und wird nicht mehr wärmer.",
        "Im stationären Zustand ändert sich die gespeicherte Wärme nicht mehr. Von außen kommt keine Wärme dazu, also bleibt von der Energiebilanz nur $\\dot Q_\\mathrm{ab} = \\dot Q_\\mathrm{KV}$: Der Stab gibt genau die Wärme ab, die in ihm freigesetzt wird. Nachlesen: Grundlagen (Energiebilanz mit Quelle).",
        "Gespeicherte Wärme gibt der Stab nur ab, wenn er abkühlt. Hier bleibt seine Temperatur gleich, also bleibt auch die gespeicherte Wärme gleich."
      ],
      "correct": 2,
      "fehlvorstellungen": [
        "steady_no_heatflow",
        "source_never_steady",
        null,
        "source_vs_storage"
      ]
    },
    {
      "id": "GEN-Q02",
      "kind": "Verstehen",
      "source": "Beleg im Projekt",
      "bild": {
        "src": "05_waermequellen/abbildungen/quiz_quelle_profile.svg",
        "alt": "Vier Skizzen A bis D: Temperatur über dem Ort in der Wand, beide Oberflächen sind jeweils gleich warm. A: waagerechte Gerade. B: Bogen mit dem höchsten Punkt in der Mitte. C: zwei Geraden, die sich in der Mitte in einer Spitze treffen. D: Bogen mit dem tiefsten Punkt in der Mitte."
      },
      "nachlesen": [
        "GEN-H04"
      ],
      "text": "Stell dir eine Wand vor, in der überall gleich viel Wärme freigesetzt wird, zum Beispiel durch elektrischen Strom. Beide Seiten werden gleich gekühlt, deshalb sind beide Oberflächen gleich warm. Welche Skizze zeigt das stationäre Temperaturprofil in der Wand?",
      "options": [
        "Skizze A",
        "Skizze B",
        "Skizze C",
        "Skizze D"
      ],
      "why": [
        "So sähe das Temperaturprofil ohne Quelle aus. Mit Quelle muss die Wärme aus dem Inneren zu den Oberflächen übertragen werden. Dafür muss es innen wärmer sein als außen.",
        "Auf dem Weg von der Mitte nach außen kommt immer mehr freigesetzte Wärme dazu. Die Wärmestromdichte wird also zur Oberfläche hin größer, und nach dem Fourier'schen Gesetz wird das Profil dort steiler. In der Mitte ist es waagerecht, dort ist es am wärmsten. Weil überall gleich viel Wärme dazukommt, ist die Kurve eine Parabel. Nachlesen: Grundlagen (Warum das Profil gekrümmt ist).",
        "Gerade ist das Profil nur dort, wo unterwegs keine Wärme dazukommt. So sähe es aus, wenn nur eine dünne Schicht genau in der Mitte Wärme freisetzt. Hier wird sie aber in der ganzen Wand freigesetzt.",
        "Wärme wird vom Warmen zum Kalten übertragen. Bei diesem Profil ginge sie von den Oberflächen zur Mitte und käme nicht aus der Wand heraus."
      ],
      "correct": 1,
      "fehlvorstellungen": [
        "wall_without_source",
        null,
        "source_in_middle",
        "hottest_at_surface"
      ]
    },
    {
      "id": "GEN-Q03",
      "kind": "Vorhersagen",
      "source": "Beleg im Projekt",
      "nachlesen": [
        "GEN-H04"
      ],
      "text": "Stell dir eine 4 cm dicke Wand vor, in der überall gleich viel Wärme freigesetzt wird. Beide Seiten sind gleich gekühlt, im stationären Zustand ist die Mitte 5 K wärmer als die Oberflächen. Eine zweite Wand aus demselben Material hat dieselbe Quelldichte (Leistung je Volumen) und wird genauso gekühlt, ist aber 12 cm dick: Wie viel wärmer als ihre Oberflächen ist ihre Mitte?",
      "options": [
        "5 K",
        "15 K",
        "30 K",
        "45 K"
      ],
      "why": [
        "Gleich ist die Leistung je Volumen, nicht die gesamte Leistung. In der dickeren Wand wird insgesamt mehr Wärme freigesetzt, und der Weg aus der Mitte zur Oberfläche ist länger. Beides vergrößert den Unterschied.",
        "So wäre es, wenn nur eine Größe dreimal so groß würde. Hier sind es zwei: die Wärme, die durch jede Oberfläche hinaus muss, und der Weg aus der Mitte dorthin.",
        "Hier sind die beiden Verdreifachungen addiert, 3 + 3 = 6. Dreimal so viel Wärme auf einem dreimal so langen Weg wirkt aber als Produkt: 3 · 3 = 9.",
        "Für die Mitte gilt $T_\\mathrm{max} - T_\\mathrm{W} = \\frac{\\dot q_\\mathrm{KV} \\cdot (L/2)^2}{2 \\cdot \\lambda}$. Die Dicke $L$ steht im Quadrat. Ist die Wand dreimal so dick, wird der Unterschied also $3^2 = 9$-mal so groß: 9 · 5 K = 45 K. Nachlesen: Grundlagen (Warum das Profil gekrümmt ist)."
      ],
      "correct": 3,
      "fehlvorstellungen": [
        "thickness_squared",
        "thickness_squared",
        "thickness_squared",
        null
      ]
    },
    {
      "id": "GEN-Q04",
      "kind": "Verstehen",
      "source": "Beleg im Projekt",
      "nachlesen": [
        "GEN-H05"
      ],
      "bild": {
        "src": "05_waermequellen/abbildungen/quiz_wand_gedaemmt.svg",
        "alt": "Schnitt durch eine Wand mit einer Wärmequelle, die gerade eingeschaltet wurde. Links liegt eine ideale Dämmung an der Wand, rechts strömt Luft an ihr entlang; beschriftet ist auch der linke Rand der Wand."
      },
      "text": "Stell dir eine Wand vor, in der gerade eine Wärmequelle eingeschaltet wurde: Überall in ihr wird jetzt gleich viel Wärme freigesetzt. Links ist die Wand ideal gedämmt, rechts wird sie von Luft gekühlt. Was gilt ab jetzt immer am linken Rand der Wand?",
      "options": [
        "Die Temperatur bleibt dort gleich, denn durch den Rand wird keine Wärme übertragen.",
        "Die Temperatur ist dort so hoch wie in der Luft, denn die liegt hinter der Dämmung.",
        "Der Temperaturgradient ist dort null, denn durch den Rand wird keine Wärme übertragen.",
        "Der Temperaturgradient ist dort am größten, denn an der Dämmung staut sich die Wärme."
      ],
      "why": [
        "Durch den Rand wird tatsächlich keine Wärme übertragen. Aber auch direkt am Rand wird Wärme freigesetzt, und sie kann nur nach rechts hinaus. Deshalb steigt die Temperatur links, im stationären Zustand ist es dort sogar am wärmsten.",
        "Die ideale Dämmung trennt die Wand von der Luft, zwischen beiden wird keine Wärme übertragen. Deshalb gleichen sich ihre Temperaturen nicht an. Auch rechts ist die Wand wärmer als die Luft, sonst könnte sie dort keine Wärme abgeben.",
        "Nach dem Fourier'schen Gesetz ist $\\dot q = -\\lambda \\cdot \\frac{dT}{dx}$. Ist $\\dot q$ am Rand null, dann ist es auch der Temperaturgradient: Das Temperaturprofil läuft waagerecht auf den Rand zu. Wie warm es dort wird, ist damit nicht vorgegeben, das stellt sich ein. Nachlesen: Grundlagen (Drei Arten von Randbedingungen).",
        "Ein großer Temperaturgradient gehört zu einer großen Wärmestromdichte, und die ist am gedämmten Rand null. Am größten sind beide rechts, denn dort gibt die Wand ihre ganze Wärme ab."
      ],
      "correct": 2,
      "fehlvorstellungen": [
        "adiabatic_boundary",
        "surface_vs_air",
        null,
        "adiabatic_boundary"
      ]
    },
    {
      "id": "GEN-Q05",
      "kind": "Vorhersagen",
      "source": "Beleg im Projekt",
      "nachlesen": [
        "GEN-H06",
        "GEN-EX02"
      ],
      "bild": {
        "src": "05_waermequellen/abbildungen/quiz_wand_zwei_temperaturen.svg",
        "alt": "Schnitt durch eine Wand mit gleichmäßig verteilter Wärmequelle. Die linke Oberfläche ist als kältere, die rechte als wärmere beschriftet; in der Wand sind die Mitte und etwas rechts davon die wärmste Stelle eingezeichnet. Nicht maßstäblich."
      },
      "text": "Stell dir eine Wand vor, in der überall gleich viel Wärme freigesetzt wird. Ihre rechte Oberfläche ist wärmer als ihre linke; am wärmsten ist es in der Wand, etwas rechts von der Mitte. Wie verteilt sich die abgegebene Wärme im stationären Zustand auf die beiden Seiten?",
      "options": [
        "Links mehr, rechts weniger",
        "Links und rechts gleich viel",
        "Rechts mehr, links weniger",
        "Links alles, rechts gar nichts"
      ],
      "why": [
        "Von der wärmsten Stelle aus wird die Wärme nach beiden Seiten übertragen. Links von ihr liegt mehr als die Hälfte der Wand, und alles, was dort freigesetzt wird, wird links abgegeben. Beispiel: Eine 10 cm dicke Wand mit 150.000 $\\frac{\\mathrm{W}}{\\mathrm{m}^3}$ und $\\lambda$ = 15 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ ist links 20 °C und rechts 40 °C warm. Sie gibt links 10.500 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ ab und rechts 4500 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$. Nachlesen: Grundlagen (Oberflächen verschieden warm); Versuch 2.",
        "Das gilt nur, wenn beide Oberflächen gleich warm sind. Dann liegt die wärmste Stelle genau in der Mitte. Hier liegt sie weiter rechts, also wird mehr als die Hälfte der Wärme nach links übertragen.",
        "Wie viel Wärme aus der Wand an eine Oberfläche kommt, bestimmt der Temperaturgradient dort, nicht die Temperatur der Oberfläche. Rechts ist der Weg von der wärmsten Stelle kurz, und das Profil ist am Rand flacher als links.",
        "Ohne Quelle würde die Wand rechts Wärme aufnehmen und links abgeben. Hier ist es aber in der Wand am wärmsten. Die Temperatur fällt also auch zur rechten Oberfläche hin, und auch dort wird Wärme abgegeben."
      ],
      "correct": 0,
      "fehlvorstellungen": [
        null,
        "equal_split",
        "warmer_side",
        "wall_without_source"
      ]
    },
    {
      "id": "GEN-Q06",
      "kind": "Anwenden",
      "source": "Beleg im Projekt",
      "nachlesen": [
        "GEN-H07",
        "GEN-H04"
      ],
      "bild": {
        "src": "05_waermequellen/abbildungen/quiz_schicht.svg",
        "alt": "Schnitt durch eine 8 cm dicke Schicht, in der eine Reaktion überall 25.000 Watt pro Kubikmeter freisetzt, Wärmeleitfähigkeit 0,8 Watt pro Meter und Kelvin; links und rechts strömt Luft mit 20 Grad Celsius vorbei, alpha ist 20 Watt pro Quadratmeter und Kelvin."
      },
      "text": "Stell dir eine 8 cm dicke Schicht vor, in der eine Reaktion überall 25.000 $\\frac{\\mathrm{W}}{\\mathrm{m}^3}$ freisetzt; ihr Material hat $\\lambda$ = 0,8 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$. Auf beiden Seiten kühlt Luft mit 20 °C und $\\alpha$ = 20 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$, Strahlung vernachlässigst du. Wie warm ist die Schicht im stationären Zustand an ihrer wärmsten Stelle?",
      "options": [
        "45 °C",
        "95 °C",
        "120 °C",
        "170 °C"
      ],
      "why": [
        "Das sind die 20 °C der Luft plus 25 K von der Oberfläche bis zur Mitte. So gerechnet wäre die Oberfläche so warm wie die Luft und könnte keine Wärme abgeben. Es fehlen 50 K zwischen Luft und Oberfläche.",
        "Auf jeder Seite muss die Wärme der halben Schicht hinaus: $\\dot q_\\mathrm{KV} \\cdot L/2$ = 1000 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$. Dafür ist die Oberfläche $\\frac{\\dot q_\\mathrm{KV} \\cdot L/2}{\\alpha}$ = 50 K wärmer als die Luft, also 70 °C warm. Bis zur Mitte kommen $\\frac{\\dot q_\\mathrm{KV} \\cdot (L/2)^2}{2 \\cdot \\lambda}$ = 25 K dazu. Nachlesen: Grundlagen (Gekühlt durch ein Fluid).",
        "Hier ist die halbe Schicht wie eine Wand ohne Quelle gerechnet, durch die überall 1000 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ übertragen werden. Das ergibt 50 K statt 25 K. Mit Quelle ist die Wärmestromdichte in der Mitte null und erreicht 1000 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ erst an der Oberfläche.",
        "Hier steht für den Weg aus der Mitte die ganze Dicke 8 cm in der Formel. Das ergibt 100 K statt 25 K. Die Schicht wird auf beiden Seiten gekühlt, von der Mitte zur Oberfläche sind es nur 4 cm."
      ],
      "correct": 1,
      "fehlvorstellungen": [
        "surface_vs_air",
        null,
        "wall_without_source",
        "half_thickness"
      ]
    },
    {
      "id": "GEN-Q07",
      "kind": "Vorhersagen",
      "source": "Beleg im Projekt",
      "nachlesen": [
        "GEN-H07",
        "GEN-EX04"
      ],
      "text": "Stell dir eine Schicht vor, in der eine Reaktion überall gleich viel Wärme freisetzt; auf beiden Seiten kühlt Luft. Du ersetzt das Material durch eines, das Wärme schlechter leitet. Dicke, Quelle und Kühlung bleiben gleich: Wie warm sind Oberfläche und Mitte im neuen stationären Zustand?",
      "options": [
        "Oberfläche wie vorher, Mitte wie vorher",
        "Oberfläche kälter, Mitte wärmer",
        "Oberfläche wärmer, Mitte wärmer",
        "Oberfläche wie vorher, Mitte wärmer"
      ],
      "why": [
        "So ist es in einer Wand ohne Quelle mit fest vorgegebenen Oberflächentemperaturen (Thema 1). Hier muss dieselbe Wärme aus dem Inneren hinaus. Leitet das Material schlechter, ist dafür ein größerer Temperaturunterschied nötig.",
        "Eine kältere Oberfläche würde weniger Wärme abgeben. Im stationären Zustand muss aber alles hinaus, was die Quelle freisetzt, und das ist so viel wie vorher. Also bleibt auch die Oberfläche so warm wie vorher.",
        "Für die Mitte stimmt das. Eine wärmere Oberfläche würde aber mehr Wärme abgeben, als die Quelle freisetzt. Bei gleichem $\\alpha$ und gleicher Luft gehört zur selben Abgabe dieselbe Oberflächentemperatur.",
        "Die Oberfläche folgt aus der Bilanz: $T_\\mathrm{W} = T_\\infty + \\frac{\\dot q_\\mathrm{KV} \\cdot L/2}{\\alpha}$, darin kommt $\\lambda$ nicht vor. Der Unterschied zur Mitte wächst, wenn $\\lambda$ sinkt. Beispiel: 10 cm dick, 37.500 $\\frac{\\mathrm{W}}{\\mathrm{m}^3}$, $\\alpha$ = 25 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$, Luft 15 °C. Sinkt $\\lambda$ von 1,2 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ auf 0,6 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$, bleibt die Oberfläche bei 90 °C, die Mitte wird 168 °C statt 129 °C warm. Nachlesen: Grundlagen (Gekühlt durch ein Fluid); Versuch 4."
      ],
      "correct": 3,
      "fehlvorstellungen": [
        "wall_without_source",
        "conductivity_vs_surface",
        "conductivity_vs_surface",
        null
      ]
    },
    {
      "id": "GEN-Q08",
      "kind": "Modellgrenzen",
      "source": "Beleg im Projekt",
      "nachlesen": [
        "GEN-H11",
        "GEN-H13"
      ],
      "text": "Stell dir vor, du stellst in der Simulation „Von Luft gekühlt“ 100.000 $\\frac{\\mathrm{W}}{\\mathrm{m}^3}$ und $\\alpha$ = 10 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ ein. Die Oberfläche wird dort 515 °C warm. Eine echte Wand bliebe viel kälter: Welchen Weg der Wärme lässt die Simulation weg?",
      "options": [
        "Die Strahlung von der Oberfläche an die Umgebung",
        "Die Wärmeleitung aus der Mitte an die Oberfläche",
        "Die Konvektion von der Oberfläche an die Luft",
        "Die Abgabe über die zweite Oberfläche der Wand"
      ],
      "why": [
        "Nach dem Stefan-Boltzmann-Gesetz strahlt eine heiße Oberfläche viel Wärme ab (Thema 3). Rechnest du mit $\\varepsilon$ = 0,9 und einer Umgebung von 15 °C, wird die Oberfläche etwa 228 °C warm statt 515 °C. An der Oberfläche berücksichtigt die Simulation nur die Konvektion. Wird es dort heiß, zeigt sie deshalb viel zu hohe Temperaturen. Nachlesen: Problem und Annahmen der Simulationen.",
        "Sie ist enthalten und bestimmt, wie viel wärmer die Mitte ist als die Oberfläche. Du stellst sie mit $\\lambda$ ein. An der Temperatur der Oberfläche ändert $\\lambda$ nichts.",
        "Sie ist der einzige Weg, auf dem die Wand in der Simulation Wärme abgibt. Jede Seite muss 5000 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ loswerden, und mit $\\alpha$ = 10 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ sind dafür 500 K Unterschied zur Luft nötig.",
        "In der Simulation werden beide Seiten gleich gekühlt, jede gibt die Hälfte der Wärme ab. Das siehst du am Temperaturprofil: Es ist links und rechts gleich."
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
  "version": 92184508830905,
  "sourceVersion": "0.1"
};
