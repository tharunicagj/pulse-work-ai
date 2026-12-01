import express from "express";

import {
    getProperties,
    addProperty,
    getProperty,
    updateProperty,
    deleteProperty
} from "../controller/propertyController.js";

import validateSchema from "../middleware/validateSchema.js";

const router = express.Router();

router.get("/", getProperties);
router.post("/", validateSchema, addProperty);
router.get("/:id", getProperty);
router.put("/:id", validateSchema, updateProperty);
router.delete("/:id", deleteProperty);

export default router;