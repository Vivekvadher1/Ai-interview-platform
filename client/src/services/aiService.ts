import api from "./api"

export const generateQuestions = async (
    interviewId: string
) => {
    const response = await api.post(
        "/ai/generate",
        {
            interviewId
        }
    )

    return response.data;
}
    