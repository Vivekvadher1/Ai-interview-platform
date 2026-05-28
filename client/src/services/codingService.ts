import api from "./api";

export const getCodingQuestion = async (id: string) => {
  const response = await api.get(`/coding/question/${id}`);

  return response.data;
};

export const submitCodingAnswer = async (data: {
  interviewId: string;
  questionId: string;
  code: string;
  language: string;
  output: string;
}) => {
  const response = await api.post("/coding/submit", data);
  return response.data;
};
