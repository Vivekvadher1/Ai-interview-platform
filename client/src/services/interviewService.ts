import api from "./api";

export const createInterview = async (interviewData: {
  role: string;

  experience: number;

  difficulty: string;

  technologies: string[];
}) => {
  const response = await api.post("/interviews", interviewData);

  return response.data;
};

export const getInterviews = async () => {
  const response = await api.get("/interviews");

  return response.data;
};

export const getInterviewById = async (id: string) => {
  const response = await api.get(`/interviews/${id}`);

  return response.data;
};

export const getInterviewQuestions =
  async (interviewId: string) => {
    const response = await api.get(
      `/ai/${interviewId}/questions`
    );

    return response.data;
  };