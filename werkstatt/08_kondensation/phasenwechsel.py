# Lernzentrum, Thema 8: rechnet wie „Phase change and latent heat.txt“, Anzeige angepasst.
_MODELL = "phasenwechsel"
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


_SLIDERS = {"m": {"min": 0.5, "max": 5.0, "step": 0.5, "value": 1.0}, "cpl": {"min": 2.0, "max": 6.0, "step": 0.1, "value": 4.2}, "cpv": {"min": 1.0, "max": 3.5, "step": 0.1, "value": 2.0},
            "dHv": {"min": 1000.0, "max": 3000.0, "step": 50.0, "value": 2257.0}, "T0": {"min": 0.0, "max": 95.0, "step": 5.0, "value": 20.0}, "Ts": {"min": 60.0, "max": 120.0, "step": 5.0, "value": 100.0}}


def rechne(p):
    """Rechnet wie „Phase change and latent heat“, der Dampf wird um feste 40 K überhitzt."""
    if p["T0"] >= p["Ts"]: raise ValueError("Die Starttemperatur muss unter der Siedetemperatur liegen.")
    Q1, Q2, Q3 = p["m"] * p["cpl"] * (p["Ts"] - p["T0"]), p["m"] * p["dHv"], p["m"] * p["cpv"] * 40
    ges = Q1 + Q2 + Q3
    figure, axis = _bild("Temperatur beim Erwärmen und Verdampfen", "zugeführte Wärme in kJ", "Temperatur in °C", (0, _stufe(ges * 1.03, [2000, 3000, 4000, 6000, 8000, 12000, 16000, 20000]), 0, 180))
    axis.plot([0, Q1], [p["T0"], p["Ts"]], color=BLAU, lw=3, label="Flüssigkeit")
    axis.plot([Q1, Q1 + Q2], [p["Ts"]] * 2, color=ORANGE, lw=3, label="Verdampfen")
    axis.plot([Q1 + Q2, ges], [p["Ts"], p["Ts"] + 40], color=ROT, lw=3, label="Dampf")
    axis.axvspan(Q1, Q1 + Q2, color=ORANGE, alpha=.12, lw=0)
    _legende(axis, loc="lower center", ncol=3)
    return figure, [["Q1_ph", Q1, "kJ"], ["Q2_ph", Q2, "kJ"], ["Q3_ph", Q3, "kJ"], ["Qges_ph", ges, "kJ"], ["anteil_ph", 100 * Q2 / ges, "%"]]


def browser_run(parameters, progress=None):
    p = _parameters(parameters)
    if progress: progress("Python berechnet …")
    plt.close("all")
    figure, metrics = rechne(p)
    result = {"parameters": p, "geometry": _MODELL, "caption": figure.axes[0].get_title(), "plot_data_url": _image(figure), "additional_plots": [],
              "metrics": [[key, key, _runden(float(value)), unit] for key, value, unit in metrics if _math.isfinite(value)], "direction": ""}
    plt.close("all")
    return _json.dumps(result, ensure_ascii=False, allow_nan=False)
