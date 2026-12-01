import mongoose from "mongoose";

const propertySchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },

    location: {
        type: String,
        required: true,
        trim: true
    },

    rent: {
        type: Number,
        required: true,
        min: 1
    },

    propertyType: {
        type: String,
        required: true,
        trim: true
    },

    status: {
        type: String,
        required: true,
        enum: ["Available", "Rented"]
    }

});

const Property = mongoose.model("Property", propertySchema);

export default Property;