import json,subprocess,base64,sys
T="San Pedro ! Votre prochain look est ici. Mesdames, des robes qui font tourner les têtes. Messieurs, du polo chic à l'ensemble complet : vous entrez simple, vous sortez patron ! Christ Boutique, pour toute la famille. Écrivez-nous sur WhatsApp !"
V={"sarah":"EXAVITQu4vr4xnSDxMaL","george":"JBFqnCBsd6RMkjVDRZzb"}
for n,v in V.items():
    b={"text":T,"model_id":"eleven_multilingual_v2","voice_settings":{"stability":0.4,"similarity_boost":0.8,"style":0.35,"use_speaker_boost":True,"speed":1.05}}
    open("b.json","w").write(json.dumps(b))
    r=subprocess.run(["curl","-s","-m","90","-X","POST",f"https://api.elevenlabs.io/v1/text-to-speech/{v}/with-timestamps?output_format=mp3_44100_128","-H","Content-Type: application/json","--data","@b.json"],capture_output=True).stdout
    try: d=json.loads(r)
    except Exception: print(n,"non-JSON",r[:300]); continue
    if "audio_base64" not in d: print(n,json.dumps(d)[:400]); continue
    open(n+".mp3","wb").write(base64.b64decode(d["audio_base64"])); a=d["alignment"]; json.dump(a,open(n+".json","w"))
    s="".join(a["characters"]); print(n,"fin",a["character_end_times_seconds"][-1])
    for w in ("San Pedro","Mesdames","Messieurs","vous entrez","Christ","Écrivez"): print("  ",w,a["character_start_times_seconds"][s.index(w)])
