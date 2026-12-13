import axios from "axios";

const API_URL = `${import.meta.env.VITE_API_URL}/api/tenants`;

// POST - Register Tenant
export const registerTenant = async (tenant) => {
    const response = await axios.post(
        `${API_URL}/register`,
        tenant
    );

    return response.data;
};

// POST - Login Tenant
export const loginTenant = async (data) => {
    const response = await axios.post(
        `${API_URL}/login`,
        data
    );

    return response.data;
};

// GET - Get All Tenants (Admin Only)
export const getTenants = async () => {

    const token = localStorage.getItem("token");

    const response = await axios.get(
        API_URL,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data;
};