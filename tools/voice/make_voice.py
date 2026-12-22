"""Makes the recorded voice: phrases.json -> audio/<bundle>.js and js/data/voice-index.js.

Voice: Thorsten (de_DE-thorsten-high), a free Piper voice, https://github.com/thorstenMueller/Thorsten-Voice, CC0.
Needs: pip install piper-tts numpy soundfile sherpa-onnx, plus ffmpeg. sherpa-onnx only runs the listening check.

  node tools/voice/texts.js > phrases.json
  python3 tools/voice/make_voice.py phrases.json VOICE.onnx WHISPER_DIR WORK_DIR

Takes are kept in WORK_DIR, so a second run only records new phrases. sounds.json holds the exact sounds of words
the voice would otherwise say wrong. Every phrase is checked with speech recognition; unclear ones get up to three more
takes and the clearest is kept. The words that stay unclear are listed in WORK_DIR/report.json.
"""
import base64, difflib, glob, hashlib, json, multiprocessing as mp, os, re, subprocess, sys, unicodedata
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
PHRASES, VOICE, WHISPER, WORK = sys.argv[1:5]
SOUNDS = json.load(open(os.path.join(HERE, 'sounds.json'), encoding='utf-8'))
TAKES = [(1.14, .4, .4), (1.14, .2, .2), (1.2, .55, .5), (1.26, .3, .3)]  # length, noise, rhythm noise
voice = ears = None


def ordinal(n):
    return {1: 'ersten', 3: 'dritten', 7: 'siebten', 8: 'achten'}.get(n) or number(n) + ('ten' if n < 20 else 'sten')


def spoken(text):
    text = re.sub(r'\b(1[1-9])(\d\d)\b', lambda m: number(int(m[1])) + 'hundert' + (number(int(m[2])) if int(m[2]) else ''), text)  # years
    text = re.sub(r'\b([Aa]m) (\d\d?)\. (?=[A-Z])', lambda m: m[1] + ' ' + ordinal(int(m[2])) + ' ', text)  # dates
    def fix(m):
        sound = SOUNDS.get(m[0]) or SOUNDS.get(m[0].lower())
        return '[[%s]]' % unicodedata.normalize('NFD', sound) if sound else m[0]
    text = re.sub(r"[A-Za-zÄÖÜäöüßé-]+", fix, text)
    return text if re.search(r'[.!?]$', text) else text.rstrip(',') + '.'


def start():
    global voice, ears
    import onnxruntime
    import sherpa_onnx
    from piper_tts import PiperVoice
    options = onnxruntime.SessionOptions

    def one_thread():  # four workers already use four cores
        o = options()
        o.intra_op_num_threads = 1
        return o
    onnxruntime.SessionOptions = one_thread
    voice = PiperVoice.load(VOICE, config_path=VOICE + '.json')
    f = lambda n: glob.glob(os.path.join(WHISPER, '*' + n))[0]
    ears = sherpa_onnx.OfflineRecognizer.from_whisper(encoder=f('encoder.int8.onnx'), decoder=f('decoder.int8.onnx'), tokens=f('tokens.txt'), language='de', num_threads=1)


def record(text, take):
    from piper_tts import SynthesisConfig
    a, b, c = take
    parts = list(voice.synthesize(spoken(text), syn_config=SynthesisConfig(length_scale=a, noise_scale=b, noise_w_scale=c)))
    x = np.concatenate([p.audio_float_array for p in parts])
    rate = parts[0].sample_rate
    loud = np.where(abs(x) > .01 * abs(x).max())[0]
    x = x[max(0, loud[0] - rate // 20):loud[-1] + rate // 8]
    return x / abs(x).max() * .89, rate


def heard(x, rate):
    pad = np.zeros(rate // 2)
    s = ears.create_stream()
    s.accept_waveform(rate, np.concatenate([pad, x, pad]).astype('float32'))
    ears.decode_stream(s)
    return s.result.text.strip()


ONES = 'null eins zwei drei vier fünf sechs sieben acht neun zehn elf zwölf dreizehn vierzehn fünfzehn sechzehn siebzehn achtzehn neunzehn'.split()
TENS = 'x x zwanzig dreißig vierzig fünfzig sechzig siebzig achtzig neunzig'.split()


def number(n):
    """The recogniser writes digits where the game has words."""
    if n < 20:
        return ONES[n]
    if n < 100:
        return (ONES[n % 10].replace('eins', 'ein') + 'und' if n % 10 else '') + TENS[n // 10]
    return 'hundert' if n == 100 else str(n)


def plain(t):
    return re.sub(r'[^a-zäöüß0-9]', '', re.sub(r'\d+', lambda m: number(int(m[0])), t.lower()))


def one(item):
    import soundfile as sf
    key, text = item
    name = os.path.join(WORK, key + '-' + hashlib.md5(spoken(text).encode()).hexdigest()[:6])
    if not os.path.exists(name + '.json'):
        best = None
        for take in TAKES:
            x, rate = record(text, take)
            h = heard(x, rate)
            score = difflib.SequenceMatcher(None, plain(h), plain(text)).ratio()
            if best is None or score > best[0] + .001:
                best = (score, x, rate, h)
            if score > .97:
                break
        sf.write(name + '.wav', best[1], best[2])
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', name + '.wav', '-ac', '1', '-b:a', '48k', '-map_metadata', '-1', name + '.mp3'], check=True)
        os.remove(name + '.wav')
        json.dump({'text': text, 'heard': best[3], 'score': round(best[0], 2), 'sec': round(len(best[1]) / best[2], 2)}, open(name + '.json', 'w'), ensure_ascii=False)
    return key, name


if __name__ == '__main__':
    os.makedirs(WORK, exist_ok=True)
    bundles = json.load(open(PHRASES, encoding='utf-8'))
    items = [i for b in bundles.values() for i in b]
    with mp.Pool(4, start) as pool:
        files = dict(pool.imap_unordered(one, items, chunksize=4))
    out = os.path.join(ROOT, 'audio')
    os.makedirs(out, exist_ok=True)
    for old in glob.glob(os.path.join(out, '*.js')):
        if os.path.basename(old)[:-3] not in bundles:
            os.remove(old)
    for name, part in bundles.items():
        rows = ',\n'.join('"%s":"%s"' % (k, base64.b64encode(open(files[k] + '.mp3', 'rb').read()).decode()) for k, _ in part)
        open(os.path.join(out, name + '.js'), 'w').write('/* recorded voice, made by tools/voice */\nKL.core.voice.add({\n%s\n});\n' % rows)
    index = ',\n'.join("  %s: '%s'" % (n, ' '.join(k for k, _ in p)) for n, p in bundles.items())
    open(os.path.join(ROOT, 'js/data/voice-index.js'), 'w').write('/* Made by tools/voice: which bundle in audio/ holds which phrase. Do not edit by hand. */\nwindow.KL.data.voiceIndex = {\n%s\n};\n' % index)
    rep = sorted((json.load(open(files[k] + '.json')) for k, _ in items), key=lambda r: r['score'])
    json.dump(rep, open(os.path.join(WORK, 'report.json'), 'w'), ensure_ascii=False, indent=0)
    print(len(rep), 'phrases,', round(sum(r['sec'] for r in rep) / 60, 1), 'minutes, heard right', sum(r['score'] > .97 for r in rep))
