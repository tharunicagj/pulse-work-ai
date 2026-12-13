import express from "express";
import helmet from "helmet";
import errorHandler from "./middleware/errorHandler.js";
import propertyRouter from "./route/PropertyRouter.js";
import cors from "cors";
import cookieParser from "cookie-parser";
import tenantRouter from "./route/TenantRouter.js";
import aiRouter from "./route/aiRouter.js";

const app = express();

const allowedOrigins = [
    "http://localhost:5173",
    "http://localhost:5174",
    "https://pulse-work-ai-kappa.vercel.app"
];

app.use(cors({
    origin: allowedOrigins,
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());
app.use(cookieParser());
app.use(helmet());

// AI routes
app.use("/api/ai", aiRouter);

// Property routes
app.use("/api/properties", propertyRouter);

// Tenant routes
app.use("/api/tenants", tenantRouter);

// Simple API test
app.get("/api/property", (req, res) => {
    res.json({
        message: "Property API routes"
    });
});

// Global error handler
app.use(errorHandler);

export default app;