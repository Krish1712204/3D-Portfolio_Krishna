import React from "react";
import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { services } from "../constants";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";

const ServiceCard = ({ index, title, subtitle, icon }) => {
  const isEmoji = typeof icon === "string" && icon.length <= 4;

  return (
    <Tilt className='w-full' tiltMaxAngleX={45} tiltMaxAngleY={45} scale={1} transitionSpeed={450}>
      <motion.div
        variants={fadeIn("right", "spring", index * 0.5, 0.75)}
        className='w-full rgb-hover-card shadow-card'
      >
        <div
          className='relative z-[1] bg-tertiary rounded-[20px] py-5 px-6 min-h-[280px] flex justify-evenly items-center flex-col'
        >
          {isEmoji ? (
            <div className='text-5xl select-none'>{icon}</div>
          ) : (
            <img
              src={icon}
              alt={title}
              className={`${["Generative AI", "Microsoft Fabric"].includes(title) ? "w-20 h-20" : "w-16 h-16"} object-contain`}
            />
          )}

          <div className='flex flex-col items-center gap-2'>
            <h3 className='text-white text-[20px] font-bold text-center leading-[24px]'>
              {title}
            </h3>
            {subtitle && (
              <p className='text-secondary text-[14px] text-center font-medium leading-[18px]'>
                {subtitle}
              </p>
            )}
          </div>
        </div>
      </motion.div>
    </Tilt>
  );
};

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
        I'm an Associate Consultant at Techknomatic, where I build Generative AI products using large language models (LLMs). I started in data, with a SQL internship at Celebal Technologies and a Business Intelligence internship at Techknomatic, and that background now helps me build AI tools that work with real business data.
        <br /><br />
        My main work is InsightCanvas, an AI analytics platform where I'm the main developer. Users ask questions about their data in plain English, and the app uses LLMs and Text-to-SQL to turn them into SQL, charts and full dashboards, running directly on PostgreSQL and MySQL databases with over 100 million rows. I've also built AI agents and workflows, such as a voice-note report assistant (GPT-4o + Whisper) and an OCR document verifier.
        <br /><br />
        I'm now growing my skills in RAG, embeddings, vector databases, LangChain, LangGraph and agentic AI, and I'm always happy to connect with people building with GenAI.
      </motion.p>

      <div className='mt-20 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6'>
        {services.map((service, index) => (
          <ServiceCard key={service.title} index={index} {...service} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(About, "about");
