# temps de chaque mot de la voix (reconnaissance vocale) -> vo/mots.json.  usage : mots.py fichier.wav
import whisper,sys,json,os
r=whisper.load_model('small').transcribe(sys.argv[1],language='fr',word_timestamps=True,fp16=False)
w=[[x['word'].strip(),round(float(x['start']),2),round(float(x['end']),2),round(float(x['probability']),2)] for s in r['segments'] for x in s['words']]
json.dump(w,open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'vo/mots.json'),'w'),ensure_ascii=False);print(' '.join(f'{a}[{b}]' for a,b,*_ in w))
