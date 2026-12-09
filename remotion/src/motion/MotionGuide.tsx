// «ليش الوكيل ما يطلع لك الفيديو اللي تبيه؟» — موشن عمودي بستايل كريمي/داكن + أحمر
// السكربت: scripts/motion-guide-script.md
// التعليق الصوتي: public/motion/vo.mp3 (تسجيل أ. جنان، مقصوص 1.3 ث من البداية ومضبوط الصوت)
import React from 'react';
import {AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Backdrop, clamp, FPS, Hud} from './kit';
import {Pace} from './pace';
import * as Sc from './scenes';

export {FPS, HEIGHT, WIDTH} from './kit';

const HAS_VO = true;
const OV = 8; // تداخل الانتقال (فريمات)

type Scene = {C: React.FC<{dark: boolean}>; dark: boolean; num: string; label: string; sec: number; pace?: number};

export const SCENES: Scene[] = [
  {C: Sc.Hook1, dark: false, num: '01', label: 'المونتاج مع Claude', sec: 3.6},
  {C: Sc.Hook2, dark: false, num: '01', label: 'المونتاج مع Claude', sec: 2.4, pace: 1},
  {C: Sc.Case1, dark: true, num: '02', label: 'قصة حقيقية', sec: 4.5},
  {C: Sc.Case2, dark: true, num: '02', label: 'قصة حقيقية', sec: 3.6},
  {C: Sc.Case3, dark: true, num: '02', label: 'قصة حقيقية', sec: 3.4},
  {C: Sc.Why1, dark: true, num: '03', label: 'ليش؟', sec: 3.8},
  {C: Sc.Why2, dark: true, num: '03', label: 'ليش؟', sec: 3.6},
  {C: Sc.Jump, dark: false, num: '04', label: 'الغلطة', sec: 4.8},
  {C: Sc.Dir1, dark: true, num: '05', label: 'الحل', sec: 3.4},
  {C: Sc.Dir2, dark: true, num: '05', label: 'الحل', sec: 3.6},
  {C: Sc.Step1a, dark: false, num: '06', label: 'الخطوة ١', sec: 3.6, pace: 1},
  {C: Sc.Step1b, dark: false, num: '06', label: 'الخطوة ١', sec: 3.6},
  {C: Sc.Step2, dark: true, num: '07', label: 'الخطوة ٢', sec: 3.2},
  {C: Sc.Camera, dark: false, num: '08', label: 'الخطوة ٢', sec: 3.2},
  {C: Sc.Weight, dark: false, num: '09', label: 'الخطوة ٢', sec: 3.4},
  {C: Sc.AudioFx, dark: true, num: '10', label: 'الخطوة ٢', sec: 3.4},
  {C: Sc.Step3, dark: false, num: '11', label: 'الخطوة ٣', sec: 5.2},
  {C: Sc.Skill, dark: true, num: '12', label: 'نصيحتي', sec: 3.8},
  {C: Sc.Save, dark: false, num: '13', label: 'الخلاصة', sec: 2.8},
  {C: Sc.End, dark: false, num: '13', label: 'الخلاصة', sec: 2.6},
];

// بداية كل مشهد (ثانية) على تسجيل أ. جنان — مقاسة من الوقفات في public/motion/vo.mp3
// المشهد الأخير (الخاتمة) يبدأ بعد آخر كلمة ويطول END_SEC
const STARTS = [0, 5.62, 8.65, 14.64, 18.79, 21.3, 26.1, 32.24, 42.73, 45.88, 48.91, 58.81, 63.17, 66.33, 69.26, 74.48, 80.78, 90.82, 95.23, 101.2];
const END_SEC = 3.5;

// مؤثرات على الكلام (ثانية على الفيديو): [وقت، ملف، علو]
const CUES: [number, string, number][] = [
  [7.38, 'sfx/fail.wav', 0.55], // «طلع مو حلو»
  [15.45, 'sfx/impact.wav', 0.45], // MAX
  [19.4, 'sfx/cinematic-riser.wav', 0.35], // يشد قبل «ليش؟»
  [21.62, 'sfx/cinematic-boom.wav', 0.6], // «ليش؟»
  [54.2, 'sfx/question.wav', 0.5], // منو الجمهور؟
  [55.8, 'sfx/question.wav', 0.5], // شنو الستايل والألوان؟
  [56.95, 'sfx/question.wav', 0.5], // شنو الإيقاع؟
  [58.5, 'sfx/question.wav', 0.5], // وشلون تبون تكون الخاتمة؟
];

export const timeline = () =>
  SCENES.map((s, i) => {
    const start = Math.round(STARTS[i] * FPS);
    const end = i + 1 < STARTS.length ? Math.round(STARTS[i + 1] * FPS) : start + Math.round(END_SEC * FPS);
    const frames = end - start;
    // الحركة مصممة على s.sec؛ إذا المشهد أطول نبطّئها (بحد أدنى 0.35)
    const pace = s.pace ?? Math.min(1, Math.max(0.35, (s.sec * FPS) / frames));
    return {...s, start, frames, pace};
  });
export const totalFrames = () => {
  const tl = timeline();
  const l = tl[tl.length - 1];
  return l.start + l.frames;
};

/** دخول بلور+زوم وخروج بلور (يتداخل مع المشهد اللي بعده) */
const Shell: React.FC<{frames: number; first: boolean; last: boolean; children: React.ReactNode}> = ({frames, first, last, children}) => {
  const f = useCurrentFrame();
  const inP = first ? 1 : interpolate(f, [0, OV], [0, 1], clamp);
  const outP = last ? 0 : interpolate(f, [frames, frames + OV], [0, 1], clamp);
  return (
    <AbsoluteFill
      style={{
        opacity: inP,
        filter: `blur(${(1 - inP) * 18 + outP * 22}px)`,
        transform: `scale(${1 + (1 - inP) * 0.04 - outP * 0.03})`,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

export const MotionGuide: React.FC = () => {
  const tl = timeline();
  const total = totalFrames();
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {tl.map((s, i) => {
        const first = i === 0;
        const last = i === tl.length - 1;
        return (
          <Sequence key={i} from={s.start} durationInFrames={s.frames + (last ? 0 : OV)}>
            <Shell frames={s.frames} first={first} last={last}>
              <Backdrop dark={s.dark} />
              <Pace.Provider value={s.pace}>
                <s.C dark={s.dark} />
              </Pace.Provider>
              <Hud dark={s.dark} num={s.num} label={s.label} globalFrom={s.start} />
            </Shell>
          </Sequence>
        );
      })}
      <Audio
        src={staticFile('motion/bed.mp3')}
        volume={(f) => (HAS_VO ? 0.28 : 0.85) * interpolate(f, [0, 15, total - 45, total], [0, 1, 1, 0], clamp)}
      />
      {HAS_VO && <Audio src={staticFile('motion/vo.mp3')} />}
      {CUES.map(([at, src, vol], i) => (
        <Sequence key={`c${i}`} from={Math.round(at * FPS)} durationInFrames={Math.round(3.4 * FPS)}>
          <Audio src={staticFile(src)} volume={vol} />
        </Sequence>
      ))}
      {tl.slice(1).map((s, i) => (
        <Sequence key={`w${i}`} from={s.start - 4} durationInFrames={30}>
          <Audio src={staticFile(s.dark !== tl[i].dark ? 'sfx/whoosh.wav' : 'sfx/swoosh-up.wav')} volume={0.25} />
        </Sequence>
      ))}
      {tl.map((s, i) => (
        <Sequence key={`p${i}`} from={s.start + 14} durationInFrames={20}>
          <Audio src={staticFile('sfx/pop.wav')} volume={0.12} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
