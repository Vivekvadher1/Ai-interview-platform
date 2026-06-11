export interface CodingSubmission {
    _id: string;
    question: string;
    language: string;
    score: number;
    passed: number;
    total: number;
    verdict: string;
    createdAt: string;
}

export interface CodingSubmissionDetail {
  _id: string;
  question: string;
  language: string;
  code: string;
  score: number;
  passed: number;
  total: number;
  verdict: string;
  createdAt: string;
}