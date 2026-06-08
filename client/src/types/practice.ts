export interface PracticeQuestionResponse {
  question: string;
}

export interface PracticeEvaluation {
  score: number;
  feedback: string;
  strengths: string[];
  weaknesses: string[];
  communication: number;
  technicalKnowledge: number;
  problemSolving: number;
  confidence: number;
  recommendation: string;
}   