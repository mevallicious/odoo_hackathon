import api from "./config";

export const openSession = async (data) => {
    const response = await api.post("/session/open", data);
    return response.data;
};

export const getActiveSession = async () => {
    const response = await api.get("/session/active");
    return response.data;
};

export const closeSession = async (sessionId, data) => {
    const response = await api.post(`/session/close/${sessionId}`, data);
    return response.data;
};