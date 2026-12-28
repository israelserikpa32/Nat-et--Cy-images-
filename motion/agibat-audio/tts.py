# Voix d'une seule traite.  usage : tts.py nom id_voix modele stabilité
import json,base64,subprocess,sys
T="Dites-moi… votre maison, votre terrain, votre chantier : vous avez vraiment le temps de tout suivre ? Chez Agibat, on s'en charge ! Votre maison ou votre résidence, on la gère. Les papiers de votre terrain, on les suit. Vous voulez acheter, vendre ou louer ? Venez, on en parle ! Et cette construction que vous repoussez depuis longtemps ? Réhabilitation, aménagement, construction : on s'y met ! Alors n'attendez plus, appelez Agibat. Les deux numéros sont là, sous vos yeux !"
n,v,m,st=sys.argv[1:5]
S={"stability":float(st),"similarity_boost":.8}
if m!='eleven_v3': S.update(style=.35,use_speaker_boost=True)
b={"text":T,"model_id":m,"voice_settings":S}
if m=='eleven_v3': b["language_code"]="fr"
r=subprocess.run(['curl','-sS','-m','120','-X','POST',f'https://api.elevenlabs.io/v1/text-to-speech/{v}/with-timestamps','-H','Content-Type: application/json','-d',json.dumps(b)],capture_output=True,text=True).stdout
try:d=json.loads(r);open(f'agibat-audio/vo/{n}.mp3','wb').write(base64.b64decode(d['audio_base64']))
except Exception:print(n,r[:300]);sys.exit()
a=d['alignment'];json.dump([a['characters'],a['character_start_times_seconds'],a['character_end_times_seconds']],open(f'agibat-audio/vo/{n}.json','w'))
print(n,'durée',round(a['character_end_times_seconds'][-1],2))
