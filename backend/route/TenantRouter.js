import express from "express";

import {
    registerTenant,
    loginTenant,
    getTenants
} from "../controller/tenantController.js";

import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";

const router = express.Router();

router.post("/register", registerTenant);

router.post("/login", loginTenant);

// Admin only
router.get(
    "/",
    authMiddleware,
    roleMiddleware("admin"),
    getTenants
);

export default router;