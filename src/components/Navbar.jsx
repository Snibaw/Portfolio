import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { styles } from '../styles';
import { navLinks } from '../constants';
import { close, menu, logo, logotext } from '../assets';
import { useLang, tr } from '../i18n';

const LangSwitch = ({ lang, setLang, className = '' }) => (
  <div className={`flex items-center gap-2 font-mova uppercase tracking-[2px] text-[18px] ${className}`}>
    {['fr', 'en'].map((l, i) => (
      <React.Fragment key={l}>
        {i > 0 && <span className="text-taupe">/</span>}
        <button
          type="button"
          onClick={() => setLang(l)}
          aria-label={l === 'fr' ? 'Français' : 'English'}
          className={`${lang === l ? 'text-french font-bold' : 'text-eerieBlack'} hover:text-taupe cursor-pointer`}>
          {l}
        </button>
      </React.Fragment>
    ))}
  </div>
);

const Navbar = () => {
  const [active, setActive] = useState('');
  const [toggle, setToggle] = useState(false);
  const { lang, setLang } = useLang();

  return (
    <nav
      className={`${styles.paddingX} w-full flex items-center py-2 fixed 
      top-0 z-20 bg-flashWhite sm:opacity-[0.97] xxs:h-[12vh]`}>
      <div className="w-full flex justify-between items-center max-w-7xl mx-auto">
        <Link
          to="/"
          className="flex items-center gap-2"
          onClick={() => {
            setActive('');
            window.scrollTo(0, 0);
          }}>

          {/* if you have text you want besides your logo it comes here.
          Otherwise delete this if you don't need it. */}
          <img
            src={logotext}
            alt="logo"
            className="sm:w-[90px] sm:h-[90px] w-[85px] h-[85px] -ml-[0.6rem] object-contain"
          />
          
        </Link>
        <ul className="list-none hidden sm:flex flex-row items-center gap-14 mt-2">
          {navLinks.map((nav) => (
            <li
              key={nav.id}
              className={`${
                active === nav.id ? 'text-french' : 'text-eerieBlack'
              } hover:text-taupe text-[21px] font-medium font-mova 
                uppercase tracking-[3px] cursor-pointer nav-links`}
              onClick={() => setActive(nav.id)}>
              <a href={`#${nav.id}`}>{tr(nav.title, lang)}</a>
            </li>
          ))}
          <li>
            <LangSwitch lang={lang} setLang={setLang} />
          </li>
        </ul>

        {/* mobile */}
        <div className="sm:hidden flex flex-1 w-screen justify-end items-center">
          {toggle ? (
            <div
              className={`p-6 bg-flashWhite opacity-[0.98] absolute 
                top-0 left-0 w-screen h-[100vh] z-10 menu ${
                  toggle ? 'menu-open' : 'menu-close'
                }`}>
              <div className="flex justify-end">
                <img
                  src={close}
                  alt="close"
                  className="w-[22px] h-[22px] object-contain cursor-pointer"
                  onClick={() => setToggle(!toggle)}
                />
              </div>
              <ul
                className="list-none flex flex-col -gap-[1rem] 
                items-start justify-end mt-[10rem] -ml-[35px]">
                {navLinks.map((nav) => (
                  <li
                    id={nav.id}
                    key={nav.id}
                    className={`${
                      active === nav.id ? 'text-french' : 'text-eerieBlack'
                    } text-[88px] font-bold font-arenq 
                      uppercase tracking-[1px] cursor-pointer`}
                    onClick={() => {
                      setToggle(!toggle);
                      setActive(nav.id);
                    }}>
                    <a href={`#${nav.id}`}>{tr(nav.title, lang)}</a>
                  </li>
                ))}
              </ul>
              <LangSwitch lang={lang} setLang={setLang} className="mt-10 text-[28px]" />
            </div>
          ) : (
            <>
            <LangSwitch lang={lang} setLang={setLang} className="mr-6" />
            <img
              src={menu}
              alt="menu"
              className="w-[34px] h-[34px] object-contain cursor-pointer"
              onClick={() => setToggle(!toggle)}
            />
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
