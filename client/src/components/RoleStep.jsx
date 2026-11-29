import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { AlertCircle, Loader2, ArrowLeft, Sparkles } from "lucide-react";
import api from "../api/axios";

const popularRoles = [
  "MERN Stack Developer",
  "Frontend Developer",
  "Backend Developer",
  "Full Stack Developer",
  "Data Analyst",
  "AI/ML Engineer",
];

const levels = [
  { value: "fresher", label: "Fresher", hint: "0-1 years" },
  { value: "junior", label: "Junior", hint: "1-3 years" },
  { value: "mid", label: "Mid-level", hint: "3+ years" },
];

const RoleStep = ({ onBack }) => {
  const navigate = useNavigate();
  const [role, setRole] = useState("");
  const [level, setLevel] = useState("fresher");
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState("");

  const handleCreate = async () => {
    const cleanRole = role.trim();

    if (cleanRole.length < 2) {
      setError("Please choose or type a role");
      return;
    }

    setCreating(true);
    setError("");

    try {
      const res = await api.post("/interviews", { role: cleanRole, level });
      navigate(`/interview/${res.data.interview._id}`);
    } catch (err) {
      setError(
        err.response?.data?.message || "Something went wrong. Please try again."
      );
      setCreating(false);
    }
  };
    return (
    <div>
      <button
        onClick={onBack}
        className="inline-flex items-center gap-2 text-white/50 hover:text-white transition cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to resume
      </button>

      {/* Role input */}
      <label htmlFor="role" className="mt-8 block text-sm text-white/60">
        Target role
      </label>
      <input
        id="role"
        type="text"
        value={role}
        onChange={(e) => setRole(e.target.value)}
        maxLength={80}
        placeholder="e.g. MERN Stack Developer"
        className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-5 py-4 text-white placeholder:text-white/30 outline-none focus:border-brand transition"
      />

      {/* Popular roles */}
      <div className="mt-4 flex flex-wrap gap-2">
        {popularRoles.map((r) => (
          <button
            key={r}
            onClick={() => setRole(r)}
            className={`px-4 py-2 rounded-full border text-sm transition cursor-pointer ${
              role === r
                ? "border-brand bg-brand/20 text-white"
                : "border-white/10 text-white/60 hover:border-brand/60 hover:text-white"
            }`}
          >
            {r}
          </button>
        ))}
      </div>

      {/* Level */}
      <p className="mt-8 text-sm text-white/60">Experience level</p>
      <div className="mt-2 grid grid-cols-3 gap-3">
        {levels.map((l) => (
          <motion.button
            key={l.value}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setLevel(l.value)}
            className={`rounded-xl border p-4 text-center transition-colors cursor-pointer ${
              level === l.value
                ? "border-brand bg-brand/20"
                : "border-white/10 bg-white/5 hover:border-brand/50"
            }`}
          >
            <p className="font-medium">{l.label}</p>
            <p className="mt-1 text-xs text-white/50">{l.hint}</p>
          </motion.button>
        ))}
      </div>

      {/* Error */}
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-6 flex items-start gap-3 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-red-300"
          >
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
            <p>{error}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Generate button */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={handleCreate}
        disabled={creating || role.trim().length < 2}
        className="mt-8 w-full flex items-center justify-center gap-3 px-8 py-4 rounded-full font-medium text-white bg-linear-to-b from-brand-light to-brand-dark shadow-lg shadow-brand/40 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed disabled:shadow-none"
      >
        {creating ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Generating your questions...
          </>
        ) : (
          <>
            <Sparkles className="w-5 h-5" />
            Generate questions
          </>
        )}
      </motion.button>

      {creating && (
        <p className="mt-4 text-center text-sm text-white/50">
          The AI is reading your resume. This can take a few seconds.
        </p>
      )}
    </div>
  );
};

export default RoleStep;