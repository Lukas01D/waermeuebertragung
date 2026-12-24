"""Stationäre Wärmeleitung — Arbeitsfassung zu Steady-State.txt, Version 0.3.

Q_plane und T_profile_plane sind unverändert aus der gelieferten Quelle.
Ebene Wand, Zylinder, Kugel; keine Konvektion/Quellen, konstantes k.
Browser: Pyodide + NumPy + Matplotlib (Agg); Jupyter: gleiche Funktionen.
Änderungen an Bedienung/Darstellung siehe docs/AENDERUNGEN.md.
"""
import base64
import io
import json
import math
import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

DEFAULTS = {"T1": 100.0, "T2": 20.0, "k": 15.0, "A": 1.0, "L": 0.05}
# k.max: 10 -> 15, damit der deklarierte Original-Startwert 15 zulässig ist.
BOUNDS = {"T1": (0, 120), "T2": (0, 120), "k": (0.1, 15),
          "A": (0.1, 10), "L": (0.01, 0.5)}

def Q_plane(k, A, L, T1, T2):
    return k * A * (T1 - T2) / L

def T_profile_plane(x, T1, T2, L):
    return T1 + (T2 - T1) * (x / L)

def validate(parameters):
    """Prüfung auch in Python; keine stillschweigende Begrenzung."""
    checked = {}
    for name, (lower, upper) in BOUNDS.items():
        try:
            value = float(parameters[name])
        except (KeyError, TypeError, ValueError):
            raise ValueError(f"{name}: Bitte eine Zahl eingeben.") from None
        if not math.isfinite(value) or not lower <= value <= upper:
            raise ValueError(f"{name}: zulässig sind {lower} bis {upper}.")
        checked[name] = value
    return checked

def calculate_plane(parameters):
    p = validate(parameters)
    T1, T2, k, A, L = (p[key] for key in ("T1", "T2", "k", "A", "L"))
    Q = Q_plane(k, A, L, T1, T2)
    x = np.linspace(0, L, 250)
    T = T_profile_plane(x, T1, T2, L)
    direction = "Kein Wärmestrom" if Q == 0 else ("1 → 2" if Q > 0 else "2 → 1")
    return {"parameters": p, "Q_W": float(Q), "q_W_m2": float(Q / A),
            "delta_T_K": float(T1 - T2), "direction": direction,
            "x_m": x.tolist(), "T_C": T.tolist(),
            "T_mid_C": float(T_profile_plane(L / 2, T1, T2, L))}

def plot_plane(result, language="de"):
    """Originaldiagramme untereinander; vollständige Wand von x=0 bis x=L."""
    # language-labels:start
    labels = json.loads('{"wall_title":{"de":"Ebene Wand: Temperaturprofil","en":"Plane wall: Temperature profile"},"wall_sketch":{"de":"Wandskizze (schematisch)","en":"Wall sketch (schematic)"},"side12":{"de":"Seite 1 → Seite 2","en":"Side 1 → Side 2"},"side21":{"de":"Seite 2 → Seite 1","en":"Side 2 → Side 1"},"no_flow":{"de":"Kein Wärmestrom","en":"No heat flow rate"}}')
    # language-labels:end
    p = result["parameters"]
    T1, T2, k, A, L = (p[key] for key in ("T1", "T2", "k", "A", "L"))
    fig, ax = plt.subplots(2, 1, figsize=(6.6, 6.6),
                           gridspec_kw={"height_ratios": [1.15, 1]}, layout="constrained")
    ax[0].plot(result["x_m"], result["T_C"], lw=2)
    ax[0].scatter([0, L], [T1, T2], color=["tab:red", "tab:blue"], zorder=3)
    ax[0].set(xlabel="x (m)", ylabel="T (°C)",
              title=labels["wall_title"][language], xlim=(0, L), ylim=(0, 120))
    ax[0].grid(True, alpha=0.3)
    # Repräsentative Wandbreite wie im Original, keine maßstäbliche Geometrie.
    t = (L - 0.01) / (0.5 - 0.01)
    wall_w = 0.55 + 1.05 * np.clip(t, 0, 1)
    wall_h, y_mid = 0.35, 0.175
    ax[1].set_title(labels["wall_sketch"][language])
    ax[1].add_patch(plt.Rectangle((0, 0), wall_w, wall_h, fill=False, lw=3, color="black"))
    ax[1].plot([-0.03], [y_mid], marker="o", ms=7, color="tab:red")
    ax[1].plot([wall_w + 0.03], [y_mid], marker="o", ms=7, color="tab:blue")
    ax[1].text(0, wall_h + 0.07, fr"$T_{{\mathrm{{W}}1}}$ = {T1:.1f} °C", ha="left", va="bottom", color="tab:red")
    ax[1].text(wall_w, -0.04, fr"$T_{{\mathrm{{W}}2}}$ = {T2:.1f} °C", ha="right", va="top", color="tab:blue")
    if result["Q_W"] != 0:
        x0a, x1a = 0.15 * wall_w, 0.85 * wall_w
        if result["Q_W"] < 0:
            x0a, x1a = x1a, x0a
        ax[1].annotate("", xy=(x1a, y_mid), xytext=(x0a, y_mid),
                       arrowprops=dict(arrowstyle="->", lw=2))
    ax[1].text(wall_w / 2, -0.16, {"1 → 2":labels["side12"][language], "2 → 1":labels["side21"][language]}.get(result["direction"],labels["no_flow"][language]), ha="center", va="top")
    ax[1].annotate("", xy=(wall_w, -0.29), xytext=(0, -0.29),
                   arrowprops=dict(arrowstyle="<->", lw=1.8))
    ax[1].text(wall_w / 2, -0.35, f"L = {L:.3f} m", ha="center", va="top")
    ax[1].text(wall_w / 2, wall_h + 0.27, fr"$\lambda = {k:.2f}\,\frac{{\mathrm{{W}}}}{{\mathrm{{m}}\cdot\mathrm{{K}}}}$", ha="center", va="bottom")
    ax[1].text(wall_w / 2, wall_h + 0.17,
               f"A = {A:.2f} m²,  ΔT = {result['delta_T_K']:.1f} K", ha="center", va="bottom")
    ax[1].set(xlim=(-0.2, 1.85), ylim=(-0.55, 1.05))
    ax[1].axis("off")
    return fig

def Q_cylinder(k, Lz, r1, r2, T1, T2):
    return 2*np.pi*k*Lz*(T1 - T2)/np.log(r2/r1)

def Q_sphere(k, r1, r2, T1, T2):
    return 4*np.pi*k*(T1 - T2)/((1/r1) - (1/r2))

def T_profile_cylinder(r, T1, T2, r1, r2):
    return T1 + (T2 - T1) * np.log(r / r1) / np.log(r2 / r1)

def T_profile_sphere(r, T1, T2, r1, r2):
    return T1 + (T2 - T1) * (((1/r) - (1/r1)) / ((1/r2) - (1/r1)))

RADIAL_DEFAULTS = {"Lz": 1.0, "r1": 0.02, "r2": 0.05}
ALL_DEFAULTS = dict(DEFAULTS, **RADIAL_DEFAULTS, shape="plane")
RADIAL_BOUNDS = {"Lz": (0.1, 10), "r1": (0.001, 0.3), "r2": (0.002, 0.6)}

def calculate(parameters):
    shape = parameters.get("shape", "plane")
    if shape not in ("plane", "cyl", "sph"):
        raise ValueError("Unbekannte Geometrie.")
    p = dict(ALL_DEFAULTS, **parameters)
    if shape == "plane":
        r = calculate_plane(p)
        r["parameters"]["shape"] = shape
        r["geometry"] = "Ebene Wand"
        r["metrics"] = [["Q", "Wärmestrom Q̇", r["Q_W"], "W"],
            ["q", "Wärmestromdichte q″", r["q_W_m2"], "W/m²"],
            ["delta", "Temperaturdifferenz ΔT", r["delta_T_K"], "K"],
            ["mid", "Temperatur bei L/2", r["T_mid_C"], "°C"]]
        return r
    # Nur zur jeweiligen Geometrie gehörige Eingaben prüfen.
    bounds = {key: BOUNDS[key] for key in ("T1", "T2", "k")}
    bounds.update({key: RADIAL_BOUNDS[key] for key in (("r1", "r2", "Lz") if shape == "cyl" else ("r1", "r2"))})
    checked = {"shape": shape}
    for name, (lo, hi) in bounds.items():
        value = float(p[name])
        if not math.isfinite(value) or not lo <= value <= hi:
            raise ValueError(f"{name}: zulässig sind {lo} bis {hi}.")
        checked[name] = value
    p = checked
    r1, r2, T1, T2, k = (p[key] for key in ("r1", "r2", "T1", "T2", "k"))
    if r2 <= r1:
        raise ValueError("Außenradius r₂ muss größer als Innenradius r₁ sein.")
    r = np.linspace(r1, r2, 350)
    if shape == "cyl":
        Q = Q_cylinder(k, p["Lz"], r1, r2, T1, T2)
        A_inner, A_outer = 2*np.pi*r1*p["Lz"], 2*np.pi*r2*p["Lz"]
        T = T_profile_cylinder(r, T1, T2, r1, r2)
        Tmid = T_profile_cylinder((r1+r2)/2, T1, T2, r1, r2)
    else:
        Q = Q_sphere(k, r1, r2, T1, T2)
        A_inner, A_outer = 4*np.pi*r1**2, 4*np.pi*r2**2
        T = T_profile_sphere(r, T1, T2, r1, r2)
        Tmid = T_profile_sphere((r1+r2)/2, T1, T2, r1, r2)
    direction = "Kein Wärmestrom" if Q == 0 else ("r₁ → r₂" if Q > 0 else "r₂ → r₁")
    return {"parameters": p, "geometry": "Zylinder" if shape == "cyl" else "Kugel",
        "Q_W": float(Q), "q_inner_W_m2": float(Q/A_inner), "q_outer_W_m2": float(Q/A_outer),
        "x_m": r.tolist(), "T_C": T.tolist(), "T_mid_C": float(Tmid),
        "delta_T_K": T1-T2, "direction": direction,
        "metrics": [["Q", "Wärmestrom Q̇", float(Q), "W"],
            ["qin", "Wärmestromdichte innen", float(Q/A_inner), "W/m²"],
            ["qout", "Wärmestromdichte außen", float(Q/A_outer), "W/m²"],
            ["mid", "Temperatur bei (r₁+r₂)/2", float(Tmid), "°C"]]}

def plot_stationary(result, language="de"):
    # language-labels:start
    labels = json.loads('{"pipe":{"de":"Rohr","en":"Pipe"},"sphere":{"de":"Kugel","en":"Sphere"},"radial_profile":{"de":"radiales Temperaturprofil","en":"Radial temperature profile"},"cross_section":{"de":"Schnittskizze","en":"Cross-section sketch"},"inside_out":{"de":"innen → außen","en":"inside → outside"},"outside_in":{"de":"außen → innen","en":"outside → inside"},"no_flow":{"de":"Kein Wärmestrom","en":"No heat flow rate"}}')
    # language-labels:end
    if result["parameters"]["shape"] == "plane":
        return plot_plane(result, language=language)
    p = result["parameters"]
    geometry = labels["pipe"][language] if result["geometry"] == "Zylinder" else labels["sphere"][language]
    r1, r2 = p["r1"], p["r2"]
    fig, ax = plt.subplots(2, 1, figsize=(6.6, 6.6), layout="constrained")
    ax[0].plot(result["x_m"], result["T_C"], lw=2)
    ax[0].scatter([r1, r2], [p["T1"], p["T2"]], color=["tab:red", "tab:blue"], zorder=3)
    ax[0].set(xlabel="r (m)", ylabel="T (°C)", title=geometry+": "+labels["radial_profile"][language],
              xlim=(r1, r2), ylim=(0, 120))
    ax[0].grid(True, alpha=0.3)
    theta = np.linspace(0, 2*np.pi, 300)
    for radius in (r1, r2):
        ax[1].plot(radius*np.cos(theta), radius*np.sin(theta), lw=3, color="black")
    ax[1].plot([r1], [0], marker="o", ms=7, color="tab:red")
    ax[1].plot([r2], [0], marker="o", ms=7, color="tab:blue")
    # Beschriftung außerhalb des Rings, damit auch dünne Schalen lesbar bleiben.
    ax[1].annotate(fr"$T_{{\mathrm{{W}}1}}$ = {p['T1']:.1f} °C", (r1, 0), xytext=(1.1*r2, .65*r2),
                   color="tab:red", arrowprops=dict(arrowstyle="-", color="tab:red"))
    ax[1].annotate(fr"$T_{{\mathrm{{W}}2}}$ = {p['T2']:.1f} °C", (r2, 0), xytext=(1.1*r2, -.65*r2),
                   color="tab:blue", arrowprops=dict(arrowstyle="-", color="tab:blue"))
    if result["Q_W"] != 0:
        a0, a1 = r1+.15*(r2-r1), r1+.85*(r2-r1)
        if result["Q_W"] < 0: a0, a1 = a1, a0
        ax[1].annotate("", xy=(a1, 0), xytext=(a0, 0), arrowprops=dict(arrowstyle="->", lw=2))
    subtitle = fr"$r_\mathrm{{i}}$ = {r1:.3f} m · $r_\mathrm{{a}}$ = {r2:.3f} m"
    if p["shape"] == "cyl": subtitle += f" · $L$ = {p['Lz']:.2f} m"
    ax[1].text(.5, -.03, {"r₁ → r₂":labels["inside_out"][language], "r₂ → r₁":labels["outside_in"][language]}.get(result["direction"],labels["no_flow"][language])+"\n"+subtitle,
               transform=ax[1].transAxes, ha="center", va="top")
    ax[1].set_title(geometry+": "+labels["cross_section"][language])
    ax[1].set(xlim=(-1.2*r2, 2.7*r2), ylim=(-1.3*r2, 1.3*r2))
    ax[1].set_aspect("equal", "box")
    ax[1].axis("off")
    return fig

def browser_run(parameters_json, progress=None):
    result = calculate(json.loads(parameters_json))
    fig = plot_stationary(result)
    try:
        stream = io.BytesIO()
        fig.savefig(stream, format="svg", metadata={"Date": None})
        result["plot_data_url"] = "data:image/svg+xml;base64,"+base64.b64encode(stream.getvalue()).decode("ascii")
    finally:
        plt.close(fig)
    return json.dumps(result, allow_nan=False)

if __name__ == "__main__":
    result = calculate(ALL_DEFAULTS)
    print(f"Q = {result['Q_W']:.3f} W")
    fig = plot_stationary(result)
    fig.savefig("stationary.svg")
    plt.close(fig)
