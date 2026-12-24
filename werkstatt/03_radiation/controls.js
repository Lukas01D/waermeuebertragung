window.WUE_EXTRA_MODELS ||= {};
Object.assign(window.WUE_EXTRA_MODELS, {
  "radiation_only": {
    "title": "Radiation",
    "kind": "panda",
    "auto": true,
    "chapter": "03_radiation",
    "preview": "03_radiation/abbildungen/radiation_only.png",
    "sketch": "radiation_only_sketch.svg",
    "defaults": {
      "G": 800.0,
      "alpha": 0.9,
      "eps": 0.85,
      "Tair_C": 25.0,
      "Tsky_C": 10.0
    },
    "fields": [
      [
        "G",
        "G",
        0.0,
        1200.0,
        25.0
      ],
      [
        "alpha",
        "alpha",
        0.05,
        0.98,
        0.01
      ],
      [
        "eps",
        "eps",
        0.05,
        0.98,
        0.01
      ],
      [
        "Tair_C",
        "Tair_C",
        -10.0,
        50.0,
        1.0
      ],
      [
        "Tsky_C",
        "Tsky_C",
        -30.0,
        35.0,
        1.0
      ]
    ],
    "units": {
      "G": "W/m²",
      "Tair_C": "°C",
      "Tsky_C": "°C"
    },
    "unitsTex": {
      "G": "\\frac{\\mathrm{W}}{\\mathrm{m}^2}"
    }
  },
  "radiation_convection": {
    "title": "Radiation + Convection",
    "kind": "panda",
    "auto": true,
    "chapter": "03_radiation",
    "preview": "03_radiation/abbildungen/radiation_convection.png",
    "sketch": "radiation_convection_sketch.svg",
    "defaults": {
      "G": 800.0,
      "alpha": 0.9,
      "eps": 0.85,
      "h": 15.0,
      "Tair_C": 25.0,
      "Tsky_C": 10.0
    },
    "fields": [
      [
        "G",
        "G",
        0.0,
        1200.0,
        25.0
      ],
      [
        "alpha",
        "alpha",
        0.05,
        0.98,
        0.01
      ],
      [
        "eps",
        "eps",
        0.05,
        0.98,
        0.01
      ],
      [
        "h",
        "h",
        1.0,
        80.0,
        1.0
      ],
      [
        "Tair_C",
        "Tair_C",
        -10.0,
        50.0,
        1.0
      ],
      [
        "Tsky_C",
        "Tsky_C",
        -30.0,
        35.0,
        1.0
      ]
    ],
    "units": {
      "G": "W/m²",
      "h": "W/(m²·K)",
      "Tair_C": "°C",
      "Tsky_C": "°C"
    },
    "unitsTex": {
      "G": "\\frac{\\mathrm{W}}{\\mathrm{m}^2}",
      "h": "\\frac{\\mathrm{W}}{\\mathrm{m}^2\\cdot\\mathrm{K}}"
    }
  }
});
