"""Assemblage final : python3 render.py [--brouillon] [sortie.mp4]
--brouillon : remplace les scenes pas encore codees par un fond creme (test)."""
import importlib, os, subprocess, sys, tempfile, wave
import numpy as np
import common as c

DUR, SR, VOICE_OFFSET = 15.0, 44100, 0.05

def load_scenes(draft):
    scenes, missing = [], []
    for n in range(1, 7):
        try:
            scenes.append(importlib.import_module(f"scene{n}"))
        except ModuleNotFoundError as e:
            if e.name != f"scene{n}": raise
            missing.append(n)
    if missing and not draft:
        sys.exit(f"Scenes manquantes : {missing} (utiliser --brouillon pour un test)")
    return scenes

def video_frame(scenes, t):
    for s in scenes:
        if s.START - 1e-6 <= t < s.END - 1e-6:
            return s.frame(max(0.0, t - s.START))
    return c.finish(c.Image.new("RGB", (c.W, c.H), c.CREAM))

def read_audio(path):
    raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", path, "-f", "f32le", "-ac", "1",
                          "-ar", str(SR), "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).astype(np.float64)

def music():
    """Rythme original synthetise (aucun droit d'auteur tiers), melodie a partir de 3,4 s."""
    a = np.zeros(int(DUR * SR)); rng = np.random.default_rng(1); beat = 60 / 110
    def add(t, sig):
        i = int(t * SR); n = min(len(sig), len(a) - i)
        if n > 0: a[i:i + n] += sig[:n]
    def tone(f, d, decay, amp):
        x = np.arange(int(d * SR)) / SR
        return amp * np.sin(2 * np.pi * f * x) * np.exp(-x * decay) * np.minimum(1, x * 300)
    bass = [110, 110, 146.8, 130.8]
    lead = [440, 554.4, 659.3, 554.4, 587.3, 740, 659.3, 554.4]
    for n in range(int(DUR / beat) + 1):
        t = n * beat
        add(t, tone(60, .25, 18, .8))
        for off in (.5, .75):
            x = np.arange(int(.05 * SR)) / SR
            add(t + off * beat, .09 * np.diff(rng.standard_normal(len(x) + 1)) * np.exp(-x * 90))
        add(t + .5 * beat, tone(bass[(n // 4) % 4], .3, 7, .35))
        if t >= 3.4:
            add(t, tone(lead[n % 8], .35, 9, .16)); add(t + .75 * beat, tone(lead[(n + 3) % 8], .25, 11, .11))
    a *= np.minimum(1, (DUR - np.arange(len(a)) / SR) / 1.0)
    return a / np.abs(a).max()

def soundtrack(path):
    n = int(DUR * SR)
    voice = np.zeros(n); busy = np.zeros(n)
    for s in load_scenes(True):
        num = int(s.__name__[5:])
        v = read_audio(os.path.join(c.ASSETS, "voix", f"{num}.mp3"))
        i = int((s.START + VOICE_OFFSET) * SR); m = min(len(v), n - i)
        voice[i:i + m] += v[:m]
        busy[max(0, i - int(.05 * SR)):i + m] = 1
    # baisse de la musique sous la voix, avec rampes douces
    ramp = int(.12 * SR)
    cs = np.concatenate(([0.0], np.cumsum(np.pad(busy, ramp // 2, mode="edge"))))
    duck = ((cs[ramp:] - cs[:-ramp]) / ramp)[:n]
    if voice.any(): voice *= 0.89 / np.abs(voice).max()
    mix = voice + music() * (0.45 - 0.31 * duck)
    mix *= min(1.0, 0.95 / np.abs(mix).max())
    with wave.open(path, "wb") as f:
        f.setnchannels(1); f.setsampwidth(2); f.setframerate(SR)
        f.writeframes((mix * 32767).astype(np.int16).tobytes())

def main():
    args = [a for a in sys.argv[1:] if a != "--brouillon"]
    scenes = load_scenes("--brouillon" in sys.argv)
    out = args[0] if args else os.path.join(c.ROOT, "le-medinois-v2.mp4")
    with tempfile.TemporaryDirectory() as tmp:
        wav = os.path.join(tmp, "audio.wav"); soundtrack(wav)
        p = subprocess.Popen(
            ["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24",
             "-s", f"{c.W}x{c.H}", "-r", str(c.FPS), "-i", "-", "-i", wav,
             "-c:v", "libx264", "-preset", "slow", "-crf", "22", "-maxrate", "7M", "-bufsize", "14M",
             "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "128k", "-ar", str(SR),
             "-movflags", "+faststart", "-t", str(DUR), out], stdin=subprocess.PIPE)
        for i in range(int(DUR * c.FPS)):
            p.stdin.write(video_frame(scenes, i / c.FPS).tobytes())
        p.stdin.close()
        assert p.wait() == 0
    dur = subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                                   "-of", "csv=p=0", out], text=True).strip()
    print(f"{out} : {dur} s, {os.path.getsize(out) / 1e6:.2f} Mo")

if __name__ == "__main__":
    main()
