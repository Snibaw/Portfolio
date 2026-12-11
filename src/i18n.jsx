import { createContext, useContext, useEffect, useState } from 'react';

// English for visitors whose browser is in English, French for everyone else.
const detectLanguage = () => {
  try {
    const saved = window.localStorage.getItem('lang');
    if (saved === 'fr' || saved === 'en') return saved;
  } catch (e) {
    // localStorage unavailable: fall back to the browser language
  }
  const browser = (navigator.languages && navigator.languages[0]) || navigator.language || 'fr';
  return browser.toLowerCase().startsWith('en') ? 'en' : 'fr';
};

const LanguageContext = createContext({ lang: 'fr', setLang: () => {} });

export const LanguageProvider = ({ children }) => {
  const [lang, setLangState] = useState(detectLanguage);

  const setLang = (value) => {
    setLangState(value);
    try {
      window.localStorage.setItem('lang', value);
    } catch (e) {
      // ignore: the choice simply won't be remembered
    }
  };

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title =
      lang === 'en'
        ? 'Romain Perrier | Full Stack Software Engineer'
        : 'Romain Perrier | Ingénieur logiciel Full Stack';
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLang = () => useContext(LanguageContext);

// Picks the right language from a { fr, en } object, or returns plain values as is.
export const tr = (value, lang) =>
  value && typeof value === 'object' && ('fr' in value || 'en' in value)
    ? value[lang] ?? value.fr
    : value;

export const ui = {
  hero: {
    hello: { fr: 'Bonjour, je suis', en: "Hi, I'm" },
    subtitle: {
      fr: 'Ingénieur logiciel Full Stack, développeur de jeux vidéo par passion.',
      en: 'Full Stack Software Engineer, game developer at heart.',
    },
  },
  about: {
    sub: { fr: 'Introduction', en: 'Introduction' },
    title: { fr: 'À propos de moi', en: 'About me' },
  },
  projects: {
    sub: { fr: 'Le travail que j\'ai réalisé', en: 'What I have built' },
    title: { fr: 'Mes projets', en: 'My projects' },
    intro: {
      fr: 'Une sélection de jeux que j\'ai créés en solo, en équipe ou en game jam. Cliquez sur un onglet pour découvrir le projet, son code source et le jeu en ligne.',
      en: 'A selection of games I made solo, in teams or during game jams. Click a tab to discover each project, its source code and the playable game.',
    },
    play: { fr: 'JOUER', en: 'PLAY' },
    code: { fr: 'CODE', en: 'CODE' },
  },
  experience: {
    sub: { fr: 'Mes études et emplois', en: 'My studies and jobs' },
    title: { fr: 'Mon parcours', en: 'My journey' },
    resume: { fr: 'Mon CV', en: 'My resume' },
    resumeFile: { fr: '/Resume_Perrier_Romain.pdf', en: '/Resume_Perrier_Romain_EN.pdf' },
  },
  contact: {
    sub: { fr: 'Me contacter', en: 'Get in touch' },
    title: { fr: 'Contact', en: 'Contact' },
    name: { fr: 'Votre nom', en: 'Your name' },
    namePh: { fr: 'Quel est votre nom ?', en: "What's your name?" },
    email: { fr: 'Votre e-mail', en: 'Your email' },
    emailPh: { fr: 'Quelle est votre adresse e-mail ?', en: "What's your email address?" },
    message: { fr: 'Votre message', en: 'Your message' },
    messagePh: { fr: 'Un message à me transmettre ?', en: 'What would you like to tell me?' },
    send: { fr: 'Envoyer', en: 'Send' },
    sending: { fr: 'Envoi...', en: 'Sending...' },
    success: {
      fr: 'Merci, je vous recontacterai au plus vite.',
      en: 'Thank you, I will get back to you as soon as possible.',
    },
    error: {
      fr: 'Une erreur est survenue, écrivez-moi à r.perrier.pro@gmail.com.',
      en: 'Something went wrong, please email me at r.perrier.pro@gmail.com.',
    },
  },
};
