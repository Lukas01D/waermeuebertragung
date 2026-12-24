# Lernzentrum, Thema 7: rechnet wie „Cross-flow (Effectiveness–NTU method).txt“, angepasst.
_MODELL = "eps_ntu"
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


CP_H, CP_C, NSEG = 2131.0, 4178.0, 200


def _gleich(L, Di, U, mc, Tc_in, mh, Th_in):
    dA = _math.pi * Di * L / NSEG
    Tc, Th = np.zeros(NSEG + 1), np.zeros(NSEG + 1)
    Tc[0], Th[0] = Tc_in, Th_in
    for i in range(NSEG):
        dQ = U * dA * (Th[i] - Tc[i])
        Tc[i+1] = Tc[i] + dQ/(mc*CP_C)
        Th[i+1] = Th[i] - dQ/(mh*CP_H)
    return np.linspace(0, L, NSEG + 1), Th, Tc


def _gegen(L, Di, U, mc, Tc_in, mh, Th_in):
    """Korrigierte Fassung von „Counter-flow“ und integrate_counter."""
    dA = _math.pi * Di * L / NSEG
    Cc, Ch = mc * CP_C, mh * CP_H
    dT = (1 + U * dA * (1/Ch - 1/Cc)) ** np.arange(NSEG + 1)
    dT *= (Th_in - Tc_in) / (1 + U * dA / Ch * dT[:-1].sum())
    Tc = Tc_in + np.concatenate(([0], np.cumsum(U * dA * dT[:-1] / Cc)))
    return np.linspace(0, L, NSEG + 1), Tc + dT, Tc


def _verlauf(titel, x, Th, Tc):
    figure, axis = _bild(titel, "Ort x in m", "Temperatur in °C", (0, x[-1], 0, _stufe(max(Th) * 1.05, [60, 80, 100, 120, 140, 170])))
    axis.plot(x, Th, color=ROT, lw=3, label="Öl (heiß)")
    axis.plot(x, Tc, color=BLAU, lw=3, label="Wasser (kalt)")
    _legende(axis, loc="upper right", ncol=2)
    return figure


_STROEME = {"Th": {"min": 40.0, "max": 160.0, "step": 1.0, "value": 95.0}, "Tc": {"min": 0.0, "max": 80.0, "step": 1.0, "value": 20.0},
            "mh": {"min": 0.01, "max": 0.30, "step": 0.01, "value": 0.06}, "mc": {"min": 0.01, "max": 0.30, "step": 0.01, "value": 0.10}}


_ROHR = {"L": {"min": 0.5, "max": 3.0, "step": 0.1, "value": 1.2}, "Di_mm": {"min": 10.0, "max": 50.0, "step": 1.0, "value": 20.0}, "U": {"min": 50.0, "max": 1500.0, "step": 10.0, "value": 350.0}}


_SLIDERS = {"art": {"min": 1, "max": 3, "step": 1, "value": 1}, **_ROHR, **_STROEME}


def rechne(p):
    """Rechnet wie „Cross-flow (Effectiveness–NTU method)“, angepasst."""
    if p["Th"] <= p["Tc"]: raise ValueError("Das Öl muss wärmer eintreten als das Wasser.")
    art, L, Di, U = int(p["art"]), p["L"], p["Di_mm"] / 1000, p["U"]
    Ch, Cc = p["mh"] * CP_H, p["mc"] * CP_C
    Cmin, c = min(Ch, Cc), min(Ch, Cc) / max(Ch, Cc)
    N = U * _math.pi * Di * L / Cmin
    if art == 1: eps = (1 - np.exp(-N * (1 + c))) / (1 + c)
    elif art == 2: eps = N / (1 + N) if abs(c - 1) < 1e-12 else (1 - np.exp(-N * (1 - c))) / (1 - c * np.exp(-N * (1 - c)))
    else: eps = 1 - np.exp((N**0.22 / c) * (np.exp(-c * N**0.78) - 1))
    Q = eps * Cmin * (p["Th"] - p["Tc"])
    Tha, Tca = p["Th"] - Q / Ch, p["Tc"] + Q / Cc
    werte = [["Q_hx", Q, "W"], ["eps_hx", eps, ""], ["NTU", N, ""], ["C_stern", c, ""], ["T_oel_aus", Tha, "°C"], ["T_wasser_aus", Tca, "°C"]]
    if art < 3:
        x, Th, Tc = (_gleich if art == 1 else _gegen)(L, Di, U, p["mc"], p["Tc"], p["mh"], p["Th"])
        return _verlauf("Gleichstrom: Temperatur entlang des Rohrs" if art == 1 else "Gegenstrom: Temperatur entlang des Rohrs", x, Th, Tc), werte
    figure, axis = _bild("Kreuzstrom: nur Eintritt und Austritt", "", "Temperatur in °C", (-.4, 1.4, 0, _stufe(p["Th"] * 1.05, [60, 80, 100, 120, 140, 170])))
    axis.plot([0, 1], [p["Th"], Tha], "o:", color=ROT, lw=1.5, ms=9, label="Öl (heiß)")
    axis.plot([0, 1], [p["Tc"], Tca], "o:", color=BLAU, lw=1.5, ms=9, label="Wasser (kalt)")
    axis.set_xticks([0, 1]); axis.set_xticklabels(["Eintritt", "Austritt"])
    _legende(axis, loc="upper right", ncol=2)
    return figure, werte


def browser_run(parameters, progress=None):
    p = _parameters(parameters)
    if progress: progress("Python berechnet …")
    plt.close("all")
    figure, metrics = rechne(p)
    result = {"parameters": p, "geometry": _MODELL, "caption": figure.axes[0].get_title(), "plot_data_url": _image(figure), "additional_plots": [],
              "metrics": [[key, key, _runden(float(value)), unit] for key, value, unit in metrics if _math.isfinite(value)], "direction": ""}
    plt.close("all")
    return _json.dumps(result, ensure_ascii=False, allow_nan=False)
