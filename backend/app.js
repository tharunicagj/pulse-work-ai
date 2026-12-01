
import express from "express";
import helmet from "helmet";
import cors from "cors";

import errorHandler from "./middleware/errorHandler.js";
import propertyRouter from "./route/PropertyRouter.js";

const app = express();

// CORS configuration
app.use(cors({
    origin: "http://localhost:5174",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());
app.use(helmet());

// Property routes
app.use("/api/properties", propertyRouter);

app.get("/api/property", (req, res) => {
    res.json({
        message: "Property API routes"
    });
});

// Error handler
app.use(errorHandler);

export default app;
