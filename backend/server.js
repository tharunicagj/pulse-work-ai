import dotenv from "dotenv";
import { fileURLToPath } from "node:url";

import app from "./app.js";
import connectDB from "./config/db.js";
import { testCloudinary } from "./config/cloudinary.js";

dotenv.config({
    path: fileURLToPath(new URL("./.env", import.meta.url))
});

const PORT = process.env.PORT || 5001;

async function startServer() {
    try {
        await connectDB();

        await testCloudinary();

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
}

startServer();