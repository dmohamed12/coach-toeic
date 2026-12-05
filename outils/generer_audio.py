# Génère les enregistrements de l'écoute au format du TOEIC, avec les voix neuronales Kokoro
# (accents américain et britannique, volume normalisé, MP3 mono 96 kb/s).
#  - Partie 2 : audio/<id question>.mp3 — « Number N », la question, puis les réponses (A), (B), (C).
#  - Parties 3 et 4 : audio/<id du texte>.mp3 — l'annonce du narrateur, la conversation ou le message,
#    puis la lecture des questions, comme à l'examen.
# Prérequis : pip install kokoro-onnx soundfile numpy ; ffmpeg ; node (pour lire questions.js).
# Modèles : https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0 (kokoro-v1.0.onnx, voices-v1.0.bin)
# Usage : python outils/generer_audio.py questions.js audio kokoro-v1.0.onnx voices-v1.0.bin [ids...]
import json, sys, os, re, subprocess
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro

src, out, model, voices = sys.argv[1:5]
only = set(sys.argv[5:])
# Charge questions.js puis les lots suivants (questions2.js, ...) du même dossier.
files = [os.path.abspath(src)] + sorted(os.path.join(os.path.dirname(os.path.abspath(src)), f)
         for f in os.listdir(os.path.dirname(os.path.abspath(src))) if re.fullmatch(r'questions\d+\.js', f))
dump = subprocess.run(['node', '-e', 'global.window={};process.argv.slice(1).forEach(f=>require(f));'
                       'console.log(JSON.stringify({q:window.TOEIC_QUESTIONS,p:window.TOEIC_PASSAGES}))',
                       *files], capture_output=True, text=True, check=True).stdout
data = json.loads(dump)
k = Kokoro(model, voices)
SR = 24000
NARRATOR = ('af_bella', 'en-us')
VOICES = {'us': {'M': 'am_michael', 'W': 'af_heart', 'lang': 'en-us'},
          'gb': {'M': 'bm_george', 'W': 'bf_emma', 'lang': 'en-gb'}}
PAIRS = [('am_michael', 'af_heart', 'en-us'), ('bf_emma', 'bm_george', 'en-gb'),
         ('af_heart', 'am_fenrir', 'en-us'), ('bm_george', 'bf_isabella', 'en-gb')]
LETTERS = ['Ay.', 'Bee.', 'See.']

def say(text, voice, lang):
    s, _ = k.create(text, voice=voice, speed=1.0, lang=lang)
    return s

def sil(sec):
    return np.zeros(int(SR * sec), dtype='float32')

def save(name, parts):
    wav = np.concatenate(parts).astype('float32')
    tmp = os.path.join(out, name + '.wav')
    sf.write(tmp, wav, SR)
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', tmp,
                    '-af', 'highpass=f=70,loudnorm=I=-16:TP=-1.5:LRA=11', '-ar', str(SR), '-ac', '1',
                    '-b:a', '96k', os.path.join(out, name + '.mp3')], check=True)
    os.remove(tmp)
    print(name, round(len(wav) / SR, 1), 's')

# Partie 2
part2 = [q for q in data['q'] if q.get('l')]
for i, q in enumerate(part2):
    if only and q['id'] not in only: continue
    qv, av, lang = PAIRS[i % len(PAIRS)]
    num = ''.join(ch for ch in q['id'] if ch.isdigit())
    parts = [sil(0.4), say(f'Number {num}.', *NARRATOR), sil(0.8), say(q['q'], qv, lang), sil(1.3)]
    for L, o in zip(LETTERS, q['o']):
        parts += [say(L, av, lang), sil(0.35), say(o, av, lang), sil(1.0)]
    save(q['id'], parts + [sil(0.5)])

# Parties 3 et 4
for pid, p in data['p'].items():
    if not p.get('audio') or (only and pid not in only): continue
    v = VOICES[p['accent']]
    qs = [q for q in data['q'] if q.get('p') == pid]
    parts = [sil(0.4), say(f"Questions 1 through {len(qs)} refer to the following {p['intro']}.", *NARRATOR), sil(1.0)]
    for spk, text in p['script']:
        parts += [say(text, v[spk], v['lang']), sil(0.45)]
    parts.append(sil(1.0))
    for n, q in enumerate(qs, 1):
        parts += [say(f'Number {n}. ' + q['q'], *NARRATOR), sil(2.0)]
    save(pid, parts)
