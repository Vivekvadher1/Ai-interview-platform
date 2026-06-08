import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  LuBriefcase,
  LuBrain,
  LuSparkles,
  LuCodesandbox,
  LuArrowRight,
} from "react-icons/lu";

import { createInterview } from "../../services/interviewService";
import Button from "../../components/ui/Button";
import { showErrorToast, showSuccessToast } from "../../utils/toast";
import { CreateInterviewStyles } from "../../styles/InterviewStyles";

const CreateInterview = () => {
  const [role, setRole] = useState("");
  const [experience, setExperience] = useState<number | "">("");
  const [difficulty, setDifficulty] = useState("Medium");
  const [technologies, setTechnologies] = useState("");
  const [loading, setLoading] = useState(false);
  const [questionCount, setQuestionCount] = useState(10);
  const navigate = useNavigate();

  const handleCreateInterview = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      if (!role.trim()) {
        showErrorToast("Please enter target role");
        return;
      }

      if (!technologies.trim()) {
        showErrorToast("Please enter technologies");
        return;
      }

      if (experience === "") {
        showErrorToast("Please enter experience");
        return;
      }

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
        questionCount,
      });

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
    <div className={CreateInterviewStyles.container}>
      {/* Background Soft Gradients that blend into your main frame */}
      <div className={CreateInterviewStyles.glowLeft} />
      <div className={CreateInterviewStyles.glowRight} />

      <div className={CreateInterviewStyles.wrapper}>
        {/* HEADER */}
        <header className="space-y-2">
          <div className={CreateInterviewStyles.badge}>
            <LuSparkles className="text-violet-400" />
            <span>AI Playground v2.0</span>
          </div>
          <h1 className={CreateInterviewStyles.heading}>
            Create Your{" "}
            <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
              Dream Interview
            </span>
          </h1>
          <p className={CreateInterviewStyles.description}>
            Configure your stack, specify your depth, and let our generative
            engine curate a tailored evaluation setup.
          </p>
        </header>

        {/* UNIFIED INTERFACE GRID */}
        <div className={CreateInterviewStyles.mainGrid}>
          {/* LEFT: INTEGRATED CONFIGURATION FORM */}
          <form
            onSubmit={handleCreateInterview}
            className={CreateInterviewStyles.formContainer}
          >
            {/* Row Grid for Role and Experience */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className={CreateInterviewStyles.label}>
                  <LuBriefcase className="text-violet-400 text-base" />
                  Target Role
                </label>
                <input
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  required
                  type="text"
                  placeholder="Desired Role"
                  className={CreateInterviewStyles.input}
                />
              </div>

              <div>
                <label className={CreateInterviewStyles.label}>
                  <LuBrain className="text-fuchsia-400 text-base" />
                  Experience (Years)
                </label>
                <input
                  value={experience}
                  onChange={(e) =>
                    setExperience(
                      e.target.value === "" ? "" : Number(e.target.value),
                    )
                  }
                  required
                  type="number"
                  min={0}
                  placeholder="e.g. 3"
                  className={CreateInterviewStyles.input}
                />
              </div>
            </div>

            {/* INTERVIEW DIFFICULTY */}
            <div>
              <label className={CreateInterviewStyles.label}>
                Assessment Complexity
              </label>
              <div className={CreateInterviewStyles.difficultyGrid}>
                {["Easy", "Medium", "Hard"].map((level) => (
                  <button
                    key={level}
                    type="button"
                    onClick={() => setDifficulty(level)}
                    className={CreateInterviewStyles.difficultyBtn(
                      difficulty === level,
                    )}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>

            {/* TECH STACK KEYWORDS */}
            <div>
              <label className={CreateInterviewStyles.label}>
                <LuCodesandbox className="text-pink-400 text-base" /> Core
                Technologies
              </label>
              <input
                value={technologies}
                onChange={(e) => setTechnologies(e.target.value)}
                required
                type="text"
                placeholder="React, Next.js, TailwindCSS, TypeScript"
                className={CreateInterviewStyles.input}
              />
              <p className="text-xs text-slate-500 mt-2.5 ml-1 italic">
                Provide parameters separated via commas for optimal parsing.
              </p>
            </div>

            <div>
              <label className={CreateInterviewStyles.label}>
                Interview Length
              </label>
              <div className="grid grid-cols-3 gap-3">
                {[5, 10, 15].map((count) => (
                  <button
                    key={count}
                    type="button"
                    onClick={() => setQuestionCount(count)}
                    className={` rounded-xl py-3 text-sm font-semibold transition-all
                        ${questionCount === count
                        ? "bg-violet-600 text-white"
                        : "bg-white/[0.03] text-slate-400"
                      }
                          `}
                  >
                    {count} Questions
                  </button>
                ))}
              </div>
            </div>

            {/* ACTION SUBMIT BUTTON */}
            <div className="pt-4">
              <Button
                type="submit"
                disabled={loading}
                label={
                  <span className="flex items-center justify-center gap-2">
                    {loading
                      ? "Constructing Workspace..."
                      : "Generate Interview Simulation"}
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
