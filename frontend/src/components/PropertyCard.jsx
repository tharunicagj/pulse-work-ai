import React from "react";

function PropertyCard({ name, location, price, type, status, image }) {

    return (

        <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-lg transition duration-300 group">

            {/* Property Image */}

            <div className="relative h-52 overflow-hidden">

                <img
                    src={image || "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800"}
                    alt={name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />

                <span className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-semibold ${
                    status === "Available"
                        ? "bg-green-100 text-green-700"
                        : "bg-orange-100 text-orange-700"
                }`}>
                    {status}
                </span>

            </div>


            {/* Property Details */}

            <div className="p-5">

                <p className="text-xs font-semibold text-sky-600 uppercase tracking-wide">
                    {type}
                </p>

                <h2 className="text-lg font-bold text-slate-800 mt-2">
                    {name}
                </h2>

                <p className="text-sm text-gray-500 mt-2">
                    📍 {location}
                </p>

                <div className="border-t border-gray-100 mt-5 pt-4">

                    <p className="text-xs text-gray-400">
                        Monthly Rent
                    </p>

                    <p className="text-2xl font-bold text-slate-900 mt-1">
                        ₹{Number(price).toLocaleString("en-IN")}
                    </p>

                </div>

            </div>

        </div>

    );
}

export default PropertyCard;