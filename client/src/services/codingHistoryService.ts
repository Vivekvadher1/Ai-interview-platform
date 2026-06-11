import api from "./api"

export const getCodingHistory = async () => {
    const response = await api.get("/practice/coding-history");
    return response.data;
}

export const getCodingSubmission = async (id: string) => {
    const response = await api.get(`/practice/coding-history/${id}`);
    return response.data
}

// export const getCodingAnalytics = async () => {
//     const response = await api.get(`/practice/coding-analytics`);
//     return response.data
// }