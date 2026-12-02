import {Composition, Still} from 'remotion';
import {HelloJenan, helloJenanSchema} from './HelloJenan';
import {FPS, HEIGHT, totalFrames, WIDTH} from './reel/config';
import {Reel} from './reel/Reel';
import {FPS as SD_FPS, HEIGHT as SD_H, SalwaDinner, totalFrames as sdFrames, WIDTH as SD_W} from './salwa/SalwaDinner';
import {ConferenceInterviews, FPS as CI_FPS, HEIGHT as CI_H, totalFrames as ciFrames, WIDTH as CI_W} from './interviews/ConferenceInterviews';
import {FPS as T4_FPS, HEIGHT as T4_H, totalFrames as t4Frames, WIDTH as T4_W} from './teacher4/config';
import {Teacher4} from './teacher4/Teacher4';
import {FPS as C46_FPS, HEIGHT as C46_H, totalFrames as c46Frames, WIDTH as C46_W} from './conference46/config';
import {Recommendations46} from './conference46/Recommendations';
import {FPS as C46B_FPS, HEIGHT as C46B_H, Recommendations46V2, totalFrames as c46bFrames, WIDTH as C46B_W} from './conference46/v2/Recommendations2';

import {AchieveReel, FPS as AR_FPS, HEIGHT as AR_H, totalFrames as arFrames, WIDTH as AR_W} from './achieve/AchieveReel';
import {ClaudeCover} from './claudevid/Cover';
import {ClaudeMontage, FPS as CM_FPS, HEIGHT as CM_H, totalFrames as cmFrames, WIDTH as CM_W} from './claudevid/ClaudeMontage';
import {FPS as PR_FPS, HEIGHT as PR_H, PRTeam, totalFrames as prFrames, WIDTH as PR_W} from './pr/PRTeam';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* شلون أسوي مونتاج مع Claude — بصوت جنان وأمثلة من فيديوهاتها */}
      <Still id="ClaudeCover" component={ClaudeCover} width={1080} height={1920} />
      <Composition id="ClaudeMontage" component={ClaudeMontage} durationInFrames={cmFrames()} fps={CM_FPS} width={CM_W} height={CM_H} />
      {/* ملف الإنجاز بالذكاء الاصطناعي — بصورة جنان الحقيقية، ٣ ألوان */}
      <Composition id="AchieveReel" component={AchieveReel} durationInFrames={arFrames()} fps={AR_FPS} width={AR_W} height={AR_H} defaultProps={{theme: 'pink' as const}} />
      <Composition id="AchieveReelNavy" component={AchieveReel} durationInFrames={arFrames()} fps={AR_FPS} width={AR_W} height={AR_H} defaultProps={{theme: 'navy' as const}} />
      <Composition id="AchieveReelClean" component={AchieveReel} durationInFrames={arFrames()} fps={AR_FPS} width={AR_W} height={AR_H} defaultProps={{theme: 'clean' as const}} />
      {/* فريق العلاقات العامة — فاطمة الهاشمية، نسخة رسمية */}
      <Composition id="PRTeam" component={PRTeam} durationInFrames={prFrames()} fps={PR_FPS} width={PR_W} height={PR_H} />
      {/* ريل مستقبل التعليم بكلمة — جمعية المعلمين الكويتية */}
      <Composition id="TeachersReel" component={Reel} durationInFrames={totalFrames()} fps={FPS} width={WIDTH} height={HEIGHT} />
      {/* أبرز 15 توصية للمؤتمر التربوي السادس والأربعين — موشن جرافيك عمودي */}
      <Composition id="Recommendations46" component={Recommendations46} durationInFrames={c46Frames()} fps={C46_FPS} width={C46_W} height={C46_H} />
      {/* النسخة الثانية: تعليق صوتي + موسيقى رسمية + رسمة متحركة لكل توصية */}
      <Composition id="Recommendations46V2" component={Recommendations46V2} durationInFrames={c46bFrames()} fps={C46B_FPS} width={C46B_W} height={C46B_H} />
      {/* ورشة المعلم 4.0 — من الثورة الصناعية الأولى إلى المعلم 4.0 */}
      <Composition id="Teacher4" component={Teacher4} durationInFrames={t4Frames()} fps={T4_FPS} width={T4_W} height={T4_H} />
      {/* حفل عشاء نجاح مؤتمر الكويت الدولي الأول للتدريب والتطوير — أ. سلوى الطراروة */}
      <Composition id="SalwaDinner" component={SalwaDinner} durationInFrames={sdFrames()} fps={SD_FPS} width={SD_W} height={SD_H} />
      {/* أبرز لقاءات مؤتمر الكويت الدولي الأول للتدريب والتطوير — أفقي، جزئين */}
      <Composition id="ConferenceInterviews1" component={ConferenceInterviews} durationInFrames={ciFrames(1)} fps={CI_FPS} width={CI_W} height={CI_H} defaultProps={{part: 1 as const}} />
      <Composition id="ConferenceInterviews2" component={ConferenceInterviews} durationInFrames={ciFrames(2)} fps={CI_FPS} width={CI_W} height={CI_H} defaultProps={{part: 2 as const}} />
      {/* أفقي 16:9 */}
      <Composition
        id="HelloJenan"
        component={HelloJenan}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={helloJenanSchema}
      />
      {/* عمودي 9:16 للريلز وتيك توك */}
      <Composition
        id="HelloJenanVertical"
        component={HelloJenan}
        durationInFrames={150}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={helloJenanSchema}
      />
    </>
  );
};
