import { Link } from "react-router-dom";
import { useState, useRef, useEffect } from "react";
import api from "../api/axios";
import { motion, AnimatePresence } from "motion/react";
import {
  UploadCloud,
  FileText,
  X,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ArrowLeft,
} from "lucide-react";
import PageShell from "../components/PageShell";
import AppNavbar from "../components/AppNavbar";
import GlassCard from "../components/GlassCard";
import Reveal from "../components/Reveal";
import RoleStep from "../components/RoleStep";

// TODO

const MAX_SIZE = 5 * 1024 * 1024; //5MB(BYTES)

const stepLabels = ["Resume", "Role", "Interview"];

const NewInterview = () => {
  // ============ TODO 1: STATE (abhi sirf dummy values hain) ============

  const [step, setStep] = useState(1);
  const [file, setFile] = useState(null);
  // user ki chuni hui file
  const [dragging, setDragging] = useState(false);
  // file drag karke upar laayi gayi hai ya nahi
  const [uploading, setUploading] = useState(false);
  // upload chal raha hai ya nahi

  const [error, setError] = useState(""); // error message

  const [resume, setResume] = useState(null);
  // upload hone ke baad server ka jawab

  const inputRef = useRef(null); // hidden file input ka reference

  // ============ TODO 2-6: FUNCTIONS (abhi khaali hain) ============
  const selectFile = (selected) => {
    if (!selected) return;

    if (selected.type !== "application/pdf") {
      setError("Only PDF files are allowed");
      return;
    }
    if (selected.size > MAX_SIZE) {
      setError("File is too large (max 5 MB");
      return;
    }
    setError("");
    setFile(selected);
  };

  const openFilePicker = () => {
    inputRef.current.click();
  };

  const handleFileChange = (e) => {
    selectFile(e.target.files[0]);
    e.target.value = "";
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragging(true);
  };

  const handleDragLeave = () => {
    setDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    selectFile(e.dataTransfer.files[0]);
  };

  const removeFile = (e) => {
    e.stopPropagation();
    setFile(null);
    setError("");
  };

  const handleUpload = async () => {
    if (!file) return;
    setUploading(true);
    setError("");

    try {
      const formData = new FormData();
      formData.append("resume", file);

      const res = await api.post("/resumes", formData);
      setResume(res.data.resume);
    } catch (error) {
      error.respone?.data?.message || "Something went wrong. Please try again.";
    } finally {
      setUploading(false);
    }
  };

  const resetAll = () => {
    setResume(null);
    setFile(null);
    setError("");
  };

  //sirf phlei baar chlega jb page openhoga
  useEffect(() => {
    api
      .get("/resumes/latest")
      .then((res) => setResume(res.data.resume))
      .catch(() => {});
  }, []);
  // ====================== DESIGN (isko mat chhedna) ======================
  return (
    <PageShell>
      <AppNavbar />

      <main className="max-w-3xl mx-auto px-6 pb-20">
        <Link
          to="/dashboard"
          className="mt-6 inline-flex items-center gap-2 text-white/50 hover:text-white transition"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to dashboard
        </Link>

        {/* Step indicator */}
        <div className="mt-8 flex items-center gap-3 text-sm">
          {stepLabels.map((label, i) => (
            <div key={label} className="flex items-center gap-3">
              <span
                className={`px-4 py-1.5 rounded-full border ${
                  i === step - 1
                    ? "border-brand bg-brand/20 text-white"
                    : i < step - 1
                      ? "border-brand/40 text-white/70"
                      : "border-white/10 text-white/40"
                }`}
              >
                {i + 1}. {label}
              </span>
              {i < stepLabels.length - 1 && (
                <span className="w-6 h-px bg-white/10" />
              )}
            </div>
          ))}
        </div>
        <Reveal>
          <h1 className="mt-6 text-3xl md:text-5xl font-medium">
            {step === 1 ? (
              <>
                Upload your <span className="text-brand-light">resume</span>
              </>
            ) : (
              <>
                Choose your <span className="text-brand-light">role</span>
              </>
            )}
          </h1>
          <p className="mt-3 text-white/60 text-lg">
            {step === 1
              ? "We'll read it to create questions tailored to you. PDF only, up to 5 MB."
              : "Tell us what you're aiming for and we'll build your question set."}
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-10">
          <GlassCard className="p-6 md:p-10">
            {step === 2 ? (
              <RoleStep onBack={() => setStep(1)} />
            ) : !resume ? (
              <>
                {/* Hidden input, dropzone click pe ye khulta hai */}
                <input
                  type="file"
                  accept="application/pdf"
                  ref={inputRef}
                  onChange={handleFileChange}
                  className="hidden"
                />

                {/* Dropzone */}
                <div
                  onClick={openFilePicker}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  className={`cursor-pointer rounded-2xl border-2 border-dashed p-10 md:p-14 text-center transition-colors ${
                    dragging
                      ? "border-brand bg-brand/10"
                      : "border-white/20 hover:border-brand/60 hover:bg-white/5"
                  }`}
                >
                  {file ? (
                    <div className="flex items-center justify-center gap-4">
                      <span className="w-12 h-12 shrink-0 rounded-full bg-brand/20 flex items-center justify-center">
                        <FileText className="w-6 h-6 text-brand-light" />
                      </span>
                      <div className="text-left min-w-0">
                        <p className="font-medium break-all">{file.name}</p>
                        <p className="text-sm text-white/50">
                          {(file.size / 1024 / 1024).toFixed(2)} MB
                        </p>
                      </div>
                      <button
                        onClick={removeFile}
                        className="p-2 rounded-full text-white/50 hover:text-white hover:bg-white/10 transition cursor-pointer"
                        aria-label="Remove file"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                  ) : (
                    <>
                      <motion.div
                        animate={{ y: [0, -8, 0] }}
                        transition={{
                          duration: 2.5,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                        className="inline-flex w-16 h-16 items-center justify-center rounded-full bg-brand/20"
                      >
                        <UploadCloud className="w-8 h-8 text-brand-light" />
                      </motion.div>
                      <p className="mt-5 text-xl font-medium">
                        Drag & drop your resume here
                      </p>
                      <p className="mt-2 text-white/50">
                        or click to browse your files
                      </p>
                    </>
                  )}
                </div>

                {/* Error box */}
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

                {/* Upload button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleUpload}
                  disabled={!file || uploading}
                  className="mt-8 w-full flex items-center justify-center gap-3 px-8 py-4 rounded-full font-medium text-white bg-linear-to-b from-brand-light to-brand-dark shadow-lg shadow-brand/40 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed disabled:shadow-none"
                >
                  {uploading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Reading your resume...
                    </>
                  ) : (
                    "Upload & Continue"
                  )}
                </motion.button>
              </>
            ) : (
              /* Success state */
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-8 h-8 text-green-400" />
                  <h2 className="text-2xl font-medium">Resume uploaded</h2>
                </div>

                <div className="mt-6 grid grid-cols-3 gap-4 text-center">
                  <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                    <p className="text-sm text-white/50">File</p>
                    <p className="mt-1 font-medium truncate">
                      {resume.fileName}
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                    <p className="text-sm text-white/50">Pages</p>
                    <p className="mt-1 font-medium">{resume.pages}</p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                    <p className="text-sm text-white/50">Characters</p>
                    <p className="mt-1 font-medium">{resume.charCount}</p>
                  </div>
                </div>

                <p className="mt-6 text-sm text-white/50">
                  Text we extracted (preview)
                </p>
                <div className="mt-2 max-h-48 overflow-y-auto rounded-xl border border-white/10 bg-black/30 p-4 text-sm text-white/60 whitespace-pre-wrap">
                  {resume.preview}
                </div>

                <div className="mt-8 flex flex-col sm:flex-row gap-4">
                  <button
                    onClick={resetAll}
                    className="flex-1 px-6 py-3 rounded-full border border-white/20 text-white/80 hover:bg-white/10 transition cursor-pointer"
                  >
                    Upload a different resume
                  </button>

                  <button
                    onClick={() => setStep(2)}
                    className="flex-1 px-6 py-3 rounded-full font-medium text-white bg-linear-to-b from-brand-light to-brand-dark shadow-lg shadow-brand/40 cursor-pointer"
                  >
                    Continue
                  </button>
                </div>
              </motion.div>
            )}
          </GlassCard>
        </Reveal>
      </main>
    </PageShell>
  );
};

export default NewInterview;
