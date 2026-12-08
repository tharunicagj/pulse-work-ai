function validateSchema(req, res, next) {

    const { title, location, propertyType, status } = req.body;

    // Convert rent into number
    if (req.body.rent !== undefined) {
        req.body.rent = Number(req.body.rent);
    }

    // POST - Add Property
    if (req.method === "POST") {

        if (
            typeof title !== "string" ||
            typeof location !== "string" ||
            typeof req.body.rent !== "number" ||
            typeof propertyType !== "string"
        ) {
            return res.status(400).json({
                message: "Invalid input"
            });
        }

        if (
            title.trim() === "" ||
            location.trim() === "" ||
            !Number.isFinite(req.body.rent) ||
            req.body.rent <= 0 ||
            propertyType.trim() === ""
        ) {
            return res.status(400).json({
                message: "Invalid input"
            });
        }

        if (
            status !== undefined &&
            (
                typeof status !== "string" ||
                !["Available", "Rented"].includes(status)
            )
        ) {
            return res.status(400).json({
                message: "Invalid status"
            });
        }
    }

    // PUT - Update Property
    if (req.method === "PUT") {

        if (
            title !== undefined &&
            (
                typeof title !== "string" ||
                title.trim() === ""
            )
        ) {
            return res.status(400).json({
                message: "Invalid title"
            });
        }

        if (
            location !== undefined &&
            (
                typeof location !== "string" ||
                location.trim() === ""
            )
        ) {
            return res.status(400).json({
                message: "Invalid location"
            });
        }

        if (
            req.body.rent !== undefined &&
            (
                !Number.isFinite(req.body.rent) ||
                req.body.rent <= 0
            )
        ) {
            return res.status(400).json({
                message: "Invalid rent"
            });
        }

        if (
            propertyType !== undefined &&
            (
                typeof propertyType !== "string" ||
                propertyType.trim() === ""
            )
        ) {
            return res.status(400).json({
                message: "Invalid property type"
            });
        }

        if (
            status !== undefined &&
            (
                typeof status !== "string" ||
                !["Available", "Rented"].includes(status)
            )
        ) {
            return res.status(400).json({
                message: "Invalid status"
            });
        }
    }

    next();
}

export default validateSchema;