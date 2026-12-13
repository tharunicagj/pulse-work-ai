import mongoose from "mongoose";

// Connect to test database
export const connectTestDB = async () => {
    await mongoose.connect(
        "mongodb://127.0.0.1:27017/renteasy_test"
    );

    console.log("Test database connected");
};

// Clear test data
export const clearTestDB = async () => {
    const collections = mongoose.connection.collections;

    for (const key in collections) {
        await collections[key].deleteMany({});
    }
};

// Disconnect after testing
export const closeTestDB = async () => {
    await mongoose.disconnect();

    console.log("Test database disconnected");
};