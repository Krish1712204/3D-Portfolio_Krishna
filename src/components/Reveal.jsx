import { motion, useReducedMotion } from "framer-motion";

// Gentle fade-in when a block scrolls into view. Turns itself off for
// visitors who ask their device for reduced motion.
const Reveal = ({ children, delay = 0, className = "" }) => {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
};

export default Reveal;
