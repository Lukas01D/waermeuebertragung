# Lernzentrum, Thema 8: rechnet wie „Boiling curve.txt“, Anzeige angepasst.
_MODELL = "siedekurve"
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


_SLIDERS = {"dT": {"min": 0.0, "max": 220.0, "step": 1.0, "value": 50.0}}


def _siede(d, chf=70.0, leiden=140.0, a=0.08, b=1.4, c=0.35):
    q_chf = 24 + a * (chf - 30)**2
    q_l = q_chf - b * (leiden - chf)
    return 0.8 * d if d < 30 else 24 + a * (d - 30)**2 if d < chf else q_chf - b * (d - chf) if d < leiden else q_l + c * (d - leiden)


def rechne(p):
    """Rechnet wie „Boiling curve“ mit den wirksamen Startwerten; nur die Überhitzung ist ein Regler."""
    d = np.linspace(0, 220, 661)
    figure, axis = _bild("Siedekurve, Schema ohne Zahlenwerte für einen Stoff", "Überhitzung der Wand ΔT in K", "Wärmestromdichte, Schema", (0, 220, 0, 185))
    for (u, o, f, text) in ((0, 30, "#bcd9ee", "Konvektion"), (30, 70, "#c4e5cf", "Blasensieden"), (70, 140, "#f3c9bd", "Übergang"), (140, 220, "#f4e3b0", "Filmsieden")):
        axis.axvspan(u, o, color=f, alpha=.55, lw=0); axis.text((u + o) / 2, 176, text, ha="center", va="top", fontsize=8)
    axis.plot(d, [_siede(v) for v in d], color="#173d5e", lw=3)
    axis.plot([p["dT"]], [_siede(p["dT"])], "o", color=ROT, ms=10, zorder=5, clip_on=False, label="dein Punkt")
    axis.set_yticklabels([]); axis.grid(axis="x", visible=False)
    _legende(axis, loc="center right")
    return figure, [["q_schema", _siede(p["dT"]), ""], ["q_schema_max", _siede(70.0), ""]]


def browser_run(parameters, progress=None):
    p = _parameters(parameters)
    if progress: progress("Python berechnet …")
    plt.close("all")
    figure, metrics = rechne(p)
    result = {"parameters": p, "geometry": _MODELL, "caption": figure.axes[0].get_title(), "plot_data_url": _image(figure), "additional_plots": [],
              "metrics": [[key, key, _runden(float(value)), unit] for key, value, unit in metrics if _math.isfinite(value)], "direction": ""}
    plt.close("all")
    return _json.dumps(result, ensure_ascii=False, allow_nan=False)
