import React from "react";
import Tilt from "react-tilt";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { projects } from "../constants";
import { fadeIn, textVariant } from "../utils/motion";

const ProjectCard = ({
  index,
  name,
  description,
  tags,
  image,
  live_demo_link,
  case_study_link,
}) => {
  return (
    <motion.div variants={fadeIn("up", "spring", index * 0.5, 0.75)}>
      <Tilt
        options={{
          max: 45,
          scale: 1,
          speed: 450,
        }}
        className='bg-tertiary p-5 rounded-2xl sm:w-[360px] w-full hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-300'
      >
        <div className='relative w-full h-[230px] group'>
          <img
            src={image}
            alt={`${name} project screenshot`}
            loading="lazy"
            decoding="async"
            className='w-full h-full object-cover rounded-2xl transition-transform duration-300 group-hover:scale-105'
            onError={(e) => {
              e.target.src = 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=400&h=230&fit=crop&q=80&auto=format';
            }}
          />

          <div className='absolute inset-0 flex justify-end items-end m-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300'>
            <div className='flex gap-2'>
              {live_demo_link && (
                <a
                  href={live_demo_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View live demo of ${name}`}
                  className='bg-gradient-to-r from-[#00cea8] to-[#00a896] w-10 h-10 rounded-full flex justify-center items-center cursor-pointer hover:scale-110 transition-transform duration-200 focus:outline-none focus:ring-2 focus:ring-[#00cea8] focus:ring-offset-2 focus:ring-offset-tertiary'
                >
                  <span className='text-white text-xs font-bold' aria-hidden="true">↗</span>
                </a>
              )}
              {case_study_link && (
                <a
                  href={case_study_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View case study for ${name}`}
                  className='bg-gradient-to-r from-[#915EFF] to-[#7c3aed] w-10 h-10 rounded-full flex justify-center items-center cursor-pointer hover:scale-110 transition-transform duration-200 focus:outline-none focus:ring-2 focus:ring-[#915EFF] focus:ring-offset-2 focus:ring-offset-tertiary'
                >
                  <span className='text-white text-xs font-bold' aria-hidden="true">📊</span>
                </a>
              )}
            </div>
          </div>
        </div>

        <div className='mt-5'>
          <h3 className='text-white font-bold text-[24px] hover:text-[#915EFF] transition-colors duration-200'>{name}</h3>
          <p className='mt-2 text-secondary text-[14px] leading-relaxed'>{description}</p>
        </div>

        <div className='mt-4 flex flex-wrap gap-2'>
          {tags.map((tag) => (
            <p
              key={`${name}-${tag.name}`}
              className={`text-[14px] ${tag.color} px-2 py-1 rounded-full bg-black/20 hover:bg-black/40 transition-colors duration-200`}
            >
              #{tag.name}
            </p>
          ))}
        </div>
      </Tilt>
    </motion.div>
  );
};

const Works = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={`${styles.sectionSubText} `}>My work</p>
        <h2 className={`${styles.sectionHeadText}`}>Projects.</h2>
      </motion.div>

      <div className='w-full flex'>
        <motion.p
          variants={fadeIn("", "", 0.1, 1)}
          className='mt-3 text-secondary text-[17px] max-w-3xl leading-[30px]'
        >
          Following projects showcases my skills and experience through
          real-world examples of my work. Each project is briefly described with
          links to code repositories and live demos in it. It reflects my
          ability to solve complex problems, work with different technologies,
          and manage projects effectively.
        </motion.p>
      </div>

      <div className='mt-20 flex flex-wrap gap-7'>
        {projects.map((project, index) => (
          <ProjectCard key={`project-${index}`} index={index} {...project} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Works, "");
