# Lernzentrum, Thema 8: rechnet wie „Laminar film condensation.txt“, Anzeige angepasst.
_MODELL = "film"
_WUE_BROWSER = globals().get("_WUE_BROWSER", False)
import base64 as _base64
import io as _io
import json as _json
import math as _math
import matplotlib
if _WUE_BROWSER:
    matplotlib.use("Agg")
import numpy as np
import matplotlib.pyplot as plt

BLAU, ORANGE, GRUEN, ROT, GRAU = "#1f6fb2", "#d9661f", "#2b8a5a", "#b3261e", "#6b7780"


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
        if not _math.isfinite(value) or not bounds["min"] - 1e-12 <= value <= bounds["max"] + 1e-12:
            raise ValueError(f"{name}: zulässig sind {bounds['min']} bis {bounds['max']}.")
        result[name] = value
    return result


def _zahlen(axis):
    """Achsenzahlen mit Komma im Deutschen, mit Punkt im Englischen."""
    def text(wert, _):
        s = f"{wert:.6g}".replace("-", "−")
        return s if getattr(axis.figure, "_wue_language", "de") == "en" else s.replace(".", ",")
    for a in (axis.xaxis, axis.yaxis):
        a.set_major_formatter(plt.FuncFormatter(text))


def _runden(v):
    return round(v, 0 if abs(v) >= 1000 else 1 if abs(v) >= 10 else 2 if abs(v) >= 1 else 3)


def _bild(titel, x, y, grenzen):
    figure, axis = plt.subplots(figsize=(7.8, 3.6))
    axis.set_position([.11, .17, .86, .70])
    axis.set(title=titel, xlabel=x, ylabel=y, xlim=grenzen[:2], ylim=grenzen[2:])
    axis.title.set_fontsize(11)
    axis.grid(True, alpha=.3)
    _zahlen(axis)
    return figure, axis


def _stufe(wert, stufen):
    return next((s for s in stufen if wert <= s), stufen[-1])


def _legende(axis, **k):
    axis.legend(fontsize=8.5, frameon=False, **k)


_SLIDERS = {"A": {"min": 0.05, "max": 0.30, "step": 0.01, "value": 0.20}, "n": {"min": 0.10, "max": 0.50, "step": 0.01, "value": 0.25}, "lam": {"min": 0.20, "max": 1.00, "step": 0.05, "value": 0.60}}


def rechne(p):
    """Rechnet wie „Laminar film condensation“; mit δ in mm und λ in W/(m·K) steht α in kW/(m²·K)."""
    x = np.linspace(0.05, 1.0, 300)
    delta = p["A"] * x**p["n"]
    alpha = p["lam"] / delta
    figure, (a, b) = plt.subplots(1, 2, figsize=(7.8, 3.6))
    figure._wue_keep_axes = True
    a.set_position([.09, .17, .38, .68]); b.set_position([.59, .17, .38, .68])
    a.plot(x, delta, color=BLAU, lw=3); a.fill_between(x, 0, delta, color=BLAU, alpha=.18)
    a.set(title="Dicke des Films", xlabel="Weg x nach unten in m", ylabel="δ in mm", xlim=(0, 1), ylim=(0, .35))
    b.plot(x, alpha, color=ROT, lw=3)
    b.set(title="Wärmeübergangskoeffizient", xlabel="Weg x nach unten in m", ylabel="α in kW/(m²·K)", xlim=(0, 1), ylim=(0, _stufe(alpha.max() * 1.05, [5, 10, 20, 50, 100])))
    for axis in (a, b): axis.title.set_fontsize(11); axis.grid(True, alpha=.3); _zahlen(axis)
    s = lambda X: p["A"] * X**p["n"]
    return figure, [["delta_oben", s(.05), "mm"], ["delta_unten", s(1.0), "mm"], ["alpha_oben", p["lam"] / s(.05), "kW/(m²·K)"], ["alpha_unten", p["lam"] / s(1.0), "kW/(m²·K)"]]


def browser_run(parameters, progress=None):
    p = _parameters(parameters)
    if progress: progress("Python berechnet …")
    plt.close("all")
    figure, metrics = rechne(p)
    result = {"parameters": p, "geometry": _MODELL, "caption": figure.axes[0].get_title(), "plot_data_url": _image(figure), "additional_plots": [],
              "metrics": [[key, key, _runden(float(value)), unit] for key, value, unit in metrics if _math.isfinite(value)], "direction": ""}
    plt.close("all")
    return _json.dumps(result, ensure_ascii=False, allow_nan=False)
