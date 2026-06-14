export interface RecentSubmission {
    _id: string;
    question: string;
    difficulty: string;
    score: number;
    verdict: string;
    language: string;
    createdAt: string;
}

export interface CodingAnalyticsData {
    totalSubmissions: number;
    acceptedCount: number;
    notAcceptedCount: number;
    acceptanceRate: number;
    averageScore: number;
    favoriteLanguage: string;
    languageDistribution: Record<string, number>;
    verdictDistribution: Record<string, number>;
    scoreTrend: {
        data: string;
        score: number;
    }[];
    recentSubmissions: RecentSubmission[];
}