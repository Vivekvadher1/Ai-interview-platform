import { useEffect, useMemo, useState } from "react";

import { useNavigate, useParams } from "react-router-dom";

import {
  LuBrain,
  LuBadgeCheck,
  LuSparkles,
  LuTrendingUp,
  LuCircleCheckBig,
  
} from "react-icons/lu";

import { motion } from "framer-motion";

import { getInterviewResults } from "../../services/answerService";

import type { ResultData } from "../../types/result";

const InterviewResult = () => {
  const { id } = useParams();

  const navigate = useNavigate();

  const [results, setResults] = useState<ResultData | null>(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  // ---------------- FETCH RESULTS ----------------

  useEffect(() => {
    const fetchResults = async () => {
      try {
        if (!id) return;

        const data = await getInterviewResults(id);

        setResults(data);
      } catch (error: unknown) {
        console.log(error);

        if (error instanceof Error) {
          setError(error.message);
        } else {
          setError("Failed to load results");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, [id]);

  // ---------------- PERFORMANCE ----------------

  const performance = useMemo(() => {
    if (!results) return "Average";

    if (results.averageScore >= 8) {
      return "Excellent";
    }

    if (results.averageScore >= 6) {
      return "Good";
    }

    return "Needs Improvement";
  }, [results]);

  // ---------------- LOADING ----------------

  if (loading) {
    return (
      <div className="min-h-screen bg-[#020617] flex items-center justify-center text-white">
        Loading Results...
      </div>
    );
  }

  // ---------------- ERROR ----------------

  if (error) {
    return (
      <div className="min-h-screen bg-[#020617] flex items-center justify-center text-white">
        {error}
      </div>
    );
  }

  // ---------------- EMPTY ----------------

  if (!results) {
    return (
      <div className="min-h-screen bg-[#020617] flex items-center justify-center text-white">
        No results found.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#020617] text-white px-4 py-8">
      <div className="max-w-7xl mx-auto">
        {/* HERO */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="
            rounded-[32px]
            border border-white/10
            bg-slate-900/70
            backdrop-blur-2xl
            p-6 md:p-8
          "
        >
          <div className="flex flex-col xl:flex-row gap-8 xl:items-center xl:justify-between">
            {/* LEFT */}

            <div>
              <div
                className="
                  inline-flex
                  items-center
                  gap-2
                  px-4 py-2
                  rounded-full
                  bg-violet-500/10
                  border border-violet-500/20
                  text-violet-300
                  text-sm
                "
              >
                <LuBadgeCheck />
                AI Evaluation Complete
              </div>

              <h1 className="text-4xl md:text-5xl font-black mt-6">
                Interview Results
              </h1>

              <p className="text-slate-400 mt-4 max-w-2xl">
                Your interview performance was evaluated using AI.
              </p>

              <div className="flex flex-wrap gap-4 mt-6">
                <div
                  className="
                    px-4 py-2
                    rounded-xl
                    bg-emerald-500/10
                    border border-emerald-500/20
                    text-emerald-300
                    text-sm
                    font-semibold
                  "
                >
                  {performance}
                </div>

                <div
                  className="
                    px-4 py-2
                    rounded-xl
                    bg-violet-500/10
                    border border-violet-500/20
                    text-violet-300
                    text-sm
                    font-semibold
                  "
                >
                  Average: {results.averageScore}/10
                </div>
              </div>
            </div>

            {/* SCORE */}

            <div
              className="
                w-[200px]
                h-[200px]
                rounded-full
                bg-gradient-to-br
                from-violet-600
                to-fuchsia-600
                flex
                items-center
                justify-center
                mx-auto xl:mx-0
              "
            >
              <div
                className="
                  w-[170px]
                  h-[170px]
                  rounded-full
                  bg-[#020617]
                  flex
                  flex-col
                  items-center
                  justify-center
                "
              >
                <p className="text-slate-400 text-sm">
                  Final Score
                </p>

                <h2 className="text-5xl font-black mt-2">
                  {results.averageScore}
                </h2>

                <p className="text-slate-500 text-sm">
                  out of 10
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* STATS */}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-8">
          <StatCard
            title="Questions"
            value={results.totalQuestions}
            icon={<LuBrain />}
          />

          <StatCard
            title="Total Score"
            value={results.totalScore}
            icon={<LuTrendingUp />}
          />

          <StatCard
            title="Average"
            value={`${results.averageScore}/10`}
            icon={<LuSparkles />}
          />
        </div>

        {/* ANSWERS */}

        <div className="space-y-5 mt-10">
          {results.answers.map((item, index) => (
            <motion.div
              key={item._id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="
                rounded-[28px]
                border border-white/10
                bg-slate-900/70
                backdrop-blur-xl
                p-5
              "
            >
              {/* TOP */}

              <div className="flex flex-col lg:flex-row lg:justify-between gap-5">
                <div className="flex items-start gap-4">
                  <div
                    className="
                      w-12 h-12
                      rounded-2xl
                      bg-violet-500/10
                      border border-violet-500/20
                      flex items-center justify-center
                      shrink-0
                    "
                  >
                    <LuBrain className="text-violet-400 text-xl" />
                  </div>

                  <div>
                    <p className="text-violet-400 text-sm mb-2">
                      Question {index + 1}
                    </p>

                    <h2 className="text-lg md:text-xl font-bold leading-relaxed">
                      {item.question.question}
                    </h2>
                  </div>
                </div>

                {/* SCORE */}

                <div
                  className={`
                    px-5 py-4
                    rounded-2xl
                    text-center
                    min-w-[110px]
                    h-fit
                    ${
                      item.score >= 7
                        ? "bg-emerald-500/10 border border-emerald-500/20 text-emerald-300"
                        : "bg-amber-500/10 border border-amber-500/20 text-amber-300"
                    }
                  `}
                >
                  <p className="text-sm opacity-80">
                    Score
                  </p>

                  <h2 className="text-3xl font-black mt-1">
                    {item.score}
                    <span className="text-lg opacity-70">
                      /10
                    </span>
                  </h2>
                </div>
              </div>

              {/* ANSWER */}

              <div className="mt-6">
                <p className="text-sm text-slate-400 mb-2">
                  Your Answer
                </p>

                <div
                  className="
                    rounded-2xl
                    border border-slate-800
                    bg-slate-950/60
                    p-4
                    text-slate-200
                    leading-relaxed
                    max-h-[220px]
                    overflow-y-auto
                  "
                >
                  {item.answer}
                </div>
              </div>

              {/* FEEDBACK */}

              <div
                className="
                  mt-5
                  rounded-2xl
                  border border-violet-500/20
                  bg-violet-500/10
                  p-5
                "
              >
                <div className="flex items-center gap-3 mb-3">
                  <div
                    className="
                      w-9 h-9
                      rounded-xl
                      bg-violet-500/20
                      flex items-center justify-center
                    "
                  >
                    <LuCircleCheckBig className="text-violet-300" />
                  </div>

                  <h3 className="font-bold">
                    AI Feedback
                  </h3>
                </div>

                <p className="text-slate-200 leading-relaxed">
                  {item.feedback}
                </p>
              </div>

              {/* SKILLS */}

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-5">
                <SkillCard
                  title="Communication"
                  value={item.communication}
                />

                <SkillCard
                  title="Technical"
                  value={item.technicalKnowledge}
                />

                <SkillCard
                  title="Problem Solving"
                  value={item.problemSolving}
                />

                <SkillCard
                  title="Confidence"
                  value={item.confidence}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* BUTTONS */}

        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
          <button
            onClick={() => navigate("/dashboard")}
            className="
              px-6 py-3
              rounded-2xl
              border border-white/10
              bg-white/5
              hover:border-violet-500/30
              transition
            "
          >
            Back to Dashboard
          </button>

          <button
            onClick={() => navigate("/interview")}
            className="
              px-6 py-3
              rounded-2xl
              bg-gradient-to-r
              from-violet-600
              to-fuchsia-600
              hover:opacity-90
              transition
            "
          >
            Start New Interview
          </button>
        </div>
      </div>
    </div>
  );
};

// ---------------- STAT CARD ----------------

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
}

const StatCard = ({
  title,
  value,
  icon,
}: StatCardProps) => {
  return (
    <div
      className="
        rounded-[28px]
        border border-white/10
        bg-slate-900/70
        backdrop-blur-xl
        p-6
      "
    >
      <div
        className="
          w-12 h-12
          rounded-2xl
          bg-violet-500/10
          border border-violet-500/20
          flex items-center justify-center
          text-violet-400
          text-xl
          mb-5
        "
      >
        {icon}
      </div>

      <p className="text-slate-400">
        {title}
      </p>

      <h2 className="text-4xl font-black mt-3">
        {value}
      </h2>
    </div>
  );
};

// ---------------- SKILL CARD ----------------

interface SkillCardProps {
  title: string;
  value: number;
}

const SkillCard = ({
  title,
  value,
}: SkillCardProps) => {
  return (
    <div
      className="
        rounded-2xl
        border border-white/10
        bg-slate-950/60
        p-4
        text-center
      "
    >
      <p className="text-slate-400 text-sm">
        {title}
      </p>

      <h3 className="text-2xl font-black mt-2">
        {value}/10
      </h3>
    </div>
  );
};

export default InterviewResult;