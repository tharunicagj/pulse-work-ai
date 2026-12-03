import axios from "axios";

const API_URL = "http://localhost:5001/api/tenants";

// POST - Register Tenant
export const registerTenant = async (tenant) => {
    const response = await axios.post(
        `${API_URL}/register`,
        tenant
    );

    return response.data;
};