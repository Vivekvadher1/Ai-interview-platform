import type { CandidateReport, DashboardStats, InterviewSessionListItem, PerformanceTimelineItem } from "../types/admin";
import api from "./api";

// 1. Fetch general high-level analytics counters
export const getAdminOverviewStats = async (): Promise<DashboardStats> => {
    const response = await api.get("/admin/analytics/overview");
    return response.data;
};

// 2. Fetch data array for historical timeline mapping
export const getAdminPerformanceTimeline = async (): Promise<
    PerformanceTimelineItem[]
> => {
    const response = await api.get("/admin/analytics/performance");
    return response.data;
};

// 3. Fetch list of all scheduled/completed interviews (from interviewController)
export const getAllInterviewSessions = async (): Promise<
    InterviewSessionListItem[]
> => {
    const response = await api.get(`/admin/interviews`);
    return response.data;
};

// 4. Fetch precise AI analytics breakdown for a single candidate session (from answerController)
export const getCandidateReport = async (
    interviewId: string,
): Promise<CandidateReport> => {
    const response = await api.get(`/admin/reports/${interviewId}`, {});
    return response.data;
};
