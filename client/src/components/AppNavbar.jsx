import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { LogOut } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import Logo from "./Logo";

const AppNavbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between"
    >
      <Logo to="/dashboard" />

      <div className="flex items-center gap-3">
        <div className="hidden sm:flex items-center gap-3 pl-2 pr-4 py-2 rounded-full bg-white/5 border border-white/10">
          {user.picture ? (
            <img
              src={user.picture}
              alt={user.name}
              referrerPolicy="no-referrer"
              className="w-8 h-8 rounded-full"
            />
          ) : (
            <span className="w-8 h-8 rounded-full bg-brand flex items-center justify-center text-sm">
              {user.name?.[0]}
            </span>
          )}
          <span className="text-sm text-white/80">{user.name}</span>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleLogout}
          className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 text-white/80 hover:bg-white/10 hover:text-white transition cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </motion.button>
      </div>
    </motion.header>
  );
};

export default AppNavbar;