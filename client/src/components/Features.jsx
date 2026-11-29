import { motion } from "motion/react";
import {
  FileText,
  Mic,
  Gauge,
  Sparkles,
  Brain,
  MessageSquare,
  TrendingUp,
  History,
  ShieldCheck,
} from "lucide-react";
import Reveal from "./Reveal";

const features = [
  { icon: FileText, title: "Resume-based Questions", text: "Questions tailored to your resume and projects." },
  { icon: Mic, title: "Voice Answers", text: "Answer by speaking into your mic, just like a real interview." },
  { icon: Gauge, title: "5-Dimension Scoring", text: "Scored on clarity, depth, relevance, confidence, and structure." },
  { icon: Sparkles, title: "Instant Feedback", text: "Get improvement tips right after every answer." },
  { icon: Brain, title: "Project Deep-dives", text: "Follow-up questions on your own projects, just like a real interviewer." },
  { icon: MessageSquare, title: "HR + Technical Rounds", text: "Practice both types of questions in one place." },
  { icon: TrendingUp, title: "Progress Tracking", text: "See how your score improves with every interview." },
  { icon: History, title: "Interview History", text: "Revisit past interviews and reports anytime." },
  { icon: ShieldCheck, title: "Secure Google Login", text: "Sign in with one click. No separate password needed." },
];

const Features = () => {
  return (
    <section id="features" className="py-24 px-6 text-white scroll-mt-20">
      <div className="max-w-6xl mx-auto">
        <Reveal className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-medium leading-tight">
            Everything You Need To{" "}
            <span className="text-brand-light">Ace The Interview</span>
          </h2>
          <p className="mt-4 text-white/60 text-lg">
            From resume upload to final report, everything in one place.
          </p>
        </Reveal>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <Reveal key={f.title} delay={(i % 3) * 0.1} className="h-full">
                <motion.div
                  whileHover={{ y: -6 }}
                  className="h-full p-8 text-center rounded-2xl border border-white/10 bg-surface/60 transition-colors hover:border-brand/50 hover:bg-brand/10"
                >
                  <motion.div
                    whileHover={{ rotate: 12, scale: 1.2 }}
                    className="inline-block"
                  >
                    <Icon className="w-9 h-9 text-brand-light" />
                  </motion.div>
                  <h3 className="mt-5 text-xl font-medium">{f.title}</h3>
                  <p className="mt-3 text-white/60">{f.text}</p>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;