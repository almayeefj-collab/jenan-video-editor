#!/usr/bin/env python3
"""يقسم فيديو الجلسة الحوارية لأجزاء ويركّب عليها بطاقة البداية وأسئلة المحاورة وأسماء المتحدثين.

الاستخدام:
    python3 tools/panel_parts.py SOURCE.mp4 scripts/panel-session.json OUT_DIR [--only 3]

ملف الـ JSON فيه:
  cuts:      أوقات القطع بالثواني (بداية كل جزء بعد الأول) — على سكتة بين الجمل
  questions: [{at, dur, to, text}]  سؤال المحاورة، يظهر من at لمدة dur ثانية
  names:     [{at, who}]            اسم المتحدث تحت (يظهر 6 ثواني)
  hooks:     {"رقم الجزء": {from, to, text, key, highlight, freeze?}}  جملة قوية أول الفيديو كتشويق:
             زوم وضربة على الكلمة المفتاحية (key = بدايتها)، وتجميد مع صدى بعدها، وانتقالات بووش وفلاش
  next_card: true                   بطاقة «يتبع… الجزء التالي» (2s) آخر كل جزء غير الأخير
  exact:     180                    طول كل فيديو بالضبط بالثواني (يتعدّل طول السكتات عشان يطابق)
  trims:     [[from, to]]           مقاطع تنشال (مجاملات وكلام تنظيمي) عشان كل جزء ما يتعدى 3 دقائق
السكتات الطويلة تنضغط تلقائياً، وأوقات الأسئلة والأسماء تتحول لتوقيت الجزء بعد الاختصار.
كل جزء = بطاقة بداية (Remotion) + المقطع الأصلي بصوته مع الصور الشفافة فوقه، والجزء الأخير ينتهي ببطاقة ختام.
"""
import argparse
import json
import os
import re
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
REMOTION = os.path.join(ROOT, 'remotion')
FADE = 0.4      # ظهور واختفاء الصور
NAME_DUR = 6.0  # مدة اسم المتحدث
MUSIC = os.path.join(REMOTION, 'public', 'c46', 'soft.mp3')
SIL_MIN = 0.5   # السكتة اللي طولها كذا أو أكثر تنضغط
SIL_KEEP = 0.3  # ...لهالطول
MAX_LEN = 180.0 # حد الريلز
SFX = os.path.join(REMOTION, 'public', 'sfx')
HOOK_FREEZE = 1.4  # تجميد بعد الكلمة المفتاحية
HOOK_SFX = ['whoosh.wav', 'impact.wav', 'swoosh-up.wav']


def run(cmd, **kw):
    print('  $', ' '.join(str(c) for c in cmd)[:200], flush=True)
    subprocess.run([str(c) for c in cmd], check=True, **kw)


def remotion(kind, comp, out, props):
    args = ['npx', 'remotion', kind, 'src/index.ts', comp, out, '--props=' + json.dumps(props, ensure_ascii=False), '--log=error']
    if kind == 'still':
        args.append('--image-format=png')
    else:
        args += ['--codec=h264', '--crf=18']
    run(args, cwd=REMOTION)


def duration(path):
    out = subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', path])
    return float(out)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('source')
    ap.add_argument('config')
    ap.add_argument('out')
    ap.add_argument('--only', type=int, nargs='*')
    ap.add_argument('--light', action='store_true', help='ملفات أخف (~50-65MB للجزء) تنحفظ وتنرفع بسهولة من الجوال')
    a = ap.parse_args()

    cfg = json.load(open(a.config))
    total = duration(a.source)
    bounds = [cfg.get('start', 0.0)] + cfg['cuts'] + [cfg.get('end', total)]
    parts = len(bounds) - 1
    work = os.path.join(a.out, 'work')
    os.makedirs(work, exist_ok=True)
    # كل جلسة لها مفتاح في remotion/src/panel/sessions.ts ومجلد لقطات داخل public/
    session = cfg.get('session', 'mental')
    sdir = cfg.get('assets', 'footage/panel')
    pub = os.path.join(REMOTION, 'public', sdir)
    os.makedirs(pub, exist_ok=True)
    S = {'session': session}

    for i in range(parts):
        n = i + 1
        if a.only and n not in a.only:
            continue
        start, end = bounds[i], bounds[i + 1]
        print(f'== الجزء {n}/{parts}: {start:.1f} → {end:.1f}', flush=True)
        tag = f'{n:02d}'

        # خلفية بطاقة البداية: لقطة من وسط الجزء
        bg = f'bg{tag}.jpg'
        run(['ffmpeg', '-v', 'error', '-y', '-ss', start + min(60, (end - start) / 2), '-i', a.source, '-frames:v', 1, '-q:v', 3, os.path.join(pub, bg)])
        intro = os.path.join(work, f'intro{tag}.mp4')
        remotion('render', 'PanelIntro', intro, {**S, 'part': n, 'parts': parts, 'bg': f'{sdir}/{bg}'})
        outro = None
        if n == parts:
            outro = os.path.join(work, 'outro.mp4')
            remotion('render', 'PanelOutro', outro, {**S, 'bg': f'{sdir}/{bg}'})
        elif cfg.get('next_card'):
            # «يتبع… الجزء التالي» آخر كل جزء غير الأخير
            outro = os.path.join(work, f'next{tag}.mp4')
            remotion('render', 'PanelNext', outro, {**S, 'bg': f'{sdir}/{bg}', 'next': n + 1})
        intro_d = duration(intro)
        od = duration(outro) if outro else 0.0

        # الهوك: جملة قوية من المقابلة تطلع أول الفيديو كتشويق، ونصها مكتوب عليها
        hook = cfg.get('hooks', {}).get(str(n))
        grid = lambda t: round(t * 25) / 25
        # الهوك = المقطع لين آخر الكلمة المفتاحية + تجميد على آخر فريم (مع زوم بطيء وصدى الكلمة)
        hook_a = grid(hook['to'] - hook['from']) if hook else 0.0
        hook_f = grid(hook.get('freeze', HOOK_FREEZE)) if hook else 0.0
        hook_d = hook_a + hook_f
        hook_png = None
        if hook:
            hook_png = os.path.join(work, f'hook{tag}.png')
            remotion('still', 'PanelHook', hook_png, {**S, 'text': hook['text'], 'who': hook.get('who', ''), 'highlight': hook.get('highlight', '')})

        # المقاطع اللي تنحفظ (بتوقيت داخل الجزء): الجزء كامل ناقص الاختصارات وناقص السكتات الطويلة.
        # مع "exact": طول السكتات يتعدّل لين يطلع الفيديو كامل بالطول المطلوب بالضبط
        if cfg.get('exact'):
            target = grid(cfg['exact'] - intro_d - od - hook_d)
            keep, k = fit_segments(a.source, start, end, cfg.get('trims', []), target)
            print(f'   طول السكتة المحفوظة {k:.2f}s → المقطع {target:.2f}s', flush=True)
        else:
            keep = keep_segments(a.source, start, end, cfg.get('trims', []))
        body_dur = sum(b - a_ for a_, b in keep)
        tmap = lambda t: sum(max(0.0, min(t - start, b) - a_) for a_, b in keep)

        # الصور الشفافة اللي تركب فوق المقطع: [(png, from, to)] بتوقيت المقطع بعد الاختصار
        layers = []
        badge = os.path.join(work, f'badge{tag}.png')
        remotion('still', 'PanelBadge', badge, {**S, 'part': n, 'parts': parts})
        layers.append((badge, 1.0, body_dur))
        for k, q in enumerate(cfg['questions']):
            if start <= q['at'] < end:
                png = os.path.join(work, f'q{tag}_{k}.png')
                props = {**S, 'text': q['text']}
                for key in ('to', 'from'):
                    if q.get(key):
                        props[key] = q[key]
                remotion('still', 'PanelQuestion', png, props)
                t0 = tmap(q['at'])
                layers.append((png, t0, min(t0 + q['dur'], body_dur)))
        for k, nm in enumerate(cfg['names']):
            if start <= nm['at'] < end:
                png = os.path.join(work, f'name_{nm["who"]}.png')
                if not os.path.exists(png):
                    remotion('still', 'PanelLowerThird', png, {**S, 'who': nm['who']})
                t0 = tmap(nm['at'])
                layers.append((png, t0, min(t0 + NAME_DUR, body_dur)))

        cmd = ['ffmpeg', '-v', 'error', '-stats', '-y', '-i', intro, '-ss', start, '-t', end - start, '-i', a.source]
        for png, _, _ in layers:
            cmd += ['-loop', 1, '-t', body_dur, '-i', png]
        nxt = 2 + len(layers)
        cmd += ['-i', MUSIC]
        if outro:
            cmd += ['-i', outro, '-i', MUSIC]
        hk = nxt + (3 if outro else 1)
        if hook:
            cmd += ['-ss', hook['from'], '-t', hook_a, '-i', a.source, '-loop', 1, '-t', hook_d, '-i', hook_png]
            for sfx in HOOK_SFX:
                cmd += ['-i', os.path.join(SFX, sfx)]
        sel = '+'.join(f'gte(t,{a_:.3f})*lt(t,{b:.3f})' for a_, b in keep)
        f = [f"[1:v]fps=25,scale=1920:1080:flags=lanczos,setsar=1,select='{sel}',setpts=N/(25*TB),format=yuv420p,fade=in:st=0:d=0.5,fade=out:st={body_dur - 0.6:.2f}:d=0.6[b0]"]
        cur = 'b0'
        for j, (_, t0, t1) in enumerate(layers):
            src = 2 + j
            f.append(f'[{src}:v]format=rgba,fade=in:st={t0:.2f}:d={FADE}:alpha=1,fade=out:st={t1 - FADE:.2f}:d={FADE}:alpha=1[l{j}]')
            f.append(f"[{cur}][l{j}]overlay=0:0:enable='between(t,{t0:.2f},{t1:.2f})'[b{j + 1}]")
            cur = f'b{j + 1}'
        # صوت البطاقة: موسيقى هادئة تختفي قبل الكلام
        f.append(f'[{nxt}:a]atrim=0:{intro_d:.2f},asetpts=PTS-STARTPTS,volume=0.35,afade=in:st=0:d=0.5,afade=out:st={intro_d - 1.0:.2f}:d=1.0,aformat=sample_rates=48000:channel_layouts=stereo[ia]')
        # الصوت يتقطع بدقة 1ms على نفس المقاطع عشان يبقى متزامن مع الصورة
        f.append(f"[1:a]aformat=sample_rates=48000:channel_layouts=stereo,asetnsamples=n=48:p=0,aselect='{sel}',asetpts=N/SR/TB,afade=in:st=0:d=0.4,afade=out:st={body_dur - 0.6:.2f}:d=0.6[ba]")
        f.append('[0:v]fps=25,format=yuv420p,setsar=1[iv]')
        f.append(f'[{cur}]setsar=1[bv]')
        if hook:
            f += hook_filters(hk, hook, hook_a, hook_f, hook_d)
        H = '[hv][ha]' if hook else ''
        nseg = 1 if hook else 0
        if outro:
            f.append(f'[{nxt + 2}:a]atrim=start={intro_d:.2f}:duration={od:.2f},asetpts=PTS-STARTPTS,volume=0.35,afade=in:st=0:d={min(1, od / 3):.2f},afade=out:st={od - min(1.5, od / 2):.2f}:d={min(1.5, od / 2):.2f},aformat=sample_rates=48000:channel_layouts=stereo[oa]')
            f.append(f'[{nxt + 1}:v]fps=25,format=yuv420p,setsar=1[ov]')
            f.append(f'{H}[iv][ia][bv][ba][ov][oa]concat=n={3 + nseg}:v=1:a=1[v][a]')
        else:
            f.append(f'{H}[iv][ia][bv][ba]concat=n={2 + nseg}:v=1:a=1[v][a]')

        out = os.path.join(a.out, f'الجلسة-الحوارية-الجزء-{tag}.mp4')
        cmd += ['-filter_complex', ';'.join(f), '-map', '[v]', '-map', '[a]',
                '-c:v', 'libx264', '-preset', 'fast', '-pix_fmt', 'yuv420p', '-r', 25]
        cmd += (['-crf', 23, '-maxrate', '3M', '-bufsize', '6M', '-profile:v', 'high', '-level', '4.0', '-c:a', 'aac', '-b:a', '128k']
                if a.light else ['-crf', 21, '-c:a', 'aac', '-b:a', '192k'])
        cmd += ['-movflags', '+faststart', out]
        run(cmd)
        d = duration(out)
        print(f'   ✓ {out}  ({d:.2f}s){"  ⚠ أطول من 3 دقائق" if d > MAX_LEN + 0.01 else ""}', flush=True)


def hook_filters(hk, hook, A, F, D):
    """مؤثرات الهوك: فلاش أبيض + ووش بالبداية، زوم سريع على الكلمة المفتاحية مع ضربة، تجميد على آخر فريم
    مع زوم بطيء وصدى الكلمة يتكرر ويخفت، وسووش + فلاش أبيض للانتقال لبطاقة البداية."""
    K = round((hook.get('key', hook['to'] - 0.6) - hook['from']) * 25) / 25  # بداية الكلمة المفتاحية داخل الهوك
    z = (f"if(lt(it,{K:.2f}),1+0.08*max(0,1-it/0.35),"
         f"1+0.13*min(1,(it-{K:.2f})/0.15)+0.05*max(0,it-{K + 0.15:.2f}))")
    v = [
        f"[{hk}:v]fps=25,scale=1920:1080:flags=lanczos,setsar=1,trim=duration={A:.2f},setpts=PTS-STARTPTS,"
        f"tpad=stop_mode=clone:stop_duration={F:.2f},"
        f"zoompan=z='{z}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=1920x1080:fps=25,"
        f"format=yuv420p,trim=duration={D:.2f},setpts=PTS-STARTPTS[h0]",
        f"[{hk + 1}:v]format=rgba,fade=in:st=0:d=0.08:alpha=1[hl]",
        f"[h0][hl]overlay=0:0,fade=in:st=0:d=0.22:color=white,fade=out:st={D - 0.18:.2f}:d=0.18:color=white,setsar=1[hv]",
    ]
    fmt = 'aformat=sample_rates=48000:channel_layouts=stereo'
    w = K  # الصدى ياخذ الكلمة المفتاحية من بدايتها لآخر المقطع
    s1, s2, s3 = hk + 2, hk + 3, hk + 4
    echo = hook.get('echo', True)  # "echo": false يشيل الصدى (يتلخبط إذا الجملة طويلة بعد الكلمة المفتاحية)
    a = [
        f"[{hk}:a]{fmt},atrim=duration={A:.2f},asetpts=PTS-STARTPTS,asplit=2[hm][hw]" if echo else
        f"[{hk}:a]{fmt},atrim=duration={A:.2f},asetpts=PTS-STARTPTS[hm]",
        f"[hm]afade=in:st=0:d=0.08,afade=out:st={A - 0.08:.2f}:d=0.08,apad=whole_dur={D:.2f}[hmain]",
        # الكلمة المفتاحية تتكرر 3 مرات بعدها وتخفت (صدى)، مع شوي تصفية عشان يبين بعيد
    ]
    if echo:
        a += [
        f"[hw]atrim=start={w:.2f},asetpts=PTS-STARTPTS,highpass=f=250,lowpass=f=5000,asplit=3[e1][e2][e3]",
        f"[e1]volume=0.75,adelay={int((A - 0.05) * 1000)}|{int((A - 0.05) * 1000)}[d1]",
        f"[e2]volume=0.48,adelay={int((A + 0.35) * 1000)}|{int((A + 0.35) * 1000)}[d2]",
        f"[e3]volume=0.26,adelay={int((A + 0.75) * 1000)}|{int((A + 0.75) * 1000)}[d3]",
        ]
    a += [
        f"[{s1}:a]{fmt},volume=0.55[x1]",
        f"[{s2}:a]{fmt},volume=0.45,adelay={int(K * 1000)}|{int(K * 1000)}[x2]",
        f"[{s3}:a]{fmt},volume=0.55,adelay={int(max(0, D - 0.45) * 1000)}|{int(max(0, D - 0.45) * 1000)}[x3]",
        f"[hmain]{'[d1][d2][d3]' if echo else ''}[x1][x2][x3]amix=inputs={7 if echo else 4}:normalize=0:duration=first,atrim=duration={D:.2f},afade=out:st={D - 0.2:.2f}:d=0.2[ha]",
    ]
    return v + a


_SIL_CACHE = {}


def silences(source, start, end, min_len):
    """السكتات (بتوقيت داخل الجزء) اللي طولها min_len أو أكثر."""
    key = (source, start, end, min_len)
    if key not in _SIL_CACHE:
        log = subprocess.run(['ffmpeg', '-v', 'info', '-ss', str(start), '-t', str(end - start), '-i', source, '-vn',
                              '-af', f'silencedetect=n=-32dB:d={min_len}', '-f', 'null', '-'], capture_output=True, text=True).stderr
        starts = [float(x) for x in re.findall(r'silence_start: ([\d.]+)', log)]
        ends = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', log)]
        _SIL_CACHE[key] = list(zip(starts, ends))
    return _SIL_CACHE[key]


def keep_segments(source, start, end, trims, sil_min=SIL_MIN, sil_keep=SIL_KEEP):
    """الجزء [start,end] ناقص الاختصارات اليدوية، وكل سكتة طولها sil_min أو أكثر تنضغط لـ sil_keep.
    الحدود على شبكة الفريمات (0.04s) عشان الصوت والصورة ينقصون بنفس المقدار."""
    cut = [(s0 + sil_keep / 2, s1 - sil_keep / 2) for s0, s1 in silences(source, start, end, sil_min) if s1 - s0 > sil_keep]
    cut += [(max(0.0, t0 - start), min(end - start, t1 - start)) for t0, t1 in trims if t1 > start and t0 < end]
    grid = lambda t: round(t * 25) / 25
    cut = sorted((grid(a), grid(b)) for a, b in cut if grid(b) > grid(a))
    keep, t = [], 0.0
    for a, b in cut:
        if a > t:
            keep.append((t, a))
        t = max(t, b)
    L = grid(end - start)
    if L > t:
        keep.append((t, L))
    return [(a, b) for a, b in keep if b - a >= 0.04]


def fit_segments(source, start, end, trims, target):
    """مقاطع طولها الكلي = target بالضبط (على شبكة الفريمات): نغيّر طول السكتة اللي تنحفظ لين يطابق،
    والفرق الباقي (فريمات قليلة) ينضاف/ينقص من آخر مقطع."""
    total = lambda k: sum(b - a for a, b in k)
    lo, hi = 0.08, 30.0
    if total(keep_segments(source, start, end, trims, 0.3, lo)) > target + 0.02:
        raise SystemExit(f'   ✗ المحتوى أطول من المطلوب حتى بأقصى ضغط ({total(keep_segments(source, start, end, trims, 0.3, lo)):.1f}s > {target:.1f}s)')
    for _ in range(40):
        mid = (lo + hi) / 2
        if total(keep_segments(source, start, end, trims, 0.3, mid)) > target:
            hi = mid
        else:
            lo = mid
    keep = keep_segments(source, start, end, trims, 0.3, lo)
    diff = round((target - total(keep)) * 25)  # فريمات
    a, b = keep[-1]
    keep[-1] = (a, round((b + diff / 25) * 25) / 25)
    return keep, lo


if __name__ == '__main__':
    sys.exit(main())
