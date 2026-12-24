window.WUE_EXTRA_MODELS ||= {};
Object.assign(window.WUE_EXTRA_MODELS, {
 "widerstaende": {
  "title": "Resistance",
  "kind": "panda",
  "auto": true,
  "chapter": "06_waermedurchgang",
  "preview": "06_waermedurchgang/abbildungen/widerstaende.png",
  "sketch": false,
  "defaults": {
   "modus": 1,
   "R1": 0.1,
   "R2": 0.2,
   "R3": 0.3,
   "A": 1.0,
   "L": 0.05,
   "k": 1.0,
   "h1": 50.0,
   "h2": 10.0
  },
  "fields": [
   [
    "modus",
    "modus",
    1,
    5,
    1
   ],
   [
    "R1",
    "R1",
    0.01,
    2.0,
    0.01
   ],
   [
    "R2",
    "R2",
    0.01,
    2.0,
    0.01
   ],
   [
    "R3",
    "R3",
    0.01,
    2.0,
    0.01
   ],
   [
    "A",
    "A",
    0.01,
    10.0,
    0.01
   ],
   [
    "L",
    "L",
    0.001,
    0.3,
    0.001
   ],
   [
    "k",
    "k",
    0.05,
    200.0,
    0.05
   ],
   [
    "h1",
    "h1",
    1.0,
    500.0,
    1.0
   ],
   [
    "h2",
    "h2",
    1.0,
    500.0,
    1.0
   ]
  ],
  "units": {
   "R1": "K/W",
   "R2": "K/W",
   "R3": "K/W",
   "A": "m²",
   "L": "m",
   "k": "W/(m·K)",
   "h1": "W/(m²·K)",
   "h2": "W/(m²·K)"
  },
  "unitsTex": {
   "R1": "\\frac{\\mathrm{K}}{\\mathrm{W}}",
   "R2": "\\frac{\\mathrm{K}}{\\mathrm{W}}",
   "R3": "\\frac{\\mathrm{K}}{\\mathrm{W}}",
   "k": "\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}",
   "h1": "\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}",
   "h2": "\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}"
  },
  "labels": {
   "modus": {
    "de": "Fall",
    "en": "Case",
    "tex": "",
    "zeichen": ""
   },
   "R1": {
    "de": "Widerstand 1",
    "en": "Resistance 1",
    "tex": "R_1",
    "zeichen": "R_1"
   },
   "R2": {
    "de": "Widerstand 2",
    "en": "Resistance 2",
    "tex": "R_2",
    "zeichen": "R_2"
   },
   "R3": {
    "de": "Widerstand 3",
    "en": "Resistance 3",
    "tex": "R_3",
    "zeichen": "R_3"
   },
   "A": {
    "de": "Fläche",
    "en": "Area",
    "tex": "A",
    "zeichen": "A"
   },
   "L": {
    "de": "Dicke der Wand",
    "en": "Wall thickness",
    "tex": "L",
    "zeichen": "L"
   },
   "k": {
    "de": "Wärmeleitfähigkeit",
    "en": "Thermal conductivity",
    "tex": "\\lambda",
    "zeichen": "λ"
   },
   "h1": {
    "de": "Wärmeübergang Seite 1",
    "en": "Heat transfer, side 1",
    "tex": "\\alpha_1",
    "zeichen": "α_1"
   },
   "h2": {
    "de": "Wärmeübergang Seite 2",
    "en": "Heat transfer, side 2",
    "tex": "\\alpha_2",
    "zeichen": "α_2"
   }
  },
  "options": {
   "modus": {
    "de": [
     "Werte von Hand, in Reihe",
     "Werte von Hand, parallel",
     "Wand zwischen zwei Fluiden",
     "Drei gleiche Schichten",
     "Drei Wege nebeneinander"
    ],
    "en": [
     "Own values, in series",
     "Own values, in parallel",
     "Wall between two fluids",
     "Three equal layers",
     "Three parallel paths"
    ]
   }
  },
  "visible": {
   "R1": [
    1,
    2
   ],
   "R2": [
    1,
    2
   ],
   "R3": [
    1,
    2
   ],
   "A": [
    3,
    4,
    5
   ],
   "L": [
    3,
    4
   ],
   "k": [
    3,
    4
   ],
   "h1": [
    3,
    5
   ],
   "h2": [
    3
   ]
  }
 },
 "hauswand": {
  "title": "Example",
  "kind": "panda",
  "auto": true,
  "chapter": "06_waermedurchgang",
  "preview": "06_waermedurchgang/abbildungen/hauswand.png",
  "sketch": false,
  "defaults": {
   "G": 400.0,
   "d_mm": 50.0,
   "Ta": 5.0
  },
  "fields": [
   [
    "G",
    "G",
    0.0,
    1000.0,
    50.0
   ],
   [
    "d_mm",
    "d_mm",
    10.0,
    200.0,
    10.0
   ],
   [
    "Ta",
    "Ta",
    -20.0,
    30.0,
    1.0
   ]
  ],
  "units": {
   "G": "W/m²",
   "d_mm": "mm",
   "Ta": "°C"
  },
  "unitsTex": {
   "G": "\\frac{\\mathrm{W}}{\\mathrm{m}^2}"
  },
  "labels": {
   "G": {
    "de": "Bestrahlungsstärke",
    "en": "Irradiance",
    "tex": "G",
    "zeichen": "G"
   },
   "d_mm": {
    "de": "Dicke der Dämmung",
    "en": "Insulation thickness",
    "tex": "L_\\mathrm{D}",
    "zeichen": "L_D"
   },
   "Ta": {
    "de": "Außenluft",
    "en": "Outdoor air",
    "tex": "T_\\mathrm{a}",
    "zeichen": "T_a"
   }
  }
 }
});
