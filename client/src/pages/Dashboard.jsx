import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Mic, Loader2, AlertCircle, ChevronRight } from "lucide-react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import PageShell from "../components/PageShell";
import AppNavbar from "../components/AppNavbar";
import GlassCard from "../components/GlassCard";
import Reveal from "../components/Reveal";
import GradientButton from "../components/GradientButton";
import ScoreChart from "../components/ScoreChart";
// import { startDashboardTour } from "../utils/dashboardTour";

const DIMENSIONS = [
  { key: "clarity", label: "Clarity" },
  { key: "depth", label: "Depth" },
  { key: "relevance", label: "Relevance" },
  { key: "confidence", label: "Confidence" },
  { key: "structure", label: "Structure" },
];

const formatDate = (d) =>
  new Date(d).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

const scoreColor = (value) => {
  if (value >= 75) return "text-green-400";
  if (value >= 50) return "text-yellow-300";
  return "text-red-300";
};

const Dashboard = () => {
  const { user } = useAuth();
  const firstName = user.name?.split(" ")[0] || "there";

  const [stats, setStats] = useState(null);
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([api.get("/interviews/stats"), api.get("/interviews")])
      .then(([statsRes, listRes]) => {
        setStats(statsRes.data);
        setInterviews(listRes.data.interviews);
      })
      .catch(() =>
        setError("Couldn't load your dashboard data. Please refresh the page.")
      )
      .finally(() => setLoading(false));
  }, []);
  
 

  // Derived values
  const history = stats?.history || [];
  const hasData = Boolean(stats && stats.completed > 0);

  const improvement =
    history.length >= 2 ? history[history.length - 1].score - history[0].score : null;

  const weakest = stats?.dimensions
    ? Object.entries(stats.dimensions).sort((a, b) => a[1] - b[1])[0]
    : null;
  const weakestLabel = weakest
    ? DIMENSIONS.find((d) => d.key === weakest[0])?.label
    : "";

  const inProgress = stats ? stats.totalStarted - stats.completed : 0;

  const cards = [
    {
      label: "Interviews completed",
      value: stats?.completed ?? 0,
      note: inProgress > 0 ? `${inProgress} in progress` : "scored by AI",
    },
    { label: "Average score", value: stats?.average ?? "--", note: "out of 100" },
    { label: "Best score", value: stats?.best ?? "--", note: "out of 100" },
    {
      label: "Progress",
      value:
        improvement === null
          ? "--"
          : `${improvement > 0 ? "+" : ""}${improvement}`,
      note: "first vs latest interview",
    },
  ];
    return (
    <PageShell>
      <AppNavbar />

      <main className="max-w-6xl mx-auto px-6 pb-20">
        {/* Greeting */}
        <Reveal>
          <h1 className="mt-10 text-3xl md:text-5xl font-medium">
            Welcome back, <span className="text-brand-light">{firstName}</span>
          </h1>
          <p className="mt-3 text-white/60 text-lg">
            Ready for your next practice round?
          </p>
        </Reveal>

        {/* Start interview */}
        <Reveal delay={0.1} className="mt-10">
          <GlassCard className="p-8 md:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start gap-5">
              <span className="w-14 h-14 shrink-0 rounded-full bg-brand/20 flex items-center justify-center">
                <Mic className="w-7 h-7 text-brand-light" />
              </span>
              <div>
                <h2 className="text-2xl font-medium">Start a new mock interview</h2>
                <p className="mt-2 text-white/60 max-w-xl">
                  Upload your resume, pick a role, and let the AI interview you.
                </p>
              </div>
            </div>
            <GradientButton to="/interview/new">Start Interview</GradientButton>
          </GlassCard>
        </Reveal>

        {loading && (
          <div className="mt-16 flex justify-center">
            <Loader2 className="w-8 h-8 animate-spin text-brand-light" />
          </div>
        )}

        {error && (
          <div className="mt-8 flex items-start gap-3 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-red-300">
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
            <p>{error}</p>
          </div>
        )}

        {!loading && !error && (
          <>
            {/* Stat cards */}
            <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {cards.map((c, i) => (
                <Reveal key={c.label} delay={0.15 + i * 0.08} className="h-full">
                  <GlassCard
                    whileHover={{ y: -6 }}
                    className="h-full p-7 hover:border-brand/50 transition-colors"
                  >
                    <p className="text-white/60">{c.label}</p>
                    <p className="mt-2 text-4xl font-medium font-heading text-brand-light">
                      {c.value}
                    </p>
                    <p className="mt-1 text-sm text-white/40">{c.note}</p>
                  </GlassCard>
                </Reveal>
              ))}
            </div>

            {/* Chart + skills */}
            {hasData ? (
              <div className="mt-6 grid lg:grid-cols-3 gap-6">
                <Reveal delay={0.1} className="lg:col-span-2 h-full">
                  <GlassCard className="h-full p-8">
                    <h2 className="text-xl font-medium">Score progress</h2>
                    <p className="mt-1 text-sm text-white/50">
                      Your last {history.length} scored interviews
                    </p>

                    <div className="mt-6">
                      {history.length >= 2 ? (
                        <ScoreChart data={history} />
                      ) : (
                        <p className="py-16 text-center text-white/50">
                          Complete one more interview to see your trend.
                        </p>
                      )}
                    </div>
                  </GlassCard>
                </Reveal>

                <Reveal delay={0.2} className="h-full">
                  <GlassCard className="h-full p-8">
                    <h2 className="text-xl font-medium">Your skills</h2>
                    <p className="mt-1 text-sm text-white/50">Average across all answers</p>

                    <div className="mt-6 space-y-4">
                      {DIMENSIONS.map((d) => {
                        const value = stats.dimensions?.[d.key] ?? 0;
                        return (
                          <div key={d.key}>
                            <div className="flex justify-between text-sm text-white/70 mb-1">
                              <span>{d.label}</span>
                              <span>{value.toFixed(1)}/10</span>
                            </div>
                            <div className="h-2 rounded-full bg-white/10">
                              <div
                                className="h-2 rounded-full bg-brand"
                                style={{ width: `${value * 10}%` }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {weakest && (
                      <p className="mt-6 rounded-xl border border-brand/30 bg-brand/10 p-4 text-sm text-white/80">
                        Focus area: <span className="text-brand-light">{weakestLabel}</span>
                        . It's your lowest score, so practice it next.
                      </p>
                    )}
                  </GlassCard>
                </Reveal>
              </div>
            ) : (
              <Reveal delay={0.2} className="mt-6">
                <GlassCard className="p-10 text-center">
                  <p className="text-white/60">
                    Finish your first interview and get your report to see your
                    progress chart and skill breakdown here.
                  </p>
                </GlassCard>
              </Reveal>
            )}

            {/* Recent interviews */}
            <h2 className="mt-14 text-2xl font-medium">
              Recent <span className="text-brand-light">interviews</span>
            </h2>

            {interviews.length === 0 ? (
              <GlassCard className="mt-6 p-8">
                <p className="text-white/50">
                  No interviews yet. Your past sessions and reports will show up here.
                </p>
              </GlassCard>
            ) : (
              <div className="mt-6 space-y-3">
                {interviews.slice(0, 8).map((iv, i) => (
                  <Reveal key={iv._id} delay={i * 0.05}>
                    <Link
                      to={
                        iv.scoredAt
                          ? `/interview/${iv._id}/report`
                          : `/interview/${iv._id}/live`
                      }
                      className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 hover:border-brand/50 hover:bg-brand/10 transition-colors"
                    >
                      <div className="min-w-0">
                        <p className="font-medium truncate">{iv.role}</p>
                        <p className="mt-1 text-sm text-white/50 capitalize">
                          {iv.level} · {formatDate(iv.createdAt)}
                        </p>
                      </div>

                      <div className="flex items-center gap-4 shrink-0">
                        {iv.scoredAt ? (
                          <span className={`text-2xl font-heading ${scoreColor(iv.overallScore)}`}>
                            {iv.overallScore}
                            <span className="text-sm text-white/40">/100</span>
                          </span>
                        ) : (
                          <span className="px-3 py-1 rounded-full bg-white/10 text-sm text-white/70">
                            Continue
                          </span>
                        )}
                        <ChevronRight className="w-5 h-5 text-white/40" />
                      </div>
                    </Link>
                  </Reveal>
                ))}
              </div>
            )}
          </>
        )}
      </main>
    </PageShell>
  );
};

export default Dashboard;