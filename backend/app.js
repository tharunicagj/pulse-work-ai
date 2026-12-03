import express from "express";
import helmet from "helmet";
import errorHandler from "./middleware/errorHandler.js";
import propertyRouter from "./route/PropertyRouter.js";
import cors from "cors";
import cookieParser from "cookie-parser";
import tenantRouter from "./route/TenantRouter.js";
const app = express();

app.use(cors({
    origin: [
        "http://localhost:5173",
        "http://localhost:5174"
    ],
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());

app.use(cookieParser());

app.use(helmet());

// Property routes
app.use("/api/properties", propertyRouter);

// Simple API test
app.get("/api/property", (req, res) => {
    res.json({
        message: "Property API routes"
    });
});
app.use("/api/tenants", tenantRouter);

// Global error handler
app.use(errorHandler);

export default app;