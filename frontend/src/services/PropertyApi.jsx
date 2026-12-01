import axios from "axios";

const API_URL = "http://localhost:5001/api/properties";

// GET
export const getProperties = async () => {
    const response = await axios.get(API_URL);
    return response.data;
};

// POST
export const addProperty = async (propertyData) => {
    const response = await axios.post(API_URL, propertyData);
    return response.data;
};

// PUT
export const updateProperty = async (id, propertyData) => {
    const response = await axios.put(`${API_URL}/${id}`, propertyData);
    return response.data;
};

// DELETE
export const deleteProperty = async (id) => {
    const response = await axios.delete(`${API_URL}/${id}`);
    return response.data;
};