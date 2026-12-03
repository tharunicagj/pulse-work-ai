import { v2 as cloudinary } from "cloudinary";
import dotenv from "dotenv";
import { fileURLToPath } from "node:url";

dotenv.config({
    path: fileURLToPath(new URL("../.env", import.meta.url))
});

const credentials = {
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME?.trim(),
    api_key: process.env.CLOUDINARY_API_KEY?.trim(),
    api_secret: process.env.CLOUDINARY_API_SECRET?.trim()
};

const missingCredentials = Object.entries(credentials)
    .filter(([, value]) => !value)
    .map(([name]) => name);

if (missingCredentials.length > 0) {
    throw new Error(
        `Missing Cloudinary environment variables: ${missingCredentials.join(", ")}`
    );
}

cloudinary.config({
    ...credentials,
    secure: true
});

export const testCloudinary = async () => {
    await cloudinary.api.ping();
    console.log("Cloudinary connection successful.");
};

export default cloudinary;