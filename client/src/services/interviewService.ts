import type { Interview } from "../types/interview";
import type { Question } from "../types/question";
import api from "./api";

interface CreateInterviewPayload {
  role: string;

  experience: number;

  difficulty: string;

  technologies: string[];
}

export const createInterview =
  async (interviewData: CreateInterviewPayload

  ): Promise<Interview> => {

    const response = await api.post("/interviews", interviewData);

    return response.data;
  };

export const getInterviews =
  async (): Promise<Interview[]> => {

    const response = await api.get("/interviews");

    return response.data;
  };

export const getInterviewById =
  async (
    id: string
  ): Promise<Interview> => {

    const response =
      await api.get(
        `/interviews/${id}`
      );

    return response.data;
  };

export const getInterviewQuestions =
  async (
    interviewId: string
  ): Promise<Question[]> => {

    const response =
      await api.get(
        `/ai/${interviewId}/questions`
      );

    return response.data;
  };

