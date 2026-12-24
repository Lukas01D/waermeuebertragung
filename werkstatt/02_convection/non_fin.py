# Technische Arbeitsfassung; Original unverändert unter original/02_convection/.
_WUE_BROWSER = globals().get("_WUE_BROWSER", False)
if _WUE_BROWSER:
    import matplotlib
    matplotlib.use("Agg")
    _WUE_RC_BEFORE = matplotlib.rcParams.copy()
import numpy as np
import matplotlib.pyplot as plt
if not _WUE_BROWSER:
    from ipywidgets import interact, FloatSlider
from matplotlib.patches import Rectangle, FancyArrowPatch

plt.rcParams["figure.figsize"] = (8, 5)
plt.rcParams["axes.grid"] = True
plt.rcParams["font.size"] = 12

A_static = 0.20
Ts_static = 80.0
Tinf_static = 20.0
h_values = np.array([5, 10, 25, 60, 120], dtype=float)
Q_for_h = h_values * A_static * (Ts_static - Tinf_static)

def draw_original_bar_chart():
    plt.figure(figsize=(8, 5))
    bars = plt.bar([str(int(v)) for v in h_values], Q_for_h)
    plt.title("Effect of Convection Coefficient h on Heat Transfer")
    plt.xlabel("h [W/m²-K]")
    plt.ylabel(r"Heat transfer rate, $\dot{Q}$ [W]")
    for b, val in zip(bars, Q_for_h):
        plt.text(b.get_x() + b.get_width() / 2, b.get_height(), f"{val:.0f} W",
                 ha="center", va="bottom")
    plt.ylim(0, 2000)
    plt.grid(True, axis="y", alpha=0.3)
    plt.tight_layout()
    return plt.gcf()

if not _WUE_BROWSER:
    draw_original_bar_chart()
    plt.show()

XMIN, XMAX = 0, 200
YMIN, YMAX = 0, 10000

def draw_plate_schematic(ax, Ts, Tinf):
    ax.set_aspect("equal")
    ax.set_xlim(0, 10)
    ax.set_ylim(0, 6)
    ax.axis("off")

    ax.add_patch(Rectangle((0, 0), 10, 6, facecolor="#eaf2ff", edgecolor="none"))
    ax.text(7.0, 5.4, "Air", fontsize=12, weight="bold", color="#1f4e79")
    ax.text(6.6, 4.8, rf"$T_\infty={Tinf:.0f}^\circ$C", color="#1f4e79")

    x0, y0, w, hgt = 1.0, 2.2, 4.5, 1.0
    plate = Rectangle((x0, y0), w, hgt, facecolor="#ffcc80",
                      edgecolor="#8a5a00", linewidth=2)
    ax.add_patch(plate)
    ax.text(x0 + 0.2, y0 + hgt - 0.5, "Flat plate", fontsize=11, color="#5a3b00")
    ax.text(x0 + 0.2, y0 - 0.5, rf"$T_s={Ts:.0f}^\circ$C", fontsize=12,
            color="#b30000", weight="bold")

    y_arrows = np.linspace(y0 + hgt + 0.15, y0 + hgt + 0.55, 4)
    x_start = x0 + 0.5
    x_end = x0 + w - 0.5
    for y in y_arrows:
        ax.add_patch(FancyArrowPatch((x_start, y), (x_end, y),
                                     arrowstyle="->", mutation_scale=12,
                                     linewidth=2, color="#d62728"))
    ax.text((x_start + x_end) / 2, y0 + hgt + 0.85,
            "Convection heat transfer", color="#d62728",
            fontsize=11, ha="center")

    if Ts > Tinf:
        ax.text(1.0, 0.4, "Heat flows from the hot surface to the cooler air", color="#333333")
    elif Ts < Tinf:
        ax.text(1.0, 0.4, "Heat flows from the warmer air to the cooler surface", color="#333333")
    else:
        ax.text(1.0, 0.4, "No net heat transfer (Ts = T∞)", color="#333333")

def qdot_vs_ts_interactive(h=25.0, A=0.20, Tinf=20.0, Ts_case=80.0):
    Ts_values = np.linspace(XMIN, XMAX, 300)
    Q_values = h * A * (Ts_values - Tinf)
    Q_case = h * A * (Ts_case - Tinf)
    dT = Ts_case - Tinf

    fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(13, 5),
                                   gridspec_kw={"width_ratios": [1.35, 1]})

    ax1.plot(Ts_values, Q_values, linewidth=3, label=r"$\dot{Q} = hA(T_s - T_\infty)$")
    ax1.scatter([Ts_case], [Q_case], color="red", s=70, zorder=5, label="Selected case")
    ax1.set_title("Convection (No Fin): Heat Rate vs Surface Temperature")
    ax1.set_xlabel(r"Surface temperature, $T_s$ [°C]")
    ax1.set_ylabel(r"Heat transfer rate, $\dot{Q}$ [W]")
    ax1.legend()
    ax1.set_xlim(XMIN, XMAX)
    ax1.set_ylim(YMIN, YMAX)
    ax1.axvline(Tinf, color="gray", linestyle="--", linewidth=1, alpha=0.8)

    ax1.text(0.02, 0.95,
             f"h = {h:.1f} W/m²-K\nA = {A:.3f} m²\nT∞ = {Tinf:.1f} °C\nTs = {Ts_case:.1f} °C\nΔT = {dT:.1f} K\nQ̇ = {Q_case:.1f} W",
             transform=ax1.transAxes, va="top",
             bbox=dict(facecolor="white", alpha=0.9, edgecolor="0.8"))

    draw_plate_schematic(ax2, Ts_case, Tinf)

    plt.tight_layout()
    if not _WUE_BROWSER:
        plt.show()
    if _WUE_BROWSER:
        return locals().copy()

if not _WUE_BROWSER:
    interact(
        qdot_vs_ts_interactive,
        h=FloatSlider(value=25.0, min=1, max=50, step=1.0, description="h"),
        A=FloatSlider(value=0.20, min=0.01, max=5, step=0.01, description="Area"),
        Tinf=FloatSlider(value=20.0, min=0.0, max=40.0, step=1.0, description="T_inf"),
        Ts_case=FloatSlider(value=80.0, min=20.0, max=200.0, step=1.0, description="T_s"),
    )
# Browser-Ein-/Ausgabe; die Originalfunktionen oben berechnen und zeichnen.
import base64 as _base64
import io as _io
import json as _json
import math as _math

def _image(figure):
    buffer = _io.BytesIO()
    figure.savefig(buffer, format="png", dpi=100)
    return "data:image/png;base64," + _base64.b64encode(buffer.getvalue()).decode("ascii")

def _parameters(text):
    given = _json.loads(text) if isinstance(text, str) else dict(text)
    if set(given) - set(_SLIDERS):
        raise ValueError("Unbekannter Parameter.")
    result = {}
    for name, bounds in _SLIDERS.items():
        value = float(given.get(name, bounds["value"]))
        if not _math.isfinite(value) or not bounds["min"] <= value <= bounds["max"]:
            raise ValueError(f"{name}: zulässig sind {bounds['min']} bis {bounds['max']}.")
        index = (value-bounds["min"])/bounds["step"]
        if abs(index-round(index)) > 1e-7:
            raise ValueError(f"{name}: Schrittweite {bounds['step']} einhalten.")
        result[name] = value
    return result

_SLIDERS = {'h': {'value': 25.0, 'min': 1, 'max': 50, 'step': 1.0, 'description': 'h', 'line': 99}, 'A': {'value': 0.2, 'min': 0.01, 'max': 5, 'step': 0.01, 'description': 'Area', 'line': 100}, 'Tinf': {'value': 20.0, 'min': 0.0, 'max': 40.0, 'step': 1.0, 'description': 'T_inf', 'line': 101}, 'Ts_case': {'value': 80.0, 'min': 20.0, 'max': 200.0, 'step': 1.0, 'description': 'T_s', 'line': 102}}

def browser_run(parameters, progress=None):
    p = _parameters(parameters)
    if progress: progress("Python berechnet …")
    plt.close("all")
    values = qdot_vs_ts_interactive(**p)
    figure = values["fig"]
    bar = draw_original_bar_chart()
    result = {"parameters":p, "geometry":"Non-fin", "caption":figure.axes[0].get_title(),
              "plot_data_url":_image(figure), "additional_plots":[{"caption":bar.axes[0].get_title(), "image":_image(bar)}],
              "metrics":[["Q_case","Q_case",float(values["Q_case"]),"W"],
                         ["dT","dT",float(values["dT"]),"K"]],
              "static_bar":{"h_values":h_values.tolist(),"Q_for_h":Q_for_h.tolist(),
                            "A_static":A_static,"Ts_static":Ts_static,"Tinf_static":Tinf_static},
              "curve":{"Ts_values":values["Ts_values"].tolist(),"Q_values":values["Q_values"].tolist()},
              "direction":""}
    plt.close("all")
    return _json.dumps(result, ensure_ascii=False, allow_nan=False)

# Die Original-Darstellungseinstellungen nur für diese Rechnung verwenden.
# Andere Themen behalten dadurch ihre bisherigen Matplotlib-Einstellungen.
if _WUE_BROWSER:
    _WUE_STYLE = matplotlib.rcParams.copy()
    matplotlib.rcParams.update(_WUE_RC_BEFORE)
    _browser_render = browser_run
    def browser_run(parameters, progress=None):
        with plt.rc_context(_WUE_STYLE):
            return _browser_render(parameters, progress)
