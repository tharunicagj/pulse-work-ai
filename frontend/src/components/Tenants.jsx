import React, { useEffect, useState } from "react";
import { getTenants } from "../services/TenantApi";

function Tenants() {

    const [tenants, setTenants] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");

    // Fetch tenants from backend
    const fetchTenants = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await getTenants();

            setTenants(response.tenants || []);

        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Unable to fetch tenants"
            );
        } finally {
            setLoading(false);
        }
    };

    // Fetch tenants when page loads
    useEffect(() => {
        fetchTenants();
    }, []);

    // Search tenants by name or email
    const filteredTenants = tenants.filter((tenant) =>
        tenant.name?.toLowerCase().includes(search.toLowerCase()) ||
        tenant.email?.toLowerCase().includes(search.toLowerCase())
    );

    // Calculate statistics
    const totalTenants = tenants.length;

    const totalAdmins = tenants.filter(
        (tenant) => tenant.role === "admin"
    ).length;

    const totalMembers = tenants.filter(
        (tenant) => tenant.role === "member"
    ).length;

    return (
        <div className="p-6 w-full">

            {/* Page Heading */}
            <h1 className="text-2xl font-bold mb-2">
                Tenants Management
            </h1>

            <p className="text-gray-600 mb-5">
                Manage your registered tenants here.
            </p>

            {/* Statistics Cards */}
            {!loading && !error && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">

                    <div className="bg-blue-100 p-5 rounded-lg shadow">
                        <h2 className="text-lg font-semibold">
                            Total Tenants
                        </h2>

                        <p className="text-3xl font-bold text-blue-700">
                            {totalTenants}
                        </p>
                    </div>

                    <div className="bg-purple-100 p-5 rounded-lg shadow">
                        <h2 className="text-lg font-semibold">
                            Admin Accounts
                        </h2>

                        <p className="text-3xl font-bold text-purple-700">
                            {totalAdmins}
                        </p>
                    </div>

                    <div className="bg-green-100 p-5 rounded-lg shadow">
                        <h2 className="text-lg font-semibold">
                            Member Accounts
                        </h2>

                        <p className="text-3xl font-bold text-green-700">
                            {totalMembers}
                        </p>
                    </div>

                </div>
            )}

            {/* Refresh Button */}
            <button
                onClick={fetchTenants}
                disabled={loading}
                className="bg-blue-600 text-white px-5 py-2 rounded mb-5 hover:bg-blue-700 disabled:bg-gray-400"
            >
                {loading ? "Loading..." : "Refresh Tenants"}
            </button>

            {/* Search Input */}
            <input
                type="text"
                placeholder="Search tenant by name or email..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="border border-gray-300 p-3 rounded w-full mb-5"
            />

            {/* Loading Message */}
            {loading && (
                <p className="text-blue-600">
                    Loading tenants...
                </p>
            )}

            {/* Error Message */}
            {error && (
                <p className="text-red-600 mb-4">
                    {error}
                </p>
            )}

            {/* Tenant Table */}
            {!loading && !error && (

                <div className="overflow-x-auto">

                    <table className="w-full border-collapse border border-gray-300">

                        <thead className="bg-pink-200">
                            <tr>
                                <th className="border p-3">S.No</th>
                                <th className="border p-3">Name</th>
                                <th className="border p-3">Email</th>
                                <th className="border p-3">Phone</th>
                                <th className="border p-3">Role</th>
                            </tr>
                        </thead>

                        <tbody>

                            {filteredTenants.length > 0 ? (

                                filteredTenants.map((tenant, index) => (

                                    <tr key={tenant._id}>

                                        <td className="border p-3 text-center">
                                            {index + 1}
                                        </td>

                                        <td className="border p-3">
                                            {tenant.name}
                                        </td>

                                        <td className="border p-3">
                                            {tenant.email}
                                        </td>

                                        <td className="border p-3">
                                            {tenant.phone}
                                        </td>

                                        <td className="border p-3 capitalize">
                                            {tenant.role}
                                        </td>

                                    </tr>

                                ))

                            ) : (

                                <tr>
                                    <td
                                        colSpan="5"
                                        className="text-center p-4 border"
                                    >
                                        {search
                                            ? "No matching tenants found."
                                            : "No tenants registered yet."}
                                    </td>
                                </tr>

                            )}

                        </tbody>

                    </table>

                </div>

            )}

        </div>
    );
}

export default Tenants;