"""Golden Teacher 6 preview: swap the teacher-pair photo (now two separate portraits)
and the four field icons (now a picture filling each glass tile)
inside the rendered MP4 (no project source exists for it).

Each replaced element is tracked frame by frame (photo: its white polaroid border;
icons: multi-scale template match) and composited as  out = frame + a*(new - old),
so light sweeps passing over the card stay intact.

usage: python golden6_replace.py SRC.mp4 ASSET_DIR OUT_video_only.mp4 [WORKDIR]
ASSET_DIR: woman.png, man.png, scene_tech.png, scene_craft.png, scene_art.png, scene_edu.png
"""
import cv2, numpy as np, json, sys, os, subprocess

src, adir, outp = sys.argv[1:4]
wd = sys.argv[4] if len(sys.argv) > 4 else '.'
cap = cv2.VideoCapture(src)
N = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
frames = []
while True:
    ok, f = cap.read()
    if not ok: break
    frames.append(f)
N = len(frames)

# ---------------- photo ----------------
PH_REF = 450
def find_quad(f):
    roi = f[600:1400, 150:930]
    g = cv2.cvtColor(roi, cv2.COLOR_BGR2GRAY)
    _, th = cv2.threshold(g, 185, 255, cv2.THRESH_BINARY)
    th = cv2.morphologyEx(th, cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8))
    cs, _ = cv2.findContours(th, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    for c in cs:
        a = cv2.contourArea(c)
        if a < 60000: continue
        p = cv2.approxPolyDP(cv2.convexHull(c), 0.03 * cv2.arcLength(c, True), True).reshape(-1, 2)
        if len(p) == 4:
            p = p + [150, 600]
            s = p.sum(1); d = (p[:, 1] - p[:, 0])
            return np.float32([p[np.argmin(s)], p[np.argmin(d)], p[np.argmax(s)], p[np.argmax(d)]])  # TL TR BR BL
    return None

def order_ok(q):
    return q is not None and cv2.isContourConvex(q.astype(np.int32))

quads = {}
for i in range(395, 490):
    q = find_quad(frames[i])
    if order_ok(q): quads[i] = q
# entry (card swings in while fading): rotation+translation fits, see golden6_entry_quads.json
ent = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'golden6_entry_quads.json')))
for k_, v in ent.items():
    if int(k_) >= 400: quads[int(k_)] = np.float32(v)
for i, (ang, dy) in {398: (5.5, -235), 399: (5.0, -205)}.items():
    M = cv2.getRotationMatrix2D(tuple(map(float, quads[450].mean(0))), ang, 1.0)
    quads[i] = cv2.transform(quads[450][None], M)[0] + np.float32([0, dy])
first = 398
Qr = quads[PH_REF]
W = int(round(np.linalg.norm(Qr[1] - Qr[0]))); H = int(round(np.linalg.norm(Qr[3] - Qr[0])))
rect = np.float32([[0, 0], [W, 0], [W, H], [0, H]])
Hr = cv2.getPerspectiveTransform(rect, Qr)
old_local = cv2.warpPerspective(frames[PH_REF], np.linalg.inv(Hr), (W, H), flags=cv2.INTER_CUBIC)
B = 15  # polaroid border
inner = np.zeros((H, W), np.float32); inner[B:H - B, B:W - B] = 1
hsv = cv2.cvtColor(old_local, cv2.COLOR_BGR2HSV)
tape = ((hsv[..., 0] > 12) & (hsv[..., 0] < 32) & (hsv[..., 1] > 50) & (hsv[..., 2] > 150)).astype(np.uint8)
tape[int(H * 0.2):] = 0
tape = cv2.dilate(cv2.morphologyEx(tape, cv2.MORPH_CLOSE, np.ones((7, 7), np.uint8)), np.ones((3, 3), np.uint8)).astype(np.float32)
weight = inner * (1 - 0.7 * cv2.GaussianBlur(tape, (0, 0), 1))
weight = cv2.GaussianBlur(weight, (0, 0), 0.7)
iw, ih = W - 2 * B, H - 2 * B
GAP = 8  # white strip between the two prints
hw = (iw - GAP) // 2
def cover_crop(img, w, h, ay=0.35):
    sc = max(w / img.shape[1], h / img.shape[0])
    r = cv2.resize(img, None, fx=sc, fy=sc, interpolation=cv2.INTER_AREA)
    ox = (r.shape[1] - w) // 2; oy = int((r.shape[0] - h) * ay)
    return r[oy:oy + h, ox:ox + w]
pair = np.full((ih, iw, 3), 250, np.uint8)
pair[:, :hw] = cover_crop(cv2.imread(os.path.join(adir, 'woman.png')), hw, ih, 0.15)
pair[:, iw - hw:] = cover_crop(cv2.imread(os.path.join(adir, 'man.png')), hw, ih, 0.15)
new_local = old_local.copy(); new_local[B:H - B, B:W - B] = pair
diff_local = new_local.astype(np.float32) - old_local.astype(np.float32)

bgph = frames[first - 2].astype(np.float32)
gb = cv2.cvtColor(frames[PH_REF], cv2.COLOR_BGR2GRAY)  # caption above the photo, drawn on top of it
text = (gb > 165).astype(np.float32); text[735:] = 0; text[:600] = 0
text = cv2.GaussianBlur(cv2.dilate(text, np.ones((5, 5), np.uint8)), (0, 0), 1)[..., None]
for i in sorted(quads):
    Hm = cv2.getPerspectiveTransform(rect, quads[i])
    d = cv2.warpPerspective(diff_local, Hm, (1080, 1920), flags=cv2.INTER_LINEAR)
    w = cv2.warpPerspective(weight, Hm, (1080, 1920), flags=cv2.INTER_LINEAR)[..., None]
    a = 1.0
    if i < 407:  # swinging/fading in: exact difference composite with estimated opacity
        o = cv2.warpPerspective(old_local, Hm, (1080, 1920)).astype(np.float32)
        m = w[..., 0] > 0.5
        F = frames[i].astype(np.float32)[m]; O = o[m]; Bg = bgph[m]
        a = float(np.clip(((F - Bg) * (O - Bg)).sum() / (((O - Bg) ** 2).sum() + 1e-6), 0, 1))
    w = w * (1 - text)
    F = frames[i].astype(np.float32)
    if i >= 407:  # opaque swap; keep the passing light sweeps (low-pass of frame - old)
        o = cv2.warpPerspective(old_local, Hm, (1080, 1920), flags=cv2.INTER_LINEAR).astype(np.float32)
        nw = cv2.warpPerspective(new_local, Hm, (1080, 1920), flags=cv2.INTER_LINEAR).astype(np.float32)
        light = cv2.GaussianBlur(F - o, (0, 0), 10)
        out = F * (1 - w) + w * (nw + light)
    else:
        out = F + a * w * d
    frames[i] = np.clip(out, 0, 255).astype(np.uint8)

# ---------------- icons ----------------
IC_REF = 648
ref = cv2.imread(os.path.join(wd, 'ref_icons.png'))
boxes = {'tech': (600, 545, 840, 765, 512), 'craft': (270, 545, 510, 765, 537),
         'art': (600, 1020, 840, 1240, 556), 'edu': (265, 1020, 515, 1240, 577)}
TILES = {'tech': (556, 483), 'craft': (226, 483), 'art': (556, 955), 'edu': (226, 955)}  # top-left, at frame 648
TS, TR = 298, 58  # tile size and corner radius
for k, (x0, y0, x1, y1, enter) in boxes.items():
    tx, ty = TILES[k]
    X0, Y0 = tx - 12, ty - 12
    P = ref[Y0:ty + TS + 70, X0:tx + TS + 14].astype(np.float32); h, w_ = P.shape[:2]
    hsv = cv2.cvtColor(P.astype(np.uint8), cv2.COLOR_BGR2HSV)
    pill = ((hsv[..., 0] > 10) & (hsv[..., 0] < 35) & (hsv[..., 1] > 60) & (hsv[..., 2] > 120)).astype(np.uint8)
    pill[:int(h * 0.6)] = 0
    pill = cv2.morphologyEx(pill, cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8))
    n, l, st, _ = cv2.connectedComponentsWithStats(pill); pm = np.zeros_like(pill)
    for j in range(1, n):
        if st[j, 4] > 1500: pm[l == j] = 1
    cs, _ = cv2.findContours(pm, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE); cv2.drawContours(pm, cs, -1, 1, -1)
    pill = cv2.GaussianBlur(cv2.dilate(pm, np.ones((3, 3), np.uint8)).astype(np.float32), (0, 0), 1)
    tm = np.zeros((h, w_), np.uint8); ins = 4
    rr = (12 + ins, 12 + ins, 12 + TS - ins, 12 + TS - ins); r_ = TR - ins
    cv2.rectangle(tm, (rr[0] + r_, rr[1]), (rr[2] - r_, rr[3]), 255, -1)
    cv2.rectangle(tm, (rr[0], rr[1] + r_), (rr[2], rr[3] - r_), 255, -1)
    for cxy in [(rr[0] + r_, rr[1] + r_), (rr[2] - r_, rr[1] + r_), (rr[0] + r_, rr[3] - r_), (rr[2] - r_, rr[3] - r_)]:
        cv2.circle(tm, cxy, r_, 255, -1, lineType=cv2.LINE_AA)
    tmf = cv2.GaussianBlur(tm.astype(np.float32) / 255, (0, 0), 0.8)
    pic = cv2.imread(os.path.join(adir, f'scene_{k}.png'))
    side = TS - 2 * ins
    sc = side / min(pic.shape[:2]); pic = cv2.resize(pic, None, fx=sc, fy=sc, interpolation=cv2.INTER_AREA)
    oy_ = (pic.shape[0] - side) // 2; ox_ = (pic.shape[1] - side) // 2
    layer = P.copy(); layer[rr[1]:rr[1] + side, rr[0]:rr[0] + side] = pic[oy_:oy_ + side, ox_:ox_ + side]
    yy = np.linspace(1, 0, h)[:, None, None]
    layer = layer + 26 * yy ** 2  # glass sheen
    rim = (cv2.dilate(tm, np.ones((5, 5), np.uint8)).astype(np.float32) - cv2.erode(tm, np.ones((3, 3), np.uint8)))[..., None] / 255
    layer = layer * (1 - 0.45 * rim) + 255 * 0.45 * rim
    sprite = P * (1 - tmf[..., None]) + layer * tmf[..., None]
    sprite = sprite * (1 - pill[..., None]) + P * pill[..., None]
    diff = sprite - P
    cover = np.clip(cv2.dilate(tm, np.ones((5, 5), np.uint8)).astype(np.float32) / 255, 0, 1) * (1 - pill)
    T = cv2.cvtColor(ref[y0:y1, x0:x1], cv2.COLOR_BGR2GRAY).astype(np.float32)
    cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
    track = {}
    for i in range(enter, 662):
        G = cv2.cvtColor(frames[i], cv2.COLOR_BGR2GRAY).astype(np.float32)
        S = G[int(cy - 200):int(cy + 200), int(cx - 200):int(cx + 200)]
        best = (-1,)
        for s in np.arange(0.2, 1.12, 0.02):
            t = cv2.resize(T, None, fx=s, fy=s)
            r = cv2.matchTemplate(S, t, cv2.TM_CCOEFF_NORMED)
            _, mv, _, ml = cv2.minMaxLoc(r)
            if mv > best[0]: best = (mv, s, int(cx - 200) + ml[0] + t.shape[1] / 2 - cx, int(cy - 200) + ml[1] + t.shape[0] / 2 - cy)
        track[i] = best
    good = [i for i in track if track[i][0] >= 0.72]
    g0 = min(good); gl = max(good)
    # smooth steady part
    arr = np.array([track[i][1:] for i in range(g0, gl + 1)])
    ker = np.ones(5) / 5
    sm = np.stack([np.convolve(np.pad(arr[:, j], 2, mode='edge'), ker, 'valid') for j in range(3)], 1)
    params = {i: sm[i - g0] for i in range(g0, gl + 1)}
    for i in range(enter, g0):  # pop-in: grow from the tile centre
        u = (i - enter + 1) / (g0 - enter + 1)
        s = 0.3 + (params[g0][0] - 0.3) * u
        params[i] = np.array([s, params[g0][1] * u, params[g0][2] * u])
    bg = frames[enter - 2].astype(np.float32)
    ones = np.ones((h, w_), np.float32)
    Ms = {}
    for i in sorted(params):
        s, dx, dy = params[i]
        Ms[i] = np.float32([[s, 0, X0 * s + cx * (1 - s) + dx], [0, s, Y0 * s + cy * (1 - s) + dy]])
    # card flips out around its left edge: per-icon horizontal squeeze fits
    ex = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'golden6_exit_fit.json')))[k]
    for k_, (sc_, sx, sy, ncx, ncy) in ex.items():
        if int(k_) >= 654 and sc_ >= 0.7:
            Ms[int(k_)] = np.float32([[sx, 0, ncx + sx * (X0 - cx)], [0, sy, ncy + sy * (Y0 - cy)]])
    for i in sorted(Ms):
        M = Ms[i]
        d = cv2.warpAffine(diff, M, (1080, 1920))
        m = cv2.warpAffine(ones, M, (1080, 1920))[..., None]
        a = 1.0
        if i < g0 + 3:
            o = cv2.warpAffine(P, M, (1080, 1920)); mm = np.abs(cv2.warpAffine(diff, M, (1080, 1920))).sum(2) > 30
            F = frames[i].astype(np.float32)[mm]; O = o[mm]; Bg = bg[mm]
            a = float(np.clip(((F - Bg) * (O - Bg)).sum() / (((O - Bg) ** 2).sum() + 1e-6), 0, 1))
        F = frames[i].astype(np.float32)
        if a >= 0.95:
            o = cv2.warpAffine(P, M, (1080, 1920)); sw = cv2.warpAffine(sprite, M, (1080, 1920))
            cw = cv2.warpAffine(cover, M, (1080, 1920))[..., None]
            light = cv2.GaussianBlur(F - o, (0, 0), 10)
            out = F * (1 - cw) + cw * (sw + light)
        else:
            out = F + a * m * d
        frames[i] = np.clip(out, 0, 255).astype(np.uint8)
    print(k, 'enter', enter, 'good', g0, gl)

p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', '1080x1920', '-r', '30', '-i', '-',
                      '-c:v', 'libx264', '-crf', '16', '-preset', 'medium', '-pix_fmt', 'yuv420p', outp], stdin=subprocess.PIPE)
for f in frames: p.stdin.write(f.tobytes())
p.stdin.close(); p.wait()
