export interface TestCase {
    input: string;
    output: string;
}

export interface CodingQuestion {
    question: string;
    language: string;
    starterCode: string;
    functionName: string;
    difficulty: string;
    examples: TestCase[];
    //  testCases: TestCase[];
    hiddenTestCases : TestCase[];
}

export interface TestCaseResult {
    input: string;
    expected: string;
    actual: string;
    passed: boolean;
}

export interface CodingEvaluationResult {
    passed: number;
    total: number;
    score: number;
    results: TestCaseResult[];
}

export interface CodingResultState {
    question: CodingQuestion;
    code: string;
    output: string;
    passed: number;
    total: number;
    score: number;
    results: TestCaseResult[];
}