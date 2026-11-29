import { Link } from "react-router-dom";
import { motion } from "motion/react";
import Reveal from "./Reveal";

const CTA = () => {
  return (
    <section className="px-6 py-20 text-white">
      <Reveal>
        <div className="relative max-w-6xl mx-auto overflow-hidden rounded-[2rem] border border-white/10 bg-surface p-12 md:p-20 text-center">
          <motion.div
            className="absolute -right-24 -bottom-24 w-96 h-96 rounded-full bg-brand/40 blur-3xl pointer-events-none"
            animate={{ scale: [1, 1.25, 1] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />

          <div className="relative">
            <h2 className="text-3xl md:text-5xl font-medium leading-tight">
              Ready for your next{" "}
              <span className="text-brand-light">Interview?</span>
            </h2>
            <p className="mt-4 text-white/60 text-lg max-w-xl mx-auto">
              Take your first mock interview today and watch your score improve.
            </p>

            <motion.div
              className="mt-8 inline-block"
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                to="/login"
                className="block px-8 py-4 rounded-full font-medium bg-linear-to-b from-brand-light to-brand-dark shadow-lg shadow-brand/40"
              >
                Start Practicing Free
              </Link>
            </motion.div>
          </div>
        </div>
      </Reveal>
    </section>
  );
};

export default CTA;