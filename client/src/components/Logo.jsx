import { Link } from "react-router-dom";
import { motion } from "motion/react";

const Logo = ({ to = "/" }) => {
  return (
    <Link to={to} className="flex items-center gap-3">
      <motion.span
        whileHover={{ rotate: 180 }}
        transition={{ duration: 0.6 }}
        className="w-10 h-10 rounded-full bg-brand flex items-center justify-center"
      >
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white">
          <path d="M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z" />
        </svg>
      </motion.span>
      <span className="font-heading text-2xl font-medium text-white">
        InterviewIQ
      </span>
    </Link>
  );
};

export default Logo;