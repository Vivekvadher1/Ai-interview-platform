import api from "./api";


export const generatePracticeQuestion = async ({
  skill,
  difficulty,
}: {
  skill: string;
  difficulty: string;
}) => {
  const response = await api.post("/practice/question", {
    skill,
    difficulty,
  });

  return response.data;
};

export const evaluatePracticeAnswer = async ({
  question,
  answer,
}: {
  question: string;
  answer: string;
}) => {
  const response = await api.post("/practice/evaluate", {
    question,
    answer,
  });

  return response.data;
};