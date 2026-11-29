import { motion } from "motion/react";
import Reveal from "./Reveal";

const problems = [
  "Practicing alone in front of a mirror",
  "Generic questions from the internet",
  "No honest feedback",
  "Freezing in front of the camera",
  "Weak answers about your own projects",
  "No way to track your progress",
];

const Problem = () => {
  return (
    <section className="py-24 px-6 text-white">
      <div className="max-w-4xl mx-auto text-center">
        <Reveal>
          <h2 className="text-3xl md:text-5xl font-medium leading-tight">
            Are you losing offers to{" "}
            <span className="text-brand-light">Interview Anxiety?</span>
          </h2>
          <p className="mt-4 text-white/60 text-lg">
            Having the skills but still missing the offer usually comes down to a lack of
  practice.
          </p>
        </Reveal>

        <div className="mt-12 flex flex-wrap justify-center gap-4">
          {problems.map((p, i) => (
            <motion.span
              key={p}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
              whileHover={{ y: -4 }}
              className="px-6 py-3 rounded-full border border-white/10 bg-white/5 text-white/80"
            >
              {p}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Problem;