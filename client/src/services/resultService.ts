import api from "./api";

export const getInterviewResults = async (interviewId: string) => {
  const response = await api.get(`/answers/interview/${interviewId}`);

  return response.data;
};
