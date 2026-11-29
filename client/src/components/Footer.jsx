import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="px-6 pt-16 pb-8 text-white bg-[radial-gradient(ellipse_70%_60%_at_50%_100%,#2a1a6e_0%,#05050f_70%)]">
      <div className="max-w-6xl mx-auto grid gap-10 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-full bg-brand flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white">
                <path d="M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z" />
              </svg>
            </span>
            <span className="font-heading text-2xl font-medium">InterviewIQ</span>
          </div>
          <p className="mt-4 text-white/60 max-w-xs">
             Mock interviews with AI, so you're ready for the real one.
          </p>
        </div>

        <div>
          <h4 className="font-heading text-lg mb-4">Product</h4>
          <ul className="space-y-3 text-white/60">
            <li><a href="#features" className="hover:text-white transition">Features</a></li>
            <li><a href="#how-it-works" className="hover:text-white transition">How it works</a></li>
            <li><a href="#faq" className="hover:text-white transition">FAQ</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-heading text-lg mb-4">Account</h4>
          <ul className="space-y-3 text-white/60">
            <li><Link to="/login" className="hover:text-white transition">Sign in</Link></li>
            <li><Link to="/dashboard" className="hover:text-white transition">Dashboard</Link></li>
          </ul>
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-12 pt-6 border-t border-white/10 text-white/50 text-sm">
        © {new Date().getFullYear()} InterviewIQ. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;