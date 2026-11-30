"""يطمس الوجوه في المقاطع بناءً على مسارات face_tracks.py.

كل وجه ينطمس ما عدا المسارات اللي في قائمة keep (المعلمات والمذيعات).
المسارات الصغيرة/القصيرة اللي ما راجعناها تنطمس، إلا إذا كانت بصمتها أقرب لوجه
محفوظ في نفس المقطع (يعني نفس المعلمة بس المسار انقطع).

الاستخدام:
    .venv/bin/python tools/blur_faces.py --tracks tracks.json --keep keep.json --out OUTDIR clip1.mp4 ...

keep.json: {"IMG_2225": [0, 2], ...}  — ids المسارات اللي ما تنطمس
"""
import argparse
import json
import os
import subprocess

import cv2
import numpy as np

HOLD = 6


def iou(a, b):
    ax, ay, aw, ah = a
    bx, by, bw, bh = b
    x1, y1 = max(ax, bx), max(ay, by)
    x2, y2 = min(ax + aw, bx + bw), min(ay + ah, by + bh)
    inter = max(0, x2 - x1) * max(0, y2 - y1)
    return inter / (aw * ah + bw * bh - inter + 1e-6)       # كم إطار نكمّل الطمس قبل/بعد ظهور الوجه
GROW = 1.7     # تكبير مربع الطمس حول الوجه


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--tracks', required=True)
    ap.add_argument('--keep', required=True)
    ap.add_argument('--out', required=True)
    ap.add_argument('--sim', type=float, default=0.5)
    ap.add_argument('--models', help='لو انعطى: يشغّل كاشف حساس ثاني ويطمس أي وجه مو من المحفوظين')
    ap.add_argument('--score', type=float, default=0.35)
    ap.add_argument('clips', nargs='+')
    args = ap.parse_args()
    T = json.load(open(args.tracks))
    K = json.load(open(args.keep))
    os.makedirs(args.out, exist_ok=True)

    for clip in args.clips:
        name = os.path.splitext(os.path.basename(clip))[0]
        data = T[name]
        keep_ids = set(K.get(name, []))
        keep_feats = [np.array(t['feat']) for t in data['tracks'] if t['id'] in keep_ids and t['feat']]
        blur_tracks, kept_tracks = [], []
        for t in data['tracks']:
            if t['id'] in keep_ids or (t['feat'] and keep_feats and max(float(np.dot(t['feat'], k)) for k in keep_feats) > args.sim):
                kept_tracks.append(t)
            else:
                blur_tracks.append(t)

        # مربعات الطمس لكل إطار، مع تعبئة الفجوات والتمديد
        n = data['frames']
        boxes = [[] for _ in range(n)]
        for t in blur_tracks:
            fr = t['frames']
            for i, (f, x, y, w, h) in enumerate(fr):
                boxes[f].append((x, y, w, h))
                if i + 1 < len(fr):
                    f2, x2, y2, w2, h2 = fr[i + 1]
                    for g in range(f + 1, f2):
                        a = (g - f) / (f2 - f)
                        boxes[g].append((x + a * (x2 - x), y + a * (y2 - y), w + a * (w2 - w), h + a * (h2 - h)))
            for g in range(max(0, fr[0][0] - HOLD), fr[0][0]):
                boxes[g].append(tuple(fr[0][1:]))
            for g in range(fr[-1][0] + 1, min(n, fr[-1][0] + 1 + HOLD)):
                boxes[g].append(tuple(fr[-1][1:]))

        keepbox = [[] for _ in range(n)]
        for t in kept_tracks:
            for (f, x, y, w, h) in t['frames']:
                for g in range(max(0, f - HOLD), min(n, f + HOLD + 1)):
                    keepbox[g].append((x, y, w, h))
        det = None
        if args.models:
            det = cv2.FaceDetectorYN.create(os.path.join(args.models, 'face_detection_yunet_2023mar.onnx'), '', (320, 320), args.score, 0.3, 5000)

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
            extra = []
            if det is not None:
                det.setInputSize((W, H))
                _, faces = det.detect(img)
                for fc in ([] if faces is None else faces):
                    b = tuple(float(v) for v in fc[:4])
                    if b[2] <= 200 and not any(iou(b, kb) > 0.2 for kb in (keepbox[f] if f < n else [])):
                        extra.append(b)
            for (x, y, w, h) in (boxes[f] if f < n else []) + extra:
                cx, cy = x + w / 2, y + h / 2
                s = max(w, h) * GROW
                x1, y1 = int(max(0, cx - s / 2)), int(max(0, cy - s * 0.55))
                x2, y2 = int(min(W, cx + s / 2)), int(min(H, cy + s * 0.5))
                if x2 - x1 < 4 or y2 - y1 < 4:
                    continue
                roi = img[y1:y2, x1:x2]
                # تغبيش ناعم (Gaussian) بحواف متلاشية — مو بكسلة
                blurred = cv2.GaussianBlur(roi, (0, 0), max(2.0, s / 9))
                mask = np.zeros((y2 - y1, x2 - x1), np.float32)
                cv2.ellipse(mask, ((x2 - x1) // 2, (y2 - y1) // 2), (int((x2 - x1) * 0.42), int((y2 - y1) * 0.42)), 0, 0, 360, 1, -1)
                mask = cv2.GaussianBlur(mask, (0, 0), max(1, (x2 - x1) / 9))[..., None]
                img[y1:y2, x1:x2] = (blurred * mask + roi * (1 - mask)).astype(np.uint8)
            enc.stdin.write(img.tobytes())
            f += 1
        enc.stdin.close()
        enc.wait()
        out = os.path.join(args.out, name + '.mp4')
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', tmp, '-i', clip, '-map', '0:v', '-map', '1:a?', '-c', 'copy', out], check=True)
        os.remove(tmp)
        print(name, 'blurred', len(blur_tracks), 'tracks', flush=True)


if __name__ == '__main__':
    main()
