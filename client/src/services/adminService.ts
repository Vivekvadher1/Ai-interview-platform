import api from "./api";

export interface DashboardStats {
    totalInterviews: number;
    totalQuestions: number;
    averageScore: number;
    bestScore: number;
}

export interface PerformanceTimelineItem {
    role: string;
    date: string;
    averageScore: number;
}

export interface InterviewSessionListItem {
    _id: string;
    role: string;
    createdAt: string;
    user: {
        name: string;
        email: string;
    };
}

export interface CandidateReport {
    totalQuestions: number;
    totalScore: number;
    averageScore: number;
    performanceLevel: string;
    strengths: string[];
    weaknesses: string[];
    recommendations: string[];
    skillBreakdown: {
        communication: number;
        technicalKnowledge: number;
        problemSolving: number;
        confidence: number;
    };
}

// 1. Fetch general high-level analytics counters
export const getAdminOverviewStats = async (): Promise<DashboardStats> => {
    const response = await api.get("/admin/analytics/overview");
    return response.data;
};

// 2. Fetch data array for historical timeline mapping
export const getAdminPerformanceTimeline = async (): Promise<PerformanceTimelineItem[]> => {
    const response = await api.get("/admin/analytics/performance");
    return response.data;
};

// 3. Fetch list of all scheduled/completed interviews (from interviewController)
export const getAllInterviewSessions = async (): Promise<InterviewSessionListItem[]> => {
    const response = await api.get(`/admin/interviews`);
    return response.data;
};

// 4. Fetch precise AI analytics breakdown for a single candidate session (from answerController)
export const getCandidateReport = async (interviewId: string): Promise<CandidateReport> => {
    const response = await api.get(`admin/reports/${interviewId}`, {
        headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`, // Ensure JWT security tokens are passed
        },
    });
    return response.data;
};