import json,subprocess,base64,sys
from concurrent.futures import ThreadPoolExecutor as TP
T="Voilà pourquoi vos murs perdent leur couleur ! Soleil, pluie, humidité : rien ne les épargne. Et vous devez repeindre... encore ! Une belle façade, ça se remarque ! Tout part de la peinture. Chez Neuce, il y a une peinture pour chaque mur ! De l'intérieur, à la façade. Peinture cent pour cent acrylique ! Votre chantier est prêt à démarrer ? Donnez-lui de la couleur ! Neuce, le futur de la peinture. Appelez-nous !"
T3="[confident] Voilà pourquoi vos murs perdent leur couleur ! Soleil, pluie, humidité : rien ne les épargne. [sighs] Et vous devez repeindre... encore ! [excited] Une belle façade, ça se remarque ! Tout part de la peinture. Chez Neuce, il y a une peinture pour CHAQUE mur ! De l'intérieur, à la façade. Peinture cent pour cent acrylique ! [curious] Votre chantier est prêt à démarrer ? [excited] Donnez-lui de la couleur ! Neuce, le futur de la peinture. Appelez-nous !".replace("Neuce","Neusse")
J=[("take1","TX3LPaxmHKxFdv7VOQHJ",1),("take2","TX3LPaxmHKxFdv7VOQHJ",1)]
def go(j):
    n,v,k=j
    b={"text":T3,"model_id":"eleven_v3","language_code":"fr","voice_settings":{"stability":0.0,"similarity_boost":0.8}} if k else {"text":T,"model_id":"eleven_multilingual_v2","voice_settings":{"stability":0.3,"similarity_boost":0.8,"style":0.6,"use_speaker_boost":True,"speed":1.08}}
    r=subprocess.run(["curl","-sS","-m","110","-X","POST",f"https://api.elevenlabs.io/v1/text-to-speech/{v}/with-timestamps?output_format=mp3_44100_128","-H","Content-Type: application/json","--data",json.dumps(b)],capture_output=True)
    try:d=json.loads(r.stdout)
    except Exception:return n,r.stdout[:200],r.stderr[:200]
    if "audio_base64" not in d:return n,str(d)[:300]
    open(n+".mp3","wb").write(base64.b64decode(d["audio_base64"]));json.dump(d["alignment"],open(n+".json","w"));return n,"ok",d["alignment"]["character_end_times_seconds"][-1]
print(*TP(4).map(go,J),sep="\n")
