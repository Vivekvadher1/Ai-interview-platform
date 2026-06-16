export interface codingExample {
    input: string;
    output: string;
    explanation: string;
};

export interface CodingQuestion {
    _id: string;

    question: string;

    expectedAnswer: string;

    interview: string;

    coding: {
        language: string;

        starterCode: {
            javascript: string;
            python: string;
            cpp: string;
        };

        constraints: string[];

        examples: codingExample[];
    };
};