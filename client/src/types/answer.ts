export interface SubmitAnswerPayload {
  questionId: string;

  answer: string;
}

export interface AnswerResult {
  _id: string;

  answer: string;

  score: number;

  feedback: string;
}