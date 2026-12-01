function validateSchema(req, res, next)
{
    const { title, location, rent, propertyType, status } = req.body;

    if (
        typeof title !== "string" ||
        typeof location !== "string" ||
        typeof rent !== "number" ||
        typeof propertyType !== "string" ||
        typeof status !== "string"
    ) {
        return res.json({
            message: "Invalid input"
        });
    }

    if (
        title.trim() === "" ||
        location.trim() === "" ||
        rent <= 0 ||
        propertyType.trim() === "" ||
        status.trim() === ""
    ) {
        return res.json({
            message: "invalid input"
        });
    }

    next();
}

export default validateSchema;