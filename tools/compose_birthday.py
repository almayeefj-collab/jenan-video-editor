"""يولّد أغنية عيد ميلاد (لحن Happy Birthday — ملكية عامة) بتوزيع والتز ناعم بـ numpy فقط.

الاستخدام:
    python3 tools/compose_birthday.py -o remotion/public/music/birthday.wav

التوزيع: مقدمة صندوق موسيقى ← بيانو والتز ← strings وأجراس ← المقطع الأخير بنقلة نغمة
لفوق ونهاية بكورد طويل. المدة تطبع في النهاية عشان يطابقها الفيديو.
"""
import argparse
import wave

import numpy as np

from compose_music import SR, adsr, highpass, hz, lowpass, piano, place, reverb, string_voice

BPM = 92
BEAT = 60 / BPM
BAR = 3 * BEAT
NAMES = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B']

# اللحن بمقام F: (نوتة، أوكتاف، طول بالـ beats) — يبدأ بالـ pickup على beat 3 من بار قبله
MELODY = [
    ('C', 4, .75), ('C', 4, .25), ('D', 4, 1), ('C', 4, 1), ('F', 4, 1), ('E', 4, 2),
    ('C', 4, .75), ('C', 4, .25), ('D', 4, 1), ('C', 4, 1), ('G', 4, 1), ('F', 4, 2),
    ('C', 4, .75), ('C', 4, .25), ('C', 5, 1), ('A', 4, 1), ('F', 4, 1), ('E', 4, 1), ('D', 4, 1),
    ('Bb', 4, .75), ('Bb', 4, .25), ('A', 4, 1), ('F', 4, 1), ('G', 4, 1), ('F', 4, 3),
]
# كورد لكل بار من الثمانية (جذر، نوتات)
CHORDS = [('F', ['F', 'A', 'C']), ('C', ['C', 'E', 'G', 'Bb']), ('C', ['C', 'E', 'G', 'Bb']), ('F', ['F', 'A', 'C']),
          ('F', ['F', 'A', 'C', 'Eb']), ('Bb', ['Bb', 'D', 'F']), ('C', ['F', 'A', 'C']), ('F', ['F', 'A', 'C'])]


def note(name, octave, shift=0):
    return hz(name, octave) * 2 ** (shift / 12)


def bell(freq, dur=2.5):
    """صندوق موسيقى / سيليستا: جزئيات غير متناسقة وتلاشي سريع"""
    n = int(dur * SR)
    t = np.arange(n) / SR
    sig = (np.sin(2 * np.pi * freq * t) * np.exp(-t * 2.2)
           + 0.35 * np.sin(2 * np.pi * freq * 2.76 * t) * np.exp(-t * 6)
           + 0.18 * np.sin(2 * np.pi * freq * 5.4 * t) * np.exp(-t * 11)
           + 0.08 * np.sin(2 * np.pi * freq * 8.93 * t) * np.exp(-t * 18))
    return sig * np.minimum(1, t / 0.002)


def chord_tone(chord_notes, i, octave, root):
    name = chord_notes[i % len(chord_notes)]
    return name, octave + (1 if NAMES.index(name) < NAMES.index(root) else 0)


def compose():
    intro_bars, verses = 2, 4
    total_bars = intro_bars + verses * 8 + 3
    n = int((total_bars * BAR + 4) * SR)
    mel, box, keys, bass, pad, bells = (np.zeros(n) for _ in range(6))

    # مقدمة: صندوق موسيقى يعزف arpeggio على F ثم C7
    for b, (root, ch) in enumerate([CHORDS[0], CHORDS[1]]):
        for k in range(6):
            nm, o = chord_tone(ch, k, 5, root)
            place(box, bell(hz(nm, o)) * 0.16, b * BAR + k * BEAT / 2)

    for v in range(verses):
        shift = 2 if v == verses - 1 else 0  # المقطع الأخير يرتفع نغمة كاملة
        v0 = (intro_bars + v * 8) * BAR
        # اللحن (الـ pickup قبل بداية المقطع بـ beat)
        t = v0 - BEAT
        for nm, o, du in MELODY:
            f = note(nm, o, shift)
            if v == 0:
                place(box, bell(f * 2) * 0.30, t)  # صندوق موسيقى بأوكتاف فوق
            else:
                place(mel, piano(f * 2, du * BEAT) * (0.30 if v == 1 else 0.33), t)
                if v >= 2:
                    place(mel, piano(f, du * BEAT) * 0.16, t)  # أوكتافين
                    place(bells, bell(f * 4, 1.6) * 0.07, t)
            t += du * BEAT
        # المرافقة والتز: باص على 1، كورد على 2 و 3
        for b, (root, ch) in enumerate(CHORDS):
            b0 = v0 + b * BAR
            r = note(root, 2, shift)
            if v >= 1:
                place(bass, piano(r, BEAT * 1.1) * 0.28, b0)
                for beat in (1, 2):
                    for i in range(3):
                        nm, o = chord_tone(ch, i + (1 if len(ch) == 4 else 0), 3, root)
                        place(keys, piano(note(nm, o, shift), BEAT * 0.7) * 0.07, b0 + beat * BEAT)
            else:
                # المقطع الأول خفيف: صندوق موسيقى يرافق بنوتات متقطعة
                for beat in (1, 2):
                    nm, o = chord_tone(ch, beat, 4, root)
                    place(box, bell(note(nm, o, shift)) * 0.07, b0 + beat * BEAT)
                place(box, bell(r * 2) * 0.09, b0)
            if v >= 2:
                ln = int((BAR + 1.2) * SR)
                env = adsr(ln, 0.5, 1.2)
                for i in range(3):
                    nm, o = chord_tone(ch, i, 3, root)
                    place(pad, string_voice(note(nm, o, shift), ln) * env * (0.05 if v == 2 else 0.065), b0)
                place(pad, string_voice(r * 2, ln) * env * 0.06, b0)

    # النهاية: كورد G طويل مع جليساندو أجراس (بعد النقلة)
    end = (intro_bars + verses * 8) * BAR
    ln = int(3 * BAR * SR)
    env = adsr(ln, 0.3, 3.0)
    for nm, o in [('G', 3), ('B', 3), ('D', 4), ('G', 4)]:
        place(pad, string_voice(hz(nm, o), ln) * env * 0.06, end)
        place(keys, piano(hz(nm, o), 3 * BAR) * 0.10, end)
    place(bass, piano(hz('G', 2), 3 * BAR) * 0.3, end)
    for k, (nm, o) in enumerate([('G', 5), ('B', 5), ('D', 6), ('G', 6), ('B', 6), ('D', 7), ('G', 7)]):
        place(bells, bell(hz(nm, o), 3) * 0.12, end + k * 0.09)

    music = (mel + lowpass(box, 7000) + keys + lowpass(bass, 600) * 1.2
             + lowpass(pad, 2600) + highpass(bells, 600))
    music = reverb(music, 3.2, 0.36)
    music = np.tanh(music * 1.1)
    last = int((end + 3 * BAR + 0.5) * SR)
    music = music[:last]
    music /= np.max(np.abs(music)) / 0.89
    fi, fo = int(0.3 * SR), int(2.5 * SR)
    music[:fi] *= np.linspace(0, 1, fi)
    music[-fo:] *= np.linspace(1, 0, fo) ** 1.5
    return music


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('-o', '--out', required=True)
    args = ap.parse_args()
    music = compose()
    stereo = np.stack([music, np.roll(music, int(0.012 * SR))], axis=1)
    pcm = (stereo * 32767).astype('<i2')
    with wave.open(args.out, 'wb') as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(pcm.tobytes())
    print(f'duration: {len(music) / SR:.2f}s  verse starts: '
          + ', '.join(f'{(2 + v * 8) * BAR - BEAT:.2f}' for v in range(4)))


if __name__ == '__main__':
    main()
