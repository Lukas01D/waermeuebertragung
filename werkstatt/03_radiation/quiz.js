window.WUE_TOPIC_DATA["T03"].quiz = {
  "questions": [
    {
      "id": "RAD-Q01",
      "kind": "Verstehen",
      "source": "Beleg im Projekt",
      "nachlesen": [
        "RAD-H01",
        "RAD-H07",
        "RAD-H09",
        "RAD-H12"
      ],
      "text": "Stell dir eine Raumsonde zwischen Sonne und Erde vor. Auf der Sonnenseite wird sie warm. Welche Aussage über Wärmestrahlung stimmt?",
      "options": [
        "Wärmestrahlung ist an Materie gebunden; die Sonde wird durch die wenigen Teilchen im Raum erwärmt.",
        "Wärmestrahlung tritt auch im Vakuum auf; sie braucht keinen materiellen Träger.",
        "Durch den leeren Raum kommt nur Licht; zu Wärmestrahlung wird es erst, wenn es auf Materie trifft.",
        "Ein realer Körper kann mehr abstrahlen als ein schwarzer Strahler gleicher Temperatur."
      ],
      "why": [
        "Strahlung braucht keinen materiellen Träger. Die Energie der Sonne kommt als elektromagnetische Welle durch den fast leeren Raum.",
        "Bei der Strahlung wird Energie durch elektromagnetische Wellen transportiert. Deshalb erreicht die Strahlung der Sonne die Sonde und die Erde. Nachlesen: Strahlung auf einen Blick; Grundlagen (Häufiger Denkfehler).",
        "Wärmestrahlung umfasst Wellenlängen von 0,1 bis 100 µm, also auch das sichtbare Licht. Die Sonne sendet Wärmestrahlung aus, und sie kommt durch den fast leeren Raum.",
        "Der schwarze Strahler gibt bei gegebener Temperatur die größtmögliche Wärmestromdichte $\\sigma \\cdot T^4$ ab. Reale Körper strahlen weniger ab, ein grauer Strahler den Anteil $\\varepsilon$ davon."
      ],
      "correct": 1,
      "fehlvorstellungen": [
        "radiation_medium",
        null,
        "radiation_medium",
        "black_grey"
      ]
    },
    {
      "id": "RAD-Q02",
      "kind": "Anwenden",
      "source": "Beleg im Projekt",
      "nachlesen": [
        "RAD-H07",
        "RAD-H08"
      ],
      "text": "Stell dir eine Hauswand aus Ziegeln vor, die an einem Sommertag 40 °C warm ist. Sie strahlt wie ein grauer Strahler mit $\\varepsilon$ = 0,9. Die Umgebung hat 20 °C. Welche Wärmestromdichte strahlt die Wand selbst ab?",
      "options": [
        "Etwa 0,13 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$",
        "Etwa 114 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$",
        "Etwa 491 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$",
        "Etwa 545 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$"
      ],
      "why": [
        "Dieser Wert entsteht, wenn du 40 statt 313,15 einsetzt. Die Temperatur steht in den Strahlungsgesetzen in Kelvin. Schon bei 20 °C strahlt ein schwarzer Strahler rund 420 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ ab.",
        "Das ist der Nettowärmestrom je Quadratmeter: abgestrahlt minus das, was die Wand aus der 20 °C warmen Umgebung absorbiert. Gefragt ist, was die Wand selbst abstrahlt.",
        "Ein grauer Strahler gibt $\\dot q = \\varepsilon \\cdot \\sigma \\cdot T^4$ ab. Mit $\\varepsilon$ = 0,9 und $T$ = 313,15 K sind das etwa 491 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$. In der Klausur heißt diese Gleichung Kirchhoff'sches Gesetz für graue Strahler. Nachlesen: Grundlagen (schwarzer und grauer Strahler).",
        "So viel strahlt ein schwarzer Strahler mit 40 °C ab. Die Wand ist ein grauer Strahler und strahlt nur den Anteil $\\varepsilon$ = 0,9 davon ab."
      ],
      "correct": 2,
      "fehlvorstellungen": [
        "kelvin",
        "net_vs_emitted",
        null,
        "black_grey"
      ]
    },
    {
      "id": "RAD-Q03",
      "kind": "Verstehen",
      "source": "Beleg im Projekt",
      "bild": {
        "src": "03_radiation/abbildungen/quiz_schnee.svg",
        "alt": "Sonne über einer Schneefläche; ein Teil des Sonnenlichts wird von der Oberfläche zurückgeworfen, eine lange Wellenlinie mit Fragezeichen über dem Schnee steht für die Abstrahlung im Infraroten."
      },
      "nachlesen": [
        "RAD-H06",
        "RAD-H08",
        "RAD-H13"
      ],
      "text": "Stell dir eine frisch verschneite Wiese in der Sonne vor. Der Schnee wirft 80 bis 90 % des Sonnenlichts zurück. Wie gut strahlt er im Infraroten ab?",
      "options": [
        "Fast wie ein schwarzer Strahler: Im Infraroten ist sein Emissionsgrad nahe 1.",
        "Schlecht: Nach Kirchhoff strahlt er nur so viel ab, wie er vom Sonnenlicht absorbiert, also 10 bis 20 % eines schwarzen Strahlers.",
        "Gar nicht, weil Schnee höchstens 0 °C warm ist und kalte Körper nicht abstrahlen.",
        "Er strahlt vor allem das zurückgeworfene Sonnenlicht ab; das ist seine eigene Abstrahlung."
      ],
      "why": [
        "Sonnenlicht ist kurzwellig, die eigene Abstrahlung des Schnees langwellig. Für kurzwellige Strahlung ist der Absorptionsgrad von Schnee klein, im Infraroten ist sein Emissionsgrad 0,98 bis 0,99. Nachlesen: Vertiefung.",
        "Nach Kirchhoff gilt $\\alpha = \\varepsilon$ für jede Wellenlänge einzeln. Den kleinen Absorptionsgrad hat Schnee nur für das kurzwellige Sonnenlicht, nicht im Infraroten.",
        "Jeder Körper strahlt ab, auch ein kalter: Nach dem Stefan-Boltzmann-Gesetz ist die Abstrahlung bei 0 °C = 273,15 K nicht null.",
        "Zurückgeworfenes Sonnenlicht ist reflektierte Strahlung. Selbst strahlt ein Körper wegen seiner eigenen Temperatur ab, Schnee im Infraroten."
      ],
      "correct": 0,
      "fehlvorstellungen": [
        null,
        "alpha_vs_epsilon",
        "cold_no_radiation",
        "absorb_reflect"
      ]
    },
    {
      "id": "RAD-Q04",
      "kind": "Vorhersagen",
      "source": "Beleg im Projekt",
      "bild": {
        "src": "03_radiation/abbildungen/quiz_zwei_panels.svg",
        "alt": "Zwei gleich große Panels A und B nebeneinander in der Sonne; beide mit Absorptionsgrad 0,9; A mit Emissionsgrad 0,9, B mit Emissionsgrad 0,1."
      },
      "nachlesen": [
        "RAD-H10",
        "RAD-H13",
        "RAD-EX01",
        "RAD-EX02"
      ],
      "text": "Stell dir zwei gleiche Panels in der Sonne vor, beide mit $\\alpha$ = 0,9. Panel A strahlt mit $\\varepsilon$ = 0,9 ab, Panel B hat eine Schicht mit $\\varepsilon$ = 0,1. Beide geben Wärme nur durch Strahlung ab, wie in der Simulation „Nur Strahlung“. Welches Panel wird wärmer?",
      "options": [
        "Panel A, weil es mit dem größeren Emissionsgrad auch mehr Wärme aufnimmt.",
        "Beide gleich, weil nach Kirchhoff $\\alpha = \\varepsilon$ gilt.",
        "Beide gleich, weil beide so warm werden wie die Luft.",
        "Panel B, weil es bei gleicher Temperatur weniger abstrahlt."
      ],
      "why": [
        "Von der Sonne nehmen beide gleich viel auf, denn $\\alpha$ ist gleich. A absorbiert zwar mehr Strahlung vom Himmel, strahlt aber bei gleicher Temperatur noch mehr ab und bleibt deshalb kühler.",
        "Hier gilt $\\alpha$ für das kurzwellige Sonnenlicht und $\\varepsilon$ für die langwellige eigene Abstrahlung; beide dürfen verschieden sein. Bei $G$ = 800 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ und $T_\\mathrm{Himmel}$ = 10 °C wird A etwa 105 °C warm, B über 330 °C.",
        "Ohne Konvektion kommt die Lufttemperatur in der Bilanz nicht vor; es zählen nur die Strahlung der Sonne und der Austausch mit dem Himmel.",
        "Im stationären Zustand gilt $\\alpha \\cdot G = \\varepsilon \\cdot \\sigma \\cdot (T_\\mathrm{O}^4 - T_\\mathrm{Himmel}^4)$. Bei kleinerem $\\varepsilon$ muss $T_\\mathrm{O}$ größer sein, bis B so viel abgibt, wie es absorbiert. Bei $G$ = 800 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ und $T_\\mathrm{Himmel}$ = 10 °C wird A etwa 105 °C warm, B über 330 °C. Nachlesen: Grundlagen (Energiebilanz); Versuch 2."
      ],
      "correct": 3,
      "fehlvorstellungen": [
        "emissivity_effect",
        "alpha_vs_epsilon",
        "air_sets_temperature",
        null
      ]
    },
    {
      "id": "RAD-Q05",
      "kind": "Vorhersagen",
      "source": "Beleg im Projekt",
      "nachlesen": [
        "RAD-H07"
      ],
      "text": "Stell dir eine Herdplatte vor, die wie ein schwarzer Strahler abstrahlt. Sie wird von 27 °C auf 327 °C aufgeheizt. Wie ändert sich die Wärmestromdichte, die sie abstrahlt?",
      "options": [
        "Sie verdoppelt sich.",
        "Sie wird etwa 12-mal so groß.",
        "Sie wird etwa 16-mal so groß.",
        "Sie wird mehr als 20.000-mal so groß."
      ],
      "why": [
        "Die Temperatur in Kelvin verdoppelt sich tatsächlich (etwa 300 K → 600 K). Die Abstrahlung wächst aber mit der vierten Potenz der Temperatur.",
        "Das wäre das Verhältnis der Temperaturen in °C: 327 °C ist etwa das 12-Fache von 27 °C. Solche Verhältnisse sind nicht aussagekräftig. Das Stefan-Boltzmann-Gesetz rechnet mit Kelvin und mit der vierten Potenz.",
        "In Kelvin verdoppelt sich die Temperatur von etwa 300 K auf 600 K. Nach dem Stefan-Boltzmann-Gesetz $\\dot q_\\mathrm{s} = \\sigma \\cdot T^4$ wird die Abstrahlung $2^4 = 16$-mal so groß. Nachlesen: Grundlagen (schwarzer und grauer Strahler).",
        "Das ergibt $(327/27)^4 \\approx$ 21.500: die vierte Potenz, aber mit Temperaturen in °C. Mit Kelvin ist das Verhältnis $(600{,}15/300{,}15)^4 \\approx 16$."
      ],
      "correct": 2,
      "fehlvorstellungen": [
        "fourth_power",
        "kelvin",
        null,
        "kelvin"
      ]
    },
    {
      "id": "RAD-Q06",
      "kind": "Verstehen",
      "source": "Beleg im Projekt",
      "bild": {
        "src": "03_radiation/abbildungen/quiz_glas.svg",
        "alt": "Sonnenlicht trifft auf eine Glasscheibe; ein Pfeil zeigt den reflektierten Anteil von 10 Prozent, ein Pfeil den durchgelassenen Anteil von 90 Prozent. Am Glas steht: im Infraroten Emissionsgrad 0,95."
      },
      "nachlesen": [
        "RAD-H06",
        "RAD-H13"
      ],
      "text": "Stell dir die Glasscheibe auf einem Solarpanel vor. Vom Sonnenlicht lässt sie 90 % durch und wirft 10 % zurück. Im Infraroten strahlt sie mit $\\varepsilon$ = 0,95 ab. Welchen Anteil des Sonnenlichts absorbiert das Glas?",
      "options": [
        "0 %",
        "5 %",
        "10 %",
        "95 %"
      ],
      "why": [
        "Weil keine Energie verloren geht, gilt $\\alpha + \\rho + \\tau = 1$, also $\\alpha = 1 - 0{,}10 - 0{,}90 = 0$ für das Sonnenlicht. Nachlesen: Grundlagen (absorbiert, reflektiert, durchgelassen); Vertiefung.",
        "Das ist $1 - \\varepsilon$. Der Emissionsgrad gilt hier aber nur im Infraroten. Für das Sonnenlicht gilt $\\alpha = 1 - \\rho - \\tau$.",
        "Die 10 % sind der Anteil, den das Glas zurückwirft. Sie werden reflektiert, nicht absorbiert. Absorbiert ist, was weder reflektiert noch durchgelassen wird.",
        "So viel wäre es bei einem grauen Strahler mit $\\alpha = \\varepsilon$ = 0,95. Hier gilt $\\varepsilon$ = 0,95 aber nur für die langwellige Strahlung im Infraroten. Für das kurzwellige Sonnenlicht ergibt sich $\\alpha$ aus $\\alpha + \\rho + \\tau = 1$."
      ],
      "correct": 0,
      "fehlvorstellungen": [
        null,
        "alpha_vs_epsilon",
        "absorb_reflect",
        "kirchhoff"
      ]
    },
    {
      "id": "RAD-Q07",
      "kind": "Anwenden",
      "source": "Beleg im Projekt",
      "bild": {
        "src": "03_radiation/abbildungen/quiz_panel_wind.svg",
        "alt": "Panel in der Sonne, an dem Luft entlangströmt; Pfeile für Sonnenstrahlung, Strahlung zum Himmel, Konvektion und Luftströmung."
      },
      "nachlesen": [
        "RAD-H10",
        "RAD-EX05"
      ],
      "text": "Stell dir das Panel aus der Simulation „Strahlung und Konvektion“ mit den Standardwerten vor: Es absorbiert 720 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$, die Luft hat 25 °C, $\\alpha_\\mathrm{Luft}$ = 15 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$. Die Simulation ergibt 56 °C. Jemand rechnet dasselbe Panel nur mit Konvektion und lässt den Strahlungsaustausch mit dem Himmel weg. Welche Temperatur kommt dabei heraus?",
      "options": [
        "25 °C",
        "48 °C",
        "Etwa 56 °C",
        "73 °C"
      ],
      "why": [
        "Die Sonne führt weiter 720 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ zu. Damit das Panel sie durch Konvektion abgeben kann, muss es wärmer sein als die Luft.",
        "720 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ geteilt durch 15 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ ergibt 48 K. Das ist die Differenz zur Luft, nicht die Temperatur des Panels. Sie kommt zu den 25 °C der Luft dazu.",
        "Dann müsste die Strahlung neben der Konvektion kaum zählen. Mit den Standardwerten gibt das Panel aber 36 % der 720 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ durch Strahlung ab. Ohne diesen Weg wird es wärmer.",
        "Nach dem Newton'schen Abkühlungsgesetz gilt $\\alpha_\\mathrm{Luft} \\cdot (T_\\mathrm{O} - T_\\mathrm{Luft})$ = 720 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$. Mit $\\alpha_\\mathrm{Luft}$ = 15 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ ist die Differenz 48 K, also $T_\\mathrm{O}$ = 25 °C + 48 K = 73 °C. Die Rechnung ohne Strahlung liegt 17 K zu hoch. Nachlesen: Grundlagen (Energiebilanz); Versuch 5."
      ],
      "correct": 3,
      "fehlvorstellungen": [
        "air_sets_temperature",
        "difference_as_temperature",
        "radiation_negligible",
        null
      ]
    },
    {
      "id": "RAD-Q08",
      "kind": "Modellgrenzen",
      "source": "Beleg im Projekt",
      "nachlesen": [
        "RAD-H17",
        "RAD-EX07"
      ],
      "text": "Stell dir vor, du willst eine Frage mit den Simulationen zu diesem Thema beantworten. Für welche Frage reichen sie **nicht** aus?",
      "options": [
        "Wie warm wird ein Panel mittags mit $\\alpha = \\varepsilon$ = 0,95 bei 1000 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$, 30 °C Luft, 15 °C Himmel und $\\alpha_\\mathrm{Luft}$ = 10 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$?",
        "Wie lange braucht ein Panel bei 800 $\\frac{\\mathrm{W}}{\\mathrm{m}^2}$ am Morgen, bis es von 10 °C auf 50 °C erwärmt ist?",
        "Kühlt eine Fläche in einer klaren Nacht bei 0 °C Luft und −25 °C Himmel unter null ab, wenn $\\alpha_\\mathrm{Luft}$ = 5 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$ ist?",
        "Wie viel wärmer wird ein Panel bei Windstille ($\\alpha_\\mathrm{Luft}$ = 5 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$) als bei Wind ($\\alpha_\\mathrm{Luft}$ = 20 $\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}$)?"
      ],
      "why": [
        "Alle Werte lassen sich in der Simulation „Strahlung und Konvektion“ einstellen; sie ergibt 79,2 °C.",
        "Beide Simulationen rechnen nur den stationären Zustand, also die Temperatur, die sich am Ende einstellt. Wie schnell das Panel warm wird, hängt von seiner Wärmekapazität ab, und die kommt in den Modellen nicht vor. Nachlesen: Annahmen der Simulationen.",
        "Mit $G$ = 0 lässt sich die Nacht in „Strahlung und Konvektion“ einstellen; mit $\\varepsilon$ = 0,85 kühlt die Fläche auf −9,8 °C ab.",
        "Beide Fälle lassen sich einstellen: Mit den übrigen Standardwerten sind es 80,4 °C und 50,2 °C."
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
  "version": 12684473904017,
  "sourceVersion": "1.2"
};
