window.WUE_TOPIC_DATA["T02"].quiz = {
  "questions": [
    {
      "id": "CONV-Q01",
      "kind": "Verstehen",
      "source": "Beleg im Projekt",
      "bild": {
        "src": "02_convection/abbildungen/quiz_grenzschicht.svg",
        "alt": "Warme Platte, an der kühlere Luft entlangströmt; ein gestrichelter Rahmen markiert die Luft direkt an der Oberfläche."
      },
      "nachlesen": [
        "CONV-H07",
        "CONV-H08"
      ],
      "text": "Stell dir eine warme Platte vor, an der kühlere Luft entlangströmt (siehe Skizze). Wie wird die Wärme direkt an der Oberfläche an die Luft übertragen?",
      "options": [
        "Vor allem durch die Strömung: Direkt an der Oberfläche überwiegt der Transport mit der vorbeiströmenden Luft.",
        "Gar nicht: Die Luft direkt an der Oberfläche ruht, und ohne Strömung nimmt sie keine Wärme auf.",
        "Durch Wärmeleitung in der Luft; deshalb hängt $\\alpha$ nur von der Wärmeleitfähigkeit der Luft ab.",
        "Durch Wärmeleitung in der Luft, die dort haftet; die Strömung beeinflusst, wie dick die Temperaturgrenzschicht ist."
      ],
      "why": [
        "Direkt an der Oberfläche haftet die Luft und ruht. Dort kann die Strömung nichts mitnehmen; es wirkt nur Wärmeleitung in der Luft.",
        "Auch ruhende Luft überträgt Wärme, und zwar durch Wärmeleitung. Genau das geschieht direkt an der Oberfläche.",
        "Der erste Teil stimmt. Wie dick die Temperaturgrenzschicht ist, hängt aber von der Strömung ab, und mit ihr ändert sich $\\alpha$. Deshalb ist $\\alpha$ kein Stoffwert.",
        "Direkt an der Oberfläche ruht die Luft, dort wirkt nur Wärmeleitung; mit wachsendem Abstand von der Oberfläche kommt der Transport durch die Strömung hinzu. In der Temperaturgrenzschicht ändert sich die Temperatur der Luft von $T_\\mathrm{W}$ auf $T_\\infty$. Je schneller die Luft strömt, desto dünner ist diese Grenzschicht und desto größer ist $\\alpha \\approx \\frac{\\lambda}{\\delta_T}$. Nachlesen: Grundlagen (Wärmeübergangskoeffizient)."
      ],
      "correct": 3,
      "fehlvorstellungen": [
        "wall_conduction",
        "wall_conduction",
        "alpha_material",
        null
      ]
    },
    {
      "id": "CONV-Q02",
      "kind": "Verstehen",
      "source": "Beleg im Projekt",
      "nachlesen": [
        "CONV-H02",
        "CONV-H07",
        "CONV-H08"
      ],
      "text": "Stell dir vor, du sitzt in einem Zimmer mit 25 °C und schaltest einen Ventilator ein. Deine Haut ist wärmer als die Luft. Die Luft bleibt 25 °C warm, strömt aber jetzt schneller an deinem Arm vorbei. Welche Aussage stimmt?",
      "options": [
        "Ohne Ventilator wird keine Wärme an die Luft übertragen, weil die Luft dann nicht strömt.",
        "Ohne Ventilator entsteht freie Konvektion; der Ventilator prägt zusätzlich eine Strömung auf und erhöht hier $\\alpha$.",
        "$\\alpha$ bleibt gleich, weil $\\alpha$ ein Stoffwert der Luft ist und die Luft dieselbe bleibt.",
        "$\\alpha$ wird kleiner, weil freie Konvektion größere Werte von $\\alpha$ liefert als erzwungene."
      ],
      "why": [
        "Auch ohne Ventilator strömt die Luft: Am warmen Arm wird sie erwärmt, ihre Dichte sinkt, und sie steigt auf. Das ist freie Konvektion.",
        "Der Ventilator prägt die Strömung von außen auf. Die schnellere Strömung macht die Temperaturgrenzschicht dünner, $\\alpha$ wird größer, und bei gleicher Temperaturdifferenz wird mehr Wärme übertragen. Nachlesen: Überblick (Begriffe); Grundlagen (Häufiger Denkfehler).",
        "$\\alpha$ hängt nicht nur vom Fluid ab, sondern auch von der Geometrie und von Art und Geschwindigkeit der Strömung. Dieselbe Luft kühlt bei Wind stärker als bei Windstille.",
        "In der Regel ist es umgekehrt, und am selben Arm macht die schnellere Strömung $\\alpha$ größer. Typische Werte in Gasen in $\\frac{\\mathrm{W}}{\\mathrm{m}^2 \\cdot \\mathrm{K}}$: freie Konvektion 3 bis 50, erzwungene Konvektion 10 bis 250."
      ],
      "correct": 1,
      "fehlvorstellungen": [
        "free_vs_forced",
        null,
        "alpha_material",
        "free_vs_forced"
      ]
    },
    {
      "id": "CONV-Q03",
      "kind": "Anwenden",
      "source": "Beleg im Projekt",
      "bild": {
        "src": "02_convection/abbildungen/quiz_backofentuer.svg",
        "alt": "Backofentür mit 0,3 Quadratmeter Fläche; Oberfläche außen 55 Grad Celsius, Küchenluft 20 Grad Celsius, Wärmeübergangskoeffizient 10 Watt pro Quadratmeter und Kelvin."
      },
      "nachlesen": [
        "CONV-H06",
        "CONV-H09"
      ],
      "text": "Stell dir die Außenseite einer Backofentür vor: 0,3 m² groß und 55 °C warm. Die Luft in der Küche hat 20 °C, und $\\alpha = 10\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2 \\cdot \\mathrm{K}}$. Wie groß ist der Wärmestrom von der Tür an die Küchenluft?",
      "options": [
        "105 W",
        "350 W",
        "165 W",
        "1,05 W"
      ],
      "why": [
        "$\\dot Q = \\alpha \\cdot A \\cdot (T_\\mathrm{W} - T_\\infty) = 10 \\cdot 0{,}3 \\cdot (55 - 20)\\ \\mathrm{W} = 105\\ \\mathrm{W}$. Nachlesen: Grundlagen (Newton'sches Abkühlungsgesetz, Beispiel).",
        "350 ist die Wärmestromdichte in $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$. Für den Wärmestrom musst du noch mit der Fläche von 0,3 m² multiplizieren.",
        "Hier wurde mit der Temperatur der Tür statt mit der Temperaturdifferenz gerechnet. Es zählt der Unterschied zwischen Tür und Luft: 35 K.",
        "Hier wurde durch $\\alpha$ geteilt statt mit $\\alpha$ multipliziert. Mit größerem $\\alpha$ wird mehr Wärme übertragen, nicht weniger."
      ],
      "correct": 0,
      "fehlvorstellungen": [
        null,
        "rate_vs_flux",
        "absolute_vs_difference",
        "newton_formula"
      ]
    },
    {
      "id": "CONV-Q04",
      "kind": "Vorhersagen",
      "source": "Beleg im Projekt",
      "nachlesen": [
        "CONV-H06",
        "CONV-H21",
        "CONV-EX02",
        "CONV-EX03"
      ],
      "text": "Stell dir einen Luftstrom mit 70 °C vor, in dem zwei gleich große Platten mit demselben $\\alpha$ stecken. Platte A wird auf 90 °C geheizt, Platte B auf 40 °C gekühlt. Was gilt?",
      "options": [
        "A überträgt mehr Wärme als B, weil A die höhere Temperatur hat.",
        "Beide geben Wärme an die Luft ab, B aber weniger, weil sie kälter ist.",
        "Beide übertragen gleich viel Wärme, weil $\\alpha$ und Fläche gleich sind.",
        "B nimmt Wärme aus der Luft auf, und zwar mehr, als A an die Luft abgibt."
      ],
      "why": [
        "Es zählt nicht, wie warm eine Platte ist, sondern ihre Differenz zur Luft: bei A $+20\\ \\mathrm{K}$, bei B $-30\\ \\mathrm{K}$. Dem Betrag nach ist sie bei B größer.",
        "Wärme wird vom Warmen zum Kalten übertragen. B ist kälter als die Luft, also nimmt B Wärme aus der Luft auf.",
        "Der Wärmestrom hängt auch von der Temperaturdifferenz ab: $\\dot Q = \\alpha \\cdot A \\cdot (T_\\mathrm{W} - T_\\infty)$. Bei A sind es $+20\\ \\mathrm{K}$, bei B $-30\\ \\mathrm{K}$.",
        "Bei A ist $T_\\mathrm{W} - T_\\infty = 20\\ \\mathrm{K}$, A gibt Wärme ab. Bei B ist $T_\\mathrm{W} - T_\\infty = -30\\ \\mathrm{K}$: $\\dot Q$ ist negativ, B nimmt Wärme auf, und zwar 1,5-mal so viel. Nachlesen: Grundlagen (Newton'sches Abkühlungsgesetz); Kernaussage 2; Versuch 2."
      ],
      "correct": 3,
      "fehlvorstellungen": [
        "absolute_vs_difference",
        "direction",
        "absolute_vs_difference",
        null
      ]
    },
    {
      "id": "CONV-Q05",
      "kind": "Verstehen",
      "source": "Beleg im Projekt",
      "bild": {
        "src": "02_convection/abbildungen/quiz_kuehlkoerper.svg",
        "alt": "Kühlkörper: mehrere gerade Rippen auf einer Grundplatte mit 80 Grad Celsius; Luft mit 20 Grad Celsius strömt zwischen den Rippen hindurch."
      },
      "nachlesen": [
        "CONV-H10",
        "CONV-H11",
        "CONV-H12"
      ],
      "text": "Stell dir einen Kühlkörper vor: Rippen aus Aluminium sitzen auf einer 80 °C warmen Grundplatte, und Luft mit 20 °C strömt zwischen ihnen hindurch (siehe Skizze). Welche Aussage über die Rippen stimmt?",
      "options": [
        "Eine Rippe ist im Mittel kälter als die Grundplatte, auf der sie sitzt.",
        "Selbst eine ideale Rippe mit $\\lambda \\to \\infty$ hätte einen Rippenwirkungsgrad unter 1.",
        "Schlecht leitende Rippen wären besser, weil in ihnen eine größere Temperaturdifferenz entsteht.",
        "Der Verstärkungsfaktor einer Rippe ist wie ein Wirkungsgrad höchstens 1."
      ],
      "why": [
        "In der Rippe wird Wärme durch Wärmeleitung vom Fuß zur Spitze transportiert und über die Oberfläche an die Luft abgegeben. Wärmeleitung setzt nach dem Fourier'schen Gesetz einen Temperaturgradienten voraus: Die Temperatur sinkt vom Fuß zur Spitze, die Rippe wird zur Spitze hin kälter. Nur eine ideale Rippe ($\\lambda \\to \\infty$) wäre überall so warm wie ihr Fuß. Nachlesen: Grundlagen (Rippen); Vertiefung (Verstärkungsfaktor und Rippenwirkungsgrad).",
        "Die ideale Rippe leitet unendlich gut und ist überall so warm wie ihr Fuß. Deshalb ist ihr Rippenwirkungsgrad genau 1; mit ihr wird jede reale Rippe verglichen.",
        "In einer schlecht leitenden Rippe fällt die Temperatur steil ab; ihr äußerer Teil ist kaum wärmer als die Luft und gibt wenig Wärme ab. Für den Wärmestrom zählt die Differenz zwischen Rippe und Luft, nicht die zwischen Fuß und Spitze.",
        "Der Verstärkungsfaktor vergleicht den Wärmestrom der Rippe mit dem der Wand ohne Rippe auf der Fläche $A_\\mathrm{quer}$. Er ist kein Wirkungsgrad: Mit den Standardwerten der Simulation „Mit Rippe“ ist er 50,2."
      ],
      "correct": 0,
      "fehlvorstellungen": [
        null,
        "effectiveness_vs_efficiency",
        "fin_material",
        "effectiveness_vs_efficiency"
      ]
    },
    {
      "id": "CONV-Q06",
      "kind": "Vorhersagen",
      "source": "Beleg im Projekt",
      "bild": {
        "src": "02_convection/abbildungen/quiz_rippen_laenge.svg",
        "alt": "Zwei Rippen auf einer Wand mit 80 Grad Celsius: Rippe A ist 30 Millimeter lang, Rippe B 60 Millimeter; Luft mit 20 Grad Celsius strömt an beiden vorbei."
      },
      "nachlesen": [
        "CONV-H10",
        "CONV-H21",
        "CONV-EX05"
      ],
      "text": "Stell dir zwei Rippen aus Aluminium vor, die sich nur in der Länge unterscheiden: Rippe A ist 30 mm lang, Rippe B 60 mm. Beide sitzen auf derselben 80 °C warmen Wand, und Luft mit 20 °C strömt an ihnen vorbei. Was gilt für Rippe B im Vergleich zu Rippe A?",
      "options": [
        "Sie gibt doppelt so viel Wärme ab, und ihre Spitze ist so warm wie bei A.",
        "Sie gibt doppelt so viel Wärme ab, und ihre Spitze ist kälter als bei A.",
        "Sie gibt mehr, aber nicht doppelt so viel Wärme ab, und ihre Spitze ist kälter als bei A.",
        "Sie gibt mehr, aber nicht doppelt so viel Wärme ab, und ihre Spitze ist so warm wie bei A."
      ],
      "why": [
        "Das würde nur gelten, wenn beide Rippen überall so warm wären wie die Wand. Die Rippe wird aber zur Spitze hin kälter: Das zusätzliche Stück von B ist kälter als die ersten 30 mm und gibt weniger Wärme ab.",
        "Die Spitze ist tatsächlich kälter. Gerade deshalb gibt das zusätzliche Stück weniger Wärme ab als die ersten 30 mm, und der Wärmestrom wird nicht doppelt so groß.",
        "Auf dem längeren Weg gibt die Rippe mehr Wärme ab, und die Temperatur fällt bis zur Spitze weiter ab. Das zusätzliche Stück ist kälter als die ersten 30 mm und gibt weniger Wärme ab. Mit den übrigen Standardwerten der Simulation „Mit Rippe“: 3,45 W statt 1,96 W, die Spitze 67,4 °C statt 76,3 °C. Nachlesen: Grundlagen (Rippen); Kernaussage 3; Versuch 5.",
        "Beim Wärmestrom stimmt das. Die Spitze von B ist aber kälter: Auf dem längeren Weg gibt die Rippe mehr Wärme ab, und die Temperatur fällt weiter ab."
      ],
      "correct": 2,
      "fehlvorstellungen": [
        "fin_linear",
        "fin_linear",
        null,
        "fin_temperature"
      ]
    },
    {
      "id": "CONV-Q07",
      "kind": "Vorhersagen",
      "source": "Beleg im Projekt",
      "nachlesen": [
        "CONV-H11",
        "CONV-H21",
        "CONV-EX06"
      ],
      "text": "Stell dir dieselbe Rippe aus Aluminium einmal in Luft mit $\\alpha = 25\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2 \\cdot \\mathrm{K}}$ und einmal in Wasser ohne aufgeprägte Strömung mit $\\alpha = 200\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2 \\cdot \\mathrm{K}}$ vor. Der Fuß ist jeweils 80 °C warm, das Fluid 20 °C. Wo lohnt sich die Rippe mehr, gemessen am Verstärkungsfaktor?",
      "options": [
        "Im Wasser, weil die Rippe dort mehr Wärme abgibt als in Luft.",
        "In Luft, weil sie dort den Wärmestrom der Wand stärker vervielfacht.",
        "Im Wasser, weil das große $\\alpha$ die Rippe bis zur Spitze warm hält.",
        "In beiden gleich, weil der Verstärkungsfaktor nur von Material und Maßen abhängt."
      ],
      "why": [
        "Im Wasser gibt die Rippe tatsächlich mehr Wärme ab (14,87 W statt 3,01 W), die Wand ohne Rippe aber auch (0,48 W statt 0,06 W). Ob sich die Rippe lohnt, zeigt dieser Vergleich, also der Verstärkungsfaktor: im Wasser 31,0, in Luft 50,2.",
        "Der Verstärkungsfaktor vergleicht den Wärmestrom der Rippe mit dem der Wand ohne Rippe auf derselben Fläche. Mit den übrigen Standardwerten der Simulation „Mit Rippe“ ist er in Luft 50,2 und im Wasser 31,0: Je größer $\\alpha$, desto kleiner der Verstärkungsfaktor. Nachlesen: Vertiefung (Verstärkungsfaktor); Kernaussage 4; Versuch 6.",
        "Ein großes $\\alpha$ kühlt die Rippe stärker, und ihre Temperatur fällt zur Spitze hin schneller ab. Mit den Standardwerten ist die Spitze im Wasser nur 41,5 °C warm, in Luft 70,7 °C.",
        "Der Verstärkungsfaktor hängt auch von $\\alpha$ ab. Mit den Standardwerten sinkt er von 50,2 in Luft auf 31,0 im Wasser."
      ],
      "correct": 1,
      "fehlvorstellungen": [
        "fin_alpha",
        null,
        "fin_temperature",
        "fin_alpha"
      ]
    },
    {
      "id": "CONV-Q08",
      "kind": "Modellgrenzen",
      "source": "Beleg im Projekt",
      "nachlesen": [
        "CONV-H16",
        "CONV-H07"
      ],
      "text": "Stell dir vor, du möchtest die folgenden vier Situationen mit den Simulationen nachstellen. Welche lässt sich mit keiner der beiden Simulationen direkt nachstellen?",
      "options": [
        "Eine 0,5 m² große Platte mit 60 °C in Luft mit 20 °C, für die $\\alpha = 10\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2 \\cdot \\mathrm{K}}$ bekannt ist.",
        "Eine 100 mm lange Rippe aus Kupfer an einer 90 °C warmen Wand, in Luft mit 25 °C und $\\alpha = 40\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2 \\cdot \\mathrm{K}}$.",
        "Eine 0,2 m² große Platte mit 80 °C in Luft mit 20 °C; von der Luft sind nur die Geschwindigkeit ($5\\ \\frac{\\mathrm{m}}{\\mathrm{s}}$) und die Stoffwerte bekannt.",
        "Eine 40 mm lange Rippe aus Edelstahl an einer 60 °C warmen Wand, in Luft mit 20 °C und $\\alpha = 150\\ \\frac{\\mathrm{W}}{\\mathrm{m}^2 \\cdot \\mathrm{K}}$."
      ],
      "why": [
        "Das ist ein Fall für die Simulation „Ohne Rippe“: $\\alpha$, Fläche und beide Temperaturen lassen sich dort einstellen.",
        "Das ist ein Fall für die Simulation „Mit Rippe“: Für Kupfer stellst du $\\lambda$ auf etwa 400 $\\frac{\\mathrm{W}}{\\mathrm{m} \\cdot \\mathrm{K}}$; Länge, $\\alpha$ und beide Temperaturen lassen sich ebenfalls einstellen.",
        "Beide Simulationen brauchen $\\alpha$ als Eingabe; aus Geschwindigkeit und Stoffwerten berechnen sie $\\alpha$ nicht. Dafür bestimmst du in der Vorlesung zuerst die Nußelt-Zahl mit einer Gleichung aus der Formelsammlung. Nachlesen: Physikalisches Problem (Annahmen); Grundlagen (Wärmeübergangskoeffizient).",
        "Auch das ist ein Fall für die Simulation „Mit Rippe“: Für Edelstahl stellst du $\\lambda$ auf etwa 15 $\\frac{\\mathrm{W}}{\\mathrm{m} \\cdot \\mathrm{K}}$; Länge, $\\alpha$ und beide Temperaturen lassen sich ebenfalls einstellen."
      ],
      "correct": 2,
      "fehlvorstellungen": [
        "model_limits",
        "model_limits",
        null,
        "model_limits"
      ]
    }
  ],
  "version": 156196291427937,
  "sourceVersion": "1.1"
};
