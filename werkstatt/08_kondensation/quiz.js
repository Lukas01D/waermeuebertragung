window.WUE_TOPIC_DATA["T08"].quiz = {
  "questions": [
    {
      "id": "PHA-Q01",
      "kind": "Verstehen",
      "source": "Beleg im Projekt",
      "nachlesen": [
        "PHA-H03",
        "PHA-EX01"
      ],
      "bild": {
        "src": "08_kondensation/abbildungen/quiz_topf.svg",
        "alt": "Topf mit siedendem Wasser auf einer eingeschalteten Herdplatte; ein Thermometer im Wasser zeigt 100 Grad Celsius, über dem Topf steigt Dampf auf."
      },
      "text": "Stell dir einen Topf auf dem Herd vor. Das Wasser siedet, das Thermometer bleibt bei 100 °C stehen, und der Herd heizt weiter. Was geschieht mit der Energie von Wasser und entstandenem Dampf zusammen?",
      "options": [
        "Sie nimmt ab, weil der Dampf Wärme aus dem Topf mitnimmt.",
        "Sie nimmt zu, weil beim Verdampfen Wärme aufgenommen wird.",
        "Sie bleibt gleich, weil sich die Temperatur nicht ändert.",
        "Sie bleibt gleich, weil der Herd nur noch die Luft erwärmt."
      ],
      "why": [
        "Der Dampf nimmt tatsächlich Energie mit. Gefragt ist aber nach Wasser und Dampf zusammen, und ihnen führt der Herd weiter Wärme zu.",
        "Jedes Kilogramm Wasser nimmt beim Verdampfen die Verdampfungsenthalpie $\\Delta H_\\mathrm{v}$ auf, bei 100 °C sind das 2257 $\\frac{\\mathrm{kJ}}{\\mathrm{kg}}$. Wärmer wird es dabei nicht. Nachlesen: Grundlagen (Wärme ohne Temperaturänderung); Versuch 1.",
        "Gleiche Temperatur heißt nicht gleiche Energie. Die zugeführte Wärme wird für den Phasenwechsel gebraucht, nicht für eine höhere Temperatur.",
        "Ein Teil der Wärme geht an die Luft, das war aber auch vor dem Sieden so. Es entsteht ständig neuer Dampf. Daran siehst du, dass das Wasser weiter Wärme aufnimmt."
      ],
      "correct": 1,
      "fehlvorstellungen": [
        "boiling_heat_lost",
        null,
        "temperature_as_energy",
        "boiling_heat_lost"
      ]
    },
    {
      "id": "PHA-Q02",
      "kind": "Anwenden",
      "source": "Beleg im Projekt",
      "nachlesen": [
        "PHA-H03",
        "PHA-H09"
      ],
      "text": "Stell dir eine 80 °C warme Wand vor, an der jede Sekunde 0,01 kg Sattdampf mit 100 °C kondensieren. Das Kondensat läuft ab, ohne sich weiter abzukühlen. Für Wasser gilt $\\Delta H_\\mathrm{v}$ = 2257 $\\frac{\\mathrm{kJ}}{\\mathrm{kg}}$ und $c_p$ = 4,2 $\\frac{\\mathrm{kJ}}{\\mathrm{kg}\\cdot\\mathrm{K}}$. Welcher Wärmestrom wird dabei an die Wand übertragen?",
      "options": [
        "0 kW",
        "0,84 kW",
        "22,6 kW",
        "451 kW"
      ],
      "why": [
        "Das ergibt $\\dot m \\cdot c_p \\cdot \\Delta T$, wenn Dampf und Kondensat beide 100 °C warm sind. Diese Gleichung gilt nur ohne Phasenwechsel. Beim Kondensieren wird die Verdampfungsenthalpie frei, auch wenn die Temperatur gleich bleibt.",
        "Das ist $\\dot m \\cdot c_p \\cdot 20\\ \\mathrm{K}$, also die Wärme, die das Kondensat beim Abkühlen auf 80 °C abgeben würde. Es kühlt sich hier aber nicht ab, und die viel größere Verdampfungsenthalpie fehlt.",
        "$\\dot Q = \\dot m \\cdot \\Delta H_\\mathrm{v} = 0{,}01 \\cdot 2257\\ \\mathrm{kW}$ = 22,6 kW. Die Wandtemperatur brauchst du dafür nicht, sie bestimmt mit, wie viel Dampf je Sekunde kondensiert. Nachlesen: Grundlagen (Wärme ohne Temperaturänderung).",
        "Hier ist zusätzlich mit 20 K multipliziert. Die Verdampfungsenthalpie gilt je Kilogramm, nicht je Kelvin. An der Einheit merkst du es: Heraus kommt $\\mathrm{kW}\\cdot\\mathrm{K}$, das ist kein Wärmestrom."
      ],
      "correct": 2,
      "fehlvorstellungen": [
        "temperature_as_energy",
        "sensible_for_latent",
        null,
        "latent_times_delta_t"
      ]
    },
    {
      "id": "PHA-Q03",
      "kind": "Vorhersagen",
      "source": "Beleg im Projekt",
      "nachlesen": [
        "PHA-H05",
        "PHA-EX03"
      ],
      "text": "Stell dir eine senkrechte Wand vor, an der Dampf kondensiert. Die Wand ist überall gleich kalt, der Film läuft glatt und laminar nach unten. Wo ist der örtliche Wärmeübergangskoeffizient $\\alpha$ am größten?",
      "options": [
        "Oben, weil der Film dort am dünnsten ist.",
        "Unten, weil dort das meiste Kondensat ankommt.",
        "Unten, weil der Film dort am schnellsten läuft.",
        "Überall gleich, weil die Wand gleich kalt ist."
      ],
      "why": [
        "Im glatten Film wird Wärme nur durch Leitung übertragen, deshalb gilt $\\alpha = \\frac{\\lambda_\\mathrm{l}}{\\delta}$. Oben beginnt der Film. Dort ist $\\delta$ am kleinsten und $\\alpha$ am größten. Nachlesen: Grundlagen (Der Kondensatfilm: die Wasserhauttheorie); Versuch 3.",
        "Unten läuft tatsächlich am meisten Kondensat. Der Film ist dort aber am dicksten, und ein dicker Film ist ein größerer Widerstand für die Wärme.",
        "Der Film wird nach unten tatsächlich schneller. Solange er glatt und laminar ist, hilft das nicht: Quer durch den Film wird Wärme nur geleitet, und er ist unten am dicksten.",
        "Gleich ist nur die Temperaturdifferenz. Der Film wird nach unten dicker, weil überall neuer Dampf kondensiert. Deshalb wird $\\alpha$ nach unten kleiner."
      ],
      "correct": 0,
      "fehlvorstellungen": [
        null,
        "thicker_film",
        "film_speed",
        "delta_t_only"
      ]
    },
    {
      "id": "PHA-Q04",
      "kind": "Verstehen",
      "source": "Beleg im Projekt",
      "nachlesen": [
        "PHA-H05"
      ],
      "text": "Stell dir vor, du erklärst jemandem die Nußelt'sche Wasserhauttheorie für eine senkrechte Wand. Welche Aussage gehört **nicht** zu ihren Annahmen?",
      "options": [
        "Der Dampf ist ein Reinstoff mit der Temperatur $T_\\mathrm{sat}$.",
        "Die Stoffdaten der kondensierten Flüssigkeit sind konstant.",
        "Quer durch den Film wird Wärme nur durch Leitung übertragen.",
        "Der Film strömt turbulent und wird dabei gut durchmischt."
      ],
      "why": [
        "Das ist eine Annahme: Reiner Dampf mit $T_\\mathrm{sat}$ gibt Wärme nur ab, indem er am Film kondensiert. Schon wenig Luft im Dampf kann den Wärmestrom deutlich senken.",
        "Das ist eine Annahme: Wärmeleitfähigkeit, Dichte und Viskosität haben im ganzen Film denselben Wert. So lässt sich die Filmdicke mit einer einfachen Formel berechnen.",
        "Das ist eine Annahme, sie passt bei kleiner Geschwindigkeit im Film. Daraus folgt das lineare Temperaturprofil und $\\alpha = \\frac{\\lambda_\\mathrm{l}}{\\delta}$.",
        "Nußelt nimmt das Gegenteil an: Der Film strömt laminar. In einem turbulenten Film würde Wärme auch durch Mischen übertragen, dann gilt $\\alpha = \\frac{\\lambda_\\mathrm{l}}{\\delta}$ nicht mehr. Nachlesen: Grundlagen (Der Kondensatfilm: die Wasserhauttheorie)."
      ],
      "correct": 3,
      "fehlvorstellungen": [
        "nusselt_assumptions",
        "nusselt_assumptions",
        "nusselt_assumptions",
        null
      ]
    },
    {
      "id": "PHA-Q05",
      "kind": "Verstehen",
      "source": "Beleg im Projekt",
      "nachlesen": [
        "PHA-H04"
      ],
      "bild": {
        "src": "08_kondensation/abbildungen/quiz_zwei_waende.svg",
        "alt": "Zwei gleich große, gleich kalte senkrechte Wände im selben Dampf; an Wand A läuft das Kondensat als geschlossener Film herunter, an Wand B hängen einzelne Tropfen, die abrollen. Nicht maßstäblich."
      },
      "text": "Stell dir zwei gleich große, gleich kalte Wände im selben Dampf vor. An Wand A läuft das Kondensat als geschlossener Film herunter. An Wand B bilden sich einzelne Tropfen, die immer wieder abrollen. Welche Wand überträgt mehr Wärme?",
      "options": [
        "Wand A, weil sie ganz mit Kondensat bedeckt ist.",
        "Wand B, weil dort kein geschlossener Film bremst.",
        "Beide gleich viel, weil $\\Delta H_\\mathrm{v}$ bei beiden gleich ist.",
        "Beide gleich viel, weil die Temperaturdifferenz gleich ist."
      ],
      "why": [
        "Der geschlossene Film ist ein Widerstand zwischen Dampf und Wand, denn durch ihn wird Wärme nur geleitet. Mehr Flüssigkeit an der Wand bringt also nicht mehr Wärme.",
        "Zwischen Dampf und Wand liegt dort kein durchgehender Film als Widerstand, deshalb ist $\\alpha$ größer. In der Technik wird trotzdem oft mit einem Film gerechnet, weil sich Tropfen auf Dauer schwer halten lassen. Nachlesen: Grundlagen (Kondensation: Film oder Tropfen).",
        "$\\Delta H_\\mathrm{v}$ sagt, wie viel Wärme je Kilogramm Kondensat frei wird. Wie viel Dampf je Sekunde kondensiert, hängt vom Wärmeübergang an der Wand ab, und der ist mit Tropfen besser.",
        "Die Temperaturdifferenz allein reicht nicht: $\\dot q = \\alpha \\cdot (T_\\mathrm{sat} - T_\\mathrm{W})$. Bei gleicher Temperaturdifferenz entscheidet $\\alpha$, und das ist mit Tropfen größer."
      ],
      "correct": 1,
      "fehlvorstellungen": [
        "thicker_film",
        null,
        "latent_sets_rate",
        "delta_t_only"
      ]
    },
    {
      "id": "PHA-Q06",
      "kind": "Vorhersagen",
      "source": "Beleg im Projekt",
      "nachlesen": [
        "PHA-H07",
        "PHA-EX05",
        "PHA-EX06"
      ],
      "bild": {
        "src": "08_kondensation/abbildungen/quiz_siedekurve_punkt.svg",
        "alt": "Diagramm der Wärmestromdichte über der Überhitzung; die Kurve ist nur bis zu dem Punkt gezeichnet, an dem die kritische Wärmestromdichte gerade erreicht ist, der Bereich dahinter trägt ein Fragezeichen."
      },
      "text": "Stell dir eine Heizfläche in siedendem Wasser vor, deren Temperatur du genau einstellen kannst. Die kritische Wärmestromdichte ist gerade erreicht. Jetzt stellst du die Fläche noch etwas heißer. Was geschieht mit der Wärmestromdichte?",
      "options": [
        "Sie steigt weiter, weil die Temperaturdifferenz größer wird.",
        "Sie bleibt auf dem Höchstwert, weil mehr nicht möglich ist.",
        "Sie sinkt, weil Dampf einen größeren Teil der Fläche bedeckt.",
        "Sie fällt sofort auf null, weil Dampf keine Wärme überträgt."
      ],
      "why": [
        "Das gilt nur bis zum höchsten Punkt der Siedekurve. In $\\dot q = \\alpha \\cdot (T_\\mathrm{W} - T_\\mathrm{sat})$ ist $\\alpha$ kein fester Wert. Hinter dem höchsten Punkt sinkt $\\alpha$ stärker, als die Temperaturdifferenz wächst.",
        "Die kritische Wärmestromdichte ist nur ein einzelner Punkt der Siedekurve, der höchste. Dahinter hält sich der Wert nicht, die Kurve fällt.",
        "Dampf leitet Wärme viel schlechter als flüssiges Wasser. Deshalb wird trotz heißerer Fläche weniger Wärme übertragen. Erst hinter dem Leidenfrost-Punkt steigt die Wärmestromdichte wieder. Nachlesen: Grundlagen (Die Siedekurve); Versuche 5 und 6.",
        "Auch durch Dampf wird Wärme übertragen, nur viel schlechter als durch flüssiges Wasser. Selbst am tiefsten Punkt hinter dem Maximum, dem Leidenfrost-Punkt, ist die Wärmestromdichte nicht null."
      ],
      "correct": 2,
      "fehlvorstellungen": [
        "hotter_wall_more_heat",
        "critical_heat_flux",
        null,
        "vapour_blocks_heat"
      ]
    },
    {
      "id": "PHA-Q07",
      "kind": "Vorhersagen",
      "source": "Beleg im Projekt",
      "nachlesen": [
        "PHA-H07"
      ],
      "bild": {
        "src": "08_kondensation/abbildungen/quiz_heizstab.svg",
        "alt": "Elektrischer Heizstab in einem Behälter mit siedendem Wasser; an einem Regler ist die Leistung vorgegeben und etwas erhöht, die Temperatur der Oberfläche ist mit einem Fragezeichen beschriftet."
      },
      "text": "Stell dir einen elektrischen Heizstab in siedendem Wasser vor. Du gibst seine Leistung vor, nicht seine Temperatur. Du erhöhst die Leistung ein wenig, sodass die Wärmestromdichte jetzt knapp über der kritischen liegt. Was geschieht mit der Temperatur seiner Oberfläche?",
      "options": [
        "Sie springt weit nach oben, weil Dampf den Stab ganz umhüllt.",
        "Sie steigt nur leicht, weil auch die Leistung leicht steigt.",
        "Sie bleibt knapp über 100 °C, weil das Wasser weiter siedet.",
        "Sie sinkt, weil der Stab jetzt weniger Wärme abgeben kann."
      ],
      "why": [
        "Der Stab muss die vorgegebene Leistung abgeben. Hinter dem höchsten Punkt der Siedekurve gelingt das erst wieder mit einer viel heißeren Oberfläche. Bei Wasser und Umgebungsdruck springt die Überhitzung von rund 30 K auf rund 1000 K, der Stab kann schmelzen. Nachlesen: Grundlagen (Die Siedekurve).",
        "So ist es vor dem höchsten Punkt der Siedekurve. Direkt dahinter kann der Stab so viel Wärme nicht mehr abgeben. Das gelingt erst weit rechts im Filmsieden, bei viel höherer Temperatur.",
        "100 °C ist die Temperatur des siedenden Wassers, nicht die des Stabs. Wie heiß seine Oberfläche wird, hängt davon ab, wie gut sie die Wärme an das Wasser abgeben kann. Mit einem Dampffilm gelingt das viel schlechter.",
        "Er kann tatsächlich zunächst weniger Wärme abgeben. Die elektrische Leistung wird aber weiter zugeführt. Was nicht an das Wasser übertragen wird, erwärmt den Stab."
      ],
      "correct": 0,
      "fehlvorstellungen": [
        null,
        "hotter_wall_more_heat",
        "wall_vs_saturation",
        "given_power"
      ]
    },
    {
      "id": "PHA-Q08",
      "kind": "Modellgrenzen",
      "source": "Beleg im Projekt",
      "nachlesen": [
        "PHA-H11",
        "PHA-H13"
      ],
      "text": "Stell dir vor, du willst eine Frage mit den drei Simulationen zu diesem Thema beantworten. Für welche Frage reichen sie **nicht** aus?",
      "options": [
        "Wie viel Wärme brauchst du, um 2 kg Wasser von 20 °C zum Sieden zu bringen und ganz zu verdampfen?",
        "Wie groß ist $\\alpha$ am unteren Ende einer 1 m hohen Wand bei 0,15 mm Filmdicke und $\\lambda_\\mathrm{l}$ = 0,6 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$?",
        "Wird im Filmsieden mehr oder weniger Wärme übertragen, wenn die Heizfläche noch heißer wird?",
        "Wie groß ist die kritische Wärmestromdichte von siedendem Wasser bei Umgebungsdruck, in $\\frac{\\mathrm{kW}}{\\mathrm{m}^2}$?"
      ],
      "why": [
        "Dafür reicht die Simulation „Phasenwechsel“: Mit $m$ = 2 kg zeigt sie 672 kJ für das Erwärmen und 4514 kJ für das Verdampfen, das sind 5186 kJ. Das Überhitzen des Dampfs, das sie auch anzeigt, zählt hier nicht mit.",
        "Dafür reicht die Simulation „Kondensatfilm“: Mit 0,15 mm Filmdicke am unteren Ende und $\\lambda_\\mathrm{l}$ = 0,6 $\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}$ zeigt sie dort 4,00 $\\frac{\\mathrm{kW}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$.",
        "Dafür reicht die Simulation „Siedekurve“: Im Filmsieden, also hinter dem Leidenfrost-Punkt, steigt die Kurve wieder. Es wird mehr Wärme übertragen. Hier zählt nur die Form der Kurve.",
        "Die Simulation „Siedekurve“ zeigt nur ein Schema: Die Reihenfolge der vier Bereiche stimmt, aber die Zahlen gehören zu keinem Stoff und zu keinem Druck. Für eine Auslegung brauchst du Messwerte oder eine Gleichung für deinen Stoff. Nachlesen: Annahmen der Simulationen."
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
  "version": 90245725205041,
  "sourceVersion": "0.1"
};
