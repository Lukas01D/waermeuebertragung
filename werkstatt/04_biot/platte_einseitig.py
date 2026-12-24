# Lernzentrum, Thema 4: rechnet wie „Flat plane, left side constant T.txt“, angepasst.
_MODELL = "platte_einseitig"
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


def _platte(h, k, t_max, links_fest):
    """Rechnet wie „Flat Plane“ und „Flat plane, left side constant T“, angepasst, nur zeilenweise statt Knoten für Knoten."""
    L, rho, cp, nodes_x = 0.03, 7850.0, 460.0, 200
    alpha = k / (rho * cp)
    dx = L / (nodes_x - 1)
    dt = 0.9 * dx**2 / (2 * alpha)
    T_air, T_w = 20.0 + 273.15, 60.0 + 273.15
    conv_term = 2 * h / (rho * dx * cp)
    T = np.ones(nodes_x) * 333.15
    for n in range(int(t_max) - 1):
        N = np.empty(nodes_x)
        N[0] = T_w if links_fest else (2 * alpha / dx**2 * (T[1] - T[0]) + conv_term * (T_air - T[0])) * dt + T[0]
        N[1:-1] = (alpha / dx**2 * (T[:-2] - 2*T[1:-1] + T[2:])) * dt + T[1:-1]
        N[-1] = (2 * alpha / dx**2 * (T[-2] - T[-1]) + conv_term * (T_air - T[-1])) * dt + T[-1]
        T = N
    return np.linspace(-L/2, L/2, nodes_x), T - 273.15, int(t_max) * dt


def _platte_bild(x, T, links_fest):
    figure, axis = _bild("Temperatur in der Platte", "Ort x in mm", "Temperatur in °C", (-15, 15, 15, 65))
    axis.axhline(60, color=GRAU, ls="--", lw=1.2, label="Beginn")
    axis.axhline(20, color=BLAU, ls=":", lw=1.5, label="Luft")
    axis.plot(x * 1000, T, color=ROT, lw=3, label="Platte jetzt")
    axis.set_xticks([-15, -10, -5, 0, 5, 10, 15]); axis.set_yticks([20, 30, 40, 50, 60])
    _legende(axis, loc="lower center", ncol=3, bbox_to_anchor=(.5, .1))
    return figure


_SLIDERS = {"h": {"min": 0.5, "max": 50.0, "step": 0.5, "value": 10.0}, "k": {"min": 0.02, "max": 0.5, "step": 0.01, "value": 0.5},
            "t_max": {"min": 200, "max": 8000, "step": 200, "value": 2000}}


def rechne(p):
    x, T, t = _platte(p["h"], p["k"], p["t_max"], True)
    return _platte_bild(x, T, True), [["zeit", t, "s"], ["T_rechts", T[-1], "°C"], ["T_mitte", (T[99] + T[100]) / 2, "°C"], ["Bi", p["h"] * 0.03 / p["k"], ""]]


def browser_run(parameters, progress=None):
    p = _parameters(parameters)
    if progress: progress("Python berechnet …")
    plt.close("all")
    figure, metrics = rechne(p)
    result = {"parameters": p, "geometry": _MODELL, "caption": figure.axes[0].get_title(), "plot_data_url": _image(figure), "additional_plots": [],
              "metrics": [[key, key, _runden(float(value)), unit] for key, value, unit in metrics if _math.isfinite(value)], "direction": ""}
    plt.close("all")
    return _json.dumps(result, ensure_ascii=False, allow_nan=False)
