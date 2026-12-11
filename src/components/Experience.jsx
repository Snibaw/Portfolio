import { useState } from 'react';
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from 'react-vertical-timeline-component';
import { motion } from 'framer-motion';
import 'react-vertical-timeline-component/style.min.css';
import { styles } from '../styles';
import { experiences } from '../constants';
import { SectionWrapper } from '../hoc';
import { download, downloadHover, resume } from '../assets';
import { textVariant } from '../utils/motion';
import { useLang, tr, ui } from '../i18n';

// The place-name font draws accents and punctuation as a circle: keep letters, digits and spaces only.
const cleanPlace = (text) =>
  text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^A-Za-z0-9 ]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const ExperienceCard = ({ experience, lang }) => (
  <VerticalTimelineElement
    contentStyle={{
      background: '#eaeaec',
      color: '#292929',
      boxShadow:
        'rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.05) 0px 4px 6px -2px',
    }}
    contentArrowStyle={{
      borderRight: '7px solid  #232631',
    }}
    date={
      <div>
        <h3 className="text-dim text-[18px] font-bold font-beckman">
          {tr(experience.date, lang)}
        </h3>
      </div>
    }
    iconStyle={{ background: experience.iconBg }}
    icon={
      <div className="flex justify-center items-center w-full h-full">
        <img
          src={experience.icon}
          alt={tr(experience.company_name, lang)}
          className="w-[60%] h-[60%] object-contain"
        />
      </div>
    }>
    <div>
      <h3 className="text-jetLight text-[24px] font-bold font-beckman tracking-[2px]">
        {tr(experience.title, lang)}
      </h3>
      <p
        className="text-taupe text-[22px] font-semibold font-overcameBold tracking-[1px]"
        style={{ margin: 0 }}>
        {cleanPlace(tr(experience.company_name, lang))}
      </p>
      {experience.points && (
        <ul className="mt-3 ml-5 list-disc space-y-1">
          {tr(experience.points, lang).map((point, i) => (
            <li key={i} className="text-[15px] leading-[22px] text-jetLight">
              {point}
            </li>
          ))}
        </ul>
      )}
    </div>
  </VerticalTimelineElement>
);

const resumes = [
  { file: 'https://drive.google.com/file/d/15tO0_ome1ZgFio1gl4IQVc-o5vCUmTBw/view?usp=drive_link', label: { fr: 'CV français', en: 'French resume' } },
  { file: 'https://drive.google.com/file/d/1rBCBaiblcS-bsbBPmLYPGkbVfQxjVLyw/view?usp=drive_link', label: { fr: 'CV anglais', en: 'English resume' } },
];

const ResumeButton = ({ label, file }) => {
  const [hover, setHover] = useState(false);
  return (
    <button
      className="live-demo flex justify-between 
      sm:text-[18px] text-[14px] text-timberWolf 
      font-bold font-beckman items-center py-5 pl-3 pr-3 
      whitespace-nowrap gap-2 sm:h-[58px] h-[46px] rounded-[10px] bg-jetLight 
      sm:mt-[22px] mt-[16px] hover:bg-battleGray 
      hover:text-eerieBlack transition duration-[0.2s] 
      ease-in-out"
      onClick={() => window.open(file, '_blank')}
      onMouseOver={() => setHover(true)}
      onMouseOut={() => setHover(false)}>
      {label}
      <img
        src={hover ? downloadHover : download}
        alt="download"
        className="sm:w-[26px] sm:h-[26px] w-[23px] h-[23px] object-contain"
      />
    </button>
  );
};

const Experience = () => {
  const { lang } = useLang();
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={`${styles.sectionSubText} sm:pl-16 pl-[2rem]`}>
            {tr(ui.experience.sub, lang)}
        </p>
        <h2 className={`${styles.sectionHeadText} sm:pl-16 pl-[2rem]`}>
            {tr(ui.experience.title, lang)}
        </h2>
      </motion.div>

      <div className="mt-20 flex flex-col">
        <VerticalTimeline className="vertical-timeline-custom-line">
          {experiences.map((experience, index) => (
            <ExperienceCard key={index} experience={experience} lang={lang} />
          ))}
          <VerticalTimelineElement
            contentStyle={{
              background: '#eaeaec',
              color: '#292929',
              boxShadow:
                'rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.05) 0px 4px 6px -2px',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
            contentArrowStyle={{
              borderRight: '7px solid  #232631',
            }}
            iconStyle={{ background: '#333333' }}
            icon={
              <div className="flex justify-center items-center w-full h-full">
                <img
                  src={resume}
                  alt="resume"
                  className="w-[45%] h-[45%] object-contain"
                />
              </div>
            }>
            <div className="flex flex-wrap justify-center gap-4">
              {resumes.map((r) => (
                <ResumeButton key={r.file} label={tr(r.label, lang)} file={r.file} />
              ))}
            </div>
          </VerticalTimelineElement>
        </VerticalTimeline>
      </div>
    </>
  );
};

export default SectionWrapper(Experience, 'work');
