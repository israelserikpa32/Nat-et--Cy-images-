"""Mixage Digital Passion : musique Mixkit « Drum and Bass Vibes » (drop a 2.0 s, 117.2 BPM) + SFX Mixkit.
Usage : python3 mix.py out.wav
Les fichiers audio (assets/sfx, assets/music) ne sont pas versionnes : licence Mixkit = usage dans un projet,
pas de redistribution des fichiers seuls.
"""
import sys, json, subprocess, wave
import numpy as np

SR, DUR = 44100, 15.0
N = int(SR * DUR)
D, B = 2.0, 60 / 117.2
b = lambda k: D + k * B
here = __file__.rsplit("/", 1)[0] or "."
meta = json.load(open(f"{here}/assets/sfx/meta.json"))
rng = np.random.default_rng(11)
_cache = {}


def load(path):
    if path not in _cache:
        raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", path, "-ac", "2", "-ar", str(SR), "-f", "f32le", "-"],
                             capture_output=True, check=True).stdout
        _cache[path] = np.frombuffer(raw, "<f4").reshape(-1, 2).astype(np.float64)
    return _cache[path]


def repitch(x, rate):
    """rate > 1 : plus aigu et plus court (lecture acceleree)."""
    if rate == 1: return x
    idx = np.arange(0, len(x) - 1, rate)
    return np.stack([np.interp(idx, np.arange(len(x)), x[:, c]) for c in (0, 1)], axis=1)


mix = np.zeros((N, 2))


def place(x, start, gain_db, maxdur=None):
    if maxdur:
        x = x[: int(maxdur * SR)].copy()
        f = min(len(x), int(0.12 * SR)); x[-f:] *= np.linspace(1, 0, f)[:, None]
    i = int(round(start * SR))
    if i < 0: x, i = x[-i:], 0
    j = min(N, i + len(x))
    if j > i: mix[i:j] += x[: j - i] * 10 ** (gain_db / 20)


def cue(sid, t, mode="onset", gain=-6, maxdur=None, rate=1.0):
    m = meta[str(sid)]
    place(repitch(load(f"{here}/assets/sfx/{sid}.mp3"), rate), t - m[mode] / rate, gain, maxdur)


# --- musique ---
music = load(f"{here}/assets/music/drum-and-bass-vibes-cut.mp3")[:N].copy()
fo = int(0.6 * SR); music[N - fo:] *= np.linspace(1, 0, fo)[:, None]
place(music, 0, -5)

# --- INTRO : frappe clavier (memes temps que TYPE_TIMES dans index.html) ---
TYPE, T0, T1 = "Ta PME est\ninvisible en ligne ?", 0.12, 0.98
for i, c in enumerate(TYPE):
    if c not in " \n":
        cue(1125, T0 + i * (T1 - T0) / len(TYPE), gain=-11, rate=rng.uniform(0.9, 1.15))
cue(1031, 1.05, gain=-8)
cue(790, D - 0.01, "peak", gain=-6)
cue(1489, D - 0.03, "peak", gain=-7)
# --- DROP ---
cue(2908, D, gain=-2, maxdur=2.0)
cue(772, b(1), "peak", gain=-8); cue(166, b(1), "peak", gain=-10)
# --- SERVICES ---
cue(3115, b(2) - 0.02, "peak", gain=-6); cue(2364, b(2), gain=-8)
for k, sid in zip((3, 4, 5), (1492, 1490, 1464)):
    cue(sid, b(k) - 0.02, "peak", gain=-6)
    cue(3005, b(k) + 0.04, gain=-10, rate=1 + 0.08 * k)
cue(2608, b(6), "peak", gain=-7)
# --- SITE WEB ---
cue(3120, b(6), gain=-8)
for i in range(3): cue(2577, b(6) + 0.45 + 0.05 * i, gain=-13, rate=1 + 0.1 * i)
cue(1464, b(7), "peak", gain=-10)
for i in range(3): cue(3005, b(7) + 0.25 + 0.08 * i, gain=-11, rate=1 + 0.1 * i)
cue(2357, b(8), gain=-8)
cue(2568, b(9), gain=-4); cue(2364, b(9) + 0.01, gain=-11)
# --- RESEAUX ---
cue(1492, b(10), "peak", gain=-6)
cue(2925, b(11), gain=-8)
for i in range(1, 12):  # ticks du compteur : rythme qui ralentit (power2.out) et hauteur qui monte
    p = i / 12; x = 1 - np.sqrt(1 - p)
    cue(2568, b(11) + 2 * B * x, gain=-14, rate=1 + 0.05 * i)
for k in (11, 12, 13): cue(3005, b(k) + 0.03, gain=-12, rate=1.3)
cue(2354, b(12), gain=-7); cue(2354, b(13), gain=-7, rate=1.12)
cue(1464, b(14), "peak", gain=-8)
# --- CROISSANCE ---
for i, r in enumerate((0.89, 1.0, 1.12, 1.26)): cue(2364, b(14) + i * B / 2, gain=-8, rate=r)
cue(1489, b(16), "peak", gain=-10)
cue(2350, b(16) + 0.2, "peak", gain=-8)
# --- LOCAL (respiration) ---
cue(1490, b(17), "peak", gain=-8)
cue(166, b(18), "peak", gain=-9)
cue(3005, b(19), gain=-12)
cue(2608, b(20), "peak", gain=-7)
# --- FIN ---
cue(1143, b(20), "peak", gain=-3)
cue(1464, b(21), "peak", gain=-12)
cue(2357, b(22), gain=-6)
for k in (24, 25): cue(2568, b(k), gain=-10)

# --- master : limiteur doux, -1 dBFS ---
mix = np.tanh(mix * 1.2) / np.tanh(1.2)
mix /= np.abs(mix).max() / 10 ** (-1 / 20)
pcm = (mix * 32767).astype("<i2")
with wave.open(sys.argv[1], "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
print("ok", sys.argv[1])
