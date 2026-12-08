import Property from "../model/Property.js";
import { uploadToCloudinary } from "../utils/uploadToCloudinary.js";
import cloudinary from "../config/cloudinary.js";
import logger from "../utils/logger.js";

// Helper function for live activity notifications
const sendActivity = (req, message, action) => {
    const io = req.app.get("io");

    if (io) {
        io.emit("workspace:activity", {
            message,
            action,
            user: req.tenant?.name || "User",
            time: new Date()
        });
    }
};

// GET all properties
export const getProperties = async (req, res) => {
    try {
        const properties = await Property.find();

        logger.info("All properties fetched", {
            count: properties.length
        });

        res.status(200).json(properties);

    } catch (err) {
        logger.error("Error fetching properties", {
            error: err.message
        });

        res.status(500).json({
            message: err.message
        });
    }
};

// POST - Add property with image
export const addProperty = async (req, res) => {

    let uploadedImage;

    try {
        const { title, location, rent, propertyType, status } = req.body;

        const propertyData = {
            title: title.trim(),
            location: location.trim(),
            rent: Number(rent),
            propertyType: propertyType.trim(),
            status: status || "Available"
        };

        // Upload image to Cloudinary
        if (req.file) {
            uploadedImage = await uploadToCloudinary(req.file.buffer);

            propertyData.imageUrl = uploadedImage.secure_url;
            propertyData.imagePublicId = uploadedImage.public_id;
        }

        // Save property
        const property = await Property.create(propertyData);

        // Winston Audit Log
        logger.info("Property added", {
            propertyId: property._id,
            title: property.title
        });

        // Socket.io Live Notification
        sendActivity(
            req,
            `New property added: ${property.title}`,
            "PROPERTY_ADDED"
        );

        // Debugging message
        console.log("ADD PROPERTY CONTROLLER REACHED");

        res.status(201).json({
            success: true,
            message: "Property added successfully",
            property
        });

    } catch (err) {

        // Remove uploaded image if MongoDB save fails
        if (uploadedImage?.public_id) {
            await cloudinary.uploader.destroy(uploadedImage.public_id)
                .catch((error) => {
                    logger.error("Cloudinary cleanup failed", {
                        error: error.message
                    });
                });
        }

        logger.error("Error adding property", {
            error: err.message
        });

        res.status(400).json({
            success: false,
            message: err.message
        });
    }
};

// GET one property
export const getProperty = async (req, res) => {
    try {
        const property = await Property.findById(req.params.id);

        if (!property) {
            return res.status(404).json({
                message: "Property not found"
            });
        }

        res.status(200).json(property);

    } catch (err) {
        logger.error("Error fetching property", {
            error: err.message
        });

        res.status(500).json({
            message: err.message
        });
    }
};

// PUT - Update property and image
export const updateProperty = async (req, res) => {

    let uploadedImage;

    try {
        const { title, location, rent, propertyType, status } = req.body;

        const property = await Property.findById(req.params.id);

        if (!property) {
            return res.status(404).json({
                message: "Property not found"
            });
        }

        // Update only provided fields
        if (title !== undefined) property.title = title.trim();

        if (location !== undefined) property.location = location.trim();

        if (rent !== undefined) property.rent = Number(rent);

        if (propertyType !== undefined) {
            property.propertyType = propertyType.trim();
        }

        if (status !== undefined) property.status = status;

        // Upload new image if provided
        if (req.file) {
            uploadedImage = await uploadToCloudinary(req.file.buffer);

            const oldImagePublicId = property.imagePublicId;

            property.imageUrl = uploadedImage.secure_url;
            property.imagePublicId = uploadedImage.public_id;

            await property.save();

            // Delete old image after successful update
            if (oldImagePublicId) {
                await cloudinary.uploader.destroy(oldImagePublicId)
                    .catch((error) => {
                        logger.error("Old image cleanup failed", {
                            error: error.message
                        });
                    });
            }

        } else {
            await property.save();
        }

        // Winston Audit Log
        logger.info("Property updated", {
            propertyId: property._id,
            title: property.title
        });

        // Socket.io Live Notification
        sendActivity(
            req,
            `Property updated: ${property.title}`,
            "PROPERTY_UPDATED"
        );

        res.status(200).json({
            success: true,
            message: "Property updated successfully",
            property
        });

    } catch (err) {

        // Remove newly uploaded image if update fails
        if (uploadedImage?.public_id) {
            await cloudinary.uploader.destroy(uploadedImage.public_id)
                .catch((error) => {
                    logger.error("New image cleanup failed", {
                        error: error.message
                    });
                });
        }

        logger.error("Error updating property", {
            propertyId: req.params.id,
            error: err.message
        });

        res.status(400).json({
            success: false,
            message: err.message
        });
    }
};

// DELETE property
export const deleteProperty = async (req, res) => {
    try {
        const property = await Property.findByIdAndDelete(req.params.id);

        if (!property) {
            return res.status(404).json({
                message: "Property not found"
            });
        }

        // Delete associated image from Cloudinary
        if (property.imagePublicId) {
            await cloudinary.uploader.destroy(property.imagePublicId)
                .catch((error) => {
                    logger.error("Cloudinary image deletion failed", {
                        error: error.message
                    });
                });
        }

        // Winston Audit Log
        logger.info("Property deleted", {
            propertyId: property._id,
            title: property.title
        });

        // Socket.io Live Notification
        sendActivity(
            req,
            `Property deleted: ${property.title}`,
            "PROPERTY_DELETED"
        );

        res.status(200).json({
            success: true,
            message: "Property deleted successfully"
        });

    } catch (err) {
        logger.error("Error deleting property", {
            error: err.message
        });

        res.status(500).json({
            message: err.message
        });
    }
};