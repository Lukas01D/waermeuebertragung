"""Arbeitsfassung aus 2D_heat_transfer.txt; FTCS-Schleife und Randbedingungen unverändert.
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

DEFAULTS = {'Lx': 0.1, 'Ly': 0.06, 'Nx': 121, 'Ny': 81, 'rho': 7800.0, 'cp': 500.0, 'k': 40.0, 'T0': 20.0, 'T_left': 120.0, 'T_top': 80.0, 't_end': 30.0}
BOUNDS = {'Lx': (0.001, 1), 'Ly': (0.001, 1), 'Nx': (3, 201), 'Ny': (3, 201), 'rho': (1, 20000), 'cp': (1, 5000), 'k': (0.1, 400), 'T0': (0, 120), 'T_left': (0, 120), 'T_top': (0, 120), 't_end': (0.01, 3600)}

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
    Lx = p["Lx"]
    Ly = p["Ly"]
    Nx = p["Nx"]
    Ny = p["Ny"]

    rho = p["rho"]
    cp = p["cp"]
    k = p["k"]
    alpha = k / (rho * cp)

    T0 = p["T0"]
    T_left = p["T_left"]
    T_top = p["T_top"]

    t_end = p["t_end"]
    Fo_target = 0.24
    max_frames = 180
    interval_ms = 60

    x = np.linspace(0, Lx, Nx)
    y = np.linspace(0, Ly, Ny)
    dx = x[1] - x[0]
    dy = y[1] - y[0]

    dt = Fo_target / (alpha * (1 / dx**2 + 1 / dy**2))
    Nt = int(np.ceil(t_end / dt)) + 1
    if Nt > 250000 or (Nt-1)*Nx*Ny > 150000000:
        raise ValueError("Rechnung zu groß (max. 250000 Zeitschritte / 150 Mio. Gitterpunkte-Schritte). Simulationsdauer oder Gitterauflösung reduzieren; es wird nichts automatisch vergröbert.")

    frame_idx = np.linspace(0, Nt - 1, min(max_frames, Nt)).astype(int)
    frame_idx = np.unique(frame_idx)
    times = frame_idx * dt
    nframes = len(frame_idx)

    T = np.full((Ny, Nx), T0, dtype=np.float64)
    Tn = T.copy()

    def apply_bc(A):
        A[:, 0] = T_left
        A[-1, :] = T_top

    apply_bc(T)

    profiles = np.empty((nframes, Ny, Nx), dtype=np.float32)

    rx = alpha * dt / dx**2
    ry = alpha * dt / dy**2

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

        Tn[:, :] = T
        T[1:-1, 1:-1] = (Tn[1:-1, 1:-1]
                         + rx * (Tn[1:-1, 2:] - 2 * Tn[1:-1, 1:-1] + Tn[1:-1, :-2])
                         + ry * (Tn[2:, 1:-1] - 2 * Tn[1:-1, 1:-1] + Tn[:-2, 1:-1]))
        apply_bc(T)

    if rx+ry > 0.5 + 1e-12: raise ValueError("FTCS instabil: rx+ry > 0,5.")
    return dict(parameters=p, profiles=profiles, times=times, x=x, y=y, alpha=alpha,
                dt=dt, dx=dx, dy=dy, rx=rx, ry=ry, Nt=Nt, nframes=nframes, interval_ms=interval_ms)

def animation_components(result, language="de"):
    # language-labels:start
    labels = json.loads('{"temperature":{"de":"Temperatur (°C)","en":"Temperature (°C)"},"transient_plate":{"de":"Instationäre Wärmeleitung in einer Platte (2D)","en":"Transient conduction in a plate (2D)"}}')
    # language-labels:end
    profiles = result["profiles"]
    times = result["times"]
    x = result["x"]
    nframes = result["nframes"]
    Lx = result["parameters"]["Lx"]
    Ly = result["parameters"]["Ly"]
    T0 = result["parameters"]["T0"]
    T_left = result["parameters"]["T_left"]
    T_top = result["parameters"]["T_top"]
    Tmin = min(T0, T_left, T_top)
    Tmax = max(T0, T_left, T_top)
    pad = max(0.05 * (Tmax - Tmin), 1.0)
    vmin, vmax = Tmin - pad, Tmax + pad

    fig, ax = plt.subplots(figsize=(7.2, 4.2))
    im = ax.imshow(
        profiles[0],
        origin="lower",
        extent=[0, Lx, 0, Ly],
        cmap="jet",
        vmin=vmin,
        vmax=vmax,
        aspect="auto",
        interpolation="bicubic"
    )
    cb = fig.colorbar(im, ax=ax)
    cb.set_label(labels["temperature"][language])
    ax.set_xlabel("x (m)")
    ax.set_ylabel("y (m)")
    title = ax.set_title("")
    time_text = ax.text(0.02, 0.96, "", transform=ax.transAxes, va="top", color="white")

    def anim_update(i):
        im.set_data(profiles[i])
        title.set_text(labels["transient_plate"][language])
        time_text.set_text(f"t = {times[i]:.2f} s")
        return im, title, time_text

    return fig, anim_update

def make_animation(result):
    fig, update = animation_components(result)
    animation = FuncAnimation(fig, update, frames=result["nframes"],
                              interval=result["interval_ms"], blit=False)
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
                          "max_C": float(a.max()), "center_C": float(a[a.shape[0]//2, a.shape[1]//2])})
            if progress and (i % 10 == 0 or i == r["nframes"]-1):
                progress(f"Python zeichnet Animation: {i+1}/{r['nframes']} Bilder …")
    finally:
        plt.close(fig)
    metrics = [["alpha", "Temperaturleitfähigkeit α", r["alpha"], "m²/s"],
               ["dt", "Zeitschritt Δt", r["dt"], "s"],
               ["steps", "Zeitschritte", r["Nt"]-1, ""],
               ["end", "Tatsächliche Endzeit", float(r["times"][-1]), "s"]]
    metrics += [["stability", "rx + ry (≤ 0,5)", r["rx"]+r["ry"], ""],
                ["dx", "Gitterabstand Δx", r["dx"], "m"], ["dy", "Gitterabstand Δy", r["dy"], "m"]]
    a = r["profiles"][-1]
    boundary = {"bottom_left": float(a[0,0]), "bottom_right": float(a[0,-1]),
                "top_left": float(a[-1,0]), "top_right": float(a[-1,-1]),
                "left_middle": float(a[a.shape[0]//2,0]), "right_middle": float(a[a.shape[0]//2,-1]),
                "bottom_middle": float(a[0,a.shape[1]//2]), "top_middle": float(a[-1,a.shape[1]//2])}
    return json.dumps(dict(parameters=r["parameters"], metrics=metrics, frames=frames,
                frame_stats=stats, boundary=boundary, probe_m=[float(r["x"][len(r["x"])//2]), float(r["y"][len(r["y"])//2])], interval_ms=r["interval_ms"]), allow_nan=False)

if __name__ == "__main__":
    from pathlib import Path
    result = simulate(DEFAULTS)
    animation = make_animation(result)
    Path("animation.html").write_text(animation.to_jshtml(), encoding="utf-8")
    print(f"Animation gespeichert; tatsächliche Endzeit {result['times'][-1]:.6f} s")
