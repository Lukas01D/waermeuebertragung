window.WUE_EXTRA_MODELS ||= {};
Object.assign(window.WUE_EXTRA_MODELS, {
 "quelle_fest": {
  "title": "Only Conduction",
  "kind": "panda",
  "auto": true,
  "chapter": "05_waermequellen",
  "preview": "05_waermequellen/abbildungen/quelle_fest.png",
  "sketch": false,
  "defaults": {
   "qv": 200000.0,
   "k": 15.0,
   "T1": 20.0,
   "T2": 20.0
  },
  "fields": [
   [
    "qv",
    "qv",
    0.0,
    200000.0,
    25000.0
   ],
   [
    "k",
    "k",
    2.0,
    20.0,
    0.2
   ],
   [
    "T1",
    "T1",
    0.0,
    120.0,
    1.0
   ],
   [
    "T2",
    "T2",
    0.0,
    120.0,
    1.0
   ]
  ],
  "units": {
   "qv": "W/m³",
   "k": "W/(m·K)",
   "T1": "°C",
   "T2": "°C"
  },
  "unitsTex": {
   "qv": "\\frac{\\mathrm{W}}{\\mathrm{m}^3}",
   "k": "\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}"
  },
  "labels": {
   "qv": {
    "de": "Wärmequelle je Volumen",
    "en": "Heat generation per volume",
    "tex": "\\dot q_\\mathrm{KV}",
    "zeichen": "q̇_KV"
   },
   "k": {
    "de": "Wärmeleitfähigkeit",
    "en": "Thermal conductivity",
    "tex": "\\lambda",
    "zeichen": "λ"
   },
   "T1": {
    "de": "Oberfläche links",
    "en": "Left surface",
    "tex": "T_{\\mathrm{W},1}",
    "zeichen": "T_W,1"
   },
   "T2": {
    "de": "Oberfläche rechts",
    "en": "Right surface",
    "tex": "T_{\\mathrm{W},2}",
    "zeichen": "T_W,2"
   }
  }
 },
 "quelle_konvektion": {
  "title": "Conduction and convection",
  "kind": "panda",
  "auto": true,
  "chapter": "05_waermequellen",
  "preview": "05_waermequellen/abbildungen/quelle_konvektion.png",
  "sketch": false,
  "defaults": {
   "qv": 12500.0,
   "k": 1.4,
   "h": 10.0
  },
  "fields": [
   [
    "qv",
    "qv",
    0.0,
    100000.0,
    12500.0
   ],
   [
    "k",
    "k",
    0.2,
    1.4,
    0.2
   ],
   [
    "h",
    "h",
    10.0,
    40.0,
    1.0
   ]
  ],
  "units": {
   "qv": "W/m³",
   "k": "W/(m·K)",
   "h": "W/(m²·K)"
  },
  "unitsTex": {
   "qv": "\\frac{\\mathrm{W}}{\\mathrm{m}^3}",
   "k": "\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}",
   "h": "\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}"
  },
  "labels": {
   "qv": {
    "de": "Wärmequelle je Volumen",
    "en": "Heat generation per volume",
    "tex": "\\dot q_\\mathrm{KV}",
    "zeichen": "q̇_KV"
   },
   "k": {
    "de": "Wärmeleitfähigkeit",
    "en": "Thermal conductivity",
    "tex": "\\lambda",
    "zeichen": "λ"
   },
   "h": {
    "de": "Wärmeübergangskoeffizient",
    "en": "Heat transfer coefficient",
    "tex": "\\alpha",
    "zeichen": "α"
   }
  }
 }
});
