// غلاف ريل «توصيات مؤتمر الكويت الدولي الأول للتدريب والتطوير» — نفس هوية الفيديو (بيج + موجات + الشعارين)
// المحتوى المهم داخل المربع الأوسط 1080×1350 عشان ما ينقص بشبكة الإنستغرام
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {fontFamily, numberFamily} from '../../reel/font';
import {ICONS} from '../icons';
import {CONF_LOGO, ORG, ORG_LOGO, RECS, TITLE} from './config';
import {K, Sky} from './RecsKICD';

export const COVER_W = 1080;
export const COVER_H = 1920;

const Icon: React.FC<{name: string; size: number; color: string}> = ({name, size, color}) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{__html: ICONS[name]}} />
);

const Logo: React.FC<{src: string}> = ({src}) => (
  <div style={{width: 250, height: 250, borderRadius: '50%', boxShadow: `0 0 0 8px rgba(184,134,47,.18), 0 20px 50px rgba(14,42,102,.3)`}}>
    <Img src={staticFile(src)} style={{width: '100%', height: '100%', borderRadius: '50%'}} />
  </div>
);

const THEMES = ['globe', 'users', 'trophy', 'graduation-cap', 'handshake', 'presentation', 'sprout', 'hand-heart', 'shield-check', 'link'];

export const RecsCover: React.FC = () => (
  <AbsoluteFill style={{background: K.bg1, direction: 'rtl', fontFamily}}>
    <Sky />
    {/* أشعة ذهبية خفيفة خلف الشعارين */}
    <div style={{position: 'absolute', left: 540 - 620, top: 470 - 620, width: 1240, height: 1240, borderRadius: '50%',
      background: 'repeating-conic-gradient(from 0deg, rgba(184,134,47,.13) 0deg 5deg, transparent 5deg 15deg)', WebkitMaskImage: 'radial-gradient(circle, black 18%, transparent 62%)'}} />
    <div style={{position: 'absolute', top: 340, left: 0, right: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 46}}>
      <Logo src={ORG_LOGO} />
      <div style={{width: 3, height: 190, background: `linear-gradient(${K.blue}, ${K.gold})`, borderRadius: 2}} />
      <Logo src={CONF_LOGO} />
    </div>

    <div style={{position: 'absolute', top: 680, left: 50, right: 50, textAlign: 'center'}}>
      <div style={{fontSize: 140, fontWeight: 900, color: K.navy, lineHeight: 1.05}}>توصيات</div>
      <div style={{fontSize: 92, fontWeight: 900, color: K.blue, lineHeight: 1.2}}>المؤتمر</div>
      <div style={{margin: '26px auto 0', width: 520, height: 4, borderRadius: 2, background: `linear-gradient(90deg, transparent, ${K.gold}, transparent)`}} />
      <div style={{marginTop: 26, fontSize: 44, fontWeight: 800, color: '#9A6B1E', lineHeight: 1.4}}>{TITLE}</div>
    </div>

    {/* الرقم */}
    <div style={{position: 'absolute', top: 1160, left: 0, right: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 28}}>
      <div style={{width: 170, height: 170, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: 'radial-gradient(circle at 35% 30%, #ffd796, #f6b65b 45%, #e88a2c)', boxShadow: '0 0 0 12px rgba(246,182,91,.22), 0 16px 40px rgba(232,138,44,.45)'}}>
        <span style={{fontFamily: numberFamily, fontSize: 100, fontWeight: 900, color: '#3b1d02', fontVariantNumeric: 'lining-nums'}}>{RECS.length}</span>
      </div>
      <div style={{textAlign: 'right'}}>
        <div style={{fontSize: 64, fontWeight: 900, color: K.navy, lineHeight: 1.1}}>توصية</div>
        <div style={{fontSize: 36, fontWeight: 700, color: K.blue}}>لتطوير مهنة التدريب</div>
      </div>
    </div>

    {/* أيقونات المحاور */}
    <div style={{position: 'absolute', top: 1410, left: 60, right: 60, display: 'flex', justifyContent: 'center', gap: 16}}>
      {THEMES.map((n) => (
        <div key={n} style={{width: 78, height: 78, borderRadius: '50%', background: K.navy, border: `3px solid ${K.gold}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 18px rgba(14,42,102,.25)'}}>
          <Icon name={n} size={40} color="#fff" />
        </div>
      ))}
    </div>

    <div style={{position: 'absolute', bottom: 50, left: 0, right: 0, textAlign: 'center', fontSize: 34, fontWeight: 800, color: '#fff'}}>{ORG}</div>
  </AbsoluteFill>
);
