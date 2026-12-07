import React, { useState, useEffect } from "react";

import {
    getProperties,
    addProperty,
    updateProperty,
    deleteProperty
} from "../services/PropertyApi.jsx";

// Different images for each property
const propertyImages = {
    "Luxury Apartment":
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800",

    "Modern 2 BHK":
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800",

    "Independent House":
        "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800",

    "Premium Villa":
        "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800",

    "Studio Apartment":
        "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800",

    "Commercial Space":
        "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800"
};

const defaultImage =
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800";

function Properties() {

    const [properties, setProperties] = useState([]);

    const [formData, setFormData] = useState({
        title: "",
        location: "",
        rent: "",
        propertyType: "",
        status: "Available",
        image: null
    });

    const [editId, setEditId] = useState(null);
    const [preview, setPreview] = useState("");
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("All");
    const [showForm, setShowForm] = useState(false);

    // Fetch properties from MongoDB
    const fetchProperties = async () => {
        try {
            const data = await getProperties();

            setProperties(
                Array.isArray(data)
                    ? data
                    : data.properties || []
            );

        } catch (error) {
            console.error("Error fetching properties:", error);
        }
    };

    useEffect(() => {
        fetchProperties();
    }, []);

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    // Handle image upload
    const handleImage = (e) => {
        const file = e.target.files[0];

        if (file) {
            setFormData({
                ...formData,
                image: file
            });

            setPreview(URL.createObjectURL(file));
        }
    };

    // Reset form
    const resetForm = () => {
        setFormData({
            title: "",
            location: "",
            rent: "",
            propertyType: "",
            status: "Available",
            image: null
        });

        setPreview("");
        setEditId(null);
        setShowForm(false);
    };

    // Add or update property
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const propertyData = {
                ...formData,
                title: formData.title.trim(),
                location: formData.location.trim(),
                rent: Number(formData.rent),
                propertyType: formData.propertyType.trim()
            };

            if (editId) {
                await updateProperty(editId, propertyData);
                alert("Property updated successfully!");
            } else {
                await addProperty(propertyData);
                alert("Property added successfully!");
            }

            resetForm();
            await fetchProperties();

        } catch (error) {
            console.error(error);

            alert(
                error.response?.data?.message ||
                "Unable to save property"
            );
        }
    };

    // Edit property
    const handleEdit = (property) => {

        setFormData({
            title: property.title,
            location: property.location,
            rent: property.rent,
            propertyType: property.propertyType,
            status: property.status,
            image: null
        });

        setPreview(property.image || "");
        setEditId(property._id);
        setShowForm(true);

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    // Delete property
    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this property?"
        );

        if (!confirmDelete) return;

        try {
            await deleteProperty(id);

            alert("Property deleted successfully!");

            fetchProperties();

        } catch (error) {
            console.error(error);
            alert("Unable to delete property");
        }
    };

    // Search and filter
    const filteredProperties = properties.filter((property) => {

        const title = (property.title || "").toLowerCase();
        const location = (property.location || "").toLowerCase();

        const matchesSearch =
            title.includes(search.toLowerCase()) ||
            location.includes(search.toLowerCase());

        const matchesFilter =
            filter === "All" || property.status === filter;

        return matchesSearch && matchesFilter;
    });

    return (

        <div className="min-h-screen bg-slate-50 p-5 md:p-8">

            {/* HEADER */}

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">

                <div>
                    <p className="text-sky-600 text-sm font-semibold tracking-widest">
                        RENTEASY MANAGEMENT
                    </p>

                    <h1 className="text-3xl font-bold text-slate-800 mt-2">
                        Properties
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Manage your rental properties easily.
                    </p>
                </div>

                <button
                    onClick={() => {
                        resetForm();
                        setShowForm(true);
                    }}
                    className="bg-slate-900 hover:bg-sky-600 text-white px-6 py-3 rounded-xl font-semibold transition"
                >
                    + Add Property
                </button>

            </div>


            {/* ADD PROPERTY FORM */}

            {showForm && (

                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8 mb-8">

                    <div className="flex justify-between items-center mb-6">

                        <h2 className="text-xl font-bold text-slate-800">
                            {editId ? "Update Property" : "Add New Property"}
                        </h2>

                        <button
                            onClick={resetForm}
                            className="text-gray-500 hover:text-red-500 text-xl"
                        >
                            ✕
                        </button>

                    </div>

                    <form onSubmit={handleSubmit}>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                            <div>
                                <label className="block text-sm font-semibold mb-2">
                                    Property Title
                                </label>

                                <input
                                    type="text"
                                    name="title"
                                    value={formData.title}
                                    onChange={handleChange}
                                    placeholder="Enter property name"
                                    className="w-full border border-gray-200 p-3 rounded-xl outline-none focus:border-sky-500"
                                    required
                                />
                            </div>


                            <div>
                                <label className="block text-sm font-semibold mb-2">
                                    Location
                                </label>

                                <input
                                    type="text"
                                    name="location"
                                    value={formData.location}
                                    onChange={handleChange}
                                    placeholder="Enter location"
                                    className="w-full border border-gray-200 p-3 rounded-xl outline-none focus:border-sky-500"
                                    required
                                />
                            </div>


                            <div>
                                <label className="block text-sm font-semibold mb-2">
                                    Monthly Rent (₹)
                                </label>

                                <input
                                    type="number"
                                    name="rent"
                                    value={formData.rent}
                                    onChange={handleChange}
                                    placeholder="Enter monthly rent"
                                    min="1"
                                    className="w-full border border-gray-200 p-3 rounded-xl outline-none focus:border-sky-500"
                                    required
                                />
                            </div>


                            <div>
                                <label className="block text-sm font-semibold mb-2">
                                    Property Type
                                </label>

                                <select
                                    name="propertyType"
                                    value={formData.propertyType}
                                    onChange={handleChange}
                                    className="w-full border border-gray-200 p-3 rounded-xl outline-none focus:border-sky-500"
                                    required
                                >
                                    <option value="">Select Property Type</option>
                                    <option value="Apartment">Apartment</option>
                                    <option value="Independent House">Independent House</option>
                                    <option value="Villa">Villa</option>
                                    <option value="Studio">Studio</option>
                                    <option value="Commercial">Commercial</option>
                                </select>
                            </div>


                            <div>
                                <label className="block text-sm font-semibold mb-2">
                                    Property Status
                                </label>

                                <select
                                    name="status"
                                    value={formData.status}
                                    onChange={handleChange}
                                    className="w-full border border-gray-200 p-3 rounded-xl outline-none focus:border-sky-500"
                                >
                                    <option value="Available">Available</option>
                                    <option value="Rented">Rented</option>
                                </select>
                            </div>


                            <div>
                                <label className="block text-sm font-semibold mb-2">
                                    Property Image
                                </label>

                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleImage}
                                    className="w-full border border-gray-200 p-3 rounded-xl text-sm"
                                />
                            </div>

                        </div>


                        {/* IMAGE PREVIEW */}

                        {preview && (

                            <div className="mt-5">

                                <p className="text-sm font-semibold mb-2">
                                    Image Preview
                                </p>

                                <img
                                    src={preview}
                                    alt="Property Preview"
                                    className="w-48 h-32 object-cover rounded-xl"
                                />

                            </div>

                        )}


                        <div className="flex gap-3 mt-6">

                            <button
                                type="submit"
                                className="bg-slate-900 hover:bg-sky-600 text-white px-7 py-3 rounded-xl font-semibold transition"
                            >
                                {editId ? "Update Property" : "Save Property"}
                            </button>

                            <button
                                type="button"
                                onClick={resetForm}
                                className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-7 py-3 rounded-xl font-semibold"
                            >
                                Cancel
                            </button>

                        </div>

                    </form>

                </div>

            )}


            {/* SEARCH AND FILTER */}

            <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 mb-7">

                <div className="flex flex-col md:flex-row gap-4">

                    <input
                        type="text"
                        placeholder="Search by property name or location..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="flex-1 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-sky-500"
                    />

                    <select
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                        className="border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-sky-500"
                    >
                        <option value="All">All Properties</option>
                        <option value="Available">Available</option>
                        <option value="Rented">Rented</option>
                    </select>

                </div>

            </div>


            {/* PROPERTY LISTINGS */}

            <div className="flex justify-between items-center mb-5">

                <h2 className="text-xl font-bold text-slate-800">
                    Property Listings
                </h2>

                <p className="text-sm text-gray-500">
                    {filteredProperties.length} Properties
                </p>

            </div>


            {/* PROPERTY CARDS */}

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">

                {filteredProperties.map((property) => (

                    <div
                        key={property._id}
                        className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg transition duration-300 group"
                    >

                        <div className="relative h-52 overflow-hidden">

                            <img
                                src={
                                    property.image ||
                                    propertyImages[property.title] ||
                                    defaultImage
                                }
                                alt={property.title}
                                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                            />

                            <span className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-semibold ${
                                property.status === "Available"
                                    ? "bg-green-100 text-green-700"
                                    : "bg-orange-100 text-orange-700"
                            }`}>
                                {property.status}
                            </span>

                        </div>


                        <div className="p-5">

                            <p className="text-xs text-sky-600 font-semibold uppercase tracking-wide">
                                {property.propertyType}
                            </p>

                            <h3 className="text-lg font-bold text-slate-800 mt-2">
                                {property.title}
                            </h3>

                            <p className="text-sm text-gray-500 mt-2">
                                📍 {property.location}
                            </p>

                            <div className="border-t border-gray-100 mt-5 pt-4 flex justify-between items-center">

                                <div>
                                    <p className="text-xs text-gray-400">
                                        Monthly Rent
                                    </p>

                                    <p className="text-xl font-bold text-slate-900 mt-1">
                                        ₹{Number(property.rent).toLocaleString("en-IN")}
                                    </p>
                                </div>

                                <div className="flex gap-2">

                                    <button
                                        onClick={() => handleEdit(property)}
                                        className="bg-sky-50 text-sky-700 px-3 py-2 rounded-lg text-sm font-semibold hover:bg-sky-100"
                                    >
                                        Edit
                                    </button>

                                    <button
                                        onClick={() => handleDelete(property._id)}
                                        className="bg-red-50 text-red-600 px-3 py-2 rounded-lg text-sm font-semibold hover:bg-red-100"
                                    >
                                        Delete
                                    </button>

                                </div>

                            </div>

                        </div>

                    </div>

                ))}

            </div>


            {/* EMPTY MESSAGE */}

            {filteredProperties.length === 0 && (

                <div className="bg-white rounded-2xl p-12 text-center shadow-sm">

                    <h3 className="text-lg font-bold text-slate-700">
                        No Properties Found
                    </h3>

                    <p className="text-gray-500 mt-2">
                        Add a property or change your search.
                    </p>

                </div>

            )}

        </div>

    );
}

export default Properties;