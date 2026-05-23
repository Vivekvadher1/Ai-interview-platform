import api from "./api";

interface SubmitAnswerPayload {
    questionId: string;

    answer: string;
}

export const sumbitAnswers = async (
    interviewId: string,

    answers: SubmitAnswerPayload[],
) => {
    const response = await api.post("/answers/submit", {
        interviewId,
        answers,
    });

    return response.data;
};
