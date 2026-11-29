import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { useAuth } from "../context/AuthContext";

const links = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how-it-works" },
  { label: "FAQ", href: "#faq" },
];

const Navbar = () => {
  const { user } = useAuth();

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="absolute top-0 left-0 w-full z-20"
    >
      <div className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between text-white">
        <Link to="/" className="flex items-center gap-3">
          <motion.span
            whileHover={{ rotate: 180 }}
            transition={{ duration: 0.6 }}
            className="w-10 h-10 rounded-full bg-brand flex items-center justify-center"
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white">
              <path d="M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z" />
            </svg>
          </motion.span>
          <span className="font-heading text-2xl font-medium">InterviewIQ</span>
        </Link>

        <nav className="hidden md:flex items-center gap-2 px-4 py-3 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="px-4 py-1 text-white/80 hover:text-white transition"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <motion.div whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.95 }}>
          <Link
            to={user ? "/dashboard" : "/login"}
            className="block px-6 py-3 rounded-full text-white bg-linear-to-b from-brand-light to-brand-dark font-medium"
          >
            {user ? "Dashboard" : "Sign in"}
          </Link>
        </motion.div>
      </div>
    </motion.header>
  );
};

export default Navbar;