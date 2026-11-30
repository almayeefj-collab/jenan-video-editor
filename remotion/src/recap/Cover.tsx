// غلاف الريل — صورة من الفيديو + عنوان
// النص داخل المنطقة الآمنة 3:4 اللي تطلع في شبكة الحساب (من 240 إلى 1680)
// npx remotion still src/index.ts RecapCover out/recap_cover.png
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {fontFamily} from '../reel/font';

const GOLD = '#F3D89A';

export const RecapCover: React.FC = () => (
  <AbsoluteFill style={{background: 'black'}}>
    <Img src={staticFile('footage/recap/cover_clean.png')} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'contrast(1.05) saturate(1.05)'}} />
    <AbsoluteFill style={{background: 'linear-gradient(180deg, transparent 50%, rgba(8,8,20,0.55) 64%, rgba(8,8,20,0.88) 82%, rgba(8,8,20,0.92) 100%)'}} />
    <AbsoluteFill style={{justifyContent: 'flex-start', alignItems: 'center', paddingTop: 1300, direction: 'rtl', fontFamily, textAlign: 'center', color: 'white', textShadow: '0 3px 20px rgba(0,0,0,0.6)'}}>
      <div style={{fontSize: 58, fontWeight: 600, color: GOLD, letterSpacing: 1}}>مشاركتي في</div>
      <div style={{fontSize: 104, fontWeight: 900, lineHeight: 1.15, marginTop: 6}}>الحفل الختامي</div>
      <div style={{fontSize: 66, fontWeight: 700, lineHeight: 1.3, marginTop: 10}}>لمشاريع جوجل للتعليم</div>
      <div style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 26}}>
        <div style={{height: 2, width: 90, background: `linear-gradient(to left, ${GOLD}, transparent)`}} />
        <div style={{fontSize: 34, fontWeight: 600, color: GOLD, direction: 'ltr'}}>Kuwait MOE · 2026</div>
        <div style={{height: 2, width: 90, background: `linear-gradient(to right, ${GOLD}, transparent)`}} />
      </div>
    </AbsoluteFill>
  </AbsoluteFill>
);
