"""Bande son : voix off ElevenLabs, musique et bruitages Mixkit.
usage : python3 mix.py son/bande.wav"""
import subprocess, sys, wave, pathlib, numpy as np
H = pathlib.Path(__file__).resolve().parent / 'son'
SR, DUREE = 44100, 30.0
L = int(SR * DUREE)
def lire(f):
    return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', str(H / f), '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'],
                                        capture_output=True, check=True).stdout, np.float32).reshape(-1, 2).copy()
fx = np.zeros((L, 2))
def S(num, t, gain, apres=1.4, avant=.9):
    """pose le bruitage pour que son pic tombe à l'instant t."""
    x = lire(f'sfx-{num}.mp3')
    e = np.convolve(np.abs(x).mean(1), np.ones(400) / 400, 'same'); k = int(e.argmax())
    x /= np.abs(x).max() + 1e-9
    i0 = max(0, k - int(avant * SR), k - int(t * SR))
    x = x[i0:k + int(apres * SR)].copy()
    n = min(len(x), int(.2 * SR)); x[-n:] *= np.linspace(1, 0, n)[:, None]
    x[:200] *= np.linspace(0, 1, 200)[:, None][:len(x)]
    q = max(0, int(t * SR) - (k - i0)); x = x[:L - q]
    fx[q:q + len(x)] += x * gain

# plan 1 : accroche
S(2902, .03, .9, 1.2, .03); S(2958, .08, .45, 1.6, .06); S(2182, .58, .7); S(788, .98, .75, 1.2, .5)
# plan 2 : rouleau
S(1490, 2.5, .55)
for t in (2.78, 3.20, 3.62): S(166, t, .5, .5); S(1311, t + .12, .28, .6, .2)
S(2150, 4.05, .6); S(1143, 4.33, .65, 1.0); S(2884, 4.36, .35)
# plan 3 : logo
S(1492, 5.0, .55); S(772, 5.42, .75); S(2182, 6.12, .6); S(1143, 6.55, .55, 1.0, .4); S(2352, 5.6, .18, 1.2, .4)
# plan 4 : pots
S(3115, 7.5, .6)
for t in (7.95, 8.28, 8.60): S(3158, t, .4, .6, .1); S(754, t + .01, .6, .6)
S(2364, 7.92, .5)
# plan 5 : revêtements
S(1489, 10.0, .55, 1.0); S(166, 10.18, .35, .5); S(1485, 10.62, .65); S(166, 11.3, .4, .6); S(2358, 11.77, .5)
# plan 6 : matériel
S(3115, 12.5, .6); S(2150, 12.82, .55); S(2364, 13.12, .45)
S(835, 13.05, .55, .7, .1); S(2857, 13.23, .4, .5, .1); S(1124, 13.41, .7); S(2858, 13.62, .45, .6, .1)
# plan 7 : nuancier
S(1490, 15.0, .55)
for k in range(9): S(1124, 15.2 + k * .055, .42, .12, .05)
S(2364, 15.32, .5); S(2150, 16.5, .55); S(788, 16.82, .6, 1.0, .4); S(166, 17.2, .5, .5); S(937, 17.45, .3, 1.2)
# plan 8 : carte
S(1492, 18.0, .6); S(2364, 18.55, .5)
for t in (19.25, 19.5, 19.75): S(3005, t, .6)
S(1465, 20.25, .65, .4, 1.4); S(788, 20.36, .85, 1.6, .2); S(938, 21.05, .3, 1.2)
# plan 9 : façade
S(166, 22.5, .6); S(1430, 22.8, .9); S(2150, 22.82, .6); S(2884, 22.86, .35); S(1143, 23.45, .65, 1.0); S(2182, 23.55, .45)
S(2364, 23.9, .4); S(2364, 24.1, .4)
# plan 10 : appel
S(1492, 25.0, .6); S(772, 25.36, .75); S(2364, 25.65, .4); S(2364, 25.95, .4)
S(1489, 26.2, .4, .5, .3); S(2357, 26.33, .7); S(2357, 26.6, .7); S(1124, 26.8, .6); S(1124, 26.95, .6)
S(2358, 27.5, .5); S(2358, 27.75, .5); S(2902, 28.5, .65, 1.5, .5); S(937, 29.0, .25, 1.0)

# musique : « Banjo Man in Africa » (120 BPM), calée pour que chaque changement de plan tombe sur un temps
x = lire('musique-822-banjo-man-in-africa.mp3')
i = int(16.105 * SR); mus = x[i:i + L].copy()
mus /= np.sqrt((mus ** 2).mean()) + 1e-9
mus *= .13
t = np.arange(L) / SR
# la musique plie un court instant sous les gros impacts
pli = np.ones(L)
for a in (.03, .98, 5.42, 20.36, 28.5):
    pli *= 1 - .45 * np.where(t >= a, np.exp(-(t - a) / .25), 0)
# voix off (prise 2 ElevenLabs) : une phrase par plan
COUPES = [0, 1.37, 2.48, 4.78, 6.81, 8.83, 11.40, 14.40, 17.90, 18.80, 22.2]
DEBUTS = [.05, 2.56, 5.08, 7.56, 10.06, 12.54, 15.10, 18.15, 22.75, 25.15]
FINS   = [2.5, 5.0, 7.5, 10.0, 12.5, 15.0, 18.0, 22.5, 25.0, 29.6]
def phrase(a, b, tempo=1.0):
    f = ('silenceremove=start_periods=1:start_threshold=-38dB,areverse,'
         'silenceremove=start_periods=1:start_threshold=-38dB,areverse,'
         f'atempo={tempo:.3f},highpass=f=80,acompressor=threshold=-18dB:ratio=3:attack=5:release=80:makeup=2')
    return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(a), '-to', str(b), '-i', str(H.parent / 'voix' / 'prise2.mp3'),
        '-af', f, '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32).reshape(-1, 2).copy()
vo = np.zeros((L, 2))
for n, (a, b, d, fin) in enumerate(zip(COUPES, COUPES[1:], DEBUTS, FINS)):
    v = phrase(a, b); tempo = max(1.0, len(v) / SR / (fin - d - .05))
    if tempo > 1: v = phrase(a, b, tempo)
    v /= np.sqrt((v ** 2).mean()) + 1e-9
    q = int(d * SR); v = v[:L - q]; vo[q:q + len(v)] += v * .17
    print(f'phrase {n + 1} : {d:.2f} -> {d + len(v) / SR:.2f} s, tempo {tempo:.2f}')
present = np.convolve((np.abs(vo).mean(1) > .02).astype(float), np.ones(int(.25 * SR)) / int(.25 * SR), 'same').clip(0, 1)
o = (mus * pli[:, None] * (1 - .55 * present)[:, None] + fx * .42 * (1 - .35 * present)[:, None] + vo)
o *= np.interp(t, [0, .002, 29.6, 30], [0, 1, 1, 0])[:, None]
o = np.tanh(o * 1.15)
brut = str(H / 'brut.wav')
w = wave.open(brut, 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((o * .95 * 32767).astype(np.int16).tobytes()); w.close()
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', brut, '-af', 'loudnorm=I=-14:TP=-1.5:LRA=8', '-ar', str(SR), sys.argv[1]], check=True)
