// عيد ميلاد جنان — لقطات سلو موشن مع زوم إن بطيء، كروس فيد، وأغنية عيد ميلاد (بدون أصوات المقاطع)
// فيديوين: JenanBirthday (المفاجأة الأولى) و JenanBirthday2 (مفاجأة الكيكة) — الترتيب في CUTS تحت
// اللقطات المبطأة (0.5x بـ minterpolate، ولقطات 60fps مبطأة بدون interpolation) والأغاني في public/footage/bday*/ (ما ترفع)
// بديل بدون حقوق: tools/compose_birthday.py → public/music/birthday.wav
import {fade} from '@remotion/transitions/fade';
import {linearTiming, TransitionSeries} from '@remotion/transitions';
import {Fragment} from 'react';
import {AbsoluteFill, Audio, Easing, Img, interpolate, OffthreadVideo, random, staticFile, useCurrentFrame} from 'remotion';
import {fontFamily, numberFamily} from '../reel/font';

export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
const XFADE = 15;
// hard: قطع مباشر من اللقطة اللي قبلها بدل الكروس فيد
type Shot = {src: string; dur: number; photo?: boolean; zoom?: [number, number]; origin?: string; hard?: boolean};
type Cut = {dir: string; seconds: number; accent: string; glow: string; thanks: string; textBottom: number; textTopRight?: boolean; shots: Shot[]};

// المدد بالثواني بعد التبطيء؛ آخر لقطة تكمل لين آخر الموسيقى
export const CUTS: Record<1 | 2, Cut> = {
  // الفيديو الأول: المفاجأة (سرعة عادية) ← الحضن بالسلو موشن بس ← الابتسامة ← البطاقة ← بوكس HBD JENAN ← يدها على قلبها ← الشريطة ← الصور
  // الأغنية: مقطع حسين الجسمي (13.7 ثانية) مكرر بكروس فيد → footage/bday/song.wav
  1: {
    dir: 'footage/bday/',
    seconds: 43,
    accent: '#D9C3F5',
    glow: '0 0 30px rgba(123,79,201,0.85), 0 4px 24px rgba(0,0,0,0.55)',
    thanks: 'نورة وأم خالد',
    textBottom: 200,
    shots: [
      {src: 'n1_surprise.mp4', dur: 3.9, zoom: [1, 1.05], origin: '50% 40%'},
      // نفس اللقطة تكمل بالسلو موشن بقطع مباشر (speed ramp)
      {src: 's1b_hug_slow.mp4', dur: 9.9, zoom: [1.05, 1.2], origin: '50% 40%', hard: true},
      {src: 'n2_smile.mp4', dur: 1.4, zoom: [1.04, 1.1], origin: '50% 30%'},
      {src: 'n3_card.mp4', dur: 6.6, zoom: [1, 1.15], origin: '45% 45%'},
      {src: 'n4_box.mp4', dur: 8.3, zoom: [1, 1.12], origin: '55% 50%'},
      {src: 'n5_heart.mp4', dur: 2.06, zoom: [1.02, 1.1], origin: '50% 35%'},
      {src: 'n6_ribbon.mp4', dur: 3.33, zoom: [1, 1.08], origin: '50% 35%'},
      {src: 'p1.jpg', dur: 4, photo: true, zoom: [1, 1.1], origin: '52% 38%'},
      {src: 'p2.jpg', dur: 0, photo: true, zoom: [1, 1.12], origin: '45% 40%'},
    ],
  },
  // الفيديو الثاني: مفاجأة الكيكة — ردة فعلها ← الكيكة ← يدها على قلبها ← ترقص ← تاخذ الكيكة ← لقطتين 60fps ← الصورة
  // الأغنية: صوت مقطع التيك توك (8.5 ثانية) مكرر → footage/bday2/song.wav
  2: {
    dir: 'footage/bday2/',
    seconds: 57,
    accent: '#FFC9D6',
    glow: '0 0 30px rgba(214,40,90,0.8), 0 4px 24px rgba(0,0,0,0.55)',
    thanks: 'غصوني',
    textBottom: 0,
    textTopRight: true, // على الجدار فوق يمين عشان ما تغطي الكيكة ووجهها
    shots: [
      {src: 'a_surprise.mp4', dur: 11.9, zoom: [1, 1.16], origin: '55% 35%'},
      {src: 'b_cake.mp4', dur: 4.9, zoom: [1.02, 1.2], origin: '45% 60%'},
      {src: 'c_heart.mp4', dur: 4.9, zoom: [1, 1.16], origin: '50% 35%'},
      {src: 'd_dance.mp4', dur: 7.1, zoom: [1, 1.14], origin: '50% 35%'},
      {src: 'e_take.mp4', dur: 8.3, zoom: [1, 1.15], origin: '50% 45%'},
      {src: 'f_hold.mp4', dur: 8.9, zoom: [1, 1.15], origin: '50% 40%'},
      {src: 'g_sit.mp4', dur: 7.5, zoom: [1, 1.14], origin: '50% 40%'},
      {src: 'p1.jpg', dur: 0, photo: true, zoom: [1, 1.06], origin: '40% 30%'},
    ],
  },
};

const shotFrames = (cut: Cut, i: number) => {
  const {shots} = cut;
  if (i < shots.length - 1) return Math.round(shots[i].dur * FPS);
  const used = shots.slice(0, -1).reduce((a, x, j) => a + Math.round(x.dur * FPS) - (shots[j + 1].hard ? 0 : XFADE), 0);
  return Math.round(cut.seconds * FPS) - used;
};
export const totalFrames = (part: 1 | 2 = 1) => Math.round(CUTS[part].seconds * FPS);

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const ease = Easing.bezier(0.33, 0, 0.2, 1);

const ZoomShot: React.FC<{shot: Shot; frames: number; dir: string}> = ({shot, frames, dir}) => {
  const frame = useCurrentFrame();
  const [z0, z1] = shot.zoom ?? [1, 1.15];
  const p = interpolate(frame, [0, frames], [0, 1], {...clamp, easing: Easing.bezier(0.4, 0, 0.6, 1)});
  const style: React.CSSProperties = {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transform: `scale(${z0 + (z1 - z0) * p})`,
    transformOrigin: shot.origin ?? '50% 50%',
    filter: 'saturate(1.08) contrast(1.04) brightness(1.02)',
  };
  return (
    <AbsoluteFill style={{backgroundColor: 'black', overflow: 'hidden'}}>
      {shot.photo ? <Img src={staticFile(dir + shot.src)} style={style} /> : <OffthreadVideo src={staticFile(dir + shot.src)} muted style={style} />}
    </AbsoluteFill>
  );
};

// لمعات تطفو لفوق بلون بنفسجي فاتح
const Sparkles: React.FC<{count?: number; accent: string}> = ({count = 26, accent}) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      {Array.from({length: count}).map((_, i) => {
        const x = random(`x${i}`) * WIDTH + Math.sin(frame / 40 + i) * 18;
        const y0 = random(`y${i}`) * HEIGHT;
        const speed = 0.5 + random(`s${i}`) * 1.1;
        const y = (((y0 - frame * speed) % HEIGHT) + HEIGHT) % HEIGHT;
        const r = 3 + random(`r${i}`) * 9;
        const tw = 0.35 + 0.65 * Math.abs(Math.sin(frame / (12 + i % 7) + i));
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: x,
              top: y,
              width: r,
              height: r,
              borderRadius: '50%',
              background: i % 3 === 0 ? '#fff' : accent,
              opacity: 0.55 * tw,
              boxShadow: `0 0 ${r * 3}px ${r}px ${accent}${Math.round(0.5 * tw * 255).toString(16).padStart(2, '0')}`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

const Vignette: React.FC = () => (
  <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 55%, rgba(20,6,40,0.55) 100%)'}} />
);

const reveal = (frame: number, start: number, end: number, d = 20) => {
  const inP = interpolate(frame, [start, start + d], [0, 1], {...clamp, easing: ease});
  const outP = interpolate(frame, [end - d, end], [1, 0], {...clamp, easing: ease});
  const p = Math.min(inP, outP);
  return {opacity: p, filter: `blur(${(1 - p) * 10}px)`, transform: `translateY(${(1 - inP) * 30}px)`};
};

// الختام فوق آخر صورة: «Happy Birthday» ثم «Thank you» واسم اللي سوت المفاجأة
const Ending: React.FC<{start: number; cut: Cut}> = ({start, cut}) => {
  const frame = useCurrentFrame() - start;
  const end = 999999;
  return (
    <AbsoluteFill style={cut.textTopRight ? {justifyContent: 'flex-start', alignItems: 'center', paddingTop: 170, paddingLeft: 380} : {justifyContent: 'flex-end', alignItems: 'center', paddingBottom: cut.textBottom}}>
      <AbsoluteFill
        style={{
          background: cut.textTopRight
            ? 'radial-gradient(ellipse at 72% 18%, rgba(60,10,30,0.55), rgba(0,0,0,0) 45%)'
            : 'linear-gradient(to top, rgba(30,10,60,0.75), rgba(0,0,0,0) 55%)',
          opacity: interpolate(frame, [0, 30], [0, 1], clamp),
        }}
      />
      <div style={{fontFamily: numberFamily, fontStyle: 'italic', fontSize: cut.textTopRight ? 86 : 118, color: '#fff', textShadow: cut.glow, ...reveal(frame, 12, end, 28)}}>
        Happy Birthday
      </div>
      <div style={{width: interpolate(frame, [40, 75], [0, 420], {...clamp, easing: ease}), height: 3, marginTop: 22, background: `linear-gradient(90deg, transparent, ${cut.accent}, transparent)`}} />
      <div style={{fontFamily: numberFamily, fontStyle: 'italic', fontSize: 68, color: cut.accent, textShadow: cut.glow, marginTop: 26, ...reveal(frame, 55, end, 26)}}>
        Thank you
      </div>
      <div style={{fontFamily, fontWeight: 700, fontSize: 76, color: '#fff', textShadow: cut.glow, direction: 'rtl', marginTop: -4, ...reveal(frame, 68, end, 26)}}>
        {cut.thanks}
      </div>
    </AbsoluteFill>
  );
};

export const JenanBirthday: React.FC<{part: 1 | 2}> = ({part}) => {
  const frame = useCurrentFrame();
  const cut = CUTS[part];
  const SHOTS = cut.shots;
  const total = totalFrames(part);
  const lastStart = total - shotFrames(cut, SHOTS.length - 1);
  return (
    <AbsoluteFill style={{backgroundColor: 'black'}}>
      <TransitionSeries>
        {SHOTS.map((s, i) => (
          <Fragment key={s.src}>
            {i > 0 && !s.hard && <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: XFADE})} />}
            <TransitionSeries.Sequence durationInFrames={shotFrames(cut, i)}>
              <ZoomShot shot={s} frames={shotFrames(cut, i)} dir={cut.dir} />
            </TransitionSeries.Sequence>
          </Fragment>
        ))}
      </TransitionSeries>
      <Vignette />
      <Sparkles accent={cut.accent} />
      {frame >= lastStart && <Ending start={lastStart} cut={cut} />}
      {/* فيد من الأسود في البداية وللأسود في النهاية */}
      <AbsoluteFill style={{backgroundColor: 'black', opacity: interpolate(frame, [0, 12, total - 45, total], [1, 0, 0, 1], clamp)}} />
      <Audio src={staticFile(cut.dir + 'song.wav')} />
    </AbsoluteFill>
  );
};
