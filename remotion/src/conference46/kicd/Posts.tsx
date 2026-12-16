// بوستين جنب ريل التوصيات: اليمين التوصيات ١–٧ واليسار ٨–١٣ (الفيديو بالنص) — نفس هوية الفيديو
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {fontFamily, numberFamily} from '../../reel/font';
import {ICONS} from '../icons';
import {CONF_LOGO, ORG, ORG_LOGO, RECS, TITLE} from './config';
import {K, Sky} from './RecsKICD';

export const RP_W = 1080;
export const RP_H = 1350;

const Icon: React.FC<{name: string; size: number; color: string}> = ({name, size, color}) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{__html: ICONS[name]}} />
);

const AR = '٠١٢٣٤٥٦٧٨٩';
const ar = (n: number) => String(n).replace(/\d/g, (d) => AR[+d]);

export const RecsPost: React.FC<{side: 'right' | 'left'}> = ({side}) => {
  const [a, b] = side === 'right' ? [0, 7] : [7, RECS.length];
  const items = RECS.slice(a, b);
  const rowH = Math.min(148, Math.floor(900 / items.length));
  return (
    <AbsoluteFill style={{background: K.bg1, direction: 'rtl', fontFamily, overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 0, top: RP_H - 1920, width: 1080, height: 1920}}>
        <Sky />
      </div>
      {/* العنوان والشعارين */}
      <div style={{position: 'absolute', top: 46, left: 60, right: 60, display: 'flex', alignItems: 'center', gap: 22}}>
        <Img src={staticFile(ORG_LOGO)} style={{width: 120, height: 120, borderRadius: '50%', boxShadow: '0 10px 26px rgba(14,42,102,.28)'}} />
        <Img src={staticFile(CONF_LOGO)} style={{width: 120, height: 120, borderRadius: '50%', boxShadow: '0 10px 26px rgba(14,42,102,.28)'}} />
        <div style={{flex: 1, marginRight: 10}}>
          <div style={{fontSize: 64, fontWeight: 900, color: K.navy, lineHeight: 1.1}}>توصيات المؤتمر</div>
          <div style={{fontSize: 27, fontWeight: 800, color: '#9A6B1E', marginTop: 6}}>{TITLE}</div>
        </div>
      </div>
      <div style={{position: 'absolute', top: 196, left: 60, right: 60, height: 3, background: `linear-gradient(90deg, transparent, ${K.gold}, transparent)`}} />
      <div style={{position: 'absolute', top: 214, left: 0, right: 0, textAlign: 'center', fontSize: 28, fontWeight: 800, color: K.blue}}>
        التوصيات {ar(a + 1)} – {ar(b)} من {ar(RECS.length)}
      </div>

      {/* القائمة */}
      <div style={{position: 'absolute', top: 278, left: 56, right: 56}}>
        {items.map((r, k) => (
          <div key={k} style={{height: rowH - 14, marginBottom: 14, display: 'flex', alignItems: 'center', gap: 22, padding: '0 22px', borderRadius: 26,
            background: 'linear-gradient(90deg, #ffffff, #F6EEDF)', border: '1.5px solid rgba(44,100,163,.25)', boxShadow: '0 8px 20px rgba(14,42,102,.08)'}}>
            <div style={{flex: 'none', width: 78, height: 78, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: 'radial-gradient(circle at 35% 30%, #ffd796, #f6b65b 45%, #e88a2c)', boxShadow: '0 6px 16px rgba(232,138,44,.4)'}}>
              <span style={{fontFamily: numberFamily, fontSize: 40, fontWeight: 900, color: '#3b1d02', fontVariantNumeric: 'lining-nums'}}>{String(a + k + 1).padStart(2, '0')}</span>
            </div>
            <div style={{flex: 1, fontSize: 33, fontWeight: 800, color: K.navy, lineHeight: 1.35}}>{r.title}</div>
            <div style={{flex: 'none', width: 64, height: 64, borderRadius: '50%', background: K.navy, border: `2.5px solid ${K.gold}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <Icon name={r.icon} size={32} color="#fff" />
            </div>
          </div>
        ))}
      </div>

      <div style={{position: 'absolute', bottom: 34, left: 0, right: 0, textAlign: 'center', fontSize: 30, fontWeight: 800, color: '#fff'}}>{ORG}</div>
    </AbsoluteFill>
  );
};
