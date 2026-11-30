// إعدادات ريل التغطية — غيّر هنا بس
// الموسيقى: ضع الملف في public/music/ واكتب سرعتها (BPM). أداة القياس:
//   .venv/bin/python scripts/bpm.py remotion/public/music/song.wav
export const MUSIC = 'music/background.wav';
export const BPM = 89;
export const MUSIC_OFFSET = 0.07; // بالثواني: وين يبدأ أول بيت في الأغنية

// عنوان الخاتمة (سطر لكل عنصر)
export const TITLE_LINES = ['فعالية وزارة التربية للابتكار', 'مع Google للتعليم ٢٠٢٦'];
export const TITLE_FLAG = '🇰🇼';

export type Shot = {
  src: string; // اسم الملف في public/footage/recap/
  from?: number; // من أي ثانية في المقطع
  beats: number; // المدة بالبيت (0.5 = قصة سريعة)
  flash?: boolean; // ومضة سودا قبل اللقطة
  outro?: boolean; // لقطة الخاتمة مع العنوان
  rate?: number; // سرعة التشغيل (0.6 = بطيء)
};

type Pick = string | [string, number]; // اسم المقطع، أو [الاسم، ثانية البداية]
const mk = (p: Pick, beats: number, extra: Partial<Shot> = {}): Shot =>
  typeof p === 'string' ? {src: p, beats, ...extra} : {src: p[0], from: p[1], beats, ...extra};

// فعالية الابتكار — وزارة التربية × Google (IMG_2315..2355)
// [المقطع، ثانية البداية]
const fast = (list: [string, number][]) => list.map((p) => mk(p, 0.5));
const beat = (list: [string, number][], extra: Partial<Shot> = {}) => list.map((p) => mk(p, 1, extra));

export const SHOTS: Shot[] = [
  // افتتاحية: الاقتراب من بوابة الفعالية
  mk(['c2315.mp4', 3.6], 2.5),
  // جولة سريعة: الدخول، القاعة، الهدايا، الشاشات
  ...fast([['c2316.mp4', 0.3], ['c2319.mp4', 0.2], ['c2319.mp4', 1.6], ['c2319.mp4', 3.0], ['c2322.mp4', 0.3], ['c2322.mp4', 1.8], ['c2324.mp4', 0.3], ['c2324.mp4', 2.2], ['c2346.mp4', 0.5], ['c2315.mp4', 0.5]]),
  // لحظة العلم
  mk(['c2329.mp4', 0.1], 4.5),
  // المتحدثين والحضور
  ...beat([['c2334.mp4', 0.3], ['c2337.mp4', 0.5], ['c2346.mp4', 1.5], ['c2337.mp4', 3.0], ['c2327.mp4', 2.5], ['c2354.mp4', 0.5]]),
  // قصات بومضة سودا
  ...beat([['c2355.mp4', 0.2], ['c2327.mp4', 5.0], ['c2346.mp4', 4.5], ['c2337.mp4', 5.2]], {flash: true}),
  // سريعة مرة ثانية
  ...fast([['c2334.mp4', 1.6], ['c2346.mp4', 3.0], ['c2322.mp4', 2.6], ['c2324.mp4', 1.4], ['c2337.mp4', 1.8], ['c2354.mp4', 2.5], ['c2316.mp4', 1.2], ['c2315.mp4', 0.2]]),
  // لقطة شخصية قدام المسرح
  mk(['c2327.mp4', 0.3], 1.5),
  // الخاتمة: البطاقة باليد (بطيء) + العنوان
  mk(['c2318.mp4', 0], 4, {outro: true, rate: 0.6}),
];
