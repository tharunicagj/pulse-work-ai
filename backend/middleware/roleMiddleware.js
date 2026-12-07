const roleMiddleware = (...allowedRoles) => {
    return (req, res, next) => {

        if (!req.tenant) {
            return res.status(401).json({
                success: false,
                message: "Please login first"
            });
        }

        if (!allowedRoles.includes(req.tenant.role)) {
            return res.status(403).json({
                success: false,
                message: "Access denied. You don't have permission."
            });
        }

        next();
    };
};

export default roleMiddleware;