export interface AnalyticsOverview {
    totalInterviews: number;

    totalQuestions: number;

    averageScore: number;

    bestScore: number;
}

export interface PerformanceChartData {
    role: string;

    data: string;

    score: number;
}