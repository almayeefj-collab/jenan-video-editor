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
// زوم ان خفيف بس على اللقطات اللي تحتاجه
export const SHOTS: Shot[] = [
  // البنر
  mk(['c2315.mp4', 2.0], 3, {zoom: 'in'}),
  // مشية الرجول
  mk(['c2316.mp4', 0.2], 2, {rate: 0.6}),
  // دخول القاعة من ورا — بطيء وسلس
  mk(['c2319.mp4', 1.4], 8, {rate: 0.5, zoom: 'in'}),
  // الهدايا والتجهيزات
  mk(['c2322.mp4', 0.5], 2, {zoom: 'in'}),
  mk(['c2324.mp4', 0.3], 2),
  // العلم
  mk(['c2329.mp4', 0.1], 4, {zoom: 'in'}),
  // المتحدثين
  mk(['c2334.mp4', 0.3], 2),
  mk(['c2337.mp4', 0.5], 2, {zoom: 'in'}),
  mk(['c2346.mp4', 1.5], 2),
  // انتي في القاعة — بطيء
  mk(['c2327.mp4', 0.5], 4, {rate: 0.5, zoom: 'in'}),
  mk(['c2354.mp4', 1.0], 3, {rate: 0.5}),
  mk(['c2355.mp4', 0.2], 2),
  // الخاتمة: البطاقة باليد (بطيء) + العنوان
  mk(['c2318.mp4', 0], 4, {outro: true, rate: 0.6}),
];
