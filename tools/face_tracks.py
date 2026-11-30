"""يكتشف الوجوه في مقاطع، ويتتبعها، ويحسب بصمة لكل وجه عشان نقرر مين ينطمس.

الاستخدام:
    .venv/bin/python tools/face_tracks.py --models DIR --out tracks.json clip1.mp4 clip2.mp4 ...

يطلع:
  tracks.json  — لكل مقطع: مسارات الوجوه (إطار، مربع) + بصمة SFace متوسطة
  thumbs/      — صورة مصغرة لكل مسار (أكبر ظهور للوجه)

النماذج (من huggingface.co/opencv): face_detection_yunet_2023mar.onnx و face_recognition_sface_2021dec.onnx
"""
import argparse
import json
import os

import cv2
import numpy as np


def iou(a, b):
    ax, ay, aw, ah = a
    bx, by, bw, bh = b
    x1, y1 = max(ax, bx), max(ay, by)
    x2, y2 = min(ax + aw, bx + bw), min(ay + ah, by + bh)
    inter = max(0, x2 - x1) * max(0, y2 - y1)
    return inter / (aw * ah + bw * bh - inter + 1e-6)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--models', required=True)
    ap.add_argument('--out', required=True)
    ap.add_argument('--score', type=float, default=0.6)
    ap.add_argument('clips', nargs='+')
    args = ap.parse_args()

    det = cv2.FaceDetectorYN.create(os.path.join(args.models, 'face_detection_yunet_2023mar.onnx'), '', (320, 320), args.score, 0.3, 5000)
    rec = cv2.FaceRecognizerSF.create(os.path.join(args.models, 'face_recognition_sface_2021dec.onnx'), '')
    thumbs = os.path.join(os.path.dirname(args.out), 'thumbs')
    os.makedirs(thumbs, exist_ok=True)

    result = {}
    for clip in args.clips:
        name = os.path.splitext(os.path.basename(clip))[0]
        cap = cv2.VideoCapture(clip)
        tracks = []  # {id, frames:[[f,x,y,w,h]], feats:[], best:(area, img)}
        active = []
        f = 0
        while True:
            ok, img = cap.read()
            if not ok:
                break
            h, w = img.shape[:2]
            det.setInputSize((w, h))
            _, faces = det.detect(img)
            faces = [] if faces is None else faces
            used = set()
            for fc in faces:
                box = [float(v) for v in fc[:4]]
                best, bi = 0.25, None
                for t in active:
                    if t['id'] in used:
                        continue
                    s = iou(box, t['frames'][-1][1:])
                    if s > best and f - t['frames'][-1][0] <= 8:
                        best, bi = s, t
                if bi is None:
                    bi = {'id': len(tracks), 'frames': [], 'feats': [], 'best': (0, None)}
                    tracks.append(bi)
                    active.append(bi)
                used.add(bi['id'])
                bi['frames'].append([f] + [round(v, 1) for v in box])
                area = box[2] * box[3]
                if len(bi['frames']) % 3 == 1 and area > 30 * 30:
                    crop = rec.alignCrop(img, fc)
                    bi['feats'].append(rec.feature(crop)[0])
                if area > bi['best'][0]:
                    x, y, bw, bh = [int(v) for v in box]
                    pad = int(0.4 * max(bw, bh))
                    th = img[max(0, y - pad):y + bh + pad, max(0, x - pad):x + bw + pad]
                    bi['best'] = (area, th.copy())
            active = [t for t in active if f - t['frames'][-1][0] <= 8]
            f += 1
        out = []
        for t in tracks:
            if t['best'][1] is not None:
                cv2.imwrite(os.path.join(thumbs, f"{name}_{t['id']}.jpg"), cv2.resize(t['best'][1], (160, 160)))
            feat = np.mean(t['feats'], axis=0) if t['feats'] else None
            if feat is not None:
                feat = feat / (np.linalg.norm(feat) + 1e-9)
            out.append({'id': t['id'], 'frames': t['frames'], 'size': round(float(np.sqrt(t['best'][0])), 1),
                        'feat': None if feat is None else [round(float(v), 5) for v in feat]})
        result[name] = {'frames': f, 'tracks': out}
        print(name, f, 'frames', len(out), 'tracks', flush=True)
    with open(args.out, 'w') as fh:
        json.dump(result, fh)


if __name__ == '__main__':
    main()
