// غلاف الريل — بهوية أ. جنان. الكلام المهم داخل المربع 4:5 بالنص (y 285–1635)
// npx remotion still src/index.ts MotionGuideCover out/cover.png --frame=59
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {BRAND} from './brand';
import {Backdrop, FONT, RED, Text, theme} from './kit';
import {AgentIcon, BigX, DarkCard} from './mocks';

const t = theme(false);

const Hl: React.FC<{children: React.ReactNode}> = ({children}) => (
  <span style={{position: 'relative', display: 'inline-block', color: RED}}>
    <span style={{position: 'absolute', left: -8, right: -8, bottom: '0.12em', height: '0.42em', background: BRAND.highlight, borderRadius: 6}} />
    <span style={{position: 'relative'}}>{children}</span>
  </span>
);

export const Cover: React.FC = () => (
  <AbsoluteFill style={{direction: 'rtl', fontFamily: FONT}}>
    <Backdrop dark={false} />
    {/* الهيدر */}
    <div style={{position: 'absolute', top: 58, left: 48, right: 48, height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
      <div style={{fontWeight: 900, fontSize: 34, color: RED}}>{BRAND.tagline}</div>
      <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
        <div style={{fontWeight: 700, fontSize: 28, color: t.sub}}>{BRAND.name}</div>
        <Img src={staticFile(BRAND.avatar)} style={{width: 52, height: 52, borderRadius: 26, border: `3px solid ${RED}`}} />
      </div>
    </div>
    <div style={{position: 'absolute', top: 132, left: 48, right: 48, height: 2, background: t.line}} />
    <div style={{position: 'absolute', top: 131, right: 48, height: 4, width: 220, background: RED, borderRadius: 2}} />

    {/* العنوان */}
    <div style={{position: 'absolute', top: 330, left: 40, right: 40, textAlign: 'center', fontWeight: 900, fontSize: 104, lineHeight: 1.3, color: t.fg}}>
      <div>Claude طلّع لكم</div>
      <div>
        فيديو <Hl>مو حلو؟</Hl> 😅
      </div>
    </div>

    {/* الكرت المشطوب + الطلب */}
    <div style={{position: 'absolute', top: 690, left: 150, transform: 'perspective(1200px) rotateY(16deg) rotate(-4deg)'}}>
      <div style={{position: 'relative'}}>
        <DarkCard w={300} />
        <div style={{position: 'absolute', inset: 0, background: `rgba(${BRAND.accentRgb},0.18)`, borderRadius: 26}} />
        <BigX w={300} h={504} p={1} stroke={10} />
      </div>
    </div>
    <div style={{position: 'absolute', top: 760, right: 170, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 40}}>
      <AgentIcon size={130} />
      <div style={{display: 'flex', alignItems: 'stretch', gap: 18}}>
        <div style={{width: 7, background: RED}} />
        <Text dark={false} size={46} weight={800}>
          «أبي مثله بالضبط
          <div style={{color: RED}}>بألواني»</div>
        </Text>
      </div>
    </div>

    {/* الوعد */}
    <div style={{position: 'absolute', top: 1340, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
      <div style={{background: RED, color: '#fff', borderRadius: 60, padding: '18px 56px', fontWeight: 900, fontSize: 64, boxShadow: `0 20px 40px rgba(${BRAND.accentRgb},0.35)`}}>
        ٣ خطوات تفرق ✳
      </div>
    </div>
    <div style={{position: 'absolute', top: 1500, left: 0, right: 0, textAlign: 'center', fontWeight: 700, fontSize: 38, color: t.sub}}>
      المشكلة مو في الباقة… المشكلة في التوجيه
    </div>
  </AbsoluteFill>
);
