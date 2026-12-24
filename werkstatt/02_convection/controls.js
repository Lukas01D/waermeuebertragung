window.WUE_EXTRA_MODELS ||= {};
Object.assign(window.WUE_EXTRA_MODELS, {
  "convection_no_fin": {
    "title": "Non-fin(3)",
    "kind": "panda",
    "auto": true,
    "preview": "02_convection/abbildungen/non_fin.png",
    "defaults": {
      "h": 25.0,
      "A": 0.2,
      "Tinf": 20.0,
      "Ts_case": 80.0
    },
    "fields": [
      [
        "h",
        "h",
        1,
        50,
        1.0
      ],
      [
        "A",
        "A",
        0.01,
        5,
        0.01
      ],
      [
        "Tinf",
        "Tinf",
        0.0,
        40.0,
        1.0
      ],
      [
        "Ts_case",
        "Ts_case",
        20.0,
        200.0,
        1.0
      ]
    ],
    "units": {
      "h": "W/(m²·K)",
      "A": "m²",
      "Tinf": "°C",
      "Ts_case": "°C"
    },
    "unitsTex": {
      "h": "\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}"
    }
  },
  "convection_fin": {
    "title": "Fin(3)",
    "kind": "panda",
    "auto": true,
    "preview": "02_convection/abbildungen/fin.png",
    "defaults": {
      "h": 25.0,
      "k": 200.0,
      "L_mm": 50.0,
      "w_mm": 20.0,
      "t_mm": 2.0,
      "Tb": 80.0,
      "Tinf": 20.0
    },
    "fields": [
      [
        "h",
        "h",
        1.0,
        200.0,
        1.0
      ],
      [
        "k",
        "k",
        5.0,
        400.0,
        5.0
      ],
      [
        "L_mm",
        "L_mm",
        10.0,
        200.0,
        5.0
      ],
      [
        "w_mm",
        "w_mm",
        5.0,
        80.0,
        1.0
      ],
      [
        "t_mm",
        "t_mm",
        0.5,
        10.0,
        0.5
      ],
      [
        "Tb",
        "Tb",
        30.0,
        200.0,
        1.0
      ],
      [
        "Tinf",
        "Tinf",
        0.0,
        60.0,
        1.0
      ]
    ],
    "units": {
      "h": "W/(m²·K)",
      "k": "W/(m·K)",
      "L_mm": "mm",
      "w_mm": "mm",
      "t_mm": "mm",
      "Tb": "°C",
      "Tinf": "°C"
    },
    "unitsTex": {
      "h": "\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}",
      "k": "\\frac{\\mathrm{W}}{\\mathrm{m}\\cdot\\mathrm{K}}"
    }
  }
});
