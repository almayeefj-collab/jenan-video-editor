// عيد ميلاد جنان — لقطات سلو موشن مع زوم إن بطيء، كروس فيد، وأغنية عيد ميلاد (بدون أصوات المقاطع)
// الترتيب: لحظة المفاجأة والحضن ← الابتسامة ← البطاقة ← بوكس HBD JENAN ← يدها على قلبها ← الشريطة ← الصور
// اللقطات المبطأة (0.5x بـ minterpolate) في public/footage/bday/ (ما ترفع للمستودع)
// الموسيقى: tools/compose_birthday.py → public/music/birthday.wav
import {fade} from '@remotion/transitions/fade';
import {linearTiming, TransitionSeries} from '@remotion/transitions';
import {Fragment} from 'react';
import {AbsoluteFill, Audio, Easing, Img, interpolate, OffthreadVideo, random, staticFile, useCurrentFrame} from 'remotion';
import {fontFamily, numberFamily} from '../reel/font';

export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
const XFADE = 15;
const DIR = 'footage/bday/';
const MUSIC_SECONDS = 72.89;

const LILAC = '#D9C3F5';
const PURPLE = '#7B4FC9';

type Shot = {src: string; dur: number; from?: number; photo?: boolean; zoom?: [number, number]; origin?: string};

// المدد بالثواني بعد التبطيء
const SHOTS: Shot[] = [
  {src: 's1_hug.mp4', dur: 18.1, zoom: [1, 1.18], origin: '50% 40%'},
  {src: 's2_smile.mp4', dur: 2.7, zoom: [1.04, 1.16], origin: '50% 30%'},
  {src: 's3_card.mp4', dur: 13.1, zoom: [1, 1.2], origin: '45% 45%'},
  {src: 's4_box.mp4', dur: 16.5, zoom: [1, 1.15], origin: '55% 50%'},
  {src: 's5_heart.mp4', dur: 4.0, zoom: [1.02, 1.16], origin: '50% 35%'},
  {src: 's6_ribbon.mp4', dur: 6.6, zoom: [1, 1.14], origin: '50% 35%'},
  {src: 'p1.jpg', dur: 5, photo: true, zoom: [1, 1.12], origin: '52% 38%'},
  {src: 'p2.jpg', dur: 0, photo: true, zoom: [1, 1.14], origin: '45% 40%'}, // تكمل لين آخر الموسيقى
];

const shotFrames = (s: Shot, i: number) => {
  if (i < SHOTS.length - 1) return Math.round(s.dur * FPS);
  const used = SHOTS.slice(0, -1).reduce((a, x) => a + Math.round(x.dur * FPS) - XFADE, 0);
  return Math.round(MUSIC_SECONDS * FPS) - used;
};
export const totalFrames = () => Math.round(MUSIC_SECONDS * FPS);

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const ease = Easing.bezier(0.33, 0, 0.2, 1);
const glow = '0 0 30px rgba(123,79,201,0.85), 0 4px 24px rgba(0,0,0,0.55)';

const ZoomShot: React.FC<{shot: Shot; frames: number}> = ({shot, frames}) => {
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
      {shot.photo ? <Img src={staticFile(DIR + shot.src)} style={style} /> : <OffthreadVideo src={staticFile(DIR + shot.src)} muted style={style} />}
    </AbsoluteFill>
  );
};

// لمعات تطفو لفوق بلون بنفسجي فاتح
const Sparkles: React.FC<{count?: number}> = ({count = 26}) => {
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
              background: i % 3 === 0 ? '#fff' : LILAC,
              opacity: 0.55 * tw,
              boxShadow: `0 0 ${r * 3}px ${r}px rgba(217,195,245,${0.5 * tw})`,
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

// عنوان البداية فوق لقطة المفاجأة
const Opening: React.FC = () => {
  const frame = useCurrentFrame();
  const end = 5.2 * FPS;
  return (
    <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 260}}>
      <AbsoluteFill style={{background: 'linear-gradient(to top, rgba(30,10,60,0.55), rgba(0,0,0,0) 45%)', opacity: interpolate(frame, [0, 15, end - 20, end], [0, 1, 1, 0], clamp)}} />
      <div style={{fontFamily: numberFamily, fontStyle: 'italic', fontSize: 104, color: '#fff', textShadow: glow, ...reveal(frame, 8, end)}}>Happy Birthday</div>
      <div style={{fontFamily, fontWeight: 800, fontSize: 150, color: LILAC, textShadow: glow, marginTop: -10, ...reveal(frame, 22, end)}}>جنان</div>
    </AbsoluteFill>
  );
};

// الختام فوق آخر صورة
const Ending: React.FC<{start: number}> = ({start}) => {
  const frame = useCurrentFrame() - start;
  const end = 999999;
  return (
    <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 230}}>
      <AbsoluteFill style={{background: 'linear-gradient(to top, rgba(30,10,60,0.7), rgba(0,0,0,0) 50%)', opacity: interpolate(frame, [0, 30], [0, 1], clamp)}} />
      <div style={{fontFamily, fontWeight: 800, fontSize: 96, color: '#fff', textShadow: glow, direction: 'rtl', ...reveal(frame, 10, end, 26)}}>كل عام وأنتِ بخير</div>
      <div style={{fontFamily: numberFamily, fontStyle: 'italic', fontSize: 78, color: LILAC, textShadow: glow, marginTop: 6, ...reveal(frame, 30, end, 26)}}>
        Happy Birthday Jenan
      </div>
      <div style={{width: interpolate(frame, [45, 80], [0, 420], {...clamp, easing: ease}), height: 3, marginTop: 26, background: `linear-gradient(90deg, transparent, ${LILAC}, transparent)`}} />
    </AbsoluteFill>
  );
};

export const JenanBirthday: React.FC = () => {
  const frame = useCurrentFrame();
  const total = totalFrames();
  const lastStart = total - shotFrames(SHOTS[SHOTS.length - 1], SHOTS.length - 1);
  return (
    <AbsoluteFill style={{backgroundColor: 'black'}}>
      <TransitionSeries>
        {SHOTS.map((s, i) => (
          <Fragment key={s.src}>
            {i > 0 && <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: XFADE})} />}
            <TransitionSeries.Sequence durationInFrames={shotFrames(s, i)}>
              <ZoomShot shot={s} frames={shotFrames(s, i)} />
            </TransitionSeries.Sequence>
          </Fragment>
        ))}
      </TransitionSeries>
      <Vignette />
      <Sparkles />
      {frame < 6 * FPS && <Opening />}
      {frame >= lastStart && <Ending start={lastStart} />}
      {/* فيد من الأسود في البداية وللأسود في النهاية */}
      <AbsoluteFill style={{backgroundColor: 'black', opacity: interpolate(frame, [0, 12, total - 45, total], [1, 0, 0, 1], clamp)}} />
      <Audio src={staticFile('music/birthday.wav')} />
    </AbsoluteFill>
  );
};
