import jwt from "jsonwebtoken";

const socketAuth = (socket, next) => {
    try {

        // Get token from frontend auth or cookies
        const cookieHeader = socket.handshake.headers.cookie || "";

        const cookieToken = cookieHeader
            .split(";")
            .find((item) => item.trim().startsWith("token="))
            ?.split("=")[1];

        const token = socket.handshake.auth?.token || cookieToken;

        // Check token
        if (!token) {
            return next(new Error("Authentication required"));
        }

        // Verify JWT
        const decoded = jwt.verify(
            decodeURIComponent(token),
            process.env.JWT_SECRET
        );

        socket.user = decoded;

        next();

    } catch (error) {

        next(new Error("Invalid or Expired token"));

    }
};

export default socketAuth;