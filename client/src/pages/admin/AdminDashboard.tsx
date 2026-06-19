import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ReportCardView } from "../../components/admin/ReportCardView";
import { OverviewPanel } from "../../components/admin/OverviewPanel";
import { SessionFeed } from "../../components/admin/SessionFeed";
import {
  getAdminOverviewStats,
  getAdminPerformanceTimeline,
  getAllInterviewSessions,
  getCandidateReport,
} from "../../services/adminService";
import type {
  CandidateReport,
  DashboardStats,
  InterviewSessionListItem,
  PerformanceTimelineItem,
} from "../../types/admin";
import { adminDashboardStyles } from "../../styles/AdminDashboardStyles";

type AdminDashboardProps = {
  tab: "overview" | "queue";
};

export const AdminDashboard = ({ tab }: AdminDashboardProps) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const candidateId = searchParams.get("id");
  const [isLoading, setIsLoading] = useState(true);
  const [isReportLoading, setIsReportLoading] = useState(false);
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [timeline, setTimeline] = useState<PerformanceTimelineItem[]>([]);
  const [sessions, setSessions] = useState<InterviewSessionListItem[]>([]);
  const [selectedReport, setSelectedReport] = useState<CandidateReport | null>(
    null,
  );
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 5;

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        setIsLoading(true);
        const [statsData, timelineData, sessionsData] = await Promise.all([
          getAdminOverviewStats(),
          getAdminPerformanceTimeline(),
          getAllInterviewSessions(),
        ]);
        setStats(statsData);
        setTimeline(timelineData);
        setSessions(sessionsData);
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };
    loadDashboardData();
  }, []);

  // Check if we are viewing a specific report card inside the queue space
  useEffect(() => {
    const checkReportView = async () => {
      if (tab === "queue" && candidateId) {
        try {
          setIsReportLoading(true);
          const report = await getCandidateReport(candidateId);
          setSelectedReport(report);
        } catch (error) {
          console.log(error);
          setSearchParams({});
        } finally {
          setIsReportLoading(false);
        }
      } else {
        setSelectedReport(null);
      }
    };
    checkReportView();
  }, [tab, candidateId, setSearchParams]);

  if (isLoading) {
    return (
      <div className={adminDashboardStyles.globalLoaderWrapper}>
        <div className={adminDashboardStyles.globalLoaderSpinner} />
        <span className={adminDashboardStyles.globalLoaderText}>
          Assembling Dashboard Intelligence...
        </span>
      </div>
    );
  }

  const totalPages = Math.ceil(sessions.length / ITEMS_PER_PAGE);

  const paginatedSessions = sessions.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  );

  return (
    <div className={adminDashboardStyles.dashboardWrapper}>
      <div className={adminDashboardStyles.contentContainer}>
        <div > 
          <h1 className={adminDashboardStyles.heading}>
            {tab === "overview"
              ? "Interviewer Intelligence Console"
              : "Evaluation Pipeline Workspace"}
          </h1>
          <p className={adminDashboardStyles.subheading}>
            Real-time candidate evaluation telemetry and performance profiling
            maps.
          </p>
        </div>

        {isReportLoading ? (
          <div className={adminDashboardStyles.reportLoaderWrapper}>
            <div className={adminDashboardStyles.reportLoaderSpinner} />
            <span className={adminDashboardStyles.reportLoaderText}>
              Parsing AI Evaluation Data...
            </span>
          </div>
        ) : selectedReport ? (
          <ReportCardView
            reportData={selectedReport}
            onBack={() => setSearchParams({})}
          />
        ) : tab === "overview" && stats ? (
          <OverviewPanel stats={stats} timeline={timeline} />
        ) : (
          <SessionFeed
            sessions={paginatedSessions}
            onSelectCandidate={(id) => setSearchParams({ id })}
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
