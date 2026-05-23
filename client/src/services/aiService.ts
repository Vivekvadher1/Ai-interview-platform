import type { Question } from "../types/interview";
import api from "./api"

// ---------------- Generate AI Questions--------------

export const generateQuestions = async (
    interviewId: string
): Promise<Question[]> => {

    const response = await api.post(
        "/ai/generate",
        {
            interviewId
        }
    )

    return response.data;
}
