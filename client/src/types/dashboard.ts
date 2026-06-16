export interface Interview {
    _id: string;
    role: string;
    difficulty: string;
    experience: number;
    technologies: string[];
    createdAt: string;
}

export interface AnalyticsStats {
    totalInterviews: number;
    totalQuestions: number;
    averageScore: number;
    bestScore: number;
}
