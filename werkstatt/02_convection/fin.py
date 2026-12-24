# Technische Arbeitsfassung; Original unverändert unter original/02_convection/.
_WUE_BROWSER = globals().get("_WUE_BROWSER", False)
if _WUE_BROWSER:
    import matplotlib
    matplotlib.use("Agg")
    _WUE_RC_BEFORE = matplotlib.rcParams.copy()
import numpy as np
import matplotlib.pyplot as plt
from matplotlib.patches import Rectangle, FancyArrowPatch, Polygon
if not _WUE_BROWSER:
    from ipywidgets import FloatSlider, interactive_output, VBox, HBox, HTML
    from IPython.display import display

plt.rcParams["axes.grid"] = True
plt.rcParams["font.size"] = 12

def fin_solution_convective_tip(x, L, k, h, w, t, Tb, Tinf):
    Ac = w * t
    P = 2 * (w + t)
    m = np.sqrt(h * P / (k * Ac))
    theta_b = Tb - Tinf
    M = h / (m * k)

    num = np.cosh(m * (L - x)) + M * np.sinh(m * (L - x))
    den = np.cosh(m * L) + M * np.sinh(m * L)
    theta = theta_b * (num / den)

    dtheta_dx_0 = -m * theta_b * (M * np.cosh(m * L) + np.sinh(m * L)) / den
    q_fin = -k * Ac * dtheta_dx_0
    q_tip = h * Ac * theta[-1]
    return theta + Tinf, m, Ac, P, q_fin, q_tip

def draw_fin_schematic(ax, L, w, t, Tb, Tinf, h, k):
    ax.set_title("Fin schematic")
    ax.set_xlim(-0.18, 1.18)
    ax.set_ylim(-0.30, 0.92)
    ax.axis("off")

    base = Rectangle((-0.14, 0.18), 0.14, 0.54, facecolor="#c9c9c9", edgecolor="black", lw=1.5)
    ax.add_patch(base)
    ax.text(-0.07, 0.75, "Wall", ha="center", va="bottom")

    x0, y0 = 0.0, 0.35
    Lf, Hf = 1.0, 0.18
    dx3, dy3 = 0.10, 0.08

    front = Rectangle((x0, y0), Lf, Hf, facecolor="#ffcc80", edgecolor="#8a5a00", lw=2)
    ax.add_patch(front)

    top_poly = Polygon([[x0, y0 + Hf],
                        [x0 + dx3, y0 + Hf + dy3],
                        [x0 + Lf + dx3, y0 + Hf + dy3],
                        [x0 + Lf, y0 + Hf]],
                       closed=True, facecolor="#ffd9a6", edgecolor="#8a5a00", lw=1.5)
    ax.add_patch(top_poly)

    side_poly = Polygon([[x0 + Lf, y0],
                         [x0 + Lf + dx3, y0 + dy3],
                         [x0 + Lf + dx3, y0 + Hf + dy3],
                         [x0 + Lf, y0 + Hf]],
                        closed=True, facecolor="#ffbf66", edgecolor="#8a5a00", lw=1.5)
    ax.add_patch(side_poly)

    ax.text(x0 + 0.52 * Lf, y0 + 0.52 * Hf, "Fin", ha="center", va="center", color="#5a3b00")

    ax.text(0.02, 0.22, rf"$T_b={Tb:.0f}^\circ$C", color="#b30000",
            ha="left", va="center", weight="bold")

    y_arrows = np.linspace(y0 + Hf + 0.05, y0 + Hf + 0.22, 4)
    xs = np.linspace(0.12, 0.95, 7)
    for xx in xs:
        for yy in y_arrows:
            ax.add_patch(FancyArrowPatch((xx, yy), (xx, yy + 0.10),
                                         arrowstyle="->", mutation_scale=10,
                                         lw=1.5, color="#d62728"))
            ax.add_patch(FancyArrowPatch((xx, y0 - 0.02), (xx, y0 - 0.12),
                                         arrowstyle="->", mutation_scale=10,
                                         lw=1.5, color="#d62728"))
    ax.text(0.55, 0.86, "Convection from fin surfaces", color="#d62728", ha="center")

    ax.annotate("", xy=(x0 + Lf, 0.14), xytext=(x0, 0.14),
                arrowprops=dict(arrowstyle="<->", lw=1.5))
    ax.text(0.5, 0.11, rf"$L={L*1000:.0f}$ mm", ha="center", va="top")

    ax.annotate("", xy=(x0 - 0.07, y0 + Hf), xytext=(x0 - 0.07, y0),
                arrowprops=dict(arrowstyle="<->", lw=1.4, color="#333333"))
    ax.text(x0 - 0.10, y0 + Hf / 2, r"$w$", rotation=90, ha="center", va="center", color="#333333")

    ax.annotate("", xy=(x0 + Lf + dx3, y0 + Hf + dy3 + 0.02),
                xytext=(x0 + Lf,       y0 + Hf + 0.02),
                arrowprops=dict(arrowstyle="<->", lw=1.4, color="#333333"))
    ax.text(x0 + Lf + dx3 / 2, y0 + Hf + dy3 + 0.04, r"$t$", ha="center", va="bottom", color="#333333")

    ax.text(0.5, -0.02,
            rf"$T_\infty={Tinf:.0f}^\circ$C" + "\n" +
            rf"$h={h:.0f}$ W/m²K" + "\n" +
            rf"$k={k:.0f}$ W/mK",
            ha="center", va="top", color="#1f4e79")

def fin_demo(h=25.0, k=200.0, L_mm=50.0, w_mm=20.0, t_mm=2.0, Tb=80.0, Tinf=20.0):
    L = L_mm / 1000.0
    w = w_mm / 1000.0
    t = t_mm / 1000.0

    x = np.linspace(0, L, 400)
    T, m, Ac, P, q_fin, q_tip = fin_solution_convective_tip(x, L, k, h, w, t, Tb, Tinf)

    theta_b = Tb - Tinf
    q_no_fin = h * Ac * theta_b
    effectiveness = q_fin / max(1e-12, q_no_fin)
    T_tip = float(T[-1])

    fig, ax = plt.subplots(1, 2, figsize=(13, 4.8), gridspec_kw={"width_ratios": [1.55, 1.0]})
    ax0 = ax[0]

    ax0.plot(x, T, lw=3, label="Fin temperature T(x)")
    ax0.scatter([0.0], [Tb], color="black", zorder=5, label="Base")
    ax0.scatter([L], [T_tip], color="tab:purple", zorder=5, label="Tip")
    ax0.axhline(Tinf, color="gray", ls="--", lw=1, alpha=0.8)

    ax0.set_xlabel("x [m]")
    ax0.set_ylabel("Temperature [°C]")
    ax0.set_title("Straight fin (uniform cross-section) with convective tip")
    ax0.set_xlim(0, L)
    ax0.set_ylim(min(Tinf - 5, 0), max(Tb + 5, 100))
    ax0.legend(loc="upper right")

    info = (
        rf"$A_c = wt = {Ac:.2e}\ \mathrm{{m^2}}$" "\n"
        rf"$P = 2(w+t) = {P:.3f}\ \mathrm{{m}}$" "\n"
        rf"$m=\sqrt{{\frac{{hP}}{{kA_c}}}} = {m:.2f}\ \mathrm{{1/m}}$" "\n"
        rf"$\dot{{Q}}_{{fin}} = {q_fin:.2f}\ \mathrm{{W}}$" "\n"
        rf"$\dot{{Q}}_{{no\ fin}} = hA_c(T_b-T_\infty) = {q_no_fin:.2f}\ \mathrm{{W}}$" "\n"
        rf"Effectiveness $\varepsilon_f = {effectiveness:.2f}$"
    )

    ax0.text(0.02, 0.04, info, transform=ax0.transAxes,
             ha="left", va="bottom", fontsize=10,
             bbox=dict(facecolor="white", alpha=0.85, edgecolor="0.85"))

    draw_fin_schematic(ax[1], L, w, t, Tb, Tinf, h, k)

    plt.tight_layout()
    if not _WUE_BROWSER:
        plt.show()
    if _WUE_BROWSER:
        return locals().copy()

if not _WUE_BROWSER:
    h_slider   = FloatSlider(value=25.0, min=1.0,  max=200.0, step=1.0,  description="h [W/m²K]")
    k_slider   = FloatSlider(value=200.0, min=5.0, max=400.0, step=5.0,  description="k [W/mK]")
    L_slider   = FloatSlider(value=50.0, min=10.0, max=200.0, step=5.0,  description="L [mm]")
    w_slider   = FloatSlider(value=20.0, min=5.0,  max=80.0,  step=1.0,  description="w [mm]")
    t_slider   = FloatSlider(value=2.0,  min=0.5,  max=10.0,  step=0.5,  description="thickness [mm]")
    Tb_slider  = FloatSlider(value=80.0, min=30.0, max=200.0, step=1.0,  description="T_b [°C]")
    Ti_slider  = FloatSlider(value=20.0, min=0.0,  max=60.0,  step=1.0,  description="T_inf [°C]")

    formula = HTML(
        "<div style='padding-left:12px; font-size:14px; line-height:1.3;'>"
        "<b>Fin equation (uniform):</b> d²θ/dx² − m²θ = 0<br>"
        "<b>m = √(hP / kA<sub>c</sub>)</b>, &nbsp; θ = T − T∞<br>"
        "<b>Q̇ = −kA<sub>c</sub>(dT/dx)|<sub>x=0</sub></b>, &nbsp; "
        "ε<sub>f</sub> = Q̇<sub>fin</sub> / (hA<sub>c</sub>θ<sub>b</sub>)"
        "</div>"
    )

    ui = VBox([
        HBox([h_slider, formula]),
        HBox([k_slider]),
        HBox([L_slider, w_slider, t_slider]),
        HBox([Tb_slider, Ti_slider]),
    ])

    out = interactive_output(
        fin_demo,
        {
            "h": h_slider, "k": k_slider,
            "L_mm": L_slider, "w_mm": w_slider, "t_mm": t_slider,
            "Tb": Tb_slider, "Tinf": Ti_slider
        }
    )

    display(ui, out)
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

_SLIDERS = {'h': {'value': 25.0, 'min': 1.0, 'max': 200.0, 'step': 1.0, 'description': 'h [W/m²K]', 'line': 138}, 'k': {'value': 200.0, 'min': 5.0, 'max': 400.0, 'step': 5.0, 'description': 'k [W/mK]', 'line': 139}, 'L_mm': {'value': 50.0, 'min': 10.0, 'max': 200.0, 'step': 5.0, 'description': 'L [mm]', 'line': 140}, 'w_mm': {'value': 20.0, 'min': 5.0, 'max': 80.0, 'step': 1.0, 'description': 'w [mm]', 'line': 141}, 't_mm': {'value': 2.0, 'min': 0.5, 'max': 10.0, 'step': 0.5, 'description': 'thickness [mm]', 'line': 142}, 'Tb': {'value': 80.0, 'min': 30.0, 'max': 200.0, 'step': 1.0, 'description': 'T_b [°C]', 'line': 143}, 'Tinf': {'value': 20.0, 'min': 0.0, 'max': 60.0, 'step': 1.0, 'description': 'T_inf [°C]', 'line': 144}}

def browser_run(parameters, progress=None):
    p = _parameters(parameters)
    if progress: progress("Python berechnet …")
    plt.close("all")
    values = fin_demo(**p)
    units = {"m":"1/m","Ac":"m²","P":"m","q_fin":"W","q_tip":"W","q_no_fin":"W","T_tip":"°C","effectiveness":""}
    result = {"parameters":p,"geometry":"Fin","caption":values["fig"].axes[0].get_title(),
              "plot_data_url":_image(values["fig"]), "additional_plots":[],
              "metrics":[[key,key,float(values[key]),unit] for key,unit in units.items()],
              "profile":{"x":values["x"].tolist(),"T":values["T"].tolist()}, "direction":""}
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
