# Génère audio/<id>.mp3 pour chaque question d'écoute avec Kokoro (pip install kokoro-onnx soundfile ; ffmpeg requis).
# Modèles : https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0
# Usage : python outils/generer_audio.py questions.js audio kokoro-v1.0.int8.onnx voices-v1.0.bin
import re, json, sys, numpy as np, soundfile as sf, subprocess
from kokoro_onnx import Kokoro
src = open(sys.argv[1]).read()
out = sys.argv[2]
k = Kokoro(sys.argv[3], sys.argv[4])  # kokoro-v1.0.int8.onnx, voices-v1.0.bin
items = re.findall(r'\{ id: "(listen\d+)".*?q: "(.*?)", o: (\[.*?\]), a:', src)
pairs = [('af_heart','am_michael','en-us'),('bm_george','bf_emma','en-gb'),('am_michael','af_heart','en-us'),('bf_emma','bm_george','en-gb')]
def say(text, voice, lang):
    s, sr = k.create(text, voice=voice, speed=0.95, lang=lang); return s, sr
for i,(qid,q,opts) in enumerate(items):
    opts = json.loads(opts); qv, av, lang = pairs[i % len(pairs)]
    parts = []; sr = 24000
    s, sr = say(q, qv, lang); parts += [s, np.zeros(int(sr*1.2))]
    for L,o in zip('ABC', opts):
        s,_ = say({'A':'Ay.','B':'Bee.','C':'See.'}[L], av, lang); parts += [s, np.zeros(int(sr*0.25))]
        s,_ = say(o, av, lang); parts += [s, np.zeros(int(sr*0.9))]
    wav = np.concatenate(parts).astype('float32')
    sf.write(f'{out}/{qid}.wav', wav, sr)
    subprocess.run(['ffmpeg','-loglevel','error','-y','-i',f'{out}/{qid}.wav','-ac','1','-b:a','64k',f'{out}/{qid}.mp3'], check=True)
    import os; os.remove(f'{out}/{qid}.wav')
    print(qid, qv, av, round(len(wav)/sr,1),'s')
