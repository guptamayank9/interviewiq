import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";
import { ArrowLeft } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import PageShell from "../components/PageShell";
import GlassCard from "../components/GlassCard";
import Logo from "../components/Logo";

const Login = () => {
  const { user, loginWithGoogle } = useAuth();
  const [error, setError] = useState("");

  // Already logged in? Go to dashboard
  if (user) return <Navigate to="/dashboard" replace />;

  const handleSuccess = async (response) => {
    try {
      setError("");
      // response.credential = Google ID token (JWT)
      await loginWithGoogle(response.credential);
    } catch {
      setError("Login failed, please try again");
    }
  };

  return (
    <PageShell>
      <div className="min-h-screen flex flex-col items-center justify-center px-6">
        <GlassCard
          initial={{ opacity: 0, y: 30, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="w-full max-w-md p-10 text-center"
        >
          <div className="flex justify-center">
            <Logo />
          </div>

          <h1 className="mt-8 text-3xl font-medium">
            Welcome, <span className="text-brand-light">Future hire</span>
          </h1>
          <p className="mt-3 text-white/60">
            Practice mock interviews with AI.
          </p>

          <div className="mt-8 flex justify-center">
            <GoogleLogin
              onSuccess={handleSuccess}
              onError={() => setError("Google login was cancelled or failed")}
              theme="filled_black"
              shape="pill"
              size="large"
            />
          </div>

          {error && <p className="mt-4 text-sm text-red-400">{error}</p>}
        </GlassCard>

        <Link
          to="/"
          className="mt-8 flex items-center gap-2 text-white/50 hover:text-white transition"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to home
        </Link>
      </div>
    </PageShell>
  );
};

export default Login;