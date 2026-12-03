
import path from "path";
import multer from "multer";

const fileFilter = (req, file, cb) => {
    const allowedTypes = new Map([
        [".jpeg", "image/jpeg"],
        [".jpg", "image/jpeg"],
        [".png", "image/png"],
        [".gif", "image/gif"]
    ]);
    const extension = path.extname(file.originalname).toLowerCase();

    if (allowedTypes.get(extension) === file.mimetype) {
        cb(null, true);
    } else {
        const error = new Error("Only JPEG, PNG, and GIF images are allowed");
        error.statusCode = 400;
        cb(error, false);
    }
};

const upload = multer({
    storage: multer.memoryStorage(),
    fileFilter: fileFilter,
    limits: {
        fileSize: 2 * 1024 * 1024
    }
});

export default upload;
    