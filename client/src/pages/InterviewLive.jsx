import { useEffect, useRef, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  Mic,
  Square,
  Loader2,
  AlertCircle,
  CheckCircle2,
  Info,
} from "lucide-react";
import api from "../api/axios";
import useSpeechRecognition from "../hooks/useSpeechRecognition";
import PageShell from "../components/PageShell";
import AppNavbar from "../components/AppNavbar";
import GlassCard from "../components/GlassCard";

const MIN_LENGTH = 10;

const categoryLabels = { technical: "Technical", project: "Project", hr: "HR" };

const InterviewLive = () => {
  const { id } = useParams();

  const [interview, setInterview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [current, setCurrent] = useState(0);
  const [answer, setAnswer] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const startedAtRef = useRef(Date.now());

  const navigate = useNavigate();
  const [scoring, setScoring] = useState(false);
  const [scoreError, setScoreError] = useState("");

  // Mic se jo pakka text aaye, answer me jodo
  const handleFinal = (text) => {
    setAnswer((prev) => (prev ? `${prev} ${text}` : text).slice(0, 500));
  };

  const {
    supported,
    listening,
    interim,
    error: micError,
    debug,
    start,
    stop,
  } = useSpeechRecognition(handleFinal);

  // Interview aur purane answers load karo, pehle bina-answer wale question se shuru
  useEffect(() => {
    api
      .get(`/interviews/${id}`)
      .then((res) => {
        const { interview, answers } = res.data;
        const answeredIds = new Set(answers.map((a) => a.question));
        const firstPending = interview.questions.findIndex(
          (q) => !answeredIds.has(q._id),
        );

        setInterview(interview);
        setCurrent(
          firstPending === -1 ? interview.questions.length : firstPending,
        );
      })
      .catch((err) =>
        setLoadError(err.response?.data?.message || "Failed to load interview"),
      )
      .finally(() => setLoading(false));
  }, [id]);

  // Har naye question pe timer dobara shuru
  useEffect(() => {
    startedAtRef.current = Date.now();
  }, [current]);

  // Derived values (alag state nahi, ye state se nikalte hain)
  const total = interview ? interview.questions.length : 0;
  const isDone = interview && current >= total;
  const question = interview && !isDone ? interview.questions[current] : null;
  const isLast = current === total - 1;

  const toggleMic = () => {
    if (listening) {
      stop();
    } else {
      start();
    }
  };

  const handleSubmit = async () => {
    if (answer.trim().length < MIN_LENGTH) {
      setSubmitError("Please give a longer answer before continuing");
      return;
    }

    stop();
    setSubmitting(true);
    setSubmitError("");

    try {
      await api.post(`/interviews/${id}/answers`, {
        questionId: question._id,
        transcript: answer,
        timeSpentSec: Math.round((Date.now() - startedAtRef.current) / 1000),
      });

      setAnswer("");
      setCurrent((c) => c + 1);
    } catch (err) {
      setSubmitError(
        err.response?.data?.message ||
          "Something went wrong. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleGetReport = async () => {
    setScoring(true);
    setScoreError("");

    try {
      await api.post(`/interviews/${id}/score`);
      navigate(`/interview/${id}/report`);
    } catch (err) {
      setScoreError(
        err.response?.data?.message ||
          "Something went wrong. Please try again.",
      );
      setScoring(false);
    }
  };
  return (
    <PageShell>
      <AppNavbar />

      <main className="max-w-3xl mx-auto px-6 pb-20">
        {loading && (
          <div className="mt-24 flex justify-center">
            <Loader2 className="w-8 h-8 animate-spin text-brand-light" />
          </div>
        )}

        {loadError && (
          <GlassCard className="mt-16 p-8 text-center">
            <AlertCircle className="w-8 h-8 text-red-300 mx-auto" />
            <p className="mt-4 text-red-300">{loadError}</p>
            <Link
              to="/dashboard"
              className="mt-6 inline-block text-brand-light hover:underline"
            >
              Back to dashboard
            </Link>
          </GlassCard>
        )}

        {/* All done */}
        {isDone && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <GlassCard className="mt-16 p-10 text-center">
              <CheckCircle2 className="w-14 h-14 text-green-400 mx-auto" />
              <h1 className="mt-6 text-3xl font-medium">
                Interview <span className="text-brand-light">complete</span>
              </h1>
              <p className="mt-3 text-white/60">
                All {total} answers are saved. Let the AI score them and build
                your report.
              </p>

              <AnimatePresence>
                {scoreError && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-6 flex items-start gap-3 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-left text-red-300"
                  >
                    <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                    <p>{scoreError}</p>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
                <Link
                  to="/dashboard"
                  className="px-6 py-3 rounded-full border border-white/20 text-white/80 hover:bg-white/10 transition"
                >
                  Back to dashboard
                </Link>

                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={handleGetReport}
                  disabled={scoring}
                  className="flex items-center justify-center gap-3 px-8 py-3 rounded-full font-medium text-white bg-linear-to-b from-brand-light to-brand-dark shadow-lg shadow-brand/40 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {scoring ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Scoring your answers...
                    </>
                  ) : interview.scoredAt ? (
                    "View report"
                  ) : (
                    "Get my report"
                  )}
                </motion.button>
              </div>

              {scoring && (
                <p className="mt-4 text-sm text-white/50">
                  The AI is reading all your answers. This can take a few
                  seconds.
                </p>
              )}
            </GlassCard>
          </motion.div>
        )}

        {/* Active question */}
        {question && (
          <>
            {/* Progress */}
            <div className="mt-10">
              <div className="flex items-center justify-between text-sm text-white/60">
                <span>
                  Question {current + 1} of {total}
                </span>
                <span className="px-3 py-1 rounded-full bg-brand/20 text-brand-light">
                  {categoryLabels[question.category]}
                </span>
              </div>
              <div className="mt-3 h-1.5 rounded-full bg-white/10 overflow-hidden">
                <motion.div
                  className="h-full bg-brand"
                  animate={{ width: `${(current / total) * 100}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </div>

            {/* Question card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={question._id}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.35 }}
              >
                <GlassCard className="mt-8 p-8 md:p-10">
                  <p className="text-2xl md:text-3xl font-heading leading-snug">
                    {question.text}
                  </p>
                </GlassCard>
              </motion.div>
            </AnimatePresence>

            {/* Mic */}
            <div className="mt-10">
              {!supported && (
                <div className="mb-6 flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-4 text-white/70">
                  <Info className="w-5 h-5 shrink-0 mt-0.5 text-brand-light" />
                  <p>
                    Voice input isn't supported in this browser. Use Chrome or
                    Edge for voice, or type your answer below.
                  </p>
                </div>
              )}

              <div className="relative flex items-center justify-center h-24">
                {listening && (
                  <motion.span
                    className="absolute w-20 h-20 rounded-full bg-brand/40"
                    animate={{ scale: [1, 1.7], opacity: [0.6, 0] }}
                    transition={{ duration: 1.4, repeat: Infinity }}
                  />
                )}
                <motion.button
                  whileTap={{ scale: 0.92 }}
                  onClick={toggleMic}
                  disabled={!supported}
                  aria-label={listening ? "Stop recording" : "Start recording"}
                  className={`relative w-20 h-20 rounded-full flex items-center justify-center text-white cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed ${
                    listening
                      ? "bg-red-500"
                      : "bg-linear-to-b from-brand-light to-brand-dark shadow-lg shadow-brand/40"
                  }`}
                >
                  {listening ? (
                    <Square className="w-7 h-7 fill-white" />
                  ) : (
                    <Mic className="w-8 h-8" />
                  )}
                </motion.button>
              </div>

              <p className="mt-3 text-center text-sm text-white/60">
                {!supported
                  ? "Typing mode"
                  : listening
                    ? "Listening... speak your answer"
                    : "Tap the mic and start speaking"}
              </p>
              <p className="mt-1 text-center text-xs text-white/30">
                mic status: {debug}
              </p>

              <AnimatePresence>
                {micError && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-4 flex items-start gap-3 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-red-300"
                  >
                    <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                    <p>{micError}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Transcript */}
            <div className="mt-8">
              <label htmlFor="answer" className="text-sm text-white/60">
                Your answer (you can edit the text)
              </label>
              <textarea
                id="answer"
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                rows={5}
                maxLength={500}
                placeholder="Your spoken answer will appear here..."
                className="mt-2 w-full resize-none rounded-xl border border-white/10 bg-white/5 px-5 py-4 text-white placeholder:text-white/30 outline-none focus:border-brand transition"
              />
              <div className="mt-1 flex justify-between text-sm">
                <span className="text-white/40 italic truncate">{interim}</span>
                <span className="text-white/40 shrink-0">
                  {answer.length}/500
                </span>
              </div>
            </div>

            <AnimatePresence>
              {submitError && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-4 flex items-start gap-3 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-red-300"
                >
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                  <p>{submitError}</p>
                </motion.div>
              )}
            </AnimatePresence>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleSubmit}
              disabled={submitting || answer.trim().length < MIN_LENGTH}
              className="mt-6 w-full flex items-center justify-center gap-3 px-8 py-4 rounded-full font-medium text-white bg-linear-to-b from-brand-light to-brand-dark shadow-lg shadow-brand/40 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed disabled:shadow-none"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Saving...
                </>
              ) : isLast ? (
                "Finish interview"
              ) : (
                "Submit & next question"
              )}
            </motion.button>
          </>
        )}
      </main>
    </PageShell>
  );
};

export default InterviewLive;
