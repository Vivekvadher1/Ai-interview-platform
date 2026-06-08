import type { CreateInterviewPayload, Interview, PaginatedInterviews } from "../types/interview";
import type { Question } from "../types/question";
import api from "./api";

// ---------------- CREATE INTERVIEW ----------------
export const createInterview = async (
  interviewData: CreateInterviewPayload,
): Promise<Interview> => {
  const response = await api.post("/interviews", interviewData);

  return response.data;
};

// ---------------- GENERATE QUESTIONS ----------------
export const generateInterviewQuestions = async (
  interviewId: string,
): Promise<Question[]> => {
  const response = await api.post("/questions/generate", {
    interviewId,
  });

  return response.data;
};

// ---------------- GET ALL INTERVIEWS ----------------
export const getInterviews = async (
  page: number = 1,
  limit: number = 6,
): Promise<PaginatedInterviews> => {
  const response = await api.get("/interviews", {
    params: { page, limit },
  });

  return response.data;
};

// ---------------- GET INTERVIEW BY ID ----------------
export const getInterviewById = async (id: string): Promise<Interview> => {
  const response = await api.get(`/interviews/${id}`);

  return response.data;
};

// ---------------- GET INTERVIEW QUESTIONS ----------------
export const getInterviewQuestions = async (
  interviewId: string,
): Promise<Question[]> => {
  const response = await api.get(`/questions/interview/${interviewId}`);

  return response.data;
};

export const deleteInterview = async (
  id: string,
): Promise<{ message: string }> => {
  const response = await api.delete(`/interviews/${id}`);
  return response.data;
};
