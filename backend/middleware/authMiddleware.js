import jwt from "jsonwebtoken";
import Tenant from "../model/Tenant.js";

const authMiddleware = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized. Please login."
            });
        }

        const token = authHeader.split(" ")[1];

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        const tenant = await Tenant.findById(decoded.id).select("-password");

        if (!tenant) {
            return res.status(401).json({
                success: false,
                message: "Tenant not found"
            });
        }

        req.tenant = tenant;

        next();

    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Invalid or expired token"
        });
    }
};

export default authMiddleware;