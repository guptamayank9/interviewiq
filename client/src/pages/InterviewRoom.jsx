import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Loader2, AlertCircle } from "lucide-react";
import api from "../api/axios";
import PageShell from "../components/PageShell";
import AppNavbar from "../components/AppNavbar";
import GlassCard from "../components/GlassCard";
import Reveal from "../components/Reveal";
import GradientButton from "../components/GradientButton";

const categoryLabels = {
  technical: "Technical",
  project: "Project",
  hr: "HR",
};

const categoryStyles = {
  technical: "bg-brand/20 text-brand-light",
  project: "bg-white/10 text-white/80",
  hr: "bg-white/5 text-white/60",
};

const InterviewRoom = () => {
  const { id } = useParams();
  const [interview, setInterview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get(`/interviews/${id}`)
      .then((res) => setInterview(res.data.interview))
      .catch((err) =>
        setError(err.response?.data?.message || "Failed to load interview"),
      )
      .finally(() => setLoading(false));
  }, [id]);
  return (
    <PageShell>
      <AppNavbar />

      <main className="max-w-3xl mx-auto px-6 pb-20">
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

        {interview && (
          <>
            <Reveal>
              <p className="mt-10 text-sm text-brand-light capitalize">
                {interview.level} · {interview.questions.length} questions
              </p>
              <h1 className="mt-2 text-3xl md:text-5xl font-medium">
                {interview.role}{" "}
                <span className="text-brand-light">interview</span>
              </h1>
              <p className="mt-3 text-white/60 text-lg">
                Here are the questions the AI prepared from your resume.
              </p>
            </Reveal>

            <div className="mt-10 space-y-4">
              {interview.questions.map((q, i) => (
                <Reveal key={q._id} delay={i * 0.06}>
                  <GlassCard className="p-6 flex gap-5">
                    <span className="w-10 h-10 shrink-0 rounded-full bg-brand/20 flex items-center justify-center font-heading text-brand-light">
                      {i + 1}
                    </span>
                    <div>
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-xs ${categoryStyles[q.category]}`}
                      >
                        {categoryLabels[q.category]}
                      </span>
                      <p className="mt-3 text-lg">{q.text}</p>
                    </div>
                  </GlassCard>
                </Reveal>
              ))}
            </div>

            <div className="mt-10 text-center">
              <GradientButton to={`/interview/${interview._id}/live`}>
                Start interview
              </GradientButton>
            </div>
          </>
        )}
      </main>
    </PageShell>
  );
};

export default InterviewRoom;
