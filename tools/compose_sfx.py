"""مؤثرات صوتية بسيطة بـ numpy: fail (ترومبون حزين) و question (صوت «؟» صاعد).

    python3 tools/compose_sfx.py remotion/public/sfx
"""
import sys
import wave

import numpy as np

SR = 44100


def save(path, x):
    x = x / (np.max(np.abs(x)) + 1e-9) * 0.9
    st = np.stack([x, x], 1)
    with wave.open(path, 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((st * 32767).astype(np.int16).tobytes())


def brass(f0, dur, vib=0.0, bend=0.0):
    n = int(dur * SR); t = np.arange(n) / SR
    f = f0 * (1 + bend * t / dur) * (1 + vib * np.sin(2 * np.pi * 6 * t) * np.clip(t / 0.25, 0, 1))
    ph = 2 * np.pi * np.cumsum(f) / SR
    x = sum(np.sin(k * ph) / k ** 1.2 for k in range(1, 9))
    env = np.minimum(1, t / 0.03) * np.minimum(1, (dur - t) / 0.08)
    return x * env


def fail():
    notes = [(392, 0.28), (370, 0.28), (349, 0.28), (330, 0.95)]
    parts = [brass(f, d, vib=0.03 if i == 3 else 0, bend=-0.04 if i == 3 else 0) for i, (f, d) in enumerate(notes)]
    x = np.concatenate(parts)
    # «وا وا»: فتح وسكّر الصوت مثل الميوت
    t = np.arange(len(x)) / SR
    x *= 0.55 + 0.45 * np.abs(np.sin(np.pi * t / 0.28))
    return x


def question():
    n = int(0.42 * SR); t = np.arange(n) / SR
    f = 520 * 2 ** (t / 0.42 * 0.9)  # صاعد مثل نبرة السؤال
    ph = 2 * np.pi * np.cumsum(f) / SR
    x = np.sin(ph) + 0.3 * np.sin(2 * ph)
    env = np.minimum(1, t / 0.01) * np.exp(-t * 3.5)
    blip = np.zeros(int(0.12 * SR)); tb = np.arange(len(blip)) / SR
    blip = np.sin(2 * np.pi * 1320 * tb) * np.exp(-tb * 30) * 0.6
    out = np.zeros(n + len(blip)); out[:n] += x * env; out[int(0.30 * SR):int(0.30 * SR) + len(blip)] += blip
    return out


if __name__ == '__main__':
    d = sys.argv[1]
    save(f'{d}/fail.wav', fail())
    save(f'{d}/question.wav', question())
