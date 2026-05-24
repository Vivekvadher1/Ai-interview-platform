export interface AnswerResult {
  _id: string;

  answer: string;

  feedback: string;

  score: number;

  strengths: string[];

  weaknesses: string[];

  communication: number;

  technicalKnowledge: number;

  problemSolving: number;

  confidence: number;

  recommendation: string;

  question: {
    question: string;

    type: string;
  };
}

export interface ResultData {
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

  answers: AnswerResult[];
}
