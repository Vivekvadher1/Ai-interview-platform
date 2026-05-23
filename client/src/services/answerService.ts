import type { SubmitAnswerPayload } from "../types/answer";
import api from "./api";

export const submitAnswers = async (
    interviewId: string,

    answers: SubmitAnswerPayload[],
) => {
    const response = await api.post("/answers/submit", {
        interviewId,
        answers,
    });

    return response.data;
};

export const getInterviewResults = async (
    interviewId: string
) => {
    const response = await api.get(
        `/answers/interview/${interviewId}`
    );

    return response.data;
};
