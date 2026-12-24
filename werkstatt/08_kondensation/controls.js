window.WUE_EXTRA_MODELS ||= {};
Object.assign(window.WUE_EXTRA_MODELS, {
 "phasenwechsel": {
  "title": "Phase change and latent heat",
  "kind": "panda",
  "auto": true,
  "chapter": "08_kondensation",
  "preview": "08_kondensation/abbildungen/phasenwechsel.png",
  "sketch": false,
  "defaults": {
   "m": 1.0,
   "cpl": 4.2,
   "cpv": 2.0,
   "dHv": 2257.0,
   "T0": 20.0,
   "Ts": 100.0
  },
  "fields": [
   [
    "m",
    "m",
    0.5,
    5.0,
    0.5
   ],
   [
    "cpl",
    "cpl",
    2.0,
    6.0,
    0.1
   ],
   [
    "cpv",
    "cpv",
    1.0,
    3.5,
    0.1
   ],
   [
    "dHv",
    "dHv",
    1000.0,
    3000.0,
    50.0
   ],
   [
    "T0",
    "T0",
    0.0,
    95.0,
    5.0
   ],
   [
    "Ts",
    "Ts",
    60.0,
    120.0,
    5.0
   ]
  ],
  "units": {
   "m": "kg",
   "cpl": "kJ/(kg·K)",
   "cpv": "kJ/(kg·K)",
   "dHv": "kJ/kg",
   "T0": "°C",
   "Ts": "°C"
  },
  "unitsTex": {
   "cpl": "\\frac{\\mathrm{kJ}}{\\mathrm{kg}\\cdot\\mathrm{K}}",
   "cpv": "\\frac{\\mathrm{kJ}}{\\mathrm{kg}\\cdot\\mathrm{K}}",
   "dHv": "\\frac{\\mathrm{kJ}}{\\mathrm{kg}}"
  },
  "labels": {
   "m": {
    "de": "Masse",
    "en": "Mass",
    "tex": "m",
    "zeichen": "m"
   },
   "cpl": {
    "de": "Wärmekapazität Flüssigkeit",
    "en": "Heat capacity of the liquid",
    "tex": "c_{p,\\mathrm{l}}",
    "zeichen": "c_p,l"
   },
   "cpv": {
    "de": "Wärmekapazität Dampf",
    "en": "Heat capacity of the vapour",
    "tex": "c_{p,\\mathrm{v}}",
    "zeichen": "c_p,v"
   },
   "dHv": {
    "de": "Verdampfungsenthalpie",
    "en": "Enthalpy of vaporisation",
    "tex": "\\Delta H_\\mathrm{v}",
    "zeichen": "ΔH_v"
   },
   "T0": {
    "de": "Starttemperatur",
    "en": "Start temperature",
    "tex": "T_0",
    "zeichen": "T_0"
   },
   "Ts": {
    "de": "Siedetemperatur",
    "en": "Boiling temperature",
    "tex": "T_\\mathrm{sat}",
    "zeichen": "T_sat"
   }
  }
 },
 "film": {
  "title": "Laminar film condensation",
  "kind": "panda",
  "auto": true,
  "chapter": "08_kondensation",
  "preview": "08_kondensation/abbildungen/film.png",
  "sketch": false,
  "defaults": {
   "A": 0.2,
   "n": 0.25,
   "lam": 0.6
  },
  "fields": [
   [
    "A",
    "A",
    0.05,
    0.3,
    0.01
   ],
   [
    "n",
    "n",
    0.1,
    0.5,
    0.01
   ],
   [
    "lam",
    "lam",
    0.2,
    1.0,
    0.05
   ]
  ],
  "units": {
   "A": "mm",
   "lam": "W/(m·K)"
  },
  "unitsTex": {
   "lam": "\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}"
  },
  "labels": {
   "A": {
    "de": "Filmdicke am unteren Ende",
    "en": "Film thickness at the lower end",
    "tex": "a",
    "zeichen": "a"
   },
   "n": {
    "de": "Exponent",
    "en": "Exponent",
    "tex": "n",
    "zeichen": "n"
   },
   "lam": {
    "de": "Wärmeleitfähigkeit des Kondensats",
    "en": "Conductivity of the condensate",
    "tex": "\\lambda_\\mathrm{l}",
    "zeichen": "λ_l"
   }
  }
 },
 "siedekurve": {
  "title": "Boiling curve",
  "kind": "panda",
  "auto": true,
  "chapter": "08_kondensation",
  "preview": "08_kondensation/abbildungen/siedekurve.png",
  "sketch": false,
  "defaults": {
   "dT": 50.0
  },
  "fields": [
   [
    "dT",
    "dT",
    0.0,
    220.0,
    1.0
   ]
  ],
  "units": {
   "dT": "K"
  },
  "unitsTex": {},
  "labels": {
   "dT": {
    "de": "Überhitzung der Wand",
    "en": "Wall superheat",
    "tex": "\\Delta T",
    "zeichen": "ΔT"
   }
  }
 }
});
