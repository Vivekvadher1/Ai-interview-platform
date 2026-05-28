import type { Question } from "../types/question";
import api from "./api"

// ---------------- Generate AI Questions--------------

export const generateQuestions = async (
    interviewId: string
): Promise<Question[]> => {

    const response = await api.post<Question[]>(
        "/questions/generate",
        {
            interviewId
        }
    )

    return response.data;
}
