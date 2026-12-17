// تهنئة شركة الطراروة الدولية لمملكة البحرين بالعيد الوطني — ريل عمودي
// الثيم (حسب مرجع العميل): سماء بيج دافية، علم البحرين يرفرف فوق يسار، «البحرين» بخط الرقعة بالأحمر،
// تحت: صورة معالم البحرين (مولّدة بـ Higgsfield: مركز التجارة العالمي، القلعة، مسجد الفاتح، سفينة)، والنهاية تعتيم مع الشعار
import React from 'react';
import {loadFont} from '@remotion/fonts';
import {AbsoluteFill, Audio, Easing, Img, interpolate, random, staticFile, useCurrentFrame} from 'remotion';
import {fontFamily} from '../reel/font';

export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const DURATION = 12.5;
export const totalFrames = () => Math.round(DURATION * FPS);

const RUQAA = 'Aref Ruqaa';
loadFont({family: RUQAA, url: staticFile('fonts/ArefRuqaa-Bold.woff2'), weight: '700'});

const RED = '#C8102E';
const DEEP = '#8E0C22';
const INK = '#4A2C20';
const LOGO = 'brand/tararwa-logo.png';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const ease = Easing.bezier(0.65, 0, 0.35, 1);
const pr = (f: number, a: number, d = 18, e = ease) => interpolate(f, [a, a + d], [0, 1], {...clamp, easing: e});
const rise = (f: number, a: number, d = 20, dist = 40): React.CSSProperties => {
  const k = pr(f, a, d);
  return {opacity: k, transform: `translateY(${(1 - k) * dist}px)`, filter: `blur(${(1 - k) * 8}px)`};
};

// ===== الخلفية: صورة معالم البحرين (مولّدة بـ Higgsfield) + غيوم خفيفة تمشي =====
const CLOUDS = new Array(6).fill(0).map((_, i) => ({
  x: random(`cx${i}`) * 1400 - 160, y: 200 + random(`cy${i}`) * 700, w: 380 + random(`cw${i}`) * 420, h: 80 + random(`ch${i}`) * 60, s: 0.2 + random(`cs${i}`) * 0.3,
}));
const Background: React.FC = () => {
  const f = useCurrentFrame();
  const z = interpolate(f, [0, totalFrames()], [1.0, 1.06]);
  return (
    <AbsoluteFill style={{background: '#EFE3D2'}}>
      <Img src={staticFile('bahrain/skyline.png')} style={{position: 'absolute', left: -28, top: 0, width: 1136, height: 2020, transform: `scale(${z})`, transformOrigin: '50% 62%'}} />
      {CLOUDS.map((c, i) => (
        <div key={i} style={{position: 'absolute', left: c.x + f * c.s, top: c.y, width: c.w, height: c.h, borderRadius: '50%', background: 'rgba(255,250,242,.35)', filter: 'blur(30px)'}} />
      ))}
      {/* لمعة خفيفة على الماي */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 1560, height: 360, background: `linear-gradient(90deg, transparent ${((f * 0.6) % 160) - 40}%, rgba(255,240,215,.18) ${((f * 0.6) % 160) - 20}%, transparent ${(f * 0.6) % 160}%)`}} />
    </AbsoluteFill>
  );
};

// ===== علم البحرين يرفرف =====
const Flag: React.FC = () => {
  const f = useCurrentFrame();
  const X0 = -60, Y0 = 40, FW = 700, FH = 360;
  const t = f / 7;
  const pt = (u: number, v: number) => {
    const amp = 34 * Math.pow(u, 0.8);
    const w = Math.sin(u * 7.2 - t) * amp + Math.sin(u * 3.1 - t * 0.6 + v * 1.4) * amp * 0.35;
    return [X0 + u * FW - Math.abs(w) * 0.12, Y0 + v * FH + w + u * 22] as const;
  };
  const N = 48;
  const edge = (v0: number, v1: number, u: number) => {
    const out: string[] = [];
    for (let i = 0; i <= 20; i++) {
      const v = v0 + ((v1 - v0) * i) / 20;
      const [x, y] = pt(u, v);
      out.push(`${x.toFixed(1)} ${y.toFixed(1)}`);
    }
    return out;
  };
  const row = (v: number, u0: number, u1: number) => {
    const out: string[] = [];
    for (let i = 0; i <= N; i++) {
      const u = u0 + ((u1 - u0) * i) / N;
      const [x, y] = pt(u, v);
      out.push(`${x.toFixed(1)} ${y.toFixed(1)}`);
    }
    return out;
  };
  // حد الأبيض المسنن: ٥ رؤوس
  const UB = 0.26, UT = 0.36;
  const zig: string[] = [];
  for (let k = 0; k <= 10; k++) {
    const v = k / 10;
    const [x, y] = pt(k % 2 ? UT : UB, v);
    zig.push(`${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  const red = [...row(0, UB, 1), ...edge(0, 1, 1), ...row(1, UB, 1).reverse(), ...zig.slice().reverse()];
  const white = [...row(0, 0, UB), ...zig, ...row(1, 0, UB).reverse()];
  // ظل الطيات
  const strips = new Array(N).fill(0).map((_, i) => {
    const u0 = i / N, u1 = (i + 1) / N;
    const slope = Math.cos(((u0 + u1) / 2) * 7.2 - t) * Math.pow((u0 + u1) / 2, 0.8);
    const pts = [...row(0, u0, u1).filter((_, k) => k === 0 || k === N), ...row(1, u0, u1).filter((_, k) => k === 0 || k === N).reverse()];
    return {d: `M${pts.join(' L')}Z`, c: slope > 0 ? '255,255,255' : '0,0,0', o: Math.min(0.32, Math.abs(slope) * 0.32)};
  });
  const k = pr(f, 0, 24);
  return (
    <svg width={1080} height={520} style={{position: 'absolute', left: 0, top: 0, opacity: k, transform: `translateX(${(1 - k) * -120}px)`}}>
      <defs>
        <filter id="fs" x="-10%" y="-10%" width="130%" height="140%"><feDropShadow dx="0" dy="14" stdDeviation="14" floodColor="#6b3a1d" floodOpacity="0.22" /></filter>
      </defs>
      <g filter="url(#fs)">
        <path d={`M${white.join(' L')}Z`} fill="#FBF8F3" />
        <path d={`M${red.join(' L')}Z`} fill={RED} />
        {strips.map((s, i) => (<path key={i} d={s.d} fill={`rgba(${s.c},${s.o})`} />))}
      </g>
    </svg>
  );
};

const END = 290;

// ===== النصوص =====
const Titles: React.FC = () => {
  const f = useCurrentFrame();
  const out = 1 - pr(f, END, 16);
  const wipe = pr(f, 18, 34);
  const shine = interpolate(f, [60, 110], [-30, 130], clamp);
  return (
    <div style={{position: 'absolute', top: 425, left: 40, right: 40, textAlign: 'center', direction: 'rtl', opacity: out}}>
      <div style={{fontFamily: RUQAA, fontSize: 70, color: RED, lineHeight: 1, ...rise(f, 12)}}>اليوم الوطني</div>
      <div style={{position: 'relative', fontFamily: RUQAA, fontSize: 230, lineHeight: 1.12, clipPath: `inset(0 0 0 ${(1 - wipe) * 100}%)`}}>
        <span style={{color: RED, padding: '0 20px 30px', textShadow: '0 6px 18px rgba(142,12,34,.18)'}}>البحرين</span>
        {/* لمعة تمشي على الكلمة (قص عادي بدل background-clip عشان ما يطلع مربع أحمر بالرندر) */}
        <span style={{position: 'absolute', left: 0, right: 0, top: 0, color: '#F08A98', padding: '0 20px 30px', clipPath: `inset(0 ${Math.max(0, 100 - shine - 5)}% 0 ${Math.max(0, shine - 5)}%)`, opacity: shine > -5 && shine < 105 ? 0.9 : 0}}>البحرين</span>
      </div>
      <div style={{fontFamily, fontSize: 26, fontWeight: 700, letterSpacing: 8, color: DEEP, marginTop: -26, direction: 'ltr', ...rise(f, 40)}}>BAHRAIN NATIONAL DAY · 16 DECEMBER</div>
      <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, margin: '26px 0 22px', opacity: pr(f, 48, 16)}}>
        <div style={{width: 120 * pr(f, 48, 20), height: 2, background: `linear-gradient(90deg, transparent, ${RED})`}} />
        <div style={{width: 14, height: 14, background: RED, transform: 'rotate(45deg)'}} />
        <div style={{width: 120 * pr(f, 48, 20), height: 2, background: `linear-gradient(270deg, transparent, ${RED})`}} />
      </div>
      <div style={{fontFamily, fontSize: 52, fontWeight: 800, color: INK, lineHeight: 1.45, ...rise(f, 54)}}>كل عام ومملكة البحرين</div>
      <div style={{fontFamily, fontSize: 52, fontWeight: 800, color: INK, lineHeight: 1.45, ...rise(f, 62)}}>قيادةً وشعباً بخير وعز وازدهار</div>
      <div style={{fontFamily, fontSize: 32, fontWeight: 700, color: DEEP, marginTop: 22, lineHeight: 1.5, ...rise(f, 78)}}>
        شركة الطراروة الدولية تهنئ مملكة البحرين الشقيقة
        <br />
        بمناسبة العيد الوطني المجيد
      </div>
    </div>
  );
};

// ===== الختام: تعتيم + الشعار =====
const EndCard: React.FC = () => {
  const f = useCurrentFrame();
  const k = pr(f, END, 22);
  if (k <= 0) return null;
  return (
    <AbsoluteFill style={{direction: 'rtl', fontFamily, textAlign: 'center'}}>
      <AbsoluteFill style={{background: 'rgba(36,20,16,.78)', opacity: k}} />
      <div style={{position: 'absolute', top: 700, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <Img src={staticFile(LOGO)} style={{width: 300, height: 300, borderRadius: '50%', boxShadow: '0 0 0 8px rgba(255,255,255,.25), 0 20px 50px rgba(0,0,0,.5)', ...rise(f, END + 4, 20)}} />
        <div style={{marginTop: 36, fontSize: 58, fontWeight: 900, color: '#fff', ...rise(f, END + 14)}}>شركة الطراروة الدولية</div>
        <div style={{marginTop: 10, fontFamily: RUQAA, fontSize: 64, color: '#FFD9D9', ...rise(f, END + 22)}}>كل عام والبحرين بخير</div>
      </div>
    </AbsoluteFill>
  );
};

export const BahrainDay: React.FC = () => {
  const f = useCurrentFrame();
  const total = totalFrames();
  return (
    <AbsoluteFill style={{background: '#F5EEE4', overflow: 'hidden'}}>
      <Background />
      <Flag />
      <Img src={staticFile(LOGO)} style={{position: 'absolute', right: 48, top: 56, width: 170, height: 170, borderRadius: '50%', boxShadow: '0 10px 30px rgba(110,60,30,.3)', ...rise(f, 8, 18, -30)}} />
      <Titles />
      <EndCard />
      <AbsoluteFill style={{background: '#fff', opacity: 1 - pr(f, 0, 14)}} />
      <AbsoluteFill style={{background: '#000', opacity: pr(f, total - 18, 18)}} />
      <Audio src={staticFile('bahrain/music.wav')} volume={(fr) => interpolate(fr, [0, 8, total - 24, total], [0, 0.9, 0.9, 0], clamp)} />
    </AbsoluteFill>
  );
};
