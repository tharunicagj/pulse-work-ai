import express from "express";
import { registerTenant } from "../controller/tenantController.js";

const router = express.Router();

// POST - Register Tenant
router.post("/register", registerTenant);

export default router;
