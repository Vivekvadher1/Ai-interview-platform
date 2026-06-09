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
  code,
  languageId,
  functionName,
  testCases,
}: {
  code: string;
  languageId: number;
  functionName: string;
  testCases: {
    input: string;
    output: string;
  }[];
}) => {
  const response = await api.post("/practice/coding-evaluate", {
    code,
    languageId,
    functionName,
    testCases,
  });
  return response.data;
};
