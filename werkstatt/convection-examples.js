Object.assign(window.WUE_SIMULATION_EXAMPLES, {
  "convection_no_fin": {
    "parameters": {
      "h": 25.0,
      "A": 0.2,
      "Tinf": 20.0,
      "Ts_case": 80.0
    },
    "metrics": [
      [
        "Q_case",
        "Q_case",
        300.0,
        "W"
      ],
      [
        "dT",
        "dT",
        60.0,
        "K"
      ]
    ]
  },
  "convection_fin": {
    "parameters": {
      "h": 25.0,
      "k": 200.0,
      "L_mm": 50.0,
      "w_mm": 20.0,
      "t_mm": 2.0,
      "Tb": 80.0,
      "Tinf": 20.0
    },
    "metrics": [
      [
        "m",
        "m",
        11.726039399558573,
        "1/m"
      ],
      [
        "Ac",
        "Ac",
        4e-05,
        "m²"
      ],
      [
        "P",
        "P",
        0.044,
        "m"
      ],
      [
        "q_fin",
        "q_fin",
        3.0105971640617866,
        "W"
      ],
      [
        "q_tip",
        "q_tip",
        0.050698389613178074,
        "W"
      ],
      [
        "q_no_fin",
        "q_no_fin",
        0.06,
        "W"
      ],
      [
        "T_tip",
        "T_tip",
        70.69838961317808,
        "°C"
      ],
      [
        "effectiveness",
        "effectiveness",
        50.176619401029775,
        ""
      ]
    ]
  }
});
