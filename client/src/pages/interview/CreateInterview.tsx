import { useState } from "react";

import { useNavigate } from "react-router-dom";

import {
  LuBriefcase,
  LuBrain,
  LuSparkles,
  LuCodesandbox,
} from "react-icons/lu";

import { createInterview } from "../../services/interviewService";

import Button from "../../components/ui/Button";
import { showErrorToast, showSuccessToast } from "../../utils/toast";

const CreateInterview = () => {
  const [role, setRole] = useState("");

  const [experience, setExperience] = useState(0);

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

      await createInterview({
        role,
        experience,
        difficulty,
        technologies: techArray,
      });

      showSuccessToast(
        "Interview created successfully 🚀"
      )

      navigate("/dashboard");

    } catch (error) {
      console.log(error);

      showErrorToast(
        "Failed to create interview"
      );
      
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* BACKGROUND GLOW */}

      <div className="absolute top-[-150px] left-[-150px] w-[350px] h-[350px] bg-violet-600/20 blur-[140px] rounded-full" />

      <div className="absolute bottom-[-150px] right-[-150px] w-[350px] h-[350px] bg-fuchsia-500/20 blur-[140px] rounded-full" />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* HEADER */}

        <div className="mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-violet-500/20 bg-violet-500/10 text-violet-300 text-sm mb-6">
            <LuSparkles />
            AI Interview Generator
          </div>

          <h1 className="text-4xl md:text-5xl font-black leading-tight">
            Create Your
            <span className="block bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
              Dream Interview
            </span>
          </h1>

          <p className="text-slate-400 mt-5 text-lg max-w-2xl leading-relaxed">
            Generate personalized AI-powered technical interviews tailored to
            your role, experience, and tech stack.
          </p>
        </div>

        {/* MAIN GRID */}

        <div className="grid lg:grid-cols-[1fr_320px] gap-8 items-start">
          {/* FORM CARD */}

          <div
            className="
              relative

              overflow-hidden

              rounded-[32px]

              border border-white/10

              bg-slate-900/70

              backdrop-blur-2xl

              p-6 md:p-8

              shadow-[0_20px_80px_rgba(0,0,0,0.35)]
            "
          >
            {/* FORM GLOW */}

            <div className="absolute top-0 right-0 w-56 h-56 bg-violet-500/10 blur-3xl rounded-full" />

            <form
              onSubmit={handleCreateInterview}
              className="relative z-10 space-y-7"
            >
              {/* ROLE */}

              <div>
                <label className="flex items-center gap-2 mb-3 text-sm font-medium text-slate-300">
                  <LuBriefcase />
                  Target Role
                </label>

                <input
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  required
                  type="text"
                  placeholder="Frontend Developer"
                  className="
                    w-full

                    px-5 py-4

                    rounded-2xl

                    bg-white/5

                    border border-white/10

                    outline-none

                    text-white

                    placeholder:text-slate-500

                    focus:border-violet-500/50
                    focus:bg-white/[0.07]

                    transition-all
                  "
                />
              </div>

              {/* EXPERIENCE */}

              <div>
                <label className="flex items-center gap-2 mb-3 text-sm font-medium text-slate-300">
                  <LuBrain />
                  Experience Level
                </label>

                <input
                  value={experience}
                  onChange={(e) => setExperience(Number(e.target.value))}
                  required
                  type="number"
                  min={0}
                  placeholder="2"
                  className="
                    w-full

                    px-5 py-4

                    rounded-2xl

                    bg-white/5

                    border border-white/10

                    outline-none

                    text-white

                    focus:border-violet-500/50
                    focus:bg-white/[0.07]

                    transition-all
                  "
                />
              </div>

              {/* DIFFICULTY */}

              <div>
                <label className="block mb-3 text-sm font-medium text-slate-300">
                  Interview Difficulty
                </label>

                <div className="grid grid-cols-3 gap-3">
                  {["Easy", "Medium", "Hard"].map((level) => (
                    <button
                      key={level}
                      type="button"
                      onClick={() => setDifficulty(level)}
                      className={`
                          py-4 rounded-2xl font-medium transition-all

                          ${difficulty === level
                          ? `
                                bg-gradient-to-r
                                from-violet-600
                                to-fuchsia-600

                                text-white

                                shadow-lg shadow-violet-500/20
                              `
                          : `
                                bg-white/5
                                border border-white/10
                                text-slate-400

                                hover:bg-white/10
                              `
                        }
                        `}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>

              {/* TECH STACK */}

              <div>
                <label className="flex items-center gap-2 mb-3 text-sm font-medium text-slate-300">
                  <LuCodesandbox />
                  Technologies
                </label>

                <input
                  value={technologies}
                  onChange={(e) => setTechnologies(e.target.value)}
                  required
                  type="text"
                  placeholder="React, Node.js, TypeScript"
                  className="
                    w-full

                    px-5 py-4

                    rounded-2xl

                    bg-white/5

                    border border-white/10

                    outline-none

                    text-white

                    placeholder:text-slate-500

                    focus:border-violet-500/50
                    focus:bg-white/[0.07]

                    transition-all
                  "
                />

                <p className="text-xs text-slate-500 mt-3">
                  Separate technologies using commas
                </p>
              </div>

              {/* BUTTON */}

              <div className="pt-2">
                <Button
                  type="submit"
                  disabled={loading}
                  label={loading ? "Creating Interview..." : "Create Interview"}
                />
              </div>
            </form>
          </div>

          {/* SIDE PANEL */}

          <div className="space-y-5">
            <InfoCard
              emoji="🤖"
              title="AI Generated Questions"
              description="Dynamic technical questions based on your stack."
            />

            <InfoCard
              emoji="⚡"
              title="Instant Interview Setup"
              description="Create personalized interviews within seconds."
            />

            <InfoCard
              emoji="📈"
              title="Track Progress"
              description="Improve interview confidence with consistent practice."
            />
          </div>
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
    <div
      className="
        group

        rounded-3xl

        border border-white/10

        bg-slate-900/60

        backdrop-blur-2xl

        p-6

        transition-all duration-300

        hover:-translate-y-1
        hover:border-violet-500/30
      "
    >
      <div className="text-4xl mb-5">{emoji}</div>

      <h3 className="text-lg font-bold mb-3">{title}</h3>

      <p className="text-slate-400 leading-relaxed text-sm">{description}</p>
    </div>
  );
};

export default CreateInterview;
