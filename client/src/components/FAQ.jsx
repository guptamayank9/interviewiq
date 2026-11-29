import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus } from "lucide-react";
import Reveal from "./Reveal";

const faqs = [
  { q: "Is it free?", a: "Yes, it's completely free for now. Just sign in with Google and start practicing." },
  { q: "Is my resume safe?", a: "Your resume is linked only to your account and is used only to generate questions. No other user can see it." },
  { q: "How does voice answering work?", a: "Your browser's speech-to-text converts your voice into text, and the AI scores that text. Use Chrome for the best results." },
  { q: "Which roles can I practice for?", a: "We're starting with software developer roles. You choose a role, and the questions are based on your resume." },
  { q: "How is the score calculated?", a: "Each answer is judged on 5 things: clarity, depth, relevance, confidence, and structure." },
];

const FAQ = () => {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="py-24 px-6 text-white scroll-mt-20">
      <div className="max-w-3xl mx-auto">
        <Reveal className="text-center">
          <h2 className="text-3xl md:text-5xl font-medium">
            Quick <span className="text-brand-light">Answers</span>
          </h2>
        </Reveal>

        <div className="mt-12 space-y-4">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.q} delay={i * 0.05}>
                <div className="rounded-2xl border border-white/10 bg-surface/60 overflow-hidden">
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="w-full flex items-center justify-between gap-4 p-6 text-left font-heading text-lg cursor-pointer"
                  >
                    {f.q}
                    <motion.span animate={{ rotate: isOpen ? 45 : 0 }}>
                      <Plus className="w-5 h-5 text-brand-light" />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-6 text-white/60">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQ;