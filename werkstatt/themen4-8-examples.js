Object.assign(window.WUE_SIMULATION_EXAMPLES, {
 "platte_beidseitig": {
  "parameters": {
   "h": 10.0,
   "k": 0.5,
   "t_max": 400
  },
  "metrics": [
   [
    "zeit",
    "zeit",
    29.5,
    "s"
   ],
   [
    "T_rand",
    "T_rand",
    58.2,
    "°C"
   ],
   [
    "T_mitte",
    "T_mitte",
    60.0,
    "°C"
   ],
   [
    "Bi",
    "Bi",
    0.3,
    ""
   ]
  ]
 },
 "platte_einseitig": {
  "parameters": {
   "h": 10.0,
   "k": 0.5,
   "t_max": 2000
  },
  "metrics": [
   [
    "zeit",
    "zeit",
    147.7,
    "s"
   ],
   [
    "T_rechts",
    "T_rechts",
    56.2,
    "°C"
   ],
   [
    "T_mitte",
    "T_mitte",
    60.0,
    "°C"
   ],
   [
    "Bi",
    "Bi",
    0.6,
    ""
   ]
  ]
 },
 "quelle_fest": {
  "parameters": {
   "qv": 200000.0,
   "k": 15.0,
   "T1": 20.0,
   "T2": 20.0
  },
  "metrics": [
   [
    "T_max",
    "T_max",
    36.7,
    "°C"
   ],
   [
    "x_max",
    "x_max",
    0.0,
    "mm"
   ],
   [
    "q_links",
    "q_links",
    10000.0,
    "W/m²"
   ],
   [
    "q_rechts",
    "q_rechts",
    10000.0,
    "W/m²"
   ]
  ]
 },
 "quelle_konvektion": {
  "parameters": {
   "qv": 12500.0,
   "k": 1.4,
   "h": 10.0
  },
  "metrics": [
   [
    "T_oberflaeche",
    "T_oberflaeche",
    77.5,
    "°C"
   ],
   [
    "T_max",
    "T_max",
    88.7,
    "°C"
   ],
   [
    "dT_innen",
    "dT_innen",
    11.2,
    "K"
   ],
   [
    "q_seite",
    "q_seite",
    625.0,
    "W/m²"
   ]
  ]
 },
 "widerstaende": {
  "parameters": {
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
  "metrics": [
   [
    "R_ges",
    "R_ges",
    0.6,
    "K/W"
   ],
   [
    "R_1",
    "R_1",
    0.1,
    "K/W"
   ],
   [
    "R_2",
    "R_2",
    0.2,
    "K/W"
   ],
   [
    "R_3",
    "R_3",
    0.3,
    "K/W"
   ],
   [
    "Q_20K",
    "Q_20K",
    33.3,
    "W"
   ]
  ]
 },
 "hauswand": {
  "parameters": {
   "G": 400.0,
   "d_mm": 50.0,
   "Ta": 5.0
  },
  "metrics": [
   [
    "q_wand",
    "q_wand",
    6.3,
    "W/m²"
   ],
   [
    "T_innen",
    "T_innen",
    24.2,
    "°C"
   ],
   [
    "T_aussen",
    "T_aussen",
    13.9,
    "°C"
   ],
   [
    "q_konv_aus",
    "q_konv_aus",
    223.7,
    "W/m²"
   ],
   [
    "q_str_aus",
    "q_str_aus",
    62.6,
    "W/m²"
   ],
   [
    "q_sonne",
    "q_sonne",
    280.0,
    "W/m²"
   ]
  ]
 },
 "gleichstrom": {
  "parameters": {
   "L": 1.2,
   "Di_mm": 20.0,
   "U": 350.0,
   "Th": 95.0,
   "Tc": 20.0,
   "mh": 0.06,
   "mc": 0.1
  },
  "metrics": [
   [
    "Q_hx",
    "Q_hx",
    1736.0,
    "W"
   ],
   [
    "T_oel_aus",
    "T_oel_aus",
    81.4,
    "°C"
   ],
   [
    "T_wasser_aus",
    "T_wasser_aus",
    24.2,
    "°C"
   ]
  ]
 },
 "gegenstrom": {
  "parameters": {},
  "metrics": [
   [
    "Q_hx",
    "Q_hx",
    4568.0,
    "W"
   ],
   [
    "T_oel_aus",
    "T_oel_aus",
    64.3,
    "°C"
   ],
   [
    "T_wasser_aus",
    "T_wasser_aus",
    23.7,
    "°C"
   ]
  ]
 },
 "eps_ntu": {
  "parameters": {
   "art": 1,
   "L": 1.2,
   "Di_mm": 20.0,
   "U": 350.0,
   "Th": 95.0,
   "Tc": 20.0,
   "mh": 0.06,
   "mc": 0.1
  },
  "metrics": [
   [
    "Q_hx",
    "Q_hx",
    1735.0,
    "W"
   ],
   [
    "eps_hx",
    "eps_hx",
    0.181,
    ""
   ],
   [
    "NTU",
    "NTU",
    0.206,
    ""
   ],
   [
    "C_stern",
    "C_stern",
    0.306,
    ""
   ],
   [
    "T_oel_aus",
    "T_oel_aus",
    81.4,
    "°C"
   ],
   [
    "T_wasser_aus",
    "T_wasser_aus",
    24.2,
    "°C"
   ]
  ]
 },
 "kreuzstrom": {
  "parameters": {
   "UA": 350.0,
   "Th": 95.0,
   "Tc": 20.0,
   "mh": 0.06,
   "mc": 0.1
  },
  "metrics": [
   [
    "Q_hx",
    "Q_hx",
    8087.0,
    "W"
   ],
   [
    "phi_hx",
    "phi_hx",
    0.819,
    ""
   ],
   [
    "P_hx",
    "P_hx",
    0.258,
    ""
   ],
   [
    "R_hx",
    "R_hx",
    3.27,
    ""
   ],
   [
    "dT_ln",
    "dT_ln",
    28.2,
    "K"
   ],
   [
    "T_oel_aus",
    "T_oel_aus",
    31.7,
    "°C"
   ],
   [
    "T_wasser_aus",
    "T_wasser_aus",
    39.4,
    "°C"
   ]
  ]
 },
 "phasenwechsel": {
  "parameters": {
   "m": 1.0,
   "cpl": 4.2,
   "cpv": 2.0,
   "dHv": 2257.0,
   "T0": 20.0,
   "Ts": 100.0
  },
  "metrics": [
   [
    "Q1_ph",
    "Q1_ph",
    336.0,
    "kJ"
   ],
   [
    "Q2_ph",
    "Q2_ph",
    2257.0,
    "kJ"
   ],
   [
    "Q3_ph",
    "Q3_ph",
    80.0,
    "kJ"
   ],
   [
    "Qges_ph",
    "Qges_ph",
    2673.0,
    "kJ"
   ],
   [
    "anteil_ph",
    "anteil_ph",
    84.4,
    "%"
   ]
  ]
 },
 "film": {
  "parameters": {
   "A": 0.2,
   "n": 0.25,
   "lam": 0.6
  },
  "metrics": [
   [
    "delta_oben",
    "delta_oben",
    0.095,
    "mm"
   ],
   [
    "delta_unten",
    "delta_unten",
    0.2,
    "mm"
   ],
   [
    "alpha_oben",
    "alpha_oben",
    6.34,
    "kW/(m²·K)"
   ],
   [
    "alpha_unten",
    "alpha_unten",
    3.0,
    "kW/(m²·K)"
   ]
  ]
 },
 "siedekurve": {
  "parameters": {
   "dT": 50.0
  },
  "metrics": [
   [
    "q_schema",
    "q_schema",
    56.0,
    ""
   ],
   [
    "q_schema_max",
    "q_schema_max",
    152.0,
    ""
   ]
  ]
 }
});
