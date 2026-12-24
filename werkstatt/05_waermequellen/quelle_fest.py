# Lernzentrum, Thema 5: rechnet wie „Only Conduction.txt“, Anzeige angepasst.
_MODELL = "quelle_fest"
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


_SLIDERS = {"qv": {"min": 0.0, "max": 200000.0, "step": 25000.0, "value": 200000.0}, "k": {"min": 2.0, "max": 20.0, "step": 0.2, "value": 15.0},
            "T1": {"min": 0.0, "max": 120.0, "step": 1.0, "value": 20.0}, "T2": {"min": 0.0, "max": 120.0, "step": 1.0, "value": 20.0}}


def rechne(p):
    """Rechnet wie „Only Conduction“; die Quelle steht hier in W/m³ statt als q'' durch 0,002 m."""
    L, k, qdot, Ts1, Ts2 = 0.05, p["k"], p["qv"], p["T1"], p["T2"]
    x = np.linspace(-L, L, 501)
    C1 = (Ts2 - Ts1) / (2 * L)
    C2 = (Ts1 + Ts2) / 2 + (qdot / (2 * k)) * (L ** 2)
    T = -(qdot / (2 * k)) * x**2 + C1 * x + C2
    i = int(np.argmax(T))
    figure, axis = _bild("Temperatur in der Wand mit Quelle", "Ort x in mm", "Temperatur in °C", (-50, 50, 0, _stufe(T[i] * 1.12, [50, 100, 150, 200, 250, 300])))
    axis.plot(x * 1000, T, color=ROT, lw=3, label="Temperatur")
    axis.plot([x[i] * 1000], [T[i]], "o", color="black", ms=7, label="höchste Temperatur", clip_on=False, zorder=5)
    _legende(axis, loc="upper right", ncol=2)
    return figure, [["T_max", T[i], "°C"], ["x_max", x[i] * 1000, "mm"], ["q_links", qdot * L + k * C1, "W/m²"], ["q_rechts", qdot * L - k * C1, "W/m²"]]


def browser_run(parameters, progress=None):
    p = _parameters(parameters)
    if progress: progress("Python berechnet …")
    plt.close("all")
    figure, metrics = rechne(p)
    result = {"parameters": p, "geometry": _MODELL, "caption": figure.axes[0].get_title(), "plot_data_url": _image(figure), "additional_plots": [],
              "metrics": [[key, key, _runden(float(value)), unit] for key, value, unit in metrics if _math.isfinite(value)], "direction": ""}
    plt.close("all")
    return _json.dumps(result, ensure_ascii=False, allow_nan=False)
