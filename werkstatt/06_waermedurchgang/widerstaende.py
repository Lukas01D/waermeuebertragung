# Lernzentrum, Thema 6: rechnet wie „Resistance.txt“, Anzeige angepasst.
_MODELL = "widerstaende"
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


_SLIDERS = {"modus": {"min": 1, "max": 5, "step": 1, "value": 1},
            "R1": {"min": 0.01, "max": 2.0, "step": 0.01, "value": 0.10}, "R2": {"min": 0.01, "max": 2.0, "step": 0.01, "value": 0.20}, "R3": {"min": 0.01, "max": 2.0, "step": 0.01, "value": 0.30},
            "A": {"min": 0.01, "max": 10.0, "step": 0.01, "value": 1.0}, "L": {"min": 0.001, "max": 0.3, "step": 0.001, "value": 0.05}, "k": {"min": 0.05, "max": 200.0, "step": 0.05, "value": 1.0},
            "h1": {"min": 1.0, "max": 500.0, "step": 1.0, "value": 50.0}, "h2": {"min": 1.0, "max": 500.0, "step": 1.0, "value": 10.0}}


def rechne(p):
    """Rechnet wie „Resistance“; Reihe oder Parallel gehört hier fest zum gewählten Fall."""
    modus, A, L, k, h1, h2 = int(p["modus"]), p["A"], p["L"], p["k"], p["h1"], p["h2"]
    if modus in (1, 2):
        R = [p["R1"], p["R2"], p["R3"]]
    elif modus == 3:
        R = [1.0/(h1*A), L/(k*A), 1.0/(h2*A)]
    elif modus == 4:
        R = [(L/3)/(k*A)] * 3
    else:
        R = [1.0/(h1*A), 1.0/(h1*0.6*A), 1.0/(h1*0.3*A)]
    parallel = modus in (2, 5)
    Req = float(1.0 / np.sum(1.0 / np.array(R))) if parallel else float(np.sum(R))
    oben = max(R + [Req]) * 1.18
    figure, axis = _bild("Drei Widerstände parallel" if parallel else "Drei Widerstände in Reihe", "", "Thermischer Widerstand in K/W", (-.6, 3.6, 0, oben))
    namen = {3: ["Übergang 1", "Wand", "Übergang 2"], 4: ["Schicht 1", "Schicht 2", "Schicht 3"], 5: ["Weg 1", "Weg 2", "Weg 3"]}.get(modus, ["$R_1$", "$R_2$", "$R_3$"])
    axis.bar(range(4), R + [Req], color=[BLAU] * 3 + [ORANGE], width=.6)
    axis.set_xticks(range(4)); axis.set_xticklabels(namen + ["gesamt"]); axis.grid(axis="x", visible=False)
    return figure, [["R_ges", Req, "K/W"], ["R_1", R[0], "K/W"], ["R_2", R[1], "K/W"], ["R_3", R[2], "K/W"], ["Q_20K", 20.0 / Req, "W"]]


def browser_run(parameters, progress=None):
    p = _parameters(parameters)
    if progress: progress("Python berechnet …")
    plt.close("all")
    figure, metrics = rechne(p)
    result = {"parameters": p, "geometry": _MODELL, "caption": figure.axes[0].get_title(), "plot_data_url": _image(figure), "additional_plots": [],
              "metrics": [[key, key, _runden(float(value)), unit] for key, value, unit in metrics if _math.isfinite(value)], "direction": ""}
    plt.close("all")
    return _json.dumps(result, ensure_ascii=False, allow_nan=False)
