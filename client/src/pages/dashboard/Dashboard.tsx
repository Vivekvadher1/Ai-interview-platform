import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { LuSparkles, LuPlus } from "react-icons/lu";
import { getInterviews } from "../../services/interviewService";
import InterviewCard from "../../components/interview/InterviewCard";
import Button from "../../components/ui/Button";
import DashboardStat from "../../components/ui/DashboardStat";
import { getAnalyticsOverview } from "../../services/analyticsService";

interface Interview {
  _id: string;
  role: string;
  difficulty: string;
  experience: number;
  technologies: string[];
  createdAt: string;
}

interface AnalyticsStats {
  totalInterviews: number;
  totalQuestions: number;
  averageScore: number;
  bestScore: number;
}

function Dashboard() {
  const [interviews, setInterviews] = useState<Interview[]>([]);
  const [stats, setStats] = useState<AnalyticsStats>({
    totalInterviews: 0,
    totalQuestions: 0,
    averageScore: 0,
    bestScore: 0,
  });
  const [loadingStats, setLoadingStats] = useState<boolean>(true);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [interviewsData, analyticsData] = await Promise.all([
          getInterviews(),
          getAnalyticsOverview()
        ]);
        setInterviews(interviewsData);
        setStats(analyticsData);

      } catch (error) {
        console.log(error);
      } finally {
        setLoadingStats(false);
      }
    };
    fetchDashboardData();
  }, []);

  return (
    <div className="relative space-y-6 sm:space-y-8 px-1 sm:px-0">
      {/* BACKGROUND GLOW */}
      <div className="absolute top-0 left-0 w-[200px] sm:w-[300px] h-[200px] sm:h-[300px] bg-violet-600/10 blur-[80px] sm:blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[200px] sm:w-[300px] h-[200px] sm:h-[300px] bg-fuchsia-500/10 blur-[80px] sm:blur-[120px] rounded-full pointer-events-none" />

      {/* PAGE HEADER */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 sm:gap-6"
      >
        <div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black bg-gradient-to-r from-white via-violet-200 to-fuchsia-300 bg-clip-text text-transparent tracking-tight">
            Dashboard
          </h1>
          <p className="text-slate-400 mt-1.5 sm:mt-3 text-sm sm:text-base md:text-lg">
            Track your AI interview preparation journey.
          </p>
        </div>

        <div className="w-full sm:w-auto">
          <Button
            label={
              <span className="flex items-center justify-center gap-2">
                <LuPlus className="text-base" /> Create Interview
              </span>
            }
            onClick={() => navigate("/interview")}
            className="!py-2.5 sm:!py-3 text-xs sm:text-sm"
          />
        </div>
      </motion.div>

      {/* STATS GRID */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.4 }}
        className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6"
      >
        <DashboardStat
          title="Total Interviews"
          // value={interviews.length.toString()}
          value={loadingStats ? "..." : stats.totalInterviews.toString()}
          icon="🎤"
        />
        <DashboardStat
          title="Questions Generated"
          // value={`${interviews.length * 5}+`}
          value={loadingStats ? "..." : `${stats.totalQuestions}`}
          icon="🤖"
        />
        <DashboardStat
          title="Average Score"
          value={loadingStats ? "..." : `${stats.averageScore}%`}
          icon="🚀" />
      </motion.div>

      {/* QUICK BANNER */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.4 }}
        className="relative overflow-hidden rounded-[24px] sm:rounded-[32px] border border-white/10 bg-gradient-to-br from-violet-600/15 via-slate-900 to-fuchsia-600/5 p-6 sm:p-8 backdrop-blur-2xl"
      >
        <div className="absolute top-0 right-0 w-[150px] sm:w-[220px] h-[150px] sm:h-[220px] bg-violet-500/15 blur-[60px] sm:blur-[100px] rounded-full pointer-events-none" />

        <div className="relative z-10 flex flex-col items-start">
          <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center text-xl sm:text-2xl shadow-lg shadow-violet-500/20 text-white">
            <LuSparkles />
          </div>

          <h2 className="text-2xl sm:text-3xl font-black mt-4 sm:mt-6 tracking-tight">
            AI Interview Practice
          </h2>

          <p className="text-slate-300 mt-2 sm:mt-3 text-xs sm:text-sm md:text-base max-w-2xl leading-relaxed">
            Generate personalized technical interview questions, coding rounds,
            and behavioral challenges powered by AI.
          </p>

          <div className="mt-6 sm:mt-8 w-full sm:w-auto">
            <button
              onClick={() => navigate("/interview")}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 rounded-xl sm:rounded-2xl bg-white hover:bg-slate-200 text-slate-900 text-xs sm:text-sm font-bold shadow-lg shadow-white/5 active:scale-[0.98] transition-all duration-200 cursor-pointer"
            >
              <LuPlus className="text-sm sm:text-base" />
              Start New Interview
            </button>
          </div>
        </div>
      </motion.div>

      {/* INTERVIEWS SECTION */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.4 }}
        className="space-y-4 sm:space-y-6"
      >
        <div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight">Recent Interviews</h2>
          <p className="text-slate-400 mt-0.5 sm:mt-1 text-xs sm:text-sm">
            Continue your preparation sessions.
          </p>
        </div>

        {/* EMPTY STATE */}
        {interviews.length === 0 ? (
          <div className="relative overflow-hidden rounded-[24px] sm:rounded-[32px] border border-white/10 bg-slate-900/40 backdrop-blur-2xl p-8 sm:p-14 text-center">
            <div className="absolute inset-0 bg-gradient-to-br from-violet-500/5 to-fuchsia-500/5 pointer-events-none" />

            <div className="relative z-10 flex flex-col items-center">
              <div className="w-16 h-16 sm:w-24 sm:h-24 rounded-2xl sm:rounded-[28px] bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center text-2xl sm:text-4xl shadow-2xl shadow-violet-500/20 select-none">
                🎤
              </div>

              <h2 className="text-2xl sm:text-4xl font-black mt-6 sm:mt-8 tracking-tight">No Interviews Yet</h2>

              <p className="text-slate-400 mt-2 sm:mt-4 max-w-md text-xs sm:text-sm md:text-base leading-relaxed">
                Start your first AI-powered mock interview and prepare with real-world technical questions.
              </p>

              <div className="mt-6 sm:mt-10 w-full sm:w-auto">
                <Button
                  label="Create New Interview"
                  onClick={() => navigate("/interview")}
                  className="!py-2.5 sm:!py-3 text-xs sm:text-sm"
                />
              </div>
            </div>
          </div>
        ) : (
          /* INTERVIEW CARDS GRID */
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
            {interviews.map((interview, index) => (
              <motion.div
                key={interview._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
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