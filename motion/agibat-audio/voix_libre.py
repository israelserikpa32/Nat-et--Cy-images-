import sherpa_onnx as s,soundfile as sf,numpy as np,sys,librosa
d='sherpa-onnx-supertonic-3-tts-int8-2026-05-11/'
c=s.OfflineTtsConfig(model=s.OfflineTtsModelConfig(supertonic=s.OfflineTtsSupertonicModelConfig(d+'duration_predictor.int8.onnx',d+'text_encoder.int8.onnx',d+'vector_estimator.int8.onnx',d+'vocoder.int8.onnx',d+'tts.json',d+'unicode_indexer.bin',d+'voice.bin'),num_threads=4),max_num_sentences=1)
t=s.OfflineTts(c);print(t.sample_rate,t.num_speakers)
T="Dites-moi, votre maison, votre terrain, votre chantier, vous avez vraiment le temps de tout suivre ? Chez Agibatte, on s'en charge ! Votre maison ou votre résidence, on la gère. Les papiers de votre terrain, on les suit. Vous voulez acheter, vendre ou louer ? Venez, on en parle ! Et cette construction que vous repoussez depuis longtemps ? Réhabilitation, aménagement, construction, on s'y met ! Alors n'attendez plus, appelez Agibatte ! Les deux numéros sont là, sous vos yeux."
for i in [6]:
    g=s.GenerationConfig();g.sid=i;g.num_steps=24;g.speed=1.2;g.extra={'lang':'fr'}
    a=t.generate(T,g);y=np.array(a.samples);sf.write(f'final.wav',y,a.sample_rate)
    z=librosa.resample(y,orig_sr=a.sample_rate,target_sr=16000);f=librosa.yin(z,fmin=70,fmax=450,sr=16000);r=librosa.feature.rms(y=z,frame_length=2048,hop_length=512)[0][:len(f)];f=f[:len(r)][r>r.max()*.15]
    print(i,'durée',round(len(y)/a.sample_rate,1),'hauteur',round(np.median(f)),'variation (demi-tons)',round(np.std(12*np.log2(f/np.median(f))),2),flush=True)
