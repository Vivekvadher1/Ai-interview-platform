import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom"; // Only used if you deep-link into a candidate report
import { ReportCardView } from "../../components/admin/ReportCardView";
import { OverviewPanel } from "../../components/admin/OverviewPanel";
import { SessionFeed } from "../../components/admin/SessionFeed";
import {
    getAdminOverviewStats,
    getAdminPerformanceTimeline,
    getAllInterviewSessions,
    getCandidateReport,
} from "../../services/adminService";
import type { CandidateReport, DashboardStats, InterviewSessionListItem, PerformanceTimelineItem } from "../../types";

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
    const [selectedReport, setSelectedReport] = useState<CandidateReport | null>(null);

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
            <div className="min-h-screen bg-[#040815] flex flex-col items-center justify-center text-slate-400 gap-3">
                <div className="w-8 h-8 border-2 border-violet-500 border-t-transparent rounded-full animate-spin" />
                <span className="text-xs font-mono uppercase tracking-widest animate-pulse">
                    Assembling Dashboard Intelligence...
                </span>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#040815] text-slate-100 p-4 sm:p-8 relative overflow-hidden">
            <div className="max-w-6xl mx-auto space-y-6 relative z-10">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-black bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent tracking-tight">
                        {tab === "overview" ? "Interviewer Intelligence Console" : "Evaluation Pipeline Workspace"}
                    </h1>
                    <p className="text-xs text-slate-500 mt-0.5">
                        Real-time candidate evaluation telemetry and performance profiling maps.
                    </p>
                </div>

                {isReportLoading ? (
                    <div className="bg-[#090f24]/80 border border-white/[0.06] rounded-2xl p-20 flex flex-col items-center justify-center text-slate-400 gap-3 backdrop-blur-xl">
                        <div className="w-6 h-6 border-2 border-fuchsia-500 border-t-transparent rounded-full animate-spin" />
                        <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500">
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
                        sessions={sessions}
                        onSelectCandidate={(id) => setSearchParams({ id })}
                    />
                )}
            </div>
        </div>
    );
};

export default AdminDashboard;