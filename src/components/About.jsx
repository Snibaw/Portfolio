import React from 'react';
import { motion } from 'framer-motion';
import { styles } from '../styles';
import { services } from '../constants';
import { fadeIn, textVariant } from '../utils/motion';
import { SectionWrapper } from '../hoc';
import { useLang, tr, ui } from '../i18n';

const ServiceCard = ({ index, title, icon }) => {
  return (
    <motion.div
      variants={fadeIn('right', 'spring', 0.5 * index, 0.75)}
      className="xs:w-[250px] w-full card-gradient p-[1px] rounded-[20px] shadow-card">
      <div
        options={{
          max: 45,
          scale: 1,
          speed: 450,
        }}
        className="bg-jetLight rounded-[20px] py-5 px-12 min-h-[280px] flex justify-evenly items-center flex-col">
        <img src={icon} alt={title} className="w-16 h-16 object-contain" />
        <h3 className="text-taupe text-[18px] font-bold text-center">
          {title}
        </h3>
      </div>
    </motion.div>
  );
};

const Hl = ({ children }) => (
  <span className="sm:text-battleGray font-extrabold">{children}</span>
);

const ItchLink = () => (
  <a
    href="https://snibaw.itch.io"
    target="_blank"
    rel="noopener noreferrer"
    className="sm:text-battleGray font-extrabold"
    style={{ color: '#6B7A9A' }}>
    snibaw.itch.io
  </a>
);

const aboutText = {
  fr: (
    <>
      Ingénieur diplômé de <Hl>Mines Saint-Étienne</Hl>, je suis spécialisé en{' '}
      <Hl>C#, C++ et .NET</Hl>. Depuis 2025, je développe des logiciels bancaires
      chez Euro-Information (Crédit Mutuel) : conformité <Hl>PCI DSS</Hl>, optimisation
      de performances, Web API et migration cloud.
      <br />
      <br />
      Le jeu vidéo est ma grande passion. Pendant mon stage chez{' '}
      <Hl>Fishing Cactus</Hl>, j'ai travaillé sur <Hl>Gloomy Eyes</Hl>, sorti sur PC et
      consoles, et j'ai créé une dizaine de jeux sur mon temps libre, dont deux{' '}
      <Hl>game jams gagnées</Hl>. Vous pouvez les découvrir sur <ItchLink />.
      <br />
      <br />
      Je cherche aujourd'hui un poste d'<Hl>ingénieur logiciel</Hl> en{' '}
      <Hl>Suisse ou en France</Hl>, au sein d'une équipe où je pourrai continuer à
      progresser. <Hl>N'hésitez pas à me contacter !</Hl>
    </>
  ),
  en: (
    <>
      I am an engineer from <Hl>Mines Saint-Étienne</Hl>, specialised in{' '}
      <Hl>C#, C++ and .NET</Hl>. Since 2025, I have been building banking software at
      Euro-Information (Crédit Mutuel): <Hl>PCI DSS</Hl> compliance, performance
      optimisation, Web APIs and cloud migration.
      <br />
      <br />
      Video games are my biggest passion. During my internship at{' '}
      <Hl>Fishing Cactus</Hl>, I worked on <Hl>Gloomy Eyes</Hl>, released on PC and
      consoles, and I have made about ten games in my free time, including two{' '}
      <Hl>game jam wins</Hl>. You can play them on <ItchLink />.
      <br />
      <br />
      I am now looking for a <Hl>software engineer</Hl> position in{' '}
      <Hl>Switzerland or France</Hl>, in a team where I can keep growing.{' '}
      <Hl>Feel free to get in touch!</Hl>
    </>
  ),
};

const About = () => {
  const { lang } = useLang();
  return (
    <div className="-mt-[6rem]">
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>{tr(ui.about.sub, lang)}</p>
        <h2 className={styles.sectionHeadText}>{tr(ui.about.title, lang)}</h2>
      </motion.div>

      <motion.p
        variants={fadeIn('', '', 0.1, 1)}
        className="mt-4 text-taupe text-[20px] max-w-3xl leading-[30px]">
        {aboutText[lang] || aboutText.fr}
      </motion.p>
    </div>
  );
};

export default SectionWrapper(About, 'about');
