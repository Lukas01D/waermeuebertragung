"""Drawing adapter for language changes, using already computed Python results.

Does not call a solver during redraw. The model browser_run functions, numeric
return fields, validation, grid/time steps and defaults are untouched.
"""
import base64
import copy
import io
import json
import re
import textwrap
from contextlib import nullcontext
import matplotlib.pyplot as plt
import numpy as np
import matplotlib.patheffects as path_effects
from matplotlib.text import Text
from matplotlib.patches import FancyArrowPatch
from matplotlib.colors import to_rgba
from matplotlib.ticker import FuncFormatter

# Font preferences are presentation only; never alter original model files.
_fira_rc = {}
def install_fonts(directory):
    from pathlib import Path
    from matplotlib import font_manager
    for path in Path(directory).iterdir():
        if path.suffix in (".ttf", ".otf"):
            font_manager.fontManager.addfont(str(path))
    _fira_rc.update({"font.family":"Fira Sans", "mathtext.fontset":"custom",
                    "mathtext.rm":"Fira Math", "mathtext.it":"Fira Sans:italic",
                    "mathtext.bf":"Fira Sans:bold", "mathtext.sf":"Fira Sans",
                    "mathtext.tt":"Fira Sans", "mathtext.cal":"Fira Math",
                    "svg.fonttype":"path"})
    plt.rcParams.update(_fira_rc)
if "__file__" in globals():
    from pathlib import Path as _FontPath
    _font_dir = _FontPath(__file__).parent / "fonts"
    if _font_dir.is_dir():
        install_fonts(_font_dir)

_cache = {}
_pending = {}
_labels = {}
_previous = {}
_options = {}
RASTER_DPI = 200
PNG_COMPRESS_LEVEL = 1

def write_animation_png(image, stream, opaque=None):
    """Lossless PNG without Pillow's per-row adaptive filter search.

    Filter 0 and zlib level 1 retain every RGB/alpha value. Opaque Agg images
    need no alpha channel; transparent images retain theirs. No resampling,
    quantization, palette reduction or change of drawing resolution.
    """
    import struct
    import zlib
    if image.mode == 'RGBA':
        if opaque is None:
            opaque = image.getchannel('A').getextrema() == (255, 255)
        if opaque:
            image = image.convert('RGB')
    assert image.mode in ('RGB', 'RGBA'), image.mode
    channels = 3 if image.mode == 'RGB' else 4
    data = image.tobytes()
    stride = image.width * channels
    rows = b''.join(b'\0' + data[start:start + stride]
                    for start in range(0, len(data), stride))
    def chunk(tag, content):
        checksum = zlib.crc32(content, zlib.crc32(tag)) & 0xffffffff
        stream.write(struct.pack('>I', len(content)) + tag + content
                     + struct.pack('>I', checksum))
    stream.write(b'\x89PNG\r\n\x1a\n')
    chunk(b'IHDR', struct.pack('>IIBBBBB', image.width, image.height, 8,
                              2 if channels == 3 else 6, 0, 0, 0))
    pixels_per_metre = round(RASTER_DPI / .0254)
    chunk(b'pHYs', struct.pack('>IIB', pixels_per_metre, pixels_per_metre, 1))
    chunk(b'IDAT', zlib.compress(rows, PNG_COMPRESS_LEVEL))
    chunk(b'IEND', b'')

def animation_renderer(figure, changing):
    """Reuse fixed axes/ticks; redraw data and foreground artists at full DPI.

    All plotted values, interpolation, labels and frame indices are unchanged.
    This runs only for a figure whose axes limits/layout stay fixed in update().
    """
    from matplotlib.backends.backend_agg import FigureCanvasAgg
    from PIL import Image
    figure.set_dpi(RASTER_DPI)
    canvas = FigureCanvasAgg(figure)
    # Both original animation titles are fixed after update(0). Keeping them
    # visible lets Axes.draw resolve their position before caching. Hiding a
    # title during that pass can move it out of the figure on the first frame.
    titles = {axis.title for axis in figure.axes}
    artists = [artist for artist in changing if artist not in titles]
    grids = {}
    for axis in figure.axes:
        # Include stationary foreground markers/text so their z order survives.
        if any(artist.axes is axis for artist in changing):
            artists.extend([*axis.images, *axis.lines, *axis.collections,
                            *axis.patches, *axis.texts, *axis.spines.values()])
            for grid in [*axis.get_xgridlines(), *axis.get_ygridlines()]:
                if grid.get_visible():
                    grids[grid] = axis.xaxis.get_zorder()
            artists.extend(grids)
    artists = list(dict.fromkeys(artists))
    states = [(artist, artist.get_visible()) for artist in artists]
    try:
        for artist, _ in states:
            # Axes.draw treats animated images specially, and Tick.draw does
            # not filter animated grids. Visibility excludes both reliably.
            artist.set_visible(False)
        canvas.draw()
        background = canvas.copy_from_bbox(figure.bbox)
    finally:
        for artist, visible in states:
            artist.set_visible(visible)
    # Drawing over an opaque cached background keeps the result opaque. Check
    # this once, instead of scanning the alpha channel for every frame.
    background_image = Image.frombuffer('RGBA', canvas.get_width_height(),
                                        canvas.buffer_rgba(), 'raw', 'RGBA', 0, 1)
    opaque = background_image.getchannel('A').getextrema() == (255, 255)
    artists.sort(key=lambda artist: grids.get(artist, artist.get_zorder()))
    def write(stream):
        canvas.restore_region(background)
        for artist in artists:
            if artist.get_visible():
                figure.draw_artist(artist)
        image = Image.frombuffer('RGBA', canvas.get_width_height(),
                                 canvas.buffer_rgba(), 'raw', 'RGBA', 0, 1)
        write_animation_png(image, stream, opaque=opaque)
    figure._wue_write_animation = write

def prepare_figure(figure):
    """Intercept serialization, including unchanged model savefig calls."""
    if getattr(figure, '_wue_resolution_ready', False):
        return
    figure._wue_resolution_ready = True
    original = figure.savefig
    def savefig(stream, *args, **kwargs):
        extension = kwargs.get('format', str(stream).rsplit('.', 1)[-1]).lower()
        if extension == 'png':
            kwargs['dpi'] = max(RASTER_DPI, kwargs.get('dpi', RASTER_DPI))
            kwargs['pil_kwargs'] = {**kwargs.get('pil_kwargs', {}), 'compress_level': PNG_COMPRESS_LEVEL}
            if hasattr(figure, '_wue_write_animation') and kwargs['dpi'] == RASTER_DPI and hasattr(stream, 'write'):
                figure._wue_write_animation(stream)
                return
        if extension == 'svg' and hasattr(stream, 'write'):
            buffer = io.BytesIO()
            original(buffer, *args, **kwargs)
            content = buffer.getvalue().decode('utf-8')
            width, height = figure.get_size_inches()
            content = re.sub(r'(<svg\b[^>]*?)\bwidth="[^"]+"', lambda m: m[1]+f'width="{width*RASTER_DPI:g}px"', content, count=1)
            content = re.sub(r'(<svg\b[^>]*?)\bheight="[^"]+"', lambda m: m[1]+f'height="{height*RASTER_DPI:g}px"', content, count=1)
            stream.write(content.encode('utf-8'))
        else:
            original(stream, *args, **kwargs)
    figure.savefig = savefig

def outside_legend(figure):
    """Reserve a top band: fixed legend position, independent of curve values."""
    axis = figure.axes[0]
    handles, labels = axis.get_legend_handles_labels()
    if not labels:
        return
    axis.legend(handles, labels, loc='upper right', bbox_to_anchor=(.98, .99),
                bbox_transform=figure.transFigure, borderaxespad=0,
                ncol=2, fontsize=7, frameon=False)

def drawing_options(model, options=None):
    """Drawing preferences only; never validate or recalculate model data."""
    choices = json.loads(options) if isinstance(options, str) else (options or {})
    _options[model] = {"comparison": bool(choices.get("comparison", False)),
                       "colormap": "jet" if choices.get("colormap") == "jet" else "viridis",
                       "current_frame": int(choices.get("current_frame", 0)),
                       "repeated": bool(choices.get("repeated", False))}
    if choices.get("reset_previous"):
        _previous.pop(model, None)
        _cache.pop(model, None)

def drawing_label(key, language, fallback):
    return _labels.get(key, {}).get(language, fallback)

def abort(model):
    """Discard an incomplete drawing session; keep the last successful run."""
    _pending.pop(model, None)

def previous_numeric(model):
    if model in _pending:
        previous = _pending[model].get("previous")
    else:
        previous = _previous.get(model)
    return previous.get("numeric") if previous else None

def font_report():
    from matplotlib import font_manager
    return {"family": list(plt.rcParams["font.family"]),
            "text_file": font_manager.findfont("Fira Sans"),
            "math_file": font_manager.findfont("Fira Math")}

def centre_artist(axis, language):
    annotation = axis.annotate(drawing_label("r6_plot_center", language, "Mitte" if language == "de" else "Centre"),
                               xy=(0, 0), xytext=(7, 8), textcoords="offset points",
                               fontsize=9, color="#143f5c", zorder=8,
                               bbox={"facecolor": "white", "edgecolor": "none",
                                     "alpha": .82, "pad": 1.5})
    marker, = axis.plot([], [], linestyle="none", marker="+", markersize=9,
                        markeredgewidth=1.5, color="white", zorder=7)
    marker.set_path_effects([path_effects.withStroke(linewidth=3, foreground="#143f5c")])
    return marker, annotation

def compact_draw(model, result, language, original):
    """Arrange C01 drawing artists only; model data and limits stay unchanged."""
    with plt.rc_context(_fira_rc):
        drawing = original(result, language=language)
    figure = drawing if model == "steady" else drawing[0]
    draw_artist_language(figure, language)
    axis = figure.axes[0]
    if model == "steady":
        # Keep the original explanatory artists in a separate, expandable image.
        sketch = copy.deepcopy(figure)
        sketch.set_layout_engine(None)
        sketch.delaxes(sketch.axes[0])
        sketch.set_size_inches(6.6, 3.6)
        sketch.axes[0].set_position([.03, .04, .94, .88])
        try:
            figure._wue_sketch = encode(sketch, "svg")
        finally:
            plt.close(sketch)
        figure.set_layout_engine(None)
        figure.delaxes(figure.axes[1])
    else:
        # E7-05, 13.10.2026: restore the original time artist, compact top-left.
        time_artist = axis.texts[-1]
        time_artist.set_visible(True)
        time_artist.set_position((.02, 1.02))
        time_artist.set_transform(axis.transAxes)
        time_artist.set_verticalalignment("bottom")
        time_artist.set_fontsize(8)
        time_artist.set_color("#143f5c")
        time_artist.set_bbox({"facecolor":"white", "edgecolor":"none", "alpha":.82, "pad":1.5})
    figure.set_size_inches(7.8, 3.6)
    prepare_figure(figure)
    axis.set_position([.085, .16, .80 if model == "heat2d" else .89, .65])
    if model == "heat2d":
        figure.axes[1].set_position([.905, .16, .022, .65])
        figure.axes[1].yaxis.label._wue_label_key = 'plot_temperature'
        figure.axes[1].set_ylabel(drawing_label('plot_temperature', language, figure.axes[1].get_ylabel()))
        # Keep the original vmin/vmax, interpolation and colourbar normalization.
        axis.images[0].set_cmap(_options.get(model, {}).get("colormap", "viridis"))
    marker, annotation = centre_artist(axis, language)
    previous = previous_numeric(model)
    compare = _options.get(model, {}).get("comparison") and previous is not None
    if model == "steady":
        p = result["parameters"]
        x = p["L"] / 2 if p["shape"] == "plane" else (p["r1"] + p["r2"]) / 2
        marker.set_data([x], [result["T_mid_C"]])
        annotation.xy = (x, result["T_mid_C"])
        if compare:
            axis.lines[0].set_label(drawing_label("r6_plot_current", language, "Aktueller Lauf"))
            axis.plot(previous["x_m"], previous["T_C"], color="#7b8288", linestyle="--", linewidth=1.7,
                      label=drawing_label("r6_plot_previous", language, "Voriger Lauf"))
            axis.relim(); axis.autoscale_view()
            outside_legend(figure)
        return drawing
    original_update = drawing[1]
    if model == "unsteady" and compare:
        axis.lines[0].set_label(drawing_label("r6_plot_current", language, "Aktueller Lauf"))
        label = drawing_label("r6_plot_previous_final", language, "Voriger Lauf (Endprofil)")
        axis.plot(previous["x"], previous["profiles"][-1], color="#7b8288", linestyle="--", linewidth=1.7,
                  label=f"{label}, t = " + f"{float(previous['times'][-1]):.2f}".replace('.', ',' if language == 'de' else '.') + " s")
        # Both complete profiles remain reachable; no interpolation or new solve.
        old_min, old_max = float(previous["profiles"][-1].min()), float(previous["profiles"][-1].max())
        low, high = axis.get_ylim()
        pad = max(.08 * (max(high, old_max) - min(low, old_min)), 1.)
        axis.set_ylim(min(low, old_min - pad), max(high, old_max + pad))
        axis.set_xlim(min(float(result["x"][0]), float(previous["x"][0])),
                      max(float(result["x"][-1]), float(previous["x"][-1])))
        outside_legend(figure)
        axis.xaxis.set_label_coords(1., -.095)
        axis.xaxis.label.set_horizontalalignment("right")
    def update(index):
        artists = original_update(index)
        current_time = f"{float(result['times'][index]):.2f}"
        time_artist.set_text("t = " + current_time.replace('.', ',' if language == 'de' else '.') + " s")
        if model == "heat2d":
            coordinate = (float(result["x"][len(result["x"]) // 2]), float(result["y"][len(result["y"]) // 2]))
        else:
            centre = len(result["x"]) // 2
            coordinate = (float(result["x"][centre]), float(result["profiles"][index, centre]))
        marker.set_data([coordinate[0]], [coordinate[1]])
        annotation.xy = coordinate
        return tuple(artists) + (marker, annotation)
    changing = update(0)
    animation_renderer(figure, changing)
    return figure, update

def configure(labels):
    global _labels
    _labels = json.loads(labels) if isinstance(labels, str) else labels

def heat_tick_label(value, language):
    label = f"{value:,.0f}"
    separator = "." if language == "de" else "\u202f" if abs(value) >= 10000 else ""
    return label.replace(",", separator).replace("-", "−")

def compact_extra_figure(figure, model, language):
    """Separate existing geometry artists; leave the original model untouched."""
    if len(figure.axes) < 2 or getattr(figure, "_wue_keep_axes", False):
        if model not in ("convection_no_fin", "convection_fin"):
            prepare_figure(figure)
        return
    sketch = copy.deepcopy(figure)
    sketch.set_layout_engine(None)
    sketch.delaxes(sketch.axes[0])
    sketch.set_size_inches(getattr(sketch.axes[0], "_wue_sketch_width", 6.6), 3.6)
    sketch.axes[0].set_position([.02, .04, .96, .88])
    draw_artist_language(sketch, language)
    _pending[model]["sketches"].append(sketch)
    figure.set_layout_engine(None)
    for axis in list(figure.axes)[1:]:
        figure.delaxes(axis)
    axis = figure.axes[0]
    for artist in axis.texts:
        if artist.get_bbox_patch() is not None and not getattr(axis, "_wue_keep_boxes", False):
            artist.set_visible(False)
    figure.set_size_inches(7.8, 3.6)
    prepare_figure(figure)
    axis.set_position([.15, .17, .82, .61])
    axis.title.set_fontsize(11)
    outside_legend(figure)
    if model in RADIATION_MODELS:
        compact_radiation_figure(figure, axis)
    if model == "convection_no_fin":
        axis._wue_heat_axis = True
        # The selected marker already carries the model's computed Q_case.
        marker = axis.collections[0]
        heat_rate = float(marker.get_offsets()[0][1])
        marker.set_clip_on(False)  # Keep the full marker at the right x-axis boundary too.
        step = next(value for value in (1000, 2000, 5000, 10000, 20000, 50000)
                    if value >= abs(heat_rate))
        axis.set_ylim((-.1 * step, 1.05 * step) if heat_rate >= 0
                      else (-1.05 * step, .1 * step))
        grid_width = max((line.get_linewidth() for line in axis.get_ygridlines()), default=.8)
        axis.axhline(0, color="#263b4b", linestyle="-", linewidth=2 * grid_width, zorder=1.5)

def allow_fractional_web_parameters(module):
    """Keep the original model/limits; relax only the website slider-grid guard."""
    if not hasattr(module, "_SLIDERS") or hasattr(module, "_wue_original_parameters"):
        return
    original = module._parameters
    module._wue_original_parameters = original
    def parameters(text):
        try:
            return original(text)
        except ValueError as error:
            if "Schrittweite" not in str(error):
                raise
        incoming = json.loads(text) if isinstance(text, str) else dict(text)
        values = {key: float(incoming.get(key, bounds["value"])) for key, bounds in module._SLIDERS.items()}
        snapped = dict(incoming)
        for key, bounds in module._SLIDERS.items():
            value = values[key]
            if np.isfinite(value) and bounds["min"] <= value <= bounds["max"]:
                snapped[key] = bounds["min"] + round((value-bounds["min"])/bounds["step"]) * bounds["step"]
            else:
                snapped[key] = value
        # All original unknown-field/type/range checks still run, on safe grid
        # values; the unchanged physical calculation receives the exact input.
        original(snapped)
        return values
    module._parameters = parameters

def install_plate_drawing(module):
    """Correct only the schematic artists, using the original temperatures."""
    original = module.draw_plate_schematic
    def draw(ax, Ts, Tinf):
        original(ax, Ts, Tinf)
        for arrow in list(ax.patches):
            if isinstance(arrow, FancyArrowPatch):
                arrow.remove()
        if Ts != Tinf:
            for x in np.linspace(1.5, 5.0, 4):
                start, end = (x, 3.2), (x, 4.1)
                if Ts < Tinf:
                    start, end = end, start
                ax.add_patch(FancyArrowPatch(start, end, arrowstyle="->",
                                            mutation_scale=12, linewidth=2, color="#d62728"))
        for artist in ax.texts:
            if artist.get_text() == rf"$T_s={Ts:.0f}^\circ$C":
                artist._wue_format = ("panda_plot_plate_temperature", {"Ts": Ts})
            elif artist.get_text() == rf"$T_\infty={Tinf:.0f}^\circ$C":
                artist._wue_format = ("panda_plot_air_temperature", {"Tinf": Tinf})
            if artist.get_text() == "Convection heat transfer":
                artist.set_position((3.25, 4.35))
                artist.set_visible(Ts != Tinf)
            elif artist.get_text() in (
                "Heat flows from the hot surface to the cooler air",
                "Heat flows from the warmer air to the cooler surface",
                "No net heat transfer (Ts = T∞)",
            ):
                artist.set_position((.3, .25))
                artist.set_verticalalignment("bottom")
                artist._wue_wrap_width = 65
        ax.add_patch(FancyArrowPatch((1.5, 5.0), (5.0, 5.0), arrowstyle="->",
                                    mutation_scale=12, linewidth=2, color="#1f4e79"))
        # Store the key separately so cached redraws can switch DE/EN as well.
        label = ax.text(3.25, 5.4, "", color="#1f4e79", fontsize=11, ha="center")
        label._wue_label_key = "plot_air_flow"
    module.draw_plate_schematic = draw

def install_fin_drawing(module):
    """Present lecture symbols, the original values and convection directions."""
    original = module.draw_fin_schematic
    def draw(ax, L, w, t, Tb, Tinf, h, k):
        original(ax, L, w, t, Tb, Tinf, h, k)
        for arrow in list(ax.patches):
            if isinstance(arrow, FancyArrowPatch) and arrow.get_edgecolor() == to_rgba("#d62728"):
                if Tb == Tinf:
                    arrow.remove()
                elif Tb < Tinf:
                    arrow.set_arrowstyle("<-")
        formats = {
            rf"$T_b={Tb:.0f}^\circ$C": ("panda_plot_fin_temperature", {"Tb": Tb}),
            rf"$L={L*1000:.0f}$ mm": ("panda_plot_fin_length", {"L": L * 1000}),
            "$w$": ("panda_plot_fin_width", {}),
            "$t$": ("panda_plot_fin_thickness", {}),
            rf"$T_\infty={Tinf:.0f}^\circ$C" + "\n" + rf"$h={h:.0f}$ W/m²K" + "\n" + rf"$k={k:.0f}$ W/mK":
                ("panda_plot_fin_values", {"Tinf": Tinf, "h": h, "k": k}),
        }
        for artist in ax.texts:
            if artist.get_text() in formats:
                artist._wue_format = formats[artist.get_text()]
            if artist.get_text() == "Convection from fin surfaces":
                artist.set_visible(Tb != Tinf)
        # A separate bottom row leaves dimensions, arrows and values intact.
        ax.set_ylim(-.60, .92)
        ax.annotate(r"$\otimes$", xy=(.01, -.43), xytext=(-4, 0), textcoords="offset points",
                    color="#1f4e79", fontsize=17, ha="right", va="center")
        label = ax.text(.01, -.43, "", color="#1f4e79", fontsize=11, va="center")
        label._wue_label_key = "plot_air_flow_into_page"
    module.draw_fin_schematic = draw

# The unchanged model functions compute every value; the x window is passed
# to them through their own module constants XMIN and XMAX before the call.
RADIATION_MODELS = ("radiation_only", "radiation_convection")
RADIATION_DEFAULT_X = (250, 420)
RADIATION_X_WINDOWS = tuple((low, low + 200) for low in range(200, 751, 50))
RADIATION_DEFAULT_Y = (-1200, 1600)
RADIATION_MARGIN_K = 10.0
RADIATION_Y_RANGE_K = 30.0
RADIATION_Y_STEP = 400
STEFAN_BOLTZMANN = 5.670374419e-8  # as in the models
# canvas, so labels are 1.4 times as large and stay readable at 380 px.
RADIATION_PLOT_SIZE = (5.6, 3.6 * 5.6 / 7.8)
RADIATION_WARM, RADIATION_COLD, RADIATION_OLD = "#b3261e", "#1f5fa8", "#6b7280"

def compact_radiation_figure(figure, axis):
    """One legend row above the axes; the simulation name stands above the plot already."""
    figure.set_size_inches(*RADIATION_PLOT_SIZE)
    axis.set_position([.145, .20, .835, .675])
    axis.title.set_visible(False)
    handles, labels = axis.get_legend_handles_labels()
    axis.legend(handles, labels, loc="upper left", bbox_to_anchor=(.135, .99), bbox_transform=figure.transFigure,
                borderaxespad=0, ncol=3, fontsize=10, frameon=False, handlelength=1.6, columnspacing=1.3, handletextpad=.5)
    axis.tick_params(labelsize=10)
    axis.xaxis.label.set_fontsize(11)
    axis.yaxis.label.set_fontsize(11)
    axis.set_axisbelow(True)
    axis.grid(color="#ffffff", linewidth=1)
    for artist in axis.texts:
        if artist.get_bbox_patch() is not None:
            artist.set_fontsize(10)

def radiation_x_window(equilibrium):
    """Original window while the equilibrium is 10 K inside it; else a fixed step."""
    low, high = RADIATION_DEFAULT_X
    if not np.isfinite(equilibrium) or low + RADIATION_MARGIN_K <= equilibrium <= high - RADIATION_MARGIN_K:
        return RADIATION_DEFAULT_X
    fitting = [window for window in RADIATION_X_WINDOWS
               if window[0] + RADIATION_MARGIN_K <= equilibrium <= window[1] - RADIATION_MARGIN_K]
    return min(fitting, key=lambda window: abs((window[0] + window[1]) / 2 - equilibrium))

def radiation_y_limits(temperatures, heat_flux, equilibrium):
    """Original y range, widened in fixed 400 W/m² steps around the equilibrium."""
    low, high = RADIATION_DEFAULT_Y
    if np.isfinite(equilibrium):
        near = np.abs(np.asarray(temperatures) - equilibrium) <= RADIATION_Y_RANGE_K
        values = np.asarray(heat_flux)[near]
        if values.size:
            while values.min() < low:
                low -= RADIATION_Y_STEP
            while values.max() > high:
                high += RADIATION_Y_STEP
    return low, high

def _shown_digits(value, minimum):
    # Typed values may lie between the slider steps: show them unrounded.
    return next((digits for digits in range(minimum, 3) if abs(round(value, digits) - value) < 1e-9), 3)

def _direction(heat_flux):
    # Below 0.1 W/m² there is no arrow, but the label stays and says so.
    return 0 if abs(heat_flux) < .1 else (1 if heat_flux > 0 else -1)

def _point_arrows(arrows, direction):
    """direction > 0: as drawn; < 0: reversed; 0: removed."""
    for arrow in arrows:
        if direction == 0:
            arrow.remove()
        elif direction < 0:
            arrow.set_arrowstyle("<-")

def install_radiation_drawing(module, model):
    function_name = "radiation_panel_demo" if model == "radiation_only" else "panel_conv_rad_demo"
    equilibrium_key, flux_key = ("Teq", "qnet") if model == "radiation_only" else ("Ts_eq", "q_net")
    box_key = "panda_plot_rad_equilibrium_box" if model == "radiation_only" else "panda_plot_rad_conv_equilibrium_box"
    original_demo = getattr(module, function_name)

    def demo(*args, **kwargs):
        values = original_demo(*args, **kwargs)
        window = radiation_x_window(float(values[equilibrium_key]))
        if window != (module.XMIN, module.XMAX):
            plt.close(values["fig"])
            saved = module.XMIN, module.XMAX
            module.XMIN, module.XMAX = window
            try:
                values = original_demo(*args, **kwargs)
            finally:
                module.XMIN, module.XMAX = saved
        equilibrium = float(values[equilibrium_key])
        axis = values["fig"].axes[0]
        axis.set_ylim(*radiation_y_limits(values["Ts"], values[flux_key], equilibrium))
        axis._wue_heat_axis = True
        axis._wue_keep_boxes = True
        # The numbers of this run, kept for the dashed curve of the next one.
        run = {"T": values["Ts"], "q": values[flux_key], "equilibrium": equilibrium,
               "function": lambda window: radiation_curve(module, original_demo, args, kwargs, window, flux_key)}
        _pending[model]["numeric"] = run
        arrange_radiation_plot(axis, model, window, equilibrium, np.asarray(values["Ts"]), np.asarray(values[flux_key]))
        for artist in axis.texts:
            if np.isfinite(equilibrium) and artist.get_text().startswith(("$T_{eq}$", "Ts,eq")):
                artist._wue_format = (box_key, {"Teq": (equilibrium, 2), "TeqC": (equilibrium - 273.15, 2)})
        return values
    setattr(module, function_name, demo)

    original_sketch = module.draw_solar_panel_schematic
    def sketch(ax, *args):
        original_sketch(ax, *args)
        if model == "radiation_only":
            G, alpha, eps, Tair_C, Tsky_C, Ts_K = args
            h = None
        else:
            G, alpha, eps, h, Tair_C, Tsky_C, Ts_K = args
        arrange_radiation_sketch(ax, model, G, alpha, eps, h, Tair_C, Tsky_C, Ts_K)
    module.draw_solar_panel_schematic = sketch

def radiation_curve(module, original_demo, args, kwargs, window, flux_key):
    """The unchanged model function once more, for the axis window of the new run."""
    current = plt.gcf().number if plt.get_fignums() else None
    saved = module.XMIN, module.XMAX
    module.XMIN, module.XMAX = window
    try:
        values = original_demo(*args, **kwargs)
    finally:
        module.XMIN, module.XMAX = saved
    plt.close(values["fig"])
    if current is not None:
        plt.figure(current)
    return values["Ts"], values[flux_key]

def arrange_radiation_plot(axis, model, window, equilibrium, temperatures, heat_flux):
    """What the sign means, stated in the plot, and the previous run as a dashed curve."""
    low, high = axis.get_ylim()
    axis.axhspan(0, high, facecolor=RADIATION_WARM, alpha=.07, linewidth=0, zorder=0)
    axis.axhspan(low, 0, facecolor=RADIATION_COLD, alpha=.08, linewidth=0, zorder=0)
    # The curve always falls: top right and bottom left are free. Only the
    # vertical equilibrium line of the radiation-only plot can cross the word.
    position = (equilibrium - window[0]) / (window[1] - window[0])
    right = .975 if model == "radiation_convection" or position < .56 else position - .02
    # Steep curves at low temperatures pass bottom left; then the word moves to the free bottom right.
    height = (heat_flux - low) / (high - low)
    crossed = np.any((temperatures <= window[0] + .36 * (window[1] - window[0])) & (height > .17) & (height < .34))
    for key, x, y, side, vertical, colour in (("panda_plot_rad_warmer", right, .955, "right", "top", RADIATION_WARM),
                                              ("panda_plot_rad_cooler", .975 if crossed else .025, .20, "right" if crossed else "left", "bottom", RADIATION_COLD)):
        label = axis.text(x, y, "", transform=axis.transAxes, ha=side, va=vertical, color=colour, fontsize=11, fontweight="bold")
        label._wue_label_key = key
    previous = previous_numeric(model)
    if not (_options.get(model, {}).get("comparison") and previous):
        return
    if not window[0] <= previous["equilibrium"] <= window[1]:
        return
    old_temperatures, old_heat_flux = previous["function"](window)
    axis.plot(old_temperatures, old_heat_flux, color=RADIATION_OLD, linestyle="--", linewidth=2, zorder=1.8, label="Previous run")
    axis.scatter([previous["equilibrium"]], [0], s=46, facecolors="white", edgecolors=RADIATION_OLD, linewidths=1.8, zorder=4)

def arrange_radiation_sketch(ax, model, G, alpha, eps, h, Tair_C, Tsky_C, Ts_K):
    """Labels in lecture symbols; arrow directions from the computed temperatures."""
    formats = {
        rf"$T_{{sky}}$ = {Tsky_C:.0f} °C": ("panda_plot_rad_sky_temperature", {"Tsky_C": (Tsky_C, _shown_digits(Tsky_C, 0))}),
        rf"$T_{{air}}$ = {Tair_C:.0f} °C": ("panda_plot_rad_air_temperature", {"Tair_C": (Tair_C, _shown_digits(Tair_C, 0))}),
        rf"$T_s$ = {Ts_K-273.15:.1f} °C": ("panda_plot_rad_panel_temperature", {"Ts": (Ts_K - 273.15, 1)}),
        rf"$G$ = {G:.0f} W/m²" + "\n" + rf"$\alpha$ = {alpha:.2f}": ("panda_plot_rad_solar", {"G": (G, _shown_digits(G, 0)), "alpha": (alpha, _shown_digits(alpha, 2))}),
        rf"$\varepsilon$ = {eps:.2f}": ("panda_plot_rad_eps", {"eps": (eps, _shown_digits(eps, 2))}),
    }
    if h is not None:
        formats[rf"$h$ = {h:.0f} W/m²K"] = ("panda_plot_rad_h", {"h": (h, _shown_digits(h, 0))})
    texts = {}
    for artist in ax.texts:
        if artist.get_text() in formats:
            artist._wue_format = formats[artist.get_text()]
        texts[artist.get_text()] = artist
    arrows = [patch for patch in ax.patches if isinstance(patch, FancyArrowPatch)]
    rays = [arrow for arrow in arrows if arrow.get_edgecolor() == to_rgba("#ff8c00")]
    emission = [arrow for arrow in arrows if arrow.get_edgecolor() == to_rgba("#d62728")]
    convection = [arrow for arrow in arrows if arrow.get_edgecolor() == to_rgba("#1f77b4")]
    emission_label = texts.get("Thermal emission") or texts.get("Thermal radiation")
    eps_label = texts.get(rf"$\varepsilon$ = {eps:.2f}")
    # Net heat fluxes at the computed temperature, as in the calculated values.
    radiation_flux = eps * STEFAN_BOLTZMANN * (Ts_K**4 - (Tsky_C + 273.15)**4)
    convection_flux = 0. if h is None else h * (Ts_K - Tair_C - 273.15)
    def length(heat_flux):
        # One scale for all runs, so arrows can also be compared before and after.
        return .4 + .6 * min(1., (abs(heat_flux) / 1200) ** .5)
    # As narrow as the plot: the labels stay readable on a phone.
    ax._wue_sketch_width = RADIATION_PLOT_SIZE[0]
    if model == "radiation_convection":
        # D4: room on the right for the air-flow label; the horizontal air
        # flow lies just above the cooled upper surface, the arrows above it.
        ax.set_xlim(0, 11.4)
        ax.patches[0].set_width(11.4)
        for name, position in (("Sky", (11.2, 5.97)), (rf"$T_{{sky}}$ = {Tsky_C:.0f} °C", (11.2, 5.66))):
            texts[name].set_position(position)
        # Two groups, each below its own label: readable without colour too.
        for index, arrow in enumerate(emission):
            x = 4.35 + .34 * index
            arrow.set_positions((x, 3.85), (x, 3.85 + .75 * length(radiation_flux)))
        for index, arrow in enumerate(convection):
            x = 6.95 + .375 * index
            arrow.set_positions((x, 3.85), (x, 3.85 + .75 * length(convection_flux)))
        emission_label.set_position((5.2, 4.93))
        eps_label.set_position((5.2, 4.62))
        convection_label = texts["Convection"]
        convection_label.set_position((7.7, 4.93))
        convection_label.set_fontsize(13)
        ax.add_patch(FancyArrowPatch((4.15, 3.62), (10.2, 3.62), arrowstyle="->", mutation_scale=12,
                                     linewidth=2, color="#1f4e79"))
        label = ax.text(11.2, 3.42, "", color="#1f4e79", fontsize=12, ha="right", va="top")
        label._wue_label_key = "plot_air_flow"
        # D5: convection away from the panel when it is warmer than the air.
        direction = _direction(convection_flux)
        _point_arrows(convection, direction)
        if direction == 0:
            convection_label._wue_label_key = "panda_plot_rad_convection_zero"
            convection_label.set_position((6.75, 4.93))
            convection_label.set_horizontalalignment("left")
    else:
        # Same place for the sky as in the other sketch, room above the arrows.
        for name, position in (("Sky", (9.6, 5.97)), (rf"$T_{{sky}}$ = {Tsky_C:.0f} °C", (9.6, 5.66))):
            texts[name].set_position(position)
            texts[name].set_horizontalalignment("right")
            texts[name].set_verticalalignment("top")
        for index, arrow in enumerate(emission):
            x = 4.4 + .8 * index
            arrow.set_positions((x, 3.55), (x, 3.55 + .8 * length(radiation_flux)))
    # D5: net radiation away from the panel when it is warmer than the sky.
    direction = _direction(radiation_flux)
    _point_arrows(emission, direction)
    if direction == 0:
        emission_label._wue_label_key = "panda_plot_rad_net_zero"
        if model == "radiation_convection":
            # The longer label must not run into the one for convection.
            emission_label.set_position((6.6, 4.93))
            emission_label.set_horizontalalignment("right")
    if G == 0:
        _point_arrows(rays, 0)
    # The light orange of the rays is too pale for text on white.
    for artist in ax.texts:
        if getattr(artist, "_wue_format", ("",))[0] == "panda_plot_rad_solar":
            artist.set_color("#b84a00")

def begin(module, model, language, progress=None, early=None):
    allow_fractional_web_parameters(module)
    if hasattr(module, "_WUE_STYLE"):
        module._WUE_STYLE.update(_fira_rc)
    old = _cache.get(model)
    previous = {"numeric": old["numeric"]} if old and "numeric" in old else None
    if _options.get(model, {}).get("repeated"):
        # The same values once more: keep the run before for the comparison.
        previous = _previous.get(model)
    _pending[model] = {"module": module, "language": language, "figures": [], "sketches": [], "progress": progress, "early": early, "previous": previous}
    if getattr(module, "_wue_language_installed", False):
        return
    module._wue_language_installed = True
    if model == "convection_no_fin":
        install_plate_drawing(module)
    elif model == "convection_fin":
        install_fin_drawing(module)
    elif model in RADIATION_MODELS:
        install_radiation_drawing(module, model)
    if model == "steady" or model in ("unsteady", "heat2d"):
        name = "plot_stationary" if model == "steady" else "animation_components"
        original = getattr(module, name)
        module._wue_original_draw = original
        module._wue_compact_draw = lambda result, language: compact_draw(model, result, language, original)
        def draw(result, *args, **kwargs):
            _pending[model]["numeric"] = result
            kwargs["language"] = _pending[model]["language"]
            callback = _pending[model]["progress"]
            if model == "steady" and callback:
                callback(0, 2)
            if model in ("unsteady", "heat2d") and _pending[model].get("early"):
                _pending[model]["early"]("numeric", "")
            drawing = module._wue_compact_draw(result, kwargs["language"])
            if model in ("unsteady", "heat2d") and _pending[model].get("early"):
                drawing = early_animation(model, result, drawing, _pending[model]["early"])
            if model == "steady":
                _pending[model]["sketch"] = drawing._wue_sketch
                if callback:
                    callback(1, 2)
            return drawing
        setattr(module, name, draw)
    else:
        original = module._image
        def image(figure):
            entry = _pending[model]
            # The original bar still exists in browser_run, but is neither
            # encoded nor displayed. Only the curve and schematic count.
            if model == "convection_no_fin" and len(figure.axes) == 1:
                return ""
            total = 2
            if entry["progress"]:
                entry["progress"](len(entry["figures"]), total)
            compact_extra_figure(figure, model, _pending[model]["language"])
            draw_artist_language(figure, _pending[model]["language"])
            _pending[model]["figures"].append(figure)
            encoded = original(figure)
            if entry["progress"]:
                entry["progress"](len(entry["figures"]), total)
            return encoded
        module._image = image

def numeric_payload(model, numeric):
    """Copy the original browser_run presentation fields from its NumericResult."""
    r = numeric
    stats = []
    for index, a in enumerate(r["profiles"]):
        centre = a[len(a) // 2] if model == "unsteady" else a[a.shape[0] // 2, a.shape[1] // 2]
        stats.append({"time_s": float(r["times"][index]), "min_C": float(a.min()),
                      "max_C": float(a.max()), "center_C": float(centre)})
    metrics = [["alpha", "Temperaturleitfähigkeit α", r["alpha"], "m²/s"],
               ["dt", "Zeitschritt Δt", r["dt"], "s"],
               ["steps", "Zeitschritte", r["Nt"] - 1, ""],
               ["end", "Tatsächliche Endzeit", float(r["times"][-1]), "s"]]
    if model == "unsteady":
        metrics += [["stability", "Fourierzahl Fo (≤ 0,5)", r["Fo"], ""],
                    ["dx", "Gitterabstand Δx", r["dx"], "m"]]
        boundary = {"left": float(r["profiles"][-1, 0]), "right": float(r["profiles"][-1, -1])}
        probe = [float(r["x"][len(r["x"]) // 2])]
    else:
        metrics += [["stability", "rx + ry (≤ 0,5)", r["rx"] + r["ry"], ""],
                    ["dx", "Gitterabstand Δx", r["dx"], "m"], ["dy", "Gitterabstand Δy", r["dy"], "m"]]
        a = r["profiles"][-1]
        boundary = {"bottom_left": float(a[0, 0]), "bottom_right": float(a[0, -1]),
                    "top_left": float(a[-1, 0]), "top_right": float(a[-1, -1]),
                    "left_middle": float(a[a.shape[0] // 2, 0]), "right_middle": float(a[a.shape[0] // 2, -1]),
                    "bottom_middle": float(a[0, a.shape[1] // 2]), "top_middle": float(a[-1, a.shape[1] // 2])}
        probe = [float(r["x"][len(r["x"]) // 2]), float(r["y"][len(r["y"]) // 2])]
    return dict(parameters=r["parameters"], metrics=metrics, frames=[None] * r["nframes"],
                frame_stats=stats, boundary=boundary, probe_m=probe, interval_ms=r["interval_ms"])


def early_animation(model, numeric, drawing, early, payload=None):
    """Draw required PNGs first; the original full Python drawing loop follows."""
    figure, original_update = drawing
    cached = {}
    savefig = figure.savefig
    def update(index):
        figure._wue_frame_index = index
        return original_update(index)
    def save_cached(stream, *args, **kwargs):
        index = getattr(figure, "_wue_frame_index", None)
        reusable = kwargs.get("format") == "png" and kwargs.get("dpi") in (100, RASTER_DPI) and hasattr(stream, "write")
        if reusable and index in cached:
            stream.write(cached[index])
            return
        savefig(stream, *args, **kwargs)
        if reusable and index in (0, numeric["nframes"] - 1, _options.get(model, {}).get("current_frame", 0)):
            cached[index] = stream.getvalue()
    figure.savefig = save_cached
    result = copy.deepcopy(payload) if payload is not None else numeric_payload(model, numeric)
    result["frames"] = [None] * numeric["nframes"]
    selected = max(0, min(numeric["nframes"] - 1, _options.get(model, {}).get("current_frame", 0)))
    indices = list(dict.fromkeys([selected, 0, numeric["nframes"] - 1])) if payload is not None else [numeric["nframes"] - 1, 0]
    for index in indices:
        update(index)
        result["frames"][index] = encode(figure, "png")
        # Publish the selected/end PNG without waiting for the other early PNGs.
        result["drawing_options"] = dict(_options.get(model, {}))
        result["previous_available"] = previous_numeric(model) is not None
        early("frames", json.dumps(result, ensure_ascii=False, allow_nan=False))
    update(0)
    return figure, update


def finish(model, payload):
    entry = _pending.pop(model)
    entry["payload"] = json.loads(payload)
    if model == "steady":
        entry["payload"]["additional_plots"] = [{"image": entry["sketch"], "caption": _labels["r10_sketch_current"][entry["language"]]}]
    if entry["figures"]:
        # Captions are drawing labels, not numerical model fields.
        entry["payload"]["caption"] = entry["figures"][0].axes[0].get_title()
        for plot, figure in zip(entry["payload"].get("additional_plots", []), entry["figures"][1:]):
            plot["caption"] = figure.axes[0].get_title()
        for sketch in entry["sketches"]:
            entry["payload"].setdefault("additional_plots", []).append({"image": encode(sketch, "svg"), "caption": _labels["r10_sketch_current"][entry["language"]]})
            plt.close(sketch)
    _cache[model] = entry
    if model in ("steady", "unsteady", "heat2d") + RADIATION_MODELS:
        if entry.get("previous"):
            _previous[model] = entry["previous"]
        else:
            _previous.pop(model, None)
    entry["payload"]["drawing_options"] = dict(_options.get(model, {}))
    entry["payload"]["previous_available"] = model in _previous
    if entry["progress"] and model not in ("unsteady", "heat2d"):
        total = 2
        entry["progress"](total, total)
    return json.dumps(entry["payload"], ensure_ascii=False, allow_nan=False)

def draw_artist_language(figure, language):
    """Translate fixed labels and original rounded drawing values only."""
    figure._wue_language = language
    for axis in figure.axes:
        if getattr(axis, "_wue_heat_axis", False):
            axis.yaxis.set_major_formatter(FuncFormatter(lambda value, position: heat_tick_label(value, language)))
    for artist in figure.findobj(match=Text):
        if hasattr(artist, "_wue_format"):
            key, values = artist._wue_format
            label = _labels[key][language]
            for name, value in values.items():
                if isinstance(value, tuple):
                    # Thema 3: decimal places as in the original label, true minus sign.
                    value, digits = value
                    rounded = f"{value:.{digits}f}"
                    if float(rounded) == 0:
                        rounded = rounded.lstrip("-")
                    rounded = rounded.replace(".", "," if language == "de" else ".").replace("-", "−")
                else:
                    rounded = f"{value:.0f}".replace(".", "," if language == "de" else ".")
                label = label.replace("{" + name + "}", rounded)
            artist.set_text(label)
            continue
        if hasattr(artist, "_wue_label_key"):
            artist.set_text(_labels[artist._wue_label_key][language])
            continue
        if not hasattr(artist, "_wue_original_text"):
            artist._wue_original_text = artist.get_text()
        original = artist._wue_original_text
        entry = next((x for key, x in _labels.items() if key.startswith("panda_plot_") and x.get("original") == original), None)
        translated = entry[language] if entry else original
        if hasattr(artist, "_wue_wrap_width"):
            # Spaces inside $…$ do not count as break points.
            parts = translated.split("$")
            protected = "$".join(part.replace(" ", "\u00a0") if index % 2 else part for index, part in enumerate(parts))
            translated = textwrap.fill(protected, width=artist._wue_wrap_width,
                                       break_long_words=False, break_on_hyphens=False).replace("\u00a0", " ")
        artist.set_text(translated)

def encode(figure, extension):
    stream = io.BytesIO()
    prepare_figure(figure)
    options = {"metadata": {"Date": None}} if extension == "svg" else {"dpi": RASTER_DPI}
    # SVG-as-img cannot inherit the page's webfont. Outline the registered Fira
    # glyphs at serialization, even when an original model's style is active.
    with plt.rc_context({**_fira_rc, "svg.fonttype": "path"}):
        figure.savefig(stream, format=extension, **options)
    mime = "svg+xml" if extension == "svg" else "png"
    return "data:image/" + mime + ";base64," + base64.b64encode(stream.getvalue()).decode("ascii")

def redraw(model, language, progress=None, early=None):
    entry = _cache[model]
    module = entry["module"]
    result = copy.deepcopy(entry["payload"])
    if model == "steady":
        figure = module._wue_compact_draw(entry["numeric"], language=language)
        try:
            result["plot_data_url"] = encode(figure, "svg")
            result["additional_plots"] = [{"image": figure._wue_sketch, "caption": _labels["r10_sketch_current"][language]}]
        finally:
            plt.close(figure)
    elif model in ("unsteady", "heat2d"):
        figure, update = module._wue_compact_draw(entry["numeric"], language=language)
        if early:
            figure, update = early_animation(model, entry["numeric"], (figure, update), early, result)
        try:
            frames = []
            for i in range(entry["numeric"]["nframes"]):
                update(i)
                frames.append(encode(figure, "png"))
                if progress and (i % 10 == 0 or i == entry["numeric"]["nframes"] - 1):
                    progress(i + 1, entry["numeric"]["nframes"])
            result["frames"] = frames
        finally:
            plt.close(figure)
    else:
        context = plt.rc_context(module._WUE_STYLE) if hasattr(module, "_WUE_STYLE") else nullcontext()
        with context:
            figures = entry["figures"]
            for figure in figures:
                draw_artist_language(figure, language)
            result["plot_data_url"] = encode(figures[0], "png")
            result["caption"] = figures[0].axes[0].get_title()
            for plot, figure in zip(result.get("additional_plots", []), figures[1:]):
                plot["image"] = encode(figure, "png")
                plot["caption"] = figure.axes[0].get_title()
            offset = 1 if model == "convection_no_fin" else len(figures) - 1
            for i, sketch in enumerate(entry["sketches"]):
                draw_artist_language(sketch, language)
                result["additional_plots"][offset + i] = {"image": encode(sketch, "svg"), "caption": _labels["r10_sketch_current"][language]}
    result["drawing_options"] = dict(_options.get(model, {}))
    result["previous_available"] = model in _previous
    return json.dumps(result, ensure_ascii=False, allow_nan=False)
