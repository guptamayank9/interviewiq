import { useMemo, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform, useSpring } from "motion/react";

const scores = [
  { label: "Clarity", value: 82 },
  { label: "Depth", value: 74 },
  { label: "Relevance", value: 90 },
  { label: "Confidence", value: 68 },
  { label: "Structure", value: 79 },
];

const plainWords = "Crack Your Next Interview with".split(" ");
const accentWords = "AI Mock Interviews".split(" ");

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.2 } },
};

const word = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const Hero = () => {
  // 30 random stars (ek hi baar generate hote hain)
  const stars = useMemo(
    () =>
      Array.from({ length: 30 }, () => ({
        top: `${Math.random() * 100}%`,
        left: `${Math.random() * 100}%`,
        duration: 2 + Math.random() * 3,
        delay: Math.random() * 3,
      })),
    [],
  );

  const cardRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "start 30%"],
  });

  const rotateXRaw = useTransform(scrollYProgress, [0, 1], [14, 0]);
  const rotateX = useSpring(rotateXRaw, { stiffness: 100, damping: 20 });
  const scale = useTransform(scrollYProgress, [0, 1], [0.95, 1]);

  return (
    <section className="relative overflow-hidden pt-36 pb-28 text-center text-white bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,#8b6cf6_0%,#2a1a6e_40%,#05050f_75%)]">
      {/* Twinkling stars */}
      {stars.map((s, i) => (
        <motion.span
          key={i}
          className="absolute w-1 h-1 rounded-full bg-white pointer-events-none"
          style={{ top: s.top, left: s.left }}
          animate={{ opacity: [0.1, 0.9, 0.1] }}
          transition={{
            duration: s.duration,
            delay: s.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Breathing glow */}
      <motion.div
        className="absolute -top-32 inset-x-0 mx-auto w-[600px] h-[600px] rounded-full bg-brand/30 blur-3xl pointer-events-none"
        animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative max-w-4xl mx-auto mt-12 px-6">
        {/* Heading: ek ek word ke saath */}
        <motion.h1
          variants={container}
          initial="hidden"
          animate="show"
          className="text-4xl md:text-7xl font-medium leading-tight"
        >
          {plainWords.map((w, i) => (
            <motion.span key={i} variants={word} className="inline-block mr-3">
              {w}
            </motion.span>
          ))}
          {accentWords.map((w, i) => (
            <motion.span
              key={`a${i}`}
              variants={word}
              className="inline-block mr-3 text-brand-light"
            >
              {w}
            </motion.span>
          ))}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="mt-6 text-white/70 max-w-2xl mx-auto text-lg"
        >
          Upload your resume, get interviewed by AI, answer out loud, and
          receive an instant score with feedback. Practice before the real
          interview.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.6 }}
          className="mt-10 flex flex-wrap justify-center gap-4"
        >
          <motion.div whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.95 }}>
            <Link
              to="/login"
              className="block px-8 py-4 rounded-full text-white font-medium bg-linear-to-b from-brand-light to-brand-dark shadow-lg shadow-brand/40"
            >
              Start Practicing Free
            </Link>
          </motion.div>

          <motion.div whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.95 }}>
            <a
              href="#how-it-works"
              className="block px-8 py-4 rounded-full text-white border border-white/30 hover:bg-white/10 transition"
            >
              See How It Works
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Tilted product card */}
      {/* Product card: scroll pe seedha hota hai */}
     {/* Product card: scroll pe seedha hota hai */}
<div
  ref={cardRef}
  className="relative max-w-4xl mx-auto mt-12 px-6"
  style={{ perspective: "1200px" }}
>
  <motion.div style={{ rotateX, scale }}>
    <motion.div
      initial={{ opacity: 0, y: 80 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.3, duration: 0.9, ease: "easeOut" }}
      className="rounded-3xl border border-white/10 bg-surface/80 p-8 text-left shadow-2xl shadow-brand/20"
    >
      <p className="text-sm text-brand-light mb-2">
        Question 3 of 8 · Technical
      </p>
      <h3 className="text-xl md:text-2xl font-medium mb-6">
        "Explain how you handled authentication in your MERN project."
      </h3>

      <div className="space-y-4">
        {scores.map((s, i) => (
          <div key={s.label}>
            <div className="flex justify-between text-sm text-white/70 mb-1">
              <span>{s.label}</span>
              <span>{s.value}/100</span>
            </div>
            <div className="h-2 rounded-full bg-white/10">
              <motion.div
                className="h-2 rounded-full bg-brand"
                initial={{ width: 0 }}
                whileInView={{ width: `${s.value}%` }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.12, duration: 0.9 }}
              />
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  </motion.div>
</div>
    </section>
  );
};

export default Hero;
