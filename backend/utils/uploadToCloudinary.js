import cloudinary from "../config/cloudinary.js";

export const uploadToCloudinary = (buffer) => {
    if (!Buffer.isBuffer(buffer) || buffer.length === 0) {
        return Promise.reject(
            new TypeError("A non-empty image buffer is required")
        );
    }

    return new Promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
            {
                folder: "renteasy-properties",
                resource_type: "image",
                timeout: 120000
            },
            (error, result) => {
                if (error) {
                    reject(error);
                    return;
                }

                if (!result?.secure_url || !result?.public_id) {
                    reject(
                        new Error("Cloudinary returned an incomplete upload result")
                    );
                    return;
                }

                resolve(result);
            }
        );

        uploadStream.once("error", reject);
        uploadStream.end(buffer);
    });
};