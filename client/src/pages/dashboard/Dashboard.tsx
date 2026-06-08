import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { LuSparkles, LuPlus, LuChevronLeft, LuChevronRight } from "react-icons/lu";
import { getInterviews, deleteInterview } from "../../services/interviewService";
import InterviewCard from "../../components/interview/InterviewCard";
import Button from "../../components/ui/Button";
import DashboardStat from "../../components/ui/DashboardStat";
import { getAnalyticsOverview } from "../../services/analyticsService";
import { dashboardStyles } from "../../styles/DashboardStyles";

// ---------------- INTERFACES ----------------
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
  const [loadingInterviews, setLoadingInterviews] = useState<boolean>(true);

  // Pagination Controller States
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);
  const LIMIT = 6;

  const [interviewToDelete, setInterviewToDelete] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [refreshTrigger, setRefreshTrigger] = useState<number>(0);

  const navigate = useNavigate();

  // Effect 1: Core Dashboard Analytical Aggregations
  useEffect(() => {
    const fetchStatsData = async () => {
      try {
        setLoadingStats(true);
        const analyticsData = await getAnalyticsOverview();
        setStats(analyticsData);
      } catch (error) {
        console.error("Failed to load analytics stats:", error);
      } finally {
        setLoadingStats(false);
      }
    };
    fetchStatsData();
  }, [refreshTrigger]);

  // Effect 2: Paginated Grid Data Collections
  useEffect(() => {
    const fetchPaginatedInterviews = async () => {
      try {
        setLoadingInterviews(true);
        const dynamicPayload = await getInterviews(currentPage, LIMIT);
        setInterviews(dynamicPayload.interviews || []);
        setTotalPages(dynamicPayload.totalPages || 1);
      } catch (error) {
        console.error("Failed to load paginated interviews:", error);
      } finally {
        setLoadingInterviews(false);
      }
    };
    fetchPaginatedInterviews();
  }, [currentPage, refreshTrigger]);

  const initiateDeleteRequest = (id: string) => {
    setInterviewToDelete(id);
  };

  const handleConfirmDelete = async () => {
    if (!interviewToDelete) return;
    try {
      await deleteInterview(interviewToDelete);
      if (interviews.length === 1 && currentPage > 1) {
        setCurrentPage((prev) => prev - 1);
      }
      setRefreshTrigger((prev) => prev + 1);
    } catch (error) {
      console.error("Error attempting to delete interview record:", error);
      setErrorMessage("Failed to delete the interview. Please try again.");
      setTimeout(() => setErrorMessage(null), 5000);
    } finally {
      setInterviewToDelete(null);
    }
  };

  return (
    <div className={dashboardStyles.layoutContainer}>
      {/* BACKGROUND GRAPHIC ACCENTS */}
      <div className={dashboardStyles.glowTopLeft} />
      <div className={dashboardStyles.glowBottomRight} />

      {/* GLOBAL APPLICATION HEADER CONTAINER */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className={dashboardStyles.headerGroup}
      >
        <div>
          <h1 className={dashboardStyles.pageHeading}>Dashboard</h1>
          <p className={dashboardStyles.pageSubheading}>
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

      {/* STATS ANALYTICAL METRICS GRID */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.4 }}
        className={dashboardStyles.statsGrid}
      >
        <DashboardStat
          title="Total Interviews"
          value={loadingStats ? "..." : stats.totalInterviews.toString()}
          icon="🎤"
        />
        <DashboardStat
          title="Questions Generated"
          value={loadingStats ? "..." : `${stats.totalQuestions}`}
          icon="🤖"
        />
        <DashboardStat
          title="Average Score"
          value={loadingStats ? "..." : `${stats.averageScore}%`}
          icon="🚀"
        />
      </motion.div>

      {/* INTERACTIVE HERO CALL-TO-ACTION BANNER */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.4 }}
        className={dashboardStyles.heroBanner}
      >
        <div className={dashboardStyles.glowBannerAccent} />
        <div className="relative z-10 flex flex-col items-start">
          <div className={dashboardStyles.bannerIconFrame}>
            <LuSparkles />
          </div>
          <h2 className={dashboardStyles.bannerTitle}>AI Interview Practice</h2>
          <p className={dashboardStyles.bannerDescription}>
            Generate personalized technical interview questions, coding rounds,
            and behavioral challenges powered by AI.
          </p>
          <div className="mt-6 sm:mt-8 w-full sm:w-auto">
            <button
              onClick={() => navigate("/interview")}
              className={dashboardStyles.bannerButton}
            >
              <LuPlus className="text-sm sm:text-base" />
              Start New Interview
            </button>
          </div>
        </div>
      </motion.div>

      {/* PAGINATED TECHNICAL INTERVIEWS CONTENT PIPELINE */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.4 }}
        className="space-y-4 sm:space-y-6"
      >
        <div>
          <h2 className={dashboardStyles.sectionHeading}>Recent Interviews</h2>
          <p className={dashboardStyles.sectionSubheading}>Continue your preparation sessions.</p>
        </div>

        {loadingInterviews ? (
          <div className={dashboardStyles.interviewsGrid}>
            {[...Array(3)].map((_, idx) => (
              <div key={idx} className={dashboardStyles.shimmerSkeleton} />
            ))}
          </div>
        ) : interviews.length === 0 ? (
          <div className={dashboardStyles.emptyContainer}>
            <div className={dashboardStyles.glowEmptyAccent} />
            <div className="relative z-10 flex flex-col items-center">
              <div className={dashboardStyles.emptyIconFrame}>🎤</div>
              <h2 className={dashboardStyles.emptyTitle}>No Interviews Yet</h2>
              <p className={dashboardStyles.emptyDescription}>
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
          <div className="space-y-6">
            <div className={dashboardStyles.interviewsGrid}>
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
                    onDelete={initiateDeleteRequest}
                  />
                </motion.div>
              ))}
            </div>

            {/* TAILWIND DATA PAGINATION PANEL */}
            {totalPages > 1 && (
              <div className={dashboardStyles.paginationWrapper}>
                <p className={dashboardStyles.paginationMetrics}>
                  Page <span className="text-slate-200 font-bold">{currentPage}</span> of{" "}
                  <span className="text-slate-200 font-bold">{totalPages}</span>
                </p>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                    disabled={currentPage === 1}
                    className={dashboardStyles.paginationBtn}
                  >
                    <LuChevronLeft size={16} />
                    <span>Previous</span>
                  </button>

                  <button
                    onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                    disabled={currentPage === totalPages}
                    className={dashboardStyles.paginationBtn}
                  >
                    <span>Next</span>
                    <LuChevronRight size={16} />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </motion.div>

      {/* CONFIRMATION DELETION DIALOG MODAL */}
      <AnimatePresence>
        {interviewToDelete && (
          <div className={dashboardStyles.modalBackdrop}>
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.2 }}
              className={dashboardStyles.modalCard}
            >
              <div className={dashboardStyles.glowModalAccent} />
              <h3 className={dashboardStyles.modalTitle}>Delete Interview Session?</h3>
              <p className={dashboardStyles.modalDescription}>
                Are you sure you want to delete this interview record? This action is permanent and
                your progress logs, score reports, and feedback history will be removed.
              </p>

              <div className={dashboardStyles.modalActionRow}>
                <button
                  onClick={() => setInterviewToDelete(null)}
                  className={dashboardStyles.modalCancelBtn}
                >
                  Cancel
                </button>
                <button
                  onClick={handleConfirmDelete}
                  className={dashboardStyles.modalConfirmBtn}
                >
                  Yes, Delete
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* GLOBAL ERROR DISPATCH CORNER TOAST */}
      <AnimatePresence>
        {errorMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className={dashboardStyles.toastNotification}
          >
            <span>⚠️</span> {errorMessage}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Dashboard;