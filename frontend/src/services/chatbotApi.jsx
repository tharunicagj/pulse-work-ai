
import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:5001/api/ai",
    withCredentials: true
});

export const sendMessage = async (prompt) => {
    const response = await API.post("/ask", { prompt });
    return response.data;
};