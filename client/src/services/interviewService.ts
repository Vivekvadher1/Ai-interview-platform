// import type { Interview } from "../types/interview";
// import type { Question } from "../types/question";
// import api from "./api";

// interface CreateInterviewPayload {
//   role: string;

//   experience: number;

//   difficulty: string;

//   technologies: string[];
// }

// export const createInterview =
//   async (interviewData: CreateInterviewPayload

//   ): Promise<Interview> => {

//     const response = await api.post("/interviews", interviewData);

//     return response.data;
//   };

// export const getInterviews =
//   async (): Promise<Interview[]> => {

//     const response = await api.get("/interviews");

//     return response.data;
//   };

// export const getInterviewById =
//   async (
//     id: string
//   ): Promise<Interview> => {

//     const response =
//       await api.get(
//         `/interviews/${id}`
//       );

//     return response.data;
//   };

// export const getInterviewQuestions =
//   async (
//     interviewId: string
//   ): Promise<Question[]> => {

//     const response =
//       await api.get(
//         `/ai/${interviewId}/questions`
//       );

//     return response.data;
//   };

// ----------------------
import type { Interview } from "../types/interview";

import type { Question } from "../types/question";

import api from "./api";

// ---------------- TYPES ----------------

interface CreateInterviewPayload {
  role: string;

  experience: number;

  difficulty: string;

  technologies: string[];
}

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

export const getInterviews = async (): Promise<Interview[]> => {
  const response = await api.get("/interviews");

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
