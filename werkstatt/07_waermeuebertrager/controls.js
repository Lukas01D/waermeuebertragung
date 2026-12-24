window.WUE_EXTRA_MODELS ||= {};
Object.assign(window.WUE_EXTRA_MODELS, {
 "gleichstrom": {
  "title": "Parallel-flow",
  "kind": "panda",
  "auto": true,
  "chapter": "07_waermeuebertrager",
  "preview": "07_waermeuebertrager/abbildungen/gleichstrom.png",
  "sketch": false,
  "defaults": {
   "L": 1.2,
   "Di_mm": 20.0,
   "U": 350.0,
   "Th": 95.0,
   "Tc": 20.0,
   "mh": 0.06,
   "mc": 0.1
  },
  "fields": [
   [
    "L",
    "L",
    0.5,
    3.0,
    0.1
   ],
   [
    "Di_mm",
    "Di_mm",
    10.0,
    50.0,
    1.0
   ],
   [
    "U",
    "U",
    50.0,
    1500.0,
    10.0
   ],
   [
    "Th",
    "Th",
    40.0,
    160.0,
    1.0
   ],
   [
    "Tc",
    "Tc",
    0.0,
    80.0,
    1.0
   ],
   [
    "mh",
    "mh",
    0.01,
    0.3,
    0.01
   ],
   [
    "mc",
    "mc",
    0.01,
    0.3,
    0.01
   ]
  ],
  "units": {
   "L": "m",
   "Di_mm": "mm",
   "U": "W/(m²·K)",
   "Th": "°C",
   "Tc": "°C",
   "mh": "kg/s",
   "mc": "kg/s"
  },
  "unitsTex": {
   "U": "\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}",
   "mh": "\\frac{\\mathrm{kg}}{\\mathrm{s}}",
   "mc": "\\frac{\\mathrm{kg}}{\\mathrm{s}}"
  },
  "labels": {
   "L": {
    "de": "Länge des Rohrs",
    "en": "Pipe length",
    "tex": "L",
    "zeichen": "L"
   },
   "Di_mm": {
    "de": "Innendurchmesser",
    "en": "Inner diameter",
    "tex": "d_\\mathrm{i}",
    "zeichen": "d_i"
   },
   "U": {
    "de": "Wärmedurchgangskoeffizient",
    "en": "Overall heat transfer coefficient",
    "tex": "k",
    "zeichen": "k"
   },
   "Th": {
    "de": "Eintritt Öl",
    "en": "Oil inlet",
    "tex": "T_\\mathrm{heiß,ein}",
    "zeichen": "T_heiß,ein",
    "tex_en": "T_\\mathrm{hot,in}",
    "zeichen_en": "T_hot,in"
   },
   "Tc": {
    "de": "Eintritt Wasser",
    "en": "Water inlet",
    "tex": "T_\\mathrm{kalt,ein}",
    "zeichen": "T_kalt,ein",
    "tex_en": "T_\\mathrm{cold,in}",
    "zeichen_en": "T_cold,in"
   },
   "mh": {
    "de": "Massenstrom Öl",
    "en": "Oil mass flow rate",
    "tex": "\\dot m_\\mathrm{heiß}",
    "zeichen": "ṁ_heiß",
    "tex_en": "\\dot m_\\mathrm{hot}",
    "zeichen_en": "ṁ_hot"
   },
   "mc": {
    "de": "Massenstrom Wasser",
    "en": "Water mass flow rate",
    "tex": "\\dot m_\\mathrm{kalt}",
    "zeichen": "ṁ_kalt",
    "tex_en": "\\dot m_\\mathrm{cold}",
    "zeichen_en": "ṁ_cold"
   }
  }
 },
 "gegenstrom": {
  "title": "Counter-flow",
  "kind": "panda",
  "auto": true,
  "chapter": "07_waermeuebertrager",
  "preview": "07_waermeuebertrager/abbildungen/gegenstrom.png",
  "sketch": false,
  "defaults": {},
  "fields": [],
  "units": {},
  "unitsTex": {},
  "labels": {}
 },
 "eps_ntu": {
  "title": "Cross-flow (Effectiveness–NTU method)",
  "kind": "panda",
  "auto": true,
  "chapter": "07_waermeuebertrager",
  "preview": "07_waermeuebertrager/abbildungen/eps_ntu.png",
  "sketch": false,
  "defaults": {
   "art": 1,
   "L": 1.2,
   "Di_mm": 20.0,
   "U": 350.0,
   "Th": 95.0,
   "Tc": 20.0,
   "mh": 0.06,
   "mc": 0.1
  },
  "fields": [
   [
    "art",
    "art",
    1,
    3,
    1
   ],
   [
    "L",
    "L",
    0.5,
    3.0,
    0.1
   ],
   [
    "Di_mm",
    "Di_mm",
    10.0,
    50.0,
    1.0
   ],
   [
    "U",
    "U",
    50.0,
    1500.0,
    10.0
   ],
   [
    "Th",
    "Th",
    40.0,
    160.0,
    1.0
   ],
   [
    "Tc",
    "Tc",
    0.0,
    80.0,
    1.0
   ],
   [
    "mh",
    "mh",
    0.01,
    0.3,
    0.01
   ],
   [
    "mc",
    "mc",
    0.01,
    0.3,
    0.01
   ]
  ],
  "units": {
   "L": "m",
   "Di_mm": "mm",
   "U": "W/(m²·K)",
   "Th": "°C",
   "Tc": "°C",
   "mh": "kg/s",
   "mc": "kg/s"
  },
  "unitsTex": {
   "U": "\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}",
   "mh": "\\frac{\\mathrm{kg}}{\\mathrm{s}}",
   "mc": "\\frac{\\mathrm{kg}}{\\mathrm{s}}"
  },
  "labels": {
   "art": {
    "de": "Stromführung",
    "en": "Flow arrangement",
    "tex": "",
    "zeichen": ""
   },
   "L": {
    "de": "Länge des Rohrs",
    "en": "Pipe length",
    "tex": "L",
    "zeichen": "L"
   },
   "Di_mm": {
    "de": "Innendurchmesser",
    "en": "Inner diameter",
    "tex": "d_\\mathrm{i}",
    "zeichen": "d_i"
   },
   "U": {
    "de": "Wärmedurchgangskoeffizient",
    "en": "Overall heat transfer coefficient",
    "tex": "k",
    "zeichen": "k"
   },
   "Th": {
    "de": "Eintritt Öl",
    "en": "Oil inlet",
    "tex": "T_\\mathrm{heiß,ein}",
    "zeichen": "T_heiß,ein",
    "tex_en": "T_\\mathrm{hot,in}",
    "zeichen_en": "T_hot,in"
   },
   "Tc": {
    "de": "Eintritt Wasser",
    "en": "Water inlet",
    "tex": "T_\\mathrm{kalt,ein}",
    "zeichen": "T_kalt,ein",
    "tex_en": "T_\\mathrm{cold,in}",
    "zeichen_en": "T_cold,in"
   },
   "mh": {
    "de": "Massenstrom Öl",
    "en": "Oil mass flow rate",
    "tex": "\\dot m_\\mathrm{heiß}",
    "zeichen": "ṁ_heiß",
    "tex_en": "\\dot m_\\mathrm{hot}",
    "zeichen_en": "ṁ_hot"
   },
   "mc": {
    "de": "Massenstrom Wasser",
    "en": "Water mass flow rate",
    "tex": "\\dot m_\\mathrm{kalt}",
    "zeichen": "ṁ_kalt",
    "tex_en": "\\dot m_\\mathrm{cold}",
    "zeichen_en": "ṁ_cold"
   }
  },
  "options": {
   "art": {
    "de": [
     "Gleichstrom",
     "Gegenstrom",
     "Kreuzstrom, beide unvermischt"
    ],
    "en": [
     "Parallel flow",
     "Counterflow",
     "Cross-flow, both unmixed"
    ]
   }
  }
 },
 "kreuzstrom": {
  "title": "Cross-flow (Correction factor method)",
  "kind": "panda",
  "auto": true,
  "chapter": "07_waermeuebertrager",
  "preview": "07_waermeuebertrager/abbildungen/kreuzstrom.png",
  "sketch": false,
  "defaults": {
   "UA": 350.0,
   "Th": 95.0,
   "Tc": 20.0,
   "mh": 0.06,
   "mc": 0.1
  },
  "fields": [
   [
    "UA",
    "UA",
    50.0,
    1500.0,
    10.0
   ],
   [
    "Th",
    "Th",
    81.0,
    160.0,
    1.0
   ],
   [
    "Tc",
    "Tc",
    0.0,
    80.0,
    1.0
   ],
   [
    "mh",
    "mh",
    0.01,
    0.3,
    0.01
   ],
   [
    "mc",
    "mc",
    0.01,
    0.3,
    0.01
   ]
  ],
  "units": {
   "UA": "W/K",
   "Th": "°C",
   "Tc": "°C",
   "mh": "kg/s",
   "mc": "kg/s"
  },
  "unitsTex": {
   "UA": "\\frac{\\mathrm{W}}{\\mathrm{K}}",
   "mh": "\\frac{\\mathrm{kg}}{\\mathrm{s}}",
   "mc": "\\frac{\\mathrm{kg}}{\\mathrm{s}}"
  },
  "labels": {
   "UA": {
    "de": "Wärmedurchgang mal Fläche",
    "en": "Overall coefficient times area",
    "tex": "k \\cdot A",
    "zeichen": "k·A"
   },
   "Th": {
    "de": "Eintritt Öl",
    "en": "Oil inlet",
    "tex": "T_\\mathrm{heiß,ein}",
    "zeichen": "T_heiß,ein",
    "tex_en": "T_\\mathrm{hot,in}",
    "zeichen_en": "T_hot,in"
   },
   "Tc": {
    "de": "Eintritt Wasser",
    "en": "Water inlet",
    "tex": "T_\\mathrm{kalt,ein}",
    "zeichen": "T_kalt,ein",
    "tex_en": "T_\\mathrm{cold,in}",
    "zeichen_en": "T_cold,in"
   },
   "mh": {
    "de": "Massenstrom Öl",
    "en": "Oil mass flow rate",
    "tex": "\\dot m_\\mathrm{heiß}",
    "zeichen": "ṁ_heiß",
    "tex_en": "\\dot m_\\mathrm{hot}",
    "zeichen_en": "ṁ_hot"
   },
   "mc": {
    "de": "Massenstrom Wasser",
    "en": "Water mass flow rate",
    "tex": "\\dot m_\\mathrm{kalt}",
    "zeichen": "ṁ_kalt",
    "tex_en": "\\dot m_\\mathrm{cold}",
    "zeichen_en": "ṁ_cold"
   }
  }
 }
});
