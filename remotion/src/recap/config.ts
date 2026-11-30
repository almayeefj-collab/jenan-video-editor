// إعدادات ريل التغطية — غيّر هنا بس
// الموسيقى: ضع الملف في public/music/ واكتب سرعتها (BPM). أداة القياس:
//   .venv/bin/python scripts/bpm.py remotion/public/music/song.wav
export const MUSIC = 'music/background.wav';
export const BPM = 89;
export const MUSIC_OFFSET = 0.07; // بالثواني: وين يبدأ أول بيت في الأغنية

// عنوان الخاتمة (سطر لكل عنصر)
export const TITLE_LINES = ['فعالية وزارة التربية للابتكار', 'مع Google للتعليم ٢٠٢٦'];
export const TITLE_FLAG = '🇰🇼';

export type Zoom = 'in' | 'out' | 'inout' | 'none';

export type Shot = {
  src: string; // اسم الملف في public/footage/recap/
  from?: number; // من أي ثانية في المقطع
  beats: number; // المدة بالبيت (0.5 = قصة سريعة)
  flash?: boolean; // ومضة سودا قبل اللقطة
  outro?: boolean; // لقطة الخاتمة مع العنوان
  rate?: number; // سرعة التشغيل (0.5 = بطيء)
  zoom?: Zoom; // حركة الزوم
};

type Pick = string | [string, number]; // اسم المقطع، أو [الاسم، ثانية البداية]
const mk = (p: Pick, beats: number, extra: Partial<Shot> = {}): Shot =>
  typeof p === 'string' ? {src: p, beats, ...extra} : {src: p[0], from: p[1], beats, ...extra};

// فعالية الابتكار — وزارة التربية × Google (IMG_2315..2355)
// [المقطع، ثانية البداية]. المقاطع 60 فريم، فالبطيء (rate 0.5) يطلع ناعم
// القصات السريعة تتناوب زوم in / out عشان الحركة تكمل سلسة من لقطة للثانية
const fast = (list: [string, number][]) => list.map((p, i) => mk(p, 0.5, {zoom: i % 2 ? 'out' : 'in'}));
const beat = (list: [string, number][], extra: Partial<Shot> = {}) => list.map((p, i) => mk(p, 1, {zoom: i % 2 ? 'out' : 'in', ...extra}));

export const SHOTS: Shot[] = [
  // افتتاحية: مشيتك من ورا، بطيء، زوم ان سلس
  mk(['c2319.mp4', 1.4], 3, {rate: 0.5, zoom: 'in'}),
  // قص — بعدك تمشين من ورا داخل القاعة، زوم اوت سلس
  mk(['c2319.mp4', 3.2], 2, {rate: 0.5, zoom: 'out'}),
  // الخطوات
  mk(['c2316.mp4', 0.2], 1, {rate: 0.6, zoom: 'in'}),
  // بوابة الفعالية
  mk(['c2315.mp4', 3.5], 1.5, {zoom: 'out'}),
  // جولة سريعة: الهدايا، الشاشات، البطاقة
  ...fast([['c2322.mp4', 0.3], ['c2322.mp4', 1.8], ['c2324.mp4', 0.3], ['c2324.mp4', 2.2], ['c2318.mp4', 0.3], ['c2346.mp4', 0.5]]),
  // لحظة العلم: زوم ان وبعدين اوت
  mk(['c2329.mp4', 0.1], 4.5, {zoom: 'inout'}),
  // المتحدثين
  ...beat([['c2334.mp4', 0.3], ['c2337.mp4', 0.5], ['c2346.mp4', 1.5], ['c2337.mp4', 3.0]]),
  // انتي في القاعة، بطيء
  mk(['c2327.mp4', 0.5], 3, {rate: 0.5, zoom: 'inout'}),
  // قصات بومضة سودا
  ...beat([['c2354.mp4', 0.5], ['c2346.mp4', 4.5], ['c2337.mp4', 5.2], ['c2355.mp4', 0.2]], {flash: true}),
  // سريعة
  ...fast([['c2334.mp4', 1.6], ['c2346.mp4', 3.0], ['c2324.mp4', 1.4], ['c2337.mp4', 1.8]]),
  // انتي بين الكراسي، بطيء
  mk(['c2354.mp4', 1.0], 2, {rate: 0.5, zoom: 'in'}),
  // الخاتمة: البطاقة باليد (بطيء) + العنوان
  mk(['c2318.mp4', 0], 4, {outro: true, rate: 0.6, zoom: 'out'}),
];
