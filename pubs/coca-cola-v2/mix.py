"""Mixage de la bande son v2 : musique Mixkit + SFX Mixkit cales sur la grille (drop 2.0 s, 117 BPM).
Usage : python3 mix.py out.wav
Chaque cue : (fichier, temps cible, mode d'alignement, gain dB, duree max ou None)
  mode "onset" : l'attaque du son tombe sur le temps cible
  mode "peak"  : le pic du son tombe sur le temps cible (whooshes, risers)
"""
import sys, json, subprocess, wave
import numpy as np

SR, DUR = 44100, 15.0
N = int(SR * DUR)
D, B = 2.0, 60 / 117
b = lambda k: D + k * B
here = __file__.rsplit("/", 1)[0] or "."
meta = json.load(open(f"{here}/assets/sfx/meta.json"))


def load(path):
    raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", path, "-ac", "2", "-ar", str(SR), "-f", "f32le", "-"],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, "<f4").reshape(-1, 2).astype(np.float64)


mix = np.zeros((N, 2))


def place(x, start, gain_db, maxdur=None):
    if maxdur:
        x = x[: int(maxdur * SR)].copy()
        f = min(len(x), int(0.15 * SR)); x[-f:] *= np.linspace(1, 0, f)[:, None]
    i = int(round(start * SR))
    if i < 0: x, i = x[-i:], 0
    j = min(N, i + len(x))
    if j > i: mix[i:j] += x[: j - i] * 10 ** (gain_db / 20)


def cue(sid, t, mode="onset", gain=-6, maxdur=None):
    m = meta[str(sid)]
    place(load(f"{here}/assets/sfx/{sid}.mp3"), t - m[mode], gain, maxdur)


# musique (deja coupee pour que le drop tombe a 2.0 s)
music = load(f"{here}/assets/music/odd-beats-01-cut.mp3")[:N]
fo = int(0.6 * SR); music[N - fo:] *= np.linspace(1, 0, fo)[:, None]
place(music, 0, -5)

# INTRO
cue(2568, 0.12, gain=-8)
cue(3120, 0.45, gain=-10)
cue(2950, 1.02, gain=-8, maxdur=0.9)
cue(1031, 1.10, gain=-7); cue(1031, 1.55, gain=-9)
cue(790, D - 0.02, "peak", gain=-7)
# DROP + formes
cue(116, D - 0.02, gain=-3)
cue(2908, D, gain=-3, maxdur=2.2)
for k, sid in zip((1, 2, 3), (3115, 1492, 1490)):
    cue(sid, b(k) - 0.02, "peak", gain=-6)
    cue(3005, b(k) + 0.04, gain=-11)
# FRAICHEUR
cue(2834, b(4), gain=-4)
cue(772, b(4), "peak", gain=-8)
cue(166, b(5), "peak", gain=-7); cue(2364, b(5) + 0.02, gain=-8)
# GOUT
for k in (6, 7):
    cue(3005, b(k), gain=-5); cue(166, b(k), "peak", gain=-10)
# COLONNES
cue(3120, b(8), gain=-7)
cue(2833, b(8), gain=-12, maxdur=2.0)
for i in range(4): cue(2568, b(9) + 0.04 * i + 0.1, gain=-11)
# BULLES + BOUTEILLE
cue(1492, b(10), "peak", gain=-7)
cue(3181, b(10), gain=-14, maxdur=3.0)
cue(2350, b(12) + 0.1, "peak", gain=-7)
cue(2364, b(14), gain=-9)
cue(790, b(16) - 0.02, "peak", gain=-8)
# BANDES
for k, sid in zip((16, 17, 18), (3115, 1490, 166)):
    cue(sid, b(k) - 0.02, "peak", gain=-6)
cue(2836, b(18) + 0.12, gain=-5)
cue(2951, b(19), gain=-9)
# FIN
cue(3005, b(20), gain=-9)
cue(1143, b(21), "peak", gain=-3)
cue(2350, b(22), "peak", gain=-9)

# master : limiteur doux + normalisation -1 dBFS
mix = np.tanh(mix * 1.2) / np.tanh(1.2)
mix /= np.abs(mix).max() / 10 ** (-1 / 20)
pcm = (mix * 32767).astype("<i2")
with wave.open(sys.argv[1], "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
print("ok", sys.argv[1])
