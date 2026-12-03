import axios from "axios";

const API_URL = "http://localhost:5001/api/properties";

// GET - Get all properties
export const getProperties = async () => {
    const response = await axios.get(API_URL);
    return response.data;
};

// POST - Add property with image attachment
export const addProperty = async (property) => {
    const formData = new FormData();

    formData.append("title", property.title);
    formData.append("location", property.location);
    formData.append("rent", property.rent);
    formData.append("propertyType", property.propertyType);
    formData.append("status", property.status);

    if (property.image) {
        formData.append("image", property.image);
    }

    const response = await axios.post(API_URL, formData);
    return response.data;
};

// PUT - Update property with optional image
export const updateProperty = async (id, property) => {
    const formData = new FormData();

    formData.append("title", property.title);
    formData.append("location", property.location);
    formData.append("rent", property.rent);
    formData.append("propertyType", property.propertyType);
    formData.append("status", property.status);

    if (property.image) {
        formData.append("image", property.image);
    }

    const response = await axios.put(`${API_URL}/${id}`, formData);
    return response.data;
};

// DELETE - Delete property
export const deleteProperty = async (id) => {
    const response = await axios.delete(`${API_URL}/${id}`);
    return response.data;
};

// GET - Get property by ID
export const getProperty = async (id) => {
    const response = await axios.get(`${API_URL}/${id}`);
    return response.data;
};