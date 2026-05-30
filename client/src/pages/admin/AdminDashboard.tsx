// import { useState, useEffect } from "react";
// import { ReportCardView } from "../../components/admin/ReportCardView";
// import { OverviewPanel } from "../../components/admin/OverviewPanel";
// import { SessionFeed } from "../../components/admin/SessionFeed";
// import {
//     getAdminOverviewStats,
//     getAdminPerformanceTimeline,
//     getAllInterviewSessions,
//     getCandidateReport,
//     type CandidateReport,
//     type DashboardStats,
//     type InterviewSessionListItem,
//     type PerformanceTimelineItem,
// } from "../../services/adminService";

// export const AdminDashboard = () => {
//     const [activeTab, setActiveTab] = useState<"overview" | "queue" | "report">(
//         "overview",
//     );
//     const [isLoading, setIsLoading] = useState(true);
//     const [isReportLoading, setIsReportLoading] = useState(false);

//     // Data Collections States
//     const [stats, setStats] = useState<DashboardStats | null>(null);
//     const [timeline, setTimeline] = useState<PerformanceTimelineItem[]>([]);
//     const [sessions, setSessions] = useState<InterviewSessionListItem[]>([]);
//     const [selectedReport, setSelectedReport] = useState<CandidateReport | null>(
//         null,
//     );

//     useEffect(() => {
//         const loadDashboardData = async () => {
//             try {
//                 setIsLoading(true);
//                 const [statsData, timelineData, sessionsData] = await Promise.all([
//                     getAdminOverviewStats(),
//                     getAdminPerformanceTimeline(),
//                     getAllInterviewSessions(),
//                 ]);
//                 setStats(statsData);
//                 setTimeline(timelineData);
//                 setSessions(sessionsData);
//             } catch (err) {
//                 console.error(
//                     "Failed to compile dashboard intelligence matrices:",
//                     err,
//                 );
//             } finally {
//                 setIsLoading(false);
//             }
//         };
//         loadDashboardData();
//     }, []);

//     const viewCandidateReport = async (interviewId: string) => {
//         try {
//             setIsReportLoading(true);

//             // Switch tabs to display our loading skeleton under the main panel header layout safely
//             setActiveTab("report");

//             const report = await getCandidateReport(interviewId);
//             setSelectedReport(report);

//         } catch (err) {
//             console.error("Failed loading target profile metadata:", err);
//             // Drop back to pipeline list cleanly on failure
//             setActiveTab("queue");
//         } finally {
//             setIsReportLoading(false);
//         }
//     };

//     const handleBackToQueue = () => {
//         setSelectedReport(null);
//         setActiveTab("queue");
//     };

//     if (isLoading) {
//         return (
//             <div className="min-h-screen bg-[#040815] flex flex-col items-center justify-center text-slate-400 gap-3">
//                 <div className="w-8 h-8 border-2 border-violet-500 border-t-transparent rounded-full animate-spin" />
//                 <span className="text-xs font-mono uppercase tracking-widest animate-pulse">
//                     Assembling Dashboard Intelligence...
//                 </span>
//             </div>
//         );
//     }

//     return (
//         <div className="min-h-screen bg-[#040815] text-slate-100 p-4 sm:p-8 relative overflow-hidden">
//             <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-violet-600/5 blur-[140px] pointer-events-none -z-10" />
//             <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full bg-fuchsia-600/5 blur-[140px] pointer-events-none -z-10" />

//             <div className="max-w-6xl mx-auto space-y-6 relative z-10">
//                 {/* Main Hub Title Banner */}
//                 <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
//                     <div>
//                         <h1 className="text-2xl sm:text-3xl font-black bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent tracking-tight">
//                             Interviewer Intelligence Console
//                         </h1>
//                         <p className="text-xs text-slate-500 mt-0.5">
//                             Real-time candidate evaluation telemetry and performance profiling maps.
//                         </p>
//                     </div>

//                     {/* Navigation Tab Toggles (Now perfectly persistent with structural sub-context) */}
//                     <div className="flex bg-slate-950/60 p-1 border border-white/[0.06] rounded-xl self-start sm:self-auto">
//                         <button
//                             onClick={() => {
//                                 setSelectedReport(null);
//                                 setActiveTab("overview");
//                             }}
//                             className={`px-4 py-2 rounded-lg text-xs font-bold transition-all
//                                  ${activeTab === "overview"
//                                      ? "bg-violet-600 text-white shadow-md"
//                                       : "text-slate-400 hover:text-white"
//                                     }`}
//                         >
//                             Overview
//                         </button>
//                         <button
//                             onClick={() => {
//                                 setSelectedReport(null);
//                                 setActiveTab("queue");
//                             }}
//                             className={`px-4 py-2 rounded-lg text-xs font-bold transition-all
//                                  ${activeTab === "queue" 
//                                     ? "bg-violet-600 text-white shadow-md"
//                                      : "text-slate-400 hover:text-white"}`}
//                         >
//                             Evaluation Pipeline ({sessions.length})
//                         </button>

//                         {/* Dynamic Context Tab Indicator */}
//                         {activeTab === "report" && (
//                             <button className="px-4 py-2 rounded-lg text-xs font-bold transition-all bg-fuchsia-600 text-white shadow-md animate-fadeIn">
//                                 Candidate Report
//                             </button>
//                         )}
//                     </div>
//                 </div>

//                 {/* Primary View Routing Logic Matrix */}
//                 {isReportLoading ? (
//                     <div className="bg-[#090f24]/80 border border-white/[0.06] rounded-2xl p-20 flex flex-col items-center justify-center text-slate-400 gap-3 backdrop-blur-xl">
//                         <div className="w-6 h-6 border-2 border-fuchsia-500 border-t-transparent rounded-full animate-spin" />
//                         <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500">
//                             Parsing AI Evaluation Data...
//                         </span>
//                     </div>
//                 ) : activeTab === "report" && selectedReport ? (
//                     <ReportCardView
//                         reportData={selectedReport}
//                         onBack={handleBackToQueue}
//                     />
//                 ) : activeTab === "overview" && stats ? (
//                     <OverviewPanel stats={stats} timeline={timeline} />
//                 ) : (
//                     <SessionFeed
//                         sessions={sessions}
//                         onSelectCandidate={viewCandidateReport}
//                     />
//                 )}
//             </div>
//         </div>
//     );
// };

// export default AdminDashboard;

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
    type CandidateReport,
    type DashboardStats,
    type InterviewSessionListItem,
    type PerformanceTimelineItem,
} from "../../services/adminService";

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