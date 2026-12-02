import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {fontFamily} from '../reel/font';

// غلاف ريل «المونتاج مع Claude» — 1080×1920
// المحتوى المهم داخل المنطقة الوسطى (4:5) عشان يبين بشبكة البروفايل.

const C = {bg1: '#f8f4ee', bg2: '#efe6da', text: '#1c1c1e', mute: '#8a7f73', accent: '#c4513f', soft: '#f6e1da', line: '#e4dacd'};

const Spark: React.FC<{size: number; color?: string}> = ({size, color = C.accent}) => (
  <svg width={size} height={size} viewBox="0 0 40 40">
    {new Array(8).fill(0).map((_, i) => <rect key={i} x={18} y={2} width={4} height={16} rx={2} fill={color} transform={`rotate(${i * 45} 20 20)`} />)}
  </svg>
);

const Tile: React.FC<{name: string; x: number; y: number; r: number; w: number}> = ({name, x, y, r, w}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `rotate(${r}deg)`, background: '#fff', padding: 10, borderRadius: 26, boxShadow: '0 20px 50px rgba(60,40,20,0.25)'}}>
    <Img src={staticFile(`footage/achieve/${name}.jpg`)} style={{width: w, height: w * 1.5, objectFit: 'cover', borderRadius: 18, display: 'block'}} />
    <div style={{position: 'absolute', bottom: 20, right: 20, background: 'rgba(255,255,255,0.95)', borderRadius: 12, padding: '2px 12px', display: 'flex', gap: 6, alignItems: 'center', fontSize: 22, fontWeight: 800, color: C.text}}>
      <Spark size={16} />مع Claude
    </div>
  </div>
);

export const ClaudeCover: React.FC = () => {
  const apps = ['capcut', 'inshot', 'rush', 'vn'];
  return (
    <AbsoluteFill style={{fontFamily, background: `radial-gradient(ellipse at 50% 35%, ${C.bg1} 0%, ${C.bg2} 100%)`, overflow: 'hidden'}}>
      <AbsoluteFill style={{backgroundImage: `radial-gradient(${C.line} 1.6px, transparent 1.6px)`, backgroundSize: '34px 34px', opacity: 0.6}} />

      {/* العنوان */}
      <div style={{position: 'absolute', top: 330, left: 60, right: 60, textAlign: 'center', direction: 'rtl'}}>
        <div style={{display: 'inline-flex', alignItems: 'center', gap: 12, background: C.soft, border: `2px solid ${C.line}`, borderRadius: 40, padding: '6px 26px', fontSize: 38, fontWeight: 800, color: C.accent}}>
          <Spark size={32} />المونتاج مع Claude
        </div>
        <div style={{marginTop: 18, fontSize: 104, fontWeight: 900, color: C.text, lineHeight: 1.18}}>
          سويت فيديوهاتي
          <br />
          <span style={{color: C.accent}}>بدون</span> برنامج مونتاج!
        </div>
      </div>

      {/* البرامج عليها خط أحمر */}
      <div style={{position: 'absolute', top: 720, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 26}}>
        {apps.map((a) => (
          <div key={a} style={{position: 'relative', width: 120, height: 120}}>
            <Img src={staticFile(`claudevid/apps/${a}.png`)} style={{width: 120, height: 120, borderRadius: 28, opacity: 0.6, boxShadow: '0 10px 24px rgba(0,0,0,0.18)'}} />
            <div style={{position: 'absolute', left: -8, top: 52, width: 136, height: 12, background: '#e02424', borderRadius: 6, transform: 'rotate(-40deg)'}} />
          </div>
        ))}
      </div>

      {/* أمثلة من شغلها */}
      <Tile name="ws_present" x={20} y={930} r={-8} w={250} />
      <Tile name="recs" x={800} y={940} r={7} w={250} />

      {/* صورتها */}
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 230, display: 'flex', justifyContent: 'center'}}>
        <div style={{position: 'absolute', bottom: 40, width: 640, height: 520, borderRadius: '50%', background: 'rgba(214,170,120,0.45)', filter: 'blur(70px)'}} />
        <Img src={staticFile('achieve/jenan_cut.png')} style={{height: 760, filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.25))', WebkitMaskImage: 'linear-gradient(180deg, #000 78%, transparent 97%), linear-gradient(90deg, transparent 0%, #000 12%, #000 88%, transparent 100%)', WebkitMaskComposite: 'source-in'} as React.CSSProperties} />
      </div>

      {/* الشريط السفلي */}
      <div style={{position: 'absolute', left: 60, right: 60, bottom: 300, display: 'flex', justifyContent: 'center', direction: 'rtl'}}>
        <div style={{background: C.accent, color: '#fff', borderRadius: 26, padding: '14px 40px', fontSize: 50, fontWeight: 900, boxShadow: '0 16px 40px rgba(196,81,63,0.35)'}}>
          الطريقة بـ ٣ خطوات
        </div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 200, textAlign: 'center', fontSize: 36, fontWeight: 800, color: C.mute, direction: 'rtl'}}>أ. جنان المعيبف</div>
    </AbsoluteFill>
  );
};
