# usage: mix.sh voix musique video sortie
ffmpeg -loglevel error -y -i "$3" -i "$1" -i "$2" -filter_complex "
[1:a]aresample=44100,aformat=channel_layouts=stereo,highpass=f=80,acompressor=threshold=-20dB:ratio=3:attack=5:release=120,loudnorm=I=-15:TP=-2:LRA=7,aresample=44100,adelay=80|80,apad,atrim=0:15,asplit=2[v][k];
[2:a]aresample=44100,volume=-5dB[m];
[m][k]sidechaincompress=threshold=0.03:ratio=6:attack=15:release=250[d];
[d][v]amix=inputs=2:normalize=0,alimiter=limit=0.84:level=false,atrim=0:15[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -ar 44100 -t 15 -movflags +faststart "$4"
