import api from "./api";

export const createInterview =
  async (
    interviewData: {
      role: string;

      experience: number;

      difficulty: string;

      technologies: string[];
    }
  ) => {

    const response =
      await api.post(
        "/interviews",
        interviewData
      );

    return response.data;
  };