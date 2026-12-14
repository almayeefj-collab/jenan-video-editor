// أغلفة ريلز Claude Duet + مقارنة Muse و Duet — بهوية أ. جنان. الكلام المهم داخل المربع 4:5 (y 285–1635)
// npx remotion still src/index.ts DuetCover out/duet-cover.png
// npx remotion still src/index.ts VsCover out/vs-cover.png
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {BRAND} from '../motion/brand';
import {Backdrop, FONT, RED, Text, theme} from '../motion/kit';
import {MuseIcon} from '../muse/Muse';
import {ClaudeTile, DuetIcon} from './Duet';

const t = theme(false);

const Hl: React.FC<{children: React.ReactNode}> = ({children}) => (
  <span style={{position: 'relative', display: 'inline-block', color: RED}}>
    <span style={{position: 'absolute', left: -8, right: -8, bottom: '0.12em', height: '0.42em', background: BRAND.highlight, borderRadius: 6}} />
    <span style={{position: 'relative'}}>{children}</span>
  </span>
);

const Header: React.FC = () => (
  <>
    <div style={{position: 'absolute', top: 58, left: 48, right: 48, height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
      <div style={{fontWeight: 900, fontSize: 34, color: RED}}>جديد الذكاء الاصطناعي</div>
      <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
        <div style={{fontWeight: 700, fontSize: 28, color: t.sub}}>{BRAND.name}</div>
        <Img src={staticFile(BRAND.avatar)} style={{width: 52, height: 52, borderRadius: 26, border: `3px solid ${RED}`}} />
      </div>
    </div>
    <div style={{position: 'absolute', top: 132, left: 48, right: 48, height: 2, background: t.line}} />
    <div style={{position: 'absolute', top: 131, right: 48, height: 4, width: 220, background: RED, borderRadius: 2}} />
  </>
);

const Pill: React.FC<{children: React.ReactNode; sub: string}> = ({children, sub}) => (
  <>
    <div style={{position: 'absolute', top: 1340, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
      <div style={{background: RED, color: '#fff', borderRadius: 60, padding: '18px 56px', fontWeight: 900, fontSize: 64, boxShadow: `0 20px 40px rgba(${BRAND.accentRgb},0.35)`}}>{children}</div>
    </div>
    <div style={{position: 'absolute', top: 1500, left: 0, right: 0, textAlign: 'center', fontWeight: 700, fontSize: 40, color: t.sub}}>{sub}</div>
  </>
);

const MuseTile: React.FC<{size: number}> = ({size}) => (
  <div style={{width: size, height: size, borderRadius: size * 0.24, background: '#0A47A8', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 18px 40px rgba(10,71,168,0.35)'}}>
    <MuseIcon size={size * 0.92} />
  </div>
);

export const DuetCover: React.FC = () => (
  <AbsoluteFill style={{direction: 'rtl', fontFamily: FONT}}>
    <Backdrop dark={false} />
    <Header />
    <div style={{position: 'absolute', top: 300, left: 40, right: 40, textAlign: 'center', fontWeight: 900, fontSize: 104, lineHeight: 1.25, color: t.fg}}>
      <div style={{fontFamily: 'Arial Black, Arial', direction: 'ltr', letterSpacing: -2, fontSize: 100}}>Claude Duet</div>
      <div>
        وكيل <Hl>ييكم اهو!</Hl>
      </div>
    </div>
    {/* الأيقونة + Claude + الإشعار */}
    <div style={{position: 'absolute', top: 660, left: 0, right: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 40, direction: 'ltr'}}>
      <div style={{transform: 'rotate(-6deg)'}}><ClaudeTile size={170} /></div>
      <svg width={90} height={40}><path d="M4 20 H74 M58 6 L82 20 L58 34" fill="none" stroke={RED} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="2 12" /></svg>
      <div style={{transform: 'rotate(5deg)'}}><DuetIcon size={260} /></div>
    </div>
    <div style={{position: 'absolute', top: 1010, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
      <div style={{width: 820, borderRadius: 40, background: 'rgba(255,255,255,0.97)', boxShadow: '0 24px 60px rgba(0,0,0,0.18)', padding: '24px 30px', display: 'flex', alignItems: 'center', gap: 22, transform: 'rotate(-1.5deg)'}}>
        <Img src={staticFile('duet/appmark.png')} style={{width: 90, height: 90, borderRadius: 24}} />
        <div style={{flex: 1}}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
            <div style={{fontFamily: 'Arial', fontWeight: 900, fontSize: 30, color: '#1C1B1D', direction: 'ltr'}}>Claude Duet</div>
            <div style={{fontFamily: 'Arial', fontSize: 24, color: '#8A817A'}}>7:00 AM</div>
          </div>
          <Text dark={false} size={34} weight={700}>هلا، صباح الخير جنان ☕</Text>
        </div>
      </div>
    </div>
    <Pill sub="بس لمشتركين Claude Pro أو Max">متوفر بالكويت ✳</Pill>
  </AbsoluteFill>
);

export const VsCover: React.FC = () => (
  <AbsoluteFill style={{direction: 'rtl', fontFamily: FONT}}>
    <Backdrop dark={false} />
    <Header />
    <div style={{position: 'absolute', top: 310, left: 40, right: 40, textAlign: 'center', fontWeight: 900, fontSize: 112, lineHeight: 1.25, color: t.fg}}>
      <div>
        <span style={{color: '#0A47A8'}}>Muse</span> ولا
      </div>
      <div>
        <Hl>Claude Duet؟</Hl>
      </div>
    </div>
    <div style={{position: 'absolute', top: 720, left: 0, right: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 60, direction: 'rtl'}}>
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18, transform: 'rotate(-5deg)'}}>
        <MuseTile size={270} />
        <div style={{fontFamily: 'Arial', fontWeight: 900, fontSize: 30, color: '#0A47A8', letterSpacing: 3}}>META</div>
      </div>
      <div style={{width: 120, height: 120, borderRadius: 60, background: RED, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 14px 30px rgba(${BRAND.accentRgb},0.4)`}}>
        <div style={{fontFamily: 'Arial Black, Arial', fontWeight: 900, fontSize: 50, color: '#fff'}}>VS</div>
      </div>
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18, transform: 'rotate(5deg)'}}>
        <DuetIcon size={270} />
        <div style={{fontFamily: 'Arial', fontWeight: 900, fontSize: 30, color: '#D97757', letterSpacing: 3}}>ANTHROPIC</div>
      </div>
    </div>
    <div style={{position: 'absolute', top: 1110, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 18}}>
      {['السعر', 'الأمان', 'منو يبدأ', 'شنو يسوي'].map((x) => (
        <div key={x} style={{padding: '12px 26px', borderRadius: 40, background: '#fff', border: `2px solid ${t.line}`, fontWeight: 900, fontSize: 32, color: t.fg}}>{x}</div>
      ))}
    </div>
    <Pill sub="مقارنة كاملة… وانتو مع منو؟">منو أحسن لكم؟ ✳</Pill>
  </AbsoluteFill>
);
