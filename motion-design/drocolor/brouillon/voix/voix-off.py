# Voix off ElevenLabs (clé injectée par le secret réseau de l'environnement). usage : python3 voix-off.py
import json, subprocess, base64, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
PHRASES = [
    "Vos murs sont fatigués ?",
    "On change tout !",
    "Drocolor est là, à San-Pédro !",
    "Des peintures, dedans comme dehors !",
    "Des revêtements qui ont du style !",
    "Et tout le matériel pour bien peindre !",
    "Vous hésitez sur la couleur ? On vous conseille !",
    "Rue de la République, en face du Centre de transfusion sanguine.",
    "C'est ici !",
    "Passez nous voir ! Vos produits préférés, près de chez vous !",
]
texte = "[excited] " + " ".join(PHRASES)
corps = {"text": texte, "model_id": "eleven_v3", "language_code": "fr",
         "voice_settings": {"stability": 0.0, "similarity_boost": 0.8}}
for nom in ("prise1", "prise2"):
    r = subprocess.run(["curl", "-sS", "-m", "110", "-X", "POST",
        "https://api.elevenlabs.io/v1/text-to-speech/TX3LPaxmHKxFdv7VOQHJ/with-timestamps?output_format=mp3_44100_128",
        "-H", "Content-Type: application/json", "--data", json.dumps(corps)], capture_output=True, text=True)
    d = json.loads(r.stdout)
    if "audio_base64" not in d:
        raise SystemExit(str(d)[:400])
    open(nom + ".mp3", "wb").write(base64.b64decode(d["audio_base64"]))
    a = d["alignment"]
    t = "".join(a["characters"]); i = 0; bornes = []
    for p in PHRASES:
        i = t.index(p, i)
        bornes.append((a["character_start_times_seconds"][i], a["character_end_times_seconds"][i + len(p) - 1]))
        i += len(p)
    json.dump(bornes, open(nom + ".json", "w"))
    print(nom, [round(f - d_, 2) for d_, f in bornes])
