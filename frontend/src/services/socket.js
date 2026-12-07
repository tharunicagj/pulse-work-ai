import { io } from "socket.io-client";

const socket = io("http://localhost:5001", {
    autoConnect: false,
    withCredentials: true,
    auth: {
        token: localStorage.getItem("token")
    }
});

socket.on("connect", () => {
    console.log("Connected to server:", socket.id);
});

socket.on("connect_error", (error) => {
    console.log("Connection error:", error.message);
});

socket.on("disconnect", () => {
    console.log("Disconnected from server");
});

export default socket;