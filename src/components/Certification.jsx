import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";

const CertBadge = ({ emoji, gradient, code, className }) => (
  <div className={`w-full rounded-2xl bg-gradient-to-br ${gradient} flex flex-col justify-center items-center gap-2 ${className}`}>
    <span className='text-6xl select-none'>{emoji}</span>
    {code && <span className='text-white font-black text-[22px] tracking-widest'>{code}</span>}
  </div>
);

const CertificationCard = ({ index, title, issuer, date, description, image, emoji, gradient, code, onClick }) => (
  <motion.div
    variants={fadeIn("up", "spring", index * 0.4, 0.75)}
    onClick={onClick}
    className='bg-tertiary p-5 rounded-2xl w-full sm:w-[360px] flex flex-col justify-between border border-[#232631] hover:border-[#915EFF] hover:shadow-lg hover:shadow-[#915EFF]/20 transition-all duration-300 cursor-pointer shadow-card group'
  >
    <div className='w-full'>
      {/* Certificate Image Container */}
      <div className='relative w-full h-[200px] overflow-hidden rounded-2xl'>
        {image ? (
          <img
            src={image}
            alt={title}
            className='w-full h-full object-cover group-hover:scale-105 transition-all duration-300'
          />
        ) : (
          <CertBadge emoji={emoji} gradient={gradient} code={code} className='h-full group-hover:scale-105 transition-all duration-300' />
        )}
      </div>

      {/* Info */}
      <h3 className='text-white font-bold text-[22px] mt-4 leading-[28px] group-hover:text-[#915EFF] transition-colors duration-300'>
        {title}
      </h3>
      <p className='text-secondary text-[14px] mt-2 leading-[22px] line-clamp-3'>
        {description}
      </p>
    </div>

    <div className='mt-4 flex flex-col gap-2'>
      <span className='bg-[#1d1836] border border-secondary text-secondary text-[12px] px-3 py-1 rounded-full w-fit font-semibold'>
        {issuer}
      </span>
      <p className='text-secondary text-[12px] font-semibold pl-1'>{date}</p>
    </div>
  </motion.div>
);

const Certification = () => {
  const [activeCert, setActiveCert] = useState(null);

  const certifications = [
    {
      title: "Microsoft Certified: Fabric Analytics Engineer Associate",
      issuer: "Microsoft",
      code: "DP-600",
      emoji: "🏅",
      gradient: "from-[#0078d4] to-[#50e6ff]",
      date: "",
      description: "Validates skills in designing, building and deploying analytics solutions with Microsoft Fabric: lakehouses, warehouses, data pipelines, semantic models and Power BI reports.",
      credentialUrl: "",
    },
    {
      title: "GitHub Certified: Agentic AI Developer",
      issuer: "GitHub",
      code: "GH-600",
      emoji: "🤖",
      gradient: "from-[#24292f] to-[#915EFF]",
      date: "",
      description: "Validates skills in building AI agents and agentic workflows with GitHub tools, from design to safe deployment.",
      credentialUrl: "",
    },
    {
      title: "Top 3 – Celebal Technologies Hackathon",
      issuer: "Celebal Technologies",
      emoji: "🏆",
      gradient: "from-[#f59e0b] to-[#ef4444]",
      date: "2025",
      description: "My team placed in the top 3 of the Celebal Technologies hackathon during my SQL internship.",
      credentialUrl: "",
    },
    {
      title: "5-Star SQL & LeetCode SQL 50",
      issuer: "HackerRank · LeetCode",
      emoji: "⭐",
      gradient: "from-[#10b981] to-[#0ea5e9]",
      date: "",
      description: "Earned the 5-star SQL badge on HackerRank and completed the LeetCode SQL 50 study plan.",
      credentialUrl: "",
    },
  ];

  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={`${styles.sectionSubText}`}>A selection of certifications I have earned to enhance my technical knowledge and skills.</p>
        <h2 className={`${styles.sectionHeadText}`}>Certifications.</h2>
      </motion.div>

      {/* Grid container: 3 in a row on desktop (lg/xl), 2 on medium (md), 1 on mobile */}
      <div className='mt-20 flex flex-wrap gap-7 justify-center sm:justify-start'>
        {certifications.map((cert, index) => (
          <CertificationCard 
            key={`cert-${index}`} 
            index={index} 
            {...cert} 
            onClick={() => setActiveCert(cert)}
          />
        ))}
      </div>

      {/* Interactive Modal Backdrop and Box */}
      <AnimatePresence>
        {activeCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className='fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4'
            onClick={() => setActiveCert(null)}
          >
            <motion.div
              initial={{ scale: 0.8, y: 50, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.8, y: 50, opacity: 0 }}
              transition={{ type: "spring", duration: 0.5 }}
              className='bg-[#151030] border border-[#232631] rounded-3xl max-w-2xl w-full p-6 relative flex flex-col gap-6 shadow-2xl overflow-y-auto max-h-[90vh]'
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                className='absolute top-4 right-5 text-secondary hover:text-white text-[28px] font-bold transition-all duration-200 cursor-pointer'
                onClick={() => setActiveCert(null)}
              >
                ✕
              </button>

              {/* Certificate Image */}
              <div className='w-full overflow-hidden rounded-2xl shadow-inner mt-4'>
                {activeCert.image ? (
                  <img
                    src={activeCert.image}
                    alt={activeCert.title}
                    className='w-full h-auto max-h-[360px] object-contain mx-auto'
                  />
                ) : (
                  <CertBadge {...activeCert} className='h-[220px]' />
                )}
              </div>

              {/* Text Info */}
              <div className='flex flex-col gap-3'>
                <h3 className='text-white text-[26px] font-black leading-[32px]'>{activeCert.title}</h3>
                <p className='text-secondary text-[15px] leading-[24px]'>{activeCert.description}</p>
                <p className='text-[#915EFF] font-bold text-[14px]'>
                  Issued by: {activeCert.issuer}{activeCert.date && ` — ${activeCert.date}`}
                </p>
              </div>

              {/* View Certificate Button */}
              {activeCert.credentialUrl && (
              <button
                onClick={() => window.open(activeCert.credentialUrl, "_blank")}
                className='w-full bg-[#915EFF] hover:bg-[#804dee] text-white font-bold py-4 px-6 rounded-2xl text-[16px] text-center transition-all duration-300 shadow-md shadow-primary mt-2'
              >
                View Certificate
              </button>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default SectionWrapper(Certification, "certification");
