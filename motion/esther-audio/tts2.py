# Voix d'une seule traite : tout le texte part en un seul envoi, sans coupe.  usage : tts2.py nom id_voix modele vitesse
import json,base64,subprocess,sys
T="Des vêtements pour elle et pour lui, c'est chez Esther Shop, un style de vie ! Pour elle, on a des robes longues, des robes chic et du beau pagne, et pour lui, des costumes, des boubous et de belles broderies. Au travail comme à la fête, vous serez toujours élégants ! Alors appelez-nous au zéro sept, quarante-huit, soixante et onze, trente-quatre, onze, et passez à la boutique, on vous attend !"
n,v,m,sp=sys.argv[1:5]
S={"stability":.5,"similarity_boost":.8} if m=='eleven_v3' else {"stability":.35,"similarity_boost":.8,"style":.35,"use_speaker_boost":True,"speed":float(sp)}
b=json.dumps({"text":T,"model_id":m,"language_code":"fr","voice_settings":S} if m=='eleven_v3' else {"text":T,"model_id":m,"voice_settings":S})
r=subprocess.run(['curl','-sS','-m','90','-X','POST',f'https://api.elevenlabs.io/v1/text-to-speech/{v}/with-timestamps','-H','Content-Type: application/json','-d',b],capture_output=True,text=True).stdout
try:d=json.loads(r);open(f'esther-audio/vo2/{n}.mp3','wb').write(base64.b64decode(d['audio_base64']))
except Exception:print(n,r[:250]);sys.exit()
a=d['alignment'];json.dump([a['characters'],a['character_start_times_seconds'],a['character_end_times_seconds']],open(f'esther-audio/vo2/{n}.json','w'))
print(n,'durée',round(a['character_end_times_seconds'][-1],2))
