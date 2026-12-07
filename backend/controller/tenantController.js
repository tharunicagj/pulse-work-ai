import Tenant from "../model/Tenant.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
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


// POST - Register Tenant
export const registerTenant = async (req, res) => {

    try {

        const { name, email, phone, password } = req.body;

        if (!name || !email || !phone || !password) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        const normalizedEmail = email.toLowerCase().trim();

        const existingTenant = await Tenant.findOne({
            email: normalizedEmail
        });

        if (existingTenant) {
            return res.status(409).json({
                success: false,
                message: "Email already registered"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const tenant = await Tenant.create({
            name,
            email: normalizedEmail,
            phone,
            password: hashedPassword,
            role: "member"
        });

        // Winston Audit Log
        logger.info("Tenant registered", {
            tenantId: tenant._id,
            email: tenant.email
        });

        // Socket.io Live Notification
        sendActivity(
            req,
            `${tenant.name} registered successfully`,
            "TENANT_REGISTERED"
        );

        res.status(201).json({
            success: true,
            message: "Tenant registered successfully",
            tenant: {
                id: tenant._id,
                name: tenant.name,
                email: tenant.email,
                phone: tenant.phone,
                role: tenant.role
            }
        });

    } catch (error) {

        logger.error("Tenant Registration Error", {
            error: error.message
        });

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};


// POST - Login Tenant
export const loginTenant = async (req, res) => {

    try {

        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required"
            });
        }

        const normalizedEmail = email.toLowerCase().trim();

        const tenant = await Tenant.findOne({
            email: normalizedEmail
        });

        if (!tenant) {

            logger.warn("Login failed - Tenant not found", {
                email: normalizedEmail
            });

            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });

        }

        const isPasswordValid = await bcrypt.compare(
            password,
            tenant.password
        );

        if (!isPasswordValid) {

            logger.warn("Login failed - Invalid password", {
                tenantId: tenant._id
            });

            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });

        }

        if (!process.env.JWT_SECRET) {
            throw new Error("JWT_SECRET is missing in environment variables");
        }

        const token = jwt.sign(
            {
                id: tenant._id,
                role: tenant.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d"
            }
        );

        // Winston Audit Log
        logger.info("Tenant logged in", {
            tenantId: tenant._id,
            email: tenant.email
        });

        res.status(200).json({
            success: true,
            message: "Login successful",
            token,
            tenant: {
                id: tenant._id,
                name: tenant.name,
                email: tenant.email,
                role: tenant.role
            }
        });

    } catch (error) {

        logger.error("Tenant Login Error", {
            error: error.message
        });

        res.status(500).json({
            success: false,
            message: "Login failed"
        });

    }

};


// GET - Get All Tenants (Admin)
export const getTenants = async (req, res) => {

    try {

        const tenants = await Tenant.find()
            .select("-password")
            .sort({ createdAt: -1 });

        // Winston Audit Log
        logger.info("All tenants fetched", {
            count: tenants.length
        });

        res.status(200).json({
            success: true,
            count: tenants.length,
            tenants
        });

    } catch (error) {

        logger.error("Get Tenants Error", {
            error: error.message
        });

        res.status(500).json({
            success: false,
            message: "Unable to fetch tenants"
        });

    }

};