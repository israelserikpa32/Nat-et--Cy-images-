import json,base64,subprocess,sys
L=['Des vêtements pour elle, et pour lui !','Bienvenue chez Esther Shop, un style de vie.','Pour elle : des robes longues, des robes chic, et du beau pagne.','Pour lui : le costume, le boubou, et la belle broderie.','Au travail, comme à la fête !','Appelez le zéro sept, quarante-huit, soixante et onze, trente-quatre, onze, et passez à la boutique !']
V=sys.argv[1];P=sys.argv[2]
for i,t in enumerate(L,1):
    b=json.dumps({"text":t,"model_id":"eleven_multilingual_v2","previous_text":L[i-2] if i>1 else None,"voice_settings":{"stability":.35,"similarity_boost":.8,"style":.45,"speed":1.08}})
    r=subprocess.run(['curl','-sS','-m','60','-X','POST',f'https://api.elevenlabs.io/v1/text-to-speech/{V}/with-timestamps','-H','Content-Type: application/json','-d',b],capture_output=True,text=True).stdout
    try:d=json.loads(r);open(f'vo/{P}{i}.mp3','wb').write(base64.b64decode(d['audio_base64']))
    except Exception: print(i,r[:300]);continue
    a=d['alignment'];ch=a['characters'];st=a['character_start_times_seconds'];en=a['character_end_times_seconds']
    w=[];cur='';s0=0
    for c,s,e in zip(ch,st,en):
        if c==' ':
            if cur:w.append((cur,round(s0,2)));cur=''
        else:
            if not cur:s0=s
            cur+=c
    w.append((cur,round(s0,2)));json.dump(w,open(f'vo/{P}{i}.json','w'));print(i,round(en[-1],2),w)
