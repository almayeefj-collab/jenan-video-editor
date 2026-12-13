// بيانات الجلسات الحوارية — كل جلسة: عنوانها، المحاورة، الضيوف (أسماءهم وصفاتهم كما على شاشة القاعة)
// وجهة كل واحد على المسرح (عشان اسمه يطلع بجهته)، ومجلد صورها في public/ (ما ترفع للمستودع).
export type Person = {
  name: string;
  role: string;      // تحت الاسم في الفيديو
  postRole: string;  // تحت الاسم في بوست انستغرام (يقبل \n)
  side: 'left' | 'right';
  pos: string;       // object-position لصورة الوجه في البوست
};

export type Session = {
  kicker: string;
  title: string;
  titleLines: [string, string]; // للبوست: سطر أبيض + سطر ذهبي
  event: string;
  dir: string;      // مجلد اللقطات والصور داخل public/
  postBg: string;   // خلفية البوستات
  logos: string[];  // الشعارات في البوستات بعد شعار المؤتمر: الجهة المنظمة (الطراروة) وأي جهة مشاركة
  host: string;
  guests: string[]; // بالترتيب من يمين البوست
  people: Record<string, Person>;
  hostLabel?: string;   // فوق صورة رئيس الجلسة في البوست اليسار (الافتراضي «رئيسة الجلسة»)
  guestsLabel?: string; // فوق الضيوف (الافتراضي «المحاورون»)
};

const EVENT = 'مؤتمر الكويت الدولي الأول للتدريب والتطوير';
const TARARWA = 'brand/tararwa-logo.png'; // شركة الطراروة الدولية — منظّم المؤتمر
const HOST: Person = {name: 'أ. إلهام دكسن', role: 'محاورة الجلسة', postRole: 'مهتمة في صحة الدماغ', side: 'right', pos: '35% 30%'};

const ZAWAYA = (title: string, titleLines: [string, string]): Session => ({
  kicker: 'برنامج زوايا',
  title,
  titleLines,
  event: 'برنامج زوايا',
  dir: 'footage/panel/zawaya',
  postBg: 'footage/panel/zawaya/bg01.jpg',
  logos: [TARARWA],
  host: 'host',
  guests: ['salwa'],
  people: {
    host: {name: 'فاطمة البدر', role: 'مقدّمة برنامج زوايا', postRole: 'مقدّمة البرنامج', side: 'right', pos: '50% 30%'},
    salwa: {name: 'أ. سلوى الطراروة', role: 'محامية أمام محكمة التمييز والدستورية ومدربة معتمدة', postRole: 'محامية ومدربة معتمدة', side: 'right', pos: '50% 30%'},
  },
});

export const SESSIONS = {
  // «الصحة النفسية بين الانهيار والتكيف» — 05.mp4
  mental: {
    kicker: 'الجلسة الحوارية',
    title: 'الصحة النفسية بين الانهيار والتكيف',
    titleLines: ['الصحة النفسية', 'بين الانهيار والتكيف'],
    event: EVENT,
    dir: 'footage/panel',
    postBg: 'footage/panel/bg05.jpg',
    logos: [TARARWA],
    host: 'host',
    guests: ['hakami', 'jaza'],
    people: {
      host: HOST,
      jaza: {name: 'د. أحمد جزا المطيري', role: 'رئيس جمعية علم النفس الكويتية', postRole: 'رئيس جمعية علم النفس\nالكويتية', side: 'left', pos: '50% 25%'},
      hakami: {name: 'د. إبراهيم الحكمي', role: 'رئيس جمعية علم النفس — الشرق الأوسط', postRole: 'رئيس جمعية علم النفس\nالشرق الأوسط', side: 'right', pos: '50% 25%'},
    },
  },
  // «التعافي بداية جديدة: من النجاة إلى العطاء»
  najah: {
    kicker: 'الجلسة الحوارية',
    title: 'التعافي بداية جديدة: من النجاة إلى العطاء',
    titleLines: ['التعافي بداية جديدة', 'من النجاة إلى العطاء'],
    event: EVENT,
    dir: 'footage/panel/najah',
    postBg: 'footage/panel/najah/bg02.jpg',
    logos: [TARARWA, 'brand/first-step-logo.png'],
    host: 'host',
    guests: ['hessa', 'badr', 'afrah'],
    people: {
      host: HOST,
      hessa: {name: 'أ. حصة البرجس', role: 'متعافية', postRole: 'متعافية', side: 'right', pos: '50% 30%'},
      badr: {name: 'أ. بدر الفضلي', role: 'رئيس فريق الخطوة الأولى', postRole: 'رئيس فريق\nالخطوة الأولى', side: 'left', pos: '50% 25%'},
      afrah: {name: 'أ. أفراح الخراز', role: 'نائب رئيس فريق الخطوة الأولى', postRole: 'نائب رئيس فريق\nالخطوة الأولى', side: 'left', pos: '80% 35%'},
    },
  },
  // برنامج زوايا — لقاء أ. سلوى الطراروة مع فاطمة البدر، مقسوم موضوعين
  // سلسلة وحدة بأربعة أجزاء (المقابلة كاملة بترتيبها)
  zawaya: ZAWAYA('المحاماة والتدريب', ['المحاماة', 'والتدريب']),
  zawaya_law: ZAWAYA('أهمية المحاماة', ['أهمية', 'المحاماة']),
  zawaya_training: ZAWAYA('أهمية التدريب', ['أهمية', 'التدريب']),
  // «التطلعات المستقبلية لتمكين ذوي الإعاقة» — 02.mp4
  tamkeen: {
    kicker: 'الجلسة الحوارية',
    title: 'التطلعات المستقبلية لتمكين ذوي الإعاقة',
    titleLines: ['التطلعات المستقبلية', 'لتمكين ذوي الإعاقة'],
    event: EVENT,
    dir: 'footage/panel/tamkeen',
    postBg: 'footage/panel/tamkeen/bg02.jpg',
    logos: [TARARWA],
    host: 'host',
    guests: ['kholoud', 'anwar', 'khaled'],
    people: {
      host: HOST,
      kholoud: {name: 'أ. خلود المقيط', role: 'مدير إدارة مدارس التربية الخاصة بالتكليف', postRole: 'مدير إدارة مدارس\nالتربية الخاصة', side: 'right', pos: '50% 25%'},
      anwar: {name: 'د. أنوار بو كبر', role: 'دكتوراه في فلسفة التربية — علم النفس التربوي', postRole: 'دكتوراه في فلسفة التربية\nعلم النفس التربوي', side: 'left', pos: '50% 25%'},
      khaled: {name: 'أ. خالد المطيري', role: 'رئيس النادي الكويتي الرياضي للصم', postRole: 'رئيس النادي الكويتي\nالرياضي للصم', side: 'left', pos: '50% 25%'},
      hanadi: {name: 'د. هنادي العماني', role: 'من الحضور', postRole: '', side: 'right', pos: '50% 25%'},
    },
  },
  // قصة نجاح د. هنادي العماني «رائدة في فضاء التحدي» — آخر 02.mp4 مع التكريم
  hanadi: {
    kicker: 'قصة نجاح',
    title: 'رائدة في فضاء التحدي',
    titleLines: ['رائدة', 'في فضاء التحدي'],
    event: EVENT,
    dir: 'footage/panel/hanadi',
    postBg: 'footage/panel/hanadi/bg02.jpg',
    logos: [TARARWA],
    host: 'hanadi',
    guests: [],
    people: {
      hanadi: {name: 'د. هنادي العماني', role: 'محامية — أول عربية كفيفة تحصل على ليسانس الحقوق', postRole: 'محامية', side: 'right', pos: '50% 25%'},
      salwa: {name: 'أ. سلوى الطراروة', role: 'رئيسة اللجنة المنظمة للمؤتمر', postRole: 'رئيسة اللجنة المنظمة', side: 'left', pos: '50% 25%'},
    },
  },
  // ورشة عمل أ. أحمد الملا «سمات واضطرابات النفسية» (كما على شاشة القاعة) — 09.mp4 مع كلمة أ. سلوى والتكريم
  mulla: {
    kicker: 'ورشة عمل',
    title: 'سمات واضطرابات النفسية',
    titleLines: ['سمات', 'واضطرابات النفسية'],
    event: EVENT,
    dir: 'footage/panel/mulla',
    postBg: 'footage/panel/mulla/bg09.jpg',
    logos: [TARARWA],
    host: 'mulla',
    guests: [],
    people: {
      mulla: {name: 'أ. أحمد الملا', role: 'معالج سلوكي', postRole: 'معالج سلوكي', side: 'right', pos: '50% 25%'},
      salwa: {name: 'أ. سلوى الطراروة', role: 'رئيسة اللجنة المنظمة للمؤتمر', postRole: 'رئيسة اللجنة المنظمة', side: 'left', pos: '50% 25%'},
    },
  },
  // ورشة أ. عبير فاضل الصباح «كيف تحمي بياناتك الرقمية» — أول 03.mp4 مع التكريم
  abeer: {
    kicker: 'ورشة عمل',
    title: 'كيف تحمي بياناتك الرقمية',
    titleLines: ['كيف تحمي', 'بياناتك الرقمية'],
    event: EVENT,
    dir: 'footage/panel/abeer',
    postBg: 'footage/panel/abeer/bg03.jpg',
    logos: [TARARWA],
    host: 'abeer',
    guests: [],
    people: {
      abeer: {name: 'أ. عبير فاضل الصباح', role: 'خبيرة أمن سيبراني', postRole: 'خبيرة أمن سيبراني', side: 'right', pos: '50% 25%'},
      salwa: {name: 'أ. سلوى الطراروة', role: 'رئيسة اللجنة المنظمة للمؤتمر', postRole: 'رئيسة اللجنة المنظمة', side: 'left', pos: '50% 25%'},
    },
  },
  // «قانون العنف الأسري ما بين الواقع والتطبيق» — 03.mp4 بعد ورشة أ. عبير، مع التكريم
  osra: {
    kicker: 'الجلسة الحوارية',
    title: 'قانون العنف الأسري ما بين الواقع والتطبيق',
    titleLines: ['قانون العنف الأسري', 'ما بين الواقع والتطبيق'],
    event: EVENT,
    dir: 'footage/panel/osra',
    postBg: 'footage/panel/osra/bg03.jpg',
    logos: [TARARWA],
    host: 'waleed',
    hostLabel: 'محاور الجلسة',
    guestsLabel: 'ضيوف الجلسة',
    guests: ['ali', 'nadia', 'ahmed'],
    people: {
      waleed: {name: 'د. وليد الطراروة', role: 'محاور الجلسة — مستشار التخطيط الاستراتيجي والاستثمار البشري', postRole: 'مستشار التخطيط الاستراتيجي\nوالاستثمار البشري', side: 'right', pos: '50% 30%'},
      ali: {name: 'أ. علي العلي', role: 'رئيس الجمعية الكويتية ضد العنف', postRole: 'رئيس الجمعية الكويتية\nضد العنف', side: 'right', pos: '50% 30%'},
      nadia: {name: 'أ. ناديا آل بن علي', role: 'أخصائية اجتماعية في مجال العلاقات الزوجية', postRole: 'أخصائية اجتماعية\nفي العلاقات الزوجية', side: 'left', pos: '50% 30%'},
      ahmed: {name: 'أ. أحمد القحطاني', role: 'محامٍ أمام المحكمة الدستورية ومحكمة التمييز', postRole: 'محامٍ أمام المحكمة\nالدستورية والتمييز', side: 'left', pos: '50% 30%'},
      salwa: {name: 'أ. سلوى الطراروة', role: 'رئيسة اللجنة المنظمة للمؤتمر', postRole: 'رئيسة اللجنة المنظمة', side: 'right', pos: '50% 25%'},
    },
  },
  // الجلسة التفاعلية «أكثر من مجرد مهارة» (توستماسترز) — 09.mp4 بعد ورشة أ. أحمد الملا، مع التكريم
  toast: {
    kicker: 'الجلسة التفاعلية',
    title: 'أكثر من مجرد مهارة',
    titleLines: ['أكثر من', 'مجرد مهارة'],
    event: EVENT,
    dir: 'footage/panel/toast',
    postBg: 'footage/panel/toast/bg02.jpg',
    logos: [TARARWA],
    host: 'heba',
    hostLabel: 'تقديم',
    guestsLabel: 'بالمشاركة مع',
    guests: ['raed'],
    people: {
      heba: {name: 'د. هبة النكاس', role: 'مدير نمو الأندية العربية للقطاع 20 — توستماسترز', postRole: 'مدير نمو الأندية العربية\nللقطاع 20 — توستماسترز', side: 'left', pos: '50% 30%'},
      raed: {name: 'أ. رائد السليم', role: 'مدير قسم F — توستماسترز', postRole: 'مدير قسم F — توستماسترز', side: 'right', pos: '50% 30%'},
      salwa: {name: 'أ. سلوى الطراروة', role: 'رئيسة اللجنة المنظمة للمؤتمر', postRole: 'رئيسة اللجنة المنظمة', side: 'right', pos: '50% 25%'},
    },
  },
} satisfies Record<string, Session>;

export type SessionKey = keyof typeof SESSIONS;
export const getSession = (k: SessionKey = 'mental'): Session => SESSIONS[k];
