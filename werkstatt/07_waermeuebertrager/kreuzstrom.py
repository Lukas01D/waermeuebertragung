# Lernzentrum, Thema 7: rechnet wie „Cross-flow (Correction factor method).txt“, angepasst.
_MODELL = "kreuzstrom"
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


_STROEME = {"Th": {"min": 40.0, "max": 160.0, "step": 1.0, "value": 95.0}, "Tc": {"min": 0.0, "max": 80.0, "step": 1.0, "value": 20.0},
            "mh": {"min": 0.01, "max": 0.30, "step": 0.01, "value": 0.06}, "mc": {"min": 0.01, "max": 0.30, "step": 0.01, "value": 0.10}}


_SLIDERS = {"UA": {"min": 50.0, "max": 1500.0, "step": 10.0, "value": 350.0}, **_STROEME, "Th": {"min": 81.0, "max": 160.0, "step": 1.0, "value": 95.0}}


def _P_phi(N, R):
    P = (1 - np.exp(-R * (1 - np.exp(-N)))) / R
    with np.errstate(all="ignore"):
        gegen = np.where(np.abs(R - 1) < 1e-9, P / (1 - P), np.log((1 - P) / (1 - P * R)) / (R - 1 + (abs(R - 1) < 1e-9)))
    return P, gegen / N


def rechne(p):
    """Rechnet wie „Cross-flow (Correction factor method)“, angepasst: Öl vermischt, Wasser unvermischt (Vorlesung 06, Folie 33)."""
    Ch, Cc = p["mh"] * 2131.0, p["mc"] * 4178.0
    R = Cc / Ch
    P, phi = (float(v) for v in _P_phi(np.float64(p["UA"] / Cc), R))
    Q = P * Cc * (p["Th"] - p["Tc"])
    figure, axis = _bild("Korrekturfaktor im Kreuzstrom", "P (Erwärmung des Wassers, bezogen auf den größten Temperaturunterschied)", "Korrekturfaktor φ", (0, 1, 0, 1.05))
    N = np.geomspace(1e-3, 60, 600)
    for r in (.2, .6, 1.0, 2.0, 4.0):
        a, b = _P_phi(N, r); ok = np.isfinite(b)
        axis.plot(a[ok], b[ok], color=GRAU, lw=1, alpha=.7)
        j = int(np.argmin(np.abs(np.where(ok, b, 9) - .55)))
        axis.text(a[j] + .008, .55, f"{r:g}".replace(".", ","), fontsize=8, color=GRAU)
    a, b = _P_phi(N, R); ok = np.isfinite(b)
    axis.plot(a[ok], b[ok], color=BLAU, lw=2.5, label="deine Einstellung")
    if _math.isfinite(phi): axis.plot([P], [phi], "o", color="black", ms=8, label="Betriebspunkt", zorder=5)
    axis.text(.015, .06, "Zahlen an den Kurven: R", transform=axis.transAxes, ha="left", fontsize=8, color=GRAU)
    _legende(axis, loc="upper right", ncol=2)
    dT1, dT2 = p["Th"] - p["Tc"] - Q / Cc, p["Th"] - p["Tc"] - Q / Ch
    lm = dT1 if abs(dT1 - dT2) < 1e-12 else (dT1 - dT2) / _math.log(dT1 / dT2) if dT1 > 0 and dT2 > 0 else float("nan")
    return figure, [["Q_hx", Q, "W"], ["phi_hx", phi, ""], ["P_hx", P, ""], ["R_hx", R, ""], ["dT_ln", lm, "K"], ["T_oel_aus", p["Th"] - Q / Ch, "°C"], ["T_wasser_aus", p["Tc"] + Q / Cc, "°C"]]


def browser_run(parameters, progress=None):
    p = _parameters(parameters)
    if progress: progress("Python berechnet …")
    plt.close("all")
    figure, metrics = rechne(p)
    result = {"parameters": p, "geometry": _MODELL, "caption": figure.axes[0].get_title(), "plot_data_url": _image(figure), "additional_plots": [],
              "metrics": [[key, key, _runden(float(value)), unit] for key, value, unit in metrics if _math.isfinite(value)], "direction": ""}
    plt.close("all")
    return _json.dumps(result, ensure_ascii=False, allow_nan=False)
