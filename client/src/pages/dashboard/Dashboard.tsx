import { useEffect, useState } from "react";

import { motion } from "framer-motion";

import { useNavigate } from "react-router-dom";

import { LuSparkles, LuPlus } from "react-icons/lu";

import { getInterviews } from "../../services/interviewService";

import InterviewCard from "../../components/interview/InterviewCard";

import Button from "../../components/ui/Button";

import DashboardStat from "../../components/ui/DashboardStat";

interface Interview {
  _id: string;

  role: string;

  difficulty: string;

  experience: number;

  technologies: string[];

  createdAt: string;
}

function Dashboard() {
  const [interviews, setInterviews] = useState<Interview[]>([]);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchInterviews = async () => {
      try {
        const data = await getInterviews();

        setInterviews(data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchInterviews();
  }, []);

  return (
    <div className="relative space-y-8">
      {/* BACKGROUND GLOW */}

      <div className="absolute top-0 left-0 w-[300px] h-[300px] bg-violet-600/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-fuchsia-500/10 blur-[120px] rounded-full pointer-events-none" />

      {/* PAGE HEADER */}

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
          duration: 0.5,
        }}
        className="
          flex flex-col
          lg:flex-row
          lg:items-center
          lg:justify-between

          gap-6
        "
      >
        <div>
          <h1
            className="
              text-4xl
              md:text-5xl

              font-black

              bg-gradient-to-r
              from-white
              via-violet-200
              to-fuchsia-300

              bg-clip-text
              text-transparent
            "
          >
            Dashboard
          </h1>

          <p className="text-slate-400 mt-3 text-lg">
            Track your AI interview preparation journey.
          </p>
        </div>

        <div className="w-full sm:w-auto">
          <Button
            label="+ Create Interview"
            onClick={() => navigate("/interview")}
          />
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
          duration: 0.5,
        }}
        className="
          grid
          grid-cols-1
          md:grid-cols-2
          xl:grid-cols-3

          gap-6
        "
      >
        <DashboardStat
          title="Total Interviews"
          value={interviews.length.toString()}
          icon="🎤"
        />

        <DashboardStat
          title="Questions Generated"
          value={`${interviews.length * 5}+`}
          icon="🤖"
        />

        <DashboardStat title="Success Rate" value="92%" icon="🚀" />
      </motion.div>

      {/* QUICK BANNER */}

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
          delay: 0.2,
          duration: 0.5,
        }}
        className="
          relative

          overflow-hidden

          rounded-[32px]

          border border-white/10

          bg-gradient-to-br
          from-violet-600/20
          via-slate-900
          to-fuchsia-600/10

          p-8

          backdrop-blur-2xl
        "
      >
        {/* GLOW */}

        <div className="absolute top-0 right-0 w-[220px] h-[220px] bg-violet-500/20 blur-[100px] rounded-full" />

        <div className="relative z-10">
          <div
            className="
              w-14 h-14

              rounded-2xl

              bg-gradient-to-br
              from-violet-500
              to-fuchsia-500

              flex items-center justify-center

              text-2xl

              shadow-lg shadow-violet-500/20
            "
          >
            <LuSparkles />
          </div>

          <h2 className="text-3xl font-black mt-6">AI Interview Practice</h2>

          <p className="text-slate-300 mt-3 max-w-2xl leading-relaxed">
            Generate personalized technical interview questions, coding rounds,
            and behavioral challenges powered by AI.
          </p>

          <div className="mt-8">
            <button
              onClick={() => navigate("/interview")}
              className="
                inline-flex items-center gap-2

                px-6 py-3

                rounded-2xl

                bg-white
                hover:bg-slate-200

                text-slate-900
                font-semibold

                transition-all duration-300
              "
            >
              <LuPlus />
              Start New Interview
            </button>
          </div>
        </div>
      </motion.div>

      {/* INTERVIEWS */}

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
          delay: 0.3,
          duration: 0.5,
        }}
        className="space-y-6"
      >
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">Recent Interviews</h2>

            <p className="text-slate-400 mt-1">
              Continue your preparation sessions.
            </p>
          </div>
        </div>

        {/* EMPTY STATE */}

        {interviews.length === 0 ? (
          <div
            className="
              relative

              overflow-hidden

              rounded-[32px]

              border border-white/10

              bg-slate-900/60

              backdrop-blur-2xl

              p-14

              text-center
            "
          >
            {/* GLOW */}

            <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 to-fuchsia-500/10" />

            <div className="relative z-10 flex flex-col items-center">
              <div
                className="
                  w-24 h-24

                  rounded-[28px]

                  bg-gradient-to-br
                  from-violet-500
                  to-fuchsia-500

                  flex items-center justify-center

                  text-4xl

                  shadow-2xl shadow-violet-500/20
                "
              >
                🎤
              </div>

              <h2 className="text-4xl font-black mt-8">No Interviews Yet</h2>

              <p className="text-slate-400 mt-4 max-w-lg leading-relaxed text-lg">
                Start your first AI-powered mock interview and prepare with
                real-world technical questions.
              </p>

              <div className="mt-10 w-full sm:w-auto">
                <Button
                  label="Create New Interview"
                  onClick={() => navigate("/interview")}
                />
              </div>
            </div>
          </div>
        ) : (
          <div
            className="
              grid
              grid-cols-1
              md:grid-cols-2
              xl:grid-cols-3

              gap-6
            "
          >
            {interviews.map((interview, index) => (
              <motion.div
                key={interview._id}
                initial={{
                  opacity: 0,
                  y: 30,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  delay: index * 0.08,
                }}
              >
                <InterviewCard
                  id={interview._id}
                  role={interview.role}
                  difficulty={interview.difficulty}
                  experience={interview.experience}
                  technologies={interview.technologies}
                  createdAt={interview.createdAt}
                />
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
}

export default Dashboard;
