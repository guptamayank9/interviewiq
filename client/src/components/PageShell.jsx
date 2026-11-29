import { motion } from "motion/react";

const PageShell = ({ children }) => {
  return (
    <div className="relative min-h-screen overflow-hidden bg-bg text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,#2a1a6e_0%,#05050f_70%)]" />
      <motion.div
        className="pointer-events-none absolute -top-40 inset-x-0 mx-auto w-[500px] h-[500px] rounded-full bg-brand/25 blur-3xl"
        animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="relative">{children}</div>
    </div>
  );
};

export default PageShell;