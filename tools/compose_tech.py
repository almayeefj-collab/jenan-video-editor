"""موسيقى خلفية تقنية هادية (بلص + كيك ناعم + هاي هات + باد) بـ numpy فقط.

    python3 tools/compose_tech.py --seconds 74 -o remotion/public/motion/bed.wav
"""
import argparse
import wave

import numpy as np

SR = 44100
BPM = 100
BEAT = 60 / BPM
rng = np.random.default_rng(7)


def env(n, a, r):
    e = np.ones(n)
    a, r = int(a * SR), int(r * SR)
    if a: e[:a] = np.linspace(0, 1, a)
    if r: e[-r:] *= np.linspace(1, 0, r)
    return e


def place(buf, sig, at):
    i = int(at * SR)
    if i >= len(buf): return
    sig = sig[: len(buf) - i]
    buf[i:i + len(sig)] += sig


def kick():
    n = int(0.35 * SR); t = np.arange(n) / SR
    f = 48 + 70 * np.exp(-t * 30)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 9)


def hat():
    n = int(0.05 * SR); x = rng.standard_normal(n)
    x = np.diff(x, prepend=0)
    return x * np.exp(-np.arange(n) / SR * 90) * 0.25


def tone(freq, dur, kind='saw'):
    n = int(dur * SR); t = np.arange(n) / SR
    if kind == 'sine':
        return np.sin(2 * np.pi * freq * t)
    out = np.zeros(n)
    for k in range(1, 8):
        out += np.sin(2 * np.pi * freq * k * t * (1 + 0.002 * (k % 2))) / k
    return out


def compose(seconds):
    L = np.zeros(int(seconds * SR)); R = np.zeros_like(L)
    prog = [(57, 60, 64), (53, 57, 60), (60, 64, 67), (55, 59, 62)]  # Am F C G
    hz = lambda m: 440 * 2 ** ((m - 69) / 12)
    bar = 4 * BEAT
    nb = int(seconds / bar) + 1
    for b in range(nb):
        t0 = b * bar
        ch = prog[b % 4]
        fade = min(1, b / 2)
        for m in ch:  # باد
            p = tone(hz(m), bar + 0.4) * env(int((bar + 0.4) * SR), 0.6, 0.6) * 0.035 * fade
            place(L, p, t0); place(R, p * 0.9, t0 + 0.004)
        for s in range(8):  # بلص ثمانيات
            bs = tone(hz(ch[0] - 24), BEAT / 2 * 0.9, 'sine') * env(int(BEAT / 2 * 0.9 * SR), 0.005, 0.05) * 0.16 * fade
            place(L, bs, t0 + s * BEAT / 2); place(R, bs, t0 + s * BEAT / 2)
        if b >= 2:
            for s in range(4):
                k = kick() * 0.38
                place(L, k, t0 + s * BEAT); place(R, k, t0 + s * BEAT)
            for s in range(8):
                h = hat() * (0.8 if s % 2 else 0.4)
                place(L, h * 0.7, t0 + s * BEAT / 2); place(R, h, t0 + s * BEAT / 2)
        if b % 2 == 0:  # بلِب
            for j, m in enumerate((ch[2] + 12, ch[1] + 12, ch[0] + 12)):
                bl = tone(hz(m), 0.18, 'sine') * env(int(0.18 * SR), 0.003, 0.15) * 0.05
                place(L if j % 2 else R, bl, t0 + 1.5 * BEAT + j * BEAT / 2)
    st = np.stack([L, R], 1)
    out_n = int(2.5 * SR)
    st[-out_n:] *= np.linspace(1, 0, out_n)[:, None]
    st /= np.max(np.abs(st)) + 1e-9
    return (st * 0.8 * 32767).astype(np.int16)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--seconds', type=float, required=True)
    ap.add_argument('-o', '--out', required=True)
    a = ap.parse_args()
    d = compose(a.seconds)
    with wave.open(a.out, 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(d.tobytes())


if __name__ == '__main__':
    main()
