import Tenant from "../model/Tenant.js";
import bcrypt from "bcrypt";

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

        const existingTenant = await Tenant.findOne({ email });

        if (existingTenant) {
            return res.status(409).json({
                success: false,
                message: "Email already registered"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const tenant = await Tenant.create({
            name,
            email,
            phone,
            password: hashedPassword
        });

        res.status(201).json({
            success: true,
            message: "Tenant registered successfully",
            tenant: {
                id: tenant._id,
                name: tenant.name,
                email: tenant.email,
                phone: tenant.phone
            }
        });

    } catch (error) {
        console.error("Tenant Registration Error:", error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};