// رسومات الواجهة: كرت الفيديو، أيقونة الوكيل، العين، البورد، الكتاب…
import React from 'react';
import {Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {ACC, clamp, CREAM, FONT, INK, MONO, prog, RED, Wave} from './kit';
import {BRAND as B} from './brand';

/** الشعار: صورة من brand.ts إذا موجودة، وإلا الاسم نصّاً */
export const BRAND = B.short;
export const BrandMark: React.FC<{size?: number; color?: string}> = ({size = 40, color = B.ink}) =>
  B.logo ? (
    <Img src={staticFile(B.logo)} style={{height: size * 1.3, width: 'auto', objectFit: 'contain'}} />
  ) : (
    <div style={{fontFamily: FONT, fontWeight: 900, fontSize: size, color, lineHeight: 1, direction: 'rtl', display: 'flex', alignItems: 'center', gap: size * 0.12}}>
      <span>{BRAND}</span>
      <span style={{width: size * 0.22, height: size * 0.22, borderRadius: '50%', background: RED, display: 'inline-block'}} />
    </div>
  );

/** أيقونة وكيل الذكاء الاصطناعي (نجمة عامّة) */
export const AgentIcon: React.FC<{size?: number}> = ({size = 110}) => {
  const f = useCurrentFrame();
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.24,
        background: `linear-gradient(160deg, ${B.accentOnDark}, ${B.accent})`,
        boxShadow: `0 14px 30px rgba(${B.accentRgb},0.35)`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <svg width={size * 0.62} height={size * 0.62} viewBox="-50 -50 100 100" style={{transform: `rotate(${f * 0.6}deg)`}}>
        <path d="M0 -42 C6 -10 10 -6 42 0 C10 6 6 10 0 42 C-6 10 -10 6 -42 0 C-10 -6 -6 -10 0 -42 Z" fill="#fff" />
      </svg>
    </div>
  );
};

const Tile: React.FC<{bg: string; children?: React.ReactNode; rot?: number}> = ({bg, children, rot = 0}) => (
  <div
    style={{
      width: 62,
      height: 78,
      borderRadius: 10,
      background: bg,
      boxShadow: '0 6px 14px rgba(0,0,0,0.18)',
      transform: `rotate(${rot}deg)`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
    }}
  >
    {children}
  </div>
);

/** كرت فيديو عمودي (المرجع اللي ينرسل للوكيل) */
export const VideoCard: React.FC<{w?: number; broken?: number; title?: string; red?: string}> = ({
  w = 300,
  broken = 0,
  title = 'قاعد تدوّر كيف تسوي',
  red = 'مونتاج',
}) => {
  const h = w * 1.68;
  return (
    <div
      style={{
        width: w,
        height: h,
        borderRadius: 26,
        background: 'linear-gradient(170deg, #FBF9F5, #E4E0D8)',
        border: '2px solid rgba(0,0,0,0.12)',
        boxShadow: '0 40px 60px -30px rgba(0,0,0,0.45)',
        position: 'relative',
        overflow: 'hidden',
        filter: `grayscale(${broken}) brightness(${1 - broken * 0.25})`,
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 34,
          left: 30,
          right: 30,
          height: 34,
          borderRadius: 17,
          background: '#fff',
          boxShadow: '0 4px 10px rgba(0,0,0,0.12)',
          fontFamily: FONT,
          fontWeight: 700,
          fontSize: 15,
          direction: 'rtl',
          display: 'flex',
          alignItems: 'center',
          padding: '0 14px',
          gap: 8,
        }}
      >
        <span>كيف تصمم فيديو موشن</span>
        <span style={{width: 7, height: 7, borderRadius: 4, background: RED, marginRight: 'auto'}} />
      </div>
      <div style={{position: 'absolute', top: 118, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 8}}>
        <Tile bg="#fff" rot={-6}>
          <Wave w={50} h={40} color="#222" bars={12} />
        </Tile>
        <Tile bg="#1b1b1b" rot={-2}>
          <div style={{width: 38, height: 26, background: '#fff', borderRadius: 3, borderTop: '8px solid #333'}} />
        </Tile>
        <Tile bg="#fff" rot={2}>
          <div style={{width: 26, height: 26, borderRadius: 7, background: B.accent}} />
        </Tile>
        <Tile bg="#151213" rot={6}>
          <div style={{display: 'flex', flexDirection: 'column', gap: 5}}>
            <div style={{width: 40, height: 6, background: RED}} />
            <div style={{width: 30, height: 6, background: '#888'}} />
            <div style={{width: 44, height: 6, background: RED}} />
          </div>
        </Tile>
      </div>
      <div style={{position: 'absolute', top: 250, left: 0, right: 0, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 21, direction: 'rtl', lineHeight: 1.4}}>
        {title}
        <div style={{color: RED}}>{red}</div>
      </div>
      <svg width={w} height={h} style={{position: 'absolute', top: 0, left: 0}}>
        <circle cx={w / 2} cy={h * 0.38} r={w * 0.62} fill="none" stroke={RED} strokeOpacity={0.4} strokeWidth={2} />
      </svg>
    </div>
  );
};

/** شاشة داكنة (نسخة مشوّهة/فاشلة) */
export const DarkCard: React.FC<{w?: number}> = ({w = 300}) => (
  <div
    style={{
      width: w,
      height: w * 1.68,
      borderRadius: 26,
      background: '#2A2627',
      border: '2px solid rgba(255,255,255,0.1)',
      boxShadow: '0 40px 60px -30px rgba(0,0,0,0.55)',
      padding: 28,
      boxSizing: 'border-box',
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
    }}
  >
    {[0.9, 0.5, 0.7, 0.3, 0.8, 0.45].map((v, i) => (
      <div key={i} style={{height: 12, width: `${v * 100}%`, background: 'rgba(255,255,255,0.18)', borderRadius: 4}} />
    ))}
    <div style={{flex: 1, borderRadius: 10, background: 'rgba(255,255,255,0.06)', marginTop: 10}} />
  </div>
);

/** X أحمر يترسم فوق العنصر */
export const BigX: React.FC<{w: number; h: number; p: number; stroke?: number}> = ({w, h, p, stroke = 8}) => {
  const L = Math.hypot(w, h);
  const a = interpolate(p, [0, 0.5], [0, 1], clamp);
  const b = interpolate(p, [0.5, 1], [0, 1], clamp);
  return (
    <svg width={w} height={h} style={{position: 'absolute', top: 0, left: 0, overflow: 'visible'}}>
      <line x1={0} y1={0} x2={w} y2={h} stroke={RED} strokeWidth={stroke} strokeLinecap="round" strokeDasharray={L} strokeDashoffset={L * (1 - a)} />
      <line x1={w} y1={0} x2={0} y2={h} stroke={RED} strokeWidth={stroke} strokeLinecap="round" strokeDasharray={L} strokeDashoffset={L * (1 - b)} />
    </svg>
  );
};

/** العين */
export const Eye: React.FC<{w?: number; color: string; slash?: number}> = ({w = 440, color, slash = 0}) => {
  const f = useCurrentFrame();
  const look = Math.sin(f / 14) * 12;
  const h = w * 0.42;
  return (
    <svg width={w} height={h} viewBox="0 0 440 185" style={{overflow: 'visible'}}>
      <path d="M10 92 Q220 -60 430 92 Q220 244 10 92 Z" fill="none" stroke={color} strokeWidth={6} strokeLinejoin="round" />
      <circle cx={220 + look} cy={92} r={52} fill="none" stroke={color} strokeWidth={6} />
      <circle cx={220 + look} cy={92} r={24} fill={color} />
      <line x1={70} y1={-30} x2={70 + 300 * slash} y2={-30 + 270 * slash} stroke={RED} strokeWidth={8} strokeLinecap="round" opacity={slash > 0 ? 1 : 0} />
    </svg>
  );
};

/** ستوري بورد: شبكة لقطات داخل شاشة */
export const Board: React.FC<{w?: number; scan?: number; locked: boolean}> = ({w = 820, scan = 0, locked}) => {
  const h = w * 0.58;
  const cols = 5;
  const rows = 3;
  const cells = Array.from({length: cols * rows});
  return (
    <div
      style={{
        width: w,
        height: h,
        borderRadius: 24,
        background: INK,
        border: `5px solid ${locked ? RED : INK}`,
        boxShadow: '0 50px 70px -35px rgba(0,0,0,0.55)',
        padding: 22,
        boxSizing: 'border-box',
        display: 'grid',
        gridTemplateColumns: `repeat(${cols}, 1fr)`,
        gap: 12,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {cells.map((_, i) => {
        const kind = i % 4;
        return (
          <div key={i} style={{borderRadius: 8, background: kind === 1 ? CREAM : '#2A2526', position: 'relative', overflow: 'hidden', padding: 8}}>
            <div style={{height: 6, width: '60%', background: kind === 1 ? '#222' : 'rgba(255,255,255,0.5)', borderRadius: 3}} />
            <div style={{height: 6, width: '35%', background: RED, borderRadius: 3, marginTop: 6}} />
            {kind === 2 && <div style={{position: 'absolute', bottom: 8, right: 8, width: 26, height: 26, borderRadius: 13, background: RED}} />}
            {kind === 3 && <div style={{position: 'absolute', bottom: 8, left: 8, right: 8, height: 22, borderRadius: 4, background: 'rgba(255,255,255,0.15)'}} />}
            <Mono8 n={i + 1} dark={kind !== 1} />
          </div>
        );
      })}
      <div style={{position: 'absolute', top: 0, bottom: 0, width: 4, background: RED, left: `${scan * 100}%`, boxShadow: `0 0 24px ${RED}`, opacity: scan > 0 && scan < 1 ? 1 : 0}} />
      {!locked && <div style={{position: 'absolute', inset: 0, background: 'transparent'}} />}
    </div>
  );
};
const Mono8: React.FC<{n: number; dark: boolean}> = ({n, dark}) => (
  <div style={{position: 'absolute', top: 6, left: 8, fontFamily: MONO, fontSize: 11, color: dark ? 'rgba(255,255,255,0.45)' : 'rgba(0,0,0,0.45)'}}>
    {String(n).padStart(2, '0')}
  </div>
);

/** كتاب/دليل المهارة */
export const Book: React.FC<{w?: number}> = ({w = 300}) => {
  const f = useCurrentFrame();
  const p = prog(f, 4, 30);
  return (
    <div
      style={{
        width: w,
        height: w * 1.38,
        borderRadius: 10,
        background: 'linear-gradient(160deg, #2A2224, #110E0F)',
        boxShadow: '18px 30px 50px rgba(0,0,0,0.6), inset 10px 0 0 rgba(255,255,255,0.05)',
        transform: `perspective(1200px) rotateY(${-18 + 8 * p}deg) rotateZ(-3deg)`,
        position: 'relative',
        direction: 'rtl',
        fontFamily: FONT,
        color: '#fff',
        padding: 26,
        boxSizing: 'border-box',
        overflow: 'hidden',
      }}
    >
      <div style={{position: 'absolute', top: 18, left: 18, background: RED, fontSize: 13, fontWeight: 800, padding: '2px 10px', borderRadius: 6}}>Skill</div>
      <div style={{fontWeight: 900, fontSize: w * 0.13, marginTop: 30, lineHeight: 1.1}}>my-style</div>
      <div style={{fontFamily: MONO, fontSize: 14, color: 'rgba(255,255,255,0.75)', direction: 'ltr', textAlign: 'right'}}>Skill · Claude</div>
      <div style={{fontSize: 14, color: 'rgba(255,255,255,0.6)', marginTop: 10, lineHeight: 1.5}}>
        خط Cairo · ستايل ورقي
        <br />
        ألوان الهوية + الحركة
      </div>
      <svg width={w - 52} height={110} style={{marginTop: 16}}>
        <ellipse cx={(w - 52) / 2} cy={55} rx={(w - 52) / 2.4} ry={26} fill="none" stroke={RED} strokeWidth={3} />
        <circle cx={(w - 52) / 2 + Math.cos(f / 10) * ((w - 52) / 2.4)} cy={55 + Math.sin(f / 10) * 26} r={7} fill={RED} />
        <circle cx={(w - 52) / 2} cy={55} r={12} fill="#fff" />
      </svg>
      <div style={{position: 'absolute', bottom: 22, right: 26}}>
        <Img src={staticFile(B.avatar)} style={{width: 44, height: 44, borderRadius: 22, border: `2px solid ${B.accent}`}} />
      </div>
    </div>
  );
};

/** موقع/صفحة بألوان البراند */
export const SitePage: React.FC<{w?: number}> = ({w = 780}) => (
  <div
    style={{
      width: w,
      height: w * 0.5,
      borderRadius: 18,
      background: '#FAF8F4',
      border: '2px solid rgba(0,0,0,0.1)',
      boxShadow: '0 40px 60px -30px rgba(0,0,0,0.35)',
      overflow: 'hidden',
      direction: 'rtl',
      fontFamily: FONT,
      position: 'relative',
    }}
  >
    <div style={{height: 46, background: 'linear-gradient(90deg, #F3D6D3, #FAF8F4)', display: 'flex', alignItems: 'center', padding: '0 20px', gap: 16}}>
      <BrandMark size={22} />
      {['الرئيسية', 'الأعمال', 'تواصل'].map((s) => (
        <span key={s} style={{fontSize: 14, color: '#555'}}>
          {s}
        </span>
      ))}
      <span style={{marginRight: 'auto', background: RED, color: '#fff', fontSize: 13, padding: '3px 14px', borderRadius: 12}}>ابدأ</span>
    </div>
    <div style={{padding: '30px 40px', width: '58%'}}>
      <div style={{fontWeight: 900, fontSize: 34, lineHeight: 1.25}}>فيديوهات تشدّ</div>
      <div style={{fontWeight: 900, fontSize: 30, color: RED, lineHeight: 1.25}}>من أول ثانية</div>
      <div style={{fontSize: 14, color: '#777', marginTop: 10}}>مونتاج وموشن جرافيك بهوية واضحة</div>
      <div style={{marginTop: 16, display: 'inline-block', background: RED, color: '#fff', fontSize: 14, padding: '6px 18px', borderRadius: 14}}>شوف الأعمال</div>
    </div>
    <svg width={250} height={250} style={{position: 'absolute', left: 40, top: 70}}>
      <circle cx={125} cy={125} r={100} fill="none" stroke="rgba(0,0,0,0.12)" strokeWidth={2} />
      <circle cx={125} cy={125} r={60} fill="none" stroke={RED} strokeOpacity={0.5} strokeWidth={2} />
      <circle cx={125} cy={125} r={10} fill={RED} />
    </svg>
  </div>
);
