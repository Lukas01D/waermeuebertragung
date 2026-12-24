Object.assign(window.WUE_SIMULATION_EXAMPLES, {
  "radiation_only": {
    "parameters": {
      "G": 800.0,
      "alpha": 0.9,
      "eps": 0.85,
      "Tair_C": 25.0,
      "Tsky_C": 10.0
    },
    "metrics": [
      [
        "Ts_eq",
        "Ts_eq",
        382.3241423763864,
        ""
      ]
    ]
  },
  "radiation_convection": {
    "parameters": {
      "G": 800.0,
      "alpha": 0.9,
      "eps": 0.85,
      "h": 15.0,
      "Tair_C": 25.0,
      "Tsky_C": 10.0
    },
    "metrics": [
      [
        "Ts_eq",
        "Ts_eq",
        329.1081742366349,
        ""
      ]
    ]
  }
});
