window.WUE_EXTRA_MODELS ||= {};
Object.assign(window.WUE_EXTRA_MODELS, {
 "platte_beidseitig": {
  "title": "Flat Plane",
  "kind": "panda",
  "auto": true,
  "chapter": "04_biot",
  "preview": "04_biot/abbildungen/platte_beidseitig.png",
  "sketch": false,
  "defaults": {
   "h": 10.0,
   "k": 0.5,
   "t_max": 400
  },
  "fields": [
   [
    "h",
    "h",
    0.5,
    50.0,
    0.5
   ],
   [
    "k",
    "k",
    0.02,
    0.5,
    0.01
   ],
   [
    "t_max",
    "t_max",
    200,
    4000,
    50
   ]
  ],
  "units": {
   "h": "W/(m²·K)",
   "k": "W/(m·K)"
  },
  "unitsTex": {
   "h": "\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}",
   "k": "\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}"
  },
  "labels": {
   "h": {
    "de": "Wärmeübergangskoeffizient",
    "en": "Heat transfer coefficient",
    "tex": "\\alpha",
    "zeichen": "α"
   },
   "k": {
    "de": "Wärmeleitfähigkeit",
    "en": "Thermal conductivity",
    "tex": "\\lambda",
    "zeichen": "λ"
   },
   "t_max": {
    "de": "Zeitschritte",
    "en": "Time steps",
    "tex": "n",
    "zeichen": "n"
   }
  }
 },
 "platte_einseitig": {
  "title": "Flat plane, left side constant T",
  "kind": "panda",
  "auto": true,
  "chapter": "04_biot",
  "preview": "04_biot/abbildungen/platte_einseitig.png",
  "sketch": false,
  "defaults": {
   "h": 10.0,
   "k": 0.5,
   "t_max": 2000
  },
  "fields": [
   [
    "h",
    "h",
    0.5,
    50.0,
    0.5
   ],
   [
    "k",
    "k",
    0.02,
    0.5,
    0.01
   ],
   [
    "t_max",
    "t_max",
    200,
    8000,
    200
   ]
  ],
  "units": {
   "h": "W/(m²·K)",
   "k": "W/(m·K)"
  },
  "unitsTex": {
   "h": "\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}",
   "k": "\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}"
  },
  "labels": {
   "h": {
    "de": "Wärmeübergangskoeffizient",
    "en": "Heat transfer coefficient",
    "tex": "\\alpha",
    "zeichen": "α"
   },
   "k": {
    "de": "Wärmeleitfähigkeit",
    "en": "Thermal conductivity",
    "tex": "\\lambda",
    "zeichen": "λ"
   },
   "t_max": {
    "de": "Zeitschritte",
    "en": "Time steps",
    "tex": "n",
    "zeichen": "n"
   }
  }
 }
});
