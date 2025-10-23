import { motion } from "framer-motion";

import { styles } from "../styles";
import { ComputersCanvas } from "./canvas";
import StarsCanvas from "./canvas/Stars";
import TypewriterText from "./TypewriterText";

const Hero = () => {
  const workTitles = [
    "AI Solutions Developer",
    "Systems Analyst", 
    "Machine Learning Engineer",
    "Full Stack Developer",
    "3D Web Developer"
  ];

  const workColors = [
    "#915EFF", // Purple for AI Solutions Developer
    "#00cea8", // Teal for Systems Analyst
    "#f12711", // Red for Machine Learning Engineer
    "#f5af19", // Yellow for Full Stack Developer
    "#56ccf2"  // Blue for 3D Web Developer
  ];

  // Analytics tracking
  const trackHeroInteraction = (action) => {
    if (typeof gtag !== 'undefined') {
      gtag('event', 'hero_interaction', {
        event_category: 'engagement',
        event_label: action
      });
    }
  };

  return (
    <section className={`relative w-full h-screen mx-auto`}>
      <StarsCanvas />
      <div
        className={`absolute inset-0 top-[120px]  max-w-7xl mx-auto ${styles.paddingX} flex flex-row items-start gap-5`}
      >
        <div className='flex flex-col justify-center items-center mt-5'>
          <div className='w-5 h-5 rounded-full bg-[#915EFF]' />
          <div className='w-1 sm:h-80 h-40 violet-gradient' />
        </div>

        <div>
          <h1 className={`${styles.heroHeadText} text-white font-black tracking-tight`} style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Hi, I'm <span className='text-[#915EFF] font-extrabold handwriting-text'>Kusa</span> <span className='text-[#00cea8] font-extrabold handwriting-text'>Mchaina</span>
          </h1>
          <div className={`${styles.heroSubText} mt-2 text-white-100 font-medium`} style={{ fontFamily: 'Inter, sans-serif' }}>
            I'm a <br className='sm:block hidden' />
            <TypewriterText 
              texts={workTitles} 
              colors={workColors}
              speed={80} 
              deleteSpeed={40} 
              delay={1500}
            />
            <br className='sm:block hidden' />
            who creates innovative solutions
          </div>
        </div>
      </div>

      <ComputersCanvas />

      <div className='absolute xs:bottom-10 bottom-32 w-full flex justify-center items-center'>
        <a href='#about' onClick={() => trackHeroInteraction('scroll_down_clicked')}>
          <div className='w-[35px] h-[64px] rounded-3xl border-4 border-secondary flex justify-center items-start p-2 hover:border-[#915EFF] transition-colors duration-300 group cursor-pointer'>
            <motion.div
              animate={{
                y: [0, 24, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatType: "loop",
              }}
              className='w-3 h-3 rounded-full bg-secondary mb-1 group-hover:bg-[#915EFF] transition-colors duration-300'
            />
          </div>
        </a>
      </div>
    </section>
  );
};

export default Hero;
