from sfx.synth import pop, whoosh

TIMELINE = "timeline.json"
OUT = "public/sfx.wav"


def score(mix, tl):
    s1 = tl["s1"]
    mix.put(s1["word1"], whoosh(0.4, 500, 2400, peak=0.45), 0.2)
    mix.put(s1["word2"] + 0.2, pop(900, 400), 0.3)
