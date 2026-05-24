import { useEffect, useMemo, useState } from "react";

import { useNavigate, useParams } from "react-router-dom";

import {
  LuBrain,
  LuBadgeCheck,
  LuSparkles,
  LuTrendingUp,
  LuCircleCheckBig,
  LuCircleX,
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

  // ---------------- PERFORMANCE LABEL ----------------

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
        <div className="flex flex-col items-center gap-5">
          <div
            className="
              w-16 h-16
              rounded-3xl
              bg-violet-500/10
              border border-violet-500/20
              flex items-center justify-center
              animate-pulse
            "
          >
            <LuSparkles className="text-3xl text-violet-400" />
          </div>

          <p className="text-slate-400 text-lg">
            Loading Results...
          </p>
        </div>
      </div>
    );
  }

  // ---------------- ERROR ----------------

  if (error) {
    return (
      <div className="min-h-screen bg-[#020617] flex items-center justify-center px-4">
        <div
          className="
            max-w-lg
            w-full

            rounded-[32px]

            border border-red-500/20

            bg-red-500/10

            p-10

            text-center
          "
        >
          <LuCircleX className="mx-auto text-5xl text-red-400" />

          <h2 className="text-3xl font-black mt-6 text-white">
            Failed to Load
          </h2>

          <p className="text-slate-300 mt-4">
            {error}
          </p>
        </div>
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
    <div className="relative min-h-screen overflow-hidden bg-[#020617] text-white px-4 py-10">
      {/* BACKGROUND GLOW */}

      <div
        className="
          absolute
          top-0
          left-0

          w-[420px]
          h-[420px]

          rounded-full

          bg-violet-600/10

          blur-[140px]
        "
      />

      <div
        className="
          absolute
          bottom-0
          right-0

          w-[420px]
          h-[420px]

          rounded-full

          bg-fuchsia-600/10

          blur-[140px]
        "
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* HERO */}

        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.5,
          }}
          className="
            relative

            overflow-hidden

            rounded-[40px]

            border border-white/10

            bg-gradient-to-br
            from-slate-900/95
            via-[#07112b]
            to-slate-950

            p-8
            md:p-10
            xl:p-12

            backdrop-blur-2xl
          "
        >
          {/* GLOW */}

          <div
            className="
              absolute
              top-[-100px]
              right-[-50px]

              w-[320px]
              h-[320px]

              rounded-full

              bg-gradient-to-br
              from-violet-500/20
              to-fuchsia-500/20

              blur-[120px]
            "
          />

          <div
            className="
              relative z-10

              flex
              flex-col
              xl:flex-row

              xl:items-center
              xl:justify-between

              gap-10
            "
          >
            {/* LEFT */}

            <div>
              <div
                className="
                  inline-flex
                  items-center
                  gap-2

                  px-5 py-3

                  rounded-full

                  border border-violet-500/20

                  bg-violet-500/10

                  text-violet-300
                "
              >
                <LuBadgeCheck />

                AI Evaluation Complete
              </div>

              <h1
                className="
                  text-5xl
                  md:text-6xl

                  font-black

                  leading-[0.95]

                  mt-8
                "
              >
                Interview
                <br />

                Results
              </h1>

              <p className="text-slate-400 text-lg mt-6 max-w-2xl leading-relaxed">
                Your interview answers were analyzed using AI-powered
                evaluation. Review your strengths, weaknesses, and
                detailed feedback below.
              </p>

              {/* PERFORMANCE */}

              <div className="mt-8 flex flex-wrap gap-4">
                <div
                  className="
                    px-5 py-3

                    rounded-2xl

                    bg-emerald-500/10

                    border border-emerald-500/20

                    text-emerald-300

                    font-semibold
                  "
                >
                  Performance: {performance}
                </div>

                <div
                  className="
                    px-5 py-3

                    rounded-2xl

                    bg-violet-500/10

                    border border-violet-500/20

                    text-violet-300

                    font-semibold
                  "
                >
                  Average Score: {results.averageScore}/10
                </div>
              </div>
            </div>

            {/* SCORE ORB */}

            <div
              className="
                relative

                w-[260px]
                h-[260px]

                mx-auto
                xl:mx-0

                rounded-full

                bg-gradient-to-br
                from-violet-600
                via-fuchsia-500
                to-pink-500

                flex flex-col items-center justify-center

                shadow-[0_0_80px_rgba(168,85,247,0.35)]
              "
            >
              <div
                className="
                  absolute
                  inset-[14px]

                  rounded-full

                  bg-[#020617]

                  border border-white/10
                "
              />

              <div className="relative z-10 text-center">
                <p className="text-slate-400">
                  Final Score
                </p>

                <h2 className="text-7xl font-black mt-2">
                  {results.averageScore}
                </h2>

                <p className="text-slate-500 mt-2">
                  out of 10
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* STATS */}

        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 0.1,
          }}
          className="
            grid
            grid-cols-1
            md:grid-cols-3

            gap-6

            mt-10
          "
        >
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
        </motion.div>

        {/* ANSWERS */}

        <div className="space-y-7 mt-12">
          {results.answers.map((item, index) => (
            <motion.div
              key={item._id}
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: index * 0.08,
              }}
              className="
                relative

                overflow-hidden

                rounded-[34px]

                border border-white/10

                bg-slate-900/70

                backdrop-blur-2xl

                p-6
                md:p-8
              "
            >
              {/* GLOW */}

              <div
                className="
                  absolute
                  top-0
                  right-0

                  w-40 h-40

                  rounded-full

                  bg-violet-500/10

                  blur-3xl
                "
              />

              <div className="relative z-10">
                {/* TOP */}

                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
                  {/* QUESTION */}

                  <div className="flex items-start gap-4">
                    <div
                      className="
                        w-14 h-14

                        rounded-2xl

                        bg-violet-500/10

                        border border-violet-500/20

                        flex items-center justify-center

                        shrink-0
                      "
                    >
                      <LuBrain className="text-2xl text-violet-400" />
                    </div>

                    <div>
                      <p className="text-sm text-violet-400 mb-2">
                        Question {index + 1}
                      </p>

                      <h2 className="text-2xl font-bold leading-relaxed">
                        {item.question.question}
                      </h2>
                    </div>
                  </div>

                  {/* SCORE */}

                  <div
                    className={`
                      px-6 py-4

                      rounded-2xl

                      border

                      min-w-[130px]

                      text-center

                      ${item.score >= 7
                        ? `
                            border-emerald-500/20
                            bg-emerald-500/10
                            text-emerald-300
                          `
                        : `
                            border-amber-500/20
                            bg-amber-500/10
                            text-amber-300
                          `
                      }
                    `}
                  >
                    <p className="text-sm opacity-80">
                      Score
                    </p>

                    <h2 className="text-4xl font-black mt-2">
                      {item.score}
                      <span className="text-xl opacity-70">
                        /10
                      </span>
                    </h2>
                  </div>
                </div>

                {/* ANSWER */}

                <div className="mt-8">
                  <p className="text-sm text-slate-400 mb-3">
                    Your Answer
                  </p>

                  <div
                    className="
                      rounded-3xl

                      border border-slate-800

                      bg-slate-950/60

                      p-6

                      leading-relaxed

                      text-slate-200
                    "
                  >
                    {item.answer}
                  </div>
                </div>

                {/* FEEDBACK */}

                <div
                  className="
                    mt-6

                    rounded-3xl

                    border border-violet-500/20

                    bg-violet-500/10

                    p-6
                  "
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className="
                        w-10 h-10

                        rounded-xl

                        bg-violet-500/20

                        flex items-center justify-center
                      "
                    >
                      <LuCircleCheckBig className="text-violet-300" />
                    </div>

                    <h3 className="font-bold text-lg">
                      AI Feedback
                    </h3>
                  </div>

                  <p className="text-slate-200 leading-relaxed">
                    {item.feedback}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* FOOTER ACTIONS */}

        <div className="mt-12 flex flex-col sm:flex-row gap-5 justify-center">
          <button
            onClick={() => navigate("/dashboard")}
            className="
              px-8 py-4

              rounded-2xl

              bg-white/5

              border border-white/10

              hover:border-violet-500/30

              transition-all duration-300

              font-semibold
            "
          >
            Back to Dashboard
          </button>

          <button
            onClick={() => navigate("/interview")}
            className="
              px-8 py-4

              rounded-2xl

              bg-gradient-to-r
              from-violet-600
              to-fuchsia-600

              hover:from-violet-500
              hover:to-fuchsia-500

              transition-all duration-300

              font-semibold

              shadow-xl
              shadow-violet-500/20
            "
          >
            Start New Interview
          </button>
        </div>
      </div>
    </div>
  );
};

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
        relative

        overflow-hidden

        rounded-[32px]

        border border-white/10

        bg-slate-900/70

        backdrop-blur-2xl

        p-7

        transition-all duration-300

        hover:border-violet-500/30
        hover:-translate-y-1
      "
    >
      <div
        className="
          absolute
          top-0
          right-0

          w-32 h-32

          rounded-full

          bg-violet-500/10

          blur-3xl
        "
      />

      <div className="relative z-10">
        <div
          className="
            w-14 h-14

            rounded-2xl

            bg-violet-500/10

            border border-violet-500/20

            flex items-center justify-center

            text-violet-400
            text-2xl

            mb-6
          "
        >
          {icon}
        </div>

        <p className="text-slate-400">
          {title}
        </p>

        <h2 className="text-5xl font-black mt-4">
          {value}
        </h2>
      </div>
    </div>
  );
};

export default InterviewResult;