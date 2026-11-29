import { motion } from "motion/react";
import { Upload, Mic, ClipboardCheck } from "lucide-react";
import Reveal from "./Reveal";

const steps = [
  { icon: Upload, title: "1. Upload Your Resume", text: "Upload your PDF resume and choose your target role." },
  { icon: Mic, title: "2. Take the Interview", text: "The AI asks the questions and you answer by voice. No pressure." },
  { icon: ClipboardCheck, title: "3. Get Your Report", text: "A score for every answer, plus strengths, weaknesses, and tips to improve." },
];

const Steps = () => {
  return (
    <section
      id="how-it-works"
      className="py-24 px-6 text-white scroll-mt-20 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,#2a1a6e_0%,#05050f_70%)]"
    >
      <div className="max-w-6xl mx-auto">
        <Reveal className="text-center">
          <h2 className="text-3xl md:text-5xl font-medium">
            Your 3-Step Path to{" "}
            <span className="text-brand-light italic">Interview Ready</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <Reveal key={s.title} delay={i * 0.15} className="h-full">
                <motion.div
                  whileHover={{ y: -8 }}
                  className="h-full p-10 text-center rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm"
                >
                  <motion.div
                    animate={{ y: [0, -6, 0] }}
                    transition={{ duration: 3, repeat: Infinity, delay: i * 0.4 }}
                    className="inline-flex w-16 h-16 items-center justify-center rounded-full bg-brand/20"
                  >
                    <Icon className="w-8 h-8 text-brand-light" />
                  </motion.div>
                  <h3 className="mt-6 text-xl font-medium">{s.title}</h3>
                  <p className="mt-3 text-white/60">{s.text}</p>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Steps;