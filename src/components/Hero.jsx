import { motion } from "framer-motion";

import { styles } from "../styles";
import { ComputersCanvas } from "./canvas";
import StarsCanvas from "./canvas/Stars";
import TypewriterText from "./TypewriterText";
import AnimatedName from "./AnimatedName";
import { fadeIn, textVariant, staggerContainer } from "../utils/motion";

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
    <section className={`relative w-full h-screen mx-auto overflow-hidden`}>
      <StarsCanvas />
      
      {/* Main Content Container with Better Centering */}
      <motion.div
        variants={staggerContainer()}
        initial="hidden"
        animate="show"
        className={`absolute inset-0 top-[120px] max-w-7xl mx-auto ${styles.paddingX} flex flex-row items-start gap-5 z-10`}
      >
        {/* Left Decorative Line */}
        <div className='flex flex-col justify-center items-center mt-5'>
          <motion.div 
            variants={fadeIn("up", "spring", 0.5, 1)}
            className='w-5 h-5 rounded-full bg-[#915EFF] shadow-lg shadow-[#915EFF]/50'
          />
          <div className='w-1 sm:h-80 h-40 violet-gradient' />
        </div>

        {/* Main Text Content */}
        <div className="flex-1">
          {/* Greeting */}
          <motion.div variants={textVariant(0.2)}>
            <p className="text-[#00cea8] font-semibold text-sm sm:text-base mb-2 tracking-wider uppercase">
              Welcome to my portfolio
            </p>
          </motion.div>

          {/* Main Heading */}
          <motion.h1 
            variants={textVariant(0.3)}
            className={`${styles.heroHeadText} text-white font-black tracking-tight leading-tight`} 
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Hi, I'm <br className="sm:hidden" />
            <span className='font-extrabold handwriting-text inline-block text-6xl sm:text-7xl md:text-8xl lg:text-9xl'>
              <AnimatedName 
                firstName="Kusa" 
                lastName="Mchaina"
                firstNameColor="#915EFF"
                lastNameColor="#00cea8"
              />
            </span>
          </motion.h1>

          {/* Subheading with Typewriter */}
          <motion.div 
            variants={textVariant(0.4)}
            className={`${styles.heroSubText} mt-4 sm:mt-6 text-white-100 font-medium leading-relaxed`} 
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            <span className="text-white/90">I'm a </span>
            <br className='sm:block hidden' />
            <TypewriterText 
              texts={workTitles} 
              colors={workColors}
              speed={80} 
              deleteSpeed={40} 
              delay={1500}
            />
            <br className='sm:block hidden' />
            <span className="text-white/80"> who transforms complex challenges into </span>
            <span className="text-[#915EFF] font-semibold">innovative AI solutions</span>
          </motion.div>

          {/* Value Proposition Tagline */}
          <motion.p
            variants={fadeIn("up", "tween", 0.6, 0.8)}
            className="mt-6 sm:mt-8 text-white/70 text-sm sm:text-base max-w-2xl leading-relaxed"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            Specializing in machine learning, intelligent automation, and cutting-edge web technologies. 
            Building scalable systems that drive business value.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div 
            variants={fadeIn("up", "tween", 0.7, 0.8)}
            className="flex flex-wrap gap-4 mt-8 sm:mt-10"
          >
            <a
              href="#contact"
              onClick={() => trackHeroInteraction('cta_contact_clicked')}
              className="group relative px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-[#00cea8] to-[#00a896] text-white font-semibold rounded-xl overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-[#00cea8]/50 focus:outline-none focus:ring-2 focus:ring-[#00cea8] focus:ring-offset-2 focus:ring-offset-primary"
              aria-label="Get in touch with Kusa Mchaina"
            >
              <span className="relative z-10 flex items-center gap-2">
                Get In Touch
                <motion.svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  initial={{ x: 0 }}
                  animate={{ x: [0, 4, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </motion.svg>
              </span>
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-[#00a896] to-[#00cea8]"
                initial={{ x: "-100%" }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.3 }}
              />
            </a>

            <a
              href="#work"
              onClick={() => trackHeroInteraction('cta_work_clicked')}
              className="group px-6 sm:px-8 py-3 sm:py-4 bg-transparent border-2 border-[#915EFF] text-[#915EFF] font-semibold rounded-xl transition-all duration-300 hover:bg-[#915EFF] hover:text-white hover:scale-105 hover:shadow-lg hover:shadow-[#915EFF]/50 focus:outline-none focus:ring-2 focus:ring-[#915EFF] focus:ring-offset-2 focus:ring-offset-primary"
              aria-label="View my work and projects"
            >
              <span className="flex items-center gap-2">
                View My Work
                <motion.svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  initial={{ rotate: 0 }}
                  whileHover={{ rotate: 45 }}
                  transition={{ duration: 0.3 }}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </motion.svg>
              </span>
            </a>
          </motion.div>
        </div>
      </motion.div>

      {/* 3D Canvas Background */}
      <div className="absolute inset-0 top-[120px]">
        <ComputersCanvas />
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        variants={fadeIn("up", "tween", 1, 1)}
        className='absolute xs:bottom-10 bottom-32 w-full flex justify-center items-center z-10'
      >
        <a 
          href='#about' 
          onClick={() => trackHeroInteraction('scroll_down_clicked')}
          className="focus:outline-none focus:ring-2 focus:ring-[#915EFF] focus:ring-offset-2 focus:ring-offset-primary rounded-full"
          aria-label="Scroll to about section"
        >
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
      </motion.div>
    </section>
  );
};

export default Hero;
