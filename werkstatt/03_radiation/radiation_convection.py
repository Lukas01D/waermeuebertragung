# Technische Arbeitsfassung; Original unverändert unter original/03_radiation/Radiation + Convection.txt.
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

sigma = 5.670374419e-8  # Stefan-Boltzmann [W/m^2-K^4]

# Fixed axes for consistent visuals
XMIN, XMAX = 250, 420        # Ts [K]
YMIN, YMAX = -1200, 1600     # q'' [W/m^2]

def solve_Ts_bisection(G, alpha, eps, h, Tair_C, Tsky_C):
    """Solve alpha*G = h*(Ts-Tair) + eps*sigma*(Ts^4 - Tsky^4) for Ts [K]."""
    Tair = Tair_C + 273.15
    Tsky = Tsky_C + 273.15

    def f(Ts):
        return alpha*G - (h*(Ts - Tair) + eps*sigma*(Ts**4 - Tsky**4))

    lo = max(150.0, Tair - 80.0)
    hi = 650.0
    flo, fhi = f(lo), f(hi)

    if flo * fhi > 0:
        hi = 1200.0
        fhi = f(hi)
    if flo * fhi > 0:
        return np.nan

    for _ in range(90):
        mid = 0.5*(lo + hi)
        fm = f(mid)
        if flo * fm <= 0:
            hi, fhi = mid, fm
        else:
            lo, flo = mid, fm
    return 0.5*(lo + hi)

def draw_solar_panel_schematic(ax, G, alpha, eps, h, Tair_C, Tsky_C, Ts_K):
    ax.set_title("Schematic (solar + convection + radiation)")
    ax.set_xlim(0, 10)
    ax.set_ylim(0, 6)
    ax.axis("off")

    ax.add_patch(Rectangle((0, 0), 10, 6, facecolor="#eaf2ff", edgecolor="none"))

    # Corner labels
    ax.text(9.3, 5.6, "Sky", color="#1f4e79", weight="bold", ha="right", va="top")
    ax.text(9.3, 5.1, rf"$T_{{sky}}$ = {Tsky_C:.0f} °C", color="#1f4e79", ha="right", va="top")

    ax.text(0.7, 0.9, "Ambient air", color="#1f4e79", weight="bold", ha="left", va="bottom")
    ax.text(0.7, 0.45, rf"$T_{{air}}$ = {Tair_C:.0f} °C", color="#1f4e79", ha="left", va="bottom")
    ax.text(0.7, 0.10, rf"$h$ = {h:.0f} W/m²K", color="#1f4e79", ha="left", va="bottom")

    # Sun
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

    # Panel temperature
    ax.text(panel_x + panel_w/2, panel_y - 0.55, rf"$T_s$ = {Ts_K-273.15:.1f} °C",
            ha="center", va="center", color="#b30000", weight="bold", fontsize=13)

    # Solar rays
    ray_color = "#ff8c00"
    ray_start_x = 1.5
    ray_end_x = panel_x - 0.2
    for y0 in np.linspace(4.9, 4.1, 5):
        ax.add_patch(FancyArrowPatch((ray_start_x, y0), (ray_end_x, y0-1.0),
                                     arrowstyle="->", mutation_scale=12, lw=2, color=ray_color))
    solar_text = rf"$G$ = {G:.0f} W/m²" + "\n" + rf"$\alpha$ = {alpha:.2f}"
    ax.text(0.6, 2.95, solar_text,
            ha="left", va="top", color=ray_color, fontsize=12,
            bbox=dict(facecolor="white", alpha=0.85, edgecolor="0.85"))

    # Radiation arrows
    emis_color = "#d62728"
    y_arrow0 = panel_y + panel_h + 0.15
    y_arrow1 = 4.55
    for x0 in np.linspace(panel_x + 0.4, panel_x + panel_w - 0.4, 6):
        ax.add_patch(FancyArrowPatch((x0, y_arrow0), (x0, y_arrow1),
                                     arrowstyle="->", mutation_scale=12, lw=2, color=emis_color))
    ax.text(panel_x + panel_w/2, 4.75, "Thermal radiation", color=emis_color,
            ha="center", va="bottom", fontsize=13)
    ax.text(panel_x + panel_w/2, 4.45, rf"$\varepsilon$ = {eps:.2f}", color=emis_color,
            ha="center", va="bottom", fontsize=12)

    # Convection arrows (blue)
    conv_color = "#1f77b4"
    y_c0 = panel_y + panel_h + 0.05
    y_c1 = panel_y + panel_h + 0.70
    for x0 in np.linspace(panel_x + 0.55, panel_x + panel_w - 0.55, 5):
        ax.add_patch(FancyArrowPatch((x0, y_c0), (x0, y_c1),
                                     arrowstyle="->", mutation_scale=10, lw=2, color=conv_color))
    ax.text(panel_x + panel_w/2, panel_y + panel_h + 0.78, "Convection",
            color=conv_color, ha="center", va="bottom", fontsize=12)

def panel_conv_rad_demo(G=800.0, alpha=0.90, eps=0.85, h=15.0, Tair_C=25.0, Tsky_C=10.0):
    Ts = np.linspace(XMIN, XMAX, 450)  # [K]
    Tair = Tair_C + 273.15
    Tsky = Tsky_C + 273.15

    # Plot ONLY q_net (single curve)
    q_net = alpha*G - (h*(Ts - Tair) + eps*sigma*(Ts**4 - Tsky**4))

    Ts_eq = solve_Ts_bisection(G, alpha, eps, h, Tair_C, Tsky_C)

    fig, ax = plt.subplots(1, 2, figsize=(12.5, 4.2), gridspec_kw={"width_ratios":[1.4, 1.0]})

    ax[0].plot(Ts, q_net, lw=3,
               label=r"$q''_{net}=\alpha G-\left[h(T_s-T_{air})+\varepsilon\sigma(T_s^4-T_{sky}^4)\right]$")
    ax[0].axhline(0, color="black", lw=1)

    # Equilibrium point ONLY as a point (no vertical line)
    if np.isfinite(Ts_eq):
        ax[0].scatter([Ts_eq], [0.0], color="tab:red", s=90, zorder=5, label="Equilibrium point")

    ax[0].set_title("Solar Panel Energy Balance (Convection + Radiation)")
    ax[0].set_xlabel(r"Surface temperature $T_s$ [K]")
    ax[0].set_ylabel(r"Net heat flux $q''_{net}$ [W/m²]")
    ax[0].set_xlim(XMIN, XMAX)
    ax[0].set_ylim(YMIN, YMAX)
    ax[0].legend(loc="upper right", fontsize=9)

    if np.isfinite(Ts_eq):
        ax[0].text(0.02, 0.04,
                   f"Ts,eq = {Ts_eq:.2f} K  ({Ts_eq-273.15:.2f} °C)",
                   transform=ax[0].transAxes,
                   bbox=dict(facecolor="white", alpha=0.9, edgecolor="0.85"))
    else:
        ax[0].text(0.02, 0.04,
                   "No solution found in the search range.\nTry changing parameters.",
                   transform=ax[0].transAxes,
                   bbox=dict(facecolor="white", alpha=0.9, edgecolor="0.85"))

    Ts_draw = Ts_eq if np.isfinite(Ts_eq) else (Tair + 10.0)
    draw_solar_panel_schematic(ax[1], G, alpha, eps, h, Tair_C, Tsky_C, Ts_draw)

    plt.tight_layout()
    if not _WUE_BROWSER:
        plt.show()
    if _WUE_BROWSER:
        return locals().copy()

# -----------------------------
# Widgets (all sliders)
# -----------------------------
if not _WUE_BROWSER:
    G_w     = w.FloatSlider(value=800.0, min=0.0, max=1200.0, step=25.0, description="G (W/m²)")
    alpha_w = w.FloatSlider(value=0.90,  min=0.05, max=0.98,  step=0.01, description="alpha")
    eps_w   = w.FloatSlider(value=0.85,  min=0.05, max=0.98,  step=0.01, description="epsilon")
    h_w     = w.FloatSlider(value=15.0,  min=1.0,  max=80.0,   step=1.0, description="h (W/m²K)")
    Tair_w  = w.FloatSlider(value=25.0,  min=-10.0, max=50.0, step=1.0, description="T_air (°C)")
    Tsky_w  = w.FloatSlider(value=10.0,  min=-30.0, max=35.0, step=1.0, description="T_sky (°C)")

    out = w.Output()

    def update(*args):
        with out:
            clear_output(wait=True)
            panel_conv_rad_demo(G_w.value, alpha_w.value, eps_w.value, h_w.value, Tair_w.value, Tsky_w.value)

    for wd in [G_w, alpha_w, eps_w, h_w, Tair_w, Tsky_w]:
        wd.observe(update, "value")

    controls = w.VBox([
        w.HTML("<b>Solar panel example: convection + radiation</b>"),
        w.HBox([G_w, alpha_w, eps_w]),
        w.HBox([h_w, Tair_w, Tsky_w]),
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

_SLIDERS = {'G': {'value': 800.0, 'min': 0.0, 'max': 1200.0, 'step': 25.0, 'description': 'G (W/m²)', 'line': 157}, 'alpha': {'value': 0.9, 'min': 0.05, 'max': 0.98, 'step': 0.01, 'description': 'alpha', 'line': 158}, 'eps': {'value': 0.85, 'min': 0.05, 'max': 0.98, 'step': 0.01, 'description': 'epsilon', 'line': 159}, 'h': {'value': 15.0, 'min': 1.0, 'max': 80.0, 'step': 1.0, 'description': 'h (W/m²K)', 'line': 160}, 'Tair_C': {'value': 25.0, 'min': -10.0, 'max': 50.0, 'step': 1.0, 'description': 'T_air (°C)', 'line': 161}, 'Tsky_C': {'value': 10.0, 'min': -30.0, 'max': 35.0, 'step': 1.0, 'description': 'T_sky (°C)', 'line': 162}}

def browser_run(parameters, progress=None):
    p = _parameters(parameters)
    if progress: progress("Python berechnet …")
    plt.close("all")
    values = panel_conv_rad_demo(**p)
    figure = values["fig"]
    equilibrium = float(values["Ts_eq"])
    result = {"parameters":p, "geometry":"Radiation + Convection", "caption":figure.axes[0].get_title(),
              "plot_data_url":_image(figure), "additional_plots":[],
              "metrics":[["Ts_eq","Ts_eq",equilibrium,""]] if _math.isfinite(equilibrium) else [],
              "curve":{"Ts":values["Ts"].tolist(),"q":values["q_net"].tolist()},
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
