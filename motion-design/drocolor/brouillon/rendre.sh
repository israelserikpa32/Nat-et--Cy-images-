#!/bin/sh
# usage : PYTHON=/chemin/python-avec-bpy sh rendre.sh 1 3 5 ...   (reprend là où il s'est arrêté)
cd "$(dirname "$0")"
for p in "$@"; do ${PYTHON:-python3} scene.py $p --echantillons 10 > travail/rendu_$p.log 2>&1; echo "plan $p : $(ls travail/rendu$(printf %02d $p) | wc -l) images"; grep -A8 Traceback travail/rendu_$p.log; done
