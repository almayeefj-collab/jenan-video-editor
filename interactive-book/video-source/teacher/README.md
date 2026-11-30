# فيديوهات المعلّمة نورة

كل فيديو شرح في الكتاب يُبنى من هذه الملفات:

| الملف | الدور |
|---|---|
| `scripts.json` | نص الشرح (فصحى) لكل درس، مقسّم إلى مقاطع، ومع كل مقطع المشهد الذي يظهر على الشاشة |
| `tts.sh` | يسجّل كل مقطع بصوت نورة (Microsoft `ar-KW-NouraNeural`) في `audio/` |
| `teacher.html` | قالب الإطار: المعلّمة يساراً، المشاهد يميناً، والترجمة أسفل |
| `build.js` | يبني الفيديو النهائي إلى `assets/teach/<key>.mp4`، ويصدّر صوت الشرح وحده إلى `narration/<key>.mp3` |
| `presenter/<key>.mp4` | (اختياري) مقطع المعلّمة وفمها متزامن مع الصوت؛ إن وُجد يُركَّب فوق صورتها |

## إعادة البناء

```bash
bash tts.sh <path-to>/edge-tts audio          # يحتاج السماح بـ speech.platform.bing.com
NODE_PATH=$(npm root -g) node build.js ../../assets/teach [key...]
```

## المعلّمة الحقيقية (تزامن الفم)

1. مقطع المعلّمة الأساسي: Higgsfield `seedance_2_5_flash`، 480p، 5 ثوانٍ، من `teacher_portrait.jpg` (رقم المهمة `5c692197-5238-46a1-a851-926c47d0d5c1`).
2. لكل درس: ارفع `narration/<key>.mp3` ثم Higgsfield `sync_so` بوضع `loop` (input_video = المقطع الأساسي، input_audio = الصوت).
3. احفظ الناتج في `presenter/<key>.mp4` وأعد تشغيل `build.js` لذلك الدرس.

التكلفة تقريباً 3.6 كريدت لكل ثانية. حالياً تم تزامن أول 21 ثانية من فيديو القصة (`presenter/story.mp4`).
