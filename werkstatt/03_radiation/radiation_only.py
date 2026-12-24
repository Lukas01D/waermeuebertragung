# Technische Arbeitsfassung; Original unverändert unter original/03_radiation/Radiation.txt.
_WUE_BROWSER = globals().get("_WUE_BROWSER", False)
if _WUE_BROWSER:
    import matplotlib
    matplotlib.use("Agg")
    _WUE_RC_BEFORE = matplotlib.rcParams.copy()
import numpy as np
import matplotlib.pyplot as plt
if not _WUE_BROWSER:
    import ipywidgets as w
    from IPython.display import display, clear_output
from matplotlib.patches import Rectangle, FancyArrowPatch, Circle

plt.rcParams["axes.grid"] = True
plt.rcParams["font.size"] = 12

# -----------------------------
# Radiation example: Solar panel
# Radiation-only model:
#   q''net(Ts) = alpha*G - epsilon*sigma*(Ts^4 - Tsky^4)
# Equilibrium (radiation-only):
#   q''net = 0 -> Teq = (Tsky^4 + alpha*G/(epsilon*sigma))^(1/4)
# -----------------------------

sigma = 5.670374419e-8  # Stefan-Boltzmann [W/m^2-K^4]

# Fixed axes for consistent visuals
XMIN, XMAX = 250, 420        # Ts range [K]
YMIN, YMAX = -1200, 1600     # q'' range [W/m^2]

def draw_solar_panel_schematic(ax, G, alpha, eps, Tair_C, Tsky_C, Ts_K):
    ax.set_title("Schematic (solar panel + radiation)")
    ax.set_xlim(0, 10)
    ax.set_ylim(0, 6)
    ax.axis("off")

    # Background (sky)
    ax.add_patch(Rectangle((0, 0), 10, 6, facecolor="#eaf2ff", edgecolor="none"))

    # Corner labels (kept away from arrows/text)
    ax.text(9.3, 5.6, "Sky", color="#1f4e79", weight="bold", ha="right", va="top")
    ax.text(8.3, 5.7, rf"$T_{{sky}}$ = {Tsky_C:.0f} °C", color="#1f4e79", ha="right", va="top")

    ax.text(0.7, 0.9, "Ambient air", color="#1f4e79", weight="bold", ha="left", va="bottom")
    ax.text(0.7, 0.45, rf"$T_{{air}}$ = {Tair_C:.0f} °C", color="#1f4e79", ha="left", va="bottom")

    # Sun icon
    sun = Circle((1.0, 5.0), 0.35, facecolor="#ffd24d", edgecolor="#cc9a00", lw=1.5)
    ax.add_patch(sun)
    ax.text(1.0, 5.55, "Sun", ha="center", va="bottom")

    # Panel
    panel_x, panel_y = 4.0, 2.2
    panel_w, panel_h = 4.8, 1.2
    panel = Rectangle((panel_x, panel_y), panel_w, panel_h, facecolor="#2c3e50", edgecolor="black", lw=2)
    ax.add_patch(panel)
    ax.text(panel_x + panel_w/2, panel_y + panel_h/2, "PV Panel",
            color="white", ha="center", va="center", weight="bold", fontsize=13)

    # Panel temperature label (below panel)
    ax.text(panel_x + panel_w/2, panel_y - 0.55, rf"$T_s$ = {Ts_K-273.15:.1f} °C",
            ha="center", va="center", color="#b30000", weight="bold", fontsize=13)

    # Solar rays (no text on top of rays)
    ray_color = "#ff8c00"
    ray_start_x = 1.5
    ray_end_x = panel_x - 0.2
    for y0 in np.linspace(4.9, 4.1, 5):
        ax.add_patch(FancyArrowPatch((ray_start_x, y0), (ray_end_x, y0-1.0),
                                     arrowstyle="->", mutation_scale=12, lw=2, color=ray_color))

    # Solar info box (separate, so it doesn't overlap rays)
    solar_text = rf"$G$ = {G:.0f} W/m²" + "\n" + rf"$\alpha$ = {alpha:.2f}"
    ax.text(0.6, 2.95, solar_text,
            ha="left", va="top", color=ray_color, fontsize=12,
            bbox=dict(facecolor="white", alpha=0.85, edgecolor="0.85"))

    # Thermal emission arrows (above the panel)
    emis_color = "#d62728"
    y_arrow0 = panel_y + panel_h + 0.15
    y_arrow1 = 4.55
    for x0 in np.linspace(panel_x + 0.4, panel_x + panel_w - 0.4, 6):
        ax.add_patch(FancyArrowPatch((x0, y_arrow0), (x0, y_arrow1),
                                     arrowstyle="->", mutation_scale=12, lw=2, color=emis_color))

    # Emission label (centered above arrows)
    ax.text(panel_x + panel_w/2, 4.75, "Thermal emission",
            color=emis_color, ha="center", va="bottom", fontsize=13)
    ax.text(panel_x + panel_w/2, 4.45, rf"$\varepsilon$ = {eps:.2f}",
            color=emis_color, ha="center", va="bottom", fontsize=12)


def radiation_panel_demo(G=800.0, alpha=0.90, eps=0.85, Tair_C=25.0, Tsky_C=10.0):
    # Temperature range for plotting q''net vs Ts
    Ts = np.linspace(XMIN, XMAX, 400)  # [K]

    Tsky = Tsky_C + 273.15

    # Net radiation heat flux to the panel (positive -> heating surface)
    qnet = alpha * G - eps * sigma * (Ts**4 - Tsky**4)

    # Radiation-only equilibrium temperature
    Teq = (Tsky**4 + (alpha*G)/(eps*sigma))**0.25  # [K]

    fig, ax = plt.subplots(1, 2, figsize=(12.5, 4.2), gridspec_kw={"width_ratios":[1.4, 1.0]})

    # --- Left: q''net vs Ts ---
    ax[0].plot(Ts, qnet, lw=3, label=r"$q''_{net}=\alpha G-\varepsilon\sigma(T_s^4-T_{sky}^4)$")
    ax[0].axhline(0, color="black", lw=1)
    ax[0].axvline(Teq, color="tab:red", linestyle="--", lw=2, label=r"Radiation-only $T_{eq}$")

    ax[0].set_title("Solar Panel Radiation (Radiation Only)")
    ax[0].set_xlabel(r"Surface temperature $T_s$ [K]")
    ax[0].set_ylabel(r"Net radiation heat flux $q''_{net}$ [W/m²]")
    ax[0].set_xlim(XMIN, XMAX)
    ax[0].set_ylim(YMIN, YMAX)
    ax[0].legend(loc="upper right")

    ax[0].text(0.02, 0.04,
               f"$T_{{eq}}$ = {Teq:.2f} K  ({Teq-273.15:.2f} °C)",
               transform=ax[0].transAxes,
               bbox=dict(facecolor="white", alpha=0.9, edgecolor="0.85"))

    # --- Right: schematic ---
    draw_solar_panel_schematic(ax[1], G, alpha, eps, Tair_C, Tsky_C, Teq)

    plt.tight_layout()
    if not _WUE_BROWSER:
        plt.show()
    if _WUE_BROWSER:
        return locals().copy()


# -----------------------------
# Widgets (realistic ranges)
# -----------------------------
if not _WUE_BROWSER:
    G_w     = w.FloatSlider(value=800.0, min=0.0, max=1200.0, step=25.0, description="G (W/m²)")
    alpha_w = w.FloatSlider(value=0.90,  min=0.05, max=0.98,  step=0.01, description="alpha")
    eps_w   = w.FloatSlider(value=0.85,  min=0.05, max=0.98,  step=0.01, description="epsilon")
    Tair_w  = w.FloatSlider(value=25.0,  min=-10.0, max=50.0, step=1.0, description="T_air (°C)")
    Tsky_w  = w.FloatSlider(value=10.0,  min=-30.0, max=35.0, step=1.0, description="T_sky (°C)")

    out = w.Output()

    def update(*args):
        with out:
            clear_output(wait=True)
            radiation_panel_demo(G_w.value, alpha_w.value, eps_w.value, Tair_w.value, Tsky_w.value)

    for wd in [G_w, alpha_w, eps_w, Tair_w, Tsky_w]:
        wd.observe(update, "value")

    controls = w.VBox([
        w.HTML("<b>Radiation heat transfer example: solar panel (radiation only)</b>"),
        w.HBox([G_w, alpha_w, eps_w]),
        w.HBox([Tair_w, Tsky_w]),
    ])

    display(controls, out)
    update()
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

_SLIDERS = {'G': {'value': 800.0, 'min': 0.0, 'max': 1200.0, 'step': 25.0, 'description': 'G (W/m²)', 'line': 127}, 'alpha': {'value': 0.9, 'min': 0.05, 'max': 0.98, 'step': 0.01, 'description': 'alpha', 'line': 128}, 'eps': {'value': 0.85, 'min': 0.05, 'max': 0.98, 'step': 0.01, 'description': 'epsilon', 'line': 129}, 'Tair_C': {'value': 25.0, 'min': -10.0, 'max': 50.0, 'step': 1.0, 'description': 'T_air (°C)', 'line': 130}, 'Tsky_C': {'value': 10.0, 'min': -30.0, 'max': 35.0, 'step': 1.0, 'description': 'T_sky (°C)', 'line': 131}}

def browser_run(parameters, progress=None):
    p = _parameters(parameters)
    if progress: progress("Python berechnet …")
    plt.close("all")
    values = radiation_panel_demo(**p)
    figure = values["fig"]
    equilibrium = float(values["Teq"])
    result = {"parameters":p, "geometry":"Radiation", "caption":figure.axes[0].get_title(),
              "plot_data_url":_image(figure), "additional_plots":[],
              "metrics":[["Ts_eq","Ts_eq",equilibrium,""]] if _math.isfinite(equilibrium) else [],
              "curve":{"Ts":values["Ts"].tolist(),"q":values["qnet"].tolist()},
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
