import json,urllib.request,base64
lines=["Sept heures douze. L'entretien est à huit heures.",
"Trop serré. Trop vieux.",
"Une armoire pleine... et rien à mettre !",
"Christ Boutique.",
"Des tenues de ville prêtes à porter.",
"Au bureau, en rendez-vous, en sortie.",
"Écris STYLE sur WhatsApp !"]
for i,t in enumerate(lines):
    req=urllib.request.Request("https://api.elevenlabs.io/v1/text-to-speech/EXAVITQu4vr4xnSDxMaL?output_format=mp3_44100_128",
      data=json.dumps({"text":t,"model_id":"eleven_multilingual_v2","voice_settings":{"stability":0.4,"similarity_boost":0.75,"style":0.3}}).encode(),
      headers={"xi-api-key":"dummy","Content-Type":"application/json"})
    try: open(f"l{i}.mp3","wb").write(urllib.request.urlopen(req,timeout=60).read())
    except urllib.error.HTTPError as e: print(e.code,e.read()[:300]); break
