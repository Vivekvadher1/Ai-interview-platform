import api from "./api";

export interface RunCodePayload {
    source_code: string;
    language_id: number;
    stdin?: string;
}

export const runcode = async (
    payload: RunCodePayload
) => {
    const response = await api.post(
        "/code/run",
        payload
    )

    return response.data;
}