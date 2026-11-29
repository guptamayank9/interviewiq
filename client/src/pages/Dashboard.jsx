import { Mic } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import PageShell from "../components/PageShell";
import AppNavbar from "../components/AppNavbar";
import GlassCard from "../components/GlassCard";
import Reveal from "../components/Reveal";
import GradientButton from '../components/GradientButton';

const stats = [
  { label: "Interviews taken", value: "0" },
  { label: "Average score", value: "--" },
  { label: "Best score", value: "--" },
];

const Dashboard = () => {
  const { user } = useAuth();
  const firstName = user.name?.split(" ")[0] || "there";

  return (
    <PageShell>
      <AppNavbar />

      <main className="max-w-6xl mx-auto px-6 pb-20">
        {/* Greeting */}
        <Reveal>
          <h1 className="mt-10 text-3xl md:text-5xl font-medium">
            Welcome ,<span className="text-brand-light">{firstName}</span>
          </h1>
          <p className="mt-3 text-white/60 text-lg">
            Ready for your next practice round?
          </p>
        </Reveal>

        {/* Start interview card */}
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

            <GradientButton to='/interview/new'>Start Interview</GradientButton>
            
          </GlassCard>
        </Reveal>

        {/* Stats */}
        <div className="mt-6 grid sm:grid-cols-3 gap-6">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={0.2 + i * 0.1}>
              <GlassCard
                whileHover={{ y: -6 }}
                className="p-8 hover:border-brand/50 transition-colors"
              >
                <p className="text-white/60">{s.label}</p>
                <p className="mt-2 text-4xl font-medium font-heading text-brand-light">
                  {s.value}
                </p>
              </GlassCard>
            </Reveal>
          ))}
        </div>

        {/* Recent interviews (empty state) */}
        <Reveal delay={0.5} className="mt-6">
          <GlassCard className="p-8">
            <h2 className="text-xl font-medium">Recent interviews</h2>
            <p className="mt-4 text-white/50">
              No interviews yet. Your past sessions and reports will show up here.
            </p>
          </GlassCard>
        </Reveal>
      </main>
    </PageShell>
  );
};

export default Dashboard;