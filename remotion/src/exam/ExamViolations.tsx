// مخالفات الامتحانات — المادة (5) من اللائحة التنظيمية الشاملة (ريل عمودي ~44 ثانية)
// بنفس هوية ريل إرشادات الاختبارات (ExamGuide): كحلي + ذهبي + سماوي، شعار منطقة مبارك الكبير
// التعليمية بالزاوية، ترجمة بيضاء بكلمة ذهبية، انتقالات تلاشي مع تضبيب، وختام بالشعار.
// المصدر: public/footage/violations/src.mp4 (الفيديو الأول، ما يرفع للمستودع). النصوص المحروقة فيه
// (شارة المنطقة فوق واللوحات تحت) تنخفي: تكبير بسيط يطلّع الشارة برا الكادر، وشريط مضبّب تحت.
import {linearTiming, TransitionSeries} from '@remotion/transitions';
import type {TransitionPresentation, TransitionPresentationComponentProps} from '@remotion/transitions';
import React, {Fragment} from 'react';
import {AbsoluteFill, Audio, Easing, Img, interpolate, OffthreadVideo, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {fontFamily} from '../reel/font';

export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
const XF = 10;

const NAVY = '#0B1530';
const SKY = '#5CC8F2';
const GOLD = '#E8C36A';
const RED = '#FF4D5A';
const BG = '#07060E';

const s = (sec: number) => Math.round(sec * FPS);
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const ease = Easing.bezier(0.33, 0, 0.2, 1);

const SRC = 'footage/violations/src.mp4';
const LOGO = 'exam/logo.png';

// ترجمة: [بداية، نهاية، نص، كلمة ذهبية] — الأوقات نسبة لبداية المقطع
type Sub = [number, number, string, string?];
// عقوبة: [بداية، نهاية، رقم، عنوان، أحمر؟]
type Pen = [number, number, number, string, boolean?];

type Seg =
  | {kind: 'title'; id: string; dur: number}
  | {kind: 'clip'; id: string; from: number; dur: number; framing: 'center' | 'side'; subs: Sub[]; pens?: Pen[]}
  | {kind: 'final'; id: string; dur: number};

// المقاطع الثلاثة متتالية في المصدر (3.02 → 11.02 → 28.62 → 38.1) وبينها قطع مباشر عشان الكلام يبقى متصل
const SEGS: Seg[] = [
  {kind: 'title', id: 'title', dur: 3.3},
  {kind: 'clip', id: 'yard', from: 3.02, dur: 8.0, framing: 'center', subs: [
    [0.0, 1.45, 'السلام عليكم يا بنات'],
    [1.45, 3.4, 'اليوم بكلّمكم عن شيء'],
    [3.4, 5.95, 'ممكن يغيّر سنة دراسية كاملة', 'كاملة'],
    [5.95, 8.0, 'مخالفات الامتحانات', 'الامتحانات'],
  ]},
  {kind: 'clip', id: 'hall', from: 11.02, dur: 17.6, framing: 'side', subs: [
    [0.0, 2.43, 'المادة الخامسة من اللائحة واضحة', 'الخامسة'],
    [2.43, 5.45, 'أي مخالفة تثبت بالامتحان', 'مخالفة'],
    [5.45, 7.5, 'ممكن توصل لصفر بالمادة', 'لصفر'],
    [7.5, 8.65, 'أو بكل المواد', 'المواد'],
    [8.65, 9.6, 'وللرسوب', 'وللرسوب'],
    [9.6, 10.93, 'وحتى للفصل', 'للفصل'],
    [10.93, 13.45, 'وإذا دخل شخص آخر الامتحان', 'آخر'],
    [13.45, 15.18, 'بدال الطالبة'],
    [15.18, 17.14, 'تنحال القضية للسلطات الجزائية', 'الجزائية'],
    [17.14, 17.6, 'أنا ما أقول هالكلام عشان أخوّفكم'],
  ], pens: [
    [5.7, 7.5, 1, 'صفر في المادة'],
    [7.5, 8.65, 2, 'صفر في جميع المواد'],
    [8.65, 9.6, 3, 'الرسوب والبقاء للإعادة'],
    [9.6, 10.93, 4, 'قرار بالفصل', true],
    [10.93, 17.3, 5, 'انتحال الشخصية|إحالة للسلطات الجزائية', true],
  ]},
  {kind: 'clip', id: 'corridor', from: 28.62, dur: 9.5, framing: 'center', subs: [
    [0.0, 1.82, 'أنا ما أقول هالكلام عشان أخوّفكم'],
    [1.82, 3.9, 'أقوله لأني أبيكم'],
    [3.9, 6.3, 'تفتخرون بكل درجة تاخذونها', 'تفتخرون'],
    [6.3, 9.5, 'جهدكم هو نجاحكم الحقيقي', 'نجاحكم الحقيقي'],
  ]},
  {kind: 'final', id: 'final', dur: 4.6},
];
// قطع مباشر بين مقاطع الفيديو، وتلاشي مضبّب من وإلى بطاقات الجرافيك
const cutBefore = (i: number) => SEGS[i].kind === 'clip' && SEGS[i - 1].kind === 'clip';

export const timeline = () => {
  let t = 0;
  return SEGS.map((seg, i) => {
    if (i > 0 && !cutBefore(i)) t -= XF;
    const start = t;
    t += s(seg.dur);
    return {seg, start, frames: s(seg.dur)};
  });
};
export const totalFrames = () => {
  const tl = timeline();
  const last = tl[tl.length - 1];
  return last.start + last.frames;
};

const BlurDissolve: React.FC<TransitionPresentationComponentProps<Record<string, never>>> = ({children, presentationDirection, presentationProgress}) => {
  const p = Easing.bezier(0.65, 0, 0.35, 1)(presentationProgress);
  const exiting = presentationDirection === 'exiting';
  const blur = exiting ? p * 16 : (1 - p) * 16;
  const opacity = exiting ? 1 : p;
  return <AbsoluteFill style={{opacity, filter: `blur(${blur}px)`}}>{children}</AbsoluteFill>;
};
const blurDissolve = (): TransitionPresentation<Record<string, never>> => ({component: BlurDissolve, props: {}});

const Sfx: React.FC<{src: string; at: number; vol?: number}> = ({src, at, vol = 0.4}) => (
  <Sequence from={s(at)} layout="none">
    <Audio src={staticFile(`sfx/${src}`)} volume={vol} />
  </Sequence>
);

const glow = (c = GOLD, r = 18) => `drop-shadow(0 0 ${r}px ${c}aa) drop-shadow(0 0 ${r / 3}px ${c})`;

// ───────── الفيديو ─────────
// تكبير 1.12 مع رفع الكادر: شارة "منطقة مبارك الكبير" المحروقة (y≈112–173) تطلع برا الكادر
const ZOOM = 1.12;
const LIFT = -205;
const Footage: React.FC<{from: number; framing: 'center' | 'side'}> = ({from, framing}) => {
  const x = framing === 'side' ? 150 : 0;
  const video = (extra?: React.CSSProperties) => (
    <AbsoluteFill style={{transform: `translate(${x}px, ${LIFT}px) scale(${ZOOM})`, transformOrigin: '50% 0%', ...extra}}>
      <OffthreadVideo src={staticFile(SRC)} startFrom={s(from)} muted={!!extra} style={{width: '100%', height: '100%'}} />
    </AbsoluteFill>
  );
  // الشريط السفلي: نسخة مضبّبة ومعتمة تغطي اللوحات المحروقة (y≈1400–1610 بعد التكبير)
  const band = 'linear-gradient(180deg, transparent 1290px, black 1390px, black 1680px, transparent 1800px)';
  return (
    <AbsoluteFill style={{backgroundColor: BG}}>
      {video()}
      <AbsoluteFill style={{WebkitMaskImage: band, maskImage: band}}>
        {video({filter: 'blur(34px) brightness(0.42) saturate(0.8)'})}
      </AbsoluteFill>
      {framing === 'side' ? <AbsoluteFill style={{background: `linear-gradient(90deg, ${BG} 0px, ${BG} ${Math.max(0, x - 40)}px, transparent ${x + 220}px)`}} /> : null}
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(7,6,14,0.55) 0%, transparent 22%, transparent 64%, rgba(7,6,14,0.6) 80%, rgba(7,6,14,0.9) 100%)'}} />
    </AbsoluteFill>
  );
};

// ───────── ترجمة ─────────
const Subtitles: React.FC<{subs: Sub[]}> = ({subs}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const cur = subs.find(([a, b]) => t >= a && t < b);
  if (!cur) return null;
  const [a, , text, hl] = cur;
  const p = interpolate(frame - s(a), [0, 7], [0, 1], {...clamp, easing: ease});
  const hls = (hl ?? '').split(' ');
  return (
    <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 300}}>
      <div style={{direction: 'rtl', fontFamily, fontWeight: 800, fontSize: 62, lineHeight: 1.35, color: 'white', textAlign: 'center', maxWidth: 960, opacity: p, transform: `translateY(${(1 - p) * 18}px)`, textShadow: '0 3px 18px rgba(0,0,0,0.9), 0 0 4px rgba(0,0,0,0.8)'}}>
        {text.split(' ').map((w, i) => (
          <Fragment key={i}>
            <span style={hl && hls.includes(w) ? {color: GOLD, textShadow: `0 0 22px ${GOLD}88, 0 3px 14px rgba(0,0,0,0.9)`} : undefined}>{w}</span>{' '}
          </Fragment>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ───────── العقوبات: رقم في دائرة كحلية بحلقة ذهبية + عنوان (نمط A من ريل الإرشادات) ─────────
const PenaltyHeader: React.FC<{pen: Pen}> = ({pen}) => {
  const [a, b, n, title, red] = pen;
  const frame = useCurrentFrame();
  const f = frame - s(a);
  const p = spring({frame: f - 2, fps: FPS, config: {damping: 13}});
  const q = interpolate(f, [8, 22], [0, 1], {...clamp, easing: ease});
  const out = interpolate(frame, [s(b) - 6, s(b)], [1, 0], clamp);
  const ring = red ? RED : GOLD;
  return (
    <div style={{position: 'absolute', top: 380, left: 20, width: 360, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: out}}>
      <div style={{transform: `scale(${p})`}}>
        <div style={{width: 170, height: 170, borderRadius: 999, background: `radial-gradient(circle at 40% 30%, ${red ? '#5A1420' : '#1E3468'} 0%, ${red ? '#2A0710' : NAVY} 70%)`, border: `6px solid ${ring}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 22px ${ring}77, 0 8px 22px rgba(0,0,0,0.6)`}}>
          <span style={{fontFamily, fontWeight: 900, fontSize: 108, lineHeight: 1, color: red ? 'white' : GOLD, marginTop: 8}}>{n}</span>
        </div>
      </div>
      <div style={{fontFamily, fontWeight: 900, fontSize: 46, lineHeight: 1.25, direction: 'rtl', textWrap: 'balance' as const, color: red ? '#FFD6DA' : 'white', textAlign: 'center', marginTop: 18, opacity: q, transform: `translateY(${(1 - q) * 16}px)`, textShadow: '0 3px 16px rgba(0,0,0,0.9)'}}>
        {title.includes('|') ? (
          <>
            <div style={{fontSize: 34, fontWeight: 700, color: '#FFB3BA', marginBottom: 4}}>{title.split('|')[0]}</div>
            {title.split('|')[1]}
          </>
        ) : (
          title
        )}
      </div>
    </div>
  );
};

// عمود التقدّم: خمس نقاط تتعبّى مع كل عقوبة
const PenaltyDots: React.FC<{pens: Pen[]}> = ({pens}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const first = pens[0][0];
  const o = interpolate(frame, [s(first), s(first) + 10], [0, 1], clamp);
  return (
    <div style={{position: 'absolute', top: 320, left: 20, width: 360, display: 'flex', justifyContent: 'center', gap: 16, direction: 'rtl', opacity: o}}>
      {pens.map(([a, , n, , red]) => {
        const on = t >= a;
        const c = red ? RED : GOLD;
        return <div key={n} style={{width: 22, height: 22, borderRadius: 99, border: `3px solid ${on ? c : '#ffffff55'}`, background: on ? c : 'transparent', boxShadow: on ? `0 0 12px ${c}` : 'none'}} />;
      })}
    </div>
  );
};

// خلفية الجرافيك: كحلي مع وهج ونقاط ذهبية وسماوية
const GraphicBg: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: `radial-gradient(circle at 50% 40%, #16295A 0%, ${NAVY} 45%, #050A18 100%)`}}>
      {Array.from({length: 26}).map((_, i) => {
        const x = (i * 397) % 1080;
        const y = ((i * 613) % 1920) - ((frame * (0.6 + (i % 5) * 0.25)) % 1920);
        const yy = y < -20 ? y + 1940 : y;
        return <div key={i} style={{position: 'absolute', left: x, top: yy, width: 4 + (i % 3) * 2, height: 4 + (i % 3) * 2, borderRadius: 99, background: i % 4 ? GOLD : SKY, opacity: 0.25 + (i % 4) * 0.1}} />;
      })}
    </AbsoluteFill>
  );
};

const CornerLogo: React.FC = () => {
  const frame = useCurrentFrame();
  const tl = timeline();
  const fin = tl[tl.length - 1].start;
  const first = tl[1].start;
  const o = interpolate(frame, [first, first + 14, fin - 4, fin + 6], [0, 1, 1, 0], clamp);
  return (
    <div style={{position: 'absolute', top: 46, right: 34, width: 200, opacity: o, filter: 'drop-shadow(0 0 2px rgba(0,0,0,0.95)) drop-shadow(0 0 10px rgba(0,0,0,0.9)) drop-shadow(0 6px 18px rgba(0,0,0,0.85))'}}>
      <Img src={staticFile(LOGO)} style={{width: '100%', display: 'block'}} />
    </div>
  );
};

// ───────── المشاهد ─────────
const TitleScene: React.FC = () => {
  const frame = useCurrentFrame();
  const logo = spring({frame: frame - 4, fps: FPS, config: {damping: 14}});
  const a = spring({frame: frame - 14, fps: FPS, config: {damping: 13}});
  const line = interpolate(frame, [24, 40], [0, 1], {...clamp, easing: ease});
  const b = interpolate(frame, [30, 46], [0, 1], {...clamp, easing: ease});
  const c = interpolate(frame, [42, 58], [0, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <GraphicBg />
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', direction: 'rtl', fontFamily, textAlign: 'center'}}>
        <div style={{width: 300, transform: `scale(${logo})`, marginBottom: 50, filter: 'drop-shadow(0 0 3px rgba(0,0,0,0.95)) drop-shadow(0 10px 26px rgba(0,0,0,0.85))'}}>
          <Img src={staticFile(LOGO)} style={{width: '100%', display: 'block'}} />
        </div>
        <div style={{fontWeight: 900, fontSize: 128, lineHeight: 1.15, color: 'white', opacity: Math.min(1, a * 1.4), transform: `translateY(${(1 - a) * 40}px)`, textShadow: '0 4px 20px rgba(0,0,0,0.6)'}}>
          مخالفات <span style={{color: GOLD, textShadow: `0 0 36px ${GOLD}aa`}}>الامتحانات</span>
        </div>
        <div style={{width: 360 * line, height: 5, borderRadius: 9, background: GOLD, margin: '36px 0', boxShadow: `0 0 16px ${GOLD}`}} />
        <div style={{opacity: b, transform: `translateY(${(1 - b) * 16}px)`}}>
          <div style={{display: 'inline-block', padding: '12px 48px', borderRadius: 999, border: `4px solid ${SKY}`, fontWeight: 900, fontSize: 60, color: 'white', boxShadow: `0 0 26px ${SKY}88`, background: 'rgba(11,21,48,0.6)'}}>المادة (5)</div>
        </div>
        <div style={{fontWeight: 700, fontSize: 46, color: '#cfe9ff', marginTop: 34, opacity: c, lineHeight: 1.4}}>
          الإجراءات النهائية ضد المتعلم المخالف
          <div style={{fontSize: 36, color: GOLD, fontWeight: 600, marginTop: 8}}>اللائحة التنظيمية الشاملة للتعليم</div>
        </div>
      </AbsoluteFill>
      <Sfx src="shimmer.wav" at={0.4} vol={0.22} />
      <Sfx src="pop.wav" at={1.0} vol={0.3} />
    </AbsoluteFill>
  );
};

const ClipScene: React.FC<{seg: Extract<Seg, {kind: 'clip'}>}> = ({seg}) => (
  <AbsoluteFill>
    <Footage from={seg.from} framing={seg.framing} />
    {seg.pens ? (
      <>
        {seg.pens.map((pen) => (
          <Sequence key={pen[2]} layout="none">
            <PenaltyHeader pen={pen} />
          </Sequence>
        ))}
        <PenaltyDots pens={seg.pens} />
        {seg.pens.map(([a, , n, , red]) => <Sfx key={n} src={red ? 'impact.wav' : 'pop.wav'} at={a} vol={red ? 0.22 : 0.38} />)}
      </>
    ) : null}
    <Subtitles subs={seg.subs} />
  </AbsoluteFill>
);

const FinalScene: React.FC<{dur: number}> = ({dur}) => {
  const frame = useCurrentFrame();
  const a = spring({frame: frame - 6, fps: FPS, config: {damping: 14}});
  const b = interpolate(frame, [18, 34], [0, 1], {...clamp, easing: ease});
  const c = interpolate(frame, [30, 46], [0, 1], {...clamp, easing: ease});
  const d = interpolate(frame, [44, 60], [0, 1], {...clamp, easing: ease});
  const fadeOut = interpolate(frame, [s(dur) - 14, s(dur)], [1, 0], clamp);
  return (
    <AbsoluteFill style={{opacity: fadeOut}}>
      <GraphicBg />
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', direction: 'rtl', fontFamily, textAlign: 'center'}}>
        <div style={{width: 420, transform: `scale(${a})`, filter: 'drop-shadow(0 0 3px rgba(0,0,0,0.95)) drop-shadow(0 0 16px rgba(0,0,0,0.9)) drop-shadow(0 10px 26px rgba(0,0,0,0.85))'}}>
          <Img src={staticFile(LOGO)} style={{width: '100%', display: 'block'}} />
        </div>
        <div style={{fontWeight: 900, fontSize: 84, color: 'white', marginTop: 40, opacity: b}}>وزارة التربية</div>
        <div style={{fontWeight: 900, fontSize: 62, color: 'white', marginTop: 46, opacity: c}}>
          الأمانة في الامتحان <span style={{color: GOLD, textShadow: `0 0 26px ${GOLD}99`}}>قيمة</span>
        </div>
        <div style={{fontWeight: 600, fontSize: 36, color: '#cfe9ff', marginTop: 28, opacity: d, lineHeight: 1.5, maxWidth: 820}}>
          تُطبّق الأحكام على المدارس الخاصة والتعليم الديني وتعليم الكبار والتربية الخاصة
        </div>
      </AbsoluteFill>
      <Sfx src="shimmer.wav" at={0.3} vol={0.2} />
    </AbsoluteFill>
  );
};

// ───────── الموسيقى ─────────
const SPEECH_VOL = 0.05;
const OPEN_VOL = 0.16;
const musicVolume = (f: number) => {
  const tl = timeline();
  const total = totalFrames();
  const open = tl.filter((t) => t.seg.kind !== 'clip');
  let v = SPEECH_VOL;
  for (const o of open) {
    const ramp = interpolate(f, [o.start - 6, o.start + 10, o.start + o.frames - 10, o.start + o.frames + 6], [0, 1, 1, 0], clamp);
    v = Math.max(v, SPEECH_VOL + (OPEN_VOL - SPEECH_VOL) * ramp);
  }
  const fadeIn = interpolate(f, [0, 20], [0, 1], clamp);
  const fadeOut = interpolate(f, [total - 30, total], [1, 0], clamp);
  return v * fadeIn * fadeOut;
};

export const ExamViolations: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: BG}}>
    <Audio src={staticFile('c46/soft.mp3')} volume={musicVolume} />
    <TransitionSeries>
      {SEGS.map((seg, i) => (
        <Fragment key={seg.id}>
          {i > 0 && !cutBefore(i) ? <TransitionSeries.Transition presentation={blurDissolve()} timing={linearTiming({durationInFrames: XF})} /> : null}
          <TransitionSeries.Sequence durationInFrames={s(seg.dur)}>
            {seg.kind === 'title' ? <TitleScene /> : null}
            {seg.kind === 'clip' ? <ClipScene seg={seg} /> : null}
            {seg.kind === 'final' ? <FinalScene dur={seg.dur} /> : null}
            {i > 0 && !cutBefore(i) ? <Sfx src="whoosh.wav" at={0} vol={0.32} /> : null}
          </TransitionSeries.Sequence>
        </Fragment>
      ))}
    </TransitionSeries>
    <CornerLogo />
  </AbsoluteFill>
);
