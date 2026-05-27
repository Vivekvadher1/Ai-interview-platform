import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  LuBriefcase,
  LuBrain,
  LuSparkles,
  LuCodesandbox,
  LuArrowRight,
} from "react-icons/lu";

import { createInterview, generateInterviewQuestions } from "../../services/interviewService";

import Button from "../../components/ui/Button";

import { showErrorToast, showSuccessToast } from "../../utils/toast";

const styles = {
  // Completely unified container utilizing the layout's underlying background
  container: "relative min-h-screen w-full text-slate-100 p-6 sm:p-10 lg:p-12 overflow-x-hidden select-none",

  // Refined soft background accents that stretch across the entire layout fluidly
  glowLeft: "absolute top-[5%] left-[10%] w-[500px] h-[500px] bg-violet-600/10 blur-[150px] rounded-full pointer-events-none",
  glowRight: "absolute bottom-[15%] right-[5%] w-[600px] h-[600px] bg-fuchsia-500/8 blur-[160px] rounded-full pointer-events-none",

  wrapper: "relative z-10 max-w-6xl mx-auto space-y-12",

  // Header Elements
  badge: "inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-violet-500/20 bg-violet-500/5 text-violet-300 text-xs sm:text-sm font-medium tracking-wide mb-3",
  heading: "text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight text-white",
  description: "text-slate-400 mt-3 text-base sm:text-lg max-w-2xl leading-relaxed",

  // Two-column layout that feels like one cohesive dashboard grid
  mainGrid: "grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-12 lg:gap-16 items-start pt-4",

  // Clean, borderless transparent form container (removes the "separate card" feel)
  formContainer: "relative space-y-8 z-10 w-full",

  // Inputs & Labels
  label: "flex items-center gap-2.5 mb-3 text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-400/90",
  input: "w-full px-5 py-4 rounded-xl bg-white/[0.03] border border-white/[0.07] outline-none text-white placeholder:text-slate-600 focus:border-violet-500/70 focus:bg-white/[0.05] focus:ring-4 focus:ring-violet-500/5 transition-all duration-200 shadow-sm",

  // Difficulty Selection Row
  difficultyGrid: "grid grid-cols-3 gap-3",
  difficultyBtn: (isActive: boolean) => `py-3.5 rounded-xl font-bold text-sm tracking-wide transition-all duration-200 border ${isActive
    ? "bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white border-transparent shadow-lg shadow-violet-600/30 scale-[1.02]"
    : "bg-white/[0.02] border-white/[0.06] text-slate-400 hover:bg-white/[0.06] hover:text-slate-200 hover:border-white/[0.12]"
    }`
};

const CreateInterview = () => {
  const [role, setRole] = useState("");
  const [experience, setExperience] = useState<number | "">("");
  const [difficulty, setDifficulty] = useState("Medium");
  const [technologies, setTechnologies] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleCreateInterview = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      setLoading(true);

      const techArray = technologies
        .split(",")
        .map((tech) => tech.trim())
        .filter(Boolean);

      const interview = await createInterview({
        role,
        experience: Number(experience) || 0,
        difficulty,
        technologies: techArray,
      });

      await generateInterviewQuestions(
        interview._id
      );

      showSuccessToast("Interview created successfully 🚀");

      navigate(`/interview/session/${interview._id}`);

    } catch (error) {
      console.error(error);
      showErrorToast("Failed to create interview");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      {/* Background Soft Gradients that blend into your main frame */}
      <div className={styles.glowLeft} />
      <div className={styles.glowRight} />

      <div className={styles.wrapper}>
        {/* HEADER */}
        <header className="space-y-2">
          <div className={styles.badge}>
            <LuSparkles className="text-violet-400" />
            <span>AI Playground v2.0</span>
          </div>
          <h1 className={styles.heading}>
            Create Your{" "}
            <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
              Dream Interview
            </span>
          </h1>
          <p className={styles.description}>
            Configure your stack, specify your depth, and let our generative engine curate a tailored evaluation setup.
          </p>
        </header>

        {/* UNIFIED INTERFACE GRID */}
        <div className={styles.mainGrid}>
          {/* LEFT: INTEGRATED CONFIGURATION FORM */}
          <form onSubmit={handleCreateInterview} className={styles.formContainer}>

            {/* Row Grid for Role and Experience */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className={styles.label}>
                  <LuBriefcase className="text-violet-400 text-base" /> Target Role
                </label>
                <input
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  required
                  type="text"
                  placeholder="e.g. Frontend Engineer"
                  className={styles.input}
                />
              </div>

              <div>
                <label className={styles.label}>
                  <LuBrain className="text-fuchsia-400 text-base" /> Experience (Years)
                </label>
                <input
                  value={experience}
                  onChange={(e) => setExperience(e.target.value === "" ? "" : Number(e.target.value))}
                  required
                  type="number"
                  min={0}
                  placeholder="e.g. 3"
                  className={styles.input}
                />
              </div>
            </div>

            {/* INTERVIEW DIFFICULTY */}
            <div>
              <label className={styles.label}>
                Assessment Complexity
              </label>
              <div className={styles.difficultyGrid}>
                {["Easy", "Medium", "Hard"].map((level) => (
                  <button
                    key={level}
                    type="button"
                    onClick={() => setDifficulty(level)}
                    className={styles.difficultyBtn(difficulty === level)}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>

            {/* TECH STACK KEYWORDS */}
            <div>
              <label className={styles.label}>
                <LuCodesandbox className="text-pink-400 text-base" /> Core Technologies
              </label>
              <input
                value={technologies}
                onChange={(e) => setTechnologies(e.target.value)}
                required
                type="text"
                placeholder="React, Next.js, TailwindCSS, TypeScript"
                className={styles.input}
              />
              <p className="text-xs text-slate-500 mt-2.5 ml-1 italic">
                Provide parameters separated via commas for optimal parsing.
              </p>
            </div>

            {/* ACTION SUBMIT BUTTON */}
            <div className="pt-4">
              <Button
                type="submit"
                disabled={loading}
                label={
                  <span className="flex items-center justify-center gap-2">
                    {loading ? "Constructing Workspace..." : "Generate Interview Simulation"}
                    <LuArrowRight className="text-lg" />
                  </span>
                }
                className="w-full py-4 bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white rounded-xl font-bold tracking-wide transition-all shadow-xl shadow-violet-600/15 active:scale-[0.99]"
              />
            </div>
          </form>

          {/* RIGHT: COMPLEMENTARY INFO SIDE PANEL */}
          {/* Styled with a clean vertical divider layout instead of floating separate cards */}
          <aside className="relative lg:pl-8 lg:border-l border-white/[0.05] space-y-6 w-full">
            <InfoCard
              emoji="🤖"
              title="Tailored Contextual Engine"
              description="Dynamically pulls questions based closely on matching your technologies input."
            />
            <InfoCard
              emoji="⚡"
              title="Instant Sandbox Deployment"
              description="Skip setup hurdles. Access clean workspace environments in a single tap."
            />
            <InfoCard
              emoji="📈"
              title="Granular Analytics Pipeline"
              description="Track metrics on formatting, runtime logic, and situational architectural reasoning."
            />
          </aside>
        </div>
      </div>
    </div>
  );
};

interface InfoCardProps {
  emoji: string;
  title: string;
  description: string;
}

const InfoCard = ({ emoji, title, description }: InfoCardProps) => {
  return (
    <div className="group flex gap-4 items-start rounded-2xl p-4 transition-all duration-300 hover:bg-white/[0.02]">
      <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-xl bg-white/[0.03] border border-white/[0.05] text-xl group-hover:scale-110 group-hover:bg-violet-500/10 group-hover:border-violet-500/20 transition-all duration-300">
        {emoji}
      </div>
      <div className="space-y-1">
        <h3 className="text-sm font-bold text-slate-200 tracking-wide group-hover:text-white transition-colors">
          {title}
        </h3>
        <p className="text-slate-400 text-xs sm:text-sm leading-relaxed font-normal">
          {description}
        </p>
      </div>
    </div>
  );
};

export default CreateInterview;