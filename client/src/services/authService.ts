import type { AuthResponse, AuthUser } from "../types/auth";
import api from "./api";

export const loginUser =
    async (
        email: string,
        password: string
    ): Promise<AuthResponse> => {

        const response = await api.post(
            "/auth/login",
            {
                email,
                password,
            });

        return response.data;
    };

export const registerUser = async (
    name: string,
    email: string,
    password: string,
): Promise<AuthResponse> => {

    const response = await api.post("/auth/register", {
        name,
        email,
        password,
    });

    return response.data;
};


export const getCurrentUser = async (): Promise<AuthUser> => {
    const response = await api.get("/auth/me");

    return response.data;
};
