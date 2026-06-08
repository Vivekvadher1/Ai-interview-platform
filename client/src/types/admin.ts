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