// ريل «عضوية الطراروة للمؤتمرات والمعارض» — فيديو عمودي مصوّر + موشن جرافيك بهوية الطراروة
// البداية: تدرّج ألوان يغطي الشاشة كلها مع شعار المؤتمر، بعدين يختفي والشعار يروح للزاوية اليمين فوق.
// تحت: كابشن كلمة بكلمة. بالنص: بطاقات موشن لكل ميزة تقولها. والنهاية فيد أوت.
import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, interpolate, OffthreadVideo, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {fontFamily} from '../reel/font';

export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const DURATION = 37.37;
export const totalFrames = () => Math.round(DURATION * FPS);

const NAVY = '#0B1838';
const BLUE = '#2C64A3';
const SKY = '#7FB5E6';
const GOLD = '#0E2A66'; // كان ذهبي — صار كحلي حسب طلب العميل
const CREAM = '#FFF6E2';
const CONF_LOGO = 'brand/kicd-2026-logo.png';
const TAR_LOGO = 'brand/tararwa-logo.png';
const VIDEO = 'footage/tararwa/membership.mp4';
const MUSIC: string | null = 'music/tararwa-client.wav'; // موسيقى أرسلها العميل

// توقيت الكلام (ثواني) من التفريغ — الكلمات مصحّحة إملائياً
const WORDS: [number, number, string][] = [
  [0.02, 0.98, 'عضوية'], [0.98, 1.6, 'الطراروة'], [1.6, 2.84, 'للمؤتمرات'], [2.84, 3.76, 'والمعارض'],
  [3.76, 4.4, 'سارع'], [4.4, 4.96, 'وانضم'], [4.96, 5.7, 'إلينا'],
  [5.7, 6.48, 'والسبب'], [6.48, 7.04, 'أنّك'], [7.04, 7.5, 'يكون'], [7.5, 8.02, 'لك'], [8.02, 8.46, 'خصم'], [8.46, 9.74, '15%'],
  [9.74, 10.26, 'في'], [10.26, 10.88, 'إقامة'], [10.88, 11.6, 'الدورات'], [11.6, 12.3, 'والمعارض'],
  [12.3, 13.18, 'كذلك'], [13.18, 13.52, 'لك'], [13.52, 14.22, 'عضوية'], [14.22, 15.2, 'شخصية'],
  [15.2, 15.88, 'ولك'], [15.88, 16.74, 'أولوية'], [16.74, 17.08, 'في'], [17.08, 17.66, 'التسجيل'],
  [17.66, 17.78, 'في'], [17.78, 18.46, 'المؤتمر'], [18.46, 19.26, 'الدولي'], [19.26, 20.08, 'السنوي'],
  [20.08, 21.04, 'تلتقي'], [21.04, 21.8, 'بمجموعة'], [21.8, 22.06, 'من'], [22.06, 22.74, 'الخبراء'], [22.74, 23.74, 'والأكاديميين'],
  [23.74, 24.14, 'وإذا'], [24.14, 24.38, 'كنت'], [24.38, 25.0, 'مدرّباً'], [25.0, 25.56, 'لك'], [25.56, 25.98, 'الحق'],
  [25.98, 26.4, 'بأن'], [26.4, 26.82, 'يكون'], [26.82, 27.1, 'لك'], [27.1, 27.66, 'قاعة'],
  [27.66, 28.34, 'ويكون'], [28.34, 28.68, 'لك'], [28.68, 29.06, 'عدد'], [29.06, 29.26, 'من'], [29.26, 29.76, 'الحضور'],
  [29.76, 30.32, 'كل'], [30.32, 30.7, 'هذا'], [30.7, 31.54, 'وأكثر'],
  [31.54, 32.34, 'تواصلوا'], [32.34, 32.78, 'معنا'], [32.78, 33.2, 'على'], [33.2, 33.5, 'هذا'], [33.5, 33.98, 'الرقم'],
  [33.98, 34.92, 'واستمتعوا'], [34.92, 35.94, 'بالمميزات'], [35.94, 36.72, 'ننتظركم'],
];
// أسطر الكابشن: [أول كلمة، آخر كلمة]
const LINES: [number, number][] = [[0, 3], [4, 6], [7, 12], [13, 16], [17, 20], [21, 24], [25, 28], [29, 33], [34, 38], [39, 42], [43, 47], [48, 50], [51, 55], [56, 57], [58, 58]];

const INTRO_HOLD = 1.9; // التدرّج كامل لين هالثانية
const INTRO_OUT = 0.6;  // مدة اختفائه وانتقال الشعار للزاوية
const FADE = 1.0;       // فيد أوت النهاية

const sec = (f: number, fps: number) => f / fps;
const ease = Easing.bezier(0.22, 1, 0.36, 1);

// خلفية البداية — ثلاث خيارات رسمية
export type IntroVariant = 'navy' | 'studio' | 'marble';
const IntroBg: React.FC<{variant: IntroVariant; t: number; opacity: number}> = ({variant, t, opacity}) => {
  const pattern = (color: string, op: number) => (
    <svg width="100%" height="100%" style={{position: 'absolute', inset: 0, opacity: op}}>
      <defs>
        <pattern id={`geo-${variant}`} width="120" height="120" patternUnits="userSpaceOnUse">
          <path d="M60 6 L74 46 L114 60 L74 74 L60 114 L46 74 L6 60 L46 46 Z" fill="none" stroke={color} strokeWidth="2" />
          <rect x="38" y="38" width="44" height="44" transform="rotate(45 60 60)" fill="none" stroke={color} strokeWidth="1.5" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#geo-${variant})`} transform={`translate(0 ${-t * 12})`} />
    </svg>
  );
  const frame = (color: string) => (
    <>
      <div style={{position: 'absolute', inset: 46, border: `2px solid ${color}`, opacity: 0.7}} />
      <div style={{position: 'absolute', inset: 60, border: `1px solid ${color}`, opacity: 0.4}} />
    </>
  );
  const sweep = <AbsoluteFill style={{background: `linear-gradient(115deg, transparent ${20 + t * 25}%, rgba(255,255,255,0.12) ${30 + t * 25}%, transparent ${40 + t * 25}%)`}} />;
  if (variant === 'studio') {
    // نفس الاستوديو مضبّب مع طبقة كحلية شفافة
    return (
      <AbsoluteFill style={{opacity}}>
        <OffthreadVideo src={staticFile(VIDEO)} muted style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(28px) brightness(0.75)', transform: 'scale(1.15)'}} />
        <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(10,22,48,0.55), rgba(10,22,48,0.85))'}} />
        {sweep}
        {frame('#C9D6EA')}
      </AbsoluteFill>
    );
  }
  if (variant === 'marble') {
    // رخام كحلي داكن بعروق فضية
    return (
      <AbsoluteFill style={{opacity, background: 'radial-gradient(ellipse at 50% 40%, #1E3566 0%, #0C1A3A 55%, #050B1C 100%)'}}>
        <svg width="100%" height="100%" style={{position: 'absolute', inset: 0, opacity: 0.35}} viewBox="0 0 1080 1920" preserveAspectRatio="none">
          {[[-80, 300, 1200, 900], [-100, 1100, 1180, 600], [200, -50, 900, 1980], [-50, 1700, 1150, 1300], [700, -40, 300, 1960]].map(([x1, y1, x2, y2], i) => (
            <path key={i} d={`M${x1} ${y1} C ${x1 + 300} ${y1 + 140 * (i % 2 ? 1 : -1)}, ${x2 - 300} ${y2 - 160}, ${x2} ${y2}`} stroke="#B9C7E0" strokeWidth={1 + (i % 3)} fill="none" style={{filter: 'blur(1.2px)'}} />
          ))}
        </svg>
        {sweep}
        {frame('#B9C7E0')}
      </AbsoluteFill>
    );
  }
  // navy: كحلي داكن فاخر بنقشة هندسية خفيفة
  return (
    <AbsoluteFill style={{opacity, background: 'radial-gradient(ellipse at 50% 42%, #1F3A78 0%, #0E2350 45%, #060F26 100%)'}}>
      {pattern('#8FA8D6', 0.12)}
      <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 44%, rgba(143,168,214,0.35), transparent 38%)'}} />
      {sweep}
      {frame('#8FA8D6')}
    </AbsoluteFill>
  );
};

// ---------- البداية: التدرّج + شعار المؤتمر اللي ينتقل للزاوية ----------
const IntroAndCornerLogo: React.FC<{variant: IntroVariant}> = ({variant}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = sec(f, fps);
  const p = interpolate(t, [INTRO_HOLD, INTRO_HOLD + INTRO_OUT], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
  const pop = spring({frame: f, fps, config: {damping: 14, mass: 0.8}});
  // الشعار: من النص كبير → الزاوية اليمين فوق صغير
  const big = 560, small = 170;
  const size = interpolate(p, [0, 1], [big * (0.6 + 0.4 * pop), small]);
  const cx = interpolate(p, [0, 1], [WIDTH / 2, WIDTH - 44 - small / 2]);
  const cy = interpolate(p, [0, 1], [HEIGHT * 0.44, 70 + small / 2]);
  const glow = 0.5 + 0.5 * Math.sin(t * 3);
  const gradOpacity = 1 - p;
  return (
    <AbsoluteFill>
      {gradOpacity > 0 ? (
        <IntroBg variant={variant} t={t} opacity={gradOpacity} />
      ) : null}
      <div style={{position: 'absolute', left: cx - size / 2, top: cy - size / 2, width: size, height: size, borderRadius: '50%',
        boxShadow: `0 0 ${interpolate(p, [0, 1], [40 + 20 * glow, 14])}px rgba(14,42,102,${interpolate(p, [0, 1], [0.35, 0.3])}), 0 14px 36px rgba(14,42,102,0.35)`}}>
        <Img src={staticFile(TAR_LOGO)} style={{width: '100%', height: '100%', borderRadius: '50%'}} />
      </div>
    </AbsoluteFill>
  );
};

// ---------- كابشن كلمة بكلمة تحت ----------
const Captions: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = sec(f, fps);
  const idx = LINES.findIndex(([a, b], i) => {
    const s = WORDS[a][0];
    const e = i + 1 < LINES.length ? WORDS[LINES[i + 1][0]][0] : WORDS[b][1] + 0.6;
    return t >= s && t < e;
  });
  if (idx < 0 || (t >= 33.2 && t < 35.94)) return null;
  const [a, b] = LINES[idx];
  const start = WORDS[a][0];
  const inP = interpolate(t, [start, start + 0.18], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
  return (
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 70, display: 'flex', justifyContent: 'center', direction: 'rtl', fontFamily}}>
      <div style={{maxWidth: 940, padding: '18px 34px 22px', borderRadius: 30, background: 'rgba(11,24,56,0.78)', border: `2px solid rgba(127,181,230,0.55)`,
        boxShadow: '0 12px 40px rgba(0,0,0,0.35)', textAlign: 'center', lineHeight: 1.35,
        opacity: inP, transform: `translateY(${(1 - inP) * 24}px) scale(${0.96 + 0.04 * inP})`}}>
        {WORDS.slice(a, b + 1).map(([s, e, w], k) => {
          const active = t >= s && t < e + 0.05;
          const said = t >= s;
          const pop = active ? interpolate(t, [s, s + 0.12], [1.12, 1.06], {extrapolateRight: 'clamp'}) : 1;
          return (
            <span key={k} style={{display: 'inline-block', margin: '0 8px', fontSize: 54, fontWeight: 800,
              color: active ? SKY : said ? '#FFFFFF' : 'rgba(255,255,255,0.55)', transform: `scale(${pop})`,
              textShadow: active ? '0 0 18px rgba(127,181,230,0.55)' : '0 2px 8px rgba(0,0,0,0.5)'}}>{w}</span>
          );
        })}
      </div>
    </div>
  );
};

// ---------- عناصر الموشن (بدون مربعات — عناصر حرّة فوق الفيديو) ----------
const MEMBER_CARD = 'footage/tararwa/member-card.png'; // صورة بطاقة العضوية (بدون صور الأشخاص)

const useIn = (at: number, dur = 0.5) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({frame: f - Math.round(at * fps), fps, config: {damping: 13, mass: 0.7}, durationInFrames: Math.round(dur * fps * 2)});
};

// مجموعة تظهر بين وقتين: دخول بنطّة وخروج بفيد، مع ظل داكن ناعم وراها عشان الكلام يبين (مو مربع)
const Group: React.FC<{from: number; to: number; children: React.ReactNode; top?: number}> = ({from, to, children, top = 960}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = sec(f, fps);
  const inS = useIn(from);
  const out = interpolate(t, [to - 0.35, to], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  if (t < from - 0.05 || t > to + 0.05) return null;
  return (
    <div style={{position: 'absolute', left: 40, right: 40, top, direction: 'rtl', fontFamily, textAlign: 'center',
      opacity: Math.min(inS, out), transform: `translateY(${(1 - inS) * 80 - (1 - out) * 50}px)`}}>
      <div style={{position: 'absolute', inset: '-90px -40px', background: 'radial-gradient(ellipse at center, rgba(6,14,36,0.55) 0%, rgba(6,14,36,0.25) 45%, transparent 70%)'}} />
      <div style={{position: 'relative'}}>{children}</div>
    </div>
  );
};

const Pop: React.FC<{at: number; children: React.ReactNode; style?: React.CSSProperties}> = ({at, children, style}) => {
  const s = useIn(at);
  return <div style={{opacity: s, transform: `translateY(${(1 - s) * 40}px) scale(${0.7 + 0.3 * s})`, ...style}}>{children}</div>;
};

const SHADOW = '0 4px 14px rgba(0,0,0,0.75), 0 0 30px rgba(0,0,0,0.45)';
const H: React.FC<{children: React.ReactNode; size?: number; color?: string}> = ({children, size = 72, color = '#fff'}) => (
  <div style={{fontSize: size, fontWeight: 900, color, lineHeight: 1.25, textShadow: color === GOLD ? '0 0 3px #fff, 0 0 18px rgba(255,255,255,0.95), 0 0 34px rgba(255,255,255,0.7)' : SHADOW}}>{children}</div>
);
const GoldLine: React.FC<{at: number}> = ({at}) => {
  const s = useIn(at);
  return <div style={{height: 5, width: 360 * s, margin: '14px auto', borderRadius: 9, background: `linear-gradient(90deg, transparent, ${GOLD}, transparent)`}} />;
};

// بطاقة العضوية: تدخل بلفّة ثلاثية الأبعاد ولمعة تعبرها
const MemberCard: React.FC<{at: number; width?: number}> = ({at, width = 760}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = sec(f, fps);
  const s = useIn(at, 0.7);
  const float = Math.sin((t - at) * 2.2) * 6;
  const shine = interpolate(t, [at + 0.5, at + 1.4], [-40, 140], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <div style={{perspective: 1400, display: 'flex', justifyContent: 'center'}}>
      <div style={{position: 'relative', width, borderRadius: 34, overflow: 'hidden', transform: `rotateY(${(1 - s) * -85}deg) rotateX(${(1 - s) * 12}deg) translateY(${float}px) scale(${0.8 + 0.2 * s})`,
        opacity: Math.min(1, s * 1.5), boxShadow: '0 30px 70px rgba(0,0,0,0.6), 0 0 0 3px rgba(127,181,230,0.8)'}}>
        <Img src={staticFile(MEMBER_CARD)} style={{width: '100%', display: 'block'}} />
        <div style={{position: 'absolute', top: -60, bottom: -60, left: `${shine}%`, width: '18%', transform: 'skewX(-20deg)', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.55), transparent)'}} />
      </div>
    </div>
  );
};

const Counter: React.FC<{at: number; to: number}> = ({at, to}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const v = Math.round(interpolate(sec(f, fps), [at - 0.3, at + 0.7], [0, to], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease}));
  const s = useIn(at - 0.3);
  return (
    <div style={{fontSize: 260, fontWeight: 1000, lineHeight: 1, color: GOLD, direction: 'ltr', transform: `scale(${0.5 + 0.5 * s}) rotate(${(1 - s) * -8}deg)`,
      textShadow: '0 0 3px #fff, 0 0 26px rgba(255,255,255,0.95), 0 10px 26px rgba(0,0,0,0.35)'}}>
      {v}<span style={{fontSize: 190}}>%</span>
    </div>
  );
};

// ختم «أولوية» ذهبي يدور وينطبع
const PrioritySeal: React.FC<{at: number}> = ({at}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = sec(f, fps);
  const s = spring({frame: f - Math.round(at * fps), fps, config: {damping: 9, mass: 0.6}});
  const spin = (t - at) * 20;
  return (
    <div style={{width: 260, height: 260, margin: '0 auto', position: 'relative', opacity: Math.min(1, s * 2), transform: `scale(${interpolate(s, [0, 1], [2.4, 1])}) rotate(${(1 - s) * -30}deg)`}}>
      <svg viewBox="0 0 200 200" width="260" height="260" style={{position: 'absolute', inset: 0, transform: `rotate(${spin}deg)`}}>
        {Array.from({length: 24}).map((_, i) => {
          const a = (i / 24) * Math.PI * 2;
          return <circle key={i} cx={100 + Math.cos(a) * 92} cy={100 + Math.sin(a) * 92} r="8" fill={GOLD} />;
        })}
        <circle cx="100" cy="100" r="90" fill={GOLD} />
      </svg>
      <svg viewBox="0 0 200 200" width="260" height="260" style={{position: 'absolute', inset: 0}}>
        <circle cx="100" cy="100" r="74" fill={BLUE} stroke={CREAM} strokeWidth="3" strokeDasharray="6 6" />
        <path d="M100 42 l9 19 21 3 -15 15 4 21 -19 -10 -19 10 4 -21 -15 -15 21 -3z" fill="#fff" />
        <text x="100" y="140" textAnchor="middle" fontFamily={fontFamily} fontWeight="900" fontSize="34" fill="#fff">أولوية</text>
      </svg>
    </div>
  );
};

// قاعة: شاشة ومنصة وصفوف كراسي تمتلي واحد واحد
const Hall: React.FC<{at: number; fillAt: number}> = ({at, fillAt}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = sec(f, fps);
  const s = useIn(at, 0.6);
  const rows = [9, 10, 11, 12];
  let n = 0;
  return (
    <svg viewBox="0 0 900 520" width="900" height="520" style={{display: 'block', margin: '0 auto', opacity: s, transform: `scale(${0.85 + 0.15 * s})`, filter: 'drop-shadow(0 18px 30px rgba(0,0,0,0.55))'}}>
      <defs>
        <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1B3570" /><stop offset="1" stopColor={NAVY} /></linearGradient>
        <linearGradient id="scr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={SKY} /><stop offset="1" stopColor={BLUE} /></linearGradient>
        <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#24427F" /><stop offset="1" stopColor="#0E1F4A" /></linearGradient>
      </defs>
      <path d="M60 20 H840 L900 230 H0 Z" fill="url(#wall)" stroke={GOLD} strokeWidth="3" />
      <path d="M0 230 H900 L860 520 H40 Z" fill="url(#floor)" />
      {/* الإضاءة */}
      {[180, 450, 720].map((x, i) => <path key={i} d={`M${x - 10} 22 L${x - 90} 230 L${x + 90} 230 L${x + 10} 22 Z`} fill="rgba(255,240,200,0.07)" />)}
      {/* الشاشة */}
      <rect x="290" y="45" width="320" height="140" rx="10" fill="url(#scr)" stroke={GOLD} strokeWidth="4" />
      <circle cx="450" cy="115" r="46" fill={NAVY} stroke={GOLD} strokeWidth="3" />
      <text x="450" y="126" textAnchor="middle" fontFamily={fontFamily} fontWeight="900" fontSize="30" fill={GOLD}>T.I.C</text>
      {/* المنصة */}
      <rect x="230" y="200" width="440" height="34" rx="6" fill={GOLD} />
      <rect x="425" y="160" width="50" height="48" rx="6" fill={CREAM} />
      {/* الكراسي */}
      {rows.map((count, r) => {
        const y = 270 + r * 62;
        const w = 620 + r * 70;
        const x0 = 450 - w / 2;
        return Array.from({length: count}).map((_, c) => {
          const i = n++;
          const x = x0 + (c + 0.5) * (w / count);
          const filled = t >= fillAt + i * 0.025;
          const cs = 22 + r * 3;
          return (
            <g key={`${r}-${c}`}>
              <rect x={x - cs / 2} y={y} width={cs} height={cs * 0.95} rx="5" fill={filled ? GOLD : 'rgba(255,255,255,0.28)'} />
              {filled ? <circle cx={x} cy={y - cs * 0.28} r={cs * 0.32} fill={CREAM} /> : null}
            </g>
          );
        });
      })}
    </svg>
  );
};

const HALL = 'footage/tararwa/hall.jpg';
const HallPhoto: React.FC<{at: number}> = ({at}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = sec(f, fps);
  const s = useIn(at, 0.6);
  const zoom = 1 + Math.max(0, t - at) * 0.02;
  return (
    <div style={{width: 760, height: 430, margin: '0 auto', borderRadius: 30, overflow: 'hidden', opacity: s, transform: `scale(${0.8 + 0.2 * s})`,
      boxShadow: '0 26px 60px rgba(0,0,0,0.6), 0 0 0 3px rgba(127,181,230,0.85)'}}>
      <Img src={staticFile(HALL)} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${zoom})`}} />
    </div>
  );
};

const Phone: React.FC = () => (
  <svg width="96" height="96" viewBox="0 0 64 64"><circle cx="32" cy="32" r="31" fill={GOLD} />
    <path d="M23 16c2 0 3 1 4 3l2 5c0 2-1 3-2 4 1 4 5 8 9 9 1-1 2-2 4-2l5 2c2 1 3 2 3 4 0 3-3 6-6 6-14 0-25-11-25-25 0-3 3-6 6-6z" fill="#fff" />
  </svg>
);

const Cap: React.FC = () => (
  <svg width="150" height="120" viewBox="0 0 100 80" style={{filter: 'drop-shadow(0 8px 14px rgba(0,0,0,0.5))'}}>
    <path d="M50 8 L96 28 L50 48 L4 28 Z" fill={GOLD} />
    <path d="M24 38 V56 C34 66 66 66 76 56 V38 L50 50 Z" fill={CREAM} />
    <path d="M86 32 V56" stroke={GOLD} strokeWidth="4" /><circle cx="86" cy="60" r="5" fill={GOLD} />
  </svg>
);

export const PHONE = '+965 99306888'; // رقم التواصل
const NUM_FROM = 33.2, NUM_TO = 35.94;
const HandNumber: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = sec(f, fps);
  const s = spring({frame: f - Math.round(NUM_FROM * fps), fps, config: {damping: 10, mass: 0.6}});
  const out = interpolate(t, [NUM_TO - 0.3, NUM_TO], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  if (t < NUM_FROM - 0.05 || t > NUM_TO + 0.05) return null;
  const bob = Math.sin((t - NUM_FROM) * 3) * 8;
  return (
    <div style={{position: 'absolute', left: 690, top: 1610 + bob, transform: `translate(-50%, -50%) scale(${0.3 + 0.7 * s})`, opacity: Math.min(1, s * 1.6) * out, fontFamily}}>
      <div style={{position: 'absolute', inset: -50, borderRadius: 99, background: 'radial-gradient(ellipse, rgba(127,181,230,0.55), transparent 70%)', filter: 'blur(10px)'}} />
      <div style={{position: 'relative', display: 'flex', alignItems: 'center', gap: 18, padding: '16px 34px 18px 22px', borderRadius: 99,
        background: `linear-gradient(135deg, ${BLUE}, ${NAVY})`, boxShadow: '0 16px 40px rgba(0,0,0,0.55)', border: `3px solid ${SKY}`}}>
        <svg width="70" height="70" viewBox="0 0 64 64"><circle cx="32" cy="32" r="31" fill="#fff" />
          <path d="M23 16c2 0 3 1 4 3l2 5c0 2-1 3-2 4 1 4 5 8 9 9 1-1 2-2 4-2l5 2c2 1 3 2 3 4 0 3-3 6-6 6-14 0-25-11-25-25 0-3 3-6 6-6z" fill={NAVY} /></svg>
        <div style={{fontSize: 56, fontWeight: 900, color: '#fff', direction: 'ltr', letterSpacing: 1, whiteSpace: 'nowrap'}}>{PHONE}</div>
      </div>
    </div>
  );
};

const Graphics: React.FC = () => (
  <>
    <HandNumber />
    {/* ١ — بطاقة عضوية الطراروة */}
    <Group from={INTRO_HOLD + 0.4} to={5.75} top={1180}>
      <MemberCard at={INTRO_HOLD + 0.4} width={660} />
      <Pop at={3.76} style={{marginTop: 34}}><H size={70} color={GOLD}>سارع وانضم إلينا</H></Pop>
    </Group>
    {/* ٢ — خصم ١٥٪ (رقم حرّ بدون مربع) */}
    <Group from={7.6} to={12.3} top={1200}>
      <H size={80}>خصم</H>
      <Counter at={8.46} to={15} />
      <Pop at={9.74}><H size={56} color={CREAM}>في إقامة الدورات والمعارض</H></Pop>
    </Group>
    {/* ٣ — عضوية شخصية: البطاقة مرة ثانية */}
    <Group from={13.4} to={15.8} top={1200}>
      <MemberCard at={13.4} width={580} />
      <Pop at={13.6} style={{marginTop: 26}}><H size={66}>عضوية شخصية</H></Pop>
    </Group>
    {/* ٤ — أولوية التسجيل: ختم */}
    <Group from={15.85} to={20.08} top={1190}>
      <PrioritySeal at={15.9} />
      <Pop at={17.08} style={{marginTop: 20}}><H size={70} color={GOLD}>تسجيل أولوية</H></Pop>
      <Pop at={17.78}><H size={48}>في المؤتمر الدولي السنوي</H></Pop>
    </Group>
    {/* ٥ — الخبراء والأكاديميين */}
    <Group from={20.1} to={23.74} top={1250}>
      <Pop at={20.15}><Cap /></Pop>
      <H size={56}>تلتقي بمجموعة من</H>
      <Pop at={22.06}><H size={78} color={GOLD}>الخبراء والأكاديميين</H></Pop>
    </Group>
    {/* ٦ — للمدربين: قاعة خاصة */}
    <Group from={23.78} to={29.78} top={1170}>
      <Pop at={23.8}><H size={60} color={GOLD}>إذا كنت مدرّباً</H></Pop>
      <GoldLine at={24.0} />
      <HallPhoto at={25.6} />
      <Pop at={27.1} style={{marginTop: 14}}><H size={66}>قاعة خاصة لك</H></Pop>
    </Group>
    {/* ٧ — كل هذا وأكثر + تواصلوا */}
    <Group from={29.8} to={33.15} top={1250}>
      <H size={88}>كل هذا <span style={{color: SKY}}>وأكثر</span></H>
      <Pop at={31.54} style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 24, marginTop: 22}}>
        <Phone /><H size={70}>تواصلوا معنا</H>
      </Pop>
    </Group>
    {/* ٨ — ننتظركم */}
    <Group from={35.96} to={DURATION + 1} top={1230}>
      <Pop at={36.0}><Img src={staticFile(TAR_LOGO)} style={{width: 170, height: 170, borderRadius: '50%', border: `4px solid ${GOLD}`, marginBottom: 10}} /></Pop>
      <H size={120} color={GOLD}>ننتظركم</H>
    </Group>
  </>
);

// أصوات خفيفة مع دخول كل بطاقة
const SFX: React.FC = () => {
  const {fps} = useVideoConfig();
  const at = (s: number) => Math.round(s * fps);
  return (
    <>
      <Sequence from={0}><Audio src={staticFile('sfx/shimmer.wav')} volume={0.35} /></Sequence>
      <Sequence from={at(INTRO_HOLD)}><Audio src={staticFile('sfx/whoosh.wav')} volume={0.3} /></Sequence>
      {[7.6, 13.4, 20.1, 23.78, 29.8, 33.2, 35.96].map((s) => (
        <Sequence key={s} from={at(s)}><Audio src={staticFile('sfx/swoosh-up.wav')} volume={0.18} /></Sequence>
      ))}
      <Sequence from={at(8.46)}><Audio src={staticFile('sfx/pop.wav')} volume={0.3} /></Sequence>
      <Sequence from={at(15.9)}><Audio src={staticFile('sfx/impact.wav')} volume={0.25} /></Sequence>
      <Sequence from={at(INTRO_HOLD + 0.4)}><Audio src={staticFile('sfx/shimmer.wav')} volume={0.25} /></Sequence>
    </>
  );
};

export const Membership: React.FC<{introVariant?: IntroVariant}> = ({introVariant = 'studio'}) => {
  const f = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const endFade = interpolate(f, [durationInFrames - FADE * fps, durationInFrames - 1], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{opacity: endFade}}>
        <OffthreadVideo src={staticFile(VIDEO)} volume={(fr) => interpolate(fr, [durationInFrames - FADE * fps, durationInFrames - 1], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
        {/* تظليل خفيف تحت عشان الكابشن يبين */}
        <AbsoluteFill style={{background: 'linear-gradient(180deg, transparent 60%, rgba(11,24,56,0.45) 100%)'}} />
        <Graphics />
        <IntroAndCornerLogo variant={introVariant} />
      </AbsoluteFill>
      <SFX />
      {/* موسيقى خفيفة (strings + بيانو) تحت الكلام */}
      {MUSIC ? <Audio src={staticFile(MUSIC)} volume={(fr) => {
        const t = fr / fps;
        const fadeIn = interpolate(t, [0, 1.2], [0, 1], {extrapolateRight: 'clamp'});
        const out = interpolate(fr, [durationInFrames - FADE * fps * 1.5, durationInFrames - 1], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        return 0.015 * fadeIn * out; // صوتها الأصلي واطي، فالموسيقى أوطى منه بحوالي ١٠ ديسيبل
      }} /> : null}
    </AbsoluteFill>
  );
};
