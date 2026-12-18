// تهنئة شركة الطراروة الدولية لدولة قطر باليوم الوطني (18 ديسمبر) — ريل عمودي + بوست ثابت
// الثيم (حسب مرجع العميل): خلفية بيضاء، خط عربي بالعنابي «عاد عيدك كل عام»، QATAR NATIONAL DAY بسيريف،
// وتحت صورة أبيض وأسود (مولّدة بـ Higgsfield) لرجل بالغترة والبشت يطالع أفق الدوحة — بدون أي شخصية حقيقية
import React from 'react';
import {loadFont} from '@remotion/fonts';
import {AbsoluteFill, Audio, Easing, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {fontFamily, numberFamily} from '../reel/font';

export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const DURATION = 10;
export const totalFrames = () => Math.round(DURATION * FPS);

const RUQAA = 'Aref Ruqaa';
loadFont({family: RUQAA, url: staticFile('fonts/ArefRuqaa-Bold.woff2'), weight: '700'});

const MAROON = '#8A1538';
const LOGO = 'brand/tararwa-logo.png';
const END = 225; // بداية بطاقة الختام

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const ease = Easing.bezier(0.65, 0, 0.35, 1);
const pr = (f: number, a: number, d = 18) => interpolate(f, [a, a + d], [0, 1], {...clamp, easing: ease});
const rise = (f: number, a: number, d = 22, dist = 30): React.CSSProperties => {
  const k = pr(f, a, d);
  return {opacity: k, transform: `translateY(${(1 - k) * dist}px)`, filter: `blur(${(1 - k) * 6}px)`};
};

const Card: React.FC<{f: number; still?: boolean}> = ({f, still}) => {
  const z = still ? 1 : interpolate(f, [0, totalFrames()], [1.08, 1.0]);
  const line = pr(f, 50, 24);
  const out = still ? 1 : 1 - pr(f, END, 15);
  return (
    <AbsoluteFill style={{background: '#FFFFFF', direction: 'rtl'}}>
      <Img src={staticFile('qatar/bg.png')} style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, objectFit: 'cover', transform: `scale(${z})`, transformOrigin: '50% 75%', opacity: still ? 1 : pr(f, 0, 30)}} />
      {/* تبييض أعلى الصورة عشان النص يكون واضح */}
      <AbsoluteFill style={{background: 'linear-gradient(180deg, #fff 0%, rgba(255,255,255,.92) 30%, rgba(255,255,255,0) 42%)'}} />
      <div style={{position: 'absolute', top: 70, width: '100%', display: 'flex', justifyContent: 'center', ...rise(f, 6)}}>
        <Img src={staticFile(LOGO)} style={{width: 150, height: 150, objectFit: 'contain'}} />
      </div>
      <div style={{position: 'absolute', top: 245, width: '100%', textAlign: 'center', opacity: out}}>
        <div style={{fontFamily: RUQAA, fontSize: 128, color: MAROON, lineHeight: 1.25, ...rise(f, 16, 26, 40)}}>عاد عيدك كل عام</div>
        <div style={{fontFamily: numberFamily, fontSize: 58, color: MAROON, letterSpacing: 4, direction: 'ltr', marginTop: 6, ...rise(f, 34)}}>QATAR NATIONAL DAY</div>
        <div style={{display: 'flex', direction: 'ltr', alignItems: 'center', justifyContent: 'center', gap: 26, marginTop: 10, ...rise(f, 44)}}>
          <div style={{width: 160 * line, height: 3, background: MAROON}} />
          <div style={{fontFamily: numberFamily, fontSize: 36, color: MAROON, letterSpacing: 2}}>December 18th</div>
          <div style={{width: 160 * line, height: 3, background: MAROON}} />
        </div>
        <div style={{fontFamily, fontWeight: 600, fontSize: 31, color: '#3A2A2E', lineHeight: 1.6, marginTop: 30, ...rise(f, 62)}}>
          شركة الطراروة الدولية تهنئ دولة قطر الشقيقة
          <br />
          أميراً وحكومةً وشعباً بمناسبة اليوم الوطني المجيد
        </div>
      </div>
    </AbsoluteFill>
  );
};

const EndCard: React.FC<{f: number}> = ({f}) => {
  const k = pr(f, END, 20);
  return (
    <AbsoluteFill style={{background: `rgba(255,255,255,${0.9 * k})`, alignItems: 'center', justifyContent: 'center', direction: 'rtl'}}>
      <div style={{textAlign: 'center', ...rise(f, END + 8)}}>
        <Img src={staticFile(LOGO)} style={{width: 280, height: 280, objectFit: 'contain'}} />
        <div style={{fontFamily, fontWeight: 800, fontSize: 52, color: MAROON, marginTop: 20}}>شركة الطراروة الدولية</div>
        <div style={{fontFamily: RUQAA, fontSize: 70, color: MAROON, marginTop: 6}}>كل عام وقطر بخير</div>
      </div>
    </AbsoluteFill>
  );
};

export const QatarDay: React.FC = () => {
  const f = useCurrentFrame();
  const T = totalFrames();
  return (
    <AbsoluteFill style={{background: '#fff'}}>
      <Card f={f} />
      {f >= END && <EndCard f={f} />}
      <AbsoluteFill style={{background: '#fff', opacity: 1 - pr(f, 0, 10), pointerEvents: 'none'}} />
      <AbsoluteFill style={{background: '#fff', opacity: pr(f, T - 12, 12)}} />
      <Audio src={staticFile('c46/soft.mp3')} volume={(fr) => interpolate(fr, [0, 15, T - 30, T], [0, 0.85, 0.85, 0], clamp)} />
    </AbsoluteFill>
  );
};

// بوست ثابت (نفس التصميم بدون حركة)
export const QatarDayPost: React.FC = () => <Card f={200} still />;
