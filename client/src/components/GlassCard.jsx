import { motion } from "motion/react";

const GlassCard = ({ children, className = "", ...props }) => {
  return (
    <motion.div
      {...props}
      className={`rounded-3xl border border-white/10 bg-surface/70 backdrop-blur-md ${className}`}
    >
      {children}
    </motion.div>
  );
};

export default GlassCard;