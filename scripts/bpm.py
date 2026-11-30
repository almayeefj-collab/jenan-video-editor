"""يقيس سرعة الأغنية (BPM) وأوقات البيت — للقالب في remotion/src/recap/config.ts
   python scripts/bpm.py song.wav          → BPM و MUSIC_OFFSET
   python scripts/bpm.py song.wav --beats  → يطبع BEAT_TIMES كمان"""
import sys
import librosa

y, sr = librosa.load(sys.argv[1], duration=90)
tempo, beats = librosa.beat.beat_track(y=y, sr=sr, units="time")
tempo = float(tempo[0] if hasattr(tempo, "__len__") else tempo)
print(f"BPM = {tempo:.1f}")
print(f"MUSIC_OFFSET = {beats[0]:.2f}")
if "--beats" in sys.argv:
    print("BEAT_TIMES = [" + ", ".join(f"{b:.2f}" for b in beats) + "]")
