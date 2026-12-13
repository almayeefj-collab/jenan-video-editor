// غلاف ريل Muse — بهوية أ. جنان. الكلام المهم داخل المربع 4:5 بالنص (y 285–1635)
// npx remotion still src/index.ts MuseCover out/muse-cover.png
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {BRAND} from '../motion/brand';
import {Backdrop, FONT, RED, theme} from '../motion/kit';

const t = theme(false);

const Hl: React.FC<{children: React.ReactNode}> = ({children}) => (
  <span style={{position: 'relative', display: 'inline-block', color: RED}}>
    <span style={{position: 'absolute', left: -8, right: -8, bottom: '0.12em', height: '0.42em', background: BRAND.highlight, borderRadius: 6}} />
    <span style={{position: 'relative'}}>{children}</span>
  </span>
);

const MuseIcon: React.FC<{size: number}> = ({size}) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <circle cx={50} cy={50} r={50} fill="#0A47A8" />
    <path d="M30 60 C31 50 33 42 36 42 C40 42 37 58 40 58 C43 58 44 42 49 42 C53 42 51 58 55 58 C58 58 60 44 64 44 C67 44 66 56 70 56" fill="none" stroke="#E8EEF8" strokeWidth={6.5} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const MuseCover: React.FC = () => {
  const mw = 480;
  const mh = mw * (421 / 352);
  return (
    <AbsoluteFill style={{direction: 'rtl', fontFamily: FONT}}>
      <Backdrop dark={false} />
      {/* الهيدر */}
      <div style={{position: 'absolute', top: 58, left: 48, right: 48, height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
        <div style={{fontWeight: 900, fontSize: 34, color: RED}}>جديد الذكاء الاصطناعي</div>
        <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
          <div style={{fontWeight: 700, fontSize: 28, color: t.sub}}>{BRAND.name}</div>
          <Img src={staticFile(BRAND.avatar)} style={{width: 52, height: 52, borderRadius: 26, border: `3px solid ${RED}`}} />
        </div>
      </div>
      <div style={{position: 'absolute', top: 132, left: 48, right: 48, height: 2, background: t.line}} />
      <div style={{position: 'absolute', top: 131, right: 48, height: 4, width: 220, background: RED, borderRadius: 2}} />

      {/* العنوان */}
      <div style={{position: 'absolute', top: 310, left: 40, right: 40, textAlign: 'center', fontWeight: 900, fontSize: 112, lineHeight: 1.25, color: t.fg}}>
        <div style={{direction: 'rtl'}}>
          <Hl>Muse</Hl> وصل
        </div>
        <div>إنستقرام! 🤖</div>
      </div>

      {/* الشخصية + الأيقونة */}
      <div style={{position: 'absolute', top: 690, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
        <div style={{position: 'relative', width: mw, height: mh}}>
          <div style={{position: 'absolute', left: -40, right: -40, bottom: 20, height: 70, borderRadius: '50%', background: 'rgba(0,0,0,0.08)', filter: 'blur(10px)'}} />
          <Img src={staticFile('muse/mascot.png')} style={{position: 'absolute', inset: 0, width: mw, height: mh, transform: 'rotate(-3deg)', WebkitMaskImage: 'linear-gradient(to bottom, black 62%, transparent 97%)'}} />
          <div style={{position: 'absolute', top: -10, right: -190, padding: '14px 30px', borderRadius: 30, background: '#fff', boxShadow: '0 12px 30px rgba(0,0,0,0.15)', direction: 'ltr', fontFamily: 'Arial', fontWeight: 900, fontSize: 44, color: '#1C1B1D', transform: 'rotate(4deg)'}}>
            Hi!
          </div>
          <div style={{position: 'absolute', top: 110, left: -200, padding: 14, borderRadius: 40, background: '#fff', boxShadow: '0 16px 36px rgba(10,71,168,0.25)', transform: 'rotate(-8deg)'}}>
            <MuseIcon size={130} />
          </div>
        </div>
      </div>

      {/* الوعد */}
      <div style={{position: 'absolute', top: 1340, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
        <div style={{background: RED, color: '#fff', borderRadius: 60, padding: '18px 56px', fontWeight: 900, fontSize: 64, boxShadow: `0 20px 40px rgba(${BRAND.accentRgb},0.35)`}}>
          صار متوفر ✳
        </div>
      </div>
      <div style={{position: 'absolute', top: 1500, left: 0, right: 0, textAlign: 'center', fontWeight: 700, fontSize: 40, color: t.sub}}>
        شنو يسوي؟ ووين تلقونه؟
      </div>
    </AbsoluteFill>
  );
};
