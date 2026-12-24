# Lernzentrum, Thema 6: rechnet wie „Example.txt“, Anzeige angepasst.
_MODELL = "hauswand"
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


_SLIDERS = {"G": {"min": 0.0, "max": 1000.0, "step": 50.0, "value": 400.0}, "d_mm": {"min": 10.0, "max": 200.0, "step": 10.0, "value": 50.0}, "Ta": {"min": -20.0, "max": 30.0, "step": 1.0, "value": 5.0}}


def rechne(p):
    """Rechnet wie „Example“; Sonne, Dämmdicke und Außentemperatur sind hier Regler statt fester Zahlen."""
    T_in_C, T_out_C, T_sky_C, G, alpha, h_in, h_out, epsilon, sigma = 25.0, p["Ta"], 0.0, p["G"], 0.7, 8.0, 25.0, 0.9, 5.670374419e-8
    schichten = [(0.001, 0.2, "#fdfdff"), (0.02, 0.8, "#e0e0e0"), (0.15, 1.4, "#a8a8a8"), (0.13, 0.6, "#d2691e"), (p["d_mm"] / 1000, 0.04, "#fff176"), (0.02, 0.9, "#d5d5d5"), (0.001, 0.3, "#eeeeee")]
    R_list = [1.0/h_in] + [w/k for w, k, _ in schichten]
    R_ges = sum(R_list)
    T_in_K, T_out_K, T_sky_K = T_in_C + 273.15, T_out_C + 273.15, T_sky_C + 273.15
    f = lambda Ts: (T_in_K - Ts) / R_ges - (h_out*(Ts - T_out_K) + epsilon*sigma*(Ts**4 - T_sky_K**4) - alpha*G)
    lo, hi = min(T_out_K, T_sky_K) - 50, max(T_in_K, T_out_K) + 100
    for _ in range(80):
        mid = 0.5*(lo+hi)
        if f(mid) > 0: lo = mid
        else: hi = mid
    Ts = 0.5*(lo+hi)
    q = (T_in_K - Ts) / R_ges
    T = [T_in_C]
    for R in R_list: T.append(T[-1] - q * R)
    x = np.concatenate(([0], np.cumsum([w for w, _, _ in schichten]))) * 1000
    unten, oben = min(T + [T_out_C]), max(T + [T_out_C])
    figure, axis = _bild("Temperatur in der Hauswand", "Ort in mm, von innen nach außen", "Temperatur in °C", (-60, x[-1] + 60, 5 * _math.floor((unten - 1) / 5), 5 * _math.ceil((oben + 3) / 5)))
    for a, b, s in zip(x[:-1], x[1:], schichten): axis.axvspan(a, b, color=s[2], alpha=.55, lw=0)
    for i, name in ((2, "Beton"), (3, "Ziegel"), (4, "Dämmung")):
        if x[i+1] - x[i] >= 40: axis.text((x[i] + x[i+1]) / 2, axis.get_ylim()[1] - .04 * (axis.get_ylim()[1] - axis.get_ylim()[0]), name, ha="center", va="top", fontsize=8.5, color="#3a4650")
    axis.plot(x, T[1:], color=ROT, lw=3, label="Wand")
    axis.plot([-60, -12, 0], [T_in_C, T_in_C, T[1]], color=ORANGE, lw=2, label="Raumluft")
    axis.plot([x[-1], x[-1] + 12, x[-1] + 60], [T[-1], T_out_C, T_out_C], color=BLAU, lw=2, label="Außenluft")
    axis.grid(axis="x", visible=False)
    _legende(axis, loc="lower left", ncol=1)
    return figure, [["q_wand", q, "W/m²"], ["T_innen", T[1], "°C"], ["T_aussen", Ts - 273.15, "°C"], ["q_konv_aus", h_out*(Ts - T_out_K), "W/m²"], ["q_str_aus", epsilon*sigma*(Ts**4 - T_sky_K**4), "W/m²"], ["q_sonne", alpha*G, "W/m²"]]


def browser_run(parameters, progress=None):
    p = _parameters(parameters)
    if progress: progress("Python berechnet …")
    plt.close("all")
    figure, metrics = rechne(p)
    result = {"parameters": p, "geometry": _MODELL, "caption": figure.axes[0].get_title(), "plot_data_url": _image(figure), "additional_plots": [],
              "metrics": [[key, key, _runden(float(value)), unit] for key, value, unit in metrics if _math.isfinite(value)], "direction": ""}
    plt.close("all")
    return _json.dumps(result, ensure_ascii=False, allow_nan=False)
