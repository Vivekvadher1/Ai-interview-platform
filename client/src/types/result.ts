export interface ResultAnswer {
  _id: string;

  answer: string;

  score: number;

  feedback: string;

  question: {
    question: string;

    type: string;
  };
}

export interface ResultData {
  totalQuestions: number;

  totalScore: number;

  averageScore: number;

  answers: ResultAnswer[];
}