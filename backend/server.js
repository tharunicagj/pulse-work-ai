import dns from "dns";

dns.setServers(["8.8.8.8", "8.8.4.4"]);

import "dotenv/config";
import { createServer } from "node:http";
import { Server } from "socket.io";

import app from "./app.js";
import connectDB from "./config/db.js";
import socketAuth from "./middleware/socketAuth.js";
import logger from "./utils/logger.js";

const PORT = process.env.PORT || 5001;

// Create HTTP server
const server = createServer(app);

// Create Socket.IO server
const io = new Server(server, {
    cors: {
        origin: [
            "http://localhost:5173",
            "http://localhost:5174"
        ],
        credentials: true
    }
});

// Make Socket.IO available in controllers
app.set("io", io);

// Socket authentication
io.use(socketAuth);

// When frontend connects
io.on("connection", (socket) => {

    console.log("User connected:", socket.id);

    // Join workspace room
    socket.join("workspace");

    // When frontend disconnects
    socket.on("disconnect", () => {
        console.log("User disconnected");
    });

});

// Start backend server
async function startServer() {

    try {

        await connectDB();

        server.listen(PORT, () => {

            console.log(`Server running on port ${PORT}`);

            logger.info("RentEasy Server Started Successfully", {
                port: PORT
            });

        });

    } catch (error) {

        console.error("Server startup failed:", error.message);

        logger.error("Server startup failed", {
            error: error.message
        });

    }

}

startServer();