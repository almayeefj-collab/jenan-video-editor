"""يطمس وجوه محددة فقط (مثلاً الطالبات) بناءً على مسارات face_tracks.py.

ما ينطمس إلا المسارات المذكورة صراحة في ملف القائمة — أي وجه ثاني يبقى مثل ما هو.
التغبيش ناعم (Gaussian) بحواف متلاشية.

الاستخدام:
    .venv/bin/python tools/blur_faces.py --tracks tracks.json --blur students.json --out OUTDIR clip1.mp4 ...

students.json: {"IMG_2219": [0, 1, 2], ..., "_extend": {"IMG_2267:7": 20}}  — ids المسارات اللي تنطمس،
و _extend / _extend_post (اختياري) يمددون مسار معين كم إطار قبل / بعد مع استكمال حركته (لما الوجه يدخل أو يطلع من الكادر)
المقاطع اللي مو في القائمة تنسخ بدون تغيير.
"""
import argparse
import json
import os
import shutil
import subprocess

import cv2
import numpy as np

HOLD = 4       # كم إطار نكمّل الطمس قبل/بعد ظهور الوجه
GROW = 1.5     # تكبير مربع الطمس حول الوجه


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--tracks', required=True)
    ap.add_argument('--blur', required=True)
    ap.add_argument('--out', required=True)
    ap.add_argument('clips', nargs='+')
    args = ap.parse_args()
    T = json.load(open(args.tracks))
    B = json.load(open(args.blur))
    os.makedirs(args.out, exist_ok=True)

    for clip in args.clips:
        name = os.path.splitext(os.path.basename(clip))[0]
        out = os.path.join(args.out, name + '.mp4')
        ids = set(B.get(name, []))
        if not ids:
            shutil.copyfile(clip, out)
            print(name, 'copied', flush=True)
            continue
        data = T[name]
        n = data['frames']
        boxes = [[] for _ in range(n)]
        for t in data['tracks']:
            if t['id'] not in ids:
                continue
            fr = t['frames']
            for i, (f, x, y, w, h) in enumerate(fr):
                boxes[f].append((x, y, w, h))
                if i + 1 < len(fr):
                    f2, x2, y2, w2, h2 = fr[i + 1]
                    for g in range(f + 1, f2):
                        a = (g - f) / (f2 - f)
                        boxes[g].append((x + a * (x2 - x), y + a * (y2 - y), w + a * (w2 - w), h + a * (h2 - h)))
            # تمديد قبل/بعد المسار: ثابت HOLD إطارات، أو أكثر مع استكمال الحركة لو انطلب في _extend
            ext = B.get('_extend', {}).get(f"{name}:{t['id']}", 0)
            ext_p = B.get('_extend_post', {}).get(f"{name}:{t['id']}", 0)
            k = min(5, len(fr) - 1)
            v0 = [(fr[k][j] - fr[0][j]) / max(1, fr[k][0] - fr[0][0]) for j in (1, 2)] if ext and k else [0, 0]
            v1 = [(fr[-1][j] - fr[-1 - k][j]) / max(1, fr[-1][0] - fr[-1 - k][0]) for j in (1, 2)] if ext_p and k else [0, 0]
            for g in range(max(0, fr[0][0] - max(HOLD, ext)), fr[0][0]):
                d = g - fr[0][0]
                boxes[g].append((fr[0][1] + v0[0] * d, fr[0][2] + v0[1] * d, fr[0][3], fr[0][4]))
            ext_post = B.get('_extend_post', {}).get(f"{name}:{t['id']}", 0)
            for g in range(fr[-1][0] + 1, min(n, fr[-1][0] + 1 + max(HOLD, ext_post))):
                d = g - fr[-1][0]
                boxes[g].append((fr[-1][1] + v1[0] * d, fr[-1][2] + v1[1] * d, fr[-1][3], fr[-1][4]))

        tmp = os.path.join(args.out, name + '.noaudio.mp4')
        cap = cv2.VideoCapture(clip)
        W, H = int(cap.get(3)), int(cap.get(4))
        fps = cap.get(5)
        enc = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', str(fps), '-i', '-',
                                '-c:v', 'libx264', '-crf', '17', '-preset', 'fast', '-pix_fmt', 'yuv420p', tmp], stdin=subprocess.PIPE)
        f = 0
        while True:
            ok, img = cap.read()
            if not ok:
                break
            for (x, y, w, h) in (boxes[f] if f < n else []):
                cx, cy = x + w / 2, y + h / 2
                s = max(w, h) * GROW
                x1, y1 = int(max(0, cx - s / 2)), int(max(0, cy - s * 0.55))
                x2, y2 = int(min(W, cx + s / 2)), int(min(H, cy + s * 0.5))
                if x2 - x1 < 4 or y2 - y1 < 4:
                    continue
                roi = img[y1:y2, x1:x2]
                blurred = cv2.GaussianBlur(roi, (0, 0), max(2.0, s / 9))
                mask = np.zeros((y2 - y1, x2 - x1), np.float32)
                cv2.ellipse(mask, ((x2 - x1) // 2, (y2 - y1) // 2), (int((x2 - x1) * 0.42), int((y2 - y1) * 0.42)), 0, 0, 360, 1, -1)
                mask = cv2.GaussianBlur(mask, (0, 0), max(1, (x2 - x1) / 9))[..., None]
                img[y1:y2, x1:x2] = (blurred * mask + roi * (1 - mask)).astype(np.uint8)
            enc.stdin.write(img.tobytes())
            f += 1
        enc.stdin.close()
        enc.wait()
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', tmp, '-i', clip, '-map', '0:v', '-map', '1:a?', '-c', 'copy', out], check=True)
        os.remove(tmp)
        print(name, 'blurred', len(ids), 'faces', flush=True)


if __name__ == '__main__':
    main()
