# Génère audio/<id>.mp3 pour chaque question d'écoute, au format de la Partie 2 du TOEIC :
# le narrateur annonce « Number N », un locuteur pose la question, un autre lit les réponses (A), (B), (C),
# avec des pauses comme à l'examen. Voix neuronales Kokoro, accents américain et britannique.
# Prérequis : pip install kokoro-onnx soundfile numpy ; ffmpeg.
# Modèles : https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0 (kokoro-v1.0.onnx, voices-v1.0.bin)
# Usage : python outils/generer_audio.py questions.js audio kokoro-v1.0.onnx voices-v1.0.bin
import re, json, sys, os, subprocess
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro

src, out, model, voices = sys.argv[1:5]
k = Kokoro(model, voices)
items = re.findall(r'\{ id: "(listen(\d+))".*?q: "(.*?)", o: (\[.*?\]), a:', open(src, encoding='utf-8').read())

NARRATOR = ('af_bella', 'en-us')
# (voix de la question, voix des réponses, accent) : on alterne comme à l'examen.
PAIRS = [('am_michael', 'af_heart', 'en-us'), ('bf_emma', 'bm_george', 'en-gb'),
         ('af_heart', 'am_fenrir', 'en-us'), ('bm_george', 'bf_isabella', 'en-gb')]
LETTERS = ['Ay.', 'Bee.', 'See.']

def say(text, voice, lang, speed=1.0):
    s, sr = k.create(text, voice=voice, speed=speed, lang=lang)
    return s, sr

def silence(sec, sr=24000):
    return np.zeros(int(sr * sec), dtype='float32')

for i, (qid, num, q, opts) in enumerate(items):
    opts = json.loads(opts)
    qv, av, lang = PAIRS[i % len(PAIRS)]
    parts = [silence(0.4)]
    s, sr = say(f'Number {num}.', *NARRATOR); parts += [s, silence(0.8)]
    s, _ = say(q, qv, lang); parts += [s, silence(1.3)]
    for L, o in zip(LETTERS, opts):
        s, _ = say(L, av, lang); parts += [s, silence(0.35)]
        s, _ = say(o, av, lang); parts += [s, silence(1.0)]
    parts.append(silence(0.5))
    wav = np.concatenate(parts).astype('float32')
    tmp = os.path.join(out, qid + '.wav')
    sf.write(tmp, wav, sr)
    # Normalisation du volume (comme un enregistrement studio) puis MP3 mono 96 kb/s.
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', tmp,
                    '-af', 'highpass=f=70,loudnorm=I=-16:TP=-1.5:LRA=11', '-ar', '24000', '-ac', '1',
                    '-b:a', '96k', os.path.join(out, qid + '.mp3')], check=True)
    os.remove(tmp)
    print(qid, qv, av, round(len(wav) / sr, 1), 's')
