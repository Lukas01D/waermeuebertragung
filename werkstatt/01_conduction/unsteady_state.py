"""Arbeitsfassung aus Unsteady-State.txt; FTCS-Schleife und Randbedingungen unverändert.
Parameter validiert; Zeitschritt automatisch gemäß Original-Fourierzahl.
Originale Endzeit-Rundung ceil(t_end/dt) beibehalten und ausdrücklich ausgegeben.
Browserbilder und Notebook-Animation verwenden dieselbe Matplotlib-Aktualisierung.
"""
import base64
import io
import json
import math
import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.animation import FuncAnimation

DEFAULTS = {'t_end': 50.0, 'Nx': 51, 'L': 0.05, 'A': 1.0, 'rho': 7800.0, 'T1': 100.0, 'T2': 20.0, 'Ti': 20.0, 'k': 15.0, 'cp': 500.0}
BOUNDS = {'t_end': (0.01, 3600), 'Nx': (3, 201), 'L': (0.001, 1), 'A': (0.1, 10), 'rho': (1, 20000), 'T1': (0, 120), 'T2': (0, 120), 'Ti': (0, 120), 'k': (0.1, 400), 'cp': (1, 5000)}

def validate(parameters):
    p = {}
    for key, (lo, hi) in BOUNDS.items():
        value = float(parameters.get(key, DEFAULTS[key]))
        if not math.isfinite(value) or not lo <= value <= hi:
            raise ValueError(f"{key}: zulässig sind {lo} bis {hi}.")
        if key in ("Nx", "Ny"):
            if not value.is_integer(): raise ValueError(f"{key} muss ganzzahlig sein.")
            value = int(value)
        p[key] = value
    return p

def simulate(parameters, progress=None):
    p = validate(parameters)
    t_end = p["t_end"]
    Nx = p["Nx"]
    max_frames = 200
    interval_ms = 60

    L = p["L"]
    A = p["A"]
    rho = p["rho"]

    T1 = p["T1"]
    T2 = p["T2"]
    Ti = p["Ti"]
    k = p["k"]
    cp = p["cp"]

    Fo_target = 0.49
    alpha = k / (rho * cp)
    x = np.linspace(0, L, Nx)
    dx = x[1] - x[0]

    dt = Fo_target * dx**2 / alpha
    Nt = int(np.ceil(t_end / dt)) + 1
    if Nt > 250000 or (Nt-1)*Nx > 150000000:
        raise ValueError("Rechnung zu groß (max. 250000 Zeitschritte / 150 Mio. Gitterpunkte-Schritte). Simulationsdauer oder Gitterauflösung reduzieren; es wird nichts automatisch vergröbert.")
    Fo = alpha * dt / dx**2

    frame_idx = np.linspace(0, Nt - 1, min(max_frames, Nt)).astype(int)
    frame_idx = np.unique(frame_idx)
    nframes = len(frame_idx)
    times = frame_idx * dt

    profiles = np.empty((nframes, Nx), dtype=np.float64)

    T = np.full(Nx, Ti, dtype=np.float64)
    T[0] = T1
    T[-1] = T2
    Tn = T.copy()

    store_ptr = 0
    next_store = frame_idx[store_ptr]
    for n in range(Nt):
        if progress and n % max(1, Nt//20) == 0:
            progress(f"Python simuliert: {100*n//Nt} % …")
        if n == next_store:
            profiles[store_ptr] = T
            store_ptr += 1
            if store_ptr >= nframes:
                break
            next_store = frame_idx[store_ptr]

        Tn[:] = T
        T[1:-1] = Tn[1:-1] + Fo * (Tn[2:] - 2 * Tn[1:-1] + Tn[:-2])
        T[0] = T1
        T[-1] = T2

    if Fo > 0.5 + 1e-12: raise ValueError("FTCS instabil: Fo > 0,5.")
    return dict(parameters=p, profiles=profiles, times=times, x=x, alpha=alpha,
                dt=dt, dx=dx, Fo=Fo, Nt=Nt, nframes=nframes, interval_ms=interval_ms)

def animation_components(result, language="de"):
    # language-labels:start
    labels = json.loads('{"transient_wall":{"de":"Instationäre Wärmeleitung in einer ebenen Wand","en":"Transient conduction in a plane wall"},"frame":{"de":"Bild","en":"Frame"}}')
    # language-labels:end
    profiles = result["profiles"]
    times = result["times"]
    x = result["x"]
    nframes = result["nframes"]
    L = result["parameters"]["L"]
    T1 = result["parameters"]["T1"]
    T2 = result["parameters"]["T2"]
    Ti = result["parameters"]["Ti"]
    Tmin = min(profiles.min(), T1, T2, Ti)
    Tmax = max(profiles.max(), T1, T2, Ti)
    pad = max(0.08 * (Tmax - Tmin), 1.0)
    ymin, ymax = Tmin - pad, Tmax + pad

    fig, ax = plt.subplots(figsize=(7.2, 4.2))
    (line,) = ax.plot(x, profiles[0], lw=2, color="tab:blue")
    ax.scatter([0, L], [T1, T2], color=["tab:red", "tab:orange"], zorder=3)
    ax.text(0, T1, r"  $T_{\mathrm{W}1}$", va="center", color="tab:red")
    ax.text(L, T2, r"$T_{\mathrm{W}2}$  ", va="center", ha="right", color="tab:orange")
    ax.set_xlim(0, L)
    ax.set_ylim(ymin, ymax)
    ax.set_xlabel("x (m)")
    ax.set_ylabel("T (°C)")
    ax.set_title(labels["transient_wall"][language])
    ax.grid(True, alpha=0.3)

    time_text = ax.text(0.02, 0.95, "", transform=ax.transAxes, va="top")

    def update(i):
        line.set_ydata(profiles[i])
        time_text.set_text(f"t = {times[i]:.2f} s   ({labels['frame'][language]} {i+1}/{nframes})")
        return line, time_text

    return fig, update

def make_animation(result):
    fig, update = animation_components(result)
    animation = FuncAnimation(fig, update, frames=result["nframes"],
                              interval=result["interval_ms"], blit=True)
    plt.close(fig)
    return animation

def browser_run(parameters_json, progress=None):
    r = simulate(json.loads(parameters_json), progress)
    frames, stats = [], []
    fig, update = animation_components(r)
    try:
        for i in range(r["nframes"]):
            update(i)
            stream = io.BytesIO()
            fig.savefig(stream, format="png", dpi=100)
            frames.append("data:image/png;base64,"+base64.b64encode(stream.getvalue()).decode("ascii"))
            a = r["profiles"][i]
            stats.append({"time_s": float(r["times"][i]), "min_C": float(a.min()),
                          "max_C": float(a.max()), "center_C": float(a[len(a)//2])})
            if progress and (i % 10 == 0 or i == r["nframes"]-1):
                progress(f"Python zeichnet Animation: {i+1}/{r['nframes']} Bilder …")
    finally:
        plt.close(fig)
    metrics = [["alpha", "Temperaturleitfähigkeit α", r["alpha"], "m²/s"],
               ["dt", "Zeitschritt Δt", r["dt"], "s"],
               ["steps", "Zeitschritte", r["Nt"]-1, ""],
               ["end", "Tatsächliche Endzeit", float(r["times"][-1]), "s"]]
    metrics += [["stability", "Fourierzahl Fo (≤ 0,5)", r["Fo"], ""],
                ["dx", "Gitterabstand Δx", r["dx"], "m"]]
    boundary = {"left": float(r["profiles"][-1,0]), "right": float(r["profiles"][-1,-1])}
    return json.dumps(dict(parameters=r["parameters"], metrics=metrics, frames=frames,
                frame_stats=stats, boundary=boundary, probe_m=[float(r["x"][len(r["x"])//2])], interval_ms=r["interval_ms"]), allow_nan=False)

if __name__ == "__main__":
    from pathlib import Path
    result = simulate(DEFAULTS)
    animation = make_animation(result)
    Path("animation.html").write_text(animation.to_jshtml(), encoding="utf-8")
    print(f"Animation gespeichert; tatsächliche Endzeit {result['times'][-1]:.6f} s")
