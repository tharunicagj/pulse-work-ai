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

const router = express.Router();

// GET all properties
router.get("/", getProperties);

// ADD property with image upload
router.post(
    "/",
    upload.single("image"),
    validateSchema,
    addProperty
);

// GET property by ID
router.get("/:id", getProperty);

// UPDATE property with optional image
router.put(
    "/:id",
    upload.single("image"),
    validateSchema,
    updateProperty
);

// DELETE property
router.delete("/:id", deleteProperty);

export default router;