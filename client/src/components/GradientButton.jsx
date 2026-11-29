import { Link } from "react-router-dom";
import { motion } from "motion/react";

const styles =
  "block px-8 py-4 rounded-full text-white font-medium bg-linear-to-b from-brand-light to-brand-dark shadow-lg shadow-brand/40 cursor-pointer";

const GradientButton = ({ to, onClick, children, className = "" }) => {
  return (
    <motion.div
      className="inline-block"
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.95 }}
    >
      {to ? (
        <Link to={to} className={`${styles} ${className}`}>
          {children}
        </Link>
      ) : (
        <button onClick={onClick} className={`${styles} ${className}`}>
          {children}
        </button>
      )}
    </motion.div>
  );
};

export default GradientButton;