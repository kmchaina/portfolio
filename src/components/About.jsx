import React from "react";
import Tilt from "react-tilt";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { services } from "../constants";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";

const ServiceCard = ({ index, title, icon }) => (
  <Tilt className='xs:w-[250px] w-full'>
    <motion.div
      variants={fadeIn("right", "spring", index * 0.5, 0.75)}
      className='w-full green-pink-gradient p-[1px] rounded-[20px] shadow-card'
    >
      <div
        options={{
          max: 45,
          scale: 1,
          speed: 450,
        }}
        className='bg-tertiary rounded-[20px] py-5 px-12 min-h-[280px] flex justify-evenly items-center flex-col'
      >
        <img
          src={icon}
          alt='web-development'
          className='w-16 h-16 object-contain'
        />

        <h3 className='text-white text-[20px] font-bold text-center'>
          {title}
        </h3>
      </div>
    </motion.div>
  </Tilt>
);

const About = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>Introduction</p>
        <h2 className={styles.sectionHeadText}>Overview.</h2>
      </motion.div>

      <motion.p
        variants={fadeIn("", "", 0.1, 1)}
        className='mt-4 text-secondary text-[17px] max-w-3xl leading-[30px]'
      >
        I'm a <span className="text-[#915EFF] font-semibold">Systems Analyst</span> and <span className="text-[#00cea8] font-semibold">AI Solutions Developer</span> who transforms complex business challenges into intelligent, scalable solutions. With deep expertise in artificial intelligence, machine learning, and modern web technologies, I architect and develop cutting-edge applications that drive innovation and deliver measurable results.
        <br /><br />
        My core expertise spans <span className="text-[#f5af19] font-medium">machine learning algorithms</span>, <span className="text-[#f5af19] font-medium">neural networks</span>, <span className="text-[#f5af19] font-medium">natural language processing</span>, and <span className="text-[#f5af19] font-medium">predictive analytics</span>, complemented by modern development frameworks like React, Node.js, and Three.js for creating immersive AI-powered interfaces. I'm passionate about bridging the gap between technical possibilities and real-world impact, crafting solutions that not only meet requirements but exceed expectations.
      </motion.p>

      <div className='mt-20 flex flex-wrap gap-10'>
        {services.map((service, index) => (
          <ServiceCard key={service.title} index={index} {...service} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(About, "about");
