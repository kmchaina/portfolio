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
        >
          <img src={logo} alt='logo' className='w-9 h-9 object-contain' />
          <p className='text-white text-[18px] font-bold cursor-pointer flex '>
            Kusa &nbsp;
            <span className='sm:block hidden'> | AI Solutions Developer</span>
          </p>
        </Link>

        <ul className='list-none hidden sm:flex flex-row gap-10'>
          {navLinks.map((nav, index) => {
            const colors = [
              { text: "text-[#915EFF]", hover: "hover:text-[#915EFF]", underline: "from-[#915EFF] to-[#7c3aed]" }, // About - Purple
              { text: "text-[#00cea8]", hover: "hover:text-[#00cea8]", underline: "from-[#00cea8] to-[#00a896]" }, // Work - Teal
              { text: "text-[#f5af19]", hover: "hover:text-[#f5af19]", underline: "from-[#f5af19] to-[#f7931e]" }, // Blog - Orange
              { text: "text-[#f12711]", hover: "hover:text-[#f12711]", underline: "from-[#f12711] to-[#ff6b6b]" }  // Contact - Red
            ];
            
            const colorScheme = colors[index] || colors[0];
            
            return (
              <li
                key={nav.id}
                className={`${
                  active === nav.title ? "text-white" : colorScheme.text
                } ${colorScheme.hover} text-[22px] font-medium cursor-pointer relative group transition-colors duration-200`}
                style={{ fontFamily: 'Dancing Script, cursive' }}
                onClick={() => setActive(nav.title)}
              >
                <a href={`#${nav.id}`} className="relative">
                  {nav.title}
                  <span className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r ${colorScheme.underline} group-hover:w-full transition-all duration-300`}></span>
                </a>
              </li>
            );
          })}
        </ul>

        <div className='sm:hidden flex flex-1 justify-end items-center'>
          <img
            src={toggle ? close : menu}
            alt='menu'
            className='w-[28px] h-[28px] object-contain'
            onClick={() => setToggle(!toggle)}
          />

          <div
            className={`${
              !toggle ? "hidden" : "flex"
            } p-6 black-gradient absolute top-20 right-0 mx-4 my-2 min-w-[140px] z-10 rounded-xl`}
          >
            <ul className='list-none flex justify-end items-start flex-1 flex-col gap-4'>
              {navLinks.map((nav, index) => {
                const colors = [
                  { text: "text-[#915EFF]" }, // About - Purple
                  { text: "text-[#00cea8]" }, // Work - Teal
                  { text: "text-[#f5af19]" }, // Blog - Orange
                  { text: "text-[#f12711]" }  // Contact - Red
                ];
                
                const colorScheme = colors[index] || colors[0];
                
                return (
                  <li
                    key={nav.id}
                    className={`font-poppins font-medium cursor-pointer text-[18px] ${
                      active === nav.title ? "text-white" : colorScheme.text
                    }`}
                    style={{ fontFamily: 'Dancing Script, cursive' }}
                    onClick={() => {
                      setToggle(!toggle);
                      setActive(nav.title);
                    }}
                  >
                    <a href={`#${nav.id}`}>{nav.title}</a>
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
