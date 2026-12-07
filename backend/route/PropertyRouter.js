import express from "express";

import {
    getProperties,
    addProperty,
    getProperty,
    updateProperty,
    deleteProperty
} from "../controller/propertyController.js";

import validateSchema from "../middleware/validateSchema.js";
import upload from "../middleware/upload.js";

import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";

const router = express.Router();

// GET all properties - Admin and Member
router.get(
    "/",
    authMiddleware,
    getProperties
);

// ADD property - Admin only
router.post(
    "/",
    authMiddleware,
    roleMiddleware("admin"),
    upload.single("image"),
    validateSchema,
    addProperty
);

// GET property by ID - Admin and Member
router.get(
    "/:id",
    authMiddleware,
    getProperty
);

// UPDATE property - Admin only
router.put(
    "/:id",
    authMiddleware,
    roleMiddleware("admin"),
    upload.single("image"),
    validateSchema,
    updateProperty
);

// DELETE property - Admin only
router.delete(
    "/:id",
    authMiddleware,
    roleMiddleware("admin"),
    deleteProperty
);

export default router;