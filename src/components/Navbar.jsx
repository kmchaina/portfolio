import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { styles } from "../styles";
import { navLinks } from "../constants";
import { logo, menu, close } from "../assets";

const Navbar = () => {
  const [active, setActive] = useState("");
  const [toggle, setToggle] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      if (scrollTop > 100) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`${
        styles.paddingX
      } w-full flex items-center py-5 fixed top-0 z-20 ${
        scrolled ? "bg-primary" : "bg-transparent"
      }`}
    >
      <div className='w-full flex justify-between items-center max-w-7xl mx-auto'>
        <Link
          to='/'
          className='flex items-center gap-2'
          onClick={() => {
            setActive("");
            window.scrollTo(0, 0);
          }}
          aria-label="Home - Kusa Mchaina Portfolio"
        >
          <img src={logo} alt='Kusa Mchaina Logo' className='w-9 h-9 object-contain' loading="eager" />
          <p className='text-white text-[18px] font-bold cursor-pointer flex '>
            Kusa &nbsp;
            <span className='sm:block hidden'> | AI Solutions Developer</span>
          </p>
        </Link>

        <ul className='list-none hidden sm:flex flex-row gap-10' role="navigation" aria-label="Main navigation">
          {navLinks.map((nav) => {
            return (
              <li
                key={nav.id}
                className={`${
                  active === nav.title ? "text-white" : "text-white/70"
                } hover:text-white text-[18px] font-medium cursor-pointer relative group transition-colors duration-200`}
                onClick={() => setActive(nav.title)}
              >
                <a 
                  href={`#${nav.id}`} 
                  className="relative focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-primary rounded px-2"
                  aria-label={`Navigate to ${nav.title} section`}
                >
                  {nav.title}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-white group-hover:w-full transition-all duration-300" aria-hidden="true"></span>
                </a>
              </li>
            );
          })}
        </ul>

        <div className='sm:hidden flex flex-1 justify-end items-center'>
          <button
            type="button"
            aria-label={toggle ? "Close menu" : "Open menu"}
            aria-expanded={toggle}
            className="p-2 focus:outline-none focus:ring-2 focus:ring-[#915EFF] focus:ring-offset-2 focus:ring-offset-primary rounded"
            onClick={() => setToggle(!toggle)}
          >
            <img
              src={toggle ? close : menu}
              alt={toggle ? "Close menu" : "Open menu"}
              className='w-[28px] h-[28px] object-contain'
            />
          </button>

          <div
            className={`${
              !toggle ? "hidden" : "flex"
            } p-6 black-gradient absolute top-20 right-0 mx-4 my-2 min-w-[140px] z-10 rounded-xl`}
            role="menu"
            aria-label="Mobile navigation menu"
          >
            <ul className='list-none flex justify-end items-start flex-1 flex-col gap-4'>
              {navLinks.map((nav) => {
                return (
                  <li
                    key={nav.id}
                    className={`font-medium cursor-pointer text-[18px] ${
                      active === nav.title ? "text-white" : "text-white/70"
                    } hover:text-white transition-colors duration-200`}
                    role="menuitem"
                    onClick={() => {
                      setToggle(!toggle);
                      setActive(nav.title);
                    }}
                  >
                    <a 
                      href={`#${nav.id}`}
                      className="focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-primary rounded px-2"
                      aria-label={`Navigate to ${nav.title} section`}
                    >
                      {nav.title}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
