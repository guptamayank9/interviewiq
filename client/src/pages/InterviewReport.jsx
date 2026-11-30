import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "motion/react";
import {
  Loader2,
  AlertCircle,
  ThumbsUp,
  Target,
  Lightbulb,
} from "lucide-react";
import api from "../api/axios";
import PageShell from "../components/PageShell";
import AppNavbar from "../components/AppNavbar";
import GlassCard from "../components/GlassCard";
import Reveal from "../components/Reveal";
import GradientButton from "../components/GradientButton";

const DIMENSIONS = [
  { key: "clarity", label: "Clarity" },
  { key: "depth", label: "Depth" },
  { key: "relevance", label: "Relevance" },
  { key: "confidence", label: "Confidence" },
  { key: "structure", label: "Structure" },
];

const categoryLabels = { technical: "Technical", project: "Project", hr: "HR" };

const RING_RADIUS = 54;
const RING_LENGTH = 2 * Math.PI * RING_RADIUS;

const scoreColor = (value, max = 10) => {
  const ratio = value / max;
  if (ratio >= 0.75) return "text-green-400";
  if (ratio >= 0.5) return "text-yellow-300";
  return "text-red-300";
};

const InterviewReport = () => {
  const { id } = useParams();
  const [interview, setInterview] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get(`/interviews/${id}`)
      .then((res) => {
        setInterview(res.data.interview);
        setAnswers(res.data.answers);
      })
      .catch((err) =>
        setError(err.response?.data?.message || "Failed to load report")
      )
      .finally(() => setLoading(false));
  }, [id]);

  // Derived values
  const scored = Boolean(interview && interview.scoredAt);
  const answerByQuestion = Object.fromEntries(
    answers.map((a) => [a.question, a])
  );
  const averageOf = (key) =>
    answers.length === 0
      ? 0
      : answers.reduce((sum, a) => sum + (a.scores?.[key] || 0), 0) /
        answers.length;
        console.log("REPORT DATA", interview, answers);
          return (
    <PageShell>
      <AppNavbar />

      <main className="max-w-4xl mx-auto px-6 pb-20">
        {loading && (
          <div className="mt-24 flex justify-center">
            <Loader2 className="w-8 h-8 animate-spin text-brand-light" />
          </div>
        )}

        {error && (
          <GlassCard className="mt-16 p-8 text-center">
            <AlertCircle className="w-8 h-8 text-red-300 mx-auto" />
            <p className="mt-4 text-red-300">{error}</p>
            <Link
              to="/dashboard"
              className="mt-6 inline-block text-brand-light hover:underline"
            >
              Back to dashboard
            </Link>
          </GlassCard>
        )}

        {/* Interview mila par abhi score nahi hua */}
        {interview && !scored && (
          <GlassCard className="mt-16 p-10 text-center">
            <h1 className="text-2xl font-medium">This interview isn't scored yet</h1>
            <p className="mt-3 text-white/60">
              Finish your answers first, then generate your report.
            </p>
            <div className="mt-6 flex justify-center">
              <GradientButton to={`/interview/${interview._id}/live`}>
                Go to interview
              </GradientButton>
            </div>
          </GlassCard>
        )}

        {interview && scored && (
          <>
            <Reveal>
              <p className="mt-10 text-sm text-brand-light capitalize">
                {interview.level} ·{" "}
                {new Date(interview.scoredAt).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              </p>
              <h1 className="mt-2 text-3xl md:text-5xl font-medium">
                {interview.role} <span className="text-brand-light">report</span>
              </h1>
            </Reveal>

            {/* Overall score + dimension bars */}
            <Reveal delay={0.1} className="mt-8">
              <GlassCard className="p-8 md:p-10">
                <div className="flex flex-col md:flex-row items-center gap-10">
                  <div className="relative w-40 h-40 shrink-0">
                    <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
                      <circle
                        cx="60"
                        cy="60"
                        r={RING_RADIUS}
                        fill="none"
                        strokeWidth="10"
                        className="stroke-white/10"
                      />
                      <motion.circle
                        cx="60"
                        cy="60"
                        r={RING_RADIUS}
                        fill="none"
                        strokeWidth="10"
                        strokeLinecap="round"
                        className="stroke-brand-light"
                        strokeDasharray={RING_LENGTH}
                        initial={{ strokeDashoffset: RING_LENGTH }}
                        animate={{
                          strokeDashoffset:
                            RING_LENGTH * (1 - interview.overallScore / 100),
                        }}
                        transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-4xl font-heading font-medium">
                        {interview.overallScore}
                      </span>
                      <span className="text-xs text-white/50">out of 100</span>
                    </div>
                  </div>

                  <div className="w-full space-y-4">
                    {DIMENSIONS.map((d, i) => {
                      const value = averageOf(d.key);
                      return (
                        <div key={d.key}>
                          <div className="flex justify-between text-sm text-white/70 mb-1">
                            <span>{d.label}</span>
                            <span className={scoreColor(value)}>
                              {value.toFixed(1)}/10
                            </span>
                          </div>
                          <div className="h-2 rounded-full bg-white/10">
                            <motion.div
                              className="h-2 rounded-full bg-brand"
                              initial={{ width: 0 }}
                              animate={{ width: `${value * 10}%` }}
                              transition={{ duration: 0.9, delay: 0.4 + i * 0.1 }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <p className="mt-8 text-white/70 text-lg leading-relaxed">
                  {interview.summary?.overview}
                </p>
              </GlassCard>
            </Reveal>

            {/* Strengths and weaknesses */}
            <div className="mt-6 grid md:grid-cols-2 gap-6">
              <Reveal delay={0.1} className="h-full">
                <GlassCard className="h-full p-8">
                  <div className="flex items-center gap-3">
                    <ThumbsUp className="w-6 h-6 text-green-400" />
                    <h2 className="text-xl font-medium">Strengths</h2>
                  </div>
                  <ul className="mt-4 space-y-3 text-white/70">

                    {(interview.summary?.strengths??[]).map((s) => (
                      <li key={s} className="flex gap-3">
                        <span className="mt-2 w-1.5 h-1.5 shrink-0 rounded-full bg-green-400" />
                        {s}
                      </li>

                    ))}
                  </ul>
                </GlassCard>
              </Reveal>

              <Reveal delay={0.2} className="h-full">
                <GlassCard className="h-full p-8">
                  <div className="flex items-center gap-3">
                    <Target className="w-6 h-6 text-yellow-300" />
                    <h2 className="text-xl font-medium">Needs work</h2>
                  </div>
                  <ul className="mt-4 space-y-3 text-white/70">
                    {(interview.summary?.weaknesses?? []).map((w) => (
                      <li key={w} className="flex gap-3">
                        <span className="mt-2 w-1.5 h-1.5 shrink-0 rounded-full bg-yellow-300" />
                        {w}
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              </Reveal>
            </div>

            {/* Per-question breakdown */}
            <h2 className="mt-14 text-2xl md:text-3xl font-medium">
              Question by <span className="text-brand-light">question</span>
            </h2>

            <div className="mt-6 space-y-5">
              {interview.questions.map((q, i) => {
                const a = answerByQuestion[q._id];
                if (!a) return null;

                return (
                  <Reveal key={q._id}>
                    <GlassCard className="p-6 md:p-8">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex gap-4">
                          <span className="w-9 h-9 shrink-0 rounded-full bg-brand/20 flex items-center justify-center font-heading text-brand-light">
                            {i + 1}
                          </span>
                          <div>
                            <span className="inline-block px-3 py-1 rounded-full bg-white/10 text-xs text-white/70">
                              {categoryLabels[q.category]}
                            </span>
                            <p className="mt-2 text-lg font-medium">{q.text}</p>
                          </div>
                        </div>

                        <div className="text-right shrink-0">
                          <p className={`text-3xl font-heading ${scoreColor(a.overall)}`}>
                            {a.overall}
                          </p>
                          <p className="text-xs text-white/40">/10</p>
                        </div>
                      </div>

                      <p className="mt-6 text-sm text-white/50">Your answer</p>
                      <p className="mt-1 text-white/70 whitespace-pre-wrap">
                        {a.transcript}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {DIMENSIONS.map((d) => (
                          <span
                            key={d.key}
                            className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm text-white/70"
                          >
                            {d.label}{" "}
                            <span className={scoreColor(a.scores?.[d.key])}>
                              {a.scores?.[d.key]}
                            </span>
                          </span>
                        ))}
                      </div>

                      <p className="mt-5 text-white/80">{a.feedback}</p>

                      <div className="mt-4 flex gap-3 rounded-xl border border-brand/30 bg-brand/10 p-4">
                        <Lightbulb className="w-5 h-5 shrink-0 mt-0.5 text-brand-light" />
                        <p className="text-white/80">{a.improvement}</p>
                      </div>
                    </GlassCard>
                  </Reveal>
                );
              })}
            </div>

            <p className="mt-8 text-center text-sm text-white/40">
              Scores are AI estimates based on your transcript. Confidence is judged
              from your wording, not your voice.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/dashboard"
                className="px-8 py-4 rounded-full border border-white/20 text-white/80 hover:bg-white/10 transition"
              >
                Back to dashboard
              </Link>
              <GradientButton to="/interview/new">Practice again</GradientButton>
            </div>
          </>
        )}
      </main>
    </PageShell>
  );
};

export default InterviewReport;