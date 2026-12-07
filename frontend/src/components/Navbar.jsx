import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

function Navbar() {

    const navigate = useNavigate();
    const location = useLocation();

    const tenant = JSON.parse(localStorage.getItem("tenant") || "{}");

    const pageTitles = {
        "/": "Dashboard",
        "/about": "About",
        "/properties": "Properties",
        "/add-property": "Add Property",
        "/tenants": "Tenants",
        "/settings": "Settings",
        "/chatbot": "AI Chatbot"
    };

    const pageTitle = pageTitles[location.pathname] || "RentEasy";

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("tenant");

        navigate("/login");
    };

    const isLoggedIn = !!localStorage.getItem("token");

    return (

        <nav className="w-full bg-white border-b border-gray-200 px-5 md:px-8 py-4 flex justify-between items-center">

            {/* LEFT SIDE */}

            <div>
                <h1 className="text-xl md:text-2xl font-bold text-slate-800">
                    {pageTitle}
                </h1>

                <p className="text-xs text-gray-500 mt-1">
                    RentEasy / {pageTitle}
                </p>
            </div>


            {/* RIGHT SIDE */}

            <div className="flex items-center gap-3 md:gap-5">

                {isLoggedIn ? (

                    <>

                        {/* USER PROFILE */}

                        <div className="hidden sm:flex items-center gap-3">

                            <div className="w-10 h-10 rounded-full bg-sky-100 text-sky-700 flex items-center justify-center font-bold text-lg">
                                {tenant.name
                                    ? tenant.name.charAt(0).toUpperCase()
                                    : "U"}
                            </div>

                            <div>
                                <p className="text-sm font-semibold text-slate-800">
                                    {tenant.name || "User"}
                                </p>

                                <p className="text-xs text-gray-500">
                                    {tenant.role || "Member"}
                                </p>
                            </div>

                        </div>


                        {/* LOGOUT */}

                        <button
                            onClick={handleLogout}
                            className="bg-slate-900 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-semibold transition"
                        >
                            Logout
                        </button>

                    </>

                ) : (

                    <div className="flex gap-3">

                        <Link
                            to="/login"
                            className="text-slate-700 hover:text-sky-600 font-semibold text-sm px-3 py-2"
                        >
                            Login
                        </Link>

                        <Link
                            to="/register"
                            className="bg-slate-900 hover:bg-sky-600 text-white px-4 py-2 rounded-lg text-sm font-semibold transition"
                        >
                            Register
                        </Link>

                    </div>

                )}

            </div>

        </nav>

    );
}

export default Navbar;