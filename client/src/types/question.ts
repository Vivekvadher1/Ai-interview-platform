export type QuestionType =
  | "Technical"
  | "Behavioral"
  | "Coding";

export interface Example {
  input: string;
  output: string;
  explanation: string;
}

export interface TestCase {
  input: string;
  output: string;
}

export interface CodingQuestionData {
  language: string;

  starterCode: {
    javascript: string;
    python: string;
    cpp: string;
  };

  functionName?: string;

  expectedOutput?: string;

  constraints: string[];

  examples: Example[];

  testCases: TestCase[];
}

export interface Question {
  _id: string;

  question: string;

  type: QuestionType;

  difficulty: "Easy" | "Medium" | "Hard";

  technologies: string[];

  hints: string[];

  expectedAnswer: string;

  coding?: CodingQuestionData;

  order?: number;

  createdAt?: string;

  updatedAt?: string;
}