import { useEffect, useState } from "react";

import { useNavigate, useParams } from "react-router-dom";

import { LuBrain, LuClock3, LuSparkles, LuCalendarDays } from "react-icons/lu";

import { getInterviewById, getInterviewQuestions } from "../../services/interviewService";

import { generateQuestions } from "../../services/aiService";

import type { Question } from "../../types/question";

import Button from "../../components/ui/Button";
import { showErrorToast, showSuccessToast } from "../../utils/toast";

interface Interview {
  _id: string;

  role: string;

  difficulty: string;

  experience: number;

  technologies: string[];

  createdAt: string;
}


const InterviewDetails = () => {
  const { id } = useParams();

  const navigate = useNavigate();

  const [interview, setInterview] = useState<Interview | null>(null);

  const [questions, setQuestions] = useState<Question[]>([]);

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchInterview = async () => {
      try {
        if (!id) return;

        // ----------- Interview --------------
        const interviewData = await getInterviewById(id);

        setInterview(interviewData);

        // ----------------- Existing Question -----------

        const existingQuestions =
          await getInterviewQuestions(id);

        setQuestions(existingQuestions);

      } catch (error) {
        console.log(error);
      }
    };

    fetchInterview();
  }, [id]);

  const handleGenerateQuestions = async () => {
    try {
      if (!id) return;

      setLoading(true);

      const data = await generateQuestions(id);

      setQuestions(data);

      showSuccessToast(
        "AI questions generated successfully ✨"
      )

    } catch (error) {
      console.log(error);

      showErrorToast(
        "Failed to generate questions"
      )

    } finally {
      setLoading(false);
    }
  };

  if (!interview) {
    return (
      <div className="flex items-center justify-center min-h-[70vh]">
        <div className="flex flex-col items-center gap-5">
          <div
            className="
              w-16 h-16

              rounded-3xl

              border border-violet-500/20

              bg-violet-500/10

              flex items-center justify-center

              animate-pulse
            "
          >
            <LuSparkles className="text-3xl text-violet-400" />
          </div>

          <p className="text-slate-400 text-lg">Loading Interview...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden pb-10">
      {/* BACKGROUND */}

      <div className="absolute inset-0 -z-10 bg-[#020617]" />

      {/* GLOW 1 */}

      <div
        className="
          absolute

          top-0
          left-0

          w-[420px]
          h-[420px]

          rounded-full

          bg-fuchsia-500/10

          blur-[140px]

          opacity-70
        "
      />

      {/* GLOW 2 */}

      <div
        className="
          absolute

          bottom-0
          right-0

          w-[450px]
          h-[450px]

          rounded-full

          bg-violet-500/10

          blur-[160px]

          opacity-70
        "
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6">
        {/* HERO */}

        <div
          className="
            relative
            isolate
            overflow-hidden

            rounded-[40px]

            border border-white/10

            bg-gradient-to-br
            from-slate-900/95
            via-[#07112b]
            to-slate-950

            backdrop-blur-2xl

            p-6
            md:p-10
            xl:p-12
            ring-1 ring-white/5
          "
          style={{
            clipPath: "inset(0 round 40px)",
          }}
        >
          {/* HERO GRADIENT */}

          <div
            className="
              absolute

              top-[-120px]
              right-[-60px]

              w-[320px]
              h-[320px]

              rounded-full

              bg-gradient-to-br
              from-violet-500/20
              to-fuchsia-500/20

              blur-[120px]
            "
          />

          {/* GRID */}

          <div
            className="
              relative z-10

              grid
              xl:grid-cols-[1fr_320px]

              gap-10
            "
          >
            {/* LEFT SIDE */}

            <div>
              {/* BADGE */}

              <div
                className="
                  inline-flex

                  items-center gap-2

                  px-5 py-3

                  rounded-full

                  border border-violet-500/20

                  bg-violet-500/10

                  text-violet-300

                  backdrop-blur-xl

                  shadow-lg
                  shadow-violet-500/10

                  animate-[pulse_4s_ease-in-out_infinite]
                "
              >
                <LuSparkles />

                <span className="font-medium">AI Powered Interview</span>
              </div>

              {/* TITLE */}

              <div className="mt-8">
                <h1
                  className="
                    text-5xl
                    md:text-6xl
                    xl:text-7xl

                    font-black

                    leading-[0.95]

                    tracking-tight
                  "
                >
                  <span className="text-white">{interview.role}</span>
                </h1>

                <p
                  className="
                    mt-6

                    max-w-2xl

                    text-slate-400

                    text-lg

                    leading-relaxed
                  "
                >
                  Personalized AI interview preparation with real-world
                  technical questions, smart evaluations, and role-focused
                  practice sessions.
                </p>
              </div>

              {/* TECH STACK */}

              <div className="mt-10">
                <p
                  className="
                    text-sm

                    uppercase

                    tracking-[0.25em]

                    text-slate-500

                    mb-5
                  "
                >
                  Technologies
                </p>

                <div className="flex flex-wrap gap-4">
                  {interview.technologies.map((tech, index) => (
                    <div
                      key={tech}
                      className="
                          group

                          relative

                          overflow-hidden

                          px-5 py-3

                          rounded-2xl

                          border border-white/10

                          bg-white/5

                          backdrop-blur-xl

                          hover:border-violet-500/30

                          transition-all duration-300

                          hover:-translate-y-1
                        "
                      style={{
                        animationDelay: `${index * 100}ms`,
                      }}
                    >
                      <div
                        className="
                            absolute inset-0

                            opacity-0
                            group-hover:opacity-100

                            transition-opacity duration-500

                            bg-gradient-to-r
                            from-violet-500/10
                            to-fuchsia-500/10
                          "
                      />

                      <span
                        className="
                            relative z-10

                            text-sm
                            font-medium

                            text-slate-200
                          "
                      >
                        {tech}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT SIDE */}

            <div
              className="
                flex
                xl:flex-col

                gap-5

                overflow-x-auto

                xl:overflow-visible
              "
            >
              <MiniCard
                icon={<LuBrain />}
                title="Difficulty"
                value={interview.difficulty}
              />

              <MiniCard
                icon={<LuClock3 />}
                title="Experience"
                value={`${interview.experience} Years`}
              />

              <MiniCard
                icon={<LuCalendarDays />}
                title="Created"
                value={new Date(interview.createdAt).toLocaleDateString()}
              />
            </div>
          </div>
        </div>

        {/* QUESTIONS SECTION */}

        <div className="mt-12">
          {/* HEADER */}

          <div
            className="
              flex
              flex-col
              lg:flex-row

              lg:items-center
              lg:justify-between

              gap-6

              mb-8
            "
          >
            <div>
              <h2
                className="
                  text-4xl

                  font-black

                  tracking-tight
                "
              >
                AI Questions
              </h2>

              <p className="text-slate-400 mt-3 text-lg">
                Generate intelligent interview questions tailored for this role.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              {/* GENERATE BUTTON */}
              <div className="w-full sm:w-[280px]">
                <Button
                  label={
                    loading
                      ? "Generating..."
                      : questions.length
                        ? "Regenerate Questions"
                        : "Generate Questions"
                  }
                  onClick={handleGenerateQuestions}
                  disabled={loading}
                />
              </div>

              {/* START INTERVIEW BUTTON */}
              {questions.length > 0 && (
                <button
                  onClick={() => navigate(`/interview/session/${id}`)}
                  className="
        px-6 py-3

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

        hover:scale-[1.02]

        active:scale-[0.98]
      "
                >
                  Start Interview
                </button>
              )}
            </div>
          </div>

          {/* EMPTY STATE */}

          {!questions.length && (
            <div
              className="
                relative

                overflow-hidden

                rounded-[32px]

                border border-dashed border-white/10

                bg-white/[0.03]

                p-10
                md:p-16

                text-center
              "
            >
              <div
                className="
                  absolute

                  top-0 left-1/2

                  -translate-x-1/2

                  w-[260px]
                  h-[260px]

                  bg-violet-500/10

                  blur-[120px]
                "
              />

              <div className="relative z-10">
                <div
                  className="
                    w-24 h-24

                    mx-auto

                    rounded-[30px]

                    bg-gradient-to-br
                    from-violet-500
                    to-fuchsia-500

                    flex items-center justify-center

                    text-5xl

                    shadow-2xl
                    shadow-violet-500/20

                    animate-bounce
                  "
                >
                  🤖
                </div>

                <h3
                  className="
                    text-3xl

                    font-black

                    mt-8
                    mb-4
                  "
                >
                  No Questions Generated
                </h3>

                <p
                  className="
                    max-w-2xl

                    mx-auto

                    text-slate-400

                    leading-relaxed
                    text-lg
                  "
                >
                  Generate personalized AI interview questions based on your
                  selected role, experience level, and technologies.
                </p>
              </div>
            </div>
          )}

          {/* QUESTIONS */}

          <div className="space-y-5">
            {questions.map((question, index) => (
              <div
                key={question._id}
                className="
                    group

                    relative

                    overflow-hidden

                    rounded-[32px]

                    border border-white/10

                    bg-gradient-to-br
                    from-slate-900/90
                    to-slate-950

                    backdrop-blur-2xl

                    p-6
                    md:p-7

                    transition-all duration-500

                    hover:border-violet-500/30
                    hover:-translate-y-1
                    hover:shadow-[0_20px_60px_rgba(139,92,246,0.15)]
                  "
              >
                {/* HOVER GLOW */}

                <div
                  className="
                      absolute

                      top-0
                      right-0

                      w-40 h-40

                      rounded-full

                      bg-violet-500/10

                      blur-3xl

                      opacity-0

                      group-hover:opacity-100

                      transition-all duration-500
                    "
                />

                <div
                  className="
                      relative z-10

                      flex items-start gap-5
                    "
                >
                  {/* NUMBER */}

                  <div
                    className="
                        w-14 h-14

                        shrink-0

                        rounded-2xl

                        bg-gradient-to-br
                        from-violet-600
                        via-fuchsia-500
                        to-pink-500

                        flex items-center justify-center

                        text-lg
                        font-black

                        shadow-xl
                        shadow-violet-500/20
                      "
                  >
                    {index + 1}
                  </div>

                  {/* CONTENT */}

                  <div className="flex-1">
                    <p
                      className="
                          text-lg
                          md:text-xl

                          leading-relaxed

                          text-slate-100
                        "
                    >
                      {question.question}
                    </p>

                    <div className="mt-6">
                      <span
                        className="
                            inline-flex

                            items-center gap-2

                            px-4 py-2

                            rounded-full

                            bg-violet-500/10

                            border border-violet-500/20

                            text-violet-300

                            text-sm
                            font-medium
                          "
                      >
                        <LuSparkles />

                        {question.type}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

interface MiniCardProps {
  icon: React.ReactNode;

  title: string;

  value: string;
}

const MiniCard = ({ icon, title, value }: MiniCardProps) => {
  return (
    <div
      className="
        group

        relative

        overflow-hidden

        min-w-[240px]
        xl:min-w-full

        rounded-[28px]

        border border-white/10

        bg-white/[0.04]

        backdrop-blur-xl

        p-6

        transition-all duration-300

        hover:border-violet-500/30
        hover:-translate-y-1
      "
    >
      <div
        className="
          absolute

          inset-0

          opacity-0

          group-hover:opacity-100

          transition-opacity duration-500

          bg-gradient-to-br
          from-violet-500/10
          to-fuchsia-500/10
        "
      />

      <div className="relative z-10">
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

        <p className="text-slate-400 text-sm">{title}</p>

        <h3
          className="
            text-2xl

            font-black

            mt-2
          "
        >
          {value}
        </h3>
      </div>
    </div>
  );
};

export default InterviewDetails;
