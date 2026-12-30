"""Bande son synthetisee (aucun sample externe, donc aucun probleme de droits).
Les temps reprennent ceux de la timeline GSAP de index.html.
Usage : python3 soundtrack.py out.wav
"""
import sys, wave
import numpy as np

SR, DUR = 44100, 15.0
N = int(SR * DUR)
rng = np.random.default_rng(3)
mix = np.zeros((N, 2))


def t_axis(d):
    return np.arange(int(SR * d)) / SR


def lowpass(x, cutoff):
    a = np.exp(-2 * np.pi * np.asarray(cutoff) / SR)
    a = np.broadcast_to(a, x.shape)
    y = np.empty_like(x); prev = 0.0
    for i in range(len(x)):
        prev = (1 - a[i]) * x[i] + a[i] * prev
        y[i] = prev
    return y


def add(sig, at, gain=1.0, pan=0.0):
    i = int(at * SR); j = min(N, i + len(sig))
    if j <= i: return
    l, r = np.sqrt((1 - pan) / 2), np.sqrt((1 + pan) / 2)
    mix[i:j, 0] += sig[: j - i] * gain * l
    mix[i:j, 1] += sig[: j - i] * gain * r


def whoosh(d, rev=False):
    t = t_axis(d); n = rng.standard_normal(len(t))
    env = np.sin(np.pi * t / d) ** 2 if not rev else (t / d) ** 2.5
    cut = 300 + 5000 * np.sin(np.pi * t / d) if not rev else 300 + 6000 * (t / d) ** 2
    return lowpass(n, cut) * env


def kick(d=0.35, f0=120, f1=42):
    t = t_axis(d); f = f1 + (f0 - f1) * np.exp(-t * 28)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 9)


def hat(d=0.06):
    t = t_axis(d); n = rng.standard_normal(len(t))
    return (n - lowpass(n, 7000)) * np.exp(-t * 70)


def clink(f=2600):
    t = t_axis(0.6)
    s = sum(np.sin(2 * np.pi * f * k * t) * np.exp(-t * (9 + 6 * k)) / k for k in (1, 2.76, 5.4))
    click = rng.standard_normal(len(t)) * np.exp(-t * 400)
    return s * 0.6 + click * 0.3


def pop():
    t = t_axis(0.25)
    body = np.sin(2 * np.pi * (900 * np.exp(-t * 30) + 180) * t) * np.exp(-t * 35)
    return body + rng.standard_normal(len(t)) * np.exp(-t * 120) * 0.7


def fizz(d):
    t = t_axis(d); s = np.zeros(len(t))
    for k in rng.integers(0, len(t), int(900 * d)):
        L = min(200, len(t) - k); s[k:k + L] += rng.standard_normal(L) * np.exp(-np.arange(L) / 25) * rng.uniform(.2, 1)
    s = s - lowpass(s, 2500)
    return s * np.exp(-t * 1.4)


def impact(d=1.6):
    t = t_axis(d); f = 38 + 90 * np.exp(-t * 14)
    sub = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 2.2)
    n = lowpass(rng.standard_normal(len(t)), 1800) * np.exp(-t * 7)
    return sub + n * 0.8


def riser(d):
    t = t_axis(d); f = 180 * (1 + 3 * (t / d) ** 2)
    tone = np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.35
    n = lowpass(rng.standard_normal(len(t)), 400 + 6000 * (t / d) ** 2) * 0.8
    return (tone + n) * (t / d) ** 2


def shimmer(d=1.0):
    t = t_axis(d)
    return sum(np.sin(2 * np.pi * f * t) for f in (2093, 2637, 3136, 4186)) * np.exp(-t * 4) * (1 - np.exp(-t * 60)) / 4


# S1 chaleur : nappe grave + air chaud
t = t_axis(2.9)
drone = (np.sin(2 * np.pi * 55 * t) + 0.5 * np.sin(2 * np.pi * 82.4 * t)) * np.minimum(1, t / 0.8)
add(drone + lowpass(rng.standard_normal(len(t)), 500) * 0.6, 0.0, 0.25)
add(whoosh(0.55, rev=True), 2.32, 0.9)
add(impact(0.9), 2.85, 0.6)

# rythme 120 BPM de 2.85 a 12.2
beat = 0.5
for k in range(int((12.2 - 2.85) / beat)):
    tb = 2.85 + k * beat
    add(kick(), tb, 0.55)
    add(hat(), tb + beat / 2, 0.18, pan=0.3)
    if k % 2 == 1: add(hat(0.12), tb, 0.12, pan=-0.3)

# S2 fraicheur
add(whoosh(0.6), 2.9, 0.6)
for i, (at, f) in enumerate([(3.97, 2600), (4.12, 3100), (4.27, 2300), (4.42, 2900)]):
    add(clink(f), at, 0.35, pan=[-.6, .6, -.8, .8][i])
add(shimmer(0.8), 4.7, 0.25)
add(whoosh(0.35), 5.0, 0.3)
add(pop(), 5.4, 0.9)
add(fizz(2.5), 5.42, 0.9)

# S3 gout
add(whoosh(1.0), 5.95, 0.7)
add(lowpass(rng.standard_normal(int(SR * 1.2)), 250) * np.hanning(int(SR * 1.2)), 6.0, 1.2)
add(fizz(3.4), 6.3, 0.5)
add(kick(0.3, 200, 80), 6.95, 0.4)
add(pop(), 7.55, 0.6)
add(impact(0.5), 8.25, 0.5)

# S4 design
add(whoosh(0.5), 9.2, 0.9)
add(riser(2.4), 9.7, 0.45)
add(shimmer(1.2), 11.5, 0.45)

# S5 logo
add(whoosh(0.45, rev=True), 12.2, 0.9)
add(impact(2.2), 12.65, 1.0)
add(shimmer(1.6), 12.68, 0.35)
add(whoosh(0.5), 12.95, 0.35)
for at in (13.35, 13.63, 13.91):
    add(pop(), at, 0.35)

# master : fondu de fin + normalisation a -1 dBFS
fade = int(SR * 0.6); mix[-fade:] *= np.linspace(1, 0, fade)[:, None]
mix /= np.abs(mix).max() / 10 ** (-1 / 20)
pcm = (mix * 32767).astype("<i2")
with wave.open(sys.argv[1], "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
print("ok", sys.argv[1])
