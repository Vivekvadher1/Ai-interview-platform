import api from "./api";

export const getAnalyticsOverview = async () => {
    const response = await api.get("/analytics/overview");

    return response.data;
};

export const getPerformanceChart = async () => {
    const response = await api.get(
        "/analytics/performance-chart",
    )

    return response.data;
}