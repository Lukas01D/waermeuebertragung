window.WUE_SIMULATION_EXAMPLES = {
  "plane": {
    "parameters": {
      "T1": 100.0,
      "T2": 20.0,
      "k": 15.0,
      "A": 1.0,
      "L": 0.05,
      "shape": "plane"
    },
    "metrics": [
      [
        "Q",
        "Wärmestrom Q̇",
        24000.0,
        "W"
      ],
      [
        "q",
        "Wärmestromdichte q″",
        24000.0,
        "W/m²"
      ],
      [
        "delta",
        "Temperaturdifferenz ΔT",
        80.0,
        "K"
      ],
      [
        "mid",
        "Temperatur bei L/2",
        60.0,
        "°C"
      ]
    ]
  },
  "cyl": {
    "parameters": {
      "shape": "cyl",
      "T1": 100.0,
      "T2": 20.0,
      "k": 15.0,
      "r1": 0.02,
      "r2": 0.05,
      "Lz": 1.0
    },
    "metrics": [
      [
        "Q",
        "Wärmestrom Q̇",
        8228.635417051271,
        "W"
      ],
      [
        "qin",
        "Wärmestromdichte innen",
        65481.40007623747,
        "W/m²"
      ],
      [
        "qout",
        "Wärmestromdichte außen",
        26192.56003049499,
        "W/m²"
      ],
      [
        "mid",
        "Temperatur bei (r₁+r₂)/2",
        51.140766268295614,
        "°C"
      ]
    ]
  },
  "sph": {
    "parameters": {
      "shape": "sph",
      "T1": 100.0,
      "T2": 20.0,
      "k": 15.0,
      "r1": 0.02,
      "r2": 0.05
    },
    "metrics": [
      [
        "Q",
        "Wärmestrom Q̇",
        502.6548245743669,
        "W"
      ],
      [
        "qin",
        "Wärmestromdichte innen",
        100000.0,
        "W/m²"
      ],
      [
        "qout",
        "Wärmestromdichte außen",
        15999.999999999998,
        "W/m²"
      ],
      [
        "mid",
        "Temperatur bei (r₁+r₂)/2",
        42.857142857142854,
        "°C"
      ]
    ]
  },
  "unsteady": {
    "parameters": {
      "t_end": 50.0,
      "Nx": 51,
      "L": 0.05,
      "A": 1.0,
      "rho": 7800.0,
      "T1": 100.0,
      "T2": 20.0,
      "Ti": 20.0,
      "k": 15.0,
      "cp": 500.0
    },
    "time_s": 50.0682,
    "center_C": 36.22432734223873,
    "min_C": 20.0,
    "max_C": 100.0
  },
  "heat2d": {
    "parameters": {
      "Lx": 0.1,
      "Ly": 0.06,
      "Nx": 121,
      "Ny": 81,
      "rho": 7800.0,
      "cp": 500.0,
      "k": 40.0,
      "T0": 20.0,
      "T_left": 120.0,
      "T_top": 80.0,
      "t_end": 30.0
    },
    "time_s": 30.004682320441994,
    "center_C": 36.21604537963867,
    "min_C": 20.0,
    "max_C": 120.0
  }
};
