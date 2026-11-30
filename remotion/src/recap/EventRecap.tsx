// ريل تغطية فعالية — نفس أسلوب ريل "مؤتمر كون لصناع المحتوى"
// البناء: لقطة افتتاحية (مشي) ← قصات سريعة على نص البيت ← لقطة طويلة (لحظة مؤثرة)
//        ← قصات على البيت ← قصات بومضة سودا ← قصات سريعة ← خاتمة: لقطة غامقة + عنوان أبيض فوق
// كل القصات حادة (بدون انتقالات) ومضبوطة على إيقاع الموسيقى.
// اللقطات في public/footage/recap/ (ما ترفع للمستودع)
import {Fragment} from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {fontFamily} from '../reel/font';
import {type Zoom, BEAT_TIMES, BPM, MUSIC, MUSIC_OFFSET, SHOTS, TITLE_LINES, TITLE_FLAG} from './config';

export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
const DIR = 'footage/recap/';
const BEAT = (60 / BPM) * FPS; // فريمات البيت الواحد
const FLASH = 2; // فريمات الومضة السودا
const TAIL = 18; // تلاشي للأسود في النهاية

export const timeline = () => {
  // وقت البيت رقم b (يقبل كسور) — من أوقات الأغنية الفعلية إذا موجودة، وإلا من الـ BPM
  const at = (b: number) => {
    if (!BEAT_TIMES.length) return b * BEAT;
    const i = Math.min(Math.floor(b), BEAT_TIMES.length - 2);
    const t = BEAT_TIMES[i] + (BEAT_TIMES[i + 1] - BEAT_TIMES[i]) * (b - i);
    return (t - BEAT_TIMES[0]) * FPS;
  };
  let b = 0;
  return SHOTS.map((shot) => {
    const start = Math.round(at(b));
    b += shot.beats;
    return {shot, start, frames: Math.round(at(b)) - start};
  });
};
export const totalFrames = () => {
  const tl = timeline();
  const last = tl[tl.length - 1];
  return last.start + last.frames + TAIL;
};

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const ease = Easing.bezier(0.33, 0, 0.2, 1);

// تصحيح لون خفيف قريب من الريل الأصلي: تباين وتشبع طبيعي
const LOOK = 'contrast(1.06) saturate(1.08)';

// زوم سلس: in يدخل، out يطلع، inout يدخل وبعدين يطلع
const ZOOM = 0.07; // زوم خفيف
const smooth = Easing.bezier(0.45, 0, 0.55, 1);
const zoomAt = (mode: Zoom, t: number) => {
  switch (mode) {
    case 'in':
      return 1 + ZOOM * smooth(t);
    case 'out':
      return 1 + ZOOM * (1 - smooth(t));
    case 'inout':
      return 1 + ZOOM * (t < 0.5 ? smooth(t * 2) : 1 - smooth((t - 0.5) * 2));
    default:
      return 1;
  }
};

const Clip: React.FC<{src: string; from: number; frames: number; flash?: boolean; dim?: number; rate?: number; zoom?: Zoom}> = ({src, from, frames, flash, dim = 0, rate = 1, zoom = 'none'}) => {
  const frame = useCurrentFrame();
  const scale = zoomAt(zoom, Math.min(1, frame / Math.max(1, frames - 1)));
  return (
    <AbsoluteFill style={{background: 'black'}}>
      <OffthreadVideo
        src={staticFile(DIR + src)}
        trimBefore={Math.round(from * FPS)}
        playbackRate={rate}
        muted
        style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${scale})`, filter: LOOK}}
      />
      {dim > 0 && <AbsoluteFill style={{backdropFilter: 'blur(14px)', WebkitMaskImage: 'linear-gradient(180deg, black 0%, black 30%, transparent 45%)', maskImage: 'linear-gradient(180deg, black 0%, black 30%, transparent 45%)'}} />}
      {dim > 0 && <AbsoluteFill style={{background: `linear-gradient(180deg, rgba(0,0,0,${dim + 0.35}) 0%, rgba(0,0,0,${dim + 0.2}) 30%, rgba(0,0,0,${dim}) 55%)`}} />}
      {flash && frame < FLASH && <AbsoluteFill style={{background: 'black'}} />}
    </AbsoluteFill>
  );
};

// العنوان: سطرين أبيض فوق في النص + علم صغير، يطلع بتلاشي ناعم
const Title: React.FC = () => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [4, 26], [0, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill style={{justifyContent: 'flex-start', alignItems: 'center', paddingTop: 300}}>
      <div
        style={{
          direction: 'rtl',
          fontFamily,
          fontWeight: 600,
          fontSize: 66,
          lineHeight: 1.35,
          color: 'white',
          textAlign: 'center',
          textShadow: '0 2px 18px rgba(0,0,0,0.85)',
          opacity: p,
          filter: `blur(${(1 - p) * 6}px)`,
        }}
      >
        {TITLE_LINES.map((l, i) => (
          <div key={i}>{l}</div>
        ))}
        {TITLE_FLAG && <div style={{fontSize: 40, marginTop: 14}}>{TITLE_FLAG}</div>}
      </div>
    </AbsoluteFill>
  );
};

export const EventRecap: React.FC = () => {
  const frame = useCurrentFrame();
  const total = totalFrames();
  const black = interpolate(frame, [total - TAIL - 10, total], [0, 1], clamp);
  return (
    <AbsoluteFill style={{background: 'black'}}>
      {timeline().map(({shot, start, frames}, i) => (
        <Fragment key={i}>
          <Sequence from={start} durationInFrames={shot.outro ? frames + TAIL : frames}>
            <Clip src={shot.src} from={shot.from ?? 0} frames={frames} flash={shot.flash} dim={shot.outro ? 0.4 : 0} rate={shot.rate} zoom={shot.zoom} />
            {shot.outro && <Title />}
          </Sequence>
        </Fragment>
      ))}
      <AbsoluteFill style={{background: 'black', opacity: black}} />
      <Audio
        src={staticFile(MUSIC)}
        trimBefore={Math.round(MUSIC_OFFSET * FPS)}
        volume={(f) => interpolate(f, [0, 6, total - 24, total], [0, 1, 1, 0], clamp)}
      />
    </AbsoluteFill>
  );
};
