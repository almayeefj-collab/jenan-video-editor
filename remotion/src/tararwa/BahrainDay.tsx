// تهنئة شركة الطراروة الدولية لمملكة البحرين بالعيد الوطني — ريل عمودي
// الثيم (حسب مرجع العميل): سماء بيج دافية، علم البحرين يرفرف فوق يسار، «البحرين» بخط الرقعة بالأحمر،
// تحت: معالم البحرين (مركز التجارة العالمي، القلعة، المسجد) على البحر مع سفينة شراعية، والنهاية تعتيم مع الشعار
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
const SAND = '#E7CFAE';
const LOGO = 'brand/tararwa-logo.png';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const ease = Easing.bezier(0.65, 0, 0.35, 1);
const pr = (f: number, a: number, d = 18, e = ease) => interpolate(f, [a, a + d], [0, 1], {...clamp, easing: e});
const rise = (f: number, a: number, d = 20, dist = 40): React.CSSProperties => {
  const k = pr(f, a, d);
  return {opacity: k, transform: `translateY(${(1 - k) * dist}px)`, filter: `blur(${(1 - k) * 8}px)`};
};

// ===== السماء =====
const CLOUDS = new Array(9).fill(0).map((_, i) => ({
  x: random(`cx${i}`) * 1400 - 160, y: 260 + random(`cy${i}`) * 900, w: 360 + random(`cw${i}`) * 420, h: 90 + random(`ch${i}`) * 70, s: 0.15 + random(`cs${i}`) * 0.25,
}));
const Sky: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg, #EEE6DC 0%, #F5EEE4 35%, #F7E9D6 62%, #F2D6B4 74%, #E9C9A2 80%)'}}>
      {CLOUDS.map((c, i) => (
        <div key={i} style={{position: 'absolute', left: c.x + f * c.s, top: c.y, width: c.w, height: c.h, borderRadius: '50%', background: 'rgba(255,255,255,.55)', filter: 'blur(28px)'}} />
      ))}
      {/* هالة الشمس عند الأفق */}
      <div style={{position: 'absolute', left: 540 - 520, top: 1180 - 300, width: 1040, height: 600, borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(255,236,200,.9), rgba(255,236,200,0))'}} />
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

// ===== المعالم =====
const Skyline: React.FC<{f: number}> = ({f}) => {
  const sail = (side: number) => {
    const x = 455 + side * 70;
    return `M${x} 1560 L${x} 1215 Q${x + side * 90} 1330 ${x + side * 105} 1560 Z`;
  };
  const turbine = (y: number) => (
    <g key={y}>
      <rect x={455} y={y - 6} width={140} height={12} fill="#D7C2A6" />
      <circle cx={525} cy={y} r={30} fill="none" stroke="#9C8A74" strokeWidth={4} />
      <g transform={`rotate(${f * 6} 525 ${y})`} stroke="#7a6a58" strokeWidth={4}>
        <line x1={525} y1={y - 28} x2={525} y2={y + 28} /><line x1={500} y1={y + 14} x2={550} y2={y - 14} /><line x1={500} y1={y - 14} x2={550} y2={y + 14} />
      </g>
    </g>
  );
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
      <defs>
        <linearGradient id="sandL" x1="0" x2="1"><stop offset="0" stopColor="#E9D3B2" /><stop offset="1" stopColor="#C9A77F" /></linearGradient>
        <linearGradient id="glass" x1="0" x2="1"><stop offset="0" stopColor="#B9C6CF" /><stop offset="0.5" stopColor="#E6EDF0" /><stop offset="1" stopColor="#9FB0BC" /></linearGradient>
        <linearGradient id="far" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E7D8C6" /><stop offset="1" stopColor="#D9C3A6" /></linearGradient>
      </defs>
      {/* مباني بعيدة */}
      {[[300, 1400, 40, 150], [610, 1380, 46, 180], [670, 1420, 34, 140], [880, 1430, 40, 130], [990, 1410, 46, 150], [250, 1440, 30, 120]].map(([x, y, w, h], i) => (
        <rect key={i} x={x} y={y} width={w} height={h + 40} fill="url(#far)" opacity={0.85} />
      ))}
      {/* مركز البحرين التجاري العالمي */}
      <path d={sail(-1)} fill="url(#glass)" />
      <path d={sail(1)} fill="url(#glass)" />
      <path d={`M455 1560 L455 1215`} stroke="#8B9BA6" strokeWidth={3} />
      <path d={`M595 1560 L595 1215`} stroke="#8B9BA6" strokeWidth={3} />
      {[1295, 1385, 1475].map(turbine)}
      {/* المسجد */}
      <g>
        <rect x={720} y={1460} width={260} height={100} fill="url(#sandL)" />
        <path d="M770 1460 Q850 1360 930 1460 Z" fill="#E8D5B8" />
        <rect x={846} y={1378} width={8} height={26} fill="#C8A26B" />
        {[740, 960].map((x) => (
          <g key={x}>
            <rect x={x - 12} y={1370} width={24} height={190} fill="url(#sandL)" />
            <rect x={x - 18} y={1410} width={36} height={10} fill="#C9A77F" />
            <path d={`M${x - 12} 1370 L${x} 1335 L${x + 12} 1370 Z`} fill="#C9A77F" />
          </g>
        ))}
        {[760, 800, 900, 940].map((x) => (<path key={x} d={`M${x} 1560 V1505 Q${x + 12} 1488 ${x + 24} 1505 V1560`} fill="#B48F63" />))}
      </g>
      {/* القلعة */}
      <g>
        <rect x={20} y={1430} width={290} height={130} fill="url(#sandL)" />
        {new Array(12).fill(0).map((_, i) => (<rect key={i} x={22 + i * 24} y={1418} width={14} height={14} fill="#D9BE98" />))}
        <rect x={60} y={1360} width={70} height={200} fill="#E2C9A6" />
        {new Array(3).fill(0).map((_, i) => (<rect key={i} x={62 + i * 24} y={1348} width={14} height={14} fill="#D9BE98" />))}
        <rect x={200} y={1380} width={90} height={180} rx={10} fill="#DCC29C" />
        <rect x={150} y={1480} width={30} height={80} rx={14} fill="#8E6B48" />
        <line x1={95} y1={1360} x2={95} y2={1290} stroke="#7a5b3d" strokeWidth={4} />
        <path d={`M95 1292 L${135 + Math.sin(f / 5) * 4} ${1302 + Math.sin(f / 4) * 3} L95 1314 Z`} fill={RED} />
      </g>
      {/* الشاطئ */}
      <rect x={0} y={1552} width={1080} height={14} fill="#CFAE84" />
    </svg>
  );
};

const Dhow: React.FC<{f: number}> = ({f}) => {
  const x = 610 + f * 0.25;
  const y = 1690 + Math.sin(f / 11) * 5;
  const r = Math.sin(f / 13) * 2;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r})`}>
      <path d="M-120 0 Q-60 40 90 30 L140 -14 L-140 -20 Z" fill="#7A3E1E" />
      <path d="M-130 -18 L140 -14" stroke="#B5763F" strokeWidth={6} />
      <line x1={0} y1={-20} x2={10} y2={-150} stroke="#5A3218" strokeWidth={6} />
      <path d="M8 -146 Q80 -90 60 -24 L4 -24 Z" fill="#F3E8D6" opacity={0.95} />
      <rect x={-90} y={-40} width={60} height={22} fill="#8E4F28" />
    </g>
  );
};

const Water: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1566, bottom: 0, background: 'linear-gradient(180deg, #E8CDA9 0%, #D9B892 30%, #B9A38C 70%, #9E8E80 100%)'}} />
      {/* انعكاس المعالم */}
      <div style={{position: 'absolute', left: 0, top: 1566, width: 1080, height: 354, overflow: 'hidden', opacity: 0.38, filter: 'blur(3px)'}}>
        <div style={{position: 'absolute', left: 0, top: -1566, width: 1080, height: 1920, transform: 'scaleY(-1)', transformOrigin: '50% 1566px'}}>
          <Skyline f={f} />
        </div>
      </div>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        {new Array(16).fill(0).map((_, i) => {
          const y = 1590 + i * 20;
          const off = ((f * (1 + i * 0.1)) % 200) - 100;
          return <path key={i} d={`M${-100 + off} ${y} Q${200 + off} ${y - 5} ${500 + off} ${y} T${1100 + off} ${y} T${1700 + off} ${y}`} stroke="rgba(255,248,235,.35)" strokeWidth={2} fill="none" />;
        })}
        <Dhow f={f} />
      </svg>
    </>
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
    <div style={{position: 'absolute', top: 440, left: 40, right: 40, textAlign: 'center', direction: 'rtl', opacity: out}}>
      <div style={{fontFamily: RUQAA, fontSize: 70, color: RED, lineHeight: 1, ...rise(f, 12)}}>اليوم الوطني</div>
      <div style={{position: 'relative', fontFamily: RUQAA, fontSize: 250, lineHeight: 1.15, clipPath: `inset(0 0 0 ${(1 - wipe) * 100}%)`}}>
        <span style={{background: `linear-gradient(100deg, ${DEEP} 0%, ${RED} ${shine - 12}%, #F0A3A3 ${shine}%, ${RED} ${shine + 12}%, ${DEEP} 100%)`, WebkitBackgroundClip: 'text', color: 'transparent', padding: '0 20px 30px'}}>البحرين</span>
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
  const scene = interpolate(f, [0, total], [1.0, 1.05]);
  return (
    <AbsoluteFill style={{background: '#F5EEE4', overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: `scale(${scene})`, transformOrigin: '50% 80%'}}>
        <Sky />
        <div style={{position: 'absolute', inset: 0, transform: `translateY(${(1 - pr(f, 0, 40, Easing.out(Easing.cubic))) * 120}px)`}}>
          <Skyline f={f} />
        </div>
        <Water />
      </AbsoluteFill>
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
