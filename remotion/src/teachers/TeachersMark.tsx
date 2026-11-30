// معلمات تركن بصمة — مسيرة عطاء ووفاء، مدرسة فاطمة الهاشمية
// المذيعة تتكلم ← صوتها على لقطات التكريم ← كوثر ← سحر لطفي ← دلال زيدان ← الوداع (صوت المذيعة) ← خاتمة
// اللقطات المطموسة (وجوه الطالبات) في public/footage/teachers_blur/ (ما ترفع للمستودع)
import {fade} from '@remotion/transitions/fade';
import {linearTiming, TransitionSeries} from '@remotion/transitions';
import {Fragment} from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {fontFamily} from '../reel/font';

export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
const XFADE = 9;
const DIR = 'footage/teachers_blur/';
const MUSIC = 'music/teachers.wav';

const GOLD = '#E2C08D';
const IVORY = '#FBF5EC';
const INK = '#120C0C';
const RED = '#B3121B';

type VO = {src: string; from: number; dur: number};
type Shot =
  | {kind: 'video'; src: string; from?: number; dur: number; vol?: number; name?: string; title?: boolean; vo?: VO}
  | {kind: 'final'; dur: number};

// صوت المذيعة: يكمل بعد ما تطلع اللقطة من وجهها
const VO1: VO = {src: 'IMG_2236.mp4', from: 9.2, dur: 22.5};
const VO2: VO = {src: 'IMG_2238.mp4', from: 4.3, dur: 11.6};

const SHOTS: Shot[] = [
  // ١) المذيعة تتكلم: "لكل وحدة منكم بصمة..."
  {kind: 'video', src: 'IMG_2236.mp4', from: 0, dur: 9.5, vol: 1, title: true},
  // ٢) صوتها على لقطات التكريم
  {kind: 'video', src: 'IMG_3858.mp4', dur: 2.24, vo: VO1},
  {kind: 'video', src: 'ai_6aa5.mp4', dur: 2.33},
  {kind: 'video', src: 'IMG_2223.mp4', dur: 1.8},
  {kind: 'video', src: 'IMG_2219.mp4', dur: 3.7},
  {kind: 'video', src: 'IMG_2224.mp4', dur: 1.06},
  {kind: 'video', src: 'IMG_2220.mp4', dur: 3.06},
  {kind: 'video', src: 'IMG_3849.mp4', from: 0.4, dur: 3.6},
  {kind: 'video', src: 'IMG_2228.mp4', dur: 3.73},
  {kind: 'video', src: 'IMG_2227.mp4', dur: 2.65},
  // ٣) أ. كوثر
  {kind: 'video', src: 'IMG_2248.mp4', dur: 3.3, vol: 0.5, name: 'أ. كوثر'},
  {kind: 'video', src: 'IMG_2239.mp4', dur: 1.73, vol: 0.5},
  {kind: 'video', src: 'IMG_2271.mp4', dur: 3.3, vol: 0.5},
  {kind: 'video', src: 'IMG_2279.mp4', dur: 3.4, vol: 0.5},
  {kind: 'video', src: 'IMG_2293.mp4', dur: 2.83, vol: 0.5},
  // ٤) أ. سحر لطفي
  {kind: 'video', src: 'IMG_2242.mp4', dur: 0.87, vol: 0.5},
  {kind: 'video', src: 'IMG_2292.mp4', dur: 4.85, vol: 0.5, name: 'أ. سحر لطفي'},
  {kind: 'video', src: 'IMG_2276.mp4', dur: 3.7, vol: 0.5},
  {kind: 'video', src: 'IMG_2284.mp4', dur: 4.0, vol: 0.5},
  {kind: 'video', src: 'IMG_2291.mp4', dur: 6.1, vol: 0.5},
  // ٥) أ. دلال زيدان (العباية): من أول ما تبين زين وهي تمشي، ثم حضنها عند الطاولة
  {kind: 'video', src: 'IMG_3847.mp4', from: 1.0, dur: 3.5, vol: 0.5, name: 'أ. دلال زيدان'},
  {kind: 'video', src: 'IMG_3847.mp4', from: 8.9, dur: 2.55, vol: 0.5},
  // ٦) الوداع: المذيعة "عساكم على القوة..." ثم صوتها على الأحضان
  {kind: 'video', src: 'IMG_2238.mp4', from: 0, dur: 4.6, vol: 1},
  {kind: 'video', src: 'IMG_2243.mp4', dur: 3.22, vo: VO2},
  {kind: 'video', src: 'IMG_2245.mp4', dur: 1.6},
  {kind: 'video', src: 'IMG_2229.mp4', dur: 2.58},
  {kind: 'video', src: 'IMG_2249.mp4', dur: 2.86},
  {kind: 'video', src: 'IMG_2275.mp4', dur: 3.5, vol: 0.3},
  {kind: 'video', src: 'IMG_2251.mp4', dur: 3.34, vol: 0.3},
  {kind: 'video', src: 'IMG_2230.mp4', dur: 1.85, vol: 0.3},
  // النهاية: دموع الوداع
  {kind: 'video', src: 'IMG_2241.mp4', dur: 2.04, vol: 0.4},
  {kind: 'video', src: 'IMG_2257.mp4', dur: 2.77, vol: 0.5},
  // صورة المكرَّمات مع بعض
  {kind: 'video', src: 'IMG_2267.mp4', dur: 9.25, vol: 0.2},
  {kind: 'final', dur: 6.5},
];

const shotFrames = (s: Shot) => Math.round(s.dur * FPS);
const enterFrames = (i: number) => (i === 0 ? 0 : XFADE);

export const timeline = () => {
  let t = 0;
  return SHOTS.map((shot, i) => {
    t -= enterFrames(i);
    const start = t;
    t += shotFrames(shot);
    return {shot, start, frames: shotFrames(shot)};
  });
};
export const totalFrames = () => {
  const tl = timeline();
  const last = tl[tl.length - 1];
  return last.start + last.frames;
};

// فترات كلام المذيعة (على الكاميرا أو صوت فقط) عشان نخفض الموسيقى تحتها
const speechRanges = () =>
  timeline().flatMap(({shot, start, frames}) => {
    const r: [number, number][] = [];
    if (shot.kind === 'video' && shot.vol === 1) r.push([start, start + frames]);
    if (shot.kind === 'video' && shot.vo) r.push([start, start + Math.round(shot.vo.dur * FPS)]);
    return r;
  });

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const ease = Easing.bezier(0.33, 0, 0.2, 1);
const shadow = '0 4px 30px rgba(0,0,0,0.75)';

const useReveal = (delay: number, dur = 24) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame - delay, [0, dur], [0, 1], {...clamp, easing: ease});
  return {opacity: p, filter: `blur(${(1 - p) * 8}px)`, transform: `translateY(${(1 - p) * 26}px)`};
};

const Rule: React.FC<{width: number; delay: number}> = ({width, delay}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame - delay, [0, 26], [0, 1], {...clamp, easing: ease});
  return (
    <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, margin: '28px auto'}}>
      <div style={{height: 2, width: (width / 2) * p, background: `linear-gradient(to left, ${GOLD}, transparent)`}} />
      <div style={{width: 12, height: 12, transform: `rotate(45deg) scale(${p})`, background: RED, boxShadow: `0 0 0 2px ${GOLD}`}} />
      <div style={{height: 2, width: (width / 2) * p, background: `linear-gradient(to right, ${GOLD}, transparent)`}} />
    </div>
  );
};

const Vignette: React.FC = () => (
  <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.45) 100%)'}} />
);

// عنوان فوق لقطة المذيعة الأولى
const TitleOverlay: React.FC<{frames: number}> = ({frames}) => {
  const frame = useCurrentFrame();
  const out = interpolate(frame, [150, 175], [1, 0], clamp);
  return (
    <AbsoluteFill style={{direction: 'rtl', justifyContent: 'flex-end', alignItems: 'center', textAlign: 'center', fontFamily, paddingBottom: 170, opacity: out}}>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, transparent 55%, rgba(18,12,12,0.85) 100%)'}} />
      <div style={{...useReveal(10), fontSize: 104, fontWeight: 900, color: IVORY, lineHeight: 1.15, textShadow: shadow}}>معلماتٌ تركنَ بصمة</div>
      <Rule width={460} delay={28} />
      <div style={{...useReveal(36), fontSize: 54, fontWeight: 700, color: GOLD, textShadow: shadow}}>مسيرة عطاء ووفاء</div>
    </AbsoluteFill>
  );
};

// اسم المعلمة (lower third)
const NameTag: React.FC<{name: string}> = ({name}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [6, 30], [0, 1], {...clamp, easing: ease});
  const out = interpolate(frame, [130, 150], [1, 0], clamp);
  return (
    <AbsoluteFill style={{direction: 'rtl', justifyContent: 'flex-end', alignItems: 'flex-start', padding: '0 70px 260px', fontFamily, opacity: out}}>
      <div style={{display: 'flex', alignItems: 'stretch', gap: 22, opacity: p, transform: `translateX(${(1 - p) * 40}px)`}}>
        <div style={{width: 8, background: `linear-gradient(${GOLD}, ${RED})`, borderRadius: 4, transform: `scaleY(${p})`}} />
        <div>
          <div style={{fontSize: 40, fontWeight: 600, color: GOLD, textShadow: shadow}}>بصمة لا تُنسى</div>
          <div style={{fontSize: 88, fontWeight: 900, color: IVORY, lineHeight: 1.15, textShadow: shadow}}>{name}</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const VideoShot: React.FC<{shot: Extract<Shot, {kind: 'video'}>; frames: number}> = ({shot, frames}) => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, frames], [1.0, 1.05]);
  return (
    <AbsoluteFill style={{background: INK}}>
      <OffthreadVideo
        src={staticFile(DIR + shot.src)}
        trimBefore={Math.round((shot.from ?? 0) * FPS)}
        volume={shot.vol ?? 0.12}
        style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${scale})`, filter: 'contrast(1.05) saturate(1.06) brightness(1.02)'}}
      />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(18,12,12,0.35) 0%, transparent 16%, transparent 72%, rgba(18,12,12,0.5) 100%)'}} />
      <Vignette />
      {shot.title ? <TitleOverlay frames={frames} /> : null}
      {shot.name ? <NameTag name={shot.name} /> : null}
    </AbsoluteFill>
  );
};

const Final: React.FC<{frames: number}> = ({frames}) => {
  const frame = useCurrentFrame();
  const black = interpolate(frame, [frames - 45, frames], [0, 1], {...clamp, easing: Easing.inOut(Easing.sin)});
  const zoom = interpolate(frame, [0, frames], [1.15, 1.25]);
  return (
    <AbsoluteFill style={{background: INK}}>
      <OffthreadVideo src={staticFile(DIR + 'IMG_2251.mp4')} muted style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${zoom})`, filter: 'blur(22px) brightness(0.42) saturate(0.95)'}} />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(18,12,12,0.6) 0%, rgba(18,12,12,0.2) 50%, rgba(18,12,12,0.75) 100%)'}} />
      <AbsoluteFill style={{direction: 'rtl', justifyContent: 'center', alignItems: 'center', textAlign: 'center', fontFamily, padding: '0 60px'}}>
        <div style={{...useReveal(6), fontSize: 96, fontWeight: 900, color: IVORY, lineHeight: 1.3, textShadow: shadow}}>شكراً معلماتي</div>
        <div style={{...useReveal(18), fontSize: 60, fontWeight: 600, color: IVORY, lineHeight: 1.5, marginTop: 24, textShadow: shadow}}>
          لكل واحدةٍ منكنّ بصمة
          <br />
          ولكل بصمة حكاية جميلة
        </div>
        <Rule width={440} delay={34} />
        <div style={{...useReveal(42), fontSize: 58, fontWeight: 700, color: GOLD, textShadow: shadow}}>مدرسة فاطمة الهاشمية</div>
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'black', opacity: black}} />
    </AbsoluteFill>
  );
};

export const TeachersMark: React.FC = () => {
  const tl = timeline();
  const total = totalFrames();
  const speech = speechRanges();
  const musicVol = (f: number) => {
    const edge = interpolate(f, [0, 20, total - 75, total], [0, 1, 1, 0], {...clamp, easing: Easing.inOut(Easing.sin)});
    // تخفيض ناعم تحت كلام المذيعة
    const duck = Math.max(0, ...speech.map(([a, b]) => Math.min(interpolate(f, [a - 12, a + 6], [0, 1], clamp), interpolate(f, [b - 6, b + 15], [1, 0], clamp))));
    return edge * (0.85 - 0.62 * duck);
  };
  return (
    <AbsoluteFill style={{background: INK}}>
      <TransitionSeries>
        {tl.map(({shot, frames}, i) => (
          <Fragment key={i}>
            {i > 0 ? <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: enterFrames(i)})} /> : null}
            <TransitionSeries.Sequence durationInFrames={frames}>
              {shot.kind === 'video' ? <VideoShot shot={shot} frames={frames} /> : <Final frames={frames} />}
            </TransitionSeries.Sequence>
          </Fragment>
        ))}
      </TransitionSeries>
      {tl.map(({shot, start}, i) =>
        shot.kind === 'video' && shot.vo ? (
          <Sequence key={`vo${i}`} from={start} durationInFrames={Math.round(shot.vo.dur * FPS)}>
            <Audio
              src={staticFile(DIR + shot.vo.src)}
              trimBefore={Math.round(shot.vo.from * FPS)}
              volume={(f) => interpolate(f, [0, 4, shot.vo!.dur * FPS - 10, shot.vo!.dur * FPS], [0.8, 1, 1, 0], clamp)}
            />
          </Sequence>
        ) : null,
      )}
      <Audio src={staticFile(MUSIC)} volume={musicVol} />
    </AbsoluteFill>
  );
};
