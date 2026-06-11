import api from "./api";

export const generateCodingQuestion = async (payload: {
  skill: string;
  difficulty: string;
  language: string;
}) => {
  const response = await api.post("/practice/coding-question", payload);
  return response.data;
};

export const evaluateCodingQuestion = async ({
  question,
  language,
  code,
  languageId,
  functionName,
  hiddenTestCases,
}: {
  question: string;
  language: string;
  code: string;
  languageId: number;
  functionName: string;
  hiddenTestCases: {
    input: string;
    output: string;
  }[];
}) => {
  const response = await api.post("/practice/coding-evaluate", {
    question,
    language,
    code,
    languageId,
    functionName,
    hiddenTestCases,
  });
  return response.data;
};
