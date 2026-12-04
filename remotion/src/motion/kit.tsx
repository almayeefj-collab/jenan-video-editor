// عدّة الستايل: خلفيات (كريمي/داكن)، HUD، عناوين متحركة، وأدوات حركة
import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {fontFamily} from '../reel/font';

export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;

import {BRAND} from './brand';
export const RED = BRAND.accent;
export const RED_D = BRAND.accentOnDark;
export const INK = BRAND.dark;
export const CREAM = BRAND.light;
export const ACC = BRAND.accentRgb;
export const MONO = '"DejaVu Sans Mono", "Courier New", monospace';
export const FONT = fontFamily;

export const theme = (dark: boolean) => ({
  bg: dark ? BRAND.dark : BRAND.light,
  fg: dark ? '#F6F0EA' : BRAND.ink,
  sub: dark ? 'rgba(246,240,234,0.6)' : BRAND.muted,
  faint: dark ? 'rgba(255,255,255,0.10)' : 'rgba(60,40,30,0.13)',
  red: dark ? RED_D : RED,
  card: dark ? '#2A2628' : '#FFFFFF',
  line: dark ? 'rgba(255,255,255,0.14)' : 'rgba(60,40,30,0.14)',
  ghost: dark ? 'rgba(246,240,234,0.16)' : 'rgba(28,27,29,0.13)',
  hl: dark ? `rgba(${BRAND.accentRgb},0.22)` : BRAND.highlight,
});

export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const EO = Easing.bezier(0.16, 1, 0.3, 1); // دخول سريع + تهدئة ناعمة
export const EIO = Easing.bezier(0.65, 0, 0.35, 1);

/** تقدّم 0→1 من فريم at خلال dur */
export const prog = (f: number, at: number, dur = 14, easing = EO) =>
  interpolate(f, [at, at + dur], [0, 1], {...clamp, easing});

/** يدخل العنصر بموشن بلور + طلعة بسيطة */
export const Rise: React.FC<{
  at: number;
  dur?: number;
  dy?: number;
  dx?: number;
  blur?: number;
  scale?: number;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({at, dur = 14, dy = 34, dx = 0, blur = 14, scale = 1, style, children}) => {
  const f = useCurrentFrame();
  const p = prog(f, at, dur);
  return (
    <div
      style={{
        opacity: interpolate(p, [0, 0.4], [0, 1], clamp),
        filter: `blur(${(1 - p) * blur}px)`,
        transform: `translate(${(1 - p) * dx}px, ${(1 - p) * dy}px) scale(${scale + (1 - scale) * p})`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

/** عنوان بهوية جنان: الجملة كاملة باهتة، والكلمات تنوّر وحدة وحدة.
 *  الكلمة اللي تبدأ بـ * تطلع باللون المميِّز مع خلفية تظليل */
export const Headline: React.FC<{
  text: string;
  dark: boolean;
  at?: number;
  size?: number;
  top?: number;
  stagger?: number;
}> = ({text, dark, at = 4, size = 74, top = 340, stagger = 4}) => {
  const f = useCurrentFrame();
  const t = theme(dark);
  const words = text.split(' ');
  const enter = prog(f, at - 4, 12);
  return (
    <div
      style={{
        position: 'absolute',
        top,
        left: 44,
        right: 44,
        textAlign: 'center',
        direction: 'rtl',
        fontFamily: FONT,
        fontWeight: 900,
        fontSize: size,
        lineHeight: 1.4,
        color: t.fg,
        opacity: enter,
        filter: `blur(${(1 - enter) * 10}px)`,
        transform: `translateY(${(1 - enter) * 26}px)`,
      }}
    >
      {words.map((w, i) => {
        const red = w.startsWith('*');
        const p = prog(f, at + i * stagger, 8);
        const hl = prog(f, at + i * stagger + 2, 10);
        return (
          <span key={i} style={{display: 'inline-block', margin: '0 0.12em', position: 'relative'}}>
            {red && (
              <span
                style={{
                  position: 'absolute',
                  left: -6,
                  right: -6,
                  bottom: '0.14em',
                  height: '0.42em',
                  background: t.hl,
                  transform: `scaleX(${hl})`,
                  transformOrigin: 'right',
                  borderRadius: 4,
                }}
              />
            )}
            <span style={{position: 'relative', color: p > 0.5 ? (red ? t.red : t.fg) : red ? `rgba(${BRAND.accentRgb},0.2)` : t.ghost}}>
              {red ? w.slice(1) : w}
            </span>
          </span>
        );
      })}
    </div>
  );
};

export const Text: React.FC<{
  dark: boolean;
  size?: number;
  weight?: number;
  color?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({dark, size = 34, weight = 700, color, style, children}) => (
  <div style={{direction: 'rtl', fontFamily: FONT, fontWeight: weight, fontSize: size, color: color ?? theme(dark).fg, lineHeight: 1.35, ...style}}>
    {children}
  </div>
);

export const Mono: React.FC<{color: string; size?: number; style?: React.CSSProperties; children: React.ReactNode}> = ({
  color,
  size = 22,
  style,
  children,
}) => (
  <div style={{fontFamily: MONO, fontWeight: 700, fontSize: size, color, letterSpacing: 1.5, direction: 'ltr', ...style}}>{children}</div>
);

/** وسم صغير فوق العنوان: «أولاً · STEP 01» */
export const Tag: React.FC<{dark: boolean; ar: string; en: string; at: number; top: number}> = ({dark, ar, en, at, top}) => {
  const t = theme(dark);
  return (
    <Rise at={at} style={{position: 'absolute', top, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 14, alignItems: 'center'}}>
      <div style={{background: t.hl, borderRadius: 20, padding: '4px 20px', display: 'flex', gap: 12, alignItems: 'center'}}>
        <Text dark={dark} size={24} weight={900} color={t.red}>
          {ar}
        </Text>
        <Mono color={t.red} size={16}>
          {en}
        </Mono>
      </div>
    </Rise>
  );
};

/** رقم الخطوة الكبير الباهت خلف العنوان */
export const BigNum: React.FC<{dark: boolean; n: string; top: number}> = ({dark, n, top}) => {
  const f = useCurrentFrame();
  const p = prog(f, 0, 24);
  return (
    <div
      style={{
        position: 'absolute',
        top,
        left: 0,
        right: 0,
        textAlign: 'center',
        fontFamily: FONT,
        fontWeight: 900,
        fontSize: 330,
        lineHeight: 1,
        color: dark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.055)',
        transform: `scale(${1.15 - 0.15 * p})`,
        opacity: p,
      }}
    >
      {n}
    </div>
  );
};

/** خلفية ورقية بشبكة نقاط (هوية جنان) + لمسات حركة المرجع */
export const Backdrop: React.FC<{dark: boolean}> = ({dark}) => {
  const f = useCurrentFrame();
  const t = theme(dark);
  const drift = Math.sin(f / 60) * 12;
  return (
    <AbsoluteFill style={{background: t.bg}}>
      {dark ? (
        <AbsoluteFill style={{background: `radial-gradient(ellipse 85% 45% at 50% 105%, rgba(${ACC},0.45), rgba(${ACC},0.1) 55%, transparent 80%)`}} />
      ) : (
        <AbsoluteFill style={{background: 'radial-gradient(ellipse 70% 50% at 50% 35%, rgba(255,255,255,0.75), transparent 70%)'}} />
      )}
      <AbsoluteFill style={{backgroundImage: `radial-gradient(${t.faint} 1.6px, transparent 1.8px)`, backgroundSize: '27px 27px'}} />
      <svg width={WIDTH} height={HEIGHT} style={{position: 'absolute'}}>
        <circle cx={540} cy={1040 + drift} r={760} fill="none" stroke={dark ? 'rgba(255,255,255,0.06)' : 'rgba(60,40,30,0.06)'} strokeWidth={2} />
        <circle cx={-60} cy={1900 + drift} r={420} fill="none" stroke={t.red} strokeOpacity={0.18} strokeWidth={10} />
      </svg>
    </AbsoluteFill>
  );
};

const tc = (frame: number) => {
  const s = Math.floor(frame / FPS);
  const two = (n: number) => String(n).padStart(2, '0');
  return `${two(Math.floor(s / 60))}:${two(s % 60)}:${two(frame % FPS)}`;
};

/** الهيدر: عنوان القسم (يمين) + صورة واسم جنان (يسار) + خط، وتايم كود صغير تحت */
export const Hud: React.FC<{dark: boolean; num: string; label: string; globalFrom: number}> = ({dark, label, globalFrom}) => {
  const f = useCurrentFrame();
  const t = theme(dark);
  const line = prog(f, 0, 20);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 58, left: 48, right: 48, height: 64, display: 'flex', direction: 'rtl', alignItems: 'center', justifyContent: 'space-between'}}>
        <div style={{fontFamily: FONT, fontWeight: 900, fontSize: 34, color: t.red}}>{label}</div>
        <div style={{display: 'flex', direction: 'rtl', alignItems: 'center', gap: 14}}>
          <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 28, color: t.sub}}>{BRAND.name}</div>
          <Img src={staticFile(BRAND.avatar)} style={{width: 52, height: 52, borderRadius: 26, border: `3px solid ${t.red}`}} />
        </div>
      </div>
      <div style={{position: 'absolute', top: 132, left: 48, right: 48, height: 2, background: t.line}} />
      <div style={{position: 'absolute', top: 131, right: 48, height: 4, width: 220 * line, background: t.red, borderRadius: 2}} />
      <Mono color={t.sub} size={17} style={{position: 'absolute', bottom: 70, left: 60, opacity: 0.7}}>
        {tc(globalFrom + f)} · {FPS} FPS
      </Mono>
    </AbsoluteFill>
  );
};

/** علامة ✓ أو ✗ مرسومة */
export const Mark: React.FC<{ok: boolean; color: string; size?: number; p?: number}> = ({ok, color, size = 26, p = 1}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" style={{flexShrink: 0}}>
    {ok ? (
      <path d="M4 12.5 L9.5 18 L20 6" stroke={color} strokeWidth={3.2} fill="none" strokeLinecap="round" strokeDasharray={30} strokeDashoffset={30 * (1 - p)} />
    ) : (
      <g stroke={color} strokeWidth={3.2} strokeLinecap="round" opacity={p}>
        <line x1={5} y1={5} x2={19} y2={19} />
        <line x1={19} y1={5} x2={5} y2={19} />
      </g>
    )}
  </svg>
);

/** موجة صوت ثابتة الشكل */
export const Wave: React.FC<{w: number; h: number; color: string; bars?: number; seed?: number; live?: number}> = ({
  w,
  h,
  color,
  bars = 46,
  seed = 1,
  live = 0,
}) => {
  const bw = w / bars;
  return (
    <svg width={w} height={h}>
      {Array.from({length: bars}).map((_, i) => {
        const env = Math.sin((i / (bars - 1)) * Math.PI) * 0.75 + 0.25;
        const n = Math.abs(Math.sin(i * 12.9898 * seed + live * 0.15) * 43758.5453) % 1;
        const bh = Math.max(6, h * env * (0.35 + 0.65 * n));
        return <rect key={i} x={i * bw + bw * 0.25} y={(h - bh) / 2} width={bw * 0.5} height={bh} rx={bw * 0.25} fill={color} />;
      })}
    </svg>
  );
};
