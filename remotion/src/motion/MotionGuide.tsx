// «ليش الوكيل ما يطلع لك الفيديو اللي تبيه؟» — موشن عمودي بستايل كريمي/داكن + أحمر
// السكربت: scripts/motion-guide-script.md
// التعليق الصوتي (اختياري): حط الملف في public/motion/vo.mp3 وغيّر HAS_VO إلى true
import React from 'react';
import {AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Backdrop, clamp, FPS, Hud} from './kit';
import * as Sc from './scenes';

export {FPS, HEIGHT, WIDTH} from './kit';

const HAS_VO = false;
const OV = 8; // تداخل الانتقال (فريمات)

type Scene = {C: React.FC<{dark: boolean}>; dark: boolean; num: string; label: string; sec: number};

export const SCENES: Scene[] = [
  {C: Sc.Hook1, dark: false, num: '01', label: 'المونتاج مع Claude', sec: 3.6},
  {C: Sc.Hook2, dark: false, num: '01', label: 'المونتاج مع Claude', sec: 2.4},
  {C: Sc.Case1, dark: true, num: '02', label: 'قصة حقيقية', sec: 4.5},
  {C: Sc.Case2, dark: true, num: '02', label: 'قصة حقيقية', sec: 3.6},
  {C: Sc.Case3, dark: true, num: '02', label: 'قصة حقيقية', sec: 3.4},
  {C: Sc.Why1, dark: true, num: '03', label: 'ليش؟', sec: 3.8},
  {C: Sc.Why2, dark: true, num: '03', label: 'ليش؟', sec: 3.6},
  {C: Sc.Jump, dark: false, num: '04', label: 'الغلطة', sec: 4.8},
  {C: Sc.Dir1, dark: true, num: '05', label: 'الحل', sec: 3.4},
  {C: Sc.Dir2, dark: true, num: '05', label: 'الحل', sec: 3.6},
  {C: Sc.Step1a, dark: false, num: '06', label: 'الخطوة ١', sec: 3.6},
  {C: Sc.Step1b, dark: false, num: '06', label: 'الخطوة ١', sec: 3.6},
  {C: Sc.Step2, dark: true, num: '07', label: 'الخطوة ٢', sec: 3.2},
  {C: Sc.Camera, dark: false, num: '08', label: 'الخطوة ٢', sec: 3.2},
  {C: Sc.Weight, dark: false, num: '09', label: 'الخطوة ٢', sec: 3.4},
  {C: Sc.AudioFx, dark: true, num: '10', label: 'الخطوة ٢', sec: 3.4},
  {C: Sc.Step3, dark: false, num: '11', label: 'الخطوة ٣', sec: 5.2},
  {C: Sc.Skill, dark: true, num: '12', label: 'نصيحتي', sec: 3.8},
  {C: Sc.Save, dark: false, num: '13', label: 'الخلاصة', sec: 2.8},
  {C: Sc.Comment, dark: false, num: '13', label: 'الخلاصة', sec: 3.8},
  {C: Sc.End, dark: false, num: '13', label: 'الخلاصة', sec: 2.6},
];

export const timeline = () => {
  let t = 0;
  return SCENES.map((s) => {
    const start = t;
    const frames = Math.round(s.sec * FPS);
    t += frames;
    return {...s, start, frames};
  });
};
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
              <s.C dark={s.dark} />
              <Hud dark={s.dark} num={s.num} label={s.label} globalFrom={s.start} />
            </Shell>
          </Sequence>
        );
      })}
      <Audio
        src={staticFile('motion/bed.mp3')}
        volume={(f) => (HAS_VO ? 0.22 : 0.85) * interpolate(f, [0, 15, total - 45, total], [0, 1, 1, 0], clamp)}
      />
      {HAS_VO && <Audio src={staticFile('motion/vo.mp3')} />}
      {tl.slice(1).map((s, i) => (
        <Sequence key={`w${i}`} from={s.start - 4} durationInFrames={30}>
          <Audio src={staticFile(s.dark !== tl[i].dark ? 'sfx/whoosh.wav' : 'sfx/swoosh-up.wav')} volume={0.35} />
        </Sequence>
      ))}
      {tl.map((s, i) => (
        <Sequence key={`p${i}`} from={s.start + 14} durationInFrames={20}>
          <Audio src={staticFile('sfx/pop.wav')} volume={0.2} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
