// إعدادات ريل التغطية — غيّر هنا بس
// الموسيقى: ضع الملف في public/music/ واكتب سرعتها (BPM). أداة القياس:
//   .venv/bin/python scripts/bpm.py remotion/public/music/song.wav
export const MUSIC = 'music/background.wav';
export const BPM = 89;
export const MUSIC_OFFSET = 0.07; // بالثواني: وين يبدأ أول بيت في الأغنية

// عنوان الخاتمة (سطر لكل عنصر)
export const TITLE_LINES = ['مؤتمر كون لصناع المحتوى', 'السنوي في الكويت'];
export const TITLE_FLAG = '🇰🇼';

export type Shot = {
  src: string; // اسم الملف في public/footage/recap/
  from?: number; // من أي ثانية في المقطع
  beats: number; // المدة بالبيت (0.5 = قصة سريعة)
  flash?: boolean; // ومضة سودا قبل اللقطة
  outro?: boolean; // لقطة الخاتمة مع العنوان
};

type Pick = string | [string, number]; // اسم المقطع، أو [الاسم، ثانية البداية]
const mk = (p: Pick, beats: number, extra: Partial<Shot> = {}): Shot =>
  typeof p === 'string' ? {src: p, beats, ...extra} : {src: p[0], from: p[1], beats, ...extra};

// ترتيب الأقسام نفس الريل الأصلي — عبّ كل قسم باللقطات المناسبة
export const SECTIONS = {
  opener: 'clip01.mp4' as Pick, // لقطة مشي/دخول للمكان
  fast1: ['clip02.mp4', 'clip03.mp4', 'clip04.mp4', 'clip05.mp4', 'clip06.mp4', 'clip07.mp4', 'clip08.mp4', 'clip09.mp4', 'clip10.mp4', 'clip11.mp4', 'clip12.mp4'] as Pick[], // جولة: البوثات والقاعة
  hold: 'clip13.mp4' as Pick, // لحظة مؤثرة (شاشة العلم، السلام الوطني...)
  beat: ['clip14.mp4', 'clip15.mp4', 'clip16.mp4', 'clip17.mp4', 'clip18.mp4', 'clip19.mp4'] as Pick[], // الحضور، السلام، الضيوف
  flash: ['clip20.mp4', 'clip21.mp4', 'clip22.mp4', 'clip23.mp4'] as Pick[], // لقطات المبنى من برّا
  fast2: ['clip24.mp4', 'clip25.mp4', 'clip26.mp4', 'clip27.mp4', 'clip28.mp4', 'clip29.mp4', 'clip30.mp4', 'clip31.mp4'] as Pick[], // الجلسات والمتحدثين
  group: 'clip32.mp4' as Pick, // صورة جماعية
  outro: 'clip33.mp4' as Pick, // لقطة الخاتمة (تنعتم وينكتب عليها العنوان)
};

export const SHOTS: Shot[] = [
  mk(SECTIONS.opener, 2.5),
  ...SECTIONS.fast1.map((p) => mk(p, 0.5)),
  mk(SECTIONS.hold, 6),
  ...SECTIONS.beat.map((p) => mk(p, 1)),
  ...SECTIONS.flash.map((p) => mk(p, 1, {flash: true})),
  ...SECTIONS.fast2.map((p) => mk(p, 0.5)),
  mk(SECTIONS.group, 1.5),
  mk(SECTIONS.outro, 4, {outro: true}),
];
