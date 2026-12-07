import React from "react";
import { NavLink } from "react-router-dom";

const Sidebar = () => {

    const menuItems = [
        { name: "Dashboard", path: "/", icon: "▦" },
        { name: "About", path: "/about", icon: "ⓘ" },
        { name: "Properties", path: "/properties", icon: "⌂" },
        { name: "Add Property", path: "/add-property", icon: "+" },
        { name: "Tenants", path: "/tenants", icon: "♙" },
        { name: "Settings", path: "/settings", icon: "⚙" },
        { name: "AI Chatbot", path: "/chatbot", icon: "✧" }
    ];

    return (

        <aside className="w-64 min-h-screen bg-slate-900 text-white flex flex-col p-5">

            {/* LOGO */}

            <div className="flex items-center gap-3 px-2 py-4 mb-8">

                <div className="w-11 h-11 bg-sky-500 rounded-xl flex items-center justify-center text-2xl font-bold">
                    R
                </div>

                <div>
                    <h1 className="text-xl font-bold tracking-wide">
                        RentEasy
                    </h1>

                    <p className="text-xs text-slate-400">
                        Property Management
                    </p>
                </div>

            </div>


            {/* MENU TITLE */}

            <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest px-3 mb-4">
                Main Menu
            </p>


            {/* NAVIGATION */}

            <nav className="flex flex-col gap-2">

                {menuItems.map((item) => (

                    <NavLink
                        key={item.name}
                        to={item.path}
                        end={item.path === "/"}
                        className={({ isActive }) =>
                            `flex items-center gap-4 px-4 py-3 rounded-xl transition duration-200 ${
                                isActive
                                    ? "bg-sky-500 text-white shadow-md"
                                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                            }`
                        }
                    >

                        <span className="text-xl w-6 text-center">
                            {item.icon}
                        </span>

                        <span className="font-medium text-sm">
                            {item.name}
                        </span>

                    </NavLink>

                ))}

            </nav>


            {/* BOTTOM SECTION */}

            <div className="mt-auto pt-8">

                <div className="bg-slate-800 rounded-xl p-4">

                    <p className="text-sm font-semibold">
                        RentEasy Support
                    </p>

                    <p className="text-xs text-slate-400 mt-2">
                        Manage your rental properties with ease.
                    </p>

                </div>

                <p className="text-xs text-slate-500 text-center mt-5">
                    © 2026 RentEasy
                </p>

            </div>

        </aside>

    );
};

export default Sidebar;